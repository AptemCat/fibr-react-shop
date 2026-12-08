import React, { useState } from 'react';
import Breadcrumbs from '../components/Breadcrumbs.jsx';
import CatalogFilters from '../components/CatalogFilters.jsx';
import ComparisonTable from '../components/ComparisonTable.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { calculateDiscount, products } from '../products.js';

const layouts = [...new Set(products.map(product => product.layout))];
const connections = [...new Set(products.flatMap(product => product.connection))];
const defaultFilters = { layouts: [], connections: [], maxPrice: '', inStock: false, onSale: false };

export default function CatalogPage() {
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState(() => {
    const format = new URLSearchParams(window.location.search).get('format');
    return layouts.includes(format) ? { ...defaultFilters, layouts: [format] } : defaultFilters;
  });
  const [comparisonIds, setComparisonIds] = useState([]);
  const comparisonProducts = products.filter(product => comparisonIds.includes(product.id));
  const maxPrice = filters.maxPrice === '' ? Infinity : Number(filters.maxPrice);
  const searchTerms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const visibleProducts = products.filter(product => {
    const name = product.name.toLowerCase();
    const discount = calculateDiscount(product.price, product.discount);
    return (
      searchTerms.every(term => name.includes(term)) &&
      (filters.layouts.length === 0 || filters.layouts.includes(product.layout)) &&
      filters.connections.every(connection => product.connection.includes(connection)) &&
      product.price - discount <= maxPrice &&
      (!filters.inStock || product.stock > 0) &&
      (!filters.onSale || discount > 0)
    );
  });

  function changeFilter(name, value) {
    setFilters(current => ({ ...current, [name]: value }));
  }

  function toggleOption(name, value) {
    setFilters(current => ({
      ...current,
      [name]: current[name].includes(value)
        ? current[name].filter(selected => selected !== value)
        : [...current[name], value],
    }));
  }

  function toggleComparison(id) {
    setComparisonIds(current => current.includes(id)
      ? current.filter(selected => selected !== id)
      : [...current, id]);
  }

  function resetFilters(event) {
    event.preventDefault();
    setFilters(defaultFilters);
  }

  return (
    <main id="main" className="shop-shell shop-section" tabIndex={-1}>
      <Breadcrumbs page="catalog" />
      <h1 className="catalog-title">Каталог клавиатур</h1>
      <div className="catalog-layout">
        <CatalogFilters layouts={layouts} connections={connections} filters={filters} onChange={changeFilter} onToggleOption={toggleOption} onReset={resetFilters} />
        <div>
          <div className="field catalog-search" role="search">
            <label className="label" htmlFor="catalog-search">Поиск по названию</label>
            <input
              className="input"
              id="catalog-search"
              type="search"
              placeholder="Например, Keychron V1"
              value={query}
              onChange={event => setQuery(event.target.value)}
            />
          </div>
          <p className="catalog-count" role="status">Найдено моделей: {visibleProducts.length}</p>
          <div className="comparison-controls">
            <p role="status">Для сравнения выбрано: {comparisonProducts.length}</p>
            {comparisonProducts.length < 2 && <p>Отметьте хотя бы две модели.</p>}
            {comparisonProducts.length >= 2 && <a href="#comparison">Перейти к сравнению</a>}
            {comparisonProducts.length > 0 && (
              <button className="button comparison-controls__clear" type="button" onClick={() => setComparisonIds([])}>
                Очистить сравнение
              </button>
            )}
          </div>
          {visibleProducts.length > 0 ? (
            <div className="catalog-grid">
              {visibleProducts.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  heading="h2"
                  selectedForComparison={comparisonIds.includes(product.id)}
                  onCompareToggle={toggleComparison}
                />
              ))}
            </div>
          ) : (
            <p className="catalog-empty">Ничего не найдено. Попробуйте изменить запрос или фильтры.</p>
          )}
        </div>
      </div>
      {comparisonProducts.length >= 2 && <ComparisonTable products={comparisonProducts} />}
    </main>
  );
}

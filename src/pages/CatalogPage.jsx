import React, { useState } from 'react';
import Breadcrumbs from '../components/Breadcrumbs.jsx';
import CatalogFilters from '../components/CatalogFilters.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { calculateDiscount, products } from '../products.js';

const layouts = [...new Set(products.map(product => product.layout))];
const defaultFilters = { layout: '', maxPrice: '', inStock: false, onSale: false };

export default function CatalogPage() {
  const [filters, setFilters] = useState(defaultFilters);
  const maxPrice = filters.maxPrice === '' ? Infinity : Number(filters.maxPrice);
  const visibleProducts = products.filter(product => {
    const discount = calculateDiscount(product.price, product.discount);
    return (
      (!filters.layout || product.layout === filters.layout) &&
      product.price - discount <= maxPrice &&
      (!filters.inStock || product.stock > 0) &&
      (!filters.onSale || discount > 0)
    );
  });

  function changeFilter(name, value) {
    setFilters(current => ({ ...current, [name]: value }));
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
        <CatalogFilters layouts={layouts} filters={filters} onChange={changeFilter} onReset={resetFilters} />
        <div>
          <p className="catalog-count" role="status">Найдено моделей: {visibleProducts.length}</p>
          {visibleProducts.length > 0 ? (
            <div className="catalog-grid">
              {visibleProducts.map(product => <ProductCard key={product.id} product={product} />)}
            </div>
          ) : (
            <p className="catalog-empty">По этим фильтрам ничего не найдено. Измените условия или сбросьте фильтры.</p>
          )}
        </div>
      </div>
    </main>
  );
}

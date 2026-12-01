import React from 'react';

export default function CatalogFilters({ layouts, filters, onChange, onReset }) {
  return (
    <form className="catalog-filters" onSubmit={event => event.preventDefault()} onReset={onReset}>
      <h2 className="catalog-filters__title">Фильтры</h2>

      <div className="field">
        <label className="label" htmlFor="catalog-layout">Формат</label>
        <div className="select is-fullwidth">
          <select id="catalog-layout" value={filters.layout} onChange={event => onChange('layout', event.target.value)}>
            <option value="">Все форматы</option>
            {layouts.map(layout => <option key={layout} value={layout}>{layout}</option>)}
          </select>
        </div>
      </div>

      <div className="field">
        <label className="label" htmlFor="catalog-max-price">Цена до, ₽</label>
        <input
          className="input"
          id="catalog-max-price"
          type="number"
          inputMode="numeric"
          min="0"
          value={filters.maxPrice}
          onChange={event => onChange('maxPrice', event.target.value)}
        />
      </div>

      <div className="field">
        <label className="checkbox catalog-filters__checkbox">
          <input type="checkbox" checked={filters.inStock} onChange={event => onChange('inStock', event.target.checked)} />
          Только в наличии
        </label>
      </div>

      <div className="field">
        <label className="checkbox catalog-filters__checkbox">
          <input type="checkbox" checked={filters.onSale} onChange={event => onChange('onSale', event.target.checked)} />
          Только со скидкой
        </label>
      </div>

      <button className="button catalog-filters__reset" type="reset">Сбросить фильтры</button>
    </form>
  );
}

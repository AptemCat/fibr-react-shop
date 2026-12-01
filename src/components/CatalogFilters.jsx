import React from 'react';

export default function CatalogFilters({ layouts, connections, filters, onChange, onToggleOption, onReset }) {
  return (
    <form className="catalog-filters" onSubmit={event => event.preventDefault()} onReset={onReset}>
      <h2 className="catalog-filters__title">Фильтры</h2>

      <fieldset className="field catalog-filters__options">
        <legend className="label">Формат</legend>
        {layouts.map(layout => (
          <label key={layout} className="checkbox catalog-filters__checkbox">
            <input
              type="checkbox"
              checked={filters.layouts.includes(layout)}
              onChange={() => onToggleOption('layouts', layout)}
            />
            {layout}
          </label>
        ))}
      </fieldset>

      <fieldset className="field catalog-filters__options">
        <legend className="label">Подключение</legend>
        {connections.map(connection => (
          <label key={connection} className="checkbox catalog-filters__checkbox">
            <input
              type="checkbox"
              checked={filters.connections.includes(connection)}
              onChange={() => onToggleOption('connections', connection)}
            />
            {connection}
          </label>
        ))}
      </fieldset>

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

import React from 'react';
import { calculateDiscount, formatPrice, getProductStock } from '../products.js';

const rows = [
  ['Цена', product => formatPrice(product.price - calculateDiscount(product.price, product.discount))],
  ['Формат', product => product.layout],
  ['Подключение', product => product.connection.join(', ')],
  ['Hot-swap', product => product.hotSwap ? 'Да' : 'Нет'],
  ['Наличие', getProductStock],
];

export default function ComparisonTable({ products }) {
  return (
    <section className="catalog-comparison" id="comparison" tabIndex={-1}>
      <h2 className="shop-section__title" id="comparison-title">Сравнение клавиатур</h2>
      <div className="catalog-comparison__scroll" role="region" aria-labelledby="comparison-title" tabIndex={0}>
        <table className="table is-fullwidth catalog-comparison__table" aria-labelledby="comparison-title">
          <thead>
            <tr>
              <th scope="col">Характеристика</th>
              {products.map(product => (
                <th scope="col" key={product.id}>
                  <a href={`./product.html?id=${encodeURIComponent(product.id)}`}>{product.name}</a>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([label, getValue]) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                {products.map(product => <td key={product.id}>{getValue(product)}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

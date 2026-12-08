import React from 'react';
import { calculateDiscount, formatPrice } from '../products.js';
import { pages } from '../site.js';
import ProductImage from './ProductImage.jsx';

export default function AccountHistory({ products }) {
  return (
    <section aria-labelledby="account-history">
      <h2 className="shop-section__title" id="account-history">Недавно просмотренные</h2>
      {products.length > 0 ? (
        <ul className="catalog-grid">
          {products.map(product => (
            <li className="history-card" key={product.id}>
              <a href={`./product.html?id=${encodeURIComponent(product.id)}`}>
                <ProductImage product={product} sizes="(max-width: 767px) calc(100vw - 32px), (max-width: 1023px) 45vw, 390px" lazy />
                <span className="history-card__body">
                  <strong>{product.name}</strong>
                  <span>{formatPrice(product.price - calculateDiscount(product.price, product.discount))}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <div className="favorites-empty">
          <p>Здесь появятся клавиатуры, страницы которых вы открывали.</p>
          <a className="button shop-button" href={pages.catalog.href}>Перейти в каталог</a>
        </div>
      )}
    </section>
  );
}

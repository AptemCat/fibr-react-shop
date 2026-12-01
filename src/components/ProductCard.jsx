import React from 'react';
import { describeProduct } from '../products.js';
import ProductImage from './ProductImage.jsx';
import ProductOffer from './ProductOffer.jsx';

export default function ProductCard({ product }) {
  const productUrl = `./product.html?id=${encodeURIComponent(product.id)}`;

  return (
    <article className="product-card">
      <figure className="product-card__media">
        <a className="product-card__image-link" href={productUrl} aria-label={`Подробнее о ${product.name}`}>
          <ProductImage product={product} sizes="(max-width: 768px) calc(100vw - 32px), (max-width: 1023px) 45vw, 380px" lazy />
        </a>
      </figure>
      <div className="product-card__body">
        <h3 className="product-card__name">
          <a href={productUrl}>{product.name}</a>
        </h3>
        <p className="product-card__specs">{describeProduct(product)}</p>
        <p className="product-card__description">{product.description}</p>
        <ProductOffer product={product} />
      </div>
    </article>
  );
}

import React from 'react';
import { calculateDiscount, describeProduct, formatPrice, getProductStock } from '../products.js';

export default function ProductCard({ product }) {
  const discount = calculateDiscount(product.price, product.discount);
  const imageBase = `${import.meta.env.BASE_URL}images/${product.id}`;
  return (
    <article className="product-card">
      <figure className="product-card__media">
        <img
          src={`${imageBase}-640.webp`}
          srcSet={`${imageBase}-320.webp 320w, ${imageBase}-640.webp 640w`}
          sizes="(max-width: 768px) calc(100vw - 32px), (max-width: 1023px) 45vw, 380px"
          width="640"
          height="400"
          alt={product.imageAlt}
          loading="lazy"
          decoding="async"
        />
      </figure>
      <div className="product-card__body">
        <h3 className="product-card__name">{product.name}</h3>
        <p className="product-card__specs">{describeProduct(product)}</p>
        <p className="product-card__description">{product.description}</p>
        <p className="product-card__price">
          {formatPrice(product.price - discount)}
          {discount > 0 && (
            <>
              <del>{formatPrice(product.price)}</del>
              <span className="tag product-card__discount" title="Скидка">−{product.discount}%</span>
            </>
          )}
        </p>
        <p className="tag product-card__status" data-available={product.stock > 0}>{getProductStock(product)}</p>
      </div>
    </article>
  );
}

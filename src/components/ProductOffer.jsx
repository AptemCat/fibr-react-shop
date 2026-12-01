import React from 'react';
import { calculateDiscount, formatPrice, getProductStock } from '../products.js';

export default function ProductOffer({ product }) {
  const discount = calculateDiscount(product.price, product.discount);

  return (
    <div className="product-offer">
      <p className="product-offer__price">
        {formatPrice(product.price - discount)}
        {discount > 0 && (
          <>
            <del>{formatPrice(product.price)}</del>
            <span className="tag product-offer__discount" title="Скидка">−{product.discount}%</span>
          </>
        )}
      </p>
      <p className="tag product-offer__status" data-available={product.stock > 0}>{getProductStock(product)}</p>
    </div>
  );
}

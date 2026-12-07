import React, { useContext } from 'react';
import { AppContext } from './AppProvider.jsx';
import { calculateDiscount, formatPrice, getProductStock } from '../products.js';

export default function ProductOffer({ product }) {
  const { cart, changeCartQuantity } = useContext(AppContext);
  const quantity = cart[product.id] ?? 0;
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
      {product.stock > 0 && (
        <div className="product-offer__cart">
          <button
            className="button cart-action"
            type="button"
            disabled={quantity >= product.stock}
            onClick={() => changeCartQuantity(product, 1)}
          >
            {quantity >= product.stock ? 'Весь остаток в корзине' : 'В корзину'}
          </button>
          <span role="status">{quantity > 0 && `В корзине: ${quantity}`}</span>
        </div>
      )}
    </div>
  );
}

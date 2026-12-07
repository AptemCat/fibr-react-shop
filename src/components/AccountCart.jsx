import React, { useContext } from 'react';
import { AppContext } from './AppProvider.jsx';
import { calculateDiscount, formatPrice, products } from '../products.js';
import { pages } from '../site.js';

export default function AccountCart() {
  const { cart, changeCartQuantity } = useContext(AppContext);
  const items = products.filter(product => cart[product.id] > 0).map(product => {
    const quantity = cart[product.id];
    const price = product.price - calculateDiscount(product.price, product.discount);
    return { product, quantity, price };
  });
  const total = items.reduce((sum, { quantity, price }) => sum + quantity * price, 0);

  return (
    <section className="account-cart" aria-labelledby="account-cart">
      <h2 className="shop-section__title" id="account-cart">Корзина</h2>
      {items.length > 0 ? (
        <>
          <ul className="cart-list">
            {items.map(({ product, quantity, price }) => (
              <li className="cart-item" key={product.id}>
                <div>
                  <h3><a href={`./product.html?id=${encodeURIComponent(product.id)}`}>{product.name}</a></h3>
                  <p>{formatPrice(price)} за шт.</p>
                </div>
                <div className="cart-item__quantity">
                  <button className="button cart-action" type="button"
                    aria-label={`Уменьшить количество: ${product.name}`} disabled={quantity === 1}
                    onClick={() => changeCartQuantity(product, -1)}>−</button>
                  <span>{quantity}</span>
                  <button className="button cart-action" type="button"
                    aria-label={`Увеличить количество: ${product.name}`} disabled={quantity >= product.stock}
                    onClick={() => changeCartQuantity(product, 1)}>+</button>
                </div>
                <strong>{formatPrice(price * quantity)}</strong>
                <button className="button cart-action" type="button" aria-label={`Удалить из корзины: ${product.name}`}
                  onClick={() => changeCartQuantity(product, -quantity)}>Удалить</button>
              </li>
            ))}
          </ul>
          <p className="account-cart__total" role="status">Итого <strong>{formatPrice(total)}</strong></p>
        </>
      ) : (
        <div className="favorites-empty">
          <p>Корзина пуста.</p>
          <a className="button shop-button" href={pages.catalog.href}>Перейти в каталог</a>
        </div>
      )}
    </section>
  );
}

import React, { useContext, useState } from 'react';
import { AppContext } from './AppProvider.jsx';
import OrderForm, { OrderConfirmation } from './OrderForm.jsx';
import { summarizeCart } from '../cartSummary.js';
import CartCheckout from './CartCheckout.jsx';
import { formatPrice, products } from '../products.js';
import { pages } from '../site.js';

export default function AccountCart() {
  const { cart, changeCartQuantity } = useContext(AppContext);
  const [confirmation, setConfirmation] = useState(null);
  const { items, subtotal } = summarizeCart(cart, '');

  return (
    <section className="account-cart" aria-labelledby="account-cart">
      <h2 className="shop-section__title" id="account-cart">Корзина</h2>
      {confirmation && <OrderConfirmation order={confirmation} />}
      {items.length > 0 ? (
        <>
          <ul className="cart-list">
            {items.map(({ productId, quantity, unitPrice }) => {
              const product = products.find(item => item.id === productId);
              return (
              <li className="cart-item" key={product.id}>
                <div>
                  <h3><a href={`./product.html?id=${encodeURIComponent(product.id)}`}>{product.name}</a></h3>
                  <p>{formatPrice(unitPrice)} за шт.</p>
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
                <strong>{formatPrice(unitPrice * quantity)}</strong>
                <button className="button cart-action" type="button" aria-label={`Удалить из корзины: ${product.name}`}
                  onClick={() => changeCartQuantity(product, -quantity)}>Удалить</button>
              </li>
              );
            })}
          </ul>
          <CartCheckout subtotal={subtotal} />
          <OrderForm onOrderPlaced={setConfirmation} />
        </>
      ) : !confirmation && (
        <div className="favorites-empty">
          <p>Корзина пуста.</p>
          <a className="button shop-button" href={pages.catalog.href}>Перейти в каталог</a>
        </div>
      )}
    </section>
  );
}

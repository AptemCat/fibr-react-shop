import React, { useContext } from 'react';
import { AppContext } from './AppProvider.jsx';
import { formatPrice } from '../products.js';

export default function AccountOrders() {
  const { orders } = useContext(AppContext);

  return (
    <section aria-labelledby="account-orders">
      <h2 className="shop-section__title" id="account-orders">Мои заказы</h2>
      {!orders.length && <p>У вас пока нет оформленных заказов.</p>}
      <ul className="order-list">
        {orders.map(order => (
          <li className="feature-form" key={order.id}>
            <details>
              <summary>{order.id} · {new Date(order.date).toLocaleDateString('ru-RU')} · {formatPrice(order.total)}</summary>
              <p>{order.method === 'delivery' ? 'Доставка' : 'Самовывоз'}</p>
              <ul>
                {order.items.map(item => (
                  <li key={item.productId}>{item.name} × {item.quantity} · {formatPrice(item.unitPrice * item.quantity)}</li>
                ))}
              </ul>
              {order.discount > 0 && <p>Промокод {order.promoCode}: −{formatPrice(order.discount)}</p>}
            </details>
          </li>
        ))}
      </ul>
    </section>
  );
}

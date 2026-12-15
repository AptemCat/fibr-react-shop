import React, { useContext, useState } from 'react';
import { formatPrice } from '../products.js';
import { contactDetails } from '../site.js';
import { AppContext } from './AppProvider.jsx';

export default function OrderForm({ onOrderPlaced }) {
  const { placeOrder } = useContext(AppContext);
  const [fields, setFields] = useState({ name: '', phone: '', method: 'pickup', address: '' });
  const [error, setError] = useState('');

  function changeField(event) {
    const { name, value } = event.target;
    event.target.setCustomValidity('');
    setFields(current => ({ ...current, [name]: value }));
    setError('');
  }

  function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const requiredText = fields.method === 'delivery' ? ['name', 'address'] : ['name'];
    requiredText.forEach(name => {
      form.elements.namedItem(name).setCustomValidity(fields[name].trim().length >= 2 ? '' : 'Заполните это поле.');
    });
    const phone = fields.phone.replace(/\D/g, '');
    form.elements.namedItem('phone').setCustomValidity(phone.length >= 10 && phone.length <= 15 && /^[+\d\s()-]+$/.test(fields.phone) ? '' : 'Введите номер телефона с 10–15 цифрами.');
    if (!form.reportValidity()) return;

    const order = placeOrder(fields.method);
    if (order) onOrderPlaced(order);
    else setError('Не удалось сохранить заказ. Корзина сохранена.');
  }

  return (
    <form className="feature-form" onSubmit={submit} aria-labelledby="order-form-title">
      <h3 id="order-form-title">Данные для заказа</h3>
      <label className="label" htmlFor="order-name">Имя</label>
      <input className="input" id="order-name" name="name" value={fields.name} onChange={changeField} autoComplete="name" required maxLength={70} />
      <label className="label" htmlFor="order-phone">Телефон</label>
      <input className="input" id="order-phone" name="phone" type="tel" value={fields.phone} onChange={changeField} autoComplete="tel" required maxLength={30} />
      <label className="label" htmlFor="order-method">Получение</label>
      <select id="order-method" name="method" value={fields.method} onChange={changeField}>
        <option value="pickup">Самовывоз</option>
        <option value="delivery">Доставка</option>
      </select>
      {fields.method === 'delivery' ? (
        <>
          <label className="label" htmlFor="order-address">Адрес доставки</label>
          <input className="input" id="order-address" name="address" value={fields.address} onChange={changeField} autoComplete="street-address" required maxLength={180} />
        </>
      ) : <p>{contactDetails.address}</p>}
      <button className="button shop-button" type="submit">Подтвердить заказ</button>
      {error && <p role="alert">{error}</p>}
    </form>
  );
}

export function OrderConfirmation({ order }) {
  return (
    <section className="feature-form" role="status">
      <h3>Заказ оформлен</h3>
      <p>Номер {order.id}. Итого {formatPrice(order.total)}.</p>
      <a href="?tab=orders">Перейти к заказам</a>
    </section>
  );
}

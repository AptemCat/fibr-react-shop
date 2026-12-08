import React, { useState } from 'react';
import { calculatePromoDiscount, findPromoCode } from '../promoCodes.js';
import { formatPrice } from '../products.js';

export default function CartCheckout({ subtotal }) {
  const [input, setInput] = useState('');
  const [submittedCode, setSubmittedCode] = useState('');
  const promo = findPromoCode(submittedCode);
  const discount = calculatePromoDiscount(promo, subtotal);
  const error = submittedCode && !promo ? 'Промокод не найден.' : '';
  const belowMinimum = promo && subtotal < promo.minimumSubtotal;

  function applyPromo(event) {
    event.preventDefault();
    setSubmittedCode(input.trim());
  }

  function removePromo() {
    setSubmittedCode('');
    setInput('');
  }

  return (
    <section className="cart-checkout" aria-labelledby="cart-checkout-title">
      <h3 id="cart-checkout-title">Оформление заказа</h3>

      <form className="cart-checkout__form" onSubmit={applyPromo}>
        <label className="label" htmlFor="cart-promo">Промокод</label>
        <div className="cart-checkout__controls">
          <input
            className="input"
            id="cart-promo"
            value={input}
            onChange={event => setInput(event.target.value)}
            aria-invalid={Boolean(error || belowMinimum) || undefined}
            aria-describedby="cart-promo-status"
            autoComplete="off"
            spellCheck={false}
          />
          <button className="button cart-action" type="submit" disabled={!input.trim()}>Применить</button>
          {submittedCode && <button className="button cart-action" type="button" onClick={removePromo}>Убрать код</button>}
        </div>
        <p id="cart-promo-status" role="status">
          {error}
          {belowMinimum && `Для ${promo.code} сумма товаров должна быть от ${formatPrice(promo.minimumSubtotal)}.`}
          {promo && !belowMinimum && `Промокод ${promo.code} применён.`}
        </p>
      </form>

      <dl className="cart-checkout__amounts">
        <div><dt>Сумма товаров</dt><dd>{formatPrice(subtotal)}</dd></div>
        {discount > 0 && <div><dt>Скидка по промокоду</dt><dd>−{formatPrice(discount)}</dd></div>}
        <div className="account-cart__total"><dt>Итого</dt><dd><strong>{formatPrice(subtotal - discount)}</strong></dd></div>
      </dl>
    </section>
  );
}

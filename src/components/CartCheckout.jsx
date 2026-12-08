import React, { useContext, useState } from 'react';
import { AppContext } from './AppProvider.jsx';
import { calculatePromoDiscount, findPromoCode } from '../promoCodes.js';
import { formatPrice } from '../products.js';

export default function CartCheckout({ subtotal }) {
  const { appliedPromoCode, setAppliedPromoCode } = useContext(AppContext);
  const [input, setInput] = useState('');
  const [error, setError] = useState('');
  const promo = findPromoCode(appliedPromoCode);
  const discount = calculatePromoDiscount(promo, subtotal);
  const belowMinimum = promo && subtotal < promo.minimumSubtotal;

  function minimumMessage(code) {
    return `Для ${code.code} сумма товаров должна быть от ${formatPrice(code.minimumSubtotal)}.`;
  }

  function applyPromo(event) {
    event.preventDefault();
    const candidate = findPromoCode(input);
    if (!candidate) {
      setError('Промокод не найден.');
      return;
    }
    if (subtotal < candidate.minimumSubtotal) {
      setError(minimumMessage(candidate));
      return;
    }

    setAppliedPromoCode(candidate.code);
    setInput('');
    setError('');
  }

  function removePromo() {
    setAppliedPromoCode('');
    setInput('');
    setError('');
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
            onChange={event => {
              setInput(event.target.value);
              setError('');
            }}
            aria-invalid={Boolean(error) || undefined}
            aria-describedby="cart-promo-status"
            autoComplete="off"
            spellCheck={false}
          />
          <button className="button cart-action" type="submit" disabled={!input.trim()}>Применить</button>
          {appliedPromoCode && <button className="button cart-action" type="button" onClick={removePromo}>Убрать код</button>}
        </div>
        <p id="cart-promo-status" role="status">
          {error || (belowMinimum && minimumMessage(promo))}
          {promo && !belowMinimum && <span> Промокод {promo.code} применён.</span>}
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

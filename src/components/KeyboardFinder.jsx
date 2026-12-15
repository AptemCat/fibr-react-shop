import React, { useState } from 'react';
import { calculateDiscount, formatPrice, products } from '../products.js';
import { pages } from '../site.js';

export default function KeyboardFinder() {
  const [matches, setMatches] = useState(null);

  function findMatches(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const keypad = data.get('keypad');
    const connection = data.get('connection');
    const budget = data.get('budget');
    const candidates = products
      .map(product => ({ product, price: product.price - calculateDiscount(product.price, product.discount) }))
      .filter(({ product, price }) => {
        const hasKeypad = Number.parseInt(product.layout, 10) >= 96;
        return product.stock > 0
          && (!keypad || hasKeypad === (keypad === 'yes'))
          && (!connection || product.connection.includes(connection))
          && (!budget || price <= Number(budget));
      })
      .sort((first, second) => first.price - second.price)
      .slice(0, 3);

    setMatches(candidates.map(({ product, price }) => {
      const reasons = [product.layout, connection || product.connection.join(', ')];
      if (keypad) reasons.push(keypad === 'yes' ? 'с цифровым блоком' : 'без цифрового блока');
      if (budget) reasons.push('в пределах бюджета');
      return { product, price, reasons };
    }));
  }

  return (
    <section className="shop-shell shop-section" aria-labelledby="keyboard-finder-title">
      <h2 className="shop-section__title" id="keyboard-finder-title">Подбор клавиатуры</h2>
      <form className="feature-form" onSubmit={findMatches}>
        <label className="label" htmlFor="finder-keypad">Нужен цифровой блок?</label>
        <select id="finder-keypad" name="keypad">
          <option value="">Неважно</option>
          <option value="yes">Да, нужен</option>
          <option value="no">Нет</option>
        </select>
        <label className="label" htmlFor="finder-connection">Как будете подключать?</label>
        <select id="finder-connection" name="connection">
          <option value="">Любой способ</option>
          <option>USB-C</option>
          <option>Bluetooth</option>
          <option>2,4 ГГц</option>
        </select>
        <label className="label" htmlFor="finder-budget">Бюджет до, ₽</label>
        <input className="input" id="finder-budget" name="budget" type="number" min="1" />
        <button className="button shop-button" type="submit">Подобрать</button>
      </form>
      {matches && (
        <div className="finder-results">
          <p role="status">{matches.length ? `В подборке моделей: ${matches.length}.` : 'Подходящих моделей в наличии нет. Попробуйте изменить ответы.'}</p>
          <ul>
            {matches.map(({ product, price, reasons }) => (
              <li key={product.id}>
                <a href={`./product.html?id=${encodeURIComponent(product.id)}`}>{product.name}</a> · {formatPrice(price)}
                <p>{reasons.join(' · ')}</p>
              </li>
            ))}
          </ul>
          <a href={pages.catalog.href}>Открыть каталог</a>
        </div>
      )}
    </section>
  );
}

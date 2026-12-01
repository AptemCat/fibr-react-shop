import React from 'react';
import keyboardSmall from '../assets/keyboard-640.webp';
import keyboardLarge from '../assets/keyboard-1200.webp';
import ProductCard from '../components/ProductCard.jsx';
import { products } from '../products.js';

const featuredProducts = products
  .filter(product => product.discount > 0)
  .sort((first, second) => second.discount - first.discount)
  .slice(0, 3);

export default function HomePage() {
  return (
    <main id="main" tabIndex={-1}>
      <section className="shop-hero">
        <div className="shop-shell shop-hero__inner">
          <div className="shop-hero__copy">
            <h1>Механические<br />клавиатуры</h1>
            <p>Подбери клавиатуру, которая подходит для твоего рабочего стола и привычек.</p>
            <a className="button shop-button" href="#models">Смотреть лучшие скидки</a>
          </div>
          <img
            className="shop-hero__image"
            src={keyboardLarge}
            srcSet={`${keyboardSmall} 640w, ${keyboardLarge} 1200w`}
            sizes="(max-width: 760px) calc(100vw - 32px), (max-width: 1250px) 55vw, 680px"
            width="1200"
            height="800"
            alt="Графитовая механическая клавиатура с жёлтыми акцентными клавишами"
            fetchpriority="high"
          />
        </div>
      </section>

      <section id="models" className="shop-shell shop-section">
        <h2 className="shop-section__title">Лучшие скидки</h2>
        <div className="columns is-multiline is-variable is-3">
          {featuredProducts.map(product => (
            <div className="column is-half-tablet is-one-third-desktop" key={product.id}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </section>

      <section id="formats" className="shop-shell shop-section format-guide">
        <h2 className="shop-section__title">Как выбрать формат</h2>
        <details>
          <summary>65% — компактная раскладка со стрелками</summary>
          <p>Подходит для небольшого стола. Клавиши F1–F12 доступны через функциональный слой.</p>
        </details>
        <details>
          <summary>75% — функциональный ряд в компактном корпусе</summary>
          <p>Сохраняет стрелки и F1–F12, а навигационные клавиши стоят ближе к основному блоку.</p>
        </details>
        <details>
          <summary>80% / TKL — привычная раскладка без цифрового блока</summary>
          <p>Отдельные блоки стрелок и навигации. Справа остаётся больше места для мыши.</p>
        </details>
      </section>
    </main>
  );
}

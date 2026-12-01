import React from 'react';
import Breadcrumbs from '../components/Breadcrumbs.jsx';
import { contactEmail } from '../site.js';

export default function AboutPage() {
  return (
    <main id="main" className="shop-shell shop-section about-page" tabIndex={-1}>
      <Breadcrumbs page="about" />
      <h1 className="about-page__title">О нас</h1>
      <div className="columns is-variable is-6 about-page__columns">
        <section className="column is-two-thirds content">
          <h2>Как мы подбираем клавиатуры</h2>
          <p>FRAME — магазин механических клавиатур. Мы собрали модели разных форматов, от компактных со стрелками до полноразмерных с цифровым блоком.</p>
          <p>При выборе стоит учесть, сколько места есть на столе, как часто нужны функциональные клавиши и хочется ли менять переключатели. В карточках мы указываем раскладку, способы подключения и поддержку hot-swap, чтобы эти параметры было легко сопоставить.</p>
        </section>
        <section id="contacts" className="column">
          <div className="contact-card">
            <h2>Контакты</h2>
            <p>Напишите нам, если нужна помощь с выбором клавиатуры или есть вопрос о товаре.</p>
            <address><a href={`mailto:${contactEmail}`}>{contactEmail}</a></address>
          </div>
        </section>
      </div>
    </main>
  );
}

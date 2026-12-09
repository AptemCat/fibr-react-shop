import React from 'react';
import Breadcrumbs from '../components/Breadcrumbs.jsx';
import { contactEmail } from '../site.js';

export default function AboutPage() {
  return (
    <main id="main" className="shop-shell shop-section about-page" tabIndex={-1}>
      <Breadcrumbs page="about" />
      <h1 className="about-page__title">О нас</h1>
      <p className="about-page__intro">FRAME — интернет-магазин механических клавиатур. Мы собрали модели разных форматов, от компактных со стрелками до полноразмерных с цифровым блоком.</p>

      <section className="about-section">
        <h2 className="shop-section__title">Сценарии выбора</h2>
        <div className="about-scenarios">
          <article className="about-scenario">
            <h3>Мало места на столе</h3>
            <p>Формат 65% сохраняет стрелки и оставляет больше места для мыши. Функциональные клавиши доступны через Fn.</p>
            <a href="./product.html?id=keychron-v2-max">Keychron V2 Max</a>
          </article>
          <article className="about-scenario">
            <h3>Часто работаю с цифрами</h3>
            <p>Формат 96% сохраняет цифровой блок в более узком корпусе. Это удобно, если часто заполняете таблицы или вводите много чисел.</p>
            <a href="./product.html?id=epomaker-aula-f99">AULA F99</a>
          </article>
          <article className="about-scenario">
            <h3>Переключаюсь между устройствами</h3>
            <p>Для работы с ноутбуком и планшетом подойдёт Bluetooth с запоминанием нескольких устройств. Проверьте, как между ними переключаться.</p>
            <a href="./product.html?id=keychron-k2-v2">Keychron K2 V2 Hot-swap</a>
          </article>
        </div>
      </section>

      <section className="about-section">
        <h2 className="shop-section__title">Что проверить перед покупкой</h2>
        <dl className="about-checklist">
          <div>
            <dt>Расположение клавиш</dt>
            <dd>Посмотрите на фото, где находятся стрелки, Delete и функциональный ряд. У клавиатур одного формата раскладка может различаться.</dd>
          </div>
          <div>
            <dt>Способ подключения</dt>
            <dd>Для USB-C понадобится кабель, для 2,4 ГГц — свободный порт под приёмник. Если планируете работать по Bluetooth, проверьте поддержку на своих устройствах.</dd>
          </div>
          <div>
            <dt>Смена переключателей</dt>
            <dd>Hot-swap позволяет менять переключатели без пайки. Перед покупкой сменного комплекта проверьте совместимость с конкретной моделью.</dd>
          </div>
        </dl>
      </section>

      <section id="contacts" className="about-section contact-card">
        <h2 className="shop-section__title">Контакты</h2>
        <p>Напишите нам, если нужна помощь с выбором клавиатуры или есть вопрос о товаре. Для подбора укажите бюджет, задачи и желаемый способ подключения.</p>
        <address><a href={`mailto:${contactEmail}`}>{contactEmail}</a></address>
      </section>
    </main>
  );
}

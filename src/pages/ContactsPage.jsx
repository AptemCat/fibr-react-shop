import React from 'react';
import Breadcrumbs from '../components/Breadcrumbs.jsx';
import ContactList from '../components/ContactList.jsx';
import { contactDetails } from '../site.js';

export default function ContactsPage() {
  return (
    <main id="main" className="shop-shell shop-section" tabIndex={-1}>
      <Breadcrumbs page="contacts" />
      <h1 className="about-page__title">Контакты</h1>
      <div className="contacts-layout">
        <section className="contact-card">
          <h2 className="shop-section__title">Пункт выдачи FRAME</h2>
          <ContactList />
          <p>Если нужна помощь с выбором клавиатуры, напишите нам и расскажите о своих задачах и бюджете.</p>
          <a href={contactDetails.mapUrl}>Открыть в Яндекс Картах</a>
        </section>
        <iframe
          className="contacts-map"
          src={contactDetails.mapEmbed}
          title="Пункт выдачи FRAME на Яндекс Картах"
          width="720"
          height="400"
          loading="lazy"
          allowFullScreen
        />
      </div>

      <section className="about-section">
        <h2 className="shop-section__title">С чем к нам обратиться</h2>
        <div className="about-scenarios">
          <article className="about-scenario">
            <h3>Подбор модели</h3>
            <p>Расскажите, для чего нужна клавиатура, сколько места на столе и к каким устройствам она будет подключаться. Если уже выбрали несколько моделей, пришлите ссылки.</p>
          </article>
          <article className="about-scenario">
            <h3>Вопрос по заказу</h3>
            <p>Укажите номер заказа и кратко опишите вопрос. Номер, состав и итоговую сумму можно посмотреть во вкладке «Заказы».</p>
            <a href="./account.html?tab=orders">Открыть заказы</a>
          </article>
          <article className="about-scenario">
            <h3>Совместимость</h3>
            <p>Укажите точное название клавиатуры и комплект переключателей или кейкапов, который планируете установить. Если есть ссылка на комплект, приложите её.</p>
          </article>
        </div>
      </section>

      <section className="about-section">
        <h2 className="shop-section__title">Как забрать заказ</h2>
        <ol className="about-checklist frame-steps">
          <li>
            <h3>Выберите самовывоз</h3>
            <p>В личном кабинете откройте корзину, проверьте состав и выберите самовывоз при оформлении. Адрес пункта выдачи указан рядом с картой.</p>
          </li>
          <li>
            <h3>Сохраните номер заказа</h3>
            <p>После оформления номер появится на экране и сохранится во вкладке «Заказы». Укажите его, если обращаетесь по поводу выдачи.</p>
          </li>
          <li>
            <h3>Сверьте адрес и часы работы</h3>
            <p>Откройте отметку на карте, чтобы проложить маршрут. Если время визита или готовность заказа нужно уточнить, свяжитесь с нами заранее.</p>
          </li>
        </ol>
      </section>

      <section className="about-section">
        <h2 className="shop-section__title">Частые вопросы</h2>
        <dl className="about-checklist">
          <div>
            <dt>Где посмотреть скидку и итоговую сумму?</dt>
            <dd>В корзине показаны цены товаров и сумма заказа. Если применён промокод, скидка выводится отдельной строкой. После оформления итог можно посмотреть в истории заказов.</dd>
          </div>
          <div>
            <dt>Что указать, если нужно изменить способ получения?</dt>
            <dd>Напишите номер заказа, текущий способ получения и какой хотите выбрать. Так проще найти нужный заказ и уточнить, можно ли внести изменение.</dd>
          </div>
          <div>
            <dt>Где найти клавиатуру, которую недавно смотрели?</dt>
            <dd>Откройте «Историю просмотра» в личном кабинете. Последние модели отображаются первыми, и из списка можно перейти обратно на страницу товара.</dd>
          </div>
        </dl>
      </section>

      <section className="about-section contact-card">
        <h2 className="shop-section__title">Написать в FRAME</h2>
        <p>В теме письма укажите модель или номер заказа. Если вопрос связан с подключением, добавьте название устройства и опишите, что происходит при попытке подключения.</p>
        <div className="frame-section-links">
          <a href={`mailto:${contactDetails.email}`}>{contactDetails.email}</a>
          <a href={contactDetails.phoneHref}>{contactDetails.phone}</a>
        </div>
      </section>
    </main>
  );
}

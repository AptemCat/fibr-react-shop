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
    </main>
  );
}

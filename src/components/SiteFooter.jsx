import React from 'react';
import { mainNavigation, pages } from '../site.js';
import ContactList from './ContactList.jsx';

export default function SiteFooter({ page }) {
  return (
    <footer className="site-footer">
      <div className="shop-shell">
        <div className="site-footer__inner">
          <div className="site-footer__brand">
            <a className="wordmark" href={pages.home.href}>
              <span className="wordmark__key" aria-hidden="true">F</span>
              FRAME
            </a>
            <p>Механические клавиатуры</p>
          </div>
          <nav className="site-footer__nav" aria-label="Навигация в подвале">
            {mainNavigation.map(id => (
              <a key={id} href={pages[id].href} aria-current={page === id ? 'page' : undefined}>{pages[id].title}</a>
            ))}
          </nav>
          <ContactList addressHref={pages.contacts.href} />
        </div>
        <small className="site-footer__copyright">© 2026 FRAME. Все права защищены.</small>
      </div>
    </footer>
  );
}

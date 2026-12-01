import React from 'react';
import { contactEmail, pages } from '../site.js';

export default function SiteFooter({ page }) {
  return (
    <footer className="site-footer">
      <div className="shop-shell">
        <div className="site-footer__inner">
          <div>
            <a className="wordmark" href={pages.home.href}>
              <span className="wordmark__key" aria-hidden="true">F</span>
              FRAME
            </a>
            <p>Механические клавиатуры</p>
          </div>
          <nav className="site-footer__nav" aria-label="Навигация в подвале">
            {Object.entries(pages).map(([id, link]) => (
              <a key={id} href={link.href} aria-current={page === id ? 'page' : undefined}>{link.title}</a>
            ))}
          </nav>
          <address className="site-footer__contact">
            <a href={`mailto:${contactEmail}`}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
              <span>{contactEmail}</span>
            </a>
          </address>
        </div>
        <small className="site-footer__copyright">© 2026 FRAME. Все права защищены.</small>
      </div>
    </footer>
  );
}

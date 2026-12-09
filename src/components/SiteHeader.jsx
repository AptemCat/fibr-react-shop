import React, { useRef, useState } from 'react';
import { mainNavigation, pages } from '../site.js';

export default function SiteHeader({ page, theme, onThemeChange }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef(null);

  function closeMenuOnEscape(event) {
    if (event.key === 'Escape' && menuOpen) {
      setMenuOpen(false);
      menuButton.current.focus();
    }
  }

  return (
    <header id="top" className="site-header" onKeyDown={closeMenuOnEscape}>
      <div className="shop-shell site-header__inner">
        <a className="wordmark" href={pages.home.href}>
          <span className="wordmark__key" aria-hidden="true">F</span>
          FRAME
        </a>
        <button
          ref={menuButton}
          className="button menu-toggle"
          type="button"
          aria-label="Меню"
          aria-controls="site-menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(open => !open)}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d={menuOpen ? 'm6 6 12 12M18 6 6 18' : 'M4 6h16M4 12h16M4 18h16'} />
          </svg>
        </button>
        <nav id="site-menu" className="site-header__nav" data-open={menuOpen} aria-label="Основная навигация">
          {mainNavigation.map(id => (
            <a key={id} href={pages[id].href} aria-current={page === id ? 'page' : undefined}>{pages[id].title}</a>
          ))}
        </nav>
        <a
          className="button profile-link"
          href={pages.account.href}
          aria-label={pages.account.title}
          aria-current={page === 'account' ? 'page' : undefined}
          title={pages.account.title}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
            <circle cx="12" cy="8" r="3.5" />
            <path d="M5 20v-1a7 7 0 0 1 14 0v1" />
          </svg>
        </a>
        <button className="button theme-toggle" type="button" aria-label="Тёмная тема" aria-pressed={theme === 'dark'} onClick={onThemeChange}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {theme === 'dark' ? (
              <>
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42m0-14.14-1.42 1.42M6.35 17.65l-1.42 1.42" />
              </>
            ) : (
              <path d="M20.9 13.1A9 9 0 0 1 10.9 3.1a9 9 0 1 0 10 10Z" />
            )}
          </svg>
        </button>
      </div>
    </header>
  );
}

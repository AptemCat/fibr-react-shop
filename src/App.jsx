import React, { useEffect, useState } from 'react';
import SiteHeader from './components/SiteHeader.jsx';
import SiteFooter from './components/SiteFooter.jsx';
import BackToTop from './components/BackToTop.jsx';
import AboutPage from './pages/AboutPage.jsx';
import CatalogPage from './pages/CatalogPage.jsx';
import FavoritesPage from './pages/FavoritesPage.jsx';
import HomePage from './pages/HomePage.jsx';
import ProductPage from './pages/ProductPage.jsx';

const pageComponents = {
  home: HomePage,
  catalog: CatalogPage,
  product: ProductPage,
  favorites: FavoritesPage,
  about: AboutPage,
};

function getInitialTheme() {
  try {
    const savedTheme = localStorage.getItem('frame-theme');
    if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme;
  } catch { }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export default function App({ page }) {
  const Page = pageComponents[page] ?? HomePage;
  const [theme, setTheme] = useState(getInitialTheme);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('frame-theme', theme);
    } catch { }
  }, [theme]);

  function toggleTheme() {
    setTheme(current => current === 'dark' ? 'light' : 'dark');
  }

  return (
    <>
      <a className="skip-link" href="#main">К содержанию</a>
      <SiteHeader page={page} theme={theme} onThemeChange={toggleTheme} />
      <Page />
      <SiteFooter page={page} />
      <BackToTop />
    </>
  );
}

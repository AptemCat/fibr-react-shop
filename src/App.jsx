import React, { useEffect, useState } from 'react';
import SiteHeader from './components/SiteHeader.jsx';
import SiteFooter from './components/SiteFooter.jsx';
import BackToTop from './components/BackToTop.jsx';
import AboutPage from './pages/AboutPage.jsx';
import HomePage from './pages/HomePage.jsx';

function getInitialTheme() {
  try {
    const savedTheme = localStorage.getItem('frame-theme');
    if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme;
  } catch { }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export default function App({ page }) {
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
      {page === 'about' ? <AboutPage /> : <HomePage />}
      <SiteFooter page={page} />
      <BackToTop />
    </>
  );
}

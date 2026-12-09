import React, { useContext } from 'react';
import { AppContext } from './components/AppProvider.jsx';
import SiteHeader from './components/SiteHeader.jsx';
import SiteFooter from './components/SiteFooter.jsx';
import BackToTop from './components/BackToTop.jsx';
import AboutPage from './pages/AboutPage.jsx';
import CatalogPage from './pages/CatalogPage.jsx';
import ContactsPage from './pages/ContactsPage.jsx';
import AccountPage from './pages/AccountPage.jsx';
import HomePage from './pages/HomePage.jsx';
import ProductPage from './pages/ProductPage.jsx';

const pageComponents = {
  home: HomePage,
  catalog: CatalogPage,
  product: ProductPage,
  account: AccountPage,
  about: AboutPage,
  contacts: ContactsPage,
};

export default function App({ page }) {
  const Page = pageComponents[page] ?? HomePage;
  const { theme, toggleTheme } = useContext(AppContext);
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

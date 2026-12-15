import React, { useContext, useEffect, useState } from 'react';
import AccountCart from '../components/AccountCart.jsx';
import AccountOrders from '../components/AccountOrders.jsx';
import AccountHistory from '../components/AccountHistory.jsx';
import Breadcrumbs from '../components/Breadcrumbs.jsx';
import { AppContext } from '../components/AppProvider.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { products } from '../products.js';
import { pages } from '../site.js';

function readTab() {
  const tab = new URLSearchParams(window.location.search).get('tab');
  return ['favorites', 'history', 'orders'].includes(tab) ? tab : 'cart';
}

export default function AccountPage() {
  const { cart, favoriteIds, viewedProducts, orders } = useContext(AppContext);
  const favorites = favoriteIds.map(id => products.find(product => product.id === id)).filter(Boolean);

  const cartCount = Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);
  const [activeTab, setActiveTab] = useState(readTab);

  useEffect(() => {
    const syncTab = () => setActiveTab(readTab());
    window.addEventListener('popstate', syncTab); // зд. state истории браузера, не useState!
    return () => window.removeEventListener('popstate', syncTab);
  }, []);

  function selectTab(event, tab) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (tab === activeTab) return;

    const url = new URL(window.location.href);
    url.searchParams.set('tab', tab);
    url.hash = '';
    window.history.pushState(null, '', url);
    setActiveTab(tab);
  }

  return (
    <main id="main" className="shop-shell shop-section" tabIndex={-1}>
      <Breadcrumbs page="account" />
      <h1 className="catalog-title">Личный кабинет</h1>
      <nav className="account-tabs" aria-label="Разделы личного кабинета">
        <a href="?tab=cart" aria-current={activeTab === 'cart' ? 'page' : undefined} onClick={event => selectTab(event, 'cart')}>
          Корзина <span>({cartCount})</span>
        </a>
        <a href="?tab=favorites" aria-current={activeTab === 'favorites' ? 'page' : undefined} onClick={event => selectTab(event, 'favorites')}>
          Избранное <span>({favorites.length})</span>
        </a>
        <a href="?tab=history" aria-current={activeTab === 'history' ? 'page' : undefined} onClick={event => selectTab(event, 'history')}>
          История просмотра <span>({viewedProducts.length})</span>
        </a>
        <a href="?tab=orders" aria-current={activeTab === 'orders' ? 'page' : undefined} onClick={event => selectTab(event, 'orders')}>
          Заказы <span>({orders.length})</span>
        </a>
      </nav>
      {activeTab === 'cart' && <AccountCart />}
      {activeTab === 'favorites' && (
        <section aria-labelledby="account-favorites">
          <h2 className="shop-section__title" id="account-favorites">Избранное</h2>
          {favorites.length > 0 ? (
            <div className="catalog-grid">
              {favorites.map(product => <ProductCard key={product.id} product={product} />)}
            </div>
          ) : (
            <div className="favorites-empty">
              <p>Пока здесь пусто. Нажмите на звёздочку рядом с фотографией, чтобы сохранить клавиатуру.</p>
              <a className="button shop-button" href={pages.catalog.href}>Перейти в каталог</a>
            </div>
          )}
        </section>
      )}
      {activeTab === 'history' && <AccountHistory products={viewedProducts} />}
      {activeTab === 'orders' && <AccountOrders />}
    </main>
  );
}

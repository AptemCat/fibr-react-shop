import React, { useContext } from 'react';
import AccountCart from '../components/AccountCart.jsx';
import Breadcrumbs from '../components/Breadcrumbs.jsx';
import { AppContext } from '../components/AppProvider.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { products } from '../products.js';
import { pages } from '../site.js';

export default function AccountPage() {
  const { favoriteIds } = useContext(AppContext);
  const favorites = favoriteIds.map(id => products.find(product => product.id === id)).filter(Boolean);

  return (
    <main id="main" className="shop-shell shop-section" tabIndex={-1}>
      <Breadcrumbs page="account" />
      <h1 className="catalog-title">Личный кабинет</h1>
      <AccountCart />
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
    </main>
  );
}

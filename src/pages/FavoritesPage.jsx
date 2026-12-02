import React, { useContext } from 'react';
import Breadcrumbs from '../components/Breadcrumbs.jsx';
import { FavoritesContext } from '../components/FavoritesProvider.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { products } from '../products.js';
import { pages } from '../site.js';

export default function FavoritesPage() {
  const { favoriteIds } = useContext(FavoritesContext);
  const favorites = favoriteIds.map(id => products.find(product => product.id === id)).filter(Boolean);

  return (
    <main id="main" className="shop-shell shop-section" tabIndex={-1}>
      <Breadcrumbs page="favorites" />
      <h1 className="catalog-title">Избранное</h1>
      {favorites.length > 0 ? (
        <div className="catalog-grid">
          {favorites.map(product => <ProductCard key={product.id} product={product} heading="h2" />)}
        </div>
      ) : (
        <div className="favorites-empty">
          <p>Пока здесь пусто. Нажмите на звёздочку рядом с фотографией, чтобы сохранить клавиатуру.</p>
          <a className="button shop-button" href={pages.catalog.href}>Перейти в каталог</a>
        </div>
      )}
    </main>
  );
}

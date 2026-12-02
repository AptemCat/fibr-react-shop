import React, { useContext } from 'react';
import { FavoritesContext } from './FavoritesProvider.jsx';

export default function FavoriteButton({ product }) {
  const { favoriteIds, toggleFavorite } = useContext(FavoritesContext);
  const isFavorite = favoriteIds.includes(product.id);

  return (
    <button
      className="button favorite-button"
      type="button"
      aria-label={`Избранное: ${product.name}`}
      aria-pressed={isFavorite}
      title={isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'}
      onClick={() => toggleFavorite(product.id)}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill={isFavorite ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true">
        <path d="m12 2.8 2.8 5.7 6.3.9-4.55 4.45 1.07 6.28L12 17.17l-5.62 2.96 1.07-6.28L2.9 9.4l6.3-.9z" />
      </svg>
    </button>
  );
}

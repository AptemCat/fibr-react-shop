import React, { createContext, useEffect, useState } from 'react';

const storageKey = 'frame-favorites';

export const FavoritesContext = createContext(null);

function readFavoriteIds() {
  try {
    const ids = JSON.parse(localStorage.getItem(storageKey));
    if (Array.isArray(ids)) return [...new Set(ids.filter(id => typeof id === 'string'))];
  } catch { }
  return [];
}

export default function FavoritesProvider({ children }) {
  const [favoriteIds, setFavoriteIds] = useState(readFavoriteIds);

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(favoriteIds));
    } catch { }
  }, [favoriteIds]);

  function toggleFavorite(id) {
    setFavoriteIds(current => current.includes(id)
      ? current.filter(favoriteId => favoriteId !== id)
      : [...current, id]);
  }

  return (
    <FavoritesContext.Provider value={{ favoriteIds, toggleFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

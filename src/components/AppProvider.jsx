import React, { createContext, useEffect, useState } from 'react';
import { products } from '../products.js';

const storageKey = 'frame-favorites';
const cartKey = 'frame-cart';

export const AppContext = createContext(null);

function readFavoriteIds() {
  try {
    const ids = JSON.parse(localStorage.getItem(storageKey));
    if (Array.isArray(ids)) return [...new Set(ids.filter(id => typeof id === 'string'))];
  } catch { }
  return [];
}

function readCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(cartKey));
    return Object.fromEntries(products.flatMap(({ id, stock }) => {
      const quantity = saved?.[id];
      return Number.isInteger(quantity) && quantity > 0 && stock > 0
        ? [[id, Math.min(stock, quantity)]]
        : [];
    }));
  } catch {
    return {};
  }
}

function getInitialTheme() {
  try {
    const savedTheme = localStorage.getItem('frame-theme');
    if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme;
  } catch { }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export default function AppProvider({ children }) {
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

  const [cart, setCart] = useState(readCart);

  useEffect(() => {
    try {
      localStorage.setItem(cartKey, JSON.stringify(cart));
    } catch { }
  }, [cart]);

  function changeCartQuantity(product, change) {
    setCart(current => {
      const quantity = Math.min(product.stock, (current[product.id] ?? 0) + change);
      if (quantity > 0) return { ...current, [product.id]: quantity };
      const { [product.id]: removed, ...remaining } = current;
      return remaining;
    });
  }

  return (
    <AppContext.Provider value={{ theme, toggleTheme, favoriteIds, toggleFavorite, cart, changeCartQuantity }}>
      {children}
    </AppContext.Provider>
  );
}

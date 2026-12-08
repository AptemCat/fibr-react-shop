import React, { createContext, useCallback, useEffect, useState } from 'react';
import { products } from '../products.js';
import { findPromoCode } from '../promoCodes.js';

const storageKey = 'frame-favorites';
const cartKey = 'frame-cart';
const promoKey = 'frame-cart-promo';

const historyKey = 'frame-view-history';
const historyLimit = 10;

export const AppContext = createContext(null);

function readViewedProductIds() {
  try {
    const ids = JSON.parse(localStorage.getItem(historyKey));
    if (Array.isArray(ids)) {
      return [...new Set(ids.filter(id => typeof id === 'string'))].slice(0, historyLimit);
    }
  } catch { }
  return [];
}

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

function readAppliedPromoCode() {
  try {
    return findPromoCode(localStorage.getItem(promoKey) ?? '')?.code ?? '';
  } catch {
    return '';
  }
}

export default function AppProvider({ children }) {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme);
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
  const cartEmpty = Object.keys(cart).length === 0;
  const [appliedPromoCode, setAppliedPromoCode] = useState(() => cartEmpty ? '' : readAppliedPromoCode());

  useEffect(() => {
    try {
      localStorage.setItem(cartKey, JSON.stringify(cart));
    } catch { }
  }, [cart]);

  useEffect(() => {
    if (cartEmpty) setAppliedPromoCode('');
    try {
      if (!cartEmpty && appliedPromoCode) localStorage.setItem(promoKey, appliedPromoCode);
      else localStorage.removeItem(promoKey);
    } catch { }
  }, [cartEmpty, appliedPromoCode]);

  function changeCartQuantity(product, change) {
    setCart(current => {
      const quantity = Math.min(product.stock, (current[product.id] ?? 0) + change);
      if (quantity > 0) return { ...current, [product.id]: quantity };
      const { [product.id]: removed, ...remaining } = current;
      return remaining;
    });
  }

  const [viewedIds, setViewedIds] = useState(readViewedProductIds);
  const viewedProducts = viewedIds.map(id => products.find(product => product.id === id)).filter(Boolean);

  useEffect(() => {
    const refreshHistory = event => {
      if (event.persisted) setViewedIds(readViewedProductIds());
    };
    window.addEventListener('pageshow', refreshHistory);
    return () => window.removeEventListener('pageshow', refreshHistory);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(historyKey, JSON.stringify(viewedIds));
    } catch { }
  }, [viewedIds]);

  const recordView = useCallback(id => {
    setViewedIds(current => [id, ...current.filter(previousId => previousId !== id)].slice(0, historyLimit));
  }, []);

  return (
    <AppContext.Provider value={{ theme, toggleTheme, favoriteIds, toggleFavorite, cart, changeCartQuantity, appliedPromoCode, setAppliedPromoCode, viewedProducts, recordView }}>
      {children}
    </AppContext.Provider>
  );
}

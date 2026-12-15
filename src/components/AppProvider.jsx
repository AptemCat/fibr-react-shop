import React, { createContext, useCallback, useEffect, useState } from 'react';
import { products } from '../products.js';
import { summarizeCart } from '../cartSummary.js';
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

const ordersKey = 'frame-orders';
const reviewsKey = 'frame-added-reviews';

function readList(key) {
  try {
    const list = JSON.parse(localStorage.getItem(key));
    if (Array.isArray(list)) return list;
  } catch { }
  return [];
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

  const [orders, setOrders] = useState(() => readList(ordersKey));
  const [addedReviews, setAddedReviews] = useState(() => readList(reviewsKey));

  useEffect(() => {
    const refresh = event => {
      if (!event.persisted) return;
      const savedCart = readCart();
      setCart(savedCart);
      setAppliedPromoCode(Object.keys(savedCart).length ? readAppliedPromoCode() : '');
      setOrders(readList(ordersKey));
      setAddedReviews(readList(reviewsKey));
    };
    window.addEventListener('pageshow', refresh);
    return () => window.removeEventListener('pageshow', refresh);
  }, []);

  function placeOrder(method) {
    const summary = summarizeCart(cart, appliedPromoCode);
    if (!summary.items.length) return null;

    const order = {
      ...summary,
      id: `FR-${crypto.getRandomValues(new Uint32Array(2)).join('-')}`,
      date: new Date().toISOString(),
      method,
      promoCode: summary.discount > 0 ? appliedPromoCode : '',
    };

    // Save the order before clearing the cart.
    const nextOrders = [order, ...readList(ordersKey)];
    try {
      localStorage.setItem(ordersKey, JSON.stringify(nextOrders));
    } catch {
      return null;
    }
    setOrders(nextOrders);
    setAppliedPromoCode('');
    setCart({});
    return order;
  }

  function addReview(productId, review) {
    const nextReviews = [{ ...review, productId }, ...readList(reviewsKey)];
    try {
      localStorage.setItem(reviewsKey, JSON.stringify(nextReviews));
    } catch {
      return false;
    }
    setAddedReviews(nextReviews);
    return true;
  }

  function getReviews(product) {
    return [
      ...addedReviews.filter(review => review?.productId === product.id && Number.isInteger(review.rating)
        && review.rating >= 1 && review.rating <= 5 && typeof review.text === 'string' && typeof review.name === 'string'),
      ...product.reviews,
    ];
  }

  return (
    <AppContext.Provider value={{ theme, toggleTheme, favoriteIds, toggleFavorite, cart, changeCartQuantity, appliedPromoCode, setAppliedPromoCode, viewedProducts, recordView, orders, placeOrder, addReview, getReviews }}>
      {children}
    </AppContext.Provider>
  );
}

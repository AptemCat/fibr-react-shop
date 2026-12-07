import React from 'react';
import { createRoot } from 'react-dom/client';
import 'bulma/css/bulma.min.css';
import './styles.css';
import App from './App.jsx';
import AppProvider from './components/AppProvider.jsx';
import { calculateDiscount, describeProduct, formatPrice, getProductStock, products } from './products.js';

if (import.meta.env.DEV) {
  console.table(products.map(product => {
    const discount = calculateDiscount(product.price, product.discount);
    return {
      Товар: product.name,
      Цена: formatPrice(product.price),
      Скидка: formatPrice(discount),
      Итого: formatPrice(product.price - discount),
      Статус: getProductStock(product),
      Описание: describeProduct(product),
    }
  }));
}

const root = document.getElementById('root');
createRoot(root).render(
  <AppProvider>
    <App page={root.dataset.page ?? 'home'} />
  </AppProvider>
);

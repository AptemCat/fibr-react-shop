import React, { useContext, useEffect } from 'react';
import Breadcrumbs from '../components/Breadcrumbs.jsx';
import FavoriteButton from '../components/FavoriteButton.jsx';
import ProductImage from '../components/ProductImage.jsx';
import ProductOffer from '../components/ProductOffer.jsx';
import ProductReviews from '../components/ProductReviews.jsx';
import { products } from '../products.js';
import { pages } from '../site.js';
import { AppContext } from '../components/AppProvider.jsx';

export default function ProductPage() {
  const { recordView } = useContext(AppContext);
  const id = new URLSearchParams(window.location.search).get('id');
  const product = products.find(item => item.id === id);
  const title = product?.name ?? 'Товар не найден';

  useEffect(() => {
    document.title = `${title} — FRAME`;
  }, [title]);

  useEffect(() => {
    if (product) recordView(product.id);
  }, [product, recordView]);

  return (
    <main id="main" className="shop-shell shop-section" tabIndex={-1}>
      <Breadcrumbs page="catalog" currentTitle={title} />
      {product ? (
        <article className="product-detail">
          <h1 className="product-detail__title">{title}</h1>
          <div className="product-detail__layout">
            <figure className="product-detail__media">
              <ProductImage product={product} sizes="(max-width: 899px) calc(100vw - 48px), (max-width: 1248px) 62vw, 740px" />
              <FavoriteButton product={product} />
            </figure>
            <div className="product-detail__body">
              <ProductOffer product={product} />
              <p className="product-detail__description">{product.description}</p>
              <table className="table is-fullwidth product-detail__specs">
                <caption>Характеристики</caption>
                <tbody>
                  <tr><th scope="row">Формат</th><td>{product.layout}</td></tr>
                  <tr><th scope="row">Подключение</th><td>{product.connection.join(', ')}</td></tr>
                  <tr><th scope="row">Hot-swap</th><td>{product.hotSwap ? 'Да' : 'Нет'}</td></tr>
                </tbody>
              </table>
            </div>
          </div>
          <ProductReviews reviews={product.reviews} />
        </article>
      ) : (
        <>
          <h1 className="product-detail__title">{title}</h1>
          <p>Выберите клавиатуру из <a className="product-detail__back" href={pages.catalog.href}>каталога</a>.</p>
        </>
      )}
    </main>
  );
}

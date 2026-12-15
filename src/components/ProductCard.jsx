import React, { useContext } from 'react';
import { AppContext } from './AppProvider.jsx';
import { describeProduct } from '../products.js';
import FavoriteButton from './FavoriteButton.jsx';
import ProductImage from './ProductImage.jsx';
import ProductOffer from './ProductOffer.jsx';
import ProductRating from './ProductRating.jsx';

export default function ProductCard({ product, heading: Heading = 'h3', selectedForComparison = false, onCompareToggle }) {
  const { getReviews } = useContext(AppContext);
  const productUrl = `./product.html?id=${encodeURIComponent(product.id)}`;

  return (
    <article className="product-card">
      <figure className="product-card__media">
        <a className="product-card__image-link" href={productUrl} aria-label={`Подробнее о ${product.name}`}>
          <ProductImage product={product} sizes="(max-width: 768px) calc(100vw - 32px), (max-width: 1023px) 45vw, 380px" lazy />
        </a>
        <FavoriteButton product={product} />
      </figure>
      <div className="product-card__body">
        <Heading className="product-card__name">
          <a href={productUrl}>{product.name}</a>
        </Heading>
        <ProductRating reviews={getReviews(product)} />
        <p className="product-card__specs">{describeProduct(product)}</p>
        <p className="product-card__description">{product.description}</p>
        <ProductOffer product={product} />
        <a className="button shop-button product-card__details" href={productUrl} aria-label={`Подробнее о товаре ${product.name}`}>
          Подробнее
        </a>
        {onCompareToggle && (
          <label className="checkbox product-card__compare">
            <input
              type="checkbox"
              checked={selectedForComparison}
              onChange={() => onCompareToggle(product.id)}
              aria-label={`Сравнить ${product.name}`}
            />
            Сравнить
          </label>
        )}
      </div>
    </article>
  );
}

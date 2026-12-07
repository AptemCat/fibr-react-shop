import React from 'react';
import ProductRating from './ProductRating.jsx';

export default function ProductReviews({ reviews }) {
  return (
    <section className="product-reviews" aria-labelledby="product-reviews">
      <h2 className="shop-section__title" id="product-reviews">Отзывы</h2>
      <ProductRating reviews={reviews} />
      {reviews.length > 0 && (
        <ul className="product-reviews__list">
          {reviews.map(review => (
            <li className="product-review" key={review.name}>
              <p className="product-review__meta">
                <strong>{review.name}</strong>
                <span className="product-rating__stars" aria-hidden="true">
                  {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                </span>
                <span className="is-sr-only">{review.rating} из 5</span>
              </p>
              <p>{review.text}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

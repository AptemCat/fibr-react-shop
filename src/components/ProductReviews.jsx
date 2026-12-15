import React, { useContext } from 'react';
import { AppContext } from './AppProvider.jsx';
import ReviewForm from './ReviewForm.jsx';
import ProductRating from './ProductRating.jsx';

export default function ProductReviews({ product }) {
  const { getReviews } = useContext(AppContext);
  const reviews = getReviews(product);
  return (
    <section className="product-reviews" aria-labelledby="product-reviews">
      <h2 className="shop-section__title" id="product-reviews">Отзывы</h2>
      <ProductRating reviews={reviews} />
      {reviews.length > 0 && (
        <ul className="product-reviews__list">
          {reviews.map((review, index) => (
            <li className="product-review" key={review.id ?? index}>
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
      <ReviewForm productId={product.id} />
    </section>
  );
}

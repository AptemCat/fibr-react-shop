import React from 'react';

const decimal = new Intl.NumberFormat('ru-RU', {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});
const plural = new Intl.PluralRules('ru-RU');
const reviewNouns = { one: 'отзыв', few: 'отзыва', many: 'отзывов' };

export default function ProductRating({ reviews }) {
  const count = reviews.length;
  if (count === 0) return <p className="product-rating">Пока нет отзывов</p>;

  const average = reviews.reduce((sum, review) => sum + review.rating, 0) / count;
  const noun = reviewNouns[plural.select(count)] ?? 'отзывов';

  return (
    <p className="product-rating">
      <span className="product-rating__stars" aria-hidden="true">★</span>
      <strong>{decimal.format(average)} из 5</strong>
      <span>· {count} {noun}</span>
    </p>
  );
}

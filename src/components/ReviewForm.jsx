import React, { useContext, useState } from 'react';
import { AppContext } from './AppProvider.jsx';

export default function ReviewForm({ productId }) {
  const { addReview } = useContext(AppContext);
  const [message, setMessage] = useState('');

  function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = data.get('review-name').trim();
    const text = data.get('review-text').trim();
    const rating = Number(data.get('rating'));
    if (name.length < 2 || text.length < 5 || !Number.isInteger(rating) || rating < 1 || rating > 5) {
      setMessage('Укажите имя, оценку и напишите хотя бы пять символов.');
      return;
    }
    const saved = addReview(productId, { id: String(crypto.getRandomValues(new Uint32Array(2)).join('-')), name, text, rating });
    if (saved) form.reset();
    setMessage(saved ? 'Отзыв добавлен.' : 'Не удалось сохранить отзыв.');
  }

  return (
    <form className="feature-form" onSubmit={submit} aria-labelledby="review-form-title">
      <h3 id="review-form-title">Оставить отзыв</h3>
      <label className="label" htmlFor="review-name">Имя</label>
      <input className="input" id="review-name" name="review-name" required minLength={2} maxLength={70} />
      <fieldset className="review-stars">
        <legend className="label">Оценка</legend>
        {[1, 2, 3, 4, 5].map(rating => (
          <label key={rating}>
            <input type="radio" name="rating" value={rating} required aria-label={`${rating} из 5`} />
            <span aria-hidden="true" />
          </label>
        ))}
      </fieldset>
      <label className="label" htmlFor="review-text">Отзыв</label>
      <textarea className="textarea" id="review-text" name="review-text" rows="3" required minLength={5} maxLength={1000} />
      <button className="button shop-button" type="submit">Добавить отзыв</button>
      {message && <p role="status">{message}</p>}
    </form>
  );
}

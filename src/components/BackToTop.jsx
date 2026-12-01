import React from 'react';

export default function BackToTop() {
  return (
    <button className="button back-to-top" type="button" onClick={() => window.scrollTo(0, 0)}>
      Наверх
    </button>
  );
}

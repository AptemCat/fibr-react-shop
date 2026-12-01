import React from 'react';

export default function ProductImage({ product, sizes, lazy = false }) {
  const imageBase = `${import.meta.env.BASE_URL}images/${product.id}`;

  return (
    <img
      src={`${imageBase}-640.webp`}
      srcSet={`${imageBase}-320.webp 320w, ${imageBase}-640.webp 640w`}
      sizes={sizes}
      width="640"
      height="400"
      alt={product.imageAlt}
      loading={lazy ? 'lazy' : undefined}
      decoding="async"
    />
  );
}

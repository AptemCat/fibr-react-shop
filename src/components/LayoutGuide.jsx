import React from 'react';
import { pages } from '../site.js';

import diagram0 from '../assets/layout-65.svg';
import diagram1 from '../assets/layout-75.svg';
import diagram2 from '../assets/layout-tkl.svg';

const layouts = [
  { format: '65%', title: '65%', description: 'Компактный корпус со стрелками. F1–F12 доступны через Fn.', diagram: diagram0 },
  { format: '75%', title: '75%', description: 'Верхний ряд F1–F12 и стрелки в компактном корпусе.', diagram: diagram1 },
  { format: '80%', title: '80% / TKL', description: 'Отдельные блоки навигации и стрелок. Цифрового блока нет.', diagram: diagram2 },
];

export default function LayoutGuide() {
  return (
    <section id="formats" className="shop-shell shop-section layout-guide">
      <h2 className="shop-section__title">Как выбрать формат</h2>
      <p className="layout-guide__legend"><span aria-hidden="true" /> Жёлтым выделены стрелки и верхний ряд с F-клавишами, если он есть.</p>
      <div className="layout-guide__grid">
        {layouts.map(({ format, title, description, diagram }) => (
          <article className="layout-guide__card" key={format}>
            <img className="layout-guide__diagram" src={diagram} alt="" width="320" height="128" loading="lazy" />
            <h3>{title}</h3>
            <p>{description}</p>
            <a href={`${pages.catalog.href}?format=${encodeURIComponent(format)}`}>Смотреть модели {title}</a>
          </article>
        ))}
      </div>
    </section>
  );
}

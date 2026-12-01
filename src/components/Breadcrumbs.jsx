import React from 'react';
import { pages } from '../site.js';

export default function Breadcrumbs({ page, currentTitle }) {
  return (
    <nav className="breadcrumb breadcrumbs" aria-label="Хлебные крошки">
      <ol>
        <li><a href={pages.home.href}>{pages.home.title}</a></li>
        {currentTitle && <li><a href={pages[page].href}>{pages[page].title}</a></li>}
        <li className="is-active"><span aria-current="page">{currentTitle ?? pages[page].title}</span></li>
      </ol>
    </nav>
  );
}

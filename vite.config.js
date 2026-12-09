import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

function applyInitialTheme() {
  let savedTheme;
  try {
    savedTheme = localStorage.getItem('frame-theme');
  } catch { }
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  document.documentElement.dataset.theme = savedTheme === 'light' || savedTheme === 'dark'
    ? savedTheme
    : systemTheme;
}

export default defineConfig({
  base: './',
  plugins: [{
    name: 'initial-theme',
    transformIndexHtml() {
      return [
        { tag: 'script', children: `(${applyInitialTheme.toString()})();`, injectTo: 'head-prepend' },
        {
          tag: 'style',
          children: ':root { color-scheme: light; background: #f5f3ed; } :root[data-theme="dark"] { color-scheme: dark; background: #191a18; }',
          injectTo: 'head-prepend',
        },
      ];
    },
  }],
  build: {
    rollupOptions: {
      input: {
        home: fileURLToPath(new URL('./index.html', import.meta.url)),
        catalog: fileURLToPath(new URL('./catalog.html', import.meta.url)),
        product: fileURLToPath(new URL('./product.html', import.meta.url)),
        account: fileURLToPath(new URL('./account.html', import.meta.url)),
        about: fileURLToPath(new URL('./about.html', import.meta.url)),
        contacts: fileURLToPath(new URL('./contacts.html', import.meta.url)),
      },
    },
  },
});

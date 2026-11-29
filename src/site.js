import { filterPackages, search } from './search.js';

const root = document.documentElement;
const base = root.dataset.base ?? '/';

// Theme: the inline script in <head> has already applied the stored choice.
document.querySelector('[data-theme-toggle]')?.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  try {
    localStorage.setItem('theme', next);
  } catch {
    /* private mode: the choice just lasts for this page */
  }
});

// Copy buttons on code blocks.
document.addEventListener('click', async (event) => {
  const button = event.target.closest?.('.copy');
  if (!button) return;
  const code = button.parentElement.querySelector('code');
  try {
    await navigator.clipboard.writeText(code.textContent);
    button.textContent = 'Copied';
  } catch {
    button.textContent = 'Press Ctrl+C';
  }
  setTimeout(() => (button.textContent = 'Copy'), 1500);
});

// Documentation search.
const box = document.querySelector('[data-search]');
if (box) {
  const results = document.querySelector('[data-search-results]');
  let index = null;
  const load = async () => (index ??= await (await fetch(`${base}assets/search-index.json`)).json());
  const show = async () => {
    const query = box.value.trim();
    if (!query) {
      results.hidden = true;
      return;
    }
    const hits = search(await load(), query);
    results.replaceChildren(
      ...(hits.length
        ? hits.map((hit) => {
            const li = document.createElement('li');
            const a = document.createElement('a');
            a.href = hit.url;
            a.textContent = hit.title;
            li.append(a);
            return li;
          })
        : [Object.assign(document.createElement('li'), { textContent: 'No results', className: 'none' })]),
    );
    results.hidden = false;
  };
  box.addEventListener('input', show);
  box.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      box.value = '';
      results.hidden = true;
    }
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === '/' && document.activeElement?.tagName !== 'INPUT') {
      event.preventDefault();
      box.focus();
    }
  });
}

// Package filter.
const filter = document.querySelector('[data-package-filter]');
if (filter) {
  const cards = [...document.querySelectorAll('[data-package]')];
  const data = cards.map((card) => ({ name: card.dataset.package, description: card.dataset.description }));
  const none = document.querySelector('[data-package-none]');
  filter.addEventListener('input', () => {
    const keep = new Set(filterPackages(data, filter.value).map((p) => p.name));
    cards.forEach((card) => (card.hidden = !keep.has(card.dataset.package)));
    if (none) none.hidden = cards.some((card) => !card.hidden);
  });
}

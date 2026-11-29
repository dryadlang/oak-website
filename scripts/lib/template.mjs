import { html, raw } from './html.mjs';

const THEME_BOOT =
  "try{var t=localStorage.getItem('theme')||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.dataset.theme=t}catch(e){}";

export const REPO_URL = 'https://github.com/dryadlang/oak';

/**
 * The page around `body`.
 *
 * @param {object} page
 * @param {string} page.base         site base path, ending in `/`
 * @param {string} page.title        page title (the site name is added)
 * @param {string} page.description  meta description
 * @param {string} page.body         trusted HTML
 * @param {'docs'|'packages'|''} [page.section]  which top-level link is current
 */
export function layout({ base, title, description, body, section = '' }) {
  const full = title === 'Oak' ? 'Oak: the package manager for Dryad' : `${title} · Oak`;
  const link = (href, label, key) =>
    html`<a href="${base}${href}"${raw(section === key ? ' aria-current="page"' : '')}>${label}</a>`;
  return `<!doctype html>
${html`<html lang="en" data-base="${base}">`}
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${html`<title>${full}</title>`}
${html`<meta name="description" content="${description}">`}
<meta name="color-scheme" content="light dark">
<script>${THEME_BOOT}</script>
${html`<link rel="stylesheet" href="${base}assets/styles.css">`}
${html`<script type="module" src="${base}assets/site.js"></script>`}
</head>
<body>
<a class="skip" href="#content">Skip to content</a>
<header class="site"><div class="bar">
${html`<a class="brand" href="${base}">oak<span>.</span></a>`}
<nav aria-label="Main">
${link('docs/install/', 'Docs', 'docs')}
${link('packages/', 'Packages', 'packages')}
${html`<a href="${REPO_URL}">GitHub</a>`}
<button class="theme" type="button" data-theme-toggle aria-label="Toggle dark mode">Theme</button>
</nav>
</div></header>
<main id="content">
${body}
</main>
<footer class="site"><div>
<span>Oak is part of <a href="https://github.com/dryadlang">Dryad</a>.</span>
<span>MIT licensed</span>
${html`<a href="${REPO_URL}/issues">Report a problem</a>`}
</div></footer>
</body>
</html>
`;
}

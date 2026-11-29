import { html, raw } from './html.mjs';
import { NAV, neighbours, titleOf } from './nav.mjs';
import { layout, REPO_URL } from './template.mjs';

const TERMINAL = `<span class="prompt">$</span> oak add github:acme/math
Resolving dependencies
Wrote oak.lock
  <span class="dim">fetched</span> @acme/math 1.2.0
  <span class="prompt">+</span> @acme/math 1.2.0
<span class="prompt">Added</span> @acme/math 1.2.0
<span class="prompt">Installed</span> 1 package (1 fetched, 0 cached)`;

const FEATURES = [
  ['Straight from git', 'Packages are git repositories. Depend on a tag range, a tag, a branch or a commit, on GitHub, GitLab, Codeberg or any https or ssh URL.'],
  ['Reproducible', 'oak.lock pins commits and records a hash of every package. The hashes are checked on every install, so a moved tag changes nothing.'],
  ['Safe by default', 'No install scripts: a package is its files. Oak only touches what it installed, and only fetches over https and ssh.'],
  ['One shared store', 'Packages are fetched once into a content-addressed store and copied into each project. Damaged entries repair themselves.'],
  ['Errors that explain', 'When two packages need different versions of a third, Oak says which ones, what they ask for and what exists.'],
  ['Open formats', 'oak.toml and oak.lock are specified, with a conformance suite, so other clients can exist next to the official one.'],
];

export function homePage({ base }) {
  const cards = FEATURES.map(([title, text]) => html`<div class="card"><h3>${title}</h3><p>${text}</p></div>`).join('\n');
  const body = `
<section class="hero">
<h1>The package manager for Dryad.</h1>
<p class="lead">Install libraries straight from git repositories into your project, with a lockfile you can trust.</p>
<div class="actions">
${html`<a class="button primary" href="${base}docs/install/">Get started</a>`}
${html`<a class="button" href="${base}packages/">Browse packages</a>`}
</div>
<div class="code term"><button class="copy" type="button" aria-label="Copy code">Copy</button><pre><code>${TERMINAL}</code></pre></div>
</section>
<section>
<div class="grid">
${cards}
</div>
</section>
<section>
<h2>Quick start</h2>
<ol class="steps">
<li>Install Oak: <code>cargo install --git ${REPO_URL} oak</code></li>
<li>In your project: <code>oak init</code></li>
<li>Add a library: <code>oak add @acme/math</code> by name, or <code>oak add github:owner/repo</code></li>
<li>Import it from Dryad: <code>import { Name } from "@owner/repo";</code></li>
<li>In CI: <code>oak install --locked</code></li>
</ol>
${html`<p>Read the <a href="${base}docs/install/">documentation</a>, or how <a href="${base}docs/dryad/">packages are used from Dryad</a>.</p>`}
</section>`;
  return layout({
    base,
    title: 'Oak',
    description: 'Oak installs Dryad libraries straight from git repositories into your project, with a lockfile that pins commits and verifies hashes.',
    body,
  });
}

function sidebar(base, current) {
  const groups = NAV.map(
    (group) => html`<h4>${group.title}</h4><ul>${group.items.map(
      ([slug, title]) =>
        html`<li><a href="${base}docs/${slug}/"${raw(slug === current ? ' aria-current="page"' : '')}>${title}</a></li>`,
    )}</ul>`,
  ).join('\n');
  return html`<div class="search"><input type="search" placeholder="Search docs (press /)" aria-label="Search the documentation" data-search autocomplete="off"><ul data-search-results hidden></ul></div>${raw(groups)}`;
}

function toc(headings) {
  const items = headings.filter((h) => h.depth === 2 || h.depth === 3);
  if (items.length < 2) return '';
  return html`<h4>On this page</h4><ul>${items.map((h) => html`<li class="d${h.depth}"><a href="#${h.id}">${h.text}</a></li>`)}</ul>`;
}

function pager(base, slug) {
  const { prev, next } = neighbours(slug);
  const cell = (target, label) =>
    target ? html`<a href="${base}docs/${target}/"><small>${label}</small>${titleOf(target)}</a>` : '<span></span>';
  return `<nav class="pager" aria-label="Pages">${cell(prev, 'Previous')}${cell(next, 'Next')}</nav>`;
}

export function docsPage({ base, slug, doc }) {
  const body = `<div class="docs">
<aside class="sidebar" aria-label="Documentation">${sidebar(base, slug)}</aside>
<article>
${doc.html}
${html`<p class="edit"><a href="${REPO_URL}/blob/main/docs/${doc.file}">Edit this page on GitHub</a></p>`}
${pager(base, slug)}
</article>
<aside class="toc" aria-label="On this page">${toc(doc.headings)}</aside>
</div>`;
  return layout({
    base,
    title: doc.title,
    description: doc.text.slice(0, 160).trim(),
    body,
    section: 'docs',
  });
}

export function docsIndexRedirect(base) {
  const target = `${base}docs/install/`;
  return html`<!doctype html><meta charset="utf-8"><title>Oak documentation</title><meta http-equiv="refresh" content="0; url=${target}"><link rel="canonical" href="${target}"><a href="${target}">Oak documentation</a>`;
}

export function packagesPage({ base, packages }) {
  const cards = packages
    .map(
      (p) => html`<div class="card package" data-package="${p.name}" data-description="${p.description ?? ''}">
<h3>${p.name} <small>${p.version}</small></h3>
<p>${p.description ?? 'No description.'}</p>
<div class="code"><button class="copy" type="button" aria-label="Copy code">Copy</button><pre><code>oak add ${p.name}</code></pre></div>
<div class="meta">${p.license ? html`<span>${p.license}</span>` : ''}<a href="${p.url}">Repository</a></div>
</div>`,
    )
    .join('\n');
  const content =
    packages.length === 0
      ? html`<div class="empty"><p><strong>No packages are listed yet.</strong></p><p>Packages are listed in the <a href="https://github.com/dryadlang/registry">registry</a>: one small file per package, added with a pull request. A package needs an <code>oak.toml</code> and a version tag such as <code>v1.0.0</code>.</p><p>You do not need to be listed to use a package: <code>oak add github:owner/repo</code> works with any repository.</p></div>`
      : `<div class="filter"><input type="search" placeholder="Filter packages" aria-label="Filter packages" data-package-filter></div><div class="grid">${cards}</div><p data-package-none hidden>No package matches.</p>`;
  const body = `<section class="packages"><h1>Packages</h1>
<p>Libraries listed in the <a href="https://github.com/dryadlang/registry">registry</a>, which <code>oak add NAME</code> also uses. Oak installs from git, so any repository with an <code>oak.toml</code> works whether it is listed here or not.</p>
${content}
</section>`;
  return layout({
    base,
    title: 'Packages',
    description: 'Dryad libraries listed in the Oak package index.',
    body,
    section: 'packages',
  });
}

export function notFoundPage({ base }) {
  const body = html`<section class="hero"><h1>Page not found</h1><p class="lead">That page does not exist. Try the <a href="${base}docs/install/">documentation</a> or the <a href="${base}">home page</a>.</p></section>`;
  return layout({ base, title: 'Page not found', description: 'This page does not exist.', body });
}

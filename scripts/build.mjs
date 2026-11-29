import { cp, mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { slugOf } from './lib/links.mjs';
import { renderMarkdown } from './lib/markdown.mjs';
import { ORDER } from './lib/nav.mjs';
import { docsIndexRedirect, docsPage, homePage, notFoundPage, packagesPage } from './lib/pages.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

async function markdownFiles(dir, prefix = '') {
  const found = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const relative = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) found.push(...(await markdownFiles(path.join(dir, entry.name), relative)));
    else if (entry.name.endsWith('.md')) found.push(relative);
  }
  return found.sort();
}

async function write(file, content) {
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, String(content));
}

async function readPackages(file) {
  try {
    return JSON.parse(await readFile(file, 'utf8')).packages ?? [];
  } catch (error) {
    if (error.code === 'ENOENT') return [];
    throw error;
  }
}

/**
 * Builds the site.
 *
 * @param {object} options
 * @param {string} options.docsDir   the Oak repository's docs/ directory
 * @param {string} options.outDir
 * @param {string} [options.base]    base path, `/` or `/something/`
 * @param {string} [options.siteUrl] absolute URL of the site, for the sitemap
 * @param {string} [options.packagesFile]
 * @returns {Promise<{pages: number}>}
 */
export async function build({ docsDir, outDir, base = '/', siteUrl = '', packagesFile = path.join(ROOT, 'data/packages.json') }) {
  if (!base.startsWith('/') || !base.endsWith('/')) throw new Error(`base must start and end with "/": ${base}`);
  const files = await markdownFiles(docsDir).catch((error) => {
    if (error.code === 'ENOENT') throw new Error(`${docsDir} does not exist: run "pnpm sync" first to copy the documentation from the Oak repository`);
    throw error;
  });
  const slugs = new Map(files.map((file) => [slugOf(file), file]));
  const unlisted = [...slugs.keys()].filter((slug) => !ORDER.includes(slug));
  const missing = ORDER.filter((slug) => !slugs.has(slug));
  if (unlisted.length || missing.length) {
    throw new Error(
      `navigation and documents disagree. Not in the navigation: ${unlisted.join(', ') || 'none'}. Not found: ${missing.join(', ') || 'none'}.`,
    );
  }

  await rm(outDir, { recursive: true, force: true });
  const known = new Set(files);
  const searchIndex = [];
  const urls = [''];
  for (const slug of ORDER) {
    const file = slugs.get(slug);
    const rendered = renderMarkdown(await readFile(path.join(docsDir, file), 'utf8'), { file, docs: known, base });
    const doc = { ...rendered, file };
    await write(path.join(outDir, 'docs', slug, 'index.html'), docsPage({ base, slug, doc }));
    searchIndex.push({
      title: doc.title,
      url: `${base}docs/${slug}/`,
      headings: doc.headings.filter((h) => h.depth > 1).map((h) => h.text),
      text: doc.text,
    });
    urls.push(`docs/${slug}/`);
  }

  await write(path.join(outDir, 'index.html'), homePage({ base }));
  await write(path.join(outDir, 'docs', 'index.html'), docsIndexRedirect(base));
  await write(path.join(outDir, 'packages', 'index.html'), packagesPage({ base, packages: await readPackages(packagesFile) }));
  urls.push('packages/');
  await write(path.join(outDir, '404.html'), notFoundPage({ base }));
  await write(path.join(outDir, '.nojekyll'), '');

  for (const asset of ['styles.css', 'site.js', 'search.js']) {
    await cp(path.join(ROOT, 'src', asset), path.join(outDir, 'assets', asset));
  }
  await write(path.join(outDir, 'assets', 'search-index.json'), JSON.stringify(searchIndex));

  const root = siteUrl.replace(/\/$/, '');
  await write(path.join(outDir, 'robots.txt'), `User-agent: *\nAllow: /\n${root ? `Sitemap: ${root}${base}sitemap.xml\n` : ''}`);
  if (root) {
    const entries = urls.map((u) => `<url><loc>${root}${base}${u}</loc></url>`).join('');
    await write(
      path.join(outDir, 'sitemap.xml'),
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries}</urlset>\n`,
    );
  }
  return { pages: urls.length + 1 };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const result = await build({
    docsDir: process.env.DOCS_DIR ?? path.join(ROOT, 'content/docs'),
    outDir: process.env.OUT_DIR ?? path.join(ROOT, 'dist'),
    base: process.env.SITE_BASE ?? '/',
    siteUrl: process.env.SITE_URL ?? '',
  });
  console.log(`Built ${result.pages} pages`);
}

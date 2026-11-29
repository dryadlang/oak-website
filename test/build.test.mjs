import assert from 'node:assert/strict';
import { access, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { test } from 'node:test';
import { build } from '../scripts/build.mjs';
import { ORDER } from '../scripts/lib/nav.mjs';
import { fixtureDocs, tempDir } from './helpers.mjs';

const exists = (file) => access(file).then(() => true, () => false);
const read = (dir, file) => readFile(path.join(dir, file), 'utf8');

async function built(options = {}, overrides = {}) {
  const docsDir = await fixtureDocs(overrides);
  const outDir = path.join(await tempDir(), 'dist');
  const packagesFile = path.join(await tempDir(), 'none.json');
  const result = await build({ docsDir, outDir, packagesFile, ...options });
  return { outDir, docsDir, result, packagesFile };
}

test('every page, asset and the search index are written', async () => {
  const { outDir, result } = await built();
  for (const slug of ORDER) assert.ok(await exists(path.join(outDir, 'docs', slug, 'index.html')), slug);
  for (const file of ['index.html', 'docs/index.html', 'packages/index.html', '404.html', '.nojekyll', 'robots.txt', 'assets/styles.css', 'assets/site.js', 'assets/search.js', 'assets/search-index.json']) {
    assert.ok(await exists(path.join(outDir, file)), file);
  }
  assert.equal(result.pages, ORDER.length + 3);
  const search = JSON.parse(await read(outDir, 'assets/search-index.json'));
  assert.equal(search.length, ORDER.length);
  assert.deepEqual(search[0], { title: 'install page', url: '/docs/install/', headings: ['Part one', 'Part two'], text: search[0].text });
  assert.ok(!search[0].text.includes('oak install'), 'code is not searchable text');
  assert.equal(await read(outDir, 'robots.txt'), 'User-agent: *\nAllow: /\n');
  assert.ok(!(await exists(path.join(outDir, 'sitemap.xml'))));
});

test('a docs page has navigation, a table of contents and neighbours', async () => {
  const { outDir } = await built();
  const page = await read(outDir, 'docs/commands/index.html');
  assert.match(page, /<title>commands page · Oak<\/title>/);
  assert.match(page, /<a href="\/docs\/commands\/" aria-current="page">Commands<\/a>/);
  assert.match(page, /<h4>On this page<\/h4>/);
  assert.match(page, /<small>Previous<\/small>Installing/);
  assert.match(page, /<small>Next<\/small>Using packages from Dryad/);
  assert.match(page, /blob\/main\/docs\/commands\.md">Edit this page/);
  assert.match(await read(outDir, 'docs/spec/index.html'), /blob\/main\/docs\/spec\/README\.md/);
  assert.match(await read(outDir, 'docs/index.html'), /url=\/docs\/install\//);
  const home = await read(outDir, 'index.html');
  assert.match(home, /<title>Oak: the package manager for Dryad<\/title>/);
  assert.match(home, /oak add github:acme\/math/);
  assert.match(await read(outDir, '404.html'), /Page not found/);
});

test('a base path and a site URL are applied everywhere', async () => {
  const { outDir } = await built({ base: '/oak-website/', siteUrl: 'https://dryadlang.github.io/' });
  const home = await read(outDir, 'index.html');
  assert.match(home, /href="\/oak-website\/assets\/styles\.css"/);
  assert.match(home, /data-base="\/oak-website\/"/);
  assert.ok(!/href="\/docs\//.test(home));
  const search = JSON.parse(await read(outDir, 'assets/search-index.json'));
  assert.equal(search[0].url, '/oak-website/docs/install/');
  const sitemap = await read(outDir, 'sitemap.xml');
  assert.match(sitemap, /<loc>https:\/\/dryadlang\.github\.io\/oak-website\/<\/loc>/);
  assert.match(sitemap, /<loc>https:\/\/dryadlang\.github\.io\/oak-website\/docs\/install\/<\/loc>/);
  assert.match(sitemap, /packages\//);
  assert.match(await read(outDir, 'robots.txt'), /Sitemap: https:\/\/dryadlang\.github\.io\/oak-website\/sitemap\.xml/);
});

test('a base path must start and end with a slash', async () => {
  for (const base of ['oak', '/oak', 'oak/', '']) await assert.rejects(built({ base }), /base must start and end/);
});

test('documents and navigation have to agree', async () => {
  const docsDir = await fixtureDocs();
  await writeFile(path.join(docsDir, 'extra.md'), '# Extra\n');
  await assert.rejects(build({ docsDir, outDir: path.join(await tempDir(), 'd') }), /Not in the navigation: extra/);
  const partial = await tempDir();
  await writeFile(path.join(partial, 'install.md'), '# I\n');
  await assert.rejects(build({ docsDir: partial, outDir: path.join(await tempDir(), 'd') }), /Not found: commands, dryad/);
});

test('a broken link in a document fails the build', async () => {
  await assert.rejects(built({}, { 'install.md': '# Install\n\n[x](nowhere.md)\n' }), /nowhere\.md/);
});

test('the packages page lists packages, escapes them and has a filter', async () => {
  const docsDir = await fixtureDocs();
  const dir = await tempDir();
  const packagesFile = path.join(dir, 'packages.json');
  await writeFile(
    packagesFile,
    JSON.stringify({
      packages: [
        { name: '@acme/math', version: '1.2.0', description: 'Numbers <script>alert(1)</script>', license: 'MIT', url: 'https://github.com/acme/math', add: 'github:acme/math' },
        { name: 'geom', version: '0.3.0', description: null, license: null, url: 'https://example.com/geom', add: 'https://example.com/geom' },
      ],
    }),
  );
  const outDir = path.join(dir, 'dist');
  await build({ docsDir, outDir, packagesFile });
  const page = await read(outDir, 'packages/index.html');
  assert.match(page, /data-package="@acme\/math"/);
  assert.match(page, /oak add github:acme\/math/);
  assert.match(page, /Numbers &lt;script&gt;alert\(1\)&lt;\/script&gt;/);
  assert.ok(!page.includes('<script>alert'));
  assert.match(page, /No description\./);
  assert.match(page, /data-package-filter/);
  assert.ok(!page.includes('No packages are listed yet'));
});

test('without packages the page explains how to be listed', async () => {
  const { outDir } = await built();
  const page = await read(outDir, 'packages/index.html');
  assert.match(page, /No packages are listed yet/);
  assert.match(page, /index\/sources\.json/);
  assert.ok(!page.includes('data-package-filter'));
});

test('an unreadable packages file is an error, a missing one is not', async () => {
  const docsDir = await fixtureDocs();
  const dir = await tempDir();
  const packagesFile = path.join(dir, 'packages.json');
  await writeFile(packagesFile, '{ not json');
  await assert.rejects(build({ docsDir, outDir: path.join(dir, 'd'), packagesFile }), /JSON/);
  await writeFile(packagesFile, '{}');
  await build({ docsDir, outDir: path.join(dir, 'd'), packagesFile });
});

test('a missing documentation directory says how to get it', async () => {
  const outDir = path.join(await tempDir(), 'd');
  await assert.rejects(build({ docsDir: path.join(await tempDir(), 'absent'), outDir }), /run "pnpm sync" first/);
});

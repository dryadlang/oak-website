import assert from 'node:assert/strict';
import { test } from 'node:test';
import { renderMarkdown } from '../scripts/lib/markdown.mjs';

const docs = new Set(['install.md', 'commands.md']);
const render = (source, extra = {}) => renderMarkdown(source, { file: 'install.md', docs, ...extra });

test('headings get ids and anchors, and are collected', () => {
  const doc = render('# Title\n\n## What `oak` does\n\n### Part\n\n## What `oak` does\n');
  assert.equal(doc.title, 'Title');
  assert.deepEqual(
    doc.headings.map((h) => [h.depth, h.text, h.id]),
    [[1, 'Title', 'title'], [2, 'What oak does', 'what-oak-does'], [3, 'Part', 'part'], [2, 'What oak does', 'what-oak-does-1']],
  );
  assert.match(doc.html, /<h1 id="title">Title<\/h1>/);
  assert.match(doc.html, /<h2 id="what-oak-does"><a class="anchor" href="#what-oak-does" aria-label="Link to this section">#<\/a>What <code>oak<\/code> does<\/h2>/);
});

test('code blocks are escaped and get a copy button', () => {
  const doc = render('# T\n\n```sh\necho "<b>" && true\n```\n\n```\nplain\n```\n');
  assert.match(doc.html, /<button class="copy"[^>]*>Copy<\/button><pre><code class="language-sh">echo &quot;&lt;b&gt;&quot; &amp;&amp; true<\/code>/);
  assert.match(doc.html, /<pre><code>plain<\/code>/);
  assert.equal(render('# T\n\n```a"b\nx\n```\n').html.includes('language-a&quot;b'), true);
});

test('links are rewritten and tables are wrapped', () => {
  const doc = render('# T\n\nSee [commands](commands.md#output) and [web](https://example.com).\n\n| a | b |\n|---|---|\n| 1 | 2 |\n', { base: '/s/' });
  assert.match(doc.html, /href="\/s\/docs\/commands\/#output"/);
  assert.match(doc.html, /href="https:\/\/example.com"/);
  assert.match(doc.html, /<div class="table-wrap"><table>[\s\S]*<\/table><\/div>/);
});

test('a broken link fails the render', () => {
  assert.throws(() => render('# T\n\n[x](missing.md)\n'), /missing\.md/);
});

test('plain text for search leaves out code and markup', () => {
  const doc = render('# T\n\nSome **bold** text with `code` and [a link](commands.md).\n\n```sh\nsecret-command\n```\n');
  assert.ok(doc.text.includes('Some bold text with code and a link'), doc.text);
  assert.ok(!doc.text.includes('secret-command'));
});

test('a document without a title falls back to its file name', () => {
  assert.equal(render('Only text\n').title, 'install.md');
});

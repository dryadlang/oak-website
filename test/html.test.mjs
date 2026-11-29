import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createSlugger, escapeHtml, html, raw, Raw } from '../scripts/lib/html.mjs';

test('escapeHtml escapes the five characters', () => {
  assert.equal(escapeHtml(`<a href="x">'&'</a>`), '&lt;a href=&quot;x&quot;&gt;&#39;&amp;&#39;&lt;/a&gt;');
  assert.equal(escapeHtml(5), '5');
});

test('html escapes values, keeps Raw, joins arrays and prints as text', () => {
  const unsafe = '<script>x</script>';
  const out = html`<p>${unsafe}${raw('<b>ok</b>')}${[html`<i>${'&'}</i>`, 'a<b']}${null}${undefined}</p>`;
  assert.ok(out instanceof Raw);
  assert.equal(`${out}`, '<p>&lt;script&gt;x&lt;/script&gt;<b>ok</b><i>&amp;</i>a&lt;b</p>');
});

test('raw leaves a Raw alone and wraps anything else', () => {
  const r = raw('<b>');
  assert.equal(raw(r), r);
  assert.equal(String(raw(3)), '3');
});

test('slugger gives GitHub-style, unique ids', () => {
  const slug = createSlugger();
  assert.equal(slug('What happens'), 'what-happens');
  assert.equal(slug('What happens'), 'what-happens-1');
  assert.equal(slug('What happens'), 'what-happens-2');
  assert.equal(slug('`oak add` SPEC [--tag]'), 'oak-add-spec---tag');
  assert.equal(slug('Ünïcode & more'), 'ünïcode-more');
  assert.equal(slug('***'), 'section');
});

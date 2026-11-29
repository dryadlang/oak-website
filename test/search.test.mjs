import assert from 'node:assert/strict';
import { test } from 'node:test';
import { filterPackages, search, tokenize } from '../src/search.js';

const index = [
  { title: 'Installing', url: '/a', headings: ['Modes', 'Lockfile handling'], text: 'oak install makes dryad_modules match' },
  { title: 'The lockfile', url: '/b', headings: ['Format'], text: 'pins commits and records checksums' },
  { title: 'Store', url: '/c', headings: [], text: 'content addressed, with lockfile hashes' },
];

test('tokenize lowercases and drops short words', () => {
  assert.deepEqual(tokenize('The  Lock-file, a b'), ['the', 'lock-file']);
  assert.deepEqual(tokenize('@acme/math v1.2'), ['@acme/math', 'v1.2']);
  assert.deepEqual(tokenize('  '), []);
});

test('results need every word and rank titles above headings above text', () => {
  assert.deepEqual(search(index, 'lockfile').map((e) => e.url), ['/b', '/a', '/c']);
  assert.deepEqual(search(index, 'lockfile hashes').map((e) => e.url), ['/c']);
  assert.deepEqual(search(index, 'nothing here'), []);
  assert.deepEqual(search(index, ''), []);
  assert.equal(search(index, 'lockfile', 2).length, 2);
});

test('ties are broken by title', () => {
  const tied = [{ title: 'B', url: '/b', headings: [], text: 'word' }, { title: 'A', url: '/a', headings: [], text: 'word' }];
  assert.deepEqual(search(tied, 'word').map((e) => e.url), ['/a', '/b']);
});

test('packages are filtered by name and description', () => {
  const packages = [{ name: '@acme/math', description: 'Numbers' }, { name: 'geom', description: null }, { name: 'plain' }];
  assert.deepEqual(filterPackages(packages, 'acme').map((p) => p.name), ['@acme/math']);
  assert.deepEqual(filterPackages(packages, 'numbers acme').map((p) => p.name), ['@acme/math']);
  assert.deepEqual(filterPackages(packages, 'geom').map((p) => p.name), ['geom']);
  assert.equal(filterPackages(packages, '').length, 3);
  assert.equal(filterPackages(packages, 'zzz').length, 0);
});

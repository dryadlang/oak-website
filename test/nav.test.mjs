import assert from 'node:assert/strict';
import { test } from 'node:test';
import { NAV, neighbours, ORDER, titleOf } from '../scripts/lib/nav.mjs';

test('every document is listed once', () => {
  assert.equal(new Set(ORDER).size, ORDER.length);
  assert.equal(ORDER.length, NAV.reduce((n, g) => n + g.items.length, 0));
});

test('neighbours follow the reading order', () => {
  assert.deepEqual(neighbours(ORDER[0]), { prev: null, next: ORDER[1] });
  assert.deepEqual(neighbours(ORDER[2]), { prev: ORDER[1], next: ORDER[3] });
  assert.deepEqual(neighbours(ORDER.at(-1)), { prev: ORDER.at(-2), next: null });
  assert.deepEqual(neighbours('unknown'), { prev: null, next: null });
});

test('titles come from the navigation', () => {
  assert.equal(titleOf('spec/manifest'), 'oak.toml');
  assert.equal(titleOf('unknown'), 'unknown');
});

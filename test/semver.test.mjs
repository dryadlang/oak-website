import assert from 'node:assert/strict';
import { test } from 'node:test';
import { compareVersions, parseVersion } from '../scripts/lib/semver.mjs';

test('versions parse or are rejected', () => {
  assert.deepEqual(parseVersion('1.2.3'), { major: 1, minor: 2, patch: 3, pre: null });
  assert.deepEqual(parseVersion('1.0.0-rc.1+build5'), { major: 1, minor: 0, patch: 0, pre: 'rc.1' });
  for (const bad of ['1.2', '01.2.3', 'v1.2.3', '1.2.3.4', '', 'x']) assert.equal(parseVersion(bad), null, bad);
});

test('ordering follows semver', () => {
  const sorted = ['1.0.0', '2.0.0', '1.10.0', '1.2.0', '1.2.0-rc.1', '1.2.0-alpha'].map(parseVersion).sort(compareVersions);
  assert.deepEqual(
    sorted.map((v) => `${v.major}.${v.minor}.${v.patch}${v.pre ? `-${v.pre}` : ''}`),
    ['1.0.0', '1.2.0-alpha', '1.2.0-rc.1', '1.2.0', '1.10.0', '2.0.0'],
  );
  assert.equal(compareVersions(parseVersion('1.0.0'), parseVersion('1.0.0')), 0);
});

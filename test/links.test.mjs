import assert from 'node:assert/strict';
import { test } from 'node:test';
import { BrokenLinkError, REPO_BLOB, resolveLink, slugOf } from '../scripts/lib/links.mjs';

const docs = new Set(['install.md', 'commands.md', 'spec/README.md', 'spec/manifest.md']);

test('slugs drop the extension and README', () => {
  assert.equal(slugOf('install.md'), 'install');
  assert.equal(slugOf('spec/manifest.md'), 'spec/manifest');
  assert.equal(slugOf('spec/README.md'), 'spec');
  assert.equal(slugOf('README.md'), '');
});

test('links are rewritten by what they point at', () => {
  const cases = [
    // [href, from, base, expected]
    ['#output', 'install.md', '/', '#output'],
    ['', 'install.md', '/', ''],
    ['https://example.com/x.md', 'install.md', '/', 'https://example.com/x.md'],
    ['mailto:a@b.c', 'install.md', '/', 'mailto:a@b.c'],
    ['//cdn.example/x', 'install.md', '/', '//cdn.example/x'],
    ['commands.md', 'install.md', '/', '/docs/commands/'],
    ['commands.md#output', 'install.md', '/site/', '/site/docs/commands/#output'],
    ['spec/manifest.md', 'install.md', '/', '/docs/spec/manifest/'],
    ['../install.md', 'spec/manifest.md', '/', '/docs/install/'],
    ['README.md', 'spec/manifest.md', '/', '/docs/spec/'],
    ['../crates/oak-spec/src/lib.rs', 'install.md', '/', `${REPO_BLOB}crates/oak-spec/src/lib.rs`],
    ['../README.md#status', 'install.md', '/', `${REPO_BLOB}README.md#status`],
    ['diagram.png', 'spec/manifest.md', '/', `${REPO_BLOB}docs/spec/diagram.png`],
  ];
  for (const [href, from, base, expected] of cases) {
    assert.equal(resolveLink(href, from, docs, base), expected, `${href} in ${from}`);
  }
});

test('a link to a missing document, or out of the repository, fails the build', () => {
  assert.throws(() => resolveLink('nope.md', 'install.md', docs), BrokenLinkError);
  assert.throws(() => resolveLink('nope.md', 'install.md', docs), /install\.md: link nope\.md points at nope\.md/);
  assert.throws(() => resolveLink('../../etc/passwd', 'install.md', docs), /leaves the repository/);
  assert.throws(() => resolveLink('..', 'install.md', docs), /leaves the repository/);
});

import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { test } from 'node:test';
import { sync } from '../scripts/sync-docs.mjs';
import { tempDir } from './helpers.mjs';

test('docs are copied from a local checkout, replacing what was there', async () => {
  const from = await tempDir();
  await mkdir(path.join(from, 'spec'));
  await writeFile(path.join(from, 'install.md'), 'new');
  await writeFile(path.join(from, 'spec', 'README.md'), 'spec');
  const to = path.join(await tempDir(), 'content');
  await mkdir(to);
  await writeFile(path.join(to, 'stale.md'), 'old');
  assert.equal(await sync({ from, to }), from);
  assert.equal(await readFile(path.join(to, 'install.md'), 'utf8'), 'new');
  assert.equal(await readFile(path.join(to, 'spec', 'README.md'), 'utf8'), 'spec');
  await assert.rejects(readFile(path.join(to, 'stale.md')));
});

test('without a local copy the repository is cloned at a ref', async () => {
  // A stand-in repository reached through git's insteadOf, so no network is used.
  const remote = await tempDir();
  const git = (...args) => execFileSync('git', args, { cwd: remote, env: { ...process.env, GIT_CONFIG_GLOBAL: '/dev/null', GIT_AUTHOR_NAME: 't', GIT_AUTHOR_EMAIL: 't@x', GIT_COMMITTER_NAME: 't', GIT_COMMITTER_EMAIL: 't@x' } });
  git('init', '--quiet', '--initial-branch=main');
  await mkdir(path.join(remote, 'docs'));
  await writeFile(path.join(remote, 'docs', 'install.md'), 'cloned');
  git('add', '-A');
  git('commit', '--quiet', '-m', 'docs');
  const config = await tempDir();
  const gitconfig = path.join(config, 'gitconfig');
  await writeFile(gitconfig, `[url "file://${remote}"]\n\tinsteadOf = https://github.com/dryadlang/oak\n`);
  const previous = { ...process.env };
  process.env.GIT_CONFIG_GLOBAL = gitconfig;
  try {
    const to = path.join(await tempDir(), 'content');
    await sync({ from: undefined, ref: 'main', to });
    assert.equal(await readFile(path.join(to, 'install.md'), 'utf8'), 'cloned');
    await assert.rejects(sync({ from: undefined, ref: 'no-such-ref', to }));
  } finally {
    process.env.GIT_CONFIG_GLOBAL = previous.GIT_CONFIG_GLOBAL;
    if (previous.GIT_CONFIG_GLOBAL === undefined) delete process.env.GIT_CONFIG_GLOBAL;
  }
});

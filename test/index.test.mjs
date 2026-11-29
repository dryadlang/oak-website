import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { test } from 'node:test';
import { main } from '../scripts/build-index.mjs';
import { nameOfEntry, readRegistry } from '../scripts/lib/registry.mjs';
import { addArgument, buildIndex, gitRunner, IndexError, packageRecord, readRepository, validateUrl, versionTags } from '../scripts/lib/index.mjs';
import { tempDir } from './helpers.mjs';

const SHA = 'a'.repeat(40);
const SHA2 = 'b'.repeat(40);

test('repository URLs are checked before git sees them', () => {
  assert.equal(validateUrl('https://github.com/acme/math').hostname, 'github.com');
  const bad = [
    ['', /non-empty/],
    [42, /non-empty/],
    ['-oProxyCommand=x', /start with "-"/],
    ['https://example.com/a b', /whitespace/],
    ['https://example.com/a\nb', /whitespace/],
    ['not a url', /whitespace/],
    ['example.com/x', /not a URL/],
    ['http://example.com/x', /only https/],
    ['ssh://git@example.com/x', /only https/],
    ['file:///tmp/x', /only https/],
    ['https://user:pass@example.com/x', /credentials/],
    ['https://user@example.com/x', /credentials/],
  ];
  for (const [url, message] of bad) assert.throws(() => validateUrl(url), (e) => e instanceof IndexError && message.test(e.message), String(url));
  assert.equal(validateUrl('file:///tmp/x', ['file']).protocol, 'file:');
});

test('the add argument is the shorthand on known hosts', () => {
  assert.equal(addArgument('https://github.com/acme/math'), 'github:acme/math');
  assert.equal(addArgument('https://github.com/acme/math.git'), 'github:acme/math');
  assert.equal(addArgument('https://gitlab.com/g/p/'), 'gitlab:g/p');
  assert.equal(addArgument('https://codeberg.org/o/r'), 'codeberg:o/r');
  assert.equal(addArgument('https://github.com/a/b/c'), 'https://github.com/a/b/c');
  assert.equal(addArgument('https://example.com/a/b'), 'https://example.com/a/b');
});

test('version tags: releases only, newest first, annotated tags peeled', () => {
  const lines = [
    `${SHA}\trefs/tags/v1.0.0`,
    `${SHA}\trefs/tags/v1.10.0`,
    `${SHA}\trefs/tags/v1.2.0`,
    `${SHA2}\trefs/tags/v1.2.0^{}`,
    `${SHA}\trefs/tags/v2.0.0-rc.1`,
    `${SHA}\trefs/tags/release-3`,
    `${SHA}\trefs/tags/v1.2`,
    'garbage',
  ].join('\n');
  const tags = versionTags(lines);
  assert.deepEqual(tags.map((t) => t.text), ['1.10.0', '1.2.0', '1.0.0']);
  assert.equal(tags.find((t) => t.text === '1.2.0').commit, SHA2);
  assert.deepEqual(versionTags(`${SHA2}\trefs/tags/v1.2.0^{}\n${SHA}\trefs/tags/v1.2.0`)[0].commit, SHA2);
  assert.deepEqual(versionTags(''), []);
});

const at = { url: 'https://github.com/acme/math', tag: 'v1.2.0', commit: SHA };

test('a manifest becomes a record', () => {
  const record = packageRecord(
    '[package]\nname = "@acme/math"\nversion = "1.2.0"\ndescription = "Numbers"\nlicense = "MIT"\n[dependencies]\nzeta = "github:a/z@^1"\nalpha = { path = "../a" }\n',
    at,
  );
  assert.deepEqual(record, {
    name: '@acme/math', version: '1.2.0', description: 'Numbers', license: 'MIT', url: at.url, tag: 'v1.2.0', commit: SHA,
    dependencies: ['alpha', 'zeta'], add: 'github:acme/math',
  });
  const bare = packageRecord('[package]\nname = "x"\nversion = "1.2.0"\n', at);
  assert.deepEqual([bare.description, bare.license, bare.dependencies], [null, null, []]);
});

test('a bad manifest is rejected with the reason', () => {
  const cases = [
    ['not toml [', /not valid TOML/],
    ['x = 1', /no \[package\] table/],
    ['[package]\nname = "Bad Name"\nversion = "1.2.0"', /invalid package name/],
    ['[package]\nname = "-x"\nversion = "1.2.0"', /invalid package name/],
    ['[package]\nversion = "1.2.0"', /invalid package name/],
    ['[package]\nname = "x"\nversion = "1.3.0"', /declares version 1.3.0, but the tag is v1.2.0/],
    ['[package]\nname = "x"\nversion = "1.2.0"\ndescription = 5', /description must be a string/],
    ['[package]\nname = "x"\nversion = "1.2.0"\nlicense = []', /license must be a string/],
  ];
  for (const [text, message] of cases) assert.throws(() => packageRecord(text, at), (e) => e instanceof IndexError && message.test(e.message), text);
});

/** A local repository with the given tags, each with its own oak.toml. */
async function repository(versions, { manifest = (v) => `[package]\nname = "math"\nversion = "${v}"\ndescription = "Numbers"\n`, noManifest = false } = {}) {
  const dir = await tempDir('oak-index-repo-');
  const git = (...args) =>
    execFileSync('git', args, { cwd: dir, env: { ...process.env, GIT_CONFIG_GLOBAL: '/dev/null', GIT_AUTHOR_NAME: 't', GIT_AUTHOR_EMAIL: 't@x', GIT_COMMITTER_NAME: 't', GIT_COMMITTER_EMAIL: 't@x' } });
  git('init', '--quiet', '--initial-branch=main');
  for (const version of versions) {
    if (!noManifest) await writeFile(path.join(dir, 'oak.toml'), manifest(version));
    await writeFile(path.join(dir, 'file'), version);
    git('add', '-A');
    git('commit', '--quiet', '--allow-empty', '-m', version);
    git('tag', `v${version}`);
  }
  return { url: pathToFileURL(dir).href, dir };
}

const local = { run: gitRunner('file'), schemes: ['file'] };

test('a real repository is read at its newest release', async () => {
  const { url } = await repository(['1.0.0', '1.1.0']);
  const record = await readRepository(url, local);
  assert.equal(record.version, '1.1.0');
  assert.equal(record.tag, 'v1.1.0');
  assert.equal(record.description, 'Numbers');
  assert.match(record.commit, /^[0-9a-f]{40}$/);
  assert.equal(record.add, url);
});

test('repository problems are reported plainly', async () => {
  const none = await repository([]);
  await assert.rejects(readRepository(none.url, local), /no version tags/);
  const bare = await repository(['1.0.0'], { noManifest: true });
  await assert.rejects(readRepository(bare.url, local), /v1\.0\.0 has no oak\.toml/);
  const wrong = await repository(['1.0.0'], { manifest: () => '[package]\nname = "math"\nversion = "9.9.9"\n' });
  await assert.rejects(readRepository(wrong.url, local), /declares version 9\.9\.9/);
  await assert.rejects(readRepository('http://example.com/x', local), /only file/);
});

test('git is run with the transports restricted', async () => {
  const run = gitRunner('https');
  await assert.rejects(run(['ls-remote', '--', 'file:///definitely/not/there']));
  const { dir } = await repository(['1.0.0']);
  await assert.rejects(run(['ls-remote', '--tags', '--', pathToFileURL(dir).href]), /not allowed|transport/i);
});

test('the index lists what can be read and says what cannot', async () => {
  const named = (name) => ({ manifest: (v) => `[package]\nname = "${name}"\nversion = "${v}"\n` });
  const a = await repository(['1.0.0'], named('zeta'));
  const b = await repository(['2.0.0'], named('alpha'));
  const other = await repository(['1.0.0'], named('beta'));
  const empty = await repository([]);
  const entry = (name, { url }) => ({ name, repository: url });
  const { packages, errors } = await buildIndex(
    [entry('zeta', a), entry('alpha', b), entry('gamma', other), entry('delta', empty), { name: 'bad', repository: 'not a url' }],
    local,
  );
  assert.deepEqual(packages.map((p) => p.name), ['alpha', 'zeta']);
  assert.equal(errors.length, 3);
  assert.match(errors[0], /listed as gamma, but its oak\.toml calls it beta/);
  assert.match(errors[1], /no version tags/);
  assert.match(errors[2], /not a URL|whitespace/);
});

test('unexpected failures are reported with the repository', async () => {
  const run = async () => {
    throw new Error('network down');
  };
  const { errors } = await buildIndex([{ name: 'math', repository: 'https://github.com/acme/math' }], { run });
  assert.deepEqual(errors, ['https://github.com/acme/math: network down']);
});

/** A local registry repository (or a plain directory) with the given files. */
async function registry(files, { git = true } = {}) {
  const dir = await tempDir('oak-registry-repo-');
  for (const [file, content] of Object.entries(files)) {
    await mkdir(path.dirname(path.join(dir, file)), { recursive: true });
    await writeFile(path.join(dir, file), content);
  }
  if (git) {
    const run = (...args) =>
      execFileSync('git', args, { cwd: dir, env: { ...process.env, GIT_CONFIG_GLOBAL: '/dev/null', GIT_AUTHOR_NAME: 't', GIT_AUTHOR_EMAIL: 't@x', GIT_COMMITTER_NAME: 't', GIT_COMMITTER_EMAIL: 't@x' } });
    run('init', '--quiet', '--initial-branch=main');
    run('add', '-A');
    run('commit', '--quiet', '-m', 'registry');
  }
  return { dir, url: pathToFileURL(dir).href };
}

const ROOT_FILE = { 'registry.toml': 'version = 1\n' };
const listing = (url) => `repository = "${url}"\n`;

test('entry paths name packages and must sit under the right letter', () => {
  assert.equal(nameOfEntry('g/geom.toml'), 'geom');
  assert.equal(nameOfEntry('a/@acme/math.toml'), '@acme/math');
  for (const bad of ['x/geom.toml', 'g/geom.txt', 'geom.toml', 'g/a/b/geom.toml', 'g/Geom.toml', 'x/@acme/math.toml', 'g/@/x.toml']) {
    assert.equal(nameOfEntry(bad), null, bad);
  }
});

test('a registry is read from a git URL or from a directory', async () => {
  const { dir, url } = await registry({ ...ROOT_FILE, 'packages/g/geom.toml': listing('https://x.test/geom'), 'packages/a/@acme/math.toml': listing('https://x.test/math'), 'packages/.gitkeep': '' });
  const expected = [{ name: '@acme/math', repository: 'https://x.test/math' }, { name: 'geom', repository: 'https://x.test/geom' }];
  for (const source of [url, dir]) {
    const read = await readRegistry(source, local);
    assert.deepEqual(read.entries, expected, source);
    assert.deepEqual(read.errors, []);
  }
});

test('files that are not entries, and entries that are broken, are reported', async () => {
  const { dir } = await registry({
    ...ROOT_FILE,
    'packages/g/geom.toml': listing('https://x.test/geom'),
    'packages/n/notes.txt': 'x',
    'packages/x/wrong.toml': listing('https://x.test/w'),
    'packages/b/broken.toml': 'repository = [',
    'packages/m/missing.toml': '# no repository\n',
  }, { git: false });
  const read = await readRegistry(dir);
  assert.deepEqual(read.entries.map((e) => e.name), ['geom']);
  assert.equal(read.errors.length, 4);
  assert.match(read.errors.join('\n'), /packages\/n\/notes\.txt: not a package entry/);
  assert.match(read.errors.join('\n'), /packages\/x\/wrong\.toml: not a package entry/);
  assert.match(read.errors.join('\n'), /packages\/b\/broken\.toml: /);
  assert.match(read.errors.join('\n'), /packages\/m\/missing\.toml: missing `repository`/);
});

test('a registry that is not one, or is in another format, is refused', async () => {
  const none = await registry({ 'packages/g/geom.toml': listing('https://x.test/geom') }, { git: false });
  await assert.rejects(readRegistry(none.dir), /has no registry\.toml/);
  const future = await registry({ 'registry.toml': 'version = 2\n' }, { git: false });
  await assert.rejects(readRegistry(future.dir), /version 2 is not supported/);
  const broken = await registry({ 'registry.toml': 'version = [' }, { git: false });
  await assert.rejects(readRegistry(broken.dir), /registry\.toml: /);
  const empty = await registry(ROOT_FILE, { git: false });
  assert.deepEqual(await readRegistry(empty.dir), { entries: [], errors: [] });
  await assert.rejects(readRegistry('http://x.test/registry', local), /only file/);
});

test('the command indexes the packages the registry lists and fails only in strict mode', async () => {
  const dir = await tempDir();
  const outFile = path.join(dir, 'nested', 'packages.json');
  const log = { messages: [], log(m) { this.messages.push(m); }, warn(m) { this.messages.push(m); } };
  const math = await repository(['1.2.0']);
  const { url } = await registry({
    ...ROOT_FILE,
    'packages/m/math.toml': listing(math.url),
    'packages/g/gone.toml': listing('file:///definitely/not/there'),
  });
  assert.equal(await main({ registry: url, outFile, log, options: local }), 0);
  assert.equal(await main({ registry: url, outFile, strict: true, log, options: local }), 1);
  const written = JSON.parse(await readFile(outFile, 'utf8'));
  assert.deepEqual(written.packages.map((p) => p.name), ['math']);
  assert.equal(written.registry, url);
  assert.ok(log.messages.some((m) => m.startsWith('warning: ') && m.includes('definitely/not/there')));
  assert.ok(log.messages.includes(`Indexed 1 of 2 packages from ${url}`));

  const clean = await registry({ ...ROOT_FILE, 'packages/m/math.toml': listing(math.url) });
  assert.equal(await main({ registry: clean.url, outFile, strict: true, log, options: local }), 0);

  // A stray file in the registry is a problem even when every package is fine.
  const stray = await registry({ ...ROOT_FILE, 'packages/m/math.toml': listing(math.url), 'packages/n/notes.txt': 'x' });
  assert.equal(await main({ registry: stray.url, outFile, strict: true, log, options: local }), 1);
  assert.equal(await main({ registry: stray.url, outFile, log, options: local }), 0);
});

test('the registry is cloned one commit deep, without tags, and the URL is not an option', async () => {
  const calls = [];
  const run = async (args) => {
    calls.push(args);
    throw new Error('stop');
  };
  await assert.rejects(readRegistry('https://example.test/registry', { run }), /stop/);
  assert.deepEqual(calls[0].slice(0, 5), ['clone', '--quiet', '--depth', '1', '--no-tags']);
  assert.equal(calls[0][5], '--');
  assert.equal(calls[0][6], 'https://example.test/registry');
});

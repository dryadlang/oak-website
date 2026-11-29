import { execFile } from 'node:child_process';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';
import { parse as parseToml } from 'smol-toml';
import { compareVersions, parseVersion } from './semver.mjs';

const execFileAsync = promisify(execFile);

const NAME = /^(@[a-z0-9][a-z0-9_-]{0,63}\/)?[a-z0-9][a-z0-9_-]{0,63}$/;
const HOSTS = { 'github.com': 'github', 'gitlab.com': 'gitlab', 'codeberg.org': 'codeberg' };

export class IndexError extends Error {}

/**
 * A repository URL is safe to hand to git: the right scheme, no option-like
 * start, no whitespace or control characters, a host.
 */
export function validateUrl(url, schemes = ['https']) {
  if (typeof url !== 'string' || url === '') throw new IndexError('a repository must be a non-empty string');
  if (url.startsWith('-')) throw new IndexError(`${url}: a URL cannot start with "-"`);
  if (/[\s\u0000-\u001f\u007f]/u.test(url)) throw new IndexError(`${JSON.stringify(url)}: a URL cannot contain whitespace or control characters`);
  let parsed;
  try {
    parsed = new URL(url);
  } catch {
    throw new IndexError(`${url}: not a URL`);
  }
  const scheme = parsed.protocol.replace(/:$/, '');
  if (!schemes.includes(scheme)) throw new IndexError(`${url}: only ${schemes.join(', ')} URLs are accepted`);
  if (scheme === 'https' && parsed.hostname === '') throw new IndexError(`${url}: missing host`);
  if (parsed.username || parsed.password) throw new IndexError(`${url}: a URL cannot carry credentials`);
  return parsed;
}

/** The `oak add` argument for a repository: the shorthand on a known host, otherwise the URL. */
export function addArgument(url) {
  const parsed = new URL(url);
  const host = HOSTS[parsed.hostname];
  const repo = parsed.pathname.replace(/^\/|\.git$|\/$/g, '');
  return host && /^[\w.-]+\/[\w.-]+$/.test(repo) ? `${host}:${repo}` : url;
}

/** Version tags (`v1.2.3`) of `ls-remote --tags` output, newest first, releases only. */
export function versionTags(lsRemote) {
  const tags = new Map();
  for (const line of lsRemote.split('\n')) {
    const m = /^([0-9a-f]{40,64})\trefs\/tags\/v(.+?)(\^\{\})?$/.exec(line);
    if (!m) continue;
    const version = parseVersion(m[2]);
    if (!version || version.pre !== null) continue;
    const existing = tags.get(m[2]);
    // A peeled line (^{}) is the commit an annotated tag points at: prefer it.
    if (!existing || m[3]) tags.set(m[2], { version, text: m[2], tag: `v${m[2]}`, commit: m[1] });
  }
  return [...tags.values()].sort((a, b) => compareVersions(b.version, a.version));
}

/** Checks an `oak.toml` of a package at `tag` and returns what the index records. */
export function packageRecord(manifestText, { url, tag, commit }) {
  let manifest;
  try {
    manifest = parseToml(manifestText);
  } catch (error) {
    throw new IndexError(`${url}: oak.toml is not valid TOML: ${error.message}`);
  }
  const pkg = manifest.package;
  if (typeof pkg !== 'object' || pkg === null) throw new IndexError(`${url}: oak.toml has no [package] table`);
  if (typeof pkg.name !== 'string' || !NAME.test(pkg.name)) throw new IndexError(`${url}: invalid package name ${JSON.stringify(pkg.name)}`);
  if (pkg.version !== tag.slice(1)) {
    throw new IndexError(`${url}: oak.toml declares version ${pkg.version}, but the tag is ${tag}`);
  }
  for (const field of ['description', 'license']) {
    if (pkg[field] !== undefined && typeof pkg[field] !== 'string') throw new IndexError(`${url}: ${field} must be a string`);
  }
  return {
    name: pkg.name,
    version: pkg.version,
    description: pkg.description ?? null,
    license: pkg.license ?? null,
    url,
    tag,
    commit,
    dependencies: Object.keys(manifest.dependencies ?? {}).sort(),
    add: addArgument(url),
  };
}

/** Runs git with the transports restricted and no prompts. */
export function gitRunner(protocols = 'https') {
  return async (args) => {
    const { stdout } = await execFileAsync('git', args, {
      env: { ...process.env, GIT_ALLOW_PROTOCOL: protocols, GIT_TERMINAL_PROMPT: '0', GIT_CONFIG_GLOBAL: '/dev/null', GIT_CONFIG_SYSTEM: '/dev/null' },
      timeout: 60_000,
      maxBuffer: 8 * 1024 * 1024,
    });
    return stdout;
  };
}

/**
 * Looks at one repository: its newest release tag and the manifest there.
 *
 * @param {string} url
 * @param {{run?: (args: string[]) => Promise<string>, schemes?: string[], tmp?: string}} [options]
 */
export async function readRepository(url, { run = gitRunner(), schemes = ['https'], tmp = os.tmpdir() } = {}) {
  validateUrl(url, schemes);
  const [latest] = versionTags(await run(['ls-remote', '--tags', '--', url]));
  if (!latest) throw new IndexError(`${url}: no version tags (like v1.0.0)`);
  const dir = await mkdtemp(path.join(tmp, 'oak-index-'));
  try {
    await run(['-c', 'advice.detachedHead=false', 'clone', '--quiet', '--depth', '1', '--branch', latest.tag, '--no-tags', '--', url, dir]);
    let text;
    try {
      text = await readFile(path.join(dir, 'oak.toml'), 'utf8');
    } catch {
      throw new IndexError(`${url}: ${latest.tag} has no oak.toml`);
    }
    const record = packageRecord(text, { url, tag: latest.tag, commit: latest.commit });
    return record;
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}

/**
 * Builds the index from registry entries (`{ name, repository }`). An entry
 * whose repository cannot be read, or calls the package by another name, is
 * reported and left out, so a single broken one does not empty the site.
 *
 * @returns {Promise<{packages: object[], errors: string[]}>}
 */
export async function buildIndex(entries, options = {}) {
  const packages = [];
  const errors = [];
  for (const { name, repository } of entries) {
    try {
      const record = await readRepository(repository, options);
      if (record.name !== name) {
        throw new IndexError(`${repository}: listed as ${name}, but its oak.toml calls it ${record.name}`);
      }
      packages.push(record);
    } catch (error) {
      errors.push(error instanceof IndexError ? error.message : `${repository}: ${error.message}`);
    }
  }
  packages.sort((a, b) => a.name.localeCompare(b.name));
  return { packages, errors };
}

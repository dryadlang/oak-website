import { mkdtemp, readdir, readFile, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { parse as parseToml } from 'smol-toml';
import { gitRunner, IndexError, validateUrl } from './index.mjs';

/**
 * Where the packages are listed. Any registry in the format of the Oak
 * specification (docs/spec/registry.md) works: set `REGISTRY_URL` or pass
 * `--registry` to build from another one, a directory included.
 */
export const DEFAULT_REGISTRY = 'https://github.com/dryadlang/registry';

const FORMAT_VERSION = 1;
const SEGMENT = '[a-z0-9][a-z0-9_-]{0,63}';
const NAME = new RegExp(`^(@${SEGMENT}/)?${SEGMENT}$`);

/** The package name of an entry file path below `packages/`, or null if it is not an entry. */
export function nameOfEntry(relative) {
  const [first, ...rest] = relative.split('/');
  if (rest.length < 1 || !rest.at(-1).endsWith('.toml')) return null;
  const name = [...rest.slice(0, -1), rest.at(-1).slice(0, -'.toml'.length)].join('/');
  return NAME.test(name) && first === name.replace(/^@/, '')[0] ? name : null;
}

async function entryFiles(dir, base = '') {
  const files = [];
  for (const item of (await readdir(dir, { withFileTypes: true })).sort((a, b) => a.name.localeCompare(b.name))) {
    const relative = base === '' ? item.name : `${base}/${item.name}`;
    if (item.isDirectory()) files.push(...(await entryFiles(path.join(dir, item.name), relative)));
    else if (item.isFile()) files.push(relative);
  }
  return files;
}

/** Reads the registry in directory `dir`: the entries, and a message for each file that is not one. */
export async function readRegistryDir(dir) {
  let root;
  try {
    root = parseToml(await readFile(path.join(dir, 'registry.toml'), 'utf8'));
  } catch (error) {
    throw new IndexError(error.code === 'ENOENT' ? 'not a registry: it has no registry.toml' : `registry.toml: ${error.message}`);
  }
  if (root.version !== FORMAT_VERSION) {
    throw new IndexError(`registry format version ${JSON.stringify(root.version)} is not supported (this site reads version ${FORMAT_VERSION})`);
  }

  const entries = [];
  const errors = [];
  let files;
  try {
    files = await entryFiles(path.join(dir, 'packages'));
  } catch (error) {
    if (error.code === 'ENOENT') return { entries, errors };
    throw error;
  }
  for (const relative of files) {
    const name = nameOfEntry(relative);
    if (name === null) {
      if (relative !== '.gitkeep') errors.push(`packages/${relative}: not a package entry`);
      continue;
    }
    try {
      const table = parseToml(await readFile(path.join(dir, 'packages', relative), 'utf8'));
      if (typeof table.repository !== 'string') throw new IndexError('missing `repository`');
      entries.push({ name, repository: table.repository });
    } catch (error) {
      errors.push(`packages/${relative}: ${error.message.split('\n')[0]}`);
    }
  }
  return { entries, errors };
}

/**
 * Reads a registry from a git URL (cloned one commit deep) or from a local
 * directory.
 *
 * @param {string} source
 * @param {{run?: (args: string[]) => Promise<string>, schemes?: string[], tmp?: string}} [options]
 */
export async function readRegistry(source, { run = gitRunner(), schemes = ['https'], tmp = os.tmpdir() } = {}) {
  if (source.startsWith('/') || source.startsWith('.')) return readRegistryDir(source);
  validateUrl(source, schemes);
  const dir = await mkdtemp(path.join(tmp, 'oak-registry-'));
  try {
    await run(['clone', '--quiet', '--depth', '1', '--no-tags', '--', source, dir]);
    return await readRegistryDir(dir);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}

import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildIndex } from './lib/index.mjs';
import { DEFAULT_REGISTRY, readRegistry } from './lib/registry.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/**
 * Reads the registry, looks at each package's repository and writes
 * `data/packages.json`. The registry is `registry`, else `$REGISTRY_URL`, else
 * the Dryad registry.
 */
export async function main({ registry = process.env.REGISTRY_URL || DEFAULT_REGISTRY, outFile, strict = false, log = console, options = {} }) {
  const listed = await readRegistry(registry, options);
  const { packages, errors } = await buildIndex(listed.entries, options);
  await mkdir(path.dirname(outFile), { recursive: true });
  await writeFile(outFile, `${JSON.stringify({ generated: new Date().toISOString(), registry, packages }, null, 2)}\n`);
  const problems = [...listed.errors, ...errors];
  for (const problem of problems) log.warn(`warning: ${problem}`);
  log.log(`Indexed ${packages.length} of ${listed.entries.length} packages from ${registry}`);
  return strict && problems.length > 0 ? 1 : 0;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const at = process.argv.indexOf('--registry');
  process.exitCode = await main({
    registry: at === -1 ? undefined : process.argv[at + 1],
    outFile: path.join(ROOT, 'data/packages.json'),
    strict: process.argv.includes('--strict'),
  });
}

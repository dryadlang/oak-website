import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildIndex } from './lib/index.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/** Reads `index/sources.json`, builds the index and writes `data/packages.json`. */
export async function main({ sourcesFile, outFile, strict = false, log = console }) {
  const sources = JSON.parse(await readFile(sourcesFile, 'utf8'));
  if (!Array.isArray(sources.repositories)) throw new Error(`${sourcesFile}: "repositories" must be an array`);
  const { packages, errors } = await buildIndex(sources.repositories);
  await mkdir(path.dirname(outFile), { recursive: true });
  await writeFile(outFile, `${JSON.stringify({ generated: new Date().toISOString(), packages }, null, 2)}\n`);
  for (const error of errors) log.warn(`warning: ${error}`);
  log.log(`Indexed ${packages.length} of ${sources.repositories.length} repositories`);
  return strict && errors.length > 0 ? 1 : 0;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = await main({
    sourcesFile: path.join(ROOT, 'index/sources.json'),
    outFile: path.join(ROOT, 'data/packages.json'),
    strict: process.argv.includes('--strict'),
  });
}

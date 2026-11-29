import { execFile } from 'node:child_process';
import { cp, mkdtemp, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const REPO = 'https://github.com/dryadlang/oak';

/**
 * Copies the Oak repository's `docs/` into `content/docs`. The documentation
 * lives next to the code it describes; this site only presents it.
 *
 * `OAK_DOCS_DIR` uses a local checkout's docs/ directory; otherwise the
 * repository is cloned (`OAK_REF`, default `main`).
 */
export async function sync({ from = process.env.OAK_DOCS_DIR, ref = process.env.OAK_REF ?? 'main', to = path.join(ROOT, 'content/docs') } = {}) {
  let source = from;
  let scratch = null;
  if (!source) {
    scratch = await mkdtemp(path.join(os.tmpdir(), 'oak-docs-'));
    await execFileAsync('git', ['clone', '--quiet', '--depth', '1', '--branch', ref, '--', REPO, scratch]);
    source = path.join(scratch, 'docs');
  }
  try {
    await rm(to, { recursive: true, force: true });
    await cp(source, to, { recursive: true });
  } finally {
    if (scratch) await rm(scratch, { recursive: true, force: true });
  }
  return source;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  console.log(`Documentation copied from ${await sync()}`);
}

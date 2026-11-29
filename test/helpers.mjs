import { mkdir, mkdtemp, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { ORDER } from '../scripts/lib/nav.mjs';

export async function tempDir(prefix = 'oak-site-test-') {
  return mkdtemp(path.join(os.tmpdir(), prefix));
}

export function fileOf(slug) {
  return slug === 'spec' ? 'spec/README.md' : `${slug}.md`;
}

/** A docs directory with one small document per navigation entry. */
export async function fixtureDocs(overrides = {}) {
  const dir = await tempDir();
  for (const slug of ORDER) {
    const file = fileOf(slug);
    await mkdir(path.dirname(path.join(dir, file)), { recursive: true });
    const body = overrides[file] ?? `# ${slug} page\n\nText of ${slug}.\n\n## Part one\n\nmore\n\n## Part two\n\n\`\`\`sh\noak ${slug}\n\`\`\`\n`;
    await writeFile(path.join(dir, file), body);
  }
  return dir;
}

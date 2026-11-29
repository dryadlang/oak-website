import path from 'node:path';

export const REPO_BLOB = 'https://github.com/dryadlang/oak/blob/main/';

/** `install.md` -> `install`, `spec/README.md` -> `spec`. */
export function slugOf(file) {
  return file.replace(/\.md$/, '').replace(/(^|\/)README$/, '');
}

export class BrokenLinkError extends Error {}

const SCHEME = /^([a-z][a-z0-9+.-]*:|\/\/)/i;

/**
 * Turns a link written in a document of the Oak repository into one that works
 * on the site.
 *
 * - anchors and external links are kept;
 * - links to other documents become `<base>docs/<slug>/`, and must exist;
 * - links to anything else in the repository (source files) go to GitHub.
 *
 * @param {string} href       the link as written
 * @param {string} fromFile   the document it is in, relative to `docs/` (`spec/manifest.md`)
 * @param {Set<string>} docs  every document, relative to `docs/`
 * @param {string} base       the site's base path, ending in `/`
 */
export function resolveLink(href, fromFile, docs, base = '/') {
  if (href === '' || href.startsWith('#') || SCHEME.test(href)) return href;
  const [target, hash = ''] = href.split(/#(.*)/s, 2);
  const joined = path.posix.normalize(path.posix.join(path.posix.dirname(fromFile), target));
  const anchor = hash ? `#${hash}` : '';
  if (joined === '..' || joined.startsWith('../')) {
    const repoPath = joined.slice(3);
    if (repoPath.startsWith('../') || repoPath === '') {
      throw new BrokenLinkError(`${fromFile}: link ${href} leaves the repository`);
    }
    return `${REPO_BLOB}${repoPath}${anchor}`;
  }
  if (!joined.endsWith('.md')) return `${REPO_BLOB}docs/${joined}${anchor}`;
  if (!docs.has(joined)) throw new BrokenLinkError(`${fromFile}: link ${href} points at ${joined}, which is not a document`);
  const slug = slugOf(joined);
  return `${base}docs/${slug === '' ? '' : `${slug}/`}${anchor}`;
}

/** The documentation, in reading order. Keys are slugs (see `slugOf`). */
export const NAV = [
  {
    title: 'Getting started',
    items: [
      ['install', 'Installing'],
      ['commands', 'Commands'],
      ['dryad', 'Using packages from Dryad'],
    ],
  },
  {
    title: 'Reference',
    items: [
      ['spec', 'Specification'],
      ['spec/manifest', 'oak.toml'],
      ['spec/lockfile', 'oak.lock'],
      ['spec/tree-hash', 'Tree hash'],
    ],
  },
  {
    title: 'Internals',
    items: [
      ['design', 'Design'],
      ['resolver', 'Resolver'],
      ['sources', 'Sources'],
      ['store', 'Store'],
    ],
  },
];

/** Every slug in reading order. */
export const ORDER = NAV.flatMap((group) => group.items.map(([slug]) => slug));

/** The neighbours of a page in reading order. */
export function neighbours(slug) {
  const i = ORDER.indexOf(slug);
  if (i < 0) return { prev: null, next: null };
  return { prev: ORDER[i - 1] ?? null, next: ORDER[i + 1] ?? null };
}

export function titleOf(slug) {
  for (const group of NAV) for (const [s, title] of group.items) if (s === slug) return title;
  return slug;
}

// Shared by the browser and the tests: no DOM, no Node APIs.

const WEIGHTS = { title: 10, heading: 4, text: 1 };

/** Lowercase words of at least two characters. */
export function tokenize(query) {
  return query
    .toLowerCase()
    .split(/[^\p{L}\p{N}_@./-]+/u)
    .filter((word) => word.length >= 2);
}

function score(entry, words) {
  const fields = {
    title: entry.title.toLowerCase(),
    heading: entry.headings.join(' ').toLowerCase(),
    text: entry.text.toLowerCase(),
  };
  let total = 0;
  for (const word of words) {
    let found = false;
    for (const [field, weight] of Object.entries(WEIGHTS)) {
      if (fields[field].includes(word)) {
        total += weight;
        found = true;
      }
    }
    if (!found) return 0; // every word has to match somewhere
  }
  return total;
}

/** Entries matching every word of `query`, best first. */
export function search(index, query, limit = 8) {
  const words = tokenize(query);
  if (words.length === 0) return [];
  return index
    .map((entry) => ({ entry, score: score(entry, words) }))
    .filter((hit) => hit.score > 0)
    .sort((a, b) => b.score - a.score || a.entry.title.localeCompare(b.entry.title))
    .slice(0, limit)
    .map((hit) => hit.entry);
}

/** Packages whose name, description or keywords contain every word of `query`. */
export function filterPackages(packages, query) {
  const words = tokenize(query);
  if (words.length === 0) return packages;
  return packages.filter((p) => {
    const haystack = `${p.name} ${p.description ?? ''}`.toLowerCase();
    return words.every((word) => haystack.includes(word));
  });
}

const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

/** Escapes text for use in HTML content or a double-quoted attribute. */
export function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (c) => ESCAPES[c]);
}

/** Safe HTML: interpolating it does not escape it, and it prints as its text. */
export class Raw {
  constructor(text) {
    this.text = text;
  }

  toString() {
    return this.text;
  }
}

const part = (value) => (value instanceof Raw ? value.text : Array.isArray(value) ? value.map(part).join('') : escapeHtml(value ?? ''));

/** Tagged template: interpolated values are escaped unless they are `Raw`. Returns `Raw`. */
export function html(strings, ...values) {
  return new Raw(strings.reduce((out, chunk, i) => out + part(values[i - 1]) + chunk));
}

/** Marks a string as already-safe HTML. */
export function raw(text) {
  return text instanceof Raw ? text : new Raw(String(text));
}

/** GitHub-style heading ids, unique within one document. */
export function createSlugger() {
  const seen = new Map();
  return (text) => {
    const base =
      text
        .toLowerCase()
        .replace(/[^\p{L}\p{N}\s_-]/gu, '')
        .trim()
        .replace(/\s+/g, '-') || 'section';
    const count = seen.get(base) ?? 0;
    seen.set(base, count + 1);
    return count === 0 ? base : `${base}-${count}`;
  };
}

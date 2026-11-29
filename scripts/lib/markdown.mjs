import { Marked } from 'marked';
import { createSlugger, escapeHtml } from './html.mjs';
import { resolveLink } from './links.mjs';

/** The text of tokens without markup, for ids and the search index. */
function plain(tokens) {
  return tokens
    .map((t) => (t.tokens ? plain(t.tokens) : (t.text ?? t.raw ?? '')))
    .join('');
}

/**
 * Renders one document.
 *
 * @returns {{html: string, title: string, headings: {depth: number, text: string, id: string}[], text: string}}
 */
export function renderMarkdown(source, { file, docs, base = '/' }) {
  const slug = createSlugger();
  const headings = [];
  const marked = new Marked({
    gfm: true,
    walkTokens(token) {
      if (token.type === 'link') token.href = resolveLink(token.href, file, docs, base);
    },
    renderer: {
      heading({ tokens, depth }) {
        const text = plain(tokens);
        const id = slug(text);
        headings.push({ depth, text, id });
        const inner = this.parser.parseInline(tokens);
        if (depth === 1) return `<h1 id="${id}">${inner}</h1>\n`;
        return `<h${depth} id="${id}"><a class="anchor" href="#${id}" aria-label="Link to this section">#</a>${inner}</h${depth}>\n`;
      },
      code({ text, lang }) {
        const language = (lang ?? '').split(/\s/)[0];
        const cls = language ? ` class="language-${escapeHtml(language)}"` : '';
        return `<div class="code"><button class="copy" type="button" aria-label="Copy code">Copy</button><pre><code${cls}>${escapeHtml(text)}</code></pre></div>\n`;
      },
    },
  });
  let out = marked.parse(source);
  out = out.replaceAll('<table>', '<div class="table-wrap"><table>').replaceAll('</table>', '</table></div>');
  const title = headings.find((h) => h.depth === 1)?.text ?? file;
  const text = source
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/[#*_`>|\[\]()-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return { html: out, title, headings, text };
}

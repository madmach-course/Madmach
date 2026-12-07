import katex from 'katex';

/* Text fields hold HTML in which $$…$$ is display math and $…$ is inline math; `\$` inside math is a dollar sign (prices), not a delimiter. */
const DISPLAY = /(?<!\\)\$\$([\s\S]+?)(?<!\\)\$\$/g;
const INLINE = /(?<!\\)\$((?:\\.|[^$\\])+?)(?<!\\)\$/g;
// punctuation right after an inline segment hugs its box instead of floating in the margin
const TIGHT = /^[,.;:!?)\]"']/;

// a plain | renders as a short divides-sign in the system font; draw it as a text bar instead, except in an array's
// column spec (`\begin{array}{cc|c}`), where it is the vertical rule of a table
const BAR = /(\\begin\{array\}\{[^}]*\})|(?<!\\)\|/g;
// Hebrew inside \text{…} is wrapped in a bidi isolate (RLI … PDI): without it the browser's bidi algorithm pulls a digit
// that follows the Hebrew word into its right-to-left run, so "\text{או} 2x" would show as "2 אוx"
const HEBREW_TEXT = /\\text\{([^{}]*[\u0590-\u05FF][^{}]*)\}/g;
const prepare = (tex: string) => tex.replace(BAR, (_, spec?: string) => spec ?? '\\text{|}').replace(HEBREW_TEXT, '\\text{\u2067$1\u2069}');

export function renderTex(tex: string, display: boolean): string {
  return katex.renderToString(prepare(tex), { displayMode: display, throwOnError: false, strict: false });
}

/** HTML with every math segment replaced by KaTeX markup. */
export function renderMathHtml(html: string): string {
  return (html || '')
    .replace(DISPLAY, (_, tex: string) => `<div class="md" dir="ltr">${renderTex(tex, true)}</div>`)
    .replace(INLINE, (m, tex: string, at: number, s: string) => `<span class="m${TIGHT.test(s[at + m.length] ?? '') ? " tp" : ""}" dir="ltr">${renderTex(tex, false)}</span>`);
}

/** The KaTeX error for each math segment in `html` that cannot be rendered. */
export function mathErrors(html: string, wholeFieldIsTex = false): string[] {
  const segments = wholeFieldIsTex ? [html]
    : [...html.matchAll(DISPLAY)].map(m => m[1]).concat([...html.replace(DISPLAY, '').matchAll(INLINE)].map(m => m[1]));
  const errors: string[] = [];
  for (const tex of segments) {
    try { katex.renderToString(prepare(tex), { throwOnError: true, strict: false }); }
    catch (e) { errors.push(`"${tex}": ${(e as Error).message.split('\n')[0]}`); }
  }
  return errors;
}

const ENTITIES: Record<string, string> = { '&nbsp;': '\u00a0', '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"' };

/** The text of authored HTML for the clipboard: tags dropped, paragraphs and line breaks kept as newlines, every math segment left as its $…$ / $$…$$ source. */
export function plainText(html: string): string {
  const math: string[] = [];
  const keep = (m: string) => { math.push(m); return `\u0000${math.length - 1}\u0000`; }; // tags are stripped outside math only: `$a<b$` holds no tag
  const text = (html || '')
    .replace(DISPLAY, m => `\n${keep(m)}\n`)
    .replace(INLINE, keep)
    .replace(/<br\s*\/?>|<\/p>|<p[^>]*>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&[a-z]+;/g, e => ENTITIES[e] ?? e)
    .replace(/[ \t]+/g, ' ')
    .replace(/ ?\n ?/g, '\n')
    .replace(/\n{2,}/g, '\n')
    .trim();
  return text.replace(/\u0000(\d+)\u0000/g, (_, i) => math[+i]);
}

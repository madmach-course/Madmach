import katex from 'katex';

/* Text fields hold HTML in which $$…$$ is display math and $…$ is inline math. */
const DISPLAY = /\$\$([\s\S]+?)\$\$/g;
const INLINE = /\$([^$]+?)\$/g;
// punctuation right after an inline segment hugs its box instead of floating in the margin
const TIGHT = /^[,.;:!?)\]"']/;

// a plain | renders as a short divides-sign in the system font; draw it as a text bar instead
const prepare = (tex: string) => tex.replace(/(?<!\\)\|/g, '\\text{|}');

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

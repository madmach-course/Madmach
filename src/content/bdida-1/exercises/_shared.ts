import type { Exercise, LessonId, RefId, Solution, Step } from '../../types';

/*
 * The course booklet (רפאל ברכאן), one PDF per chapter. Printed pages run on across the chapters: 1a printed = PDF page,
 * 1b PDF = printed − 36, 1c PDF = printed − 62, 2 PDF = printed − 85. Every `page` in the content is the PDF page.
 */
export const CH1A = '/data/bdida-1/exercises/פרק 1 חלק א - מבוא ללוגיקה מתמטית - תחשיב הפסוקים.pdf';
export const CH1B = '/data/bdida-1/exercises/פרק 1 חלק ב - מבוא ללוגיקה מתמטית - תחשיב הפרדיקטים (תשעט).pdf';
export const CH2 = '/data/bdida-1/exercises/פרק 2 - מבוא לתורת הקבוצות.pdf';

/** A `book` link to chapter 1a, 1b or 2, from the printed page the teacher cites. */
export const book1a = (printed: number) => ({ pdf: CH1A, page: printed, label: `חוברת פרק 1א, עמ' ${printed}` });
export const book1b = (printed: number) => ({ pdf: CH1B, page: printed - 36, label: `חוברת פרק 1ב, עמ' ${printed}` });
export const book2 = (printed: number) => ({ pdf: CH2, page: printed - 85, label: `חוברת פרק 2, עמ' ${printed}` });

export const r = String.raw;

/** A solution step: its text, the techniques and help-sheet entries it uses, and why when it isn't obvious. */
export const st = (t: string, refs: RefId[] = [], why?: string): Step => ({ t, refs, ...(why ? { why } : {}) });

/** A lesson-based solution (`.a`, `.b`, … by `letter`), or one a later lesson added (`addedAfter`). */
export const sol = (exId: string, kind: LessonId, answer: string, steps: Step[], math: string[], letter = 'a', addedAfter?: LessonId): Solution =>
  ({ id: `${exId}.${letter}`, kind, label: addedAfter ? `בשיטת שיעור ${kind.slice(1)}` : r`פתרון`, answer, steps, math, ...(addedAfter ? { addedAfter } : {}) });

export const ex = (id: string, num: string, prob: string, ...sols: Solution[]): Exercise => ({ id, num, prob, sols });

/*
 * Truth tables, computed rather than typed: the columns are functions of the assignment, so no cell can be miscopied.
 * Rows run in the course's order, from all-T down to all-F.
 */
export type Env = Record<string, boolean>;
export const imp = (a: boolean, b: boolean) => !a || b;
export const iff = (a: boolean, b: boolean) => a === b;
export const xor = (a: boolean, b: boolean) => a !== b;
export const nand = (a: boolean, b: boolean) => !(a && b);
export const nor = (a: boolean, b: boolean) => !(a || b);

/** Every assignment to `vars`, all-T first. */
export const assignments = (vars: string[]): Env[] =>
  Array.from({ length: 2 ** vars.length }, (_, i) => Object.fromEntries(vars.map((v, j) => [v, !((i >> (vars.length - 1 - j)) & 1)])));

/** A truth table as display math: the atoms, then each column `[TeX label, value]`. */
export function truthTable(vars: string[], cols: [string, (e: Env) => boolean][]): string {
  const tf = (b: boolean) => (b ? 'T' : 'F');
  const head = [...vars, ...cols.map(c => c[0])].join(' & ');
  const rows = assignments(vars).map(e => [...vars.map(v => tf(e[v])), ...cols.map(c => tf(c[1](e)))].join(' & '));
  return `$$\\begin{array}{${'c'.repeat(vars.length)}|${'c'.repeat(cols.length)}}${head}\\\\\\hline ${rows.join('\\\\')}\\end{array}$$`;
}

/** True when `f` is T in every assignment. */
export const isTautology = (vars: string[], f: (e: Env) => boolean) => assignments(vars).every(f);

/*
 * Set theory (chapter 2). A membership table ("טבלת שייכות") is a truth table whose atoms are "x ∈ A", written 1/0 as the booklet
 * does; a mixed table ("טבלת אמת מעורבת") adds columns of statements per row (⊆, =, =∅), written T/F. Rows all-1 first.
 */
export type SetCol = [string, (e: Env) => boolean, 'tf'?];

/** A membership table as display math: the sets, then each column `[TeX label, value, 'tf' for a T/F statement column]`. */
export function setTable(vars: string[], cols: SetCol[]): string {
  const cell = (b: boolean, tf?: 'tf') => (tf ? (b ? 'T' : 'F') : b ? '1' : '0');
  const head = [...vars, ...cols.map(c => c[0])].join(' & ');
  const rows = assignments(vars).map(e => [...vars.map(v => cell(e[v])), ...cols.map(c => cell(c[1](e), c[2]))].join(' & '));
  return `$$\\begin{array}{${'c'.repeat(vars.length)}|${'c'.repeat(cols.length)}}${head}\\\\\\hline ${rows.join('\\\\')}\\end{array}$$`;
}

let vennN = 0;
/**
 * A Venn diagram as inline SVG, for a section's HTML: two or three sets in a frame $U$, with the regions `on` picks filled.
 * `on` is a function of the membership, e.g. `e => e.A && !e.B` ("in A, not in B"). `nested` draws the first of two sets inside
 * the second, the picture of $A\subseteq B$. The caption may hold `$…$`.
 */
export function venn(names: string[], on: (e: Env) => boolean, caption = '', nested = false): string {
  const p = `vn${++vennN}`;
  const three = names.length === 3;
  const W = 150, H = three ? 128 : 96;
  const at: [number, number, number][] = nested ? [[70, 54, 16], [75, 48, 38]] : three ? [[62, 46, 28], [88, 46, 28], [75, 70, 28]] : [[60, 48, 30], [90, 48, 30]];
  const labAt: [number, number][] = nested ? [[70, 58], [106, 22]] : three ? [[36, 24], [114, 24], [75, 112]] : [[34, 24], [116, 24]];
  const circ = (i: number, extra = '') => `<circle cx="${at[i][0]}" cy="${at[i][1]}" r="${at[i][2]}"${extra}/>`;
  const defs = names.map((_, i) => `<clipPath id="${p}c${i}">${circ(i)}</clipPath><mask id="${p}m${i}"><rect width="${W}" height="${H}" fill="white"/>${circ(i, ' fill="black"')}</mask>`).join('');
  const regions = assignments(names).filter(on).map(e => {
    let g = `<rect x="3" y="3" width="${W - 6}" height="${H - 6}" fill="currentColor" fill-opacity=".5"/>`;
    names.forEach((n, i) => { g = `<g ${e[n] ? `clip-path="url(#${p}c${i})"` : `mask="url(#${p}m${i})"`}>${g}</g>`; });
    return g;
  }).join('');
  const lab = names.map((n, i) => `<text x="${labAt[i][0]}" y="${labAt[i][1]}" text-anchor="middle" font-size="12" font-style="italic" fill="var(--text)">${n}</text>`).join('');
  const svg = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="color:var(--accent)" role="img" aria-label="Venn: ${names.join(', ')}"><defs>${defs}</defs>${regions}<rect x="3" y="3" width="${W - 6}" height="${H - 6}" fill="none" stroke="var(--text-2)" stroke-width="1"/>${names.map((_, i) => circ(i, ' fill="none" stroke="var(--text)" stroke-width="1.2"')).join('')}${lab}<text x="${W - 12}" y="17" font-size="11" fill="var(--text-2)">U</text></svg>`;
  return `<figure style="display:inline-block;margin:4px 8px;text-align:center;vertical-align:top">${svg}${caption ? `<figcaption style="font-size:13px">${caption}</figcaption>` : ''}</figure>`;
}

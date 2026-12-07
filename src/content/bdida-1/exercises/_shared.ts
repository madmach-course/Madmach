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

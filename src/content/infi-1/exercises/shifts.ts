import type { ExerciseGroup } from '../../types';
import { BOOK_PDF } from './_shared';

const r = String.raw;

/**
 * Book, "נספח 2", the exercise on printed 46 (PDF 49). homework.md says "רק בתירגול" and does not mark it as taught in the lecture,
 * so no lesson teaches it yet: the solutions are generic, following the book's rules on printed 43–45. Ids: E2000–E2999, G200–G299.
 */
export const shifts: ExerciseGroup[] = [
  {
    id: 'G200',
    lesson: 'L1',
    homework: 'L1',
    title: r`הזזה, שיקוף, כיווץ ומתיחה`,
    pdf: BOOK_PDF,
    page: 49,
    ex: [
      {
        id: 'E2000',
        num: r`1`,
        prob: r`<p>שרטטו את הגרף של הפונקציה הנתונה בעזרת הזזה, שיקוף, כיווץ ומתיחה של פונקציה אלמנטארית (שרטטו כל שלב בנפרד).</p>$$f(x)=1-3\sqrt[3]{4-2x}$$`,
        sols: [{
          id: 'E2000.g', kind: 'generic', label: r`שלב אחר שלב מ־$\sqrt[3]{x}$`,
          graph: { x: [-3, 7], y: [-5, 7], curves: [
            { f: x => Math.cbrt(x), label: r`\sqrt[3]{x}`, at: -2, side: 'below', tone: 'b' },
            { f: x => Math.cbrt(4 - 2 * x), label: r`\sqrt[3]{4-2x}`, at: -1.5, side: 'above', tone: 'b' },
            { f: x => 1 - 3 * Math.cbrt(4 - 2 * x), label: r`1-3\sqrt[3]{4-2x}`, at: 5, side: 'above' },
          ], points: [{ x: 2, y: 1, label: r`(2,1)`, side: 'right' }] },
          answer: r`עקום של שורש שלישי עולה, שמרכזו ב־$(2,1)$. ב־$x=0$ הערך $1-3\sqrt[3]4\approx-3.76$`,
          steps: [
            { t: r`$\sqrt[3]{x}\to\sqrt[3]{2x}$: כיווץ ביחס לציר $x$ פי 2 (מציבים $kx$ עם $k>1$).`, refs: [] },
            { t: r`$\sqrt[3]{2x}\to\sqrt[3]{-2x}$: שיקוף ביחס לציר $y$ (מציבים $-x$).`, refs: [] },
            { t: r`$\sqrt[3]{-2x}\to\sqrt[3]{-2(x-2)}=\sqrt[3]{4-2x}$: הזזה ימינה ב־2.`, refs: [], why: r`מציבים $x-2$ במקום $x$, כמו בדוגמה של החוברת: $-x\to-x+3$ הוא הזזה <b>ימינה</b>.` },
            { t: r`$\to3\sqrt[3]{4-2x}$: מתיחה ביחס לציר $y$ פי 3.`, refs: [] },
            { t: r`$\to-3\sqrt[3]{4-2x}$: שיקוף ביחס לציר $x$.`, refs: [] },
            { t: r`$\to1-3\sqrt[3]{4-2x}$: הזזה מעלה ב־1. המרכז עובר ל־$(2,1)$.`, refs: [] },
          ],
          math: [r`$$\sqrt[3]{x}\to\sqrt[3]{2x}\to\sqrt[3]{-2x}$$`, r`$$\to\sqrt[3]{4-2x}\to3\sqrt[3]{4-2x}$$`, r`$$\to-3\sqrt[3]{4-2x}\to1-3\sqrt[3]{4-2x}$$`],
        }],
      },
      {
        id: 'E2001',
        num: r`2`,
        prob: r`<p>שרטטו את הגרף של הפונקציה הנתונה בעזרת הזזה, שיקוף, כיווץ ומתיחה של פונקציה אלמנטארית (שרטטו כל שלב בנפרד).</p>$$f(x)=\big\vert |x-2|-1\big\vert $$`,
        sols: [{
          id: 'E2001.g', kind: 'generic', label: r`הזזות ושיקופים של השלילי`,
          graph: { x: [-1, 5], y: [-1.5, 3], curves: [
            { f: x => Math.abs(x), label: r`|x|`, at: 0.6, side: 'above', tone: 'b' },
            { f: x => Math.abs(x - 2) - 1, label: r`|x-2|-1`, at: 2, side: 'below', tone: 'b' },
            { f: x => Math.abs(Math.abs(x - 2) - 1), label: r`\big\vert |x-2|-1\big\vert `, at: 4.2, side: 'below' },
          ], points: [{ x: 1, y: 0, label: r`1`, side: 'below' }, { x: 3, y: 0, label: r`3`, side: 'below' }, { x: 2, y: 1, label: r`(2,1)`, side: 'above' }] },
          answer: r`צורת W: שני קדקודים תחתונים ב־$(1,0)$ ו־$(3,0)$, וקדקוד עליון ב־$(2,1)$`,
          steps: [
            { t: r`$|x|\to|x-2|$: הזזה ימינה ב־2.`, refs: [] },
            { t: r`$\to|x-2|-1$: הזזה מטה ב־1. הקדקוד ב־$(2,-1)$, והגרף חותך את הציר ב־$x=1,3$.`, refs: [] },
            { t: r`$\to\big\vert |x-2|-1\big\vert $: משקפים ביחס לציר $x$ את החלק שמתחת לציר, בין $1$ ל־$3$. הקדקוד עובר ל־$(2,1)$.`, refs: ['L1.reflect'] },
          ],
          math: [r`$$|x|\to|x-2|\to|x-2|-1$$`, r`$$\to\big\vert |x-2|-1\big\vert $$`],
        }],
      },
      {
        id: 'E2002',
        num: r`3`,
        prob: r`<p>שרטטו את הגרף של הפונקציה הנתונה בעזרת הזזה, שיקוף, כיווץ ומתיחה של פונקציה אלמנטארית (שרטטו כל שלב בנפרד).</p>$$f(x)=2+4(x-1)^3$$`,
        sols: [{
          id: 'E2002.g', kind: 'generic', label: r`שלב אחר שלב מ־$x^3$`,
          graph: { x: [-2, 4], y: [-4, 8], curves: [
            { f: x => x ** 3, label: r`x^3`, at: -1.2, side: 'above', tone: 'b' },
            { f: x => (x - 1) ** 3, label: r`(x-1)^3`, at: 2.6, side: 'below', tone: 'b' },
            { f: x => 2 + 4 * (x - 1) ** 3, label: r`2+4(x-1)^3`, at: 2, side: 'above' },
          ], points: [{ x: 1, y: 2, label: r`(1,2)`, side: 'left' }] },
          answer: r`עקום של $x^3$ מתוח ועולה, שמרכזו ב־$(1,2)$`,
          steps: [
            { t: r`$x^3\to(x-1)^3$: הזזה ימינה ב־1.`, refs: [] },
            { t: r`$\to4(x-1)^3$: מתיחה ביחס לציר $y$ פי 4.`, refs: [] },
            { t: r`$\to2+4(x-1)^3$: הזזה מעלה ב־2. המרכז עובר ל־$(1,2)$.`, refs: [] },
          ],
          math: [r`$$x^3\to(x-1)^3\to4(x-1)^3$$`, r`$$\to2+4(x-1)^3$$`],
        }],
      },
      {
        id: 'E2003',
        num: r`4`,
        prob: r`<p>שרטטו את הגרף של הפונקציה הנתונה בעזרת הזזה, שיקוף, כיווץ ומתיחה של פונקציה אלמנטארית (שרטטו כל שלב בנפרד).</p>$$f(x)=1-2\sqrt[3]{(4x-1)^2}$$`,
        sols: [{
          id: 'E2003.g', kind: 'generic', label: r`שלב אחר שלב מ־$\sqrt[3]{x^2}$`,
          graph: { x: [-2, 2.5], y: [-5, 3], curves: [
            { f: x => Math.cbrt(x * x), label: r`\sqrt[3]{x^2}`, at: -1.4, side: 'above', tone: 'b' },
            { f: x => 1 - 2 * Math.cbrt((4 * x - 1) ** 2), label: r`1-2\sqrt[3]{(4x-1)^2}`, at: 1, side: 'below' },
          ], points: [{ x: 0.25, y: 1, label: r`\left(\tfrac14,1\right)`, side: 'above' }] },
          answer: r`חוד כלפי מעלה ב־$\left(\tfrac14,1\right)$, פתוח למטה`,
          steps: [
            { t: r`$\sqrt[3]{x^2}\to\sqrt[3]{(4x)^2}$: כיווץ ביחס לציר $x$ פי 4.`, refs: [] },
            { t: r`$\to\sqrt[3]{\left(4\left(x-\tfrac14\right)\right)^2}=\sqrt[3]{(4x-1)^2}$: הזזה ימינה ב־$\tfrac14$.`, refs: [], why: r`קודם מוציאים את המקדם של $x$ כגורם. ההזזה היא ב־$\tfrac14$, ולא ב־1.` },
            { t: r`$\to2\sqrt[3]{(4x-1)^2}$: מתיחה ביחס לציר $y$ פי 2.`, refs: [] },
            { t: r`$\to-2\sqrt[3]{(4x-1)^2}$: שיקוף ביחס לציר $x$.`, refs: [] },
            { t: r`$\to1-2\sqrt[3]{(4x-1)^2}$: הזזה מעלה ב־1. החוד עובר ל־$\left(\tfrac14,1\right)$.`, refs: [] },
          ],
          math: [r`$$\sqrt[3]{x^2}\to\sqrt[3]{(4x)^2}\to\sqrt[3]{(4x-1)^2}$$`, r`$$\to2\sqrt[3]{(4x-1)^2}\to-2\sqrt[3]{(4x-1)^2}$$`, r`$$\to1-2\sqrt[3]{(4x-1)^2}$$`],
        }],
      },
    ],
  },
];

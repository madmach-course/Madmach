import type { ExerciseGroup, Exercise, Graph, Solution, Step } from '../../types';
import { BOOK_PDF } from './_shared';

const r = String.raw;

/**
 * Book, "תרגיל - פונקציות - המשך" (printed 60–61, PDF 63–64), the numbers homework.md assigned at lesson 2 (rows "פעולות על
 * פונקציות והרכבת פונקציות"): 6, 7, 8, 9, 10 and 11. Solutions follow lesson 2's techniques (REFS below);
 * ones with no entry (11.x, graph shifts, taught only in the tutorial) are generic. Ids: E4000–E4999, G400–G499.
 */
const st = (t: string, why?: string): Step => ({ t, refs: [], ...(why ? { why } : {}) });
/** The techniques of lesson 2 (and lesson 1) each step of a solution uses, keyed by exercise id. A solution without an entry stays generic. */
const REFS: Record<string, string[][]> = {
  E4000: [['L2.domain-ops'], ['L2.domain-ops']],
  E4001: [['L2.domain-ops'], ['L2.domain-ops'], []],
  E4002: [['L2.composable'], ['L2.composable'], ['L2.composable']],
  E4003: [['L2.composable'], ['L2.composable'], ['L2.composable']],
  E4004: [['L2.composable'], ['L2.composable'], ['L2.composable']],
  E4005: [['L2.decompose'], ['L2.decompose']],
  E4006: [['L2.decompose']],
  E4007: [['L2.decompose']],
  E4008: [['L2.decompose']],
  E4009: [['L1.parity'], ['L1.parity']],
  E4010: [['L1.parity']],
  E4011: [['L1.parity']],
};
const gen = (id: string, answer: string, steps: Step[], math: string[], graph?: Graph): Solution => {
  const rs = REFS[id.split('.')[0]];
  return {
    id, kind: rs ? 'L2' : 'generic', label: r`פתרון`, answer,
    steps: rs ? steps.map((s, i) => ({ ...s, refs: (rs[i] ?? []) as Step['refs'] })) : steps,
    math, ...(graph ? { graph } : {}),
  };
};
const ex = (id: string, num: string, prob: string, sol: Solution, graph?: Graph): Exercise =>
  ({ id, num, prob, ...(graph ? { graph } : {}), sols: [sol] });

const OPS = r`<p>מצאו את $(f+g)(x)$, $(f-g)(x)$, $(f\cdot g)(x)$, $\left(\frac fg\right)(x)$, וקבעו את תחום ההגדרה של כל אחת מהן.</p>`;
const COMP = r`<p>קבעו את תחום ההגדרה של $f$ ושל $g$ ובדקו אם ניתן לבצע את ההרכבות $g\circ f$ ו־$f\circ g$. אם כן, מצאו את ההרכבה ואת תחומה, ואם לא, מצאו תחום רחב ככל שניתן שבו ההרכבה מוגדרת.</p>`;

/** The piecewise-linear f of exercise 11, through (−1,0), (0,1), (2,0), (3,−1), (4,0), moved by (dx,dy) and scaled by (sx,sy). */
const P: [number, number][] = [[-1, 0], [0, 1], [2, 0], [3, -1], [4, 0]];
const pw = (sx = 1, sy = 1, dy = 0) => (x: number) => {
  const u = x / sx;
  if (u < -1 || u > 4) return NaN;
  for (let i = 0; i < P.length - 1; i++) {
    const [x0, y0] = P[i], [x1, y1] = P[i + 1];
    if (u >= x0 && u <= x1) return sy * (y0 + ((y1 - y0) * (u - x0)) / (x1 - x0)) + dy;
  }
  return NaN;
};
const win = { x: [-5, 5] as [number, number], y: [-2.5, 3] as [number, number] };

const GIVEN: Graph = { ...win, curves: [{ f: pw(), label: r`f(x)`, at: 3.5, side: 'below' }], points: [{ x: -1, y: 0, label: r`-1`, side: 'below' }, { x: 0, y: 1, label: r`1`, side: 'right' }, { x: 2, y: 0, label: r`2`, side: 'above' }, { x: 3, y: -1, label: r`(3,-1)`, side: 'below' }, { x: 4, y: 0, label: r`4`, side: 'above' }] };

export const composition: ExerciseGroup[] = [
  {
    id: 'G400', lesson: 'L2', homework: 'L2', title: r`פעולות על פונקציות`, pdf: BOOK_PDF, page: 63,
    ex: [
      ex('E4000', r`6.1`, OPS + r`$$f(x)=\sqrt{x-2},\quad g(x)=\sqrt{x-2}$$`, gen('E4000.g',
        r`$2\sqrt{x-2}$; $0$; $x-2$ בתחום $[2,\infty)$, ו־$1$ בתחום $(2,\infty)$`,
        [st(r`התחום של שתיהן $x\ge2$, ולכן $f\pm g$ ו־$f\cdot g$ מוגדרות ב־$[2,\infty)$.`),
         st(r`$\frac fg$ דורשת גם $g(x)\ne0$, כלומר $x\ne2$: התחום $(2,\infty)$.`, r`$g(2)=0$`)],
        [r`$$f+g=2\sqrt{x-2},\quad f-g=0,\quad f\cdot g=x-2\qquad[2,\infty)$$`, r`$$\frac fg=1\qquad(2,\infty)$$`])),
      ex('E4001', r`6.2`, OPS + r`$$f(x)=\sqrt{x+1},\quad g(x)=\frac1{\sqrt{2-x}}$$`, gen('E4001.g',
        r`כולן בתחום $[-1,2)$: $\sqrt{x+1}\pm\frac1{\sqrt{2-x}}$, $\sqrt{\frac{x+1}{2-x}}$, $\sqrt{-x^2+x+2}$`,
        [st(r`$f$: $x\ge-1$. $g$: $2-x>0$, כלומר $x<2$. החיתוך $[-1,2)$.`),
         st(r`$g(x)\ne0$ תמיד, ולכן גם המנה מוגדרת בכל $[-1,2)$.`),
         st(r`$\frac fg=\sqrt{x+1}\cdot\sqrt{2-x}=\sqrt{(x+1)(2-x)}$.`)],
        [r`$$[-1,2):\ f+g,\ f-g,\ f\cdot g=\sqrt{\tfrac{x+1}{2-x}}$$`, r`$$\frac fg=\sqrt{(x+1)(2-x)}=\sqrt{-x^2+x+2}$$`])),
    ],
  },
  {
    id: 'G401', lesson: 'L2', homework: 'L2', title: r`הרכבת פונקציות`, pdf: BOOK_PDF, page: 63,
    ex: [
      ex('E4002', r`7.1`, COMP + r`$$f(x)=2x^2+1,\quad g(x)=\sqrt{2x-4}$$`, gen('E4002.g',
        r`$g\circ f=\sqrt{4x^2-2}$ בתחום $|x|\ge\frac1{\sqrt2}$; $f\circ g=4x-7$ בתחום $x\ge2$`,
        [st(r`התחומים: $f$ על $\mathbb R$, $g$ על $x\ge2$. טווח $f$ הוא $[1,\infty)$ וטווח $g$ הוא $[0,\infty)$: שניהם נחתכים עם תחום החיצונית, ולכן שתי ההרכבות אפשריות.`),
         st(r`$g(f(x))=\sqrt{2(2x^2+1)-4}=\sqrt{4x^2-2}$, ודרוש $4x^2\ge2$.`),
         st(r`$f(g(x))=2(2x-4)+1=4x-7$, ודרוש רק $x\ge2$ (תחום $g$).`)],
        [r`$$g\circ f=\sqrt{4x^2-2},\ \ x\le-\tfrac1{\sqrt2}\ \text{או}\ x\ge\tfrac1{\sqrt2}$$`, r`$$f\circ g=4x-7,\ \ x\ge2$$`])),
      ex('E4003', r`7.3`, COMP + r`$$f(x)=\frac x{x-1},\quad g(x)=\frac{2x+1}{x-2}$$`, gen('E4003.g',
        r`$g\circ f=\frac{3x-1}{2-x}$ ל־$x\ne1,2$; $f\circ g=\frac{2x+1}{x+3}$ ל־$x\ne2,-3$`,
        [st(r`התחומים: $x\ne1$ ו־$x\ne2$. טווח $f$ הוא כל $y\ne1$ וטווח $g$ הוא כל $y\ne2$, ולכן שתי ההרכבות אפשריות.`),
         st(r`$g(f(x))=\dfrac{\frac{2x}{x-1}+1}{\frac x{x-1}-2}=\dfrac{3x-1}{2-x}$. תחום: $x\ne1$ (תחום $f$) ו־$f(x)\ne2$, כלומר $x\ne2$.`),
         st(r`$f(g(x))=\dfrac{g}{g-1}=\dfrac{2x+1}{x+3}$. תחום: $x\ne2$ ו־$g(x)\ne1\iff2x+1\ne x-2\iff x\ne-3$.`, r`הביטוי המצומצם מוגדר גם ב־$x=2$ או ב־$x=1$, אבל הנקודות האלה לא בתחום ההרכבה.`)],
        [r`$$g(f(x))=\frac{3x-1}{2-x},\quad x\ne1,2$$`, r`$$f(g(x))=\frac{2x+1}{x+3},\quad x\ne2,-3$$`])),
      ex('E4004', r`7.4`, COMP + r`$$f(x)=x^2+2x+3,\quad g(x)=\sqrt{x-3}$$`, gen('E4004.g',
        r`$g\circ f=\sqrt{x^2+2x}$ ל־$x\le-2$ או $x\ge0$; $f\circ g=x+2\sqrt{x-3}$ ל־$x\ge3$`,
        [st(r`$f$ על $\mathbb R$ וטווחה $[2,\infty)$; $g$ על $x\ge3$. הטווחים נחתכים עם התחומים, ולכן שתי ההרכבות אפשריות.`),
         st(r`$g(f(x))=\sqrt{x^2+2x+3-3}=\sqrt{x^2+2x}$, ודרוש $x(x+2)\ge0$.`),
         st(r`$f(g(x))=(x-3)+2\sqrt{x-3}+3=x+2\sqrt{x-3}$, תחום $x\ge3$.`)],
        [r`$$g\circ f=\sqrt{x^2+2x},\ \ x\le-2\ \text{או}\ x\ge0$$`, r`$$f\circ g=x+2\sqrt{x-3},\ \ x\ge3$$`])),
      ex('E4005', r`8.1`, r`<p>מצאו פונקציות $f(x)$ ו־$g(x)$ כך ש־$h(x)=(f\circ g)(x)$.</p>$$h(x)=\frac{x^3-1}{2x^3-4}$$`, gen('E4005.g',
        r`$g(x)=x^3,\quad f(u)=\dfrac{u-1}{2u-4}$`,
        [st(r`הפנימית היא הביטוי שחוזר בכל מקום ב־$x$: $x^3$.`), st(r`מחליפים $x^3$ ב־$u$ ומקבלים את החיצונית.`)],
        [r`$$g(x)=x^3,\qquad f(u)=\frac{u-1}{2u-4}$$`, r`$$f(g(x))=\frac{x^3-1}{2x^3-4}$$`])),
      ex('E4006', r`8.3`, r`<p>מצאו פונקציות $f(x)$ ו־$g(x)$ כך ש־$h(x)=(f\circ g)(x)$.</p>$$h(x)=\sqrt[3]{\frac{2x^2-1}{x^3+1}}-2$$`, gen('E4006.g',
        r`$g(x)=\dfrac{2x^2-1}{x^3+1},\quad f(u)=\sqrt[3]{u}-2$`,
        [st(r`הפנימית היא מה שבתוך השורש, והחיצונית היא "שורש שלישי פחות 2".`)],
        [r`$$g(x)=\frac{2x^2-1}{x^3+1},\qquad f(u)=\sqrt[3]{u}-2$$`])),
      ex('E4007', r`9.1`, r`<p>נתונות $f(x)=2x-4$ ו־$h(x)=-2x^2+4x+2$. מצאו $g(x)$ עבורה $h=f\circ g$.</p>`, gen('E4007.g',
        r`$g(x)=-x^2+2x+3$`,
        [st(r`$f(g(x))=2g(x)-4=h(x)$, ולכן $g=\frac{h+4}2$.`)],
        [r`$$2g(x)-4=-2x^2+4x+2$$`, r`$$g(x)=\frac{-2x^2+4x+6}2=-x^2+2x+3$$`])),
      ex('E4008', r`9.2`, r`<p>נתונות $f(x)=x^3-x+1$ ו־$h(x)=2x^3-2x+3$. מצאו $g(x)$ עבורה $h=g\circ f$.</p>`, gen('E4008.g',
        r`$g(u)=2u+1$`,
        [st(r`מנסים לכתוב את $h$ בעזרת הביטוי $f(x)=x^3-x+1$: $h=2(x^3-x+1)+1$.`)],
        [r`$$h(x)=2\,(x^3-x+1)+1=2f(x)+1$$`, r`$$g(u)=2u+1$$`])),
    ],
  },
  {
    id: 'G402', lesson: 'L2', homework: 'L2', title: r`זוגיות והרכבה`, pdf: BOOK_PDF, page: 64,
    ex: [
      ex('E4009', r`10.3`, r`<p>$f$ ו־$g$ מוגדרות על $\mathbb R$, $f$ אי־זוגית ו־$g$ זוגית. בדקו אם $g\circ f$ זוגית, אי־זוגית או שאי אפשר לקבוע.</p>`, gen('E4009.g',
        r`זוגית`,
        [st(r`$f$ אי־זוגית: $f(-x)=-f(x)$. $g$ זוגית: $g(-y)=g(y)$.`), st(r`$g(f(-x))=g(-f(x))=g(f(x))$.`)],
        [r`$$(g\circ f)(-x)=g(f(-x))=g(-f(x))=g(f(x))=(g\circ f)(x)$$`])),
      ex('E4010', r`10.5`, r`<p>$f$ ו־$g$ מוגדרות על $\mathbb R$, $f$ אי־זוגית ו־$g$ זוגית. בדקו אם $g^2$ זוגית, אי־זוגית או שאי אפשר לקבוע.</p>`, gen('E4010.g',
        r`זוגית`,
        [st(r`$g^2(x)=(g(x))^2$, ו־$g(-x)=g(x)$.`)],
        [r`$$g^2(-x)=\big(g(-x)\big)^2=\big(g(x)\big)^2=g^2(x)$$`])),
      ex('E4011', r`10.8`, r`<p>$f$ ו־$g$ מוגדרות על $\mathbb R$, $f$ אי־זוגית ו־$g$ זוגית. בדקו אם $f\cdot g$ זוגית, אי־זוגית או שאי אפשר לקבוע.</p>`, gen('E4011.g',
        r`אי־זוגית`,
        [st(r`$f(-x)g(-x)=-f(x)\cdot g(x)$.`)],
        [r`$$(f\cdot g)(-x)=f(-x)\,g(-x)=-f(x)\,g(x)=-(f\cdot g)(x)$$`])),
    ],
  },
  {
    id: 'G403', lesson: 'L2', homework: 'L2', title: r`גרפים של פונקציות קשורות`, pdf: BOOK_PDF, page: 64,
    ex: [
      ex('E4012', r`11.1`, r`<p>משמאל נתון הגרף של $f(x)$. על סמך גרף זה שרטטו את הגרף של $y=f(x)+1$.</p>`, gen('E4012.g',
        r`הגרף של $f$ מוזז יחידה אחת למעלה`,
        [st(r`$+1$ מחוץ ל־$f$ מוסיף 1 לכל גובה: מזיזים למעלה ב־1.`)],
        [r`$$(x,y)\to(x,y+1)$$`],
        { ...win, curves: [{ f: pw(), label: r`f(x)`, at: 3, side: 'below' }, { f: pw(1, 1, 1), label: r`f(x)+1`, at: 3.5, side: 'above', tone: 'b' }], points: [{ x: 0, y: 2, label: r`(0,2)`, side: 'above', tone: 'b' }] })),
      ex('E4013', r`11.2`, r`<p>על סמך הגרף של $f(x)$ שרטטו את הגרף של $y=f(2x)$.</p>`, gen('E4013.g',
        r`הגרף של $f$ מכווץ אופקית פי 2 לכיוון ציר $y$`,
        [st(r`$f(2x)$ מקבלת בנקודה $x$ את הערך ש־$f$ מקבלת ב־$2x$, ולכן כל $x$ בגרף מתחלק ב־2 וה־$y$ נשאר.`)],
        [r`$$(x,y)\to\left(\tfrac x2,\,y\right)$$`],
        { ...win, curves: [{ f: pw(), label: r`f(x)`, at: 3.5, side: 'below' }, { f: pw(0.5), label: r`f(2x)`, at: 1.75, side: 'above', tone: 'b' }], points: [{ x: 1.5, y: -1, label: r`\left(\tfrac32,-1\right)`, side: 'below', tone: 'b' }] })),
      ex('E4014', r`11.3`, r`<p>על סמך הגרף של $f(x)$ שרטטו את הגרף של $y=f(-x)$.</p>`, gen('E4014.g',
        r`הגרף של $f$ משוקף סביב ציר $y$`,
        [st(r`ערך $f(-x)$ ב־$x$ הוא הערך של $f$ ב־$-x$: מחליפים את סימן ה־$x$ של כל נקודה.`)],
        [r`$$(x,y)\to(-x,y)$$`],
        { ...win, curves: [{ f: pw(), label: r`f(x)`, at: 3.5, side: 'below' }, { f: pw(-1), label: r`f(-x)`, at: -3.5, side: 'below', tone: 'b' }], points: [{ x: -3, y: -1, label: r`(-3,-1)`, side: 'below', tone: 'b' }] })),
      ex('E4015', r`11.4`, r`<p>על סמך הגרף של $f(x)$ שרטטו את הגרף של $y=-f(x)$.</p>`, gen('E4015.g',
        r`הגרף של $f$ משוקף סביב ציר $x$`,
        [st(r`הסימן המינוס מחליף את סימן כל גובה, וה־$x$ נשאר.`)],
        [r`$$(x,y)\to(x,-y)$$`],
        { ...win, curves: [{ f: pw(), label: r`f(x)`, at: 3.5, side: 'below' }, { f: pw(1, -1), label: r`-f(x)`, at: 3.5, side: 'above', tone: 'b' }], points: [{ x: 0, y: -1, label: r`(0,-1)`, side: 'below', tone: 'b' }, { x: 3, y: 1, label: r`(3,1)`, side: 'above', tone: 'b' }] })),
    ].map(e => ({ ...e, graph: GIVEN })),
  },
];

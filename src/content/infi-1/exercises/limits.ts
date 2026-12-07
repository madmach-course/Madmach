import type { ExerciseGroup, Exercise, Graph, Solution, Step } from '../../types';
import { BOOK_PDF } from './_shared';

const r = String.raw;

/**
 * Book, "תרגיל - גבול של פונקציה" (printed 93, PDF 96), the numbers homework.md assigned at lesson 2 (the row "מושג הגבול
 * אינטואיטיבי", which the teacher recommended solving after the next lecture): 1, 2.1, 2.3, 2.5, 2.7, 2.8. Solutions follow lesson 2's techniques (REFS below); ones with no entry are generic.
 * Then the numbers lesson 3 assigned from the same sheet (printed 93–95, PDF 96–98, row "מושג הגבול מדויק"): 3.1, 3.2, 4.1–4.4,
 * 5.1, 5.3, 8, solved by the definition the way the worked solutions in `answers 1/` do (REFS3). Lesson 4 added a solution to 2.5
 * and 2.8, whose infinite one-sided limits it computes as $\tfrac c{0^\pm}$. Ids: E6000–E6999, G600–G699.
 */
const st = (t: string, why?: string): Step => ({ t, refs: [], ...(why ? { why } : {}) });
/** The techniques of lesson 2 (and lesson 1) each step of a solution uses, keyed by exercise id. A solution without an entry stays generic. */
const REFS: Record<string, string[][]> = {
  E6000: [['L2.limit-sides'], ['L2.limit-sides'], ['L2.limit-sides'], ['L2.limit-sides']],
  E6001: [['L1.split-abs'], ['L2.limit-sides']],
  E6002: [['L1.split-abs', 'L2.limit-sides']],
  E6003: [['L2.limit-sides'], ['L2.limit-sides']],
  E6004: [['L2.limit-sides'], ['L2.limit-sides'], ['L2.limit-sides']],
  E6005: [['L2.limit-sides']],
};
/** The same for the exercises lesson 3 assigned: these follow lesson 3. */
const REFS3: Record<string, string[][]> = {
  E6006: [['L3.eps-delta'], ['L3.eps-delta']],
  E6007: [['L3.eps-delta'], ['L3.delta-denominator'], ['L3.delta-le-1', 'L1.triangle'], ['L3.delta-le-1']],
  E6008: [['L3.eps-delta'], ['L3.eps-delta']],
  E6009: [['L3.eps-delta'], ['L3.eps-delta'], ['L3.eps-delta']],
  E6010: [['L3.eps-delta'], ['L3.delta-le-1', 'L1.triangle'], ['L3.delta-le-1']],
  E6011: [['L3.eps-delta'], ['L3.delta-le-1', 'L1.triangle'], ['L3.delta-le-1']],
  E6012: [['L3.no-limit'], ['L3.no-limit'], ['L3.no-limit'], ['L3.no-limit']],
  E6013: [['L3.no-limit'], ['L3.no-limit'], ['L3.no-limit'], ['L3.no-limit']],
  E6014: [['L3.eps-delta'], ['L3.eps-delta']],
};
const gen = (id: string, answer: string, steps: Step[], math: string[], graph?: Graph): Solution => {
  const key = id.split('.')[0];
  const rs = REFS3[key] ?? REFS[key];
  return {
    id, kind: REFS3[key] ? 'L3' : rs ? 'L2' : 'generic', label: r`פתרון`, answer,
    steps: rs ? steps.map((s, i) => ({ ...s, refs: (rs[i] ?? []) as Step['refs'] })) : steps,
    math, ...(graph ? { graph } : {}),
  };
};
const ex = (id: string, num: string, prob: string, sol: Solution, graph?: Graph): Exercise =>
  ({ id, num, prob, ...(graph ? { graph } : {}), sols: [sol] });
/** A solution a later lesson added to an exercise that already had one: it shows as unread. */
const add = (e: Exercise, s: Solution): Exercise => ({ ...e, sols: [...e.sols, s] });

const SKETCH = r`<p>שרטטו את גרף הפונקציה הנתונה וחשבו באמצעותו את הגבולות $\lim_{x\to a^-}f(x)$, $\lim_{x\to a^+}f(x)$, $\lim_{x\to a}f(x)$ בנקודות המצוינות.</p>`;

/** Exercise 1's drawing, read from the page: f(−1)=−1 (closed), up to an open circle at (1,2); f(1)=0; a hump to (2,2); down to an open circle at (3,1) with f(3)=3; up to +∞ at x=5, and from +∞ on the right of 5. */
const piece = (x: number) => {
  if (x >= -1 && x < 1) return 2 - 3 * ((1 - x) / 2) ** 2;
  if (x >= 1 && x <= 2) return 2 * (1 - (2 - x) ** 2);
  if (x > 2 && x < 3) return 1 + (3 - x) ** 2;
  if (x > 3 && x < 5) return 1 + (x - 3) ** 2 / (5 - x);
  if (x > 5 && x <= 6.5) return 0.5 / (x - 5) - 1;
  return NaN;
};
const GIVEN: Graph = {
  x: [-2, 7], y: [-2, 4],
  curves: [{ f: piece, label: r`f`, at: 0, side: 'above' }],
  lines: [],
  points: [{ x: -1, y: -1, label: r`(-1,-1)`, side: 'left' }, { x: 1, y: 2, label: r`2`, side: 'above' }, { x: 1, y: 0, label: r`(1,0)`, side: 'below' }, { x: 2, y: 2, label: r`2`, side: 'above' }, { x: 3, y: 1, label: r`1`, side: 'below' }, { x: 3, y: 3, label: r`(3,3)`, side: 'right' }],
};

export const limits: ExerciseGroup[] = [
  {
    id: 'G600', lesson: 'L2', homework: 'L2', title: r`גבול מהגרף`, pdf: BOOK_PDF, page: 96,
    ex: [
      ex('E6000', r`1`, r`<p>לפניכם הגרף של $y=f(x)$. חשבו את הגבולות $\lim_{x\to a^-}f(x)$, $\lim_{x\to a^+}f(x)$, $\lim_{x\to a}f(x)$ עבור $a=-1,1,2,3,5$.</p>`, gen('E6000.g',
        r`בטבלה למטה`,
        [st(r`קוראים את הגבול מהגרף: לאן הענף מתקרב כש־$x$ מתקרב ל־$a$ מצד אחד, בלי קשר לערך $f(a)$ עצמו.`),
         st(r`$a=-1$: משמאל אין גרף, ולכן גבול משמאל לא קיים, ומימין $-1$. הגבול הדו־צדדי לא קיים.`),
         st(r`$a=1$: משמאל מתקרבים ל־2 (עיגול ריק), מימין ל־0. הגבולות שונים, ולכן הגבול לא קיים.`),
         st(r`$a=2$: משני הצדדים 2. $a=3$: משני הצדדים 1, והנקודה $(3,3)$ אינה משנה. $a=5$: משני הצדדים הגרף עולה ל־$\infty$.`)],
        [r`$$\begin{array}{cccc}a&x\to a^-&x\to a^+&x\to a\\\hline-1&\text{לא קיים}&-1&\text{לא קיים}\\1&2&0&\text{לא קיים}\\2&2&2&2\\3&1&1&1\\5&\infty&\infty&\infty\end{array}$$`])),
    ].map(e => ({ ...e, graph: GIVEN })),
  },
  {
    id: 'G601', lesson: 'L2', homework: 'L2', title: r`שרטוט וחישוב גבולות`, pdf: BOOK_PDF, page: 96,
    ex: [
      ex('E6001', r`2.1`, SKETCH + r`$$f(x)=2x-|x-3|,\quad a=0,3$$`, gen('E6001.g',
        r`$a=0$: $-3$ בשלושת הגבולות; $a=3$: $6$ בשלושת הגבולות`,
        [st(r`$f(x)=3x-3$ ל־$x<3$ ו־$f(x)=x+3$ ל־$x\ge3$.`), st(r`ב־$a=3$ שני הענפים נפגשים ב־$6$ (רציפה), וב־$a=0$ הענף $3x-3$ נותן $-3$.`)],
        [r`$$f(x)=\begin{cases}x+3,&x\ge3\\3x-3,&x<3\end{cases}$$`, r`$$\lim_{x\to0^-}f(x)=\lim_{x\to0^-}(3x-3)=-3,\qquad\lim_{x\to0^+}f(x)=\lim_{x\to0^+}(3x-3)=-3\ \Rightarrow\ \lim_{x\to0}f(x)=-3$$`, r`$$\lim_{x\to3^-}f(x)=\lim_{x\to3^-}(3x-3)=6,\qquad\lim_{x\to3^+}f(x)=\lim_{x\to3^+}(x+3)=6\ \Rightarrow\ \lim_{x\to3}f(x)=6$$`],
        { x: [-2, 6], y: [-8, 10], curves: [{ f: x => 2 * x - Math.abs(x - 3), label: r`f`, at: -1, side: 'below' }], points: [{ x: 0, y: -3, label: r`(0,-3)`, side: 'right' }, { x: 3, y: 6, label: r`(3,6)`, side: 'above' }] })),
      ex('E6002', r`2.3`, SKETCH + r`$$f(x)=\frac{|x-3|}{x-3},\quad a=3,0,4$$`, gen('E6002.g',
        r`$a=3$: משמאל $-1$, מימין $1$, אין גבול; $a=0$: $-1$; $a=4$: $1$`,
        [st(r`$f(x)=-1$ ל־$x<3$ ו־$f(x)=1$ ל־$x>3$, ובנקודה $3$ לא מוגדרת.`)],
        [r`$$f(x)=\begin{cases}1,&x>3\\-1,&x<3\end{cases}$$`, r`$$\lim_{x\to3^-}f(x)=\lim_{x\to3^-}(-1)=-1,\qquad\lim_{x\to3^+}f(x)=\lim_{x\to3^+}1=1\ \Rightarrow\ \nexists\lim_{x\to3}f(x)$$`, r`$$\lim_{x\to0}f(x)=\lim_{x\to0}(-1)=-1,\qquad\lim_{x\to4}f(x)=\lim_{x\to4}1=1$$`],
        { x: [-2, 7], y: [-3, 3], curves: [{ f: x => (x === 3 ? NaN : Math.abs(x - 3) / (x - 3)), label: r`f`, at: 5, side: 'below' }], points: [{ x: 3, y: 1, label: r`1`, side: 'above' }, { x: 3, y: -1, label: r`-1`, side: 'below' }] })),
      add(ex('E6003', r`2.5`, SKETCH + r`$$f(x)=\frac1{x-3},\quad a=3,4,1$$`, gen('E6003.g',
        r`$a=3$: משמאל $-\infty$, מימין $\infty$, אין גבול; $a=4$: $1$; $a=1$: $-\frac12$`,
        [st(r`היפרבולה עם אסימפטוטה אנכית $x=3$: מימין חיובית וגדלה ל־$\infty$, משמאל שלילית וקטנה ל־$-\infty$.`), st(r`ב־$a=4$ ו־$a=1$ הפונקציה מוגדרת ורציפה: מציבים.`)],
        [r`$$a=3:\ -\infty,\ \infty,\ \text{לא קיים}$$`, r`$$a=4:\ \tfrac11=1\qquad a=1:\ \tfrac1{-2}=-\tfrac12$$`],
        { x: [-1, 7], y: [-3, 3], curves: [{ f: x => (x === 3 ? NaN : 1 / (x - 3)), label: r`\tfrac1{x-3}`, at: 5, side: 'above' }], points: [{ x: 4, y: 1, label: r`(4,1)`, side: 'above' }, { x: 1, y: -0.5, label: r`\left(1,-\tfrac12\right)`, side: 'below' }] })), {
        id: 'E6003.a', kind: 'L4', addedAfter: 'L4', label: r`מספר חלקי אפס`,
        answer: r`$a=3$: $\lim_{x\to3^-}=-\infty$, $\lim_{x\to3^+}=\infty$, הגבול לא קיים (גם לא במובן הרחב), ו־$x=3$ אסימפטוטה אנכית; $a=4$: $1$; $a=1$: $-\tfrac12$`,
        steps: [
          { t: r`ב־$a=3$ המונה הוא $1\ne0$ והמכנה $x-3\to0$: מקרה של $\tfrac c0$, והסימן של המכנה קובע. מימין $x>3$, כלומר $x-3\to0^+$; משמאל $x-3\to0^-$.`, refs: ['L4.c-over-zero'] },
          { t: r`$\lim_{x\to3^+}\tfrac1{x-3}=\left(\tfrac1{0^+}\right)=\infty$ ו־$\lim_{x\to3^-}\tfrac1{x-3}=\left(\tfrac1{0^-}\right)=-\infty$. הצדדים שונים, ולכן $\lim_{x\to3}$ לא קיים, ו־$x=3$ אסימפטוטה אנכית.`, refs: ['L4.c-over-zero', 'L4.one-sided', 'L4.vertical-asymptote'] },
          { t: r`ב־$4$ וב־$1$ המכנה לא מתאפס: מציבים, $\tfrac11=1$ ו־$\tfrac1{-2}=-\tfrac12$.`, refs: ['L3.substitute'] },
        ],
        math: [r`$$\lim_{x\to3^+}\frac1{x-3}=\left(\frac1{0^+}\right)=\infty,\qquad\lim_{x\to3^-}\frac1{x-3}=\left(\frac1{0^-}\right)=-\infty$$`, r`$$\lim_{x\to4}\frac1{x-3}=1,\qquad\lim_{x\to1}\frac1{x-3}=-\frac12$$`],
        graph: { x: [-1, 7], y: [-3, 3], curves: [{ f: x => (x === 3 ? NaN : 1 / (x - 3)), label: r`\tfrac1{x-3}`, at: 5, side: 'above' }], points: [{ x: 3, y: 0, label: r`x=3`, side: 'below' }] },
      }),
      ex('E6004', r`2.7`, SKETCH + r`$$f(x)=\begin{cases}x+1,&x<0\\|x^2-1|,&0\le x\le2\\-x^2+6x-6,&x>2\end{cases}\qquad a=0,1,2$$`, gen('E6004.g',
        r`$a=0$: $1$ בשלושת הגבולות; $a=1$: $0$; $a=2$: משמאל $3$, מימין $2$, אין גבול`,
        [st(r`$a=0$: משמאל $0+1=1$, מימין $|0-1|=1$.`), st(r`$a=1$: $|x^2-1|\to0$ משני הצדדים.`),
         st(r`$a=2$: משמאל $|4-1|=3$; מימין $-4+12-6=2$. הגבולות שונים.`)],
        [r`$$f(x)=\begin{cases}x+1,&x<0\\1-x^2,&0\le x\le1\\x^2-1,&1<x\le2\\-x^2+6x-6,&x>2\end{cases}$$`, r`$$\lim_{x\to0^-}f(x)=\lim_{x\to0^-}(x+1)=1,\qquad\lim_{x\to0^+}f(x)=\lim_{x\to0^+}(1-x^2)=1\ \Rightarrow\ \lim_{x\to0}f(x)=1$$`, r`$$\lim_{x\to1^-}f(x)=\lim_{x\to1^-}(1-x^2)=0,\qquad\lim_{x\to1^+}f(x)=\lim_{x\to1^+}(x^2-1)=0\ \Rightarrow\ \lim_{x\to1}f(x)=0$$`, r`$$\lim_{x\to2^-}f(x)=\lim_{x\to2^-}(x^2-1)=3,\qquad\lim_{x\to2^+}f(x)=\lim_{x\to2^+}(-x^2+6x-6)=2\ \Rightarrow\ \nexists\lim_{x\to2}f(x)$$`],
        { x: [-3, 5], y: [-3, 5], curves: [{ f: x => (x < 0 ? x + 1 : x <= 2 ? Math.abs(x * x - 1) : -x * x + 6 * x - 6), label: r`f`, at: -2, side: 'below' }], points: [{ x: 0, y: 1, label: r`(0,1)`, side: 'above' }, { x: 1, y: 0, label: r`(1,0)`, side: 'below' }, { x: 2, y: 3, label: r`3`, side: 'above' }, { x: 2, y: 2, label: r`2`, side: 'right' }] })),
      add(ex('E6005', r`2.8`, SKETCH + r`$$f(x)=\begin{cases}\sqrt{2-x},&x\le2\\\dfrac1{x-2},&x>2\end{cases}\qquad a=2$$`, gen('E6005.g',
        r`משמאל $0$, מימין $\infty$, הגבול לא קיים`,
        [st(r`משמאל $\sqrt{2-x}\to0$. מימין $\frac1{x-2}$ חיובית וגדלה ל־$\infty$.`)],
        [r`$$\lim_{x\to2^-}\sqrt{2-x}=0,\qquad\lim_{x\to2^+}\frac1{x-2}=\infty$$`],
        { x: [-2, 6], y: [-1, 4], curves: [{ f: x => (x <= 2 ? Math.sqrt(2 - x) : 1 / (x - 2)), label: r`f`, at: -1, side: 'above' }], points: [{ x: 2, y: 0, label: r`(2,0)`, side: 'below' }] })), {
        id: 'E6005.a', kind: 'L4', addedAfter: 'L4', label: r`כל צד עם הענף שלו`,
        answer: r`$\lim_{x\to2^-}=0$, $\lim_{x\to2^+}=\infty$, הגבול לא קיים`,
        steps: [
          { t: r`משמאל ל־$2$ הענף הוא $\sqrt{2-x}$: $2-x\to0$ ונשאר חיובי, ולכן $\lim_{x\to2^-}\sqrt{2-x}=0$.`, refs: ['L4.one-sided', 'L3.substitute'] },
          { t: r`מימין הענף הוא $\tfrac1{x-2}$: המונה $1$ והמכנה $\to0^+$, ולכן $\lim_{x\to2^+}\tfrac1{x-2}=\left(\tfrac1{0^+}\right)=\infty$.`, refs: ['L4.c-over-zero'] },
          { t: r`הצדדים שונים, ולכן $\lim_{x\to2}f$ לא קיים; $x=2$ אסימפטוטה אנכית (מימין).`, refs: ['L4.one-sided', 'L4.vertical-asymptote'] },
        ],
        math: [r`$$\lim_{x\to2^-}\sqrt{2-x}=0,\qquad\lim_{x\to2^+}\frac1{x-2}=\left(\frac1{0^+}\right)=\infty$$`, r`$$0\ne\infty\ \Rightarrow\ \nexists\lim_{x\to2}f(x)$$`],
        graph: { x: [-2, 6], y: [-1, 4], curves: [{ f: x => (x <= 2 ? Math.sqrt(2 - x) : 1 / (x - 2)), label: r`f`, at: -1, side: 'above' }], points: [{ x: 2, y: 0, label: r`(2,0)`, side: 'below' }] },
      }),
    ],
  },
  {
    id: 'G602', lesson: 'L3', homework: 'L3', title: r`מציאת דלתא לאפסילון נתון`, pdf: BOOK_PDF, page: 96,
    ex: [
      ex('E6006', r`3.1`, r`<p>מצאו $\delta>0$ כך שלכל $x$ ממשי המקיים $0<|x+1|<\delta$ מתקיים $|7x+7|<0.01$.</p>`, gen('E6006.g',
        r`$\delta=\tfrac{0.01}7=\tfrac1{700}$ (וגם כל $\delta$ קטן ממנו)`,
        [st(r`מוציאים את $|x+1|$: $|7x+7|=7|x+1|$.`, r`$x_0=-1$ הוא השורש של $7x+7$, ולכן $(x+1)$ יוצא כגורם.`),
         st(r`ל־$x$ המקיים $0<|x+1|<\delta$: $7|x+1|<7\delta\le0.01$ ("רוצים"), ולכן $\delta\le\tfrac{0.01}7$. בוחרים $\delta=\tfrac{0.01}7$.`)],
        [r`$$|7x+7|=7|x+1|<7\delta\underset{\text{רוצים}}{\le}0.01\ \Rightarrow\ \delta\le\frac{0.01}7$$`, r`נבחר $\delta=\tfrac{0.01}7=\tfrac1{700}$.`])),
      ex('E6007', r`3.2`, r`<p>מצאו $\delta>0$ כך שלכל $x$ ממשי המקיים $0<|x-3|<\delta$ מתקיים: $$\left\vert\frac{x^2-2}{x^2+1}-\frac7{10}\right\vert<0.01$$</p>`, gen('E6007.g',
        r`$\delta=\tfrac1{210}$`,
        [st(r`מכנה משותף: $\left\vert\tfrac{x^2-2}{x^2+1}-\tfrac7{10}\right\vert=\left\vert\tfrac{10x^2-20-7x^2-7}{10(x^2+1)}\right\vert=\tfrac{3|x-3|\cdot|x+3|}{10(x^2+1)}$.`, r`$3x^2-27=3(x^2-9)=3(x-3)(x+3)$: הגורם $(x-3)$ יוצא כי $3$ שורש.`),
         st(r`המכנה לא מתאפס: $x^2+1>1$, ולכן הביטוי $<\tfrac{3|x-3|\cdot|x+3|}{10}$.`),
         st(r`מגבילים $\delta\le1$: אז $|x-3|<1$, כלומר $2<x<4$, ולכן $5<x+3<7$ ו־$|x+3|<7$.`),
         st(r`$\tfrac{3\cdot\delta\cdot7}{10}=\tfrac{21}{10}\delta\le0.01$ ("רוצים"), כלומר $\delta\le\tfrac1{210}$. בוחרים $\delta=\min\left\{1,\tfrac1{210}\right\}=\tfrac1{210}$.`)],
        [r`$$\left\vert\frac{x^2-2}{x^2+1}-\frac7{10}\right\vert=\frac{3|x-3|\,|x+3|}{10(x^2+1)}<\frac{3|x-3|\,|x+3|}{10}$$`, r`$$\delta\le1:\ 2<x<4\ \Rightarrow\ |x+3|<7$$`, r`$$<\frac{3\cdot\delta\cdot7}{10}=\frac{21}{10}\delta\underset{\text{רוצים}}{\le}0.01\ \Rightarrow\ \delta\le\frac1{210}$$`, r`נבחר $\delta=\min\left\{1,\tfrac1{210}\right\}=\tfrac1{210}$.`])),
    ],
  },
  {
    id: 'G603', lesson: 'L3', homework: 'L3', title: r`הוכחת גבול לפי ההגדרה`, pdf: BOOK_PDF, page: 97,
    ex: [
      ex('E6008', r`4.1`, r`<p>הוכיחו על פי ההגדרה: $\lim_{x\to2}(3x-4)=2$.</p>`, gen('E6008.g',
        r`$\delta=\tfrac\varepsilon3$`,
        [st(r`יהי $\varepsilon>0$ כלשהו נתון, ורוצים $\delta>0$ כך שלכל $x$ המקיים $0<|x-2|<\delta$ (1) יתקיים $|(3x-4)-2|<\varepsilon$.`),
         st(r`$|(3x-4)-2|=|3x-6|=3|x-2|<3\delta\le\varepsilon$ ("רוצים") ל־$x$ המקיים (1). לכן בוחרים $\delta=\tfrac\varepsilon3$.`)],
        [r`יהי $\varepsilon>0$ כלשהו נתון, ורוצים $\delta>0$ כך שלכל $x$ המקיים $0<|x-2|<\delta$ מתקיים $|(3x-4)-2|<\varepsilon$.`, r`$$|(3x-4)-2|=|3x-6|=3|x-2|<3\delta\underset{\text{רוצים}}{\le}\varepsilon\ \Rightarrow\ \delta\le\frac\varepsilon3$$`, r`אז ל־$\varepsilon>0$ כלשהו נבחר $\delta=\tfrac\varepsilon3$, ויתקיים הנדרש.`])),
      ex('E6009', r`4.2`, r`<p>הוכיחו על פי ההגדרה: $\lim_{x\to c}(ax+b)=ac+b$ עבור $a$, $b$ (ו־$c$) ממשיים כלשהם.</p>`, gen('E6009.g',
        r`$a=0$: כל $\delta>0$; $a\ne0$: $\delta=\tfrac\varepsilon{|a|}$`,
        [st(r`יהי $\varepsilon>0$ ורוצים $\delta>0$ כך ש־$0<|x-c|<\delta\Rightarrow|(ax+b)-(ac+b)|<\varepsilon$. מפשטים: $|(ax+b)-(ac+b)|=|a(x-c)|=|a|\,|x-c|$.`),
         st(r`אם $a=0$ הביטוי הוא $0<\varepsilon$ לכל $x$, ולכן כל $\delta>0$ מתאים.`, r`מחלקים למקרים כי ב־$a=0$ אי אפשר לחלק ב־$|a|$.`),
         st(r`אם $a\ne0$: $|a|\,|x-c|<|a|\delta\le\varepsilon$ ("רוצים"), ולכן $\delta=\tfrac\varepsilon{|a|}$.`)],
        [r`יהי $\varepsilon>0$ כלשהו נתון, ורוצים $\delta>0$ כך שלכל $x$ המקיים $0<|x-c|<\delta$ מתקיים $|(ax+b)-(ac+b)|<\varepsilon$.`, r`$$|(ax+b)-(ac+b)|=|a|\,|x-c|$$`, r`$$a=0:\ 0<\varepsilon\ \text{לכל }\delta$$`, r`$$a\ne0:\ |a|\,|x-c|<|a|\delta\underset{\text{רוצים}}{\le}\varepsilon\ \Rightarrow\ \delta\le\frac\varepsilon{|a|}$$`, r`אז ל־$\varepsilon>0$ כלשהו נבחר $\delta=\tfrac\varepsilon{|a|}$ (ואם $a=0$, כל $\delta>0$), ויתקיים הנדרש.`])),
      ex('E6010', r`4.3`, r`<p>הוכיחו על פי ההגדרה: $\lim_{x\to3}x^2=9$.</p>`, gen('E6010.g',
        r`$\delta=\min\left\{1,\tfrac\varepsilon7\right\}$`,
        [st(r`יהי $\varepsilon>0$ ורוצים $\delta>0$ כך ש־$0<|x-3|<\delta\Rightarrow|x^2-9|<\varepsilon$. מפרקים: $|x^2-9|=|x-3|\,|x+3|$ (*).`),
         st(r`מגבילים $\delta\le1$: אז $|x-3|<1$, ולכן $|x+3|=|x-3+6|\le|x-3|+6<7$.`, r`אי־שוויון המשולש. בלי ההגבלה $|x+3|$ לא חסום, ואי אפשר לבחור $\delta$ שלא תלוי ב־$x$.`),
         st(r`חוזרים ל־(*): $|x^2-9|<\delta\cdot7\le\varepsilon$ ("רוצים"), כלומר $\delta\le\tfrac\varepsilon7$. בוחרים $\delta=\min\left\{1,\tfrac\varepsilon7\right\}$, ושני התנאים מתקיימים.`)],
        [r`יהי $\varepsilon>0$ כלשהו נתון, ורוצים $\delta>0$ כך שלכל $x$ המקיים $0<|x-3|<\delta$ מתקיים $|x^2-9|<\varepsilon$.`, r`$$|x^2-9|=|x-3|\,|x+3|\quad(*)$$`, r`$$\delta\le1:\ |x-3|<1\ \Rightarrow\ |x+3|\le|x-3|+6<7$$`, r`$$(*)\quad|x^2-9|<\delta\cdot7\underset{\text{רוצים}}{\le}\varepsilon\ \Rightarrow\ \delta\le\frac\varepsilon7$$`, r`אז ל־$\varepsilon>0$ כלשהו נבחר $\delta=\min\left\{1,\tfrac\varepsilon7\right\}$, ויתקיים הנדרש.`])),
      ex('E6011', r`4.4`, r`<p>הוכיחו על פי ההגדרה: $\lim_{x\to a}x^2=a^2$, עבור $a$ קבוע ממשי כלשהו.</p>`, gen('E6011.g',
        r`$\delta=\min\left\{1,\tfrac\varepsilon{2|a|+1}\right\}$`,
        [st(r`יהי $\varepsilon>0$ ורוצים $\delta>0$ כך ש־$0<|x-a|<\delta\Rightarrow|x^2-a^2|<\varepsilon$. מפרקים: $|x^2-a^2|=|x-a|\,|x+a|$ (*).`),
         st(r`מגבילים $\delta\le1$: $|x+a|=|x-a+2a|\le|x-a|+2|a|<1+2|a|$.`, r`כמו ב־4.3, רק שהחסם תלוי ב־$a$. הוא עדיין קבוע (לא תלוי ב־$x$), וזה מה שצריך.`),
         st(r`חוזרים ל־(*): $|x^2-a^2|<\delta(2|a|+1)\le\varepsilon$, כלומר $\delta\le\tfrac\varepsilon{2|a|+1}$. בוחרים $\delta=\min\left\{1,\tfrac\varepsilon{2|a|+1}\right\}$.`, r`$2|a|+1\ge1>0$, ולכן מותר לחלק גם כש־$a=0$.`)],
        [r`יהי $\varepsilon>0$ כלשהו נתון, ורוצים $\delta>0$ כך שלכל $x$ המקיים $0<|x-a|<\delta$ מתקיים $|x^2-a^2|<\varepsilon$.`, r`$$|x^2-a^2|=|x-a|\,|x+a|\quad(*)$$`, r`$$\delta\le1:\ |x+a|\le|x-a|+2|a|<1+2|a|$$`, r`$$(*)\quad|x^2-a^2|<\delta(2|a|+1)\underset{\text{רוצים}}{\le}\varepsilon\ \Rightarrow\ \delta\le\frac\varepsilon{2|a|+1}$$`, r`אז ל־$\varepsilon>0$ כלשהו נבחר $\delta=\min\left\{1,\tfrac\varepsilon{2|a|+1}\right\}$, ויתקיים הנדרש.`])),
    ],
  },
  {
    id: 'G604', lesson: 'L3', homework: 'L3', title: r`הוכחה שהגבול לא קיים`, pdf: BOOK_PDF, page: 97,
    ex: [
      ex('E6012', r`5.1`, r`<p>הוכיחו על פי ההגדרה שהגבול $\lim_{x\to0}f(x)$ לא קיים, עבור $$f(x)=\begin{cases}1,&x<0\\2,&x\ge0\end{cases}$$</p>`, gen('E6012.g',
        r`הגבול לא קיים: $\varepsilon=\tfrac12$ נותן $\tfrac32<L<\tfrac52$ וגם $\tfrac12<L<\tfrac32$`,
        [st(r`נניח בשלילה שהגבול קיים ונסמן אותו $L$. אז לכל $\varepsilon>0$ קיים $\delta>0$ כך ש־$0<|x|<\delta\Rightarrow|f(x)-L|<\varepsilon$.`),
         st(r`בכל סביבה של $0$ יש ערכים $1$ (משמאל) ו־$2$ (מימין). בוחרים $\varepsilon=\tfrac{2-1}2=\tfrac12$, וקיים לו $\delta>0$ כמו למעלה.`, r`חצי מהפער: כך שני הקטעים $(1-\varepsilon,1+\varepsilon)$ ו־$(2-\varepsilon,2+\varepsilon)$ זרים.`),
         st(r`$x_1=\tfrac\delta2$: $0<|x_1|<\delta$ ו־$f(x_1)=2$, ולכן $|2-L|<\tfrac12$, כלומר $\tfrac32<L<\tfrac52$.`),
         st(r`$x_2=-\tfrac\delta2$: $f(x_2)=1$, ולכן $|1-L|<\tfrac12$, כלומר $\tfrac12<L<\tfrac32$. שני התנאים סותרים, ולכן הגבול לא קיים.`)],
        [r`נניח בשלילה ש־$\lim_{x\to0}f(x)=L$. אז לכל $\varepsilon>0$ קיים $\delta>0$ כך שלכל $x$ המקיים $0<|x|<\delta$ מתקיים $|f(x)-L|<\varepsilon$. בפרט ל־$\varepsilon=\tfrac{2-1}2=\tfrac12$:`, r`$$0<|x|<\delta\Rightarrow|f(x)-L|<\tfrac12$$`, r`$$x_1=\tfrac\delta2:\ |2-L|<\tfrac12\Rightarrow\tfrac32<L<\tfrac52$$`, r`$$x_2=-\tfrac\delta2:\ |1-L|<\tfrac12\Rightarrow\tfrac12<L<\tfrac32$$`, r`קיבלנו $\tfrac32<L<\tfrac52$ וגם $\tfrac12<L<\tfrac32$: סתירה. לכן $\nexists\lim_{x\to0}f(x)$.`],
        { x: [-3, 3], y: [-1, 3], curves: [{ f: x => (x < -0.03 ? 1 : x < 0 ? NaN : 2), label: r`f`, at: -2, side: 'above' }], points: [{ x: 0, y: 2, label: r`2`, side: 'left' }, { x: 0, y: 1, label: r`1`, side: 'right' }] })),
      ex('E6013', r`5.3`, r`<p>הוכיחו על פי ההגדרה שהגבול $\lim_{x\to1}f(x)$ לא קיים, עבור $$f(x)=\begin{cases}\tfrac12,&x\in\mathbb Q\\[2pt]\tfrac13,&x\notin\mathbb Q\end{cases}$$</p>`, gen('E6013.g',
        r`הגבול לא קיים: $\varepsilon=\tfrac1{12}$ נותן $\tfrac5{12}<L<\tfrac7{12}$ וגם $\tfrac14<L<\tfrac5{12}$`,
        [st(r`נניח בשלילה ש־$\lim_{x\to1}f(x)=L$. אז לכל $\varepsilon>0$ קיים $\delta>0$ כך ש־$0<|x-1|<\delta\Rightarrow|f(x)-L|<\varepsilon$.`),
         st(r`בפרט ל־$\varepsilon=\tfrac{\frac12-\frac13}2=\tfrac1{12}$ קיים $\delta$ כזה.`, r`חצי מהפער בין $\tfrac12$ ל־$\tfrac13$, שהוא $\tfrac16$.`),
         st(r`בוחרים $x_1\in\mathbb Q$ עם $0<|x_1-1|<\delta$ (בכל קטע יש רציונלי): $|\tfrac12-L|<\tfrac1{12}$, כלומר $\tfrac5{12}<L<\tfrac7{12}$.`),
         st(r`בוחרים $x_2\notin\mathbb Q$ עם $0<|x_2-1|<\delta$ (בכל קטע יש גם אי־רציונלי): $|\tfrac13-L|<\tfrac1{12}$, כלומר $\tfrac14<L<\tfrac5{12}$. הקטעים זרים: סתירה.`, r`כמו בפונקציית דיריכלה (דוגמה 8): שם הפער $1$ ו־$\varepsilon=\tfrac12$.`)],
        [r`נניח בשלילה ש־$\lim_{x\to1}f(x)=L$. אז לכל $\varepsilon>0$ קיים $\delta>0$ כך שלכל $x$ המקיים $0<|x-1|<\delta$ מתקיים $|f(x)-L|<\varepsilon$. בפרט ל־$\varepsilon=\tfrac{\frac12-\frac13}2=\tfrac1{12}$:`, r`$$0<|x-1|<\delta\Rightarrow|f(x)-L|<\tfrac1{12}$$`, r`$$x_1\in\mathbb Q:\ \tfrac5{12}<L<\tfrac7{12}$$`, r`$$x_2\notin\mathbb Q:\ \tfrac14<L<\tfrac5{12}$$`, r`קיבלנו $\tfrac5{12}<L<\tfrac7{12}$ וגם $\tfrac14<L<\tfrac5{12}$: סתירה. לכן $\nexists\lim_{x\to1}f(x)$.`],
        { x: [0, 2], y: [0, 0.75], lines: [{ y: 0.5, label: r`x\in\mathbb Q` }, { y: 1 / 3, label: r`x\notin\mathbb Q` }] })),
    ],
  },
  {
    id: 'G605', lesson: 'L3', homework: 'L3', title: r`גבול של ערך מוחלט`, pdf: BOOK_PDF, page: 98,
    ex: [
      ex('E6014', r`8`, r`<p>הוכיחו ש־$\lim_{x\to a}f(x)=0$ אם ורק אם $\lim_{x\to a}|f(x)|=0$.</p>`, gen('E6014.g',
        r`שתי הטענות הן אותו אי־שוויון: $\big\vert\,|f(x)|-0\,\big\vert=|f(x)|=|f(x)-0|$`,
        [st(r`$\lim f=0$ פירושו: לכל $\varepsilon>0$ קיים $\delta>0$ כך ש־$0<|x-a|<\delta\Rightarrow|f(x)-0|<\varepsilon$. ו־$\lim|f|=0$ פירושו אותו דבר עם $\big\vert\,|f(x)|-0\,\big\vert<\varepsilon$.`),
         st(r`אבל $\big\vert\,|f(x)|-0\,\big\vert=\big\vert\,|f(x)|\,\big\vert=|f(x)|=|f(x)-0|$. לכן אותו $\delta$ מתאים בשני הכיוונים, והטענות שקולות.`, r`עם $L\ne0$ זה לא נכון: $|f|\to|L|$ לא גורר $f\to L$. למשל $\tfrac{|x|}x$ ב־$0$: הערך המוחלט קבוע $1$, ולפונקציה אין גבול (תרגיל 7.2).`)],
        [r`$$\big\vert\,|f(x)|-0\,\big\vert=|f(x)|=|f(x)-0|$$`, r`$$0<|x-a|<\delta\Rightarrow|f(x)-0|<\varepsilon\iff0<|x-a|<\delta\Rightarrow\big\vert\,|f(x)|-0\,\big\vert<\varepsilon$$`, r`לכן לכל $\varepsilon>0$ אותו $\delta$ מתאים לשתי ההגדרות, והטענות שקולות.`])),
    ],
  },
];

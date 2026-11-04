import type { ExerciseGroup } from '../../types';
import { BOOK_PDF } from './_shared';

const r = String.raw;

/**
 * Book, "תרגיל - פונקציות - המשך" (printed 59–60, PDF 62–63), the numbers homework.md assigned at lesson 1. Its table splits the
 * sheet into two rows, so there are two lists: piecewise and floor (1, 2), then polynomials (3, 4, 5). Ids: E3000–E3999, G300–G399.
 */
export const piecewise: ExerciseGroup[] = [
  {
    id: 'G300',
    lesson: 'L1',
    homework: 'L1',
    title: r`שרטוט, תחום, תמונה וחד־חד־ערכיות`,
    pdf: BOOK_PDF,
    page: 62,
    ex: [
      {
        id: 'E3000',
        num: r`1.1`,
        prob: r`<p>שרטטו את הפונקציה וקבעו את תחום ההגדרה ואת התמונה. בדקו האם הפונקציה חד־חד־ערכית.</p>$$f(x)=|2x-3|+1$$`,
        sols: [{
          id: 'E3000.a', kind: 'L1', label: r`פירוק הערך המוחלט`,
          graph: { x: [-1, 4], y: [-0.5, 6], curves: [{ f: x => Math.abs(2 * x - 3) + 1, label: r`|2x-3|+1`, at: 3.2, side: 'below' }], points: [{ x: 1.5, y: 1, label: r`\left(\tfrac32,1\right)`, side: 'below' }, { x: 1, y: 2, label: r`(1,2)`, side: 'left' }, { x: 2, y: 2, label: r`(2,2)`, side: 'right' }], lines: [{ y: 1 }] },
          answer: r`תחום $\mathbb R$, $\operatorname{Im}f=[1,\infty)$, לא חד־חד־ערכית`,
          steps: [
            { t: r`מאפסים: $2x-3=0$ ב־$x=\tfrac32$. לכן $f(x)=2x-2$ ל־$x\ge\tfrac32$ ו־$f(x)=-2x+4$ ל־$x<\tfrac32$.`, refs: ['L1.split-abs'] },
            { t: r`אין הגבלה על $x$, ולכן התחום $\mathbb R$.`, refs: ['L1.domain'] },
            { t: r`$|2x-3|\ge0$, ולכן $y\ge1$, וכל ערך כזה מתקבל. $\operatorname{Im}f=[1,\infty)$.`, refs: [] },
            { t: r`$f(1)=f(2)=2$, ולכן לא חח"ע.`, refs: ['L1.inj-counter'] },
          ],
          math: [r`$$f(x)=\begin{cases}2x-2,&x\ge\frac32\\-2x+4,&x<\frac32\end{cases}$$`, r`$$\text{תחום: }\mathbb R,\quad\operatorname{Im}f=[1,\infty)$$`, r`$$f(1)=f(2)=2\ \Rightarrow\ \text{לא חח"ע}$$`],
        }],
      },
      {
        id: 'E3001',
        num: r`1.3`,
        prob: r`<p>שרטטו את הפונקציה וקבעו את תחום ההגדרה ואת התמונה. בדקו האם הפונקציה חד־חד־ערכית.</p>$$f(x)=\frac{|x-2|}{x-2}$$`,
        sols: [{
          id: 'E3001.a', kind: 'L1', label: r`פירוק הערך המוחלט`,
          graph: { x: [-1, 5], y: [-2, 2], curves: [{ f: x => (x > 2 ? 1 : NaN), label: r`y=1`, at: 3.5, side: 'above' }, { f: x => (x < 2 ? -1 : NaN), label: r`y=-1`, at: 0.5, side: 'below' }], points: [{ x: 2, y: 0, label: r`x\ne2`, side: 'above', tone: 'out' }] },
          answer: r`תחום $\{x\in\mathbb R\mid x\ne2\}$, $\operatorname{Im}f=\{1,-1\}$, לא חד־חד־ערכית`,
          steps: [
            { t: r`מכנה: $x\ne2$.`, refs: ['L1.domain'] },
            { t: r`ל־$x>2$: $|x-2|=x-2$ ולכן $f(x)=1$. ל־$x<2$: $|x-2|=-(x-2)$ ולכן $f(x)=-1$.`, refs: ['L1.split-abs'] },
            { t: r`מתקבלים רק שני ערכים. $f(3)=f(4)=1$, ולכן לא חח"ע.`, refs: ['L1.inj-counter'] },
          ],
          math: [r`$$f(x)=\begin{cases}1,&x>2\\-1,&x<2\end{cases}$$`, r`$$\operatorname{Im}f=\{1,-1\}$$`, r`$$f(3)=f(4)=1\ \Rightarrow\ \text{לא חח"ע}$$`],
        }],
      },
      {
        id: 'E3002',
        num: r`1.5`,
        prob: r`<p>שרטטו את הפונקציה וקבעו את תחום ההגדרה ואת התמונה. בדקו האם הפונקציה חד־חד־ערכית.</p>$$f(x)=|x^2-2x|+x+4$$`,
        sols: [{
          id: 'E3002.a', kind: 'L1', label: r`פירוק הערך המוחלט`,
          graph: { x: [-2, 4], y: [-1, 12], curves: [{ f: x => Math.abs(x * x - 2 * x) + x + 4, label: r`|x^2-2x|+x+4`, at: 3.2, side: 'below' }], points: [{ x: 0, y: 4, label: r`(0,4)`, side: 'left' }, { x: 1.5, y: 6.25, label: r`\left(\tfrac32,6\tfrac14\right)`, side: 'above' }, { x: 2, y: 6, label: r`(2,6)`, side: 'below' }, { x: 1, y: 6, label: r`(1,6)`, side: 'left' }] },
          answer: r`תחום $\mathbb R$, $\operatorname{Im}f=[4,\infty)$, לא חד־חד־ערכית`,
          steps: [
            { t: r`$x^2-2x=x(x-2)$ מתאפס ב־$0$ ו־$2$, ושלילי ביניהם.`, refs: ['L1.split-abs', 'L1.snake'] },
            { t: r`לכן $f(x)=x^2-x+4$ ל־$x\le0$ או $x\ge2$, ו־$f(x)=-x^2+3x+4$ ל־$0<x<2$.`, refs: ['L1.split-abs'] },
            { t: r`משרטטים: ל־$x\le0$ הענף יורד עד $f(0)=4$. בקטע האמצעי הקדקוד ב־$x=\tfrac32$ עם $6\tfrac14$. ל־$x\ge2$ הענף עולה מ־$f(2)=6$.`, refs: ['L1.vertex'] },
            { t: r`הערך הנמוך ביותר הוא $4$ והפונקציה עולה ללא חסם, ולכן $\operatorname{Im}f=[4,\infty)$.`, refs: [] },
            { t: r`$f(1)=f(2)=6$, ולכן לא חח"ע.`, refs: ['L1.inj-counter'] },
          ],
          math: [r`$$f(x)=\begin{cases}x^2-x+4,&x\ge2\\-x^2+3x+4,&0<x<2\\x^2-x+4,&x\le0\end{cases}$$`, r`$$\text{תחום: }\mathbb R,\quad\operatorname{Im}f=[4,\infty)$$`, r`$$f(1)=f(2)=6\ \Rightarrow\ \text{לא חח"ע}$$`],
        }],
      },
      {
        id: 'E3003',
        num: r`1.8`,
        prob: r`<p>שרטטו את הפונקציה וקבעו את תחום ההגדרה ואת התמונה. בדקו האם הפונקציה חד־חד־ערכית.</p>$$f(x)=\begin{cases}\sqrt{x-3},&x>3\\-x^2+4x-3,&1\le x\le3\\\sqrt{1-x},&x<1\end{cases}$$`,
        sols: [{
          id: 'E3003.a', kind: 'L1', label: r`כל ענף בנפרד`,
          graph: { x: [-5, 8], y: [-0.5, 3], curves: [{ f: x => (x > 3 ? Math.sqrt(x - 3) : NaN), label: r`\sqrt{x-3}`, at: 6, side: 'above' }, { f: x => (x >= 1 && x <= 3 ? -x * x + 4 * x - 3 : NaN), label: r`-x^2+4x-3`, at: 2, side: 'above', tone: 'b' }, { f: x => (x < 1 ? Math.sqrt(1 - x) : NaN), label: r`\sqrt{1-x}`, at: -2, side: 'above' }], points: [{ x: 1, y: 0, label: r`1`, side: 'below' }, { x: 3, y: 0, label: r`3`, side: 'below' }, { x: 2, y: 1, side: 'above' }] },
          answer: r`תחום $\mathbb R$, $\operatorname{Im}f=\mathbb R^+$, לא חד־חד־ערכית`,
          steps: [
            { t: r`שלושת הקטעים מכסים את כל $\mathbb R$, ובכל ענף מה שמתחת לשורש אי־שלילי. לכן התחום $\mathbb R$.`, refs: ['L1.domain'] },
            { t: r`האמצעי: פרבולה $-(x-1)(x-3)$ עם קדקוד $(2,1)$. בשני הקצוות ערכה 0.`, refs: ['L1.vertex'] },
            { t: r`שני השורשים מקבלים ערכים אי־שליליים ולא חסומים, ויחד עם $f(1)=0$ מתקבל כל $y\ge0$.`, refs: [] },
            { t: r`$f(1)=f(3)=0$, ולכן לא חח"ע.`, refs: ['L1.inj-counter'] },
          ],
          math: [r`$$\text{תחום: }\mathbb R$$`, r`$$-x^2+4x-3:\ \text{קדקוד }(2,1)$$`, r`$$\operatorname{Im}f=\mathbb R^+$$`, r`$$f(1)=f(3)=0\ \Rightarrow\ \text{לא חח"ע}$$`],
        }],
      },
    ],
  },
  {
    id: 'G301',
    lesson: 'L1',
    homework: 'L1',
    title: r`הערך השלם`,
    pdf: BOOK_PDF,
    page: 62,
    ex: [
      {
        id: 'E3004',
        num: r`2.1.1`,
        prob: r`<p>הוכיחו שלכל $x$ ו־$y$ ממשיים מתקיים:</p>$$[x+y]\ge[x]+[y]$$`,
        sols: [{
          id: 'E3004.a', kind: 'L1', label: r`"השלם הגדול ביותר"`,
          answer: r`הוכח: $[x]+[y]$ הוא שלם שקטן או שווה ל־$x+y$, ו־$[x+y]$ הוא הגדול מבין אלה`,
          steps: [
            { t: r`$[x]\le x$ ו־$[y]\le y$. נחבר: $[x]+[y]\le x+y$.`, refs: ['L1.floor', 'L1.order'] },
            { t: r`$[x]+[y]$ הוא <b>שלם</b> שקטן או שווה ל־$x+y$.`, refs: [] },
            { t: r`$[x+y]$ הוא השלם <b>הגדול ביותר</b> שקטן או שווה ל־$x+y$, ולכן $[x+y]\ge[x]+[y]$.`, refs: ['L1.floor'] },
          ],
          math: [r`$$[x]\le x,\quad[y]\le y$$`, r`$$[x]+[y]\le x+y$$`, r`$$[x]+[y]\in\mathbb Z\ \Rightarrow\ [x]+[y]\le[x+y]$$`],
        }],
      },
      {
        id: 'E3005',
        num: r`2.1.2`,
        prob: r`<p>הוכיחו שלכל $x$ ו־$y$ ממשיים מתקיים:</p>$$[x-y]\le[x]-[y]$$`,
        sols: [{
          id: 'E3005.a', kind: 'L1', label: r`מציבים בסעיף הקודם`,
          answer: r`הוכח: מציבים $x-y$ ו־$y$ ב־2.1.1`,
          steps: [
            { t: r`כותבים $[x]=[(x-y)+y]$.`, refs: [] },
            { t: r`לפי 2.1.1 עבור $x-y$ ו־$y$: $[(x-y)+y]\ge[x-y]+[y]$.`, refs: ['L1.floor'], why: r`2.1.1 נכון לכל שני ממשיים, ולכן מותר להציב בו $x-y$ במקום $x$.` },
            { t: r`מעבירים אגף: $[x]-[y]\ge[x-y]$.`, refs: ['L1.order'] },
          ],
          math: [r`$$[x]=[(x-y)+y]\ge[x-y]+[y]$$`, r`$$[x]-[y]\ge[x-y]$$`],
        }],
      },
      {
        id: 'E3006',
        num: r`2.3`,
        prob: r`<p>פתרו:</p>$$[x]^2=4$$`,
        sols: [{
          id: 'E3006.a', kind: 'L1', label: r`שני ערכים ל־$[x]$`,
          graph: { x: [-4, 5], marks: [{ from: -2, to: -1, label: r`-2\le x<-1` }, { from: 2, to: 3, label: r`2\le x<3` }] },
          answer: r`$-2\le x<-1$ או $2\le x<3$`,
          steps: [
            { t: r`$[x]^2=4\iff[x]=2$ או $[x]=-2$.`, refs: [] },
            { t: r`$[x]=2\iff2\le x<3$, ו־$[x]=-2\iff-2\le x<-1$.`, refs: ['L1.floor'], why: r`בקטע השלילי הקצה השמאלי הוא $-2$, ולא $-3$: $[-2.5]=-3$.` },
          ],
          math: [r`$$[x]=2\ \text{ או }\ [x]=-2$$`, r`$$2\le x<3\ \text{ או }\ -2\le x<-1$$`],
        }],
      },
      {
        id: 'E3007',
        num: r`2.4`,
        prob: r`<p>פתרו:</p>$$2\left[\frac x2\right]=[x]$$`,
        sols: [{
          id: 'E3007.a', kind: 'L1', label: r`מסמנים $\left[\tfrac x2\right]=m$`,
          graph: { x: [-5, 7], marks: [{ from: -4, to: -3 }, { from: -2, to: -1 }, { from: 0, to: 1, label: r`k=0` }, { from: 2, to: 3, label: r`k=1` }, { from: 4, to: 5, label: r`k=2` }] },
          answer: r`$2k\le x<2k+1$ עבור $k$ שלם`,
          steps: [
            { t: r`נסמן $\left[\tfrac x2\right]=m$, שלם. אז $[x]=2m$, כלומר $2m\le x<2m+1$.`, refs: ['L1.floor'] },
            { t: r`בכיוון ההפוך, נניח $2m\le x<2m+1$ עם $m$ שלם. אז $[x]=2m$.`, refs: ['L1.floor', 'L1.from-end'], why: r`צריך את שני הכיוונים כדי לדעת שכל $x$ כזה הוא באמת פתרון.` },
            { t: r`נחלק ב־2: $m\le\tfrac x2<m+\tfrac12<m+1$, ולכן $\left[\tfrac x2\right]=m$, ו־$2\left[\tfrac x2\right]=2m=[x]$.`, refs: ['L1.floor', 'L1.order'] },
          ],
          math: [r`$$\left[\frac x2\right]=m\ \Rightarrow\ [x]=2m\ \Rightarrow\ 2m\le x<2m+1$$`, r`$$2m\le x<2m+1\ \Rightarrow\ m\le\frac x2<m+1\ \Rightarrow\ \left[\frac x2\right]=m$$`, r`$$2k\le x<2k+1,\quad k\in\mathbb Z$$`],
        }],
      },
      {
        id: 'E3008',
        num: r`2.5`,
        prob: r`<p>פתרו:</p>$$[x^2]=9$$`,
        sols: [{
          id: 'E3008.a', kind: 'L1', label: r`$n\le E<n+1$`,
          graph: { x: [-4, 4], marks: [{ from: -Math.sqrt(10), to: -3, label: r`-\sqrt{10}<x\le-3` }, { from: 3, to: Math.sqrt(10), label: r`3\le x<\sqrt{10}` }] },
          answer: r`$3\le x<\sqrt{10}$ או $-\sqrt{10}<x\le-3$`,
          steps: [
            { t: r`$[x^2]=9\iff9\le x^2<10$.`, refs: ['L1.floor'] },
            { t: r`$x^2<10\iff-\sqrt{10}<x<\sqrt{10}$, ו־$x^2\ge9\iff x\ge3$ או $x\le-3$.`, refs: ['L1.abs-ineq'] },
            { t: r`חיתוך של שני התנאים.`, refs: [] },
          ],
          math: [r`$$9\le x^2<10$$`, r`$$3\le x<\sqrt{10}\ \text{ או }\ -\sqrt{10}<x\le-3$$`],
        }],
      },
    ],
  },
];

export const polynomials: ExerciseGroup[] = [
  {
    id: 'G302',
    lesson: 'L1',
    homework: 'L1',
    title: r`מנה ושארית`,
    pdf: BOOK_PDF,
    page: 62,
    ex: [
      {
        id: 'E3009',
        num: r`3.1`,
        prob: r`<p>חלקו את $P(x)$ ב־$Q(x)$ ומצאו את המנה $H(x)$ ואת השארית $R(x)$:</p>$$P(x)=2x^3-4x^2+2,\qquad Q(x)=x^2-x$$`,
        sols: [{
          id: 'E3009.a', kind: 'L1', label: r`חילוק ארוך`,
          answer: r`$H(x)=2x-2$, $R(x)=-2x+2$`,
          steps: [
            { t: r`$\tfrac{2x^3}{x^2}=2x$. כופלים: $2x(x^2-x)=2x^3-2x^2$. מחסירים: נשאר $-2x^2+2$.`, refs: ['L1.long-div'], why: r`ל־$P$ אין איבר $x$: הוא נשאר ריק עד שמופיע.` },
            { t: r`$\tfrac{-2x^2}{x^2}=-2$. כופלים: $-2(x^2-x)=-2x^2+2x$. מחסירים: נשאר $-2x+2$.`, refs: ['L1.long-div'] },
            { t: r`מעלה 1 קטנה ממעלת המחלק 2, ולכן עוצרים. בדיקה: $(2x-2)(x^2-x)+(-2x+2)=2x^3-4x^2+2$.`, refs: ['L1.long-div'] },
          ],
          math: [r`$$\begin{array}{r:l}2x^3-4x^2+2&x^2-x\\\hline-(2x^3-2x^2)&2x-2\\-2x^2+2&\\-(-2x^2+2x)&\\-2x+2&\end{array}$$`, r`$$H(x)=2x-2,\quad R(x)=-2x+2$$`],
        }],
      },
      {
        id: 'E3010',
        num: r`3.3`,
        prob: r`<p>חלקו את $P(x)$ ב־$Q(x)$ ומצאו את המנה $H(x)$ ואת השארית $R(x)$:</p>$$P(x)=x^4-1,\qquad Q(x)=x+1$$`,
        sols: [{
          id: 'E3010.a', kind: 'L1', label: r`חילוק ארוך`,
          answer: r`$H(x)=x^3-x^2+x-1$, $R(x)=0$`,
          steps: [
            { t: r`$\tfrac{x^4}{x}=x^3$. מחסירים $x^4+x^3$: נשאר $-x^3-1$.`, refs: ['L1.long-div'] },
            { t: r`$-x^2$: מחסירים $-x^3-x^2$, ונשאר $x^2-1$.`, refs: ['L1.long-div'] },
            { t: r`$+x$: מחסירים $x^2+x$, ונשאר $-x-1$.`, refs: ['L1.long-div'] },
            { t: r`$-1$: מחסירים $-x-1$, ונשאר $0$. בדיקה מהירה: $P(-1)=0$, כפי שמשפט השורש מבטיח.`, refs: ['L1.long-div', 'L1.root-thm'] },
          ],
          math: [r`$$\begin{array}{r:l}x^4-1&x+1\\\hline-(x^4+x^3)&x^3-x^2+x-1\\-x^3-1&\\-(-x^3-x^2)&\\x^2-1&\\-(x^2+x)&\\-x-1&\\-(-x-1)&\\0&\end{array}$$`, r`$$H(x)=x^3-x^2+x-1,\quad R(x)=0$$`],
        }],
      },
      {
        id: 'E3011',
        num: r`3.5`,
        prob: r`<p>חלקו את $P(x)$ ב־$Q(x)$ ומצאו את המנה $H(x)$ ואת השארית $R(x)$:</p>$$P(x)=5x^4-3x^3+2,\qquad Q(x)=3x^2$$`,
        sols: [{
          id: 'E3011.a', kind: 'L1', label: r`חילוק ארוך`,
          answer: r`$H(x)=\tfrac53x^2-x$, $R(x)=2$`,
          steps: [
            { t: r`$\tfrac{5x^4}{3x^2}=\tfrac53x^2$. כופלים: $5x^4$. מחסירים: נשאר $-3x^3+2$.`, refs: ['L1.long-div'] },
            { t: r`$\tfrac{-3x^3}{3x^2}=-x$. כופלים: $-3x^3$. מחסירים: נשאר $2$.`, refs: ['L1.long-div'] },
            { t: r`מעלה 0 קטנה ממעלת המחלק 2, ולכן עוצרים.`, refs: ['L1.long-div'] },
          ],
          math: [r`$$5x^4-3x^3+2=\left(\frac53x^2-x\right)\cdot3x^2+2$$`, r`$$H(x)=\frac53x^2-x,\quad R(x)=2$$`],
        }],
      },
    ],
  },
  {
    id: 'G303',
    lesson: 'L1',
    homework: 'L1',
    title: r`חשבו את המנות`,
    pdf: BOOK_PDF,
    page: 62,
    ex: [
      {
        id: 'E3012',
        num: r`4.1`,
        prob: r`<p>חשבו את המנה:</p>$$\frac{x^3-8}{x-2}$$`,
        sols: [{
          id: 'E3012.a', kind: 'L1', label: r`חילוק ארוך`,
          answer: r`$x^2+2x+4$`,
          steps: [
            { t: r`$x^2$: מחסירים $x^3-2x^2$, ונשאר $2x^2-8$.`, refs: ['L1.long-div'] },
            { t: r`$+2x$: מחסירים $2x^2-4x$, ונשאר $4x-8$.`, refs: ['L1.long-div'] },
            { t: r`$+4$: מחסירים $4x-8$, ונשאר $0$.`, refs: ['L1.long-div'] },
          ],
          math: [r`$$\begin{array}{r:l}x^3-8&x-2\\\hline-(x^3-2x^2)&x^2+2x+4\\2x^2-8&\\-(2x^2-4x)&\\4x-8&\\-(4x-8)&\\0&\end{array}$$`, r`$$\frac{x^3-8}{x-2}=x^2+2x+4$$`],
        }],
      },
      {
        id: 'E3013',
        num: r`4.3`,
        prob: r`<p>חשבו את המנה:</p>$$\frac{x^6-1}{x^2-1}$$`,
        sols: [{
          id: 'E3013.a', kind: 'L1', label: r`חילוק ארוך`,
          answer: r`$x^4+x^2+1$`,
          steps: [
            { t: r`$x^4$: מחסירים $x^6-x^4$, ונשאר $x^4-1$.`, refs: ['L1.long-div'] },
            { t: r`$+x^2$: מחסירים $x^4-x^2$, ונשאר $x^2-1$.`, refs: ['L1.long-div'] },
            { t: r`$+1$: מחסירים $x^2-1$, ונשאר $0$.`, refs: ['L1.long-div'] },
          ],
          math: [r`$$\begin{array}{r:l}x^6-1&x^2-1\\\hline-(x^6-x^4)&x^4+x^2+1\\x^4-1&\\-(x^4-x^2)&\\x^2-1&\\-(x^2-1)&\\0&\end{array}$$`, r`$$\frac{x^6-1}{x^2-1}=x^4+x^2+1$$`],
        }],
      },
    ],
  },
  {
    id: 'G304',
    lesson: 'L1',
    homework: 'L1',
    title: r`הוכחת חלוקה בלי לחלק`,
    pdf: BOOK_PDF,
    page: 62,
    ex: [
      {
        id: 'E3014',
        num: r`5.1`,
        prob: r`<p>הוכיחו (ללא ביצוע חלוקה) שהפולינום $P(x)$ מחלק את הפולינום $Q(x)$:</p>$$P(x)=x+1,\qquad Q(x)=2x^3-3x-1$$`,
        sols: [{
          id: 'E3014.a', kind: 'L1', label: r`משפט השורש`,
          answer: r`הוכח: $Q(-1)=0$`,
          steps: [
            { t: r`$P(x)=x+1=x-(-1)$, ולכן $\alpha=-1$.`, refs: ['L1.root-thm'] },
            { t: r`$Q(-1)=-2+3-1=0$, ולפי המשפט $x+1$ מחלק את $Q$.`, refs: ['L1.root-thm'] },
          ],
          math: [r`$$Q(-1)=2(-1)^3-3(-1)-1=0$$`, r`$$x-(-1)=x+1\ \text{ מחלק את }\ Q(x)$$`],
        }],
      },
    ],
  },
  {
    id: 'G305',
    lesson: 'L1',
    homework: 'L1',
    title: r`הוכחת חלוקה בלי לחלק (המשך)`,
    pdf: BOOK_PDF,
    page: 63,
    ex: [
      {
        id: 'E3015',
        num: r`5.3`,
        prob: r`<p>הוכיחו (ללא ביצוע חלוקה) שהפולינום $P(x)$ מחלק את הפולינום $Q(x)$:</p>$$P(x)=x+1,\qquad Q(x)=x^7+1$$`,
        sols: [{
          id: 'E3015.a', kind: 'L1', label: r`משפט השורש`,
          answer: r`הוכח: $Q(-1)=0$`,
          steps: [
            { t: r`$P(x)=x-(-1)$, ולכן $\alpha=-1$.`, refs: ['L1.root-thm'] },
            { t: r`$Q(-1)=(-1)^7+1=-1+1=0$, ולפי המשפט $x+1$ מחלק את $Q$.`, refs: ['L1.root-thm'], why: r`החזקה אי־זוגית, ולכן $(-1)^7=-1$. עם חזקה זוגית זה לא היה עובד: $x+1$ לא מחלק את $x^6+1$.` },
          ],
          math: [r`$$Q(-1)=(-1)^7+1=0$$`, r`$$x+1\ \text{ מחלק את }\ x^7+1$$`],
        }],
      },
    ],
  },
];

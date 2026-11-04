import type { ExerciseGroup } from '../../types';
import { BOOK_PDF } from './_shared';

const r = String.raw;

/** Book, "תרגיל - פונקציות" (printed 41–42, PDF 44–45), the numbers homework.md assigned at lesson 1. Ids: E1000–E1999, G100–G199. */
export const functions: ExerciseGroup[] = [
  {
    id: 'G100',
    lesson: 'L1',
    homework: 'L1',
    title: r`תחום ההגדרה המרבי`,
    pdf: BOOK_PDF,
    page: 44,
    ex: [
      {
        id: 'E1000',
        num: r`1.1`,
        prob: r`<p>קבעו את תחום ההגדרה המרבי של הפונקציה:</p>$$f(x)=\sqrt{\frac{x^2+5x+6}{x^2-1}}$$`,
        sols: [{
          id: 'E1000.a', kind: 'L1', label: r`תנאי השורש ושיטת הנחש`,
          graph: { x: [-4, 2], y: [-3, 3], curves: [{ f: x => (x + 2) * (x + 3) * (x - 1) * (x + 1) / 3, label: r`(x+2)(x+3)(x-1)(x+1)`, at: -3.3, side: 'above' }], points: [{ x: -3, y: 0, label: r`-3`, side: 'below' }, { x: -2, y: 0, label: r`-2`, side: 'below' }, { x: -1, y: 0, label: r`-1`, side: 'above', tone: 'out' }, { x: 1, y: 0, label: r`1`, side: 'above', tone: 'out' }], marks: [{ from: -Infinity, to: -3, closed: true }, { from: -2, to: -1 }, { from: 1, to: Infinity }] },
          answer: r`$x\le-3$ או $-2\le x<-1$ או $x>1$`,
          steps: [
            { t: r`מה שמתחת לשורש $\ge 0$ והמכנה $\ne 0$.`, refs: ['L1.domain'] },
            { t: r`שבר $\ge 0$ אותו דבר כמו מכפלה $\ge 0$, כשהמכנה לא מתאפס: $(x^2+5x+6)(x^2-1)\ge 0$ ו־$x\ne\pm1$.`, refs: [], why: r`לשבר ולמכפלה יש אותו סימן, ואין צורך לחלק למקרים.` },
            { t: r`מפרקים: $(x+2)(x+3)(x-1)(x+1)\ge 0$. שורשים $-3,-2,-1,1$, כולם מחזקה אי־זוגית, וב־$x=2$ הביטוי חיובי.`, refs: ['L1.snake'] },
            { t: r`קוראים מהנחש את החלקים שמעל הציר, ומוציאים את $\pm1$.`, refs: ['L1.snake'], why: r`$-3$ ו־$-2$ הם שורשי המונה ולכן נכללים. $\pm1$ הם שורשי המכנה ולכן לא.` },
          ],
          math: [r`$$\frac{x^2+5x+6}{x^2-1}\ge 0,\quad x^2-1\ne0$$`, r`$$(x+2)(x+3)(x-1)(x+1)\ge 0,\quad x\ne\pm1$$`, r`$$x\le-3\ \text{ או }\ -2\le x<-1\ \text{ או }\ x>1$$`],
        }],
      },
      {
        id: 'E1001',
        num: r`1.4`,
        prob: r`<p>קבעו את תחום ההגדרה המרבי של הפונקציה:</p>$$f(x)=\frac{x^2+x-2}{5x^2+14x-3}-\frac{8}{x^2+x+1}$$`,
        sols: [{
          id: 'E1001.a', kind: 'L1', label: r`תנאי המכנים`,
          graph: { x: [-5, 2], marks: [{ from: -Infinity, to: -3, label: r`x<-3` }, { from: -3, to: 0.2, label: r`-3<x<\tfrac15` }, { from: 0.2, to: Infinity, label: r`x>\tfrac15` }] },
          answer: r`$x\ne-3,\ \tfrac15$`,
          steps: [
            { t: r`אין שורשים, אז התנאים היחידים הם ששני המכנים $\ne0$.`, refs: ['L1.domain'] },
            { t: r`$x^2+x+1$: הדיסקרימיננטה $1-4=-3<0$, והמקדם העליון חיובי, ולכן הוא חיובי לכל $x$. אין כאן הגבלה.`, refs: [] },
            { t: r`$5x^2+14x-3=0$: $x_{1,2}=\tfrac{-14\pm\sqrt{196+60}}{10}=\tfrac{-14\pm16}{10}$, כלומר $x=\tfrac15$ או $x=-3$.`, refs: [] },
          ],
          math: [r`$$x^2+x+1\ne0\ \text{ תמיד}$$`, r`$$5x^2+14x-3\ne0$$`, r`$$x\ne-3,\ \tfrac15$$`],
        }],
      },
    ],
  },
  {
    id: 'G101',
    lesson: 'L1',
    homework: 'L1',
    title: r`אלו מההתאמות מהווה פונקציה?`,
    pdf: BOOK_PDF,
    page: 44,
    ex: [
      {
        id: 'E1002',
        num: r`2.2`,
        prob: r`<p>האם ההתאמה מהווה פונקציה? נמקו!</p>$$f(x)=2x+5:\ \mathbb R^+\to\mathbb R^+$$`,
        sols: [{
          id: 'E1002.a', kind: 'L1', label: r`בדיקת שלושת התנאים`,
          graph: { x: [-1, 5], y: [-1, 12], curves: [{ f: x => (x >= 0 ? 2 * x + 5 : NaN), label: r`2x+5`, at: 3, side: 'below' }], points: [{ x: 0, y: 5, label: r`(0,5)`, side: 'left' }] },
          answer: r`כן, זו פונקציה`,
          steps: [
            { t: r`לכל $x\ge 0$ הנוסחה נותנת ערך אחד ויחיד.`, refs: ['L1.func-check'] },
            { t: r`הערך בטווח: $x\ge0\Rightarrow 2x+5\ge5\ge 0$, ולכן $f(x)\in\mathbb R^+$.`, refs: ['L1.func-check', 'L1.order'] },
          ],
          math: [r`$$x\ge 0\ \Rightarrow\ y=2x+5\ge 5$$`, r`$$y\in\mathbb R^+\ \text{ ויחיד}$$`, r`$$\text{פונקציה}$$`],
        }],
      },
      {
        id: 'E1003',
        num: r`2.3`,
        prob: r`<p>האם ההתאמה מהווה פונקציה? נמקו!</p>$$f(x)=\frac{2x-1}{x+3}:\ \mathbb R\to\mathbb R$$`,
        sols: [{
          id: 'E1003.a', kind: 'L1', label: r`דוגמה נגדית`,
          graph: { x: [-9, 4], y: [-5, 9], curves: [{ f: x => (x === -3 ? NaN : (2 * x - 1) / (x + 3)), label: r`\frac{2x-1}{x+3}`, at: 2, side: 'below' }], points: [{ x: -3, y: 0, label: r`x=-3`, side: 'below', tone: 'out' }] },
          answer: r`לא, כי ל־$x=-3$ אין תמונה`,
          steps: [
            { t: r`התחום הנתון הוא כל $\mathbb R$, אבל ב־$x=-3$ המכנה מתאפס.`, refs: ['L1.func-check', 'L1.domain'] },
            { t: r`יש $x$ בתחום בלי תמונה, ולכן זו לא פונקציה.`, refs: ['L1.func-check'], why: r`בלי התחום הנתון, על $\mathbb R\setminus\{-3\}$, זו הייתה פונקציה.` },
          ],
          math: [r`$$x=-3\in\mathbb R,\quad f(-3)=\frac{-7}{0}$$`, r`$$\text{לא פונקציה}$$`],
        }],
      },
      {
        id: 'E1004',
        num: r`2.4`,
        prob: r`<p>האם ההתאמה מהווה פונקציה? נמקו!</p>$$f(x)=\frac{3x+1}{2x-2}:\ \{x\in\mathbb R\mid x\ne1\}\to\left\{y\in\mathbb R\ \middle\vert \ y\ne-\tfrac13\right\}$$`,
        sols: [{
          id: 'E1004.a', kind: 'L1', label: r`מחפשים $x$ שתמונתו מחוץ לטווח`,
          graph: { x: [-4, 5], y: [-4, 5], curves: [{ f: x => (x === 1 ? NaN : (3 * x + 1) / (2 * x - 2)), label: r`\frac{3x+1}{2x-2}`, at: 3, side: 'above' }], lines: [{ y: -1 / 3, label: r`y=-\tfrac13` }], points: [{ x: -1 / 11, y: -1 / 3, label: r`x=-\tfrac1{11}`, side: 'below', tone: 'out' }] },
          answer: r`לא, כי $f\left(-\tfrac1{11}\right)=-\tfrac13$, שאינו בטווח`,
          steps: [
            { t: r`הטווח מוציא את $-\tfrac13$. בודקים אם הפונקציה מגיעה לערך הזה: $\tfrac{3x+1}{2x-2}=-\tfrac13$.`, refs: ['L1.func-check'] },
            { t: r`כפל בצלב: $9x+3=-2x+2$, כלומר $11x=-1$ ו־$x=-\tfrac1{11}$.`, refs: [] },
            { t: r`$x=-\tfrac1{11}\ne1$ שייך לתחום, והתמונה שלו לא בטווח. לכן זו לא פונקציה.`, refs: ['L1.func-check'] },
          ],
          math: [r`$$\frac{3x+1}{2x-2}=-\frac13$$`, r`$$9x+3=-2x+2$$`, r`$$x=-\frac1{11}\ne 1$$`, r`$$f\left(-\frac1{11}\right)=-\frac13\notin\text{טווח}$$`],
        }],
      },
      {
        id: 'E1005',
        num: r`2.6`,
        prob: r`<p>האם ההתאמה מהווה פונקציה? נמקו!</p>$$f(x)=-\sqrt{2x-1}:\ \mathbb R\to\mathbb R^-$$`,
        sols: [{
          id: 'E1005.a', kind: 'L1', label: r`דוגמה נגדית`,
          graph: { x: [-1, 5], y: [-3.5, 1], curves: [{ f: x => (x >= 0.5 ? -Math.sqrt(2 * x - 1) : NaN), label: r`-\sqrt{2x-1}`, at: 3, side: 'below' }], points: [{ x: 0.5, y: 0, label: r`\tfrac12`, side: 'above' }], marks: [{ from: 0.5, to: Infinity, closed: true }] },
          answer: r`לא, כי ל־$x=0$ אין תמונה`,
          steps: [
            { t: r`הנוסחה מוגדרת רק כש־$2x-1\ge0$, כלומר $x\ge\tfrac12$, והתחום הנתון הוא כל $\mathbb R$.`, refs: ['L1.domain'] },
            { t: r`למשל $x=0$: $f(0)=-\sqrt{-1}$ לא מוגדר. יש $x$ בתחום בלי תמונה.`, refs: ['L1.func-check'] },
          ],
          math: [r`$$x=0\in\mathbb R,\quad f(0)=-\sqrt{-1}$$`, r`$$\text{לא פונקציה}$$`],
        }],
      },
    ],
  },
  {
    id: 'G102',
    lesson: 'L1',
    homework: 'L1',
    title: r`תמונה, והאם הפונקציה על`,
    pdf: BOOK_PDF,
    page: 44,
    ex: [
      {
        id: 'E1006',
        num: r`3.1`,
        prob: r`<p>קבעו את התמונה ובדקו האם הפונקציה היא על, נמקו!</p>$$f(x)=3x+1:\ \mathbb R\to\mathbb R$$`,
        sols: [{
          id: 'E1006.a', kind: 'L1', label: r`מבודדים את $x$`,
          graph: { x: [-3, 3], y: [-5, 6], curves: [{ f: x => 3 * x + 1, label: r`3x+1`, at: 1, side: 'below' }] },
          answer: r`$\operatorname{Im}f=\mathbb R$, על`,
          steps: [
            { t: r`$y=3x+1\iff x=\tfrac{y-1}3$. לכל $y$ ממשי יש $x$ ממשי.`, refs: ['L1.im-isolate'] },
            { t: r`התמונה שווה לטווח $\mathbb R$.`, refs: ['L1.onto'] },
          ],
          math: [r`$$y=3x+1\iff x=\frac{y-1}3$$`, r`$$\operatorname{Im}f=\mathbb R\ \Rightarrow\ \text{על}$$`],
        }],
      },
      {
        id: 'E1007',
        num: r`3.2`,
        prob: r`<p>קבעו את התמונה ובדקו האם הפונקציה היא על, נמקו!</p>$$f(x)=2x+3:\ [-1,2]\to\mathbb R$$`,
        sols: [{
          id: 'E1007.a', kind: 'L1', label: r`חוסמים את $y$ מהתחום`,
          graph: { x: [-2, 3], y: [-0.5, 8], curves: [{ f: x => (x >= -1 && x <= 2 ? 2 * x + 3 : NaN), label: r`2x+3`, at: 0.5, side: 'below' }], points: [{ x: -1, y: 1, label: r`(-1,1)`, side: 'left' }, { x: 2, y: 7, label: r`(2,7)`, side: 'right' }], marks: [{ from: -1, to: 2, closed: true }] },
          answer: r`$\operatorname{Im}f=[1,7]$, לא על`,
          steps: [
            { t: r`$-1\le x\le 2\iff -2\le 2x\le 4\iff 1\le 2x+3\le 7$.`, refs: ['L1.order'], why: r`כפל בחיובי וחיבור שומרים על הכיוון, וכל שלב הפיך.` },
            { t: r`לכן $\operatorname{Im}f=[1,7]$, וזה שונה מהטווח $\mathbb R$.`, refs: ['L1.onto'] },
          ],
          math: [r`$$-1\le x\le 2\iff 1\le y\le 7$$`, r`$$\operatorname{Im}f=[1,7]\ne\mathbb R$$`, r`$$\text{לא על}$$`],
        }],
      },
      {
        id: 'E1008',
        num: r`3.3`,
        prob: r`<p>קבעו את התמונה ובדקו האם הפונקציה היא על, נמקו!</p>$$f(x)=\frac{3-2x}{1-5x}:\ \mathbb R\setminus\left\{\tfrac15\right\}\to\mathbb R$$`,
        sols: [{
          id: 'E1008.a', kind: 'L1', label: r`מבודדים את $x$`,
          graph: { x: [-3, 3.5], y: [-4, 5], curves: [{ f: x => (x === 0.2 ? NaN : (3 - 2 * x) / (1 - 5 * x)), label: r`\frac{3-2x}{1-5x}`, at: -1.5, side: 'above' }], lines: [{ y: 0.4, label: r`y=\tfrac25` }] },
          answer: r`$\operatorname{Im}f=\mathbb R\setminus\left\{\tfrac25\right\}$, לא על`,
          steps: [
            { t: r`$y(1-5x)=3-2x$, ומכאן $y-3=5xy-2x=x(5y-2)$.`, refs: ['L1.im-isolate'] },
            { t: r`$x=\tfrac{y-3}{5y-2}$, ותנאי המכנה נותן $y\ne\tfrac25$.`, refs: ['L1.im-isolate'] },
            { t: r`$x$ שהתקבל שייך לתחום: $\tfrac{y-3}{5y-2}=\tfrac15$ היה נותן $-15=-2$, ולכן הוא אף פעם לא $\tfrac15$.`, refs: ['L1.im-isolate'] },
            { t: r`$\tfrac25\in\mathbb R$ לא מתקבל, ולכן הפונקציה לא על.`, refs: ['L1.onto'] },
          ],
          math: [r`$$y=\frac{3-2x}{1-5x},\quad x\ne\frac15$$`, r`$$x=\frac{y-3}{5y-2},\quad y\ne\frac25$$`, r`$$\operatorname{Im}f=\mathbb R\setminus\left\{\frac25\right\}\ne\mathbb R$$`],
        }],
      },
      {
        id: 'E1009',
        num: r`3.4`,
        prob: r`<p>קבעו את התמונה ובדקו האם הפונקציה היא על, נמקו!</p>$$f(x)=1-2\sqrt{x+1}:\ [-1,\infty)\to(-\infty,2]$$`,
        sols: [{
          id: 'E1009.a', kind: 'L1', label: r`חוסמים ואז מבודדים`,
          graph: { x: [-2, 6], y: [-5, 2.5], curves: [{ f: x => (x >= -1 ? 1 - 2 * Math.sqrt(x + 1) : NaN), label: r`1-2\sqrt{x+1}`, at: 3, side: 'below' }], lines: [{ y: 1, label: r`y=1` }, { y: 2, label: r`y=2` }], points: [{ x: -1, y: 1, label: r`(-1,1)`, side: 'left' }] },
          answer: r`$\operatorname{Im}f=(-\infty,1]$, לא על`,
          steps: [
            { t: r`מההגדרה: $-2\sqrt{x+1}\le0$, ולכן $y\le1$.`, refs: ['L1.im-isolate'], why: r`השורש הוא אי־שלילי.` },
            { t: r`$2\sqrt{x+1}=1-y$. נעלה בריבוע: $4(x+1)=(1-y)^2$, כלומר $x=\tfrac{(1-y)^2}4-1$, בלי תנאי על $y$.`, refs: ['L1.im-isolate'] },
            { t: r`לכל $y$, $x\ge-1$ ולכן שייך לתחום. סה"כ $\operatorname{Im}f=(-\infty,1]$.`, refs: ['L1.im-isolate'] },
            { t: r`הטווח הנתון הוא $(-\infty,2]$, ו־$y=2$ למשל לא מתקבל.`, refs: ['L1.onto'] },
          ],
          math: [r`$$y=1-2\sqrt{x+1}\le1$$`, r`$$x=\frac{(1-y)^2}4-1\ge-1$$`, r`$$\operatorname{Im}f=(-\infty,1]\ne(-\infty,2]$$`],
        }],
      },
      {
        id: 'E1010',
        num: r`3.6`,
        prob: r`<p>קבעו את התמונה ובדקו האם הפונקציה היא על, נמקו!</p>$$f(x)=1+\sqrt{2x^2+2}:\ \mathbb R\to\mathbb R$$`,
        sols: [{
          id: 'E1010.a', kind: 'L1', label: r`חוסמים ואז מבודדים`,
          graph: { x: [-4, 4], y: [-0.5, 7], curves: [{ f: x => 1 + Math.sqrt(2 * x * x + 2), label: r`1+\sqrt{2x^2+2}`, at: 2.7, side: 'below' }], points: [{ x: 0, y: 1 + Math.SQRT2, label: r`1+\sqrt2`, side: 'below' }] },
          answer: r`$\operatorname{Im}f=\left[1+\sqrt2,\infty\right)$, לא על`,
          steps: [
            { t: r`$2x^2+2\ge2>0$, נוציא שורש חיובי ונוסיף 1: $y\ge1+\sqrt2$.`, refs: ['L1.order'] },
            { t: r`$y-1=\sqrt{2x^2+2}$, בריבוע: $x^2=\tfrac{(y-1)^2-2}2$, כלומר $x=\pm\sqrt{\tfrac{y^2-2y-1}2}$.`, refs: ['L1.im-isolate'] },
            { t: r`צריך $y^2-2y-1\ge0$, כלומר $y\le1-\sqrt2$ או $y\ge1+\sqrt2$. יחד עם $y\ge1+\sqrt2$ נשאר $y\ge1+\sqrt2$.`, refs: ['L1.im-isolate'], why: r`הענף $y\le1-\sqrt2$ נפסל בחסימה מהשלב הראשון. בלי החסימה הייתה יוצאת תמונה שגויה: העלאה בריבוע מוסיפה פתרונות.` },
            { t: r`הטווח הוא $\mathbb R$, ולכן הפונקציה לא על.`, refs: ['L1.onto'] },
          ],
          math: [r`$$y=1+\sqrt{2x^2+2}\ge1+\sqrt2$$`, r`$$x=\pm\sqrt{\frac{y^2-2y-1}2}$$`, r`$$y^2-2y-1\ge0\ \text{ וגם }\ y\ge1+\sqrt2$$`, r`$$\operatorname{Im}f=[1+\sqrt2,\infty)\ne\mathbb R$$`],
        }],
      },
      {
        id: 'E1011',
        num: r`3.7`,
        prob: r`<p>קבעו את התמונה ובדקו האם הפונקציה היא על, נמקו!</p>$$f(x)=1+\sqrt{2x^2+2}:\ [1,\infty)\to\mathbb R$$`,
        sols: [{
          id: 'E1011.a', kind: 'L1', label: r`חוסמים מהתחום`,
          graph: { x: [-1, 5], y: [-0.5, 8.5], curves: [{ f: x => (x >= 1 ? 1 + Math.sqrt(2 * x * x + 2) : NaN), label: r`1+\sqrt{2x^2+2}`, at: 3.5, side: 'below' }], points: [{ x: 1, y: 3, label: r`(1,3)`, side: 'left' }], marks: [{ from: 1, to: Infinity, closed: true }] },
          answer: r`$\operatorname{Im}f=[3,\infty)$, לא על`,
          steps: [
            { t: r`$x\ge1$ חיובי: בריבוע $x^2\ge1$, ואז $2x^2+2\ge4$. שורש חיובי: $\sqrt{2x^2+2}\ge2$, ולכן $y\ge3$.`, refs: ['L1.order'], why: r`זו אותה נוסחה כמו בתרגיל 3.6, והתחום השונה הוא שמשנה את התמונה.` },
            { t: r`לכל $y\ge3$ הפתרון $x=\sqrt{\tfrac{(y-1)^2-2}2}$ מקיים $x\ge1$, כי $(y-1)^2-2\ge2$. לכן כל $y\ge3$ מתקבל.`, refs: ['L1.im-isolate'] },
            { t: r`$[3,\infty)\ne\mathbb R$, ולכן לא על.`, refs: ['L1.onto'] },
          ],
          math: [r`$$x\ge1\ \Rightarrow\ 2x^2+2\ge4$$`, r`$$y=1+\sqrt{2x^2+2}\ge3$$`, r`$$y\ge3:\ x=\sqrt{\frac{(y-1)^2-2}2}\ge1$$`, r`$$\operatorname{Im}f=[3,\infty)\ne\mathbb R$$`],
        }],
      },
      {
        id: 'E1012',
        num: r`3.8`,
        prob: r`<p>קבעו את התמונה ובדקו האם הפונקציה היא על, נמקו!</p>$$f(x)=x^2-x+1:\ \mathbb R\to\mathbb R^+$$`,
        sols: [{
          id: 'E1012.a', kind: 'L1', label: r`מנוסחת השורשים עם $y$`,
          graph: { x: [-2, 3], y: [-0.5, 7], curves: [{ f: x => x * x - x + 1, label: r`x^2-x+1`, at: 2.3, side: 'below' }], lines: [{ y: 0.75, label: r`y=\tfrac34` }], points: [{ x: 0.5, y: 0.75, label: r`\left(\tfrac12,\tfrac34\right)`, side: 'below' }] },
          answer: r`$\operatorname{Im}f=\left[\tfrac34,\infty\right)$, לא על`,
          steps: [
            { t: r`$x^2-x+1-y=0$, ולכן $x=\tfrac{1\pm\sqrt{1-4(1-y)}}2=\tfrac{1\pm\sqrt{4y-3}}2$.`, refs: ['L1.im-isolate'] },
            { t: r`צריך $4y-3\ge0$, כלומר $y\ge\tfrac34$, ואז $x$ ממשי. אותו דבר מהקדקוד: $x=\tfrac12$, $y=\tfrac34$.`, refs: ['L1.im-isolate', 'L1.vertex'] },
            { t: r`$\mathbb R^+=[0,\infty)$ מכיל למשל את $0$, שלא מתקבל. לכן לא על.`, refs: ['L1.onto'] },
          ],
          math: [r`$$x=\frac{1\pm\sqrt{4y-3}}2$$`, r`$$4y-3\ge0\iff y\ge\frac34$$`, r`$$\operatorname{Im}f=\left[\frac34,\infty\right)\ne\mathbb R^+$$`],
        }],
      },
    ],
  },
  {
    id: 'G103',
    lesson: 'L1',
    homework: 'L1',
    title: r`תמונה, חד־חד־ערכיות ועל`,
    pdf: BOOK_PDF,
    page: 44,
    ex: [
      {
        id: 'E1013',
        num: r`4.2`,
        prob: r`<p>קבעו את התמונה, ובדקו האם הפונקציה חד־חד־ערכית והאם היא על. נמקו!</p>$$f(x)=\frac{2-x}{x-1}:\ \{x\in\mathbb R\mid x\ne1\}\to\mathbb R$$`,
        sols: [{
          id: 'E1013.a', kind: 'L1', label: r`מבודדים, ומניחים שוויון`,
          graph: { x: [-3, 5], y: [-5, 4], curves: [{ f: x => (x === 1 ? NaN : (2 - x) / (x - 1)), label: r`\frac{2-x}{x-1}`, at: 3, side: 'above' }], lines: [{ y: -1, label: r`y=-1` }] },
          answer: r`$\operatorname{Im}f=\mathbb R\setminus\{-1\}$, חד־חד־ערכית, לא על`,
          steps: [
            { t: r`$y(x-1)=2-x\iff x(y+1)=2+y\iff x=\tfrac{2+y}{y+1}$, עם $y\ne-1$.`, refs: ['L1.im-isolate'] },
            { t: r`$\operatorname{Im}f=\mathbb R\setminus\{-1\}\ne\mathbb R$, ולכן לא על.`, refs: ['L1.onto'] },
            { t: r`נניח $\tfrac{2-x_1}{x_1-1}=\tfrac{2-x_2}{x_2-1}$. כפל בצלב ופתיחת סוגריים: $2x_2-2-x_1x_2+x_1=2x_1-2-x_1x_2+x_2$.`, refs: ['L1.inj-prove'] },
            { t: r`מצמצמים ונשאר $x_2=x_1$, ולכן חח"ע.`, refs: ['L1.inj-prove'] },
          ],
          math: [r`$$x=\frac{2+y}{y+1},\quad y\ne-1$$`, r`$$\operatorname{Im}f=\mathbb R\setminus\{-1\}\ne\mathbb R$$`, r`$$(2-x_1)(x_2-1)=(2-x_2)(x_1-1)$$`, r`$$x_1=x_2\ \Rightarrow\ \text{חח"ע}$$`],
        }],
      },
      {
        id: 'E1014',
        num: r`4.4`,
        prob: r`<p>קבעו את התמונה, ובדקו האם הפונקציה חד־חד־ערכית והאם היא על. נמקו!</p>$$f(x)=x^2+2x-3:\ \{x\in\mathbb R\mid x\ge-2\}\to\mathbb R$$`,
        sols: [{
          id: 'E1014.a', kind: 'L1', label: r`הקדקוד בתוך התחום`,
          graph: { x: [-3, 3], y: [-5, 7], curves: [{ f: x => (x >= -2 ? x * x + 2 * x - 3 : NaN), label: r`x^2+2x-3`, at: 1.7, side: 'below' }], points: [{ x: -2, y: -3, label: r`(-2,-3)`, side: 'left' }, { x: 0, y: -3, label: r`(0,-3)`, side: 'right' }, { x: -1, y: -4, label: r`(-1,-4)`, side: 'below' }], lines: [{ y: -3 }] },
          answer: r`$\operatorname{Im}f=[-4,\infty)$, לא חד־חד־ערכית, לא על`,
          steps: [
            { t: r`$x^2+2x-3-y=0$: $x=-1\pm\sqrt{4+y}$, ולכן צריך $y\ge-4$.`, refs: ['L1.im-isolate'] },
            { t: r`הפתרון $x=-1+\sqrt{4+y}\ge-1>-2$ תמיד בתחום. לכן $\operatorname{Im}f=[-4,\infty)\ne\mathbb R$, ולא על.`, refs: ['L1.im-isolate', 'L1.onto'], why: r`הקדקוד $x=-1$ נמצא בתחום $x\ge-2$, ולכן ערך הקדקוד $-4$ מתקבל.` },
            { t: r`$f(0)=f(-2)=-3$, ושתי הנקודות בתחום. לכן לא חח"ע.`, refs: ['L1.inj-counter', 'L1.vertex'] },
          ],
          math: [r`$$x=-1\pm\sqrt{4+y},\quad y\ge-4$$`, r`$$-1+\sqrt{4+y}\ge-2$$`, r`$$\operatorname{Im}f=[-4,\infty)\ne\mathbb R$$`, r`$$f(0)=f(-2)=-3\ \Rightarrow\ \text{לא חח"ע}$$`],
        }],
      },
    ],
  },
  {
    id: 'G104',
    lesson: 'L1',
    homework: 'L1',
    title: r`תמונה, חד־חד־ערכיות ועל (המשך)`,
    pdf: BOOK_PDF,
    page: 45,
    ex: [
      {
        id: 'E1015',
        num: r`4.6`,
        prob: r`<p>קבעו את התמונה, ובדקו האם הפונקציה חד־חד־ערכית והאם היא על. נמקו!</p>$$f(x)=\sqrt{x^2-25}:\ \{x\in\mathbb R\mid x\ge5\text{ או }x\le-5\}\to\mathbb R^+$$`,
        sols: [{
          id: 'E1015.a', kind: 'L1', label: r`חוסמים, מבודדים, ודוגמה נגדית`,
          graph: { x: [-10, 10], y: [-1, 9], curves: [{ f: x => (Math.abs(x) >= 5 ? Math.sqrt(x * x - 25) : NaN), label: r`\sqrt{x^2-25}`, at: 8, side: 'below' }], points: [{ x: -5, y: 0, label: r`-5`, side: 'below' }, { x: 5, y: 0, label: r`5`, side: 'below' }] },
          answer: r`$\operatorname{Im}f=\mathbb R^+$, לא חד־חד־ערכית, על`,
          steps: [
            { t: r`שורש: $y\ge0$ לכל $x$ בתחום.`, refs: ['L1.im-isolate'] },
            { t: r`$y^2=x^2-25\iff x=\pm\sqrt{y^2+25}$, ו־$y^2+25>0$ תמיד, בלי תנאי על $y$.`, refs: ['L1.im-isolate'] },
            { t: r`$y^2+25\ge25$, ולכן $x=\sqrt{y^2+25}\ge5$, בתחום. לכן $\operatorname{Im}f=\mathbb R^+$, שהוא הטווח הנתון: על.`, refs: ['L1.im-isolate', 'L1.onto'] },
            { t: r`$f(5)=f(-5)=0$, ולכן לא חח"ע.`, refs: ['L1.inj-counter'] },
          ],
          math: [r`$$y\ge0,\quad x=\pm\sqrt{y^2+25}$$`, r`$$\sqrt{y^2+25}\ge5\ \Rightarrow\ x\text{ בתחום}$$`, r`$$\operatorname{Im}f=\mathbb R^+\ \Rightarrow\ \text{על}$$`, r`$$f(5)=f(-5)=0\ \Rightarrow\ \text{לא חח"ע}$$`],
        }],
      },
    ],
  },
  {
    id: 'G105',
    lesson: 'L1',
    homework: 'L1',
    title: r`בדקו זוגיות`,
    pdf: BOOK_PDF,
    page: 45,
    ex: [
      {
        id: 'E1016',
        num: r`5.2`,
        prob: r`<p>בדקו זוגיות:</p>$$f(x)=x^3-2x$$`,
        sols: [{
          id: 'E1016.a', kind: 'L1', label: r`מציבים $-x$`,
          graph: { x: [-3, 3], y: [-4, 4], curves: [{ f: x => x ** 3 - 2 * x, label: r`x^3-2x`, at: 2, side: 'below' }] },
          answer: r`אי־זוגית`,
          steps: [
            { t: r`התחום $\mathbb R$ סימטרי.`, refs: ['L1.parity'] },
            { t: r`$f(-x)=(-x)^3-2(-x)=-x^3+2x=-(x^3-2x)=-f(x)$.`, refs: ['L1.parity'] },
          ],
          math: [r`$$f(-x)=-x^3+2x=-f(x)$$`, r`$$\text{אי־זוגית}$$`],
        }],
      },
      {
        id: 'E1017',
        num: r`5.3`,
        prob: r`<p>בדקו זוגיות:</p>$$f(x)=x^5+x^2$$`,
        sols: [{
          id: 'E1017.a', kind: 'L1', label: r`נקודה אחת מפריכה`,
          graph: { x: [-2, 2], y: [-3, 4], curves: [{ f: x => x ** 5 + x * x, label: r`x^5+x^2`, at: 1.05, side: 'below' }], points: [{ x: 1, y: 2, label: r`(1,2)`, side: 'left' }, { x: -1, y: 0, label: r`(-1,0)`, side: 'above' }] },
          answer: r`לא ניתנת לאפיון`,
          steps: [
            { t: r`$f(1)=2$ ו־$f(-1)=-1+1=0$.`, refs: ['L1.parity'] },
            { t: r`$f(-1)\ne f(1)$ ולכן לא זוגית, ו־$f(-1)\ne-f(1)$ ולכן לא אי־זוגית.`, refs: ['L1.parity'] },
          ],
          math: [r`$$f(1)=2,\quad f(-1)=0$$`, r`$$f(-1)\ne\pm f(1)$$`, r`$$\text{לא ניתנת לאפיון}$$`],
        }],
      },
      {
        id: 'E1018',
        num: r`5.4`,
        prob: r`<p>בדקו זוגיות:</p>$$f(x)=\sqrt[4]{x}+1$$`,
        sols: [{
          id: 'E1018.a', kind: 'L1', label: r`התחום לא סימטרי`,
          graph: { x: [-2, 5], y: [-0.5, 3], curves: [{ f: x => (x >= 0 ? x ** 0.25 + 1 : NaN), label: r`\sqrt[4]{x}+1`, at: 3, side: 'above' }], marks: [{ from: 0, to: Infinity, closed: true }] },
          answer: r`לא ניתנת לאפיון`,
          steps: [
            { t: r`שורש רביעי דורש $x\ge0$. למשל $x=1$ בתחום ו־$-1$ לא.`, refs: ['L1.domain', 'L1.parity'] },
            { t: r`התחום לא סימטרי, ולכן הפונקציה לא זוגית ולא אי־זוגית.`, refs: ['L1.parity'] },
          ],
          math: [r`$$\text{תחום: }x\ge0$$`, r`$$1\in\text{תחום},\ -1\notin\text{תחום}$$`, r`$$\text{לא ניתנת לאפיון}$$`],
        }],
      },
      {
        id: 'E1019',
        num: r`5.6`,
        prob: r`<p>בדקו זוגיות:</p>$$f(x)=\sqrt[3]{x^2}+2x^4$$`,
        sols: [{
          id: 'E1019.a', kind: 'L1', label: r`מציבים $-x$`,
          graph: { x: [-2, 2], y: [-0.5, 6], curves: [{ f: x => Math.cbrt(x * x) + 2 * x ** 4, label: r`\sqrt[3]{x^2}+2x^4`, at: 1.1, side: 'below' }] },
          answer: r`זוגית`,
          steps: [
            { t: r`שורש שלישי מוגדר לכל $x$, ולכן התחום $\mathbb R$ סימטרי.`, refs: ['L1.domain', 'L1.parity'] },
            { t: r`$f(-x)=\sqrt[3]{(-x)^2}+2(-x)^4=\sqrt[3]{x^2}+2x^4=f(x)$.`, refs: ['L1.parity'] },
          ],
          math: [r`$$f(-x)=\sqrt[3]{x^2}+2x^4=f(x)$$`, r`$$\text{זוגית}$$`],
        }],
      },
    ],
  },
];

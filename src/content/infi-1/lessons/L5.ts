import type { Lesson } from '../../types';
import { BOOK_PDF } from '../exercises/_shared';

const r = String.raw;

/*
 * Reconstructed, like lessons 1–4: lesson 5 has no PDF of its own, so the material is the book's notes (`infi book 1.pdf`, PDF
 * pages below): chapter 4, continuity (142–155), and chapter 5, the exponential and logarithmic functions (160–167). homework.md
 * assigns the sheets "רציפות" (printed 153–156, `exercises/continuity.ts`) and "גבול של פונקציות מעריכיות ולוגריתמיות" (printed
 * 165–166, `exercises/exp-log.ts`). The notes set no practice of their own (only worked examples), so there are no in-lesson
 * exercises. One example is swapped so as not to give an answer away: the book works $(\tan x)^{\cot x}$ on PDF 167, which is
 * homework 4.4; s13 shows the method on 4.2, which nobody assigned.
 */

const hole = (f: (x: number) => number, ...at: number[]) => (x: number) => (at.includes(x) ? NaN : f(x)); // broken where a point of the graph shows the value
const sinc = (x: number) => (x === 0 ? NaN : Math.sin(x) / x);
const sign = (x: number) => (x === 0 ? NaN : Math.sign(x));
const recip = (x: number) => (x === 0 ? NaN : 1 / x);
const floor = (x: number) => (Number.isInteger(x) ? NaN : Math.floor(x));
const expAsym = (x: number) => (Math.abs(x) === 1 ? NaN : Math.exp((x * x + 1) / (x * x - 1)));

const THETA = 0.8; // the angle in the unit-circle drawing

export const L5: Lesson = {
  id: 'L5',
  n: 5,
  date: '2026-12-01',
  title: r`רציפות, והפונקציות המעריכיות והלוגריתמיות`,
  teacher: r`ד"ר אושרית שטוסל`,
  subtitle: r`שוחזר מהחוברת ומשיעורי הבית, בסגנון הפתרונות מהשנים הקודמות`,
  pdf: BOOK_PDF,
  sections: [
    {
      id: 'L5.s1',
      page: 142,
      title: r`רציפות בנקודה: שלושה תנאים`,
      takeaway: r`
        <div class="stmt"><div class="k">הגדרה 1</div><p>תהי $f$ מוגדרת בסביבה של $x=a$. $f$ <b>רציפה ב־$a$</b> אם ורק אם הגבול $\lim_{x\to a}f(x)$ קיים ומתקיים $\lim_{x\to a}f(x)=f(a)$.</p></div>
        <div class="stmt"><div class="k">כלומר, שלושה תנאים</div><p>א. $f$ מוגדרת ב־$x=a$; &nbsp; ב. הגבול $\lim_{x\to a}f(x)$ קיים; &nbsp; ג. $\lim_{x\to a}f(x)=f(a)$.</p><p>כזכור, גבול "קיים" הוא גבול סופי; גבול אינסופי קיים רק במובן הרחב.</p></div>
        <div class="stmt"><div class="k">כשהפונקציה מוגדרת אחרת בנקודה עצמה</div><p>(למשל אחרת לרציונליים) בודקים את שלושת התנאים ישירות, לפעמים בעזרת אפיסה כפול חסומה או טענה 15 משיעור 4.</p></div>
      `,
      body: r`
        <h4>האינטואיציה</h4>
        <p>פונקציה רציפה היא פונקציה שאת הגרף שלה אפשר לצייר במשיכת קולמוס אחת: אין בו קפיצות או חורים. זה תיאור, לא הגדרה.</p>
        <h4>דוגמה</h4>
        <p>$f(x)=2x^2+x-1$ רציפה בכל $a$ ממשי, כי לפולינום ראינו ש־$\lim_{x\to a}(2x^2+x-1)=2a^2+a-1$.</p><graph/>
      `,
      graphs: [
        { x: [-3, 3], y: [-2, 5], curves: [{ f: x => 2 * x * x + x - 1, label: r`2x^2+x-1`, at: 1, side: 'below' }] },
      ],
      practice: ['E9036'],
    },
    {
      id: 'L5.s2',
      page: 142,
      title: r`מיון נקודות אי־רציפות`,
      takeaway: r`
        <div class="stmt"><div class="k">אי־רציפות סליקה</div><p>$x=a$ היא נקודת אי־רציפות סליקה של $f$ אם $\lim_{x\to a}f(x)$ <b>קיים</b>, ו־$f(a)$ או לא מוגדר או שונה מהגבול.</p></div>
        <div class="stmt"><div class="k">אי־רציפות ממין ראשון (קפיצתית)</div><p>$f$ מוגדרת בסביבה נקובה של $a$, $\lim_{x\to a}f(x)$ לא קיים, אבל שני הגבולות החד־צדדיים <b>קיימים (סופיים) ושונים</b>.</p></div>
        <div class="stmt"><div class="k">אי־רציפות ממין שני</div><p>לפחות אחד מהגבולות החד־צדדיים <b>לא קיים</b>. מקרה פרטי הוא <b>אי־רציפות אינסופית</b>: לפחות אחד מהם אינסופי. בכל המקרים $f$ צריכה להיות מוגדרת בסביבה נקובה של $a$.</p></div>
        <div class="stmt"><div class="k">איך ממיינים</div><p>מחשבים את שני הגבולות החד־צדדיים (מהגרף או מהנוסחה):</p><ul><li>שניהם סופיים ושווים: הגבול קיים, והשאלה אם הוא $f(a)$ (רציפה או סליקה).</li><li>סופיים ושונים: קפיצתית.</li><li>אחד מהם לא קיים או אינסופי: ממין שני.</li></ul></div>
      `,
      body: r`
        <h4>דוגמאות לסליקה</h4>
        <p>$\dfrac{x^3+1}{x+1}$ לא מוגדרת ב־$-1$, אבל הגבול שם $3$.</p><graph/>
        <p>$\dfrac{x^4-1}{x^2-1}$ עם $f(1)=3$: הגבול ב־$1$ הוא $2\ne3$. (גם ב־$-1$ יש חור: שם היא לא מוגדרת.)</p><graph/>
        <p>$x\sin\tfrac1x$ לא מוגדרת ב־$0$, אבל הגבול שם $0$ (אפיסה כפול חסומה).</p><graph/>
        <h4>למה "סליקה"</h4>
        <p>כי $F(x)=f(x)$ ל־$x\ne a$ ו־$F(a)=\lim_{x\to a}f(x)$ שונה מ־$f$ בנקודה אחת בלבד, והיא רציפה ב־$a$.</p>
        <h4>דוגמאות לקפיצתית</h4>
        <p>$\tfrac x{|x|}$ ב־$0$ (מימין $1$, משמאל $-1$).</p><graph/>
        <p>$[x]$ בכל שלם $z_0$: מימין $z_0$, משמאל $z_0-1$.</p><graph/>
        <p>$x-[x]$ בכל שלם: מימין $0$, משמאל $1$.</p><graph/>
        <h4>דוגמאות לממין שני</h4>
        <p>$\tfrac1x$ ב־$0$ (מימין $\infty$, משמאל $-\infty$).</p><graph/>
        <p>$\tfrac1{x^2}$ ל־$x>0$ ו־$2x+3$ ל־$x\le0$: מימין $\infty$, ומספיק צד אחד.</p><graph/>
        <p>$\sin\tfrac1x$ ב־$0$: לשני הצדדים אין גבול.</p><graph/>
      `,
      graphs: [
        { x: [-3, 3], y: [-1, 5], curves: [{ f: hole(x => x * x - x + 1, -1), label: r`\frac{x^3+1}{x+1}`, at: 2, side: 'below' }], points: [{ x: -1, y: 3, label: r`(-1,3)`, side: 'left', open: true }] },
        { x: [-3, 3], y: [-1, 5], curves: [{ f: hole(x => x * x + 1, 1, -1), label: r`\frac{x^4-1}{x^2-1}`, at: 1.4, side: 'below' }], points: [{ x: 1, y: 2, label: r`(1,2)`, side: 'right', open: true }, { x: 1, y: 3, label: r`(1,3)`, side: 'above' }, { x: -1, y: 2, open: true }] },
        { x: [-0.5, 0.5], y: [-0.3, 0.5], stretch: true, curves: [{ f: x => (x === 0 ? NaN : x * Math.sin(1 / x)), label: r`x\sin\tfrac1x`, at: 0.3, side: 'below' }], points: [{ x: 0, y: 0, label: r`(0,0)`, side: 'below', open: true }] },
        { x: [-3, 3], y: [-2, 2], curves: [{ f: sign, label: r`\frac x{|x|}`, at: 1.5, side: 'above' }], points: [{ x: 0, y: 1, label: r`1`, side: 'left', open: true }, { x: 0, y: -1, label: r`-1`, side: 'right', open: true }] },
        { x: [-2.5, 3.5], y: [-3.5, 3.5], curves: [{ f: floor, label: r`[x]`, at: 2.3, side: 'above' }], points: [-2, -1, 0, 1, 2, 3].flatMap(z => [{ x: z, y: z, tone: 'a' as const }, { x: z, y: z - 1, tone: 'a' as const, open: true }]) },
        { x: [-2.5, 3.5], y: [-0.5, 1.5], curves: [{ f: x => x - floor(x), label: r`x-[x]`, at: 2.5, side: 'below' }], points: [-2, -1, 0, 1, 2, 3].flatMap(z => [{ x: z, y: 0, tone: 'a' as const }, { x: z, y: 1, tone: 'a' as const, open: true }]) },
        { x: [-4, 4], y: [-4, 4], curves: [{ f: recip, label: r`\frac1x`, at: 1, side: 'above' }] },
        { x: [-4, 4], y: [-3, 5], curves: [{ f: x => (x === 0 ? NaN : x > 0 ? 1 / (x * x) : 2 * x + 3), label: r`f`, at: 0.7, side: 'above' }], points: [{ x: 0, y: 3, label: r`(0,3)`, side: 'left' }] },
        { x: [-1, 1], y: [-1.5, 1.5], stretch: true, curves: [{ f: x => (x === 0 ? NaN : Math.sin(1 / x)), label: r`\sin\tfrac1x`, at: 0.7, side: 'above' }] },
      ],
      practice: ['E9000', 'E9001', 'E9002', 'E9003', 'E9004'],
    },
    {
      id: 'L5.s3',
      page: 144,
      title: r`רציפות בקטע, ורציפות חד־צדדית`,
      takeaway: r`
        <div class="stmt"><div class="k">הגדרה 1: רציפה בקטע פתוח</div><p>$f$ רציפה בקטע פתוח $(a,b)$ אם היא רציפה בכל נקודה בו. כך גם ב־$(a,\infty)$, ב־$(-\infty,b)$ וב־$\mathbb R$.</p></div>
        <div class="stmt"><div class="k">הגדרה 2: רציפות חד־צדדית</div><p>$f$ <b>רציפה מימין</b> ב־$a$ אם היא מוגדרת בקטע $[a,b)$ ו־$\lim_{x\to a^+}f(x)=f(a)$; <b>רציפה משמאל</b> ב־$a$ אם היא מוגדרת ב־$(b,a]$ ו־$\lim_{x\to a^-}f(x)=f(a)$.</p><p>כשהפונקציה רציפה רק מצד אחד של נקודה, היא <b>לא</b> רציפה בנקודה, אבל אומרים מאיזה צד כן.</p></div>
        <div class="stmt"><div class="k">הגדרה 3: רציפה בקטע סגור</div><p>$f$ <b>רציפה בקטע הסגור</b> $[a,b]$ אם היא רציפה בכל נקודה של $(a,b)$, רציפה מימין ב־$a$ ורציפה משמאל ב־$b$. בדומה מגדירים $[a,b)$, $(a,b]$, $[a,\infty)$, $(-\infty,b]$.</p></div>
      `,
      body: r`
        <h4>דוגמאות להגדרות</h4>
        <ul><li>קטע פתוח: כל פולינום רציף ב־$\mathbb R$, $\sqrt x$ רציפה ב־$(0,\infty)$.</li><li>חד־צדדית: $\sqrt x$ רציפה מימין ב־$0$, ו־$\sqrt{1-x}$ רציפה משמאל ב־$1$.</li><li>עם הקצה: $\sqrt x$ רציפה ב־$[0,\infty)$.</li></ul><graph/>
        <h4>דוגמה: $|x|$ רציפה ב־$\mathbb R$</h4>
        <p>ב־$0$: $\lim_{x\to0^+}x=0$ ו־$\lim_{x\to0^-}(-x)=0$, ולכן $\lim_{x\to0}|x|=0=|0|$. ב־$a\ne0$ יש סביבה של $a$ שבה $|x|$ היא $x$ (אם $a>0$) או $-x$ (אם $a<0$), ושם הגבול שווה לערך.</p><graph/>
      `,
      graphs: [
        { x: [-4, 5], y: [-1, 3], curves: [{ f: x => (x < 0 ? NaN : Math.sqrt(x)), label: r`\sqrt x`, at: 3, side: 'below' }, { f: x => (x > 1 ? NaN : Math.sqrt(1 - x)), label: r`\sqrt{1-x}`, at: -2.5, side: 'above', tone: 'b' }], points: [{ x: 0, y: 0, tone: 'a' }, { x: 1, y: 0, tone: 'b' }] },
        { x: [-4, 4], y: [-1, 4], curves: [{ f: Math.abs, label: r`|x|`, at: 2, side: 'below' }] },
      ],
      practice: ['E9011'],
    },
    {
      id: 'L5.s4',
      page: 146,
      title: r`צירופים של פונקציות רציפות`,
      takeaway: r`
        <div class="stmt"><div class="k">משפט 1</div><p>ממשפטי הגבולות נובע:</p><p>א. כל פולינום רציף ב־$\mathbb R$.<br>ב. כל פונקציה רציונלית רציפה בכל תחום הגדרתה.<br>ג. $\sqrt[n]x$ רציפה ב־$[0,\infty)$ ל־$n$ זוגי, ובכל $\mathbb R$ ל־$n$ אי־זוגי.</p></div>
        <div class="stmt"><div class="k">משפט 2</div><p>אם $f$ ו־$g$ רציפות ב־$a$, אז גם $f+g$, $f-g$, $f\cdot g$ רציפות שם, וגם $\tfrac fg$ בתנאי ש־$g(a)\ne0$.</p></div>
        <div class="stmt"><div class="k">הערה: פונקציה רציונלית</div><p>נקודות האי־רציפות של פונקציה רציונלית הן או סליקות או אינסופיות.</p></div>
        <div class="stmt"><div class="k">איך בודקים פונקציה מפוצלת (ענפים)</div><p>בתוך כל קטע פתוח הענף רציף לפי המשפטים. נשארות נקודות התפר: בכל אחת מחשבים גבול מימין עם הענף הימני, גבול משמאל עם הענף השמאלי, ואת הערך מהענף שמכיל את הנקודה, ובודקים את שלושת התנאים.</p></div>
      `,
      body: r`
        <h4>דוגמה לפונקציה רציונלית</h4>
        <p>$h(x)=\dfrac{x^2-9}{x^3-x^2-6x}=\dfrac{(x-3)(x+3)}{x(x-3)(x+2)}$, מוגדרת לכל $x\ne0,3,-2$:</p>$$\lim_{x\to0^\pm}h(x)=\mp\infty\ \ \text{(אינסופית)},\qquad\lim_{x\to3}h(x)=\frac6{15}=\frac25\ \ \text{(סליקה)}$$$$\lim_{x\to-2^\pm}h(x)=\mp\infty\ \ \text{(אינסופית)}$$<graph/>
        <h4>דוגמה למשפט 2</h4>
        <p>$\dfrac{\sqrt x}{x^2+x+1}$ רציפה ב־$[0,\infty)$: המונה רציף שם, והמכנה פולינום שלא מתאפס.</p><graph/>
      `,
      graphs: [
        { x: [-6, 6], y: [-4, 4], curves: [{ f: hole(x => (x + 3) / (x * (x + 2)), 0, -2, 3), label: r`h`, at: 1, side: 'above' }], points: [{ x: 3, y: 0.4, label: r`\left(3,\tfrac25\right)`, side: 'above', open: true }], vlines: [{ x: -2, label: r`x=-2` }] },
        { x: [-1, 9], y: [-0.1, 0.6], stretch: true, curves: [{ f: x => (x < 0 ? NaN : Math.sqrt(x) / (x * x + x + 1)), label: r`\tfrac{\sqrt x}{x^2+x+1}`, at: 1.2, side: 'above' }], points: [{ x: 0, y: 0 }] },
      ],
      practice: ['E9005', 'E9006', 'E9007', 'E9012', 'E9013', 'E9015', 'E9016', 'E9019'],
    },
    {
      id: 'L5.s5',
      page: 146,
      title: r`הגדרות שקולות, וגבול של הרכבה`,
      takeaway: r`
        <div class="stmt"><div class="k">הגדרה 2 (שקולה)</div><p>$f$ רציפה ב־$a$ אם ורק אם לכל $\varepsilon>0$ קיים $\delta>0$ כך ש־$|x-a|<\delta\Rightarrow|f(x)-f(a)|<\varepsilon$.</p></div>
        <div class="stmt"><div class="k">הגדרה 3 (שקולה)</div><p>$f$ רציפה ב־$a$ אם ורק אם $\lim_{h\to0}f(a+h)=f(a)$ (מציבים $x=a+h$).</p></div>
        <div class="stmt"><div class="k">משפט 3 (גבול של הרכבה)</div><p>אם $\lim_{x\to a}g(x)=b$ ו־$f(y)$ רציפה ב־$y=b$, אז</p>$$\lim_{x\to a}f\big(g(x)\big)=f\Big(\lim_{x\to a}g(x)\Big)=f(b)$$<p><b>חד־צדדי:</b> המשפט נכון גם עם גבולות חד־צדדיים. ואם $f$ רציפה רק מימין ב־$b$, צריך גם ש־$g(x)\ge b$ ליד $a$.</p></div>
        <div class="stmt"><div class="k">משפט 4</div><p>אם $g$ רציפה ב־$a$ ו־$f$ רציפה ב־$g(a)$, אז $f\circ g$ רציפה ב־$a$: <b>הרכבה של רציפות רציפה</b>.</p></div>
        <div class="stmt"><div class="k">שורשים</div><p>אם $f$ רציפה ב־$a$ (ול־$n$ זוגי גם $f(a)>0$), אז $\sqrt[n]{f(x)}$ רציפה ב־$a$.</p></div>
      `,
      body: r`
        <h4>למה בהגדרה 2 גם $x=a$ מותר</h4>
        <p>בהגדרת הגבול נדרש $0<|x-a|$; כאן גם $x=a$ מותר, כי שם $|f(a)-f(a)|=0<\varepsilon$.</p>
        <h4>הוכחת משפט 3</h4>
        <p>יהי $\varepsilon>0$. מרציפות $f$ ב־$b$ קיים $\delta_1$ כך ש־$|y-b|<\delta_1\Rightarrow|f(y)-f(b)|<\varepsilon$. מהגבול של $g$, ל־$\delta_1$ הזה קיים $\delta$ כך ש־$0<|x-a|<\delta\Rightarrow|g(x)-b|<\delta_1$. מציבים $y=g(x)$ ומקבלים $|f(g(x))-f(b)|<\varepsilon$.</p>
        <h4>דוגמאות למשפט 3</h4>
        <p>$\lim_{x\to-1}\left(\dfrac{x^3+x+2}{x^2-1}\right)^3$: הפנימית $\dfrac{(x+1)(x^2-x+2)}{(x+1)(x-1)}\to-2$, ו־$y^3$ רציפה, ולכן הגבול $(-2)^3=-8$.</p><graph/>
        <p>חד־צדדי: $\lim_{x\to1^+}\left(\left(\sqrt{x-1}\right)^3+1\right)=0^3+1=1$.</p><graph/>
        <h4>דוגמאות למשפט 4 ולשורשים</h4>
        <p>$|2x^4-x^3+1|$ רציפה ב־$\mathbb R$.</p><graph/>
        <p>$\sqrt{2x^2+1}$ ו־$\sqrt[3]{x^4-1}$ רציפות לכל $x$, ו־$\sqrt[4]{x^2-1}$ לכל $|x|>1$.</p><graph/>
        <h4>דוגמה: $\sqrt{1-x^2}$ רציפה ב־$[-1,1]$</h4>
        <p>בקטע הפתוח זו הרכבה של $\sqrt y$ (רציפה ל־$y>0$) עם פולינום חיובי. ב־$x=1$: $1-x^2\to0$ משמאל ו־$1-x^2\ge0$ שם, $\sqrt y$ רציפה מימין ב־$0$, ולכן $\lim_{x\to1^-}\sqrt{1-x^2}=0=f(1)$. כך גם ב־$-1$.</p><graph/>
      `,
      graphs: [
        { x: [-3, 1], y: [-30, 4], stretch: true, curves: [{ f: hole(x => ((x * x - x + 2) / (x - 1)) ** 3, -1, 1), label: r`f`, at: 0.1, side: 'above' }], points: [{ x: -1, y: -8, label: r`(-1,-8)`, side: 'left', open: true }] },
        { x: [-1, 4], y: [-1, 5], stretch: true, curves: [{ f: x => (x < 1 ? NaN : Math.sqrt(x - 1) ** 3 + 1), label: r`\left(\sqrt{x-1}\right)^3+1`, at: 2.4, side: 'below' }], points: [{ x: 1, y: 1, label: r`(1,1)`, side: 'left' }] },
        { x: [-2, 2], y: [-1, 6], stretch: true, curves: [{ f: x => Math.abs(2 * x ** 4 - x ** 3 + 1), label: r`|2x^4-x^3+1|`, at: -0.9, side: 'above' }] },
        { x: [-4, 4], y: [-2, 5], curves: [{ f: x => Math.sqrt(2 * x * x + 1), label: r`\sqrt{2x^2+1}`, at: -1.8, side: 'above' }, { f: x => Math.cbrt(x ** 4 - 1), label: r`\sqrt[3]{x^4-1}`, at: 0.5, side: 'below', tone: 'b' }, { f: x => (x * x < 1 ? NaN : (x * x - 1) ** 0.25), label: r`\sqrt[4]{x^2-1}`, at: 2.6, side: 'below', tone: 'in' }] },
        { x: [-2, 2], y: [-0.5, 1.5], curves: [{ f: x => (x * x > 1 ? NaN : Math.sqrt(1 - x * x)), label: r`\sqrt{1-x^2}`, at: 0.6, side: 'above' }], points: [{ x: 1, y: 0 }, { x: -1, y: 0 }] },
      ],
      practice: ['E9010', 'E9014', 'E9017', 'E9018', 'E9020'],
    },
    {
      id: 'L5.s6',
      page: 150,
      title: r`רציפות הפונקציות הטריגונומטריות, ו־$\frac{\sin x}x\to1$`,
      takeaway: r`
        <p>$x$ נמדד ברדיאנים.</p>
        <div class="stmt"><div class="k">טענות 5 ו־6</div><p>$\sin$ ו־$\cos$ רציפות ב־$\mathbb R$ (טענה 5: ב־$0$), ו־$\tan$, $\cot$ רציפות בתחום הגדרתן.</p></div>
        <div class="stmt"><div class="k">משפט 7</div>$$\lim_{x\to0}\frac{\sin x}x=1$$</div>
        <div class="stmt"><div class="k">מסקנות</div><ul><li>$\displaystyle\lim_{x\to0}\frac{1-\cos x}x=0$, וגם $\tfrac x{\sin x}\to1$.</li><li>לכל $x$ ממשי $|\sin x|\le|x|$ (שוויון רק ב־$0$).</li><li>$\lim_{x\to\pm\infty}\tfrac{\sin x}x=0$, ולכן $y=0$ אסימפטוטה אופקית של $\tfrac{\sin x}x$.</li></ul></div>
        <div class="stmt"><div class="k">איך משתמשים</div><p>בגבול $\tfrac00$ עם $\sin$ או $\tan$ ב־$0$ "משלימים": כופלים ומחלקים כך שליד כל $\sin(\square)$ יופיע אותו $\square$ במכנה. $\tan=\tfrac{\sin}{\cos}$, ו־$\cos\to1$ לבד.</p></div>
      `,
      body: r`
        <h4>הגרפים</h4>
        <p>שניהם קו אחד בלי קפיצות, וזה מה שהטענות מוכיחות.</p><graph/>
        <h4>הוכחת טענה 5: רציפות ב־$0$</h4>
        <p>$\sin x$ ו־$\cos x$ רציפות ב־$0$. מהשרטוט במעגל היחידה, ל־$0<\theta<\tfrac\pi2$: שטח המשולש $OPA$ קטן משטח הגזרה, $\tfrac{\sin\theta}2<\tfrac\theta2$, ולכן $0<\sin\theta<\theta$. בסנדוויץ' $\lim_{\theta\to0^+}\sin\theta=0$, ובאותה דרך משמאל. ואז $\cos\theta=\sqrt{1-\sin^2\theta}\to1$ (ליד $0$ $\cos\theta>0$).</p><graph/>
        <h4>הוכחת טענה 6: רציפות בכל $\mathbb R$</h4>
        <p>לפי הגדרה 3:</p>$$\lim_{h\to0}\sin(x+h)=\lim_{h\to0}\big[\sin x\cos h+\cos x\sin h\big]=\sin x\cdot1+\cos x\cdot0=\sin x$$<p>$\cos x=\sin\left(\tfrac\pi2-x\right)$ הרכבה של רציפות; $\tan=\tfrac{\sin}{\cos}$ ו־$\cot=\tfrac{\cos}{\sin}$ מנות של רציפות.</p>
        <h4>הוכחת משפט 7</h4>
        <p>ל־$0<x<\tfrac\pi2$ שטחי המשולש $OPR$, הגזרה והמשולש $OSR$ נותנים $\sin x<x<\tan x$. מחלקים ב־$\sin x>0$: $1<\tfrac x{\sin x}<\tfrac1{\cos x}$, ובהיפוך: $\cos x<\tfrac{\sin x}x<1$. זה נכון גם ל־$-\tfrac\pi2<x<0$ ($\sin$ אי־זוגית, $\cos$ זוגית). $\cos x\to1$, ובסנדוויץ' הגבול $1$. בציור הראשון שלושת השטחים, ובשני הסנדוויץ': $\tfrac{\sin x}x$ בין $\cos x$ ל־$1$.</p><graph/><graph/>
        <h4>הוכחת המסקנות</h4>
        <p>$\displaystyle\lim_{x\to0}\frac{1-\cos x}x=\lim_{x\to0}\frac{\sin^2x}{x(1+\cos x)}=\lim_{x\to0}\frac{\sin x}x\cdot\frac{\sin x}{1+\cos x}=1\cdot0=0$.</p><graph/>
        <p>$\tfrac x{\sin x}\to1$ לפי חוקי הגבולות.</p>
        <p>ב־$\pm\infty$: $\tfrac1x\to0$ ו־$\sin x$ חסומה, ולכן המכפלה $\tfrac{\sin x}x$ שואפת ל־$0$.</p><graph/>
      `,
      graphs: [
        { x: [-7, 7], y: [-1.5, 1.5], stretch: true, curves: [{ f: Math.sin, label: r`\sin x`, at: 2, side: 'above' }, { f: Math.cos, label: r`\cos x`, at: -5.8, side: 'above', tone: 'b' }] },
        { x: [-0.3, 1.5], y: [-0.2, 1.2], curves: [{ f: x => (x < 0 || x > 1 ? NaN : Math.sqrt(1 - x * x)), label: '', at: 0.3 }, { f: x => (x < 0 || x > Math.cos(THETA) ? NaN : x * Math.tan(THETA)), label: '', at: 0.3, tone: 'b' }, { f: x => (x < Math.cos(THETA) || x > 1 ? NaN : (Math.sin(THETA) * (1 - x)) / (1 - Math.cos(THETA))), label: '', at: 0.9, tone: 'b' }], points: [{ x: 0, y: 0, label: r`O`, side: 'left' }, { x: 1, y: 0, label: r`A(1,0)`, side: 'right' }, { x: Math.cos(THETA), y: Math.sin(THETA), label: r`P(\cos\theta,\sin\theta)`, side: 'right' }] },
        { x: [-0.3, 1.5], y: [-0.2, 1.3], curves: [{ f: x => (x < 0 || x > 1 ? NaN : Math.sqrt(1 - x * x)), label: '', at: 0.3 }, { f: x => (x < 0 || x > 1 ? NaN : x * Math.tan(THETA)), label: '', at: 0.3, tone: 'b' }, { f: x => (x < Math.cos(THETA) || x > 1 ? NaN : (Math.sin(THETA) * (1 - x)) / (1 - Math.cos(THETA))), label: '', at: 0.9, tone: 'b' }], vlines: [{ x: 1 }], points: [{ x: 0, y: 0, label: r`O`, side: 'left' }, { x: 1, y: 0, label: r`R`, side: 'right' }, { x: Math.cos(THETA), y: Math.sin(THETA), label: r`P`, side: 'above' }, { x: 1, y: Math.tan(THETA), label: r`S(1,\tan x)`, side: 'right' }] },
        { x: [-1.8, 1.8], y: [-0.2, 1.3], curves: [{ f: sinc, label: r`\tfrac{\sin x}x`, at: 1.1, side: 'above' }, { f: Math.cos, label: r`\cos x`, at: -1, side: 'below', tone: 'b' }], lines: [{ y: 1, label: r`y=1` }], points: [{ x: 0, y: 1, open: true }] },
        { x: [-9, 9], y: [-1, 1], stretch: true, curves: [{ f: x => (x === 0 ? NaN : (1 - Math.cos(x)) / x), label: r`\tfrac{1-\cos x}x`, at: 2.6, side: 'above' }], points: [{ x: 0, y: 0, open: true }] },
        { x: [-25, 25], y: [-0.4, 1.2], stretch: true, curves: [{ f: sinc, label: r`\tfrac{\sin x}x`, at: 1.2, side: 'above' }], points: [{ x: 0, y: 1, open: true }] },
      ],
      practice: ['E9009', 'E9021', 'E9024', 'E9025'],
    },
    {
      id: 'L5.s7',
      page: 153,
      title: r`חישוב גבולות בעזרת הצבות`,
      takeaway: r`
        <div class="stmt"><div class="k">הצבה (לפי משפט 3)</div><p>אם $\lim_{x\to a}g(x)=b$ ו־$f(y)$ רציפה ב־$b$, אז $\lim_{x\to a}f(g(x))=f(b)=\lim_{y\to b}f(y)$. כלומר מציבים $y=g(x)$, מחשבים לאן $y$ שואף, וממשיכים עם $y$.</p></div>
        <div class="stmt"><div class="k">הערה: נקודה סליקה</div><p>אפשר להציב גם כש־$b$ נקודת אי־רציפות <b>סליקה</b> של $f$, בתנאי ש־$g(x)\ne b$ בסביבה נקובה של $a$.</p></div>
        <div class="stmt"><div class="k">כשהנקודה היא לא $0$</div><p>מציבים $t=$ (המרחק מהנקודה), כדי שיופיע $\tfrac{\sin t}t$, ומשתמשים בזהויות ($\sin(\pi-t)=\sin t$, מחזוריות, $\cos\left(\tfrac\pi2-t\right)=\sin t$, $\tan$ של סכום).</p></div>
      `,
      body: r`
        <h4>דוגמה להצבה ברציפה</h4>
        <p>$\lim_{x\to1}\sqrt{2x^3-x+1}$: $y=2x^3-x+1\to2$, ולכן הגבול $\lim_{y\to2}\sqrt y=\sqrt2$.</p><graph/>
        <h4>דוגמה לנקודה סליקה</h4>
        <p>$\displaystyle\lim_{x\to0}\frac{\sin x^3}{x^3}\underset{y=x^3\to0}{=}\lim_{y\to0}\frac{\sin y}y=1$.</p><graph/>
        <h4>עוד דוגמאות</h4>
        $$1.\ \lim_{x\to0}\frac{\sin6x}{7x}=\lim_{x\to0}\frac{\sin6x}{6x}\cdot\frac67\underset{t=6x\to0}{=}\frac67\lim_{t\to0}\frac{\sin t}t=\frac67$$<graph/>$$2.\ \lim_{x\to\infty}\cos\frac1x\underset{t=\frac1x\to0}{=}\lim_{t\to0}\cos t=1\qquad3.\ \lim_{x\to\infty}x\sin\frac1x\underset{t=\frac1x\to0}{=}\lim_{t\to0}\frac{\sin t}t=1$$<graph/>$$4.\ \lim_{x\to\pi}\frac{\pi-x}{\sin x}\underset{t=\pi-x\to0}{=}\lim_{t\to0}\frac t{\sin(\pi-t)}=\lim_{t\to0}\frac t{\sin t}=1$$
        <p>בדוגמה 4 הנקודה היא $\pi$ ולא $0$, ולכן הצבנו את המרחק ממנה.</p><graph/>
      `,
      graphs: [
        { x: [-2, 4], y: [-1, 5], curves: [{ f: x => (2 * x ** 3 - x + 1 < 0 ? NaN : Math.sqrt(2 * x ** 3 - x + 1)), label: r`\sqrt{2x^3-x+1}`, at: 1.9, side: 'below' }], points: [{ x: 1, y: Math.SQRT2, label: r`(1,\sqrt2)`, side: 'right' }] },
        { x: [-2.5, 2.5], y: [-0.5, 1.5], curves: [{ f: x => sinc(x ** 3), label: r`\tfrac{\sin x^3}{x^3}`, at: 1.05, side: 'above' }], points: [{ x: 0, y: 1, label: r`1`, side: 'above', open: true }] },
        { x: [-3, 3], y: [-0.4, 1.2], stretch: true, curves: [{ f: x => (6 / 7) * sinc(6 * x), label: r`\tfrac{\sin6x}{7x}`, at: 0.2, side: 'above' }], points: [{ x: 0, y: 6 / 7, label: r`\tfrac67`, side: 'left', open: true }] },
        { x: [0, 8], y: [-1.2, 1.4], stretch: true, curves: [{ f: x => (x === 0 ? NaN : Math.cos(1 / x)), label: r`\cos\tfrac1x`, at: 1.1, side: 'below' }, { f: x => (x === 0 ? NaN : x * Math.sin(1 / x)), label: r`x\sin\tfrac1x`, at: 2.2, side: 'above', tone: 'b' }], lines: [{ y: 1, label: r`y=1` }] },
        { x: [-0.5, 7], y: [-1, 5], curves: [{ f: hole(x => (Math.PI - x) / Math.sin(x), Math.PI, 0), label: r`\tfrac{\pi-x}{\sin x}`, at: 1, side: 'above' }], points: [{ x: Math.PI, y: 1, label: r`(\pi,1)`, side: 'above', open: true }], vlines: [{ x: 2 * Math.PI, label: r`x=2\pi` }] },
      ],
      practice: ['E9008', 'E9022', 'E9023', 'E9026', 'E9027', 'E9028'],
    },
    {
      id: 'L5.s8',
      page: 154,
      title: r`רציפות הפונקציות הטריגונומטריות ההפוכות`,
      takeaway: r`
        <div class="stmt"><div class="k">משפט 8 (ללא הוכחה)</div><p>אם $f:I\to B$ הפיכה ורציפה בקטע $I$ ($B$ התמונה), אז גם $f^{-1}$ רציפה ב־$B$. לכן רציפות בתחום הגדרתן:</p>$$\arcsin:[-1,1]\to\left[-\tfrac\pi2,\tfrac\pi2\right],\quad\arccos:[-1,1]\to[0,\pi]$$$$\arctan:\mathbb R\to\left(-\tfrac\pi2,\tfrac\pi2\right),\quad\operatorname{arccot}:\mathbb R\to(0,\pi)$$</div>
        <div class="stmt"><div class="k">באינסוף</div><p>$\lim_{x\to\infty}\arctan x=\tfrac\pi2$ ו־$\lim_{x\to-\infty}\arctan x=-\tfrac\pi2$: $y=\pm\tfrac\pi2$ אסימפטוטות אופקיות של $\arctan$. בדומה $\lim_{x\to\infty}\operatorname{arccot}x=0$ ו־$\lim_{x\to-\infty}\operatorname{arccot}x=\pi$.</p></div>
        <div class="stmt"><div class="k">איך מחשבים</div><p>בודקים תחום (בתוך $\arcsin$, $\arccos$ רק ערכים ב־$[-1,1]$), מציבים $t=$ הביטוי הפנימי, ומשתמשים ברציפות או בגבולות באינסוף.</p></div>
      `,
      body: r`
        <h4>דוגמאות לפי רציפות</h4>
        <p>$\lim_{x\to0}\arcsin x=0$; $\lim_{x\to\frac{\sqrt2}2}\arccos x=\tfrac\pi4$.</p><graph/>
        <h4>דוגמה: קודם תחום</h4>
        <p>$\lim_{x\to0}\arccos(x+1)^2$: $-1\le(x+1)^2\le1\iff x^2+2x\le0\iff-2\le x\le0$. מימין ל־$0$ הפונקציה לא מוגדרת, ולכן הגבול <b>לא קיים</b>. לעומת זאת $\lim_{x\to-2^+}\arccos(x+1)^2\underset{t=(x+1)^2\to1}{=}\arccos1=0$.</p><graph/>
        <h4>למה $\arctan$ שואפת ל־$\pm\tfrac\pi2$</h4>
        <p>כי $\tan x\to\pm\infty$ כש־$x\to\pm\tfrac\pi2$.</p><graph/>
        <h4>דוגמאות להצבה</h4>
        $$\lim_{x\to0}\frac{\arcsin x}x\underset{t=\arcsin x\to0}{=}\lim_{t\to0}\frac t{\sin t}=1,\qquad\lim_{x\to0}\frac{\arctan x}x\underset{t=\arctan x\to0}{=}\lim_{t\to0}\frac t{\tan t}=1$$<graph/>
        <h4>דוגמאות לגבולות באינסוף</h4>
        <p>$\lim_{x\to0}\arctan\tfrac1x$: עם $t=\tfrac1x$, מימין $t\to\infty$ והגבול $\tfrac\pi2$, משמאל $t\to-\infty$ והגבול $-\tfrac\pi2$: לא קיים.</p><graph/>$$\lim_{x\to\infty}\arctan\left(\frac{-2x^4+5x^2+1}{3x^3+8x-7}\right)\underset{t\to-\infty}{=}\lim_{t\to-\infty}\arctan t=-\frac\pi2$$<graph/>
      `,
      graphs: [
        { x: [-2.5, 2.5], y: [-2, 3.5], curves: [{ f: x => (x * x > 1 ? NaN : Math.asin(x)), label: r`\arcsin x`, at: -0.6, side: 'below' }, { f: x => (x * x > 1 ? NaN : Math.acos(x)), label: r`\arccos x`, at: -0.7, side: 'above', tone: 'b' }], points: [{ x: Math.SQRT1_2, y: Math.PI / 4, label: r`\left(\tfrac{\sqrt2}2,\tfrac\pi4\right)`, side: 'right' }, { x: 0, y: 0, tone: 'a' }] },
        { x: [-3, 1], y: [-0.5, 2], curves: [{ f: x => ((x + 1) ** 2 > 1 ? NaN : Math.acos((x + 1) ** 2)), label: r`\arccos(x+1)^2`, at: -0.7, side: 'above' }], points: [{ x: -2, y: 0 }, { x: 0, y: 0 }] },
        { x: [-7, 7], y: [-2, 3.5], curves: [{ f: Math.atan, label: r`\arctan x`, at: -5, side: 'above' }, { f: x => Math.PI / 2 - Math.atan(x), label: r`\operatorname{arccot}x`, at: -0.6, side: 'above', tone: 'b' }], lines: [{ y: Math.PI / 2, label: r`y=\tfrac\pi2` }, { y: -Math.PI / 2, label: r`y=-\tfrac\pi2` }, { y: Math.PI }] },
        { x: [-3, 3], y: [-0.2, 2], curves: [{ f: x => (x === 0 || x * x > 1 ? NaN : Math.asin(x) / x), label: r`\tfrac{\arcsin x}x`, at: -0.95, side: 'above' }, { f: x => (x === 0 ? NaN : Math.atan(x) / x), label: r`\tfrac{\arctan x}x`, at: 1.2, side: 'above', tone: 'b' }], points: [{ x: 0, y: 1, label: r`1`, side: 'below', open: true }] },
        { x: [-5, 5], y: [-2, 2], curves: [{ f: x => (x === 0 ? NaN : Math.atan(1 / x)), label: r`\arctan\tfrac1x`, at: 1, side: 'above' }], points: [{ x: 0, y: Math.PI / 2, label: r`\tfrac\pi2`, side: 'left', open: true }, { x: 0, y: -Math.PI / 2, label: r`-\tfrac\pi2`, side: 'right', open: true }] },
        { x: [0, 15], y: [-2, 2], stretch: true, curves: [{ f: x => (Math.abs(x - 0.7295) < 0.02 ? NaN : Math.atan((-2 * x ** 4 + 5 * x * x + 1) / (3 * x ** 3 + 8 * x - 7))), label: r`f`, at: 3, side: 'above' }], lines: [{ y: -Math.PI / 2, label: r`y=-\tfrac\pi2`, side: 'below' }] },
      ],
      practice: ['E9029', 'E9030', 'E9031', 'E9032', 'E9033', 'E9034', 'E9035'],
    },
    {
      id: 'L5.s9',
      page: 160,
      title: r`הפונקציה המעריכית`,
      takeaway: r`
        <div class="stmt"><div class="k">הגדרה: פונקציה מעריכית</div><p>$f(x)=a^x$ לכל $x$ ממשי, עם $a>0$, $a\ne1$ קבוע. $a^n$ ($n$ פעמים), $a^0=1$, $a^{-n}=\tfrac1{a^n}$, $a^{\frac1n}=\sqrt[n]a$, $a^{\frac pq}=\left(\sqrt[q]a\right)^p$.</p></div>
        <div class="stmt"><div class="k">משפט 1</div><p>1. $a^x$ רציפה ב־$\mathbb R$, חד־חד־ערכית, והתמונה שלה $(0,\infty)$ (תמיד $a^x>0$); עולה ל־$a>1$ ויורדת ל־$0<a<1$.<br>2. לכל $x,y$: $a^{x+y}=a^xa^y$, $a^{x-y}=\tfrac{a^x}{a^y}$, $(a^x)^y=a^{xy}$, $(ab)^x=a^xb^x$.</p></div>
        <div class="stmt"><div class="k">גבול של מעריכית</div><p>מהרציפות ומשפט 3: אם $\lim_{x\to x_0}f(x)$ קיים, אז $\lim_{x\to x_0}a^{f(x)}=a^{\lim f(x)}$.</p><p>כלומר מוצאים את הגבול של המעריך (צמצום, פירוק, הצבה) ומציבים בבסיס. המעריכית מוגדרת לכל מעריך, אבל המעריך עצמו צריך להיות מוגדר.</p></div>
      `,
      body: r`
        <h4>הגרפים</h4>
        <p>כל הגרפים עוברים ב־$(0,1)$. הגרף של $\left(\tfrac1a\right)^x=a^{-x}$ הוא השיקוף של $a^x$ בציר $y$.</p><graph/>
        <h4>מעריך אי־רציונלי</h4>
        <p>ל־$\gamma$ אי־רציונלי, $a^\gamma=\lim a^{r_n}$ על סדרת רציונליים $r_n\to\gamma$ (למשל $3^{\sqrt2}\approx4.7288$). ההגדרה הזו מבטיחה את רציפות $a^x$.</p>
        <h4>דוגמאות לגבולות</h4>
        <p>$\lim_{x\to3}2^x=8$:</p><graph/>
        <p>ו־$\lim_{x\to0}3^{x^2-1}=3^{-1}=\tfrac13$:</p><graph/>
      `,
      graphs: [
        { x: [-3, 3], y: [-0.5, 5], curves: [{ f: x => 2 ** x, label: r`2^x`, at: 2, side: 'below' }, { f: x => 0.5 ** x, label: r`\left(\tfrac12\right)^x`, at: -2, side: 'above', tone: 'b' }], points: [{ x: 0, y: 1, label: r`(0,1)`, side: 'below' }] },
        { x: [-3, 4], y: [-1, 11], stretch: true, curves: [{ f: x => 2 ** x, label: r`2^x`, at: 2, side: 'below' }], points: [{ x: 3, y: 8, label: r`(3,8)`, side: 'left' }] },
        { x: [-2, 2], y: [-0.5, 4], stretch: true, curves: [{ f: x => 3 ** (x * x - 1), label: r`3^{x^2-1}`, at: 1.2, side: 'below' }], points: [{ x: 0, y: 1 / 3, label: r`\left(0,\tfrac13\right)`, side: 'above' }] },
      ],
      practice: ['E10000', 'E10001'],
    },
    {
      id: 'L5.s10',
      page: 162,
      title: r`הפונקציה הלוגריתמית`,
      takeaway: r`
        <div class="stmt"><div class="k">הגדרה: לוגריתם</div><p><b>הלוגריתם לפי בסיס $a$</b> הוא הפונקציה ההפוכה של $a^x$: $\log_a:(0,\infty)\to\mathbb R$, ו־$\log_ax=y\iff a^y=x$. כהפוכות: $a^{\log_ax}=x$ לכל $x>0$, ו־$\log_aa^x=x$ לכל $x$.</p><p>"$\log$" בלי בסיס בחוברת הוא לפי בסיס $10$.</p></div>
        <div class="stmt"><div class="k">משפט 2</div><p>1. $\log_ax$ חד־חד־ערכית ועל, רציפה בכל תחום הגדרתה, עולה ל־$a>1$ ויורדת ל־$0<a<1$.<br>2. ל־$x,y>0$: $\log_a(xy)=\log_ax+\log_ay$, $\log_a\tfrac xy=\log_ax-\log_ay$, $\log_ax^y=y\log_ax$; ומעבר בסיס $\log_ab=\dfrac{\log_cb}{\log_ca}$.</p></div>
        <div class="stmt"><div class="k">גבול של לוגריתם</div><p>מהרציפות: אם $\lim f(x)$ קיים ו<b>חיובי</b>, $\lim\log_af(x)=\log_a\lim f(x)$.</p></div>
      `,
      body: r`
        <h4>למה יש הפוכה</h4>
        <p>$a^x:\mathbb R\to(0,\infty)$ חד־חד־ערכית ועל, ולכן הפיכה.</p>
        <h4>הגרפים</h4>
        <p>הגרף של $\log_a$ הוא השיקוף של $a^x$ בישר $y=x$, וכולם עוברים ב־$(1,0)$.</p><graph/><graph/>
        <h4>דוגמאות לגבולות</h4>
        <p>$\lim_{x\to8}\log_2x=3$:</p><graph/>
        <p>$\lim_{x\to2}\log_{10}(x^2+1)\underset{t=x^2+1\to5}{=}\log_{10}5\approx0.7$:</p><graph/>
      `,
      graphs: [
        { x: [-3, 5], y: [-3, 5], curves: [{ f: x => 2 ** x, label: r`2^x`, at: -1.5, side: 'above', tone: 'b' }, { f: x => (x <= 0 ? NaN : Math.log2(x)), label: r`\log_2x`, at: 3, side: 'below' }, { f: x => x, label: r`y=x`, at: 3.6, side: 'below', tone: 'in' }], points: [{ x: 0, y: 1, tone: 'b' }, { x: 1, y: 0, tone: 'a' }] },
        { x: [-1, 5], y: [-3, 3], curves: [{ f: x => (x <= 0 ? NaN : Math.log2(x)), label: r`\log_2x`, at: 3.5, side: 'below' }, { f: x => (x <= 0 ? NaN : -Math.log2(x)), label: r`\log_{0.5}x`, at: 3, side: 'above', tone: 'b' }], points: [{ x: 1, y: 0, label: r`(1,0)`, side: 'right' }] },
        { x: [-1, 11], y: [-2, 4], curves: [{ f: x => (x <= 0 ? NaN : Math.log2(x)), label: r`\log_2x`, at: 4, side: 'below' }], points: [{ x: 8, y: 3, label: r`(8,3)`, side: 'above' }] },
        { x: [-5, 5], y: [-0.4, 1.6], stretch: true, curves: [{ f: x => Math.log10(x * x + 1), label: r`\log_{10}(x^2+1)`, at: 1.2, side: 'below' }], points: [{ x: 2, y: Math.log10(5), label: r`(2,\log_{10}5)`, side: 'left' }] },
      ],
      practice: ['E10002', 'E10003'],
    },
    {
      id: 'L5.s11',
      page: 163,
      title: r`גבולות באינסוף של מעריכיות ולוגריתמים`,
      takeaway: r`
        <div class="stmt"><div class="k">משפט 3: מעריכית באינסוף</div><p>א. אם $a>1$: $\lim_{x\to\infty}a^x=\infty$ ו־$\lim_{x\to-\infty}a^x=0$.<br>ב. אם $0<a<1$: $\lim_{x\to\infty}a^x=0$ ו־$\lim_{x\to-\infty}a^x=\infty$.</p><p>רושמים בקיצור: $a^\infty=\infty$, $a^{-\infty}=0$ ל־$a>1$; $a^\infty=0$, $a^{-\infty}=\infty$ ל־$0<a<1$.</p></div>
        <div class="stmt"><div class="k">משפט 4: לוגריתם ב־$0^+$ ובאינסוף</div><p>א. אם $a>1$: $\lim_{x\to0^+}\log_ax=-\infty$ ו־$\lim_{x\to\infty}\log_ax=\infty$.<br>ב. אם $0<a<1$: $\lim_{x\to0^+}\log_ax=\infty$ ו־$\lim_{x\to\infty}\log_ax=-\infty$.</p></div>
      `,
      body: r`
        <h4>הוכחת משפט 3</h4>
        <p>(ל־$a>1$, ב־$\infty$): יהי $M>1$. $a^x$ ו־$\log_a$ עולות, ולכן $a^x>M\iff x>\log_aM$: בוחרים $N=\log_aM>0$.</p>
        <h4>דוגמאות למשפט 3</h4>
        <p>ל־$3^{-x}+1$ אסימפטוטה אופקית $y=1$ ב־$\infty$ ($3^{-x}=\left(\tfrac13\right)^x\to0$), ואין לה ב־$-\infty$ (שם $3^{-x}\to\infty$).</p><graph/>$$\lim_{x\to-\infty}\frac{2^x+3^x}{2^x-3^x}=\lim_{x\to-\infty}\frac{1+\left(\frac32\right)^x}{1-\left(\frac32\right)^x}=\frac{1+0}{1-0}=1$$<p>(כאן מחלקים ב־$2^x$, כדי שיישאר בסיס אחד, ושואפים אותו לפי הבסיס.)</p><graph/>$$\lim_{x\to-\infty}3^{2x^3-x^2+1}\underset{t\to-\infty}{=}\lim_{t\to-\infty}3^t=0$$<graph/>
        <h4>דוגמאות למשפט 4</h4>
        <p>$\lim_{x\to-\infty}\log_{\frac17}(x^2+3)\underset{t\to\infty}{=}-\infty$. הירידה איטית מאוד, אבל בלי גבול:</p><graph/>
        <p>$\lim_{x\to\infty}\log_{\frac17}\dfrac{3x^2-1}{x-2}=-\infty$:</p><graph/>
      `,
      graphs: [
        { x: [-3, 5], y: [-0.5, 5], curves: [{ f: x => 3 ** -x + 1, label: r`3^{-x}+1`, at: -0.8, side: 'above' }], lines: [{ y: 1, label: r`y=1`, side: 'below' }] },
        { x: [-10, 6], y: [-4, 4], curves: [{ f: x => (x === 0 ? NaN : (2 ** x + 3 ** x) / (2 ** x - 3 ** x)), label: r`\tfrac{2^x+3^x}{2^x-3^x}`, at: 3, side: 'below' }], lines: [{ y: 1, label: r`y=1` }] },
        { x: [-3, 1.5], y: [-1, 10], stretch: true, curves: [{ f: x => 3 ** (2 * x ** 3 - x * x + 1), label: r`3^{2x^3-x^2+1}`, at: -1.8, side: 'above' }] },
        { x: [-12, 12], y: [-3, 1], stretch: true, curves: [{ f: x => -Math.log(x * x + 3) / Math.log(7), label: r`\log_{\frac17}(x^2+3)`, at: 3, side: 'above' }] },
        { x: [0, 40], y: [-4, 1], stretch: true, curves: [{ f: x => ((3 * x * x - 1) / (x - 2) > 0 ? -Math.log((3 * x * x - 1) / (x - 2)) / Math.log(7) : NaN), label: r`\log_{\frac17}\tfrac{3x^2-1}{x-2}`, at: 10, side: 'above' }], vlines: [{ x: 2, label: r`x=2` }] },
      ],
    },
    {
      id: 'L5.s12',
      page: 164,
      title: r`$1^\infty$, המספר $e$ והלוגריתם הטבעי`,
      takeaway: r`
        <div class="stmt"><div class="k">חזקה של פונקציות</div><p>$f(x)^{g(x)}$ מוגדרת בכל $x$ ששתי הפונקציות מוגדרות בו <b>ו־$f(x)>0$</b>: הבסיס חייב להיות חיובי.</p></div>
        <div class="stmt"><div class="k">ביטוי בלתי מסוים: $1^\infty$</div><p>מחפשים $\lim_{x\to a}f(x)^{g(x)}$ כש־$\lim f=1$ ו־$\lim g=\infty$: הבסיס שואף ל־$1$ והמעריך ל־$\infty$. רושמים את זה בקיצור $1^\infty$.</p><p>הצורה לא קובעת את התשובה: הבסיס <b>שואף</b> ל־$1$ ואינו $1$, ולפי הקצב שבו כל אחד מהם שואף הגבול יוצא $1$, $e$, $e^2$, $\infty$ ועוד. לכן <b>אסור</b> לכתוב $1^\infty=1$. זה מה שנקרא <b>ביטוי בלתי מסוים</b>: ביטוי שבנסיבות שונות מקבל ערכים שונים. את החישוב עושים בסעיף הבא.</p></div>
        <div class="stmt"><div class="k">המספר $e$</div><p>הדוגמה החשובה של $1^\infty$. הגבול הבא קיים, וערכו $2.718282\ldots$. מסמנים אותו $e$ (על שם אוילר):</p>$$\lim_{x\to\pm\infty}\left(1+\frac1x\right)^x=e$$<p>ובהצבה $h=\tfrac1x$, ששואפת ל־$0$ כש־$x\to\pm\infty$:</p>$$\lim_{h\to0}(1+h)^{\frac1h}=e$$</div>
        <div class="stmt"><div class="k">הלוגריתם הטבעי</div><p>$\ln x=\log_ex$. $e^x$ ו־$\ln x$ הפוכות זו לזו: $e^{\ln x}=x$ לכל $x>0$ ו־$\ln e^x=x$ לכל $x$. במעבר בסיס $\log_ax=\tfrac{\ln x}{\ln a}$.</p><p>$e>1$, ולכן $e^\infty=\infty$, $e^{-\infty}=0$, $\lim_{x\to0^+}\ln x=-\infty$, $\lim_{x\to\infty}\ln x=\infty$.</p></div>
      `,
      body: r`
        <h4>מתי $f^g$ מוגדרת: דוגמאות</h4>
        <p>$x^x$ מוגדרת ל־$x>0$. $(x^2-1)^{\sqrt x}$: המעריך $\sqrt x$ דורש $x\ge0$, והבסיס $x^2-1>0$ דורש $x>1$ או $x<-1$. ביחד: $x>1$.</p><graph/>
        <h4>למה $1^\infty$ אינו פשוט $1$</h4>
        <p>אם הבסיס היה בדיוק $1$, הכול היה פשוט: $1^x=1$ לכל $x$. אבל ב־$\left(1+\tfrac1x\right)^x$ הבסיס קצת <b>יותר</b> מ־$1$, ומעלים אותו בחזקה שהולכת וגדלה. שני כוחות מושכים לכיוונים הפוכים: הבסיס מתקרב ל־$1$ (מושך את התוצאה ל־$1$), והמעריך גדל (מנפח אותה). מי מנצח? מציבים מספרים:</p>
        <table class="signs"><tr><th>$x$</th><td>$1$</td><td>$2$</td><td>$10$</td><td>$100$</td><td>$1000$</td></tr><tr><th>$\left(1+\frac1x\right)^x$</th><td>$2$</td><td>$2.25$</td><td>$2.5937$</td><td>$2.7048$</td><td>$2.7169$</td></tr></table>
        <p>אף אחד לא מנצח לגמרי: התוצאה לא שואפת ל־$1$ וגם לא ל־$\infty$, אלא מתייצבת על מספר באמצע, $2.718\ldots=e$.</p>
        <p>מספיק לשנות מעט את הקצב, והגבול משתנה. כל ארבעת הגבולות הבאים הם מהצורה $1^\infty$:</p>
        <table class="signs"><tr><th></th><th>$x=10$</th><th>$x=100$</th><th>$x=1000$</th><th>הגבול ב־$\infty$</th></tr><tr><th>$\left(1+\frac1{x^2}\right)^x$</th><td>$1.105$</td><td>$1.010$</td><td>$1.001$</td><td>$1$</td></tr><tr><th>$\left(1+\frac1x\right)^x$</th><td>$2.594$</td><td>$2.705$</td><td>$2.717$</td><td>$e$</td></tr><tr><th>$\left(1+\frac1x\right)^{2x}$</th><td>$6.73$</td><td>$7.32$</td><td>$7.38$</td><td>$e^2\approx7.39$</td></tr><tr><th>$\left(1+\frac1x\right)^{x^2}$</th><td>$13{,}780$</td><td>$1.6\cdot10^{43}$</td><td>עצום</td><td>$\infty$</td></tr></table>
        <p>בשורה הראשונה הבסיס מתקרב ל־$1$ מהר יותר, והוא מנצח: הגבול $1$. בשתי האחרונות המעריך גדל מהר יותר מ־$x$, והתוצאה עוברת את $e$. בסעיף הבא רואים איך מחשבים כאלה: בונים בתוך הביטוי את $\left(1+\tfrac1\square\right)^\square\to e$. למשל $\left(1+\tfrac1x\right)^{2x}=\left[\left(1+\tfrac1x\right)^x\right]^2\to e^2$, ו־$\left(1+\tfrac1x\right)^{x^2}=\left[\left(1+\tfrac1x\right)^x\right]^x$ הוא בסיס ששואף ל־$e>1$ בחזקת $\infty$, ולכן $\infty$.</p><graph/>
        <h4>המספר $e$, משני הצדדים</h4>
        <p>אפשר להוכיח שהגבול קיים; בקורס מקבלים אותו כעובדה. $\left(1+\tfrac1x\right)^x$ מוגדרת כש־$1+\tfrac1x>0$, כלומר ל־$x>0$ או $x<-1$, וגם ב־$-\infty$ היא מתקרבת ל־$e$, הפעם מלמעלה:</p>
        <table class="signs"><tr><th>$x$</th><td>$-2$</td><td>$-10$</td><td>$-100$</td><td>$-1000$</td></tr><tr><th>$\left(1+\frac1x\right)^x$</th><td>$4$</td><td>$2.8680$</td><td>$2.7320$</td><td>$2.7196$</td></tr></table><graph/>
        <h4>הלוגריתם הטבעי</h4>
        <p>$\ln$ הוא הלוגריתם לפי הבסיס $e$, כמו ש־$\log_2$ הוא לפי $2$. כמו כל זוג הפוכות, הגרף של $\ln x$ הוא השיקוף של $e^x$ בישר $y=x$: $e^x$ עוברת ב־$(0,1)$, ו־$\ln x$ ב־$(1,0)$.</p><graph/>
        <p>במעבר בסיס כל לוגריתם נכתב בעזרת $\ln$, למשל $\log_28=\tfrac{\ln8}{\ln2}=\tfrac{3\ln2}{\ln2}=3$.</p>
        <h4>דוגמאות לרציפות והרכבה</h4>
        <p>$\lim_{x\to-1}e^{x^2+x}=e^0=1$:</p><graph/>
        <p>$\lim_{x\to2}\ln(x^3-x)=\ln6\approx1.8$:</p><graph/>
        <h4>דוגמה: מנה של לוגריתמים באינסוף</h4>
        <p>$\ln x\to\infty$, ולכן $\dfrac{2\ln x+1}{\ln x+3}$ היא מהצורה $\tfrac\infty\infty$. כמו בפולינומים, מחלקים מונה ומכנה ב"גדול" שבהם, כאן $\ln x$:</p>$$\lim_{x\to\infty}\frac{2\ln x+1}{\ln x+3}=\lim_{x\to\infty}\frac{2+\frac1{\ln x}}{1+\frac3{\ln x}}=\frac{2+0}{1+0}=2$$<p>$\ln x$ גדלה לאט מאוד, ולכן גם ההתקרבות ל־$2$ איטית:</p><graph/>
        <h4>דוגמה: אסימפטוטות של $f(x)=e^{\frac{x^2+1}{x^2-1}}$</h4>
        <p>מוגדרת ל־$x\ne\pm1$. ב־$1$: מימין המעריך $\to\left(\tfrac2{0^+}\right)=\infty$ ו־$f\to\infty$, משמאל $f\to e^{-\infty}=0$: $x=1$ אסימפטוטה אנכית. ב־$-1$ בדומה (מימין $0$, משמאל $\infty$): $x=-1$ אסימפטוטה אנכית. ב־$\pm\infty$ המעריך $\to1$: $y=e$ אסימפטוטה אופקית.</p><graph/>
      `,
      graphs: [
        { x: [-1, 3], y: [-0.5, 4], curves: [{ f: x => (x <= 0 ? NaN : x ** x), label: r`x^x`, at: 0.5, side: 'above' }, { f: x => (x <= 1 ? NaN : (x * x - 1) ** Math.sqrt(x)), label: r`(x^2-1)^{\sqrt x}`, at: 1.4, side: 'below', tone: 'b' }], points: [{ x: 0, y: 1, tone: 'a', open: true }, { x: 1, y: 0, tone: 'b', open: true }] },
        { x: [0, 30], y: [0, 9], stretch: true, curves: [{ f: x => (x <= 0 ? NaN : (1 + 1 / (x * x)) ** x), label: r`\left(1+\tfrac1{x^2}\right)^x`, at: 10, side: 'above', tone: 'in' }, { f: x => (x <= 0 ? NaN : (1 + 1 / x) ** x), label: r`\left(1+\tfrac1x\right)^x`, at: 22, side: 'below' }, { f: x => (x <= 0 ? NaN : (1 + 1 / x) ** (2 * x)), label: r`\left(1+\tfrac1x\right)^{2x}`, at: 4, side: 'below', tone: 'b' }], lines: [{ y: 1, label: r`y=1`, side: 'below' }, { y: Math.E, label: r`y=e` }, { y: Math.E ** 2, label: r`y=e^2` }] },
        { x: [-12, 12], y: [0, 6], stretch: true, curves: [{ f: x => (x >= -1 && x <= 0 ? NaN : (1 + 1 / x) ** x), label: r`\left(1+\tfrac1x\right)^x`, at: 2, side: 'below' }], lines: [{ y: Math.E, label: r`y=e` }] },
        { x: [-3, 5], y: [-3, 5], curves: [{ f: x => Math.exp(x), label: r`e^x`, at: 1.2, side: 'above', tone: 'b' }, { f: x => (x <= 0 ? NaN : Math.log(x)), label: r`\ln x`, at: 3.5, side: 'below' }, { f: x => x, label: r`y=x`, at: -2.2, side: 'below', tone: 'in' }], points: [{ x: 0, y: 1, label: r`(0,1)`, side: 'left', tone: 'b' }, { x: 1, y: 0, label: r`(1,0)`, side: 'below', tone: 'a' }] },
        { x: [-3, 2], y: [-0.5, 5], stretch: true, curves: [{ f: x => Math.exp(x * x + x), label: r`e^{x^2+x}`, at: 0.6, side: 'below' }], points: [{ x: -1, y: 1, label: r`(-1,1)`, side: 'below' }] },
        { x: [-2, 5], y: [-3, 5], stretch: true, curves: [{ f: x => (x ** 3 - x <= 0 ? NaN : Math.log(x ** 3 - x)), label: r`\ln(x^3-x)`, at: 3, side: 'below' }], points: [{ x: 2, y: Math.log(6), label: r`(2,\ln6)`, side: 'left' }], vlines: [{ x: 1, label: r`x=1` }, { x: -1, label: r`x=-1` }] },
        { x: [0, 300], y: [0, 3], stretch: true, curves: [{ f: x => (x < 1 ? NaN : (2 * Math.log(x) + 1) / (Math.log(x) + 3)), label: r`\tfrac{2\ln x+1}{\ln x+3}`, at: 150, side: 'below' }], lines: [{ y: 2, label: r`y=2` }] },
        { x: [-4, 4], y: [-1, 7], curves: [{ f: expAsym, label: r`e^{\frac{x^2+1}{x^2-1}}`, at: 2, side: 'above' }], lines: [{ y: Math.E, label: r`y=e`, side: 'below' }], vlines: [{ x: 1, label: r`x=1` }, { x: -1, label: r`x=-1` }] },
      ],
      practice: ['E10004', 'E10005', 'E10008', 'E10009'],
    },
    {
      id: 'L5.s13',
      page: 166,
      title: r`חזקה של פונקציות: $f^g=e^{g\ln f}$, ו־$1^\infty$`,
      takeaway: r`
        <div class="stmt"><div class="k">חזקה של פונקציות</div><p>כש־$f(x)>0$:</p>$$f(x)^{g(x)}=e^{g(x)\ln f(x)}$$</div>
        <div class="stmt"><div class="k">משפט 5</div><p>אם $\lim_{x\to a}f(x)$ ו־$\lim_{x\to a}g(x)$ קיימים (סופיים), ו־$\lim f>0$, אז $\lim_{x\to a}f(x)^{g(x)}=\left[\lim f(x)\right]^{\lim g(x)}$.</p></div>
        <div class="stmt"><div class="k">איך מחשבים $1^\infty$</div><p>מביאים את הבסיס לצורה $1+\tfrac1{\square}$ (או $1+\square$ עם $\square\to0$), מעלים בחזקת $\square$ כדי לקבל $e$, ומתקנים את המעריך.</p></div>
        <div class="stmt"><div class="k">מה בלתי מסוים ומה לא</div><ul><li>בלתי מסוימים: $1^\infty$, $\infty^0$, $0^0$. עוברים ל־$e^{g\ln f}$ ומחשבים את המעריך.</li><li>תמיד $0^\infty=0$: זו <b>לא</b> צורה בלתי מסוימת.</li><li>בסיס ששואף למספר גדול מ־$1$ בחזקת $\infty$ נותן $\infty$.</li></ul></div>
      `,
      body: r`
        <h4>למה $f^g=e^{g\ln f}$</h4>
        <p>לפי חוקי החזקות והגדרת הלוגריתם: $e^{b\ln a}=\left(e^{\ln a}\right)^b=a^b$. למשל $x^x=e^{x\ln x}$ ו־$(x^2-1)^{\sqrt x}=e^{\sqrt x\ln(x^2-1)}$.</p>
        <h4>הוכחת משפט 5</h4>
        <p>נסמן $\lim f=b>0$, $\lim g=c$. ליד $a$ $f>0$, ושם $f^g=e^{g\ln f}$. $\ln$ רציפה, ולכן $\ln f\to\ln b$; לפי כלל המכפלה $g\ln f\to c\ln b$; $e^x$ רציפה, ולכן $f^g\to e^{c\ln b}=b^c$.</p>
        <h4>דוגמה למשפט 5</h4>
        <p>$\lim_{x\to3}(2x^2-5x)^{3x-1}=3^8$.</p>
        <h4>דוגמאות ל־$1^\infty$</h4>
        $$\lim_{x\to\infty}\left(1+\frac2{3x}\right)^{4x}=\lim_{x\to\infty}\left[\left(1+\frac1{\frac{3x}2}\right)^{\frac{3x}2}\right]^{\frac83}=e^{\frac83}$$<graph/>$$\lim_{x\to\infty}\left(1-\frac4{5x-1}\right)^{7x+3}=\lim_{x\to\infty}\left[\left(1+\frac1{-\frac{5x-1}4}\right)^{-\frac{5x-1}4}\right]^{-\frac{4(7x+3)}{5x-1}}=e^{-\frac{28}5}$$<p>המעבר האחרון הוא משפט 5: הבסיס $\to e>0$ והמעריך $\to$ מספר.</p>
        <h4>דוגמה ל־$0^\infty$ ולמעבר ל־$e^{g\ln f}$</h4>
        <p>(תרגיל 4.2, לא מהשקפים) $\lim_{x\to0^+}x^{-\frac1x}=\lim_{x\to0^+}e^{-\frac1x\ln x}$, והמעריך $(-\infty)\cdot(-\infty)=\infty$, ולכן הגבול $e^\infty=\infty$. באותה דרך רואים שתמיד $0^\infty=e^{\infty\cdot\ln0^+}=e^{-\infty}=0$.</p><graph/>
        <h4>למה $\infty^0$ בעייתית</h4>
        <p>$\infty^0=e^{0\cdot\ln\infty}=e^{0\cdot\infty}$ (למשל $(\cot x)^{\tan x}$ ב־$0^+$), וכך גם $1^\infty$ ו־$0^0$.</p>
        <h4>דוגמה לבסיס גדול מ־$1$</h4>
        <p>$\lim_{x\to\infty}\left(2+\tfrac1{x-1}\right)^{\frac{3x^2+1}{x-1}}=2^\infty=\infty$.</p>
      `,
      graphs: [
        { x: [0, 40], y: [0, 18], stretch: true, curves: [{ f: x => (x <= 0 ? NaN : (1 + 2 / (3 * x)) ** (4 * x)), label: r`\left(1+\tfrac2{3x}\right)^{4x}`, at: 4, side: 'below' }], lines: [{ y: Math.exp(8 / 3), label: r`y=e^{\frac83}` }] },
        { x: [-1, 6], y: [-0.5, 5], curves: [{ f: x => (x <= 0 ? NaN : x ** (-1 / x)), label: r`x^{-\frac1x}`, at: 0.6, side: 'above' }] },
      ],
      practice: ['E10006', 'E10007', 'E10010', 'E10011', 'E10012', 'E10013', 'E10014', 'E10015', 'E10016', 'E10017'],
    },
  ],
  techniques: [
    { id: 'L5.continuity-def', section: 'L5.s1', title: r`רציפות: שלושה תנאים`, rule: r`$f$ רציפה ב־$a$: (א) $f(a)$ מוגדרת, (ב) $\lim_{x\to a}f$ קיים (סופי), (ג) הם שווים. בנקודת פיצול: גבול מימין עם הענף הימני, משמאל עם השמאלי, ו־$f(a)$ מהענף שמכיל את $a$. פרמטרים שעושים פונקציה רציפה: משוואה אחת לכל נקודת תפר.` },
    { id: 'L5.classify', section: 'L5.s2', title: r`מיון אי־רציפות לפי הגבולות החד־צדדיים`, rule: r`שני הצדדים סופיים ושווים אבל $\ne f(a)$ (או $f(a)$ לא מוגדרת): <b>סליקה</b>. סופיים ושונים: <b>ממין ראשון (קפיצתית)</b>. לפחות אחד לא קיים: <b>ממין שני</b>; אחד מהם $\pm\infty$: <b>אינסופית</b>.` },
    { id: 'L5.interval-continuity', section: 'L5.s3', title: r`רציפות בקטע וחד־צדדית`, rule: r`בקטע פתוח: רציפה בכל נקודה. בקטע סגור $[a,b]$: גם רציפה <b>מימין</b> ב־$a$ ($\lim_{x\to a^+}f=f(a)$) ו<b>משמאל</b> ב־$b$. נקודה שמחוץ לקטע הפתוח לא נבדקת.` },
    { id: 'L5.continuity-rules', section: 'L5.s4', title: r`צירופי רציפות`, rule: r`פולינום רציף ב־$\mathbb R$; רציונלית רציפה בכל תחום הגדרתה (המכנה $\ne0$); סכום, הפרש, מכפלה של רציפות רציפים, ומנה כשהמכנה $\ne0$. ענף בתוך קטע פתוח רציף לפי זה; בודקים רק את נקודות התפר ואת אפסי המכנה.` },
    { id: 'L5.composition', section: 'L5.s5', title: r`הרכבה של רציפות רציפה`, rule: r`$\lim_{x\to a}f(g(x))=f\big(\lim g\big)$ כש־$f$ רציפה בגבול של $g$. לכן $|\square|$, $\sqrt[n]\square$ (ל־$n$ זוגי כש־$\square>0$, ל־$n$ אי־זוגי תמיד), $\sin\square$, $\cos\square$, $a^\square$, $\log\square$ של רציפה רציפים.` },
    { id: 'L5.sin-limit', section: 'L5.s6', title: r`$\frac{\sin x}x\to1$, והשלמה`, rule: r`$\lim_{x\to0}\tfrac{\sin x}x=1$, $\tfrac x{\sin x}\to1$, $\tfrac{1-\cos x}x\to0$; $\sin,\cos$ רציפות ($\cos\to1$ לבד). "משלימים": ליד כל $\sin(\square)$ יוצרים $\square$ במכנה בכפל וחילוק. $\tan=\tfrac{\sin}{\cos}$, $\cot=\tfrac{\cos}{\sin}$.` },
    { id: 'L5.substitution', section: 'L5.s7', title: r`הצבה $t=g(x)$`, rule: r`מציבים $t=$ הביטוי הפנימי, כותבים לאן $t$ שואף, וממשיכים בגבול לפי $t$. בנקודה $a\ne0$ מציבים $t=x-a$ (או $\tfrac\pi2-\tfrac\pi x$ וכדומה), ומעבירים זהויות: $\sin(t+2\pi)=\sin t$, $\cos\left(\tfrac\pi2-t\right)=\sin t$, $\tan$ של סכום.` },
    { id: 'L5.arc-limits', section: 'L5.s8', title: r`גבולות עם $\arcsin$, $\arctan$`, rule: r`ההפוכות רציפות בתחום הגדרתן. קודם תחום (בתוך $\arcsin$, $\arccos$ רק $[-1,1]$; אם לא מוגדרת מצד אחד או בכלל ליד הנקודה, הגבול לא קיים), ואז הצבה. באינסוף: $\arctan(\pm\infty)=\pm\tfrac\pi2$, $\operatorname{arccot}(\infty)=0$, $\operatorname{arccot}(-\infty)=\pi$.` },
    { id: 'L5.exp-rules', section: 'L5.s9', title: r`המעריכית: רציפה, חיובית, חוקי חזקות`, rule: r`$a^x$ ($a>0,\ a\ne1$) מוגדרת ורציפה בכל $\mathbb R$, חיובית, עולה ל־$a>1$, יורדת ל־$a<1$. $\lim a^{f(x)}=a^{\lim f}$: מחשבים את גבול המעריך ומציבים. התחום הוא התחום של המעריך.` },
    { id: 'L5.log-rules', section: 'L5.s10', title: r`הלוגריתם: רציף, חוקי לוגריתמים`, rule: r`$\log_a$ מוגדרת ל־$x>0$ ורציפה שם: $\lim\log_af=\log_a\lim f$ כשהגבול חיובי. $\log(xy)=\log x+\log y$, $\log\tfrac xy=\log x-\log y$, $\log x^y=y\log x$, $\log_ab=\tfrac{\log_cb}{\log_ca}$. הפרש לוגריתמים באינסוף: הופכים ללוג של מנה.` },
    { id: 'L5.exp-log-infinity', section: 'L5.s11', title: r`$a^{\pm\infty}$ ו־$\log$ ב־$0^+$, $\infty$`, rule: r`$a>1$: $a^\infty=\infty$, $a^{-\infty}=0$, $\log_a0^+=-\infty$, $\log_a\infty=\infty$. $0<a<1$: הפוך. בשני בסיסים מחלקים בחזקה של אחד מהם. בסיס $>1$ בחזקת $-\infty$ שואף ל־$0$, לא $1$.` },
    { id: 'L5.e-ln', section: 'L5.s12', title: r`$e$ ו־$\ln$`, rule: r`$e=\lim\left(1+\tfrac1x\right)^x=\lim_{h\to0}(1+h)^{\frac1h}\approx2.718>1$; $\ln=\log_e$, $e^{\ln x}=x$, $\ln e^x=x$. לכן $e^\infty=\infty$, $e^{-\infty}=0$, $\ln0^+=-\infty$, $\ln\infty=\infty$; ב־$\tfrac{\ln x}{\cdots\ln x}$ מחלקים ב־$\ln x$.` },
    { id: 'L5.one-infinity', section: 'L5.s13', title: r`$1^\infty$: בונים את $e$`, rule: r`כותבים את הבסיס $1+\tfrac1{\square}$ (או $1+t$, $t\to0$), מעלים בחזקת $\square$ (או $\tfrac1t$) כדי לקבל $\to e$, ומכפילים את המעריך כך שלא ישתנה: $\left[\left(1+\tfrac1\square\right)^\square\right]^{\text{מעריך}/\square}$. אז הגבול $e^{\lim(\text{מעריך}/\square)}$. לוג של $1^\infty$: מכניסים את המקדם לתוך ה־$\ln$.` },
    { id: 'L5.exp-ln', section: 'L5.s13', title: r`$f^g=e^{g\ln f}$`, rule: r`כש־$f>0$: $f^g=e^{g\ln f}$. מחשבים את הגבול של המעריך $g\ln f$ ומציבים ב־$e^\square$ (משפט 5 כשהגבולות סופיים). $0^{\infty}=0$, $0^{-\infty}=\infty$, (מספר $>1$)$^\infty=\infty$; רק $1^\infty$, $\infty^0$, $0^0$ בלתי מסוימים.` },
  ],
};

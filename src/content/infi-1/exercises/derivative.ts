import type { ExerciseGroup, Exercise, Graph, Solution, Step } from '../../types';
import { BOOK2_PDF } from './_shared';

const r = String.raw;

/**
 * Book 2, "תרגיל - הנגזרת" (printed 18–20, PDF 22–24), the numbers homework.md assigned at lesson 6: 1.3, 1.4, 1.5, 1.7, 1.9, 2.1,
 * 3 (3.1 and 3.2), 4.2, 6.1, 6.3, 6.4, 11 (11.1 and 11.2). Solutions follow lesson 6 in the style of
 * `answers 2/אינפי2-פתרון תרגיל הנגזרת-תשעז.pdf` (it solves all of these but 3.1). Answers to 1.x are checked against the key on
 * printed 20 (PDF 24); its tangent for the unassigned 1.1 reads y = −3x − 8, where y = −3x − 5 is right. Ids: E12000–E12999,
 * G1200–G1299.
 */
const st = (t: string, refs: string[], why?: string): Step => ({ t, refs, ...(why ? { why } : {}) });
const sol = (id: string, answer: string, steps: Step[], math: string[], graph?: Graph): Solution =>
  ({ id, kind: 'L6', label: r`פתרון`, answer, steps, math, ...(graph ? { graph } : {}) });
const ex = (id: string, num: string, prob: string, s: Solution): Exercise => ({ id, num, prob, sols: [s] });

const DEF = r`<p>א. חשבו על פי ההגדרה את הנגזרת $f'(x)$ ואת תחום ההגדרה שלה.<br>ב. חשבו את משוואת המשיק בנקודה $P$ ואת הנקודות בגרף של $f(x)$ שבהן המשיק הוא ישר אופקי.</p>`;
const RULES = r`<p>א. השתמשו בכללי הגזירה שהוכחנו ומצאו את $f'(x)$ ואת תחום ההגדרה שלה.<br>ב. חשבו את משוואת המשיק בנקודה $P$ ואת הנקודות בגרף של $f(x)$ שבהן המשיק הוא ישר אופקי.</p>`;
const AT0 = r`<p>קבעו על פי ההגדרה, האם $f'(0)$ קיימת עבור:</p>`;
const SIDES = r`<p>חשבו נגזרות חד־צדדיות בנקודה הנתונה וקבעו האם $f(x)$ גזירה שם.</p>`;
const G11 = r`<p>נניח ש־$f(x)$ גזירה ב־$x=-1$ ונניח גם ש־$\displaystyle\lim_{h\to0}\frac{f(h-1)}{2h}=3$.</p>`;

export const derivative: ExerciseGroup[] = [
  {
    id: 'G1200', lesson: 'L6', homework: 'L6', title: r`נגזרת לפי ההגדרה ומשוואת המשיק`, pdf: BOOK2_PDF, page: 22,
    ex: [
      ex('E12000', r`1.3`, DEF + r`$$f(x)=x^3-27x+10,\qquad P(1,-16)$$`, sol('E12000.a',
        r`א. $f'(x)=3x^2-27$, מוגדרת בכל $\mathbb R$<br>ב. משיק: $y=-24x+8$; המשיק אופקי ב־$(3,-44)$ וב־$(-3,64)$`,
        [st(r`מנת ההפרשים: פותחים $(x+h)^3=x^3+3x^2h+3xh^2+h^3$, ו־$x^3$ ו־$10$ מתקזזים: $f(x+h)-f(x)=3x^2h+3xh^2+h^3-27h$.`, ['L6.derivative-def']),
         st(r`מחלקים ב־$h\ne0$ ומציבים $h=0$: $f'(x)=\lim_{h\to0}(3x^2+3xh+h^2-27)=3x^2-27$, לכל $x$ ממשי.`, ['L6.derivative-def', 'L3.substitute']),
         st(r`המשיק ב־$P(1,-16)$: השיפוע $f'(1)=3-27=-24$, ולכן $y+16=-24(x-1)$, כלומר $y=-24x+8$.`, ['L6.tangent']),
         st(r`משיק אופקי: שיפוע $0$. $3x^2-27=0\iff x=\pm3$; $f(3)=27-81+10=-44$ ו־$f(-3)=-27+81+10=64$.`, ['L6.tangent'])],
        [r`$$\frac{f(x+h)-f(x)}h=\frac{3x^2h+3xh^2+h^3-27h}h=3x^2+3xh+h^2-27$$`, r`$$f'(x)=\lim_{h\to0}(3x^2+3xh+h^2-27)=3x^2-27,\quad x\in\mathbb R$$`, r`$$f'(1)=-24:\quad y+16=-24(x-1)\ \Rightarrow\ y=-24x+8$$`, r`$$3x^2-27=0\iff x=\pm3:\quad(3,-44),\ (-3,64)$$`])),
      ex('E12001', r`1.4`, DEF + r`$$f(x)=x^4,\qquad P(-1,1)$$`, sol('E12001.a',
        r`א. $f'(x)=4x^3$, מוגדרת בכל $\mathbb R$<br>ב. משיק: $y=-4x-3$; המשיק אופקי ב־$(0,0)$`,
        [st(r`$(x+h)^4=x^4+4x^3h+6x^2h^2+4xh^3+h^4$, ולכן $\dfrac{f(x+h)-f(x)}h=4x^3+6x^2h+4xh^2+h^3$.`, ['L6.derivative-def']),
         st(r`בגבול $h\to0$: $f'(x)=4x^3$, לכל $x$.`, ['L6.derivative-def', 'L3.substitute']),
         st(r`$f'(-1)=-4$: $y-1=-4(x+1)$, כלומר $y=-4x-3$.`, ['L6.tangent']),
         st(r`$4x^3=0\iff x=0$, ו־$f(0)=0$: המשיק אופקי ב־$(0,0)$.`, ['L6.tangent'])],
        [r`$$f'(x)=\lim_{h\to0}\frac{4x^3h+6x^2h^2+4xh^3+h^4}h=\lim_{h\to0}(4x^3+6x^2h+4xh^2+h^3)=4x^3$$`, r`$$f'(-1)=-4:\quad y-1=-4(x+1)\ \Rightarrow\ y=-4x-3$$`, r`$$4x^3=0\iff x=0:\quad(0,0)$$`],
        { x: [-2, 2], y: [-2, 3], curves: [{ f: x => x ** 4, label: r`x^4`, at: 1.2, side: 'below' }, { f: x => -4 * x - 3, label: r`y=-4x-3`, at: -1.1, side: 'below', tone: 'b' }], points: [{ x: -1, y: 1, label: r`P`, side: 'left' }] })),
      ex('E12002', r`1.5`, DEF + r`$$f(x)=\sqrt{3-2x},\qquad P(-3,3)$$`, sol('E12002.a',
        r`א. $f'(x)=-\dfrac1{\sqrt{3-2x}}$, מוגדרת ל־$x<\tfrac32$<br>ב. משיק: $y=-\tfrac13x+2$; אין נקודות שבהן המשיק אופקי`,
        [st(r`מנת ההפרשים היא $\tfrac00$ עם שורשים: כופלים בצמוד. המונה הופך ל־$(3-2x-2h)-(3-2x)=-2h$, ו־$h$ מצטמצם.`, ['L6.derivative-def', 'L2.limit-cancel']),
         st(r`$\dfrac{-2}{\sqrt{3-2x-2h}+\sqrt{3-2x}}\xrightarrow[h\to0]{}\dfrac{-2}{2\sqrt{3-2x}}$, כשהמכנה לא $0$, כלומר $3-2x>0$: $x<\tfrac32$.`, ['L3.substitute'], r`ב־$x=\tfrac32$ ($f$ מוגדרת שם) המכנה $\to0$ והגבול אינסופי: $f$ לא גזירה שם.`),
         st(r`$f'(-3)=-\tfrac1{\sqrt9}=-\tfrac13$: $y-3=-\tfrac13(x+3)$, כלומר $y=-\tfrac13x+2$.`, ['L6.tangent']),
         st(r`$-\tfrac1{\sqrt{3-2x}}<0$ תמיד, ולכן אף פעם לא $0$: אין משיק אופקי.`, ['L6.tangent'])],
        [r`$$\frac{\sqrt{3-2(x+h)}-\sqrt{3-2x}}h=\frac{-2h}{h\left(\sqrt{3-2x-2h}+\sqrt{3-2x}\right)}$$`, r`$$f'(x)=\lim_{h\to0}\frac{-2}{\sqrt{3-2x-2h}+\sqrt{3-2x}}=-\frac1{\sqrt{3-2x}},\quad x<\tfrac32$$`, r`$$f'(-3)=-\tfrac13:\quad y-3=-\tfrac13(x+3)\ \Rightarrow\ y=-\tfrac13x+2$$`, r`$$f'(x)<0\ \ \forall x\ \Rightarrow\ \text{אין משיק אופקי}$$`])),
      ex('E12003', r`1.7`, DEF + r`$$f(x)=\sqrt[3]x,\qquad P(-8,-2)$$`, sol('E12003.a',
        r`א. $f'(x)=\dfrac1{3\sqrt[3]{x^2}}$, מוגדרת ל־$x\ne0$<br>ב. משיק: $y=\tfrac1{12}x-\tfrac43$; אין נקודות שבהן המשיק אופקי`,
        [st(r`צמוד לשורש שלישי: $a-b=\dfrac{a^3-b^3}{a^2+ab+b^2}$ עם $a=\sqrt[3]{x+h}$, $b=\sqrt[3]x$. המונה $a^3-b^3=h$, ו־$h$ מצטמצם.`, ['L6.derivative-def', 'L3.cube-conjugate']),
         st(r`$\dfrac1{\sqrt[3]{(x+h)^2}+\sqrt[3]{(x+h)x}+\sqrt[3]{x^2}}\xrightarrow[h\to0]{}\dfrac1{3\sqrt[3]{x^2}}$ כש־$x\ne0$.`, ['L3.substitute'], r`ב־$x=0$ המנה היא $\tfrac{\sqrt[3]h}h=\tfrac1{\sqrt[3]{h^2}}\to\infty$: $f$ לא גזירה ב־$0$ (שם יש לה משיק אנכי).`),
         st(r`$f'(-8)=\tfrac1{3\cdot4}=\tfrac1{12}$: $y+2=\tfrac1{12}(x+8)$, כלומר $y=\tfrac1{12}x-\tfrac43$.`, ['L6.tangent']),
         st(r`$\tfrac1{3\sqrt[3]{x^2}}>0$ לכל $x\ne0$: אין משיק אופקי.`, ['L6.tangent'])],
        [r`$$\frac{\sqrt[3]{x+h}-\sqrt[3]x}h=\frac{(x+h)-x}{h\left(\sqrt[3]{(x+h)^2}+\sqrt[3]{(x+h)x}+\sqrt[3]{x^2}\right)}$$`, r`$$f'(x)=\frac1{3\sqrt[3]{x^2}},\quad x\ne0$$`, r`$$f'(-8)=\tfrac1{12}:\quad y+2=\tfrac1{12}(x+8)\ \Rightarrow\ y=\tfrac1{12}x-\tfrac43$$`, r`$$f'(x)>0\ \Rightarrow\ \text{אין משיק אופקי}$$`])),
      ex('E12004', r`1.9`, DEF + r`$$f(x)=\frac1{\sqrt{x-2}},\qquad P\left(6,\tfrac12\right)$$`, sol('E12004.a',
        r`א. $f'(x)=-\dfrac1{2\sqrt{(x-2)^3}}$, מוגדרת ל־$x>2$<br>ב. משיק: $y=-\tfrac1{16}x+\tfrac78$; אין נקודות שבהן המשיק אופקי`,
        [st(r`מכנה משותף: $\dfrac1{\sqrt{x+h-2}}-\dfrac1{\sqrt{x-2}}=\dfrac{\sqrt{x-2}-\sqrt{x+h-2}}{\sqrt{x+h-2}\sqrt{x-2}}$, ואז צמוד: המונה הופך ל־$(x-2)-(x+h-2)=-h$.`, ['L6.derivative-def', 'L2.limit-cancel']),
         st(r`אחרי צמצום $h$: $\dfrac{-1}{\sqrt{x+h-2}\sqrt{x-2}\left(\sqrt{x-2}+\sqrt{x+h-2}\right)}\to\dfrac{-1}{(x-2)\cdot2\sqrt{x-2}}$, ל־$x>2$ (התחום של $f$).`, ['L3.substitute']),
         st(r`$f'(6)=-\tfrac1{2\sqrt{64}}=-\tfrac1{16}$: $y-\tfrac12=-\tfrac1{16}(x-6)$, כלומר $y=-\tfrac1{16}x+\tfrac78$.`, ['L6.tangent']),
         st(r`$f'(x)<0$ לכל $x>2$: אין משיק אופקי.`, ['L6.tangent'])],
        [r`$$\frac{f(x+h)-f(x)}h=\frac{-h}{h\sqrt{x+h-2}\sqrt{x-2}\left(\sqrt{x-2}+\sqrt{x+h-2}\right)}$$`, r`$$f'(x)=\frac{-1}{2(x-2)\sqrt{x-2}}=-\frac1{2\sqrt{(x-2)^3}},\quad x>2$$`, r`$$f'(6)=-\tfrac1{16}:\quad y-\tfrac12=-\tfrac1{16}(x-6)\ \Rightarrow\ y=-\tfrac1{16}x+\tfrac78$$`, r`$$f'(x)<0\ \Rightarrow\ \text{אין משיק אופקי}$$`])),
    ],
  },
  {
    id: 'G1201', lesson: 'L6', homework: 'L6', title: r`גזירות בנקודה לפי ההגדרה`, pdf: BOOK2_PDF, page: 22,
    ex: [
      ex('E12005', r`2.1`, r`<p>הוכיחו על פי הגדרת הנגזרת שהפונקציה גזירה בנקודה $P$ הנתונה.</p>$$f(x)=\begin{cases}x^2-1,&x\ge1\\2x-2,&x<1\end{cases}\qquad P(1,0)$$`, sol('E12005.a',
        r`$f'_+(1)=f'_-(1)=2$, ולכן $f$ גזירה ב־$1$ ו־$f'(1)=2$`,
        [st(r`בנקודת פיצול מחשבים כל צד לפי ההגדרה, ובשניהם $f(1)=1-1=0$, מהענף $x\ge1$.`, ['L6.one-sided-derivative']),
         st(r`מימין ($h>0$, $1+h\ge1$): $\dfrac{(1+h)^2-1-0}h=\dfrac{2h+h^2}h=2+h\to2$.`, ['L6.one-sided-derivative', 'L6.derivative-def']),
         st(r`משמאל ($h<0$, $1+h<1$): $\dfrac{2(1+h)-2-0}h=\dfrac{2h}h=2$.`, ['L6.one-sided-derivative']),
         st(r`שתי הנגזרות החד־צדדיות שוות $2$, ולכן $f'(1)=2$.`, ['L6.one-sided-derivative'])],
        [r`$$f'_+(1)=\lim_{h\to0^+}\frac{(1+h)^2-1-0}h=\lim_{h\to0^+}(2+h)=2$$`, r`$$f'_-(1)=\lim_{h\to0^-}\frac{2(1+h)-2-0}h=\lim_{h\to0^-}2=2$$`, r`$$f'_+(1)=f'_-(1)=2\ \Rightarrow\ f'(1)=2$$`])),
      ex('E12006', r`3.1`, AT0 + r`$$f(x)=\begin{cases}x\sin\frac1x,&x\ne0\\0,&x=0\end{cases}$$`, sol('E12006.a',
        r`לא קיימת`,
        [st(r`לפי ההגדרה: $\dfrac{f(h)-f(0)}h=\dfrac{h\sin\frac1h-0}h=\sin\dfrac1h$.`, ['L6.derivative-def']),
         st(r`ל־$\sin\tfrac1h$ אין גבול ב־$0$: בכל סביבה של $0$ היא מקבלת את $1$ (ב־$h=\tfrac1{\pi/2+2\pi k}$) ואת $-1$ (ב־$h=\tfrac1{3\pi/2+2\pi k}$). לכן $f'(0)$ לא קיימת.`, ['L3.no-limit'], r`$f$ כן רציפה ב־$0$ (אפיסה כפול חסומה): רציפות לא גוררת גזירות.`)],
        [r`$$\frac{f(h)-f(0)}h=\frac{h\sin\frac1h}h=\sin\frac1h$$`, r`$$\nexists\lim_{h\to0}\sin\frac1h\ \Rightarrow\ f'(0)\ \text{לא קיימת}$$`])),
      ex('E12007', r`3.2`, AT0 + r`$$f(x)=\begin{cases}x^2\sin\frac1x,&x\ne0\\0,&x=0\end{cases}$$`, sol('E12007.a',
        r`קיימת: $f'(0)=0$`,
        [st(r`לפי ההגדרה: $\dfrac{f(h)-f(0)}h=\dfrac{h^2\sin\frac1h}h=h\sin\dfrac1h$.`, ['L6.derivative-def']),
         st(r`$h\to0$ ו־$\left\vert\sin\tfrac1h\right\vert\le1$: אפיסה כפול חסומה, ולכן הגבול $0$ ו־$f'(0)=0$.`, ['L3.zero-bounded'])],
        [r`$$\frac{f(h)-f(0)}h=\frac{h^2\sin\frac1h}h=h\sin\frac1h$$`, r`$$\lim_{h\to0}h\sin\frac1h=0\ \Rightarrow\ f'(0)=0$$`])),
    ],
  },
  {
    id: 'G1202', lesson: 'L6', homework: 'L6', title: r`נגזרת לפי כללי הגזירה ומשוואת המשיק`, pdf: BOOK2_PDF, page: 22,
    ex: [
      ex('E12008', r`4.2`, RULES + r`$$f(x)=4\sqrt[3]{x^2},\qquad P(-8,16)$$`, sol('E12008.a',
        r`א. $f'(x)=\dfrac8{3\sqrt[3]x}$, מוגדרת ל־$x\ne0$<br>ב. משיק: $y=-\tfrac43x+\tfrac{16}3$; אין נקודות שבהן המשיק אופקי`,
        [st(r`כותבים כחזקה: $f(x)=4x^{\frac23}$. לפי כלל 4: $f'(x)=4\cdot\tfrac23x^{\frac23-1}=\tfrac83x^{-\frac13}=\dfrac8{3\sqrt[3]x}$.`, ['L6.basic-rules']),
         st(r`הנוסחה מוגדרת לכל $x\ne0$ (שורש שלישי מוגדר גם לשליליים). ב־$0$ אין נגזרת: שם יש חוד.`, ['L6.basic-rules']),
         st(r`$f'(-8)=\dfrac8{3\cdot(-2)}=-\tfrac43$: $y-16=-\tfrac43(x+8)$, כלומר $y=-\tfrac43x+\tfrac{16}3$.`, ['L6.tangent']),
         st(r`$\tfrac8{3\sqrt[3]x}\ne0$ לכל $x\ne0$: אין משיק אופקי.`, ['L6.tangent'])],
        [r`$$f(x)=4x^{\frac23}\ \Rightarrow\ f'(x)=\frac83x^{-\frac13}=\frac8{3\sqrt[3]x},\quad x\ne0$$`, r`$$f'(-8)=-\tfrac43:\quad y-16=-\tfrac43(x+8)\ \Rightarrow\ y=-\tfrac43x+\tfrac{16}3$$`, r`$$f'(x)\ne0\ \Rightarrow\ \text{אין משיק אופקי}$$`])),
    ],
  },
  {
    id: 'G1203', lesson: 'L6', homework: 'L6', title: r`נגזרות חד־צדדיות`, pdf: BOOK2_PDF, page: 23,
    ex: [
      ex('E12009', r`6.1`, SIDES + r`$$f(x)=\left\vert x^2-5x+6\right\vert,\qquad x=3$$`, sol('E12009.a',
        r`$f'_+(3)=1$, $f'_-(3)=-1$: לא גזירה ב־$3$ (נקודת פינה)`,
        [st(r`$x^2-5x+6=(x-2)(x-3)$ ו־$f(3)=0$. ליד $3$: $x-2>0$, ולכן מימין $f=(x-2)(x-3)$ ומשמאל $f=-(x-2)(x-3)$.`, ['L1.split-abs']),
         st(r`מימין: $\dfrac{f(3+h)-f(3)}h=\dfrac{(1+h)h}h=1+h\to1$. משמאל: $\dfrac{-(1+h)h}h\to-1$.`, ['L6.one-sided-derivative']),
         st(r`הנגזרות החד־צדדיות קיימות ושונות, ולכן $f$ לא גזירה ב־$3$ (פינה; $f$ רציפה שם).`, ['L6.one-sided-derivative'])],
        [r`$$f'_+(3)=\lim_{h\to0^+}\frac{(1+h)h-0}h=1,\qquad f'_-(3)=\lim_{h\to0^-}\frac{-(1+h)h-0}h=-1$$`, r`$$1\ne-1\ \Rightarrow\ f\ \text{לא גזירה ב־}3$$`],
        { x: [0, 5], y: [-1, 3], curves: [{ f: x => Math.abs(x * x - 5 * x + 6), label: r`|x^2-5x+6|`, at: 4.3, side: 'below' }], points: [{ x: 3, y: 0, label: r`(3,0)`, side: 'below' }] })),
      ex('E12010', r`6.3`, SIDES + r`$$f(x)=\begin{cases}x^3,&x>-1\\x^2,&x\le-1\end{cases}\qquad x=-1$$`, sol('E12010.a',
        r`$f'_-(-1)=-2$, $f'_+(-1)=-\infty$ (לא קיימת): לא גזירה ב־$-1$ (וגם לא רציפה שם)`,
        [st(r`$f(-1)=(-1)^2=1$, מהענף $x\le-1$. מימין $\lim_{x\to-1^+}x^3=-1\ne1$: $f$ לא רציפה ב־$-1$, ולכן לא גזירה שם.`, ['L6.diff-cont']),
         st(r`משמאל: $\dfrac{(-1+h)^2-1}h=\dfrac{-2h+h^2}h=-2+h\to-2$.`, ['L6.one-sided-derivative']),
         st(r`מימין, עם $f(-1)=1$ מהענף השני: $\dfrac{(-1+h)^3-1}h\to\left(\dfrac{-2}{0^+}\right)=-\infty$. הנגזרת מימין לא קיימת.`, ['L6.one-sided-derivative', 'L4.c-over-zero'], r`אם גוזרים את $x^3$ כרגיל מקבלים $3$ ומסיקים בטעות שהנגזרת מימין קיימת. הטענה על גבול $f'$ דורשת רציפות, וכאן היא חסרה.`)],
        [r`$$f(-1)=1,\qquad\lim_{x\to-1^+}x^3=-1\ne1\ \Rightarrow\ \text{לא רציפה}\ \Rightarrow\ \text{לא גזירה}$$`, r`$$f'_-(-1)=\lim_{h\to0^-}\frac{(-1+h)^2-1}h=\lim_{h\to0^-}(-2+h)=-2$$`, r`$$f'_+(-1)=\lim_{h\to0^+}\frac{(-1+h)^3-1}h=\left(\frac{-2}{0^+}\right)=-\infty$$`])),
      ex('E12011', r`6.4`, SIDES + r`$$f(x)=[x-2],\qquad x=2$$`, sol('E12011.a',
        r`$f'_+(2)=0$, $f'_-(2)=\infty$ (לא קיימת): לא גזירה ב־$2$`,
        [st(r`$f(2)=[0]=0$. מימין ($0<h<1$): $[h]=0$. משמאל ($-1<h<0$): $[h]=-1$.`, ['L1.floor']),
         st(r`מימין: $\dfrac{0-0}h=0$, ולכן $f'_+(2)=0$. משמאל: $\dfrac{-1-0}h=-\dfrac1h\to\left(\dfrac{-1}{0^-}\right)=\infty$.`, ['L6.one-sided-derivative', 'L4.c-over-zero']),
         st(r`הנגזרת משמאל לא קיימת, ולכן $f$ לא גזירה ב־$2$. (זה מתאים לכך ש־$f$ לא רציפה שם: קפיצה מ־$-1$ ל־$0$.)`, ['L6.diff-cont'])],
        [r`$$f'_+(2)=\lim_{h\to0^+}\frac{[h]-0}h=\lim_{h\to0^+}\frac0h=0$$`, r`$$f'_-(2)=\lim_{h\to0^-}\frac{[h]-0}h=\lim_{h\to0^-}\frac{-1}h=\infty$$`, r`$f$ לא גזירה ב־$2$.`])),
    ],
  },
  {
    id: 'G1204', lesson: 'L6', homework: 'L6', title: r`ערך ונגזרת מגבול נתון`, pdf: BOOK2_PDF, page: 24,
    ex: [
      ex('E12012', r`11.1`, G11 + r`<p>חשבו את $f(-1)$.</p>`, sol('E12012.a',
        r`$f(-1)=0$`,
        [st(r`כותבים $f(h-1)=\dfrac{f(h-1)}{2h}\cdot2h$. לפי חוקי הגבולות: $\lim_{h\to0}f(h-1)=3\cdot0=0$.`, ['L3.laws']),
         st(r`$f$ גזירה ב־$-1$, ולכן רציפה שם: $f(-1)=\lim_{x\to-1}f(x)=\lim_{h\to0}f(-1+h)=0$.`, ['L6.diff-cont'])],
        [r`$$\lim_{h\to0}f(h-1)=\lim_{h\to0}\frac{f(h-1)}{2h}\cdot2h=3\cdot0=0$$`, r`$$f\ \text{גזירה ב־}{-1}\ \Rightarrow\ \text{רציפה}\ \Rightarrow\ f(-1)=\lim_{h\to0}f(-1+h)=0$$`])),
      ex('E12013', r`11.2`, G11 + r`<p>חשבו את $f'(-1)$.</p>`, sol('E12013.a',
        r`$f'(-1)=6$`,
        [st(r`לפי ההגדרה $f'(-1)=\lim_{h\to0}\dfrac{f(-1+h)-f(-1)}h$, ו־$f(-1)=0$ (כמו ב־11.1: גזירה גוררת רציפה): המונה הוא $f(h-1)$ לבד.`, ['L6.derivative-def', 'L6.diff-cont']),
         st(r`$\dfrac{f(h-1)}h=2\cdot\dfrac{f(h-1)}{2h}\to2\cdot3=6$.`, ['L3.laws'])],
        [r`$$f'(-1)=\lim_{h\to0}\frac{f(-1+h)-f(-1)}h=\lim_{h\to0}\frac{f(h-1)}h=\lim_{h\to0}2\cdot\frac{f(h-1)}{2h}=6$$`])),
    ],
  },
];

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
/**
 * A "על פי ההגדרה" solution written out as in the exam, in the layout of `answers 2/אינפי2-פתרון תרגיל הנגזרת-תשעז.pdf`: one chain
 * from $f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}h$ to the result, every move named, then the domain of $f'$ and the tangent. Each
 * step is one line of the write-up with the reason behind "למה?", and "מתמטיקה בלבד" shows the same lines.
 */
const exam = (id: string, answer: string, steps: Step[], graph?: Graph): Solution => sol(id, answer, steps, steps.map(s => s.t), graph);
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
      ex('E12000', r`1.3`, DEF + r`$$f(x)=x^3-27x+10,\qquad P(1,-16)$$`, exam('E12000.a',
        r`א. $f'(x)=3x^2-27$, מוגדרת בכל $\mathbb R$<br>ב. משיק: $y=-24x+8$; המשיק אופקי ב־$(3,-44)$ וב־$(-3,64)$`,
        [st(r`<b>א.</b> על פי הגדרת הנגזרת:$$f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}h=\lim_{h\to0}\frac{\left[(x+h)^3-27(x+h)+10\right]-\left[x^3-27x+10\right]}h=$$`, ['L6.derivative-def'], r`מציבים $x+h$ בכל מקום שבו מופיע $x$, ומחסירים את $f(x)$ <b>בסוגריים</b>: המינוס חל על כל האיברים שלה.`),
         st(r`$$=\lim_{h\to0}\frac{x^3+3x^2h+3xh^2+h^3-27x-27h+10-x^3+27x-10}h=\lim_{h\to0}\frac{3x^2h+3xh^2+h^3-27h}h=$$`, [], r`$(x+h)^3=x^3+3x^2h+3xh^2+h^3$. כל האיברים בלי $h$ מתקזזים: זה תמיד קורה, וזו בדיקה טובה שלא טעיתם.`),
         st(r`$$=\lim_{h\to0}\left(3x^2+3xh+h^2-27\right)=3x^2-27$$`, ['L3.substitute'], r`מצמצמים את $h$ (מותר: $h\ne0$ בגבול), ואז מציבים $h=0$.`),
         st(r`תחום ההגדרה של הנגזרת הוא כל $\mathbb R$.`, [], r`הגבול סופי לכל $x$.`),
         st(r`<b>ב.</b> בנקודה $P(1,-16)$: $f'(1)=3-27=-24$, ומשוואת המשיק:$$\frac{y+16}{x-1}=-24\iff y=-24x+8$$`, ['L6.tangent']),
         st(r`משיק אופקי: $f'(x)=0\iff3x^2-27=0\iff x=\pm3$. $f(3)=27-81+10=-44$ ו־$f(-3)=-27+81+10=64$, ולכן המשיק אופקי בנקודות $(3,-44)$ ו־$(-3,64)$.`, ['L6.tangent'], r`משיק אופקי הוא משיק עם שיפוע $0$.`)])),
      ex('E12001', r`1.4`, DEF + r`$$f(x)=x^4,\qquad P(-1,1)$$`, exam('E12001.a',
        r`א. $f'(x)=4x^3$, מוגדרת בכל $\mathbb R$<br>ב. משיק: $y=-4x-3$; המשיק אופקי ב־$(0,0)$`,
        [st(r`<b>א.</b> על פי הגדרת הנגזרת:$$f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}h=\lim_{h\to0}\frac{(x+h)^4-x^4}h=\lim_{h\to0}\frac{x^4+4x^3h+6x^2h^2+4xh^3+h^4-x^4}h=$$`, ['L6.derivative-def'], r`$(x+h)^4$ לפי הבינום, עם המקדמים $1,4,6,4,1$.`),
         st(r`$$=\lim_{h\to0}\frac{4x^3h+6x^2h^2+4xh^3+h^4}h=\lim_{h\to0}\left(4x^3+6x^2h+4xh^2+h^3\right)=4x^3$$`, ['L3.substitute'], r`מצמצמים את $h$ ומציבים $h=0$.`),
         st(r`תחום ההגדרה של הנגזרת הוא כל $\mathbb R$.`, []),
         st(r`<b>ב.</b> בנקודה $P(-1,1)$: $f'(-1)=4\cdot(-1)^3=-4$, ומשוואת המשיק:$$\frac{y-1}{x+1}=-4\iff y=-4x-3$$`, ['L6.tangent']),
         st(r`משיק אופקי: $f'(x)=0\iff4x^3=0\iff x=0$, ו־$f(0)=0$, ולכן המשיק אופקי בנקודה $(0,0)$.`, ['L6.tangent'])],
        { x: [-2, 2], y: [-2, 3], curves: [{ f: x => x ** 4, label: r`x^4`, at: 1.2, side: 'below' }, { f: x => -4 * x - 3, label: r`y=-4x-3`, at: -1.1, side: 'below', tone: 'b' }], points: [{ x: -1, y: 1, label: r`P`, side: 'left' }] })),
      ex('E12002', r`1.5`, DEF + r`$$f(x)=\sqrt{3-2x},\qquad P(-3,3)$$`, exam('E12002.a',
        r`א. $f'(x)=-\dfrac1{\sqrt{3-2x}}$, מוגדרת ל־$x<\tfrac32$<br>ב. משיק: $y=-\tfrac13x+2$; אין נקודות שבהן המשיק אופקי`,
        [st(r`<b>א.</b> על פי הגדרת הנגזרת, ונכפול מונה ומכנה בצמוד:$$f'(x)=\lim_{h\to0}\frac{\sqrt{3-2(x+h)}-\sqrt{3-2x}}h=$$=\lim_{h\to0}\frac{\left(\sqrt{3-2(x+h)}-\sqrt{3-2x}\right)\left(\sqrt{3-2(x+h)}+\sqrt{3-2x}\right)}{h\left(\sqrt{3-2(x+h)}+\sqrt{3-2x}\right)}=$$`, ['L6.derivative-def', 'L2.limit-cancel'], r`הצבה של $h=0$ נותנת $\tfrac00$, ויש הפרש של שורשים: כופלים בצמוד, כדי ש־$(a-b)(a+b)=a^2-b^2$ יוציא את השורשים מהמונה.`),
         st(r`$$=\lim_{h\to0}\frac{3-2x-2h-3+2x}{h\left(\sqrt{3-2(x+h)}+\sqrt{3-2x}\right)}=\lim_{h\to0}\frac{-2h}{h\left(\sqrt{3-2(x+h)}+\sqrt{3-2x}\right)}=$$`, []),
         st(r`$$=\lim_{h\to0}\frac{-2}{\sqrt{3-2(x+h)}+\sqrt{3-2x}}=\frac{-2}{2\sqrt{3-2x}}=-\frac1{\sqrt{3-2x}}$$`, ['L3.substitute'], r`מצמצמים את $h$, ואז מציבים $h=0$. ההצבה מותרת רק כשהמכנה $2\sqrt{3-2x}\ne0$.`),
         st(r`תחום ההגדרה של הנגזרת: $3-2x>0\iff x<\tfrac32$.`, [], r`ב־$x=\tfrac32$ הפונקציה מוגדרת, אבל המכנה $\to0$ והגבול אינסופי: $f$ לא גזירה שם.`),
         st(r`<b>ב.</b> בנקודה $P(-3,3)$: $f'(-3)=-\tfrac1{\sqrt9}=-\tfrac13$, ומשוואת המשיק:$$\frac{y-3}{x+3}=-\frac13\iff y=-\frac13x+2$$`, ['L6.tangent']),
         st(r`$f'(x)=-\dfrac1{\sqrt{3-2x}}<0$ לכל $x$ בתחום, ולכן אין נקודות שבהן הנגזרת מתאפסת: אין משיק אופקי.`, ['L6.tangent'])])),
      ex('E12003', r`1.7`, DEF + r`$$f(x)=\sqrt[3]x,\qquad P(-8,-2)$$`, exam('E12003.a',
        r`א. $f'(x)=\dfrac1{3\sqrt[3]{x^2}}$, מוגדרת ל־$x\ne0$<br>ב. משיק: $y=\tfrac1{12}x-\tfrac43$; אין נקודות שבהן המשיק אופקי`,
        [st(r`<b>א.</b> על פי הגדרת הנגזרת:$$f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}h=\lim_{h\to0}\frac{\sqrt[3]{x+h}-\sqrt[3]x}h=$$`, ['L6.derivative-def']),
         st(r`נכפול מונה ומכנה בביטוי $\sqrt[3]{(x+h)^2}+\sqrt[3]{x+h}\cdot\sqrt[3]x+\sqrt[3]{x^2}$, ונקבל על פי הנוסחה $a^3-b^3=(a-b)\left(a^2+ab+b^2\right)$:$$=\lim_{h\to0}\frac{(x+h)-x}{h\left(\sqrt[3]{(x+h)^2}+\sqrt[3]{x+h}\cdot\sqrt[3]x+\sqrt[3]{x^2}\right)}=$$`, ['L3.cube-conjugate'], r`זה "הצמוד" של שורש שלישי: עם $a=\sqrt[3]{x+h}$ ו־$b=\sqrt[3]x$, המונה נעשה $a^3-b^3=(x+h)-x=h$.`),
         st(r`$$=\lim_{h\to0}\frac1{\sqrt[3]{(x+h)^2}+\sqrt[3]{x+h}\cdot\sqrt[3]x+\sqrt[3]{x^2}}=\frac1{3\sqrt[3]{x^2}}$$`, ['L3.substitute'], r`מצמצמים את $h$ ומציבים $h=0$: שלושת האיברים במכנה נעשים $\sqrt[3]{x^2}$. מותר רק כש־$x\ne0$.`),
         st(r`תחום ההגדרה של הנגזרת: $\mathbb R\setminus\{0\}$.`, [], r`ב־$x=0$ המנה היא $\tfrac{\sqrt[3]h}h=\tfrac1{\sqrt[3]{h^2}}\to\infty$: $f$ לא גזירה ב־$0$, ושם יש לה משיק אנכי.`),
         st(r`<b>ב.</b> בנקודה $P(-8,-2)$: $f'(-8)=\dfrac1{3\sqrt[3]{64}}=\dfrac1{12}$, ומשוואת המשיק:$$\frac{y+2}{x+8}=\frac1{12}\iff y=\frac1{12}x-\frac43$$`, ['L6.tangent']),
         st(r`$f'(x)=\dfrac1{3\sqrt[3]{x^2}}>0$ לכל $x\ne0$, ולכן אין נקודות שבהן הנגזרת מתאפסת: אין משיק אופקי.`, ['L6.tangent'])])),
      ex('E12004', r`1.9`, DEF + r`$$f(x)=\frac1{\sqrt{x-2}},\qquad P\left(6,\tfrac12\right)$$`, exam('E12004.a',
        r`א. $f'(x)=-\dfrac1{2\sqrt{(x-2)^3}}$, מוגדרת ל־$x>2$<br>ב. משיק: $y=-\tfrac1{16}x+\tfrac78$; אין נקודות שבהן המשיק אופקי`,
        [st(r`<b>א.</b> הפונקציה מוגדרת לכל $x>2$, ועבור כל $x$ כזה יש סביבה שבה מוגדרת הפונקציה, ולכן נחשב:$$f'(x)=\lim_{h\to0}\frac{\frac1{\sqrt{x+h-2}}-\frac1{\sqrt{x-2}}}h=\lim_{h\to0}\frac{\sqrt{x-2}-\sqrt{x+h-2}}{h\sqrt{x+h-2}\cdot\sqrt{x-2}}=$$`, ['L6.derivative-def'], r`מכנה משותף לשני השברים במונה.`),
         st(r`נכפול מונה ומכנה בצמוד $\sqrt{x-2}+\sqrt{x+h-2}$:$$=\lim_{h\to0}\frac{(x-2)-(x+h-2)}{h\sqrt{x+h-2}\cdot\sqrt{x-2}\left(\sqrt{x-2}+\sqrt{x+h-2}\right)}=$$=\lim_{h\to0}\frac{-h}{h\sqrt{x+h-2}\cdot\sqrt{x-2}\left(\sqrt{x-2}+\sqrt{x+h-2}\right)}=$$`, ['L2.limit-cancel']),
         st(r`$$=-\lim_{h\to0}\frac1{\sqrt{x+h-2}\cdot\sqrt{x-2}\left(\sqrt{x-2}+\sqrt{x+h-2}\right)}=$$=-\frac1{\sqrt{x-2}\cdot\sqrt{x-2}\cdot2\sqrt{x-2}}=-\frac1{2\sqrt{(x-2)^3}}$$`, ['L3.substitute'], r`מצמצמים את $h$ ומציבים $h=0$; המכנה לא מתאפס כי $x>2$.`),
         st(r`כלומר לכל $x>2$: $f'(x)=-\dfrac1{2\sqrt{(x-2)^3}}$.`, []),
         st(r`<b>ב.</b> בנקודה $P\left(6,\tfrac12\right)$: $f'(6)=-\dfrac1{2\sqrt{4^3}}=-\dfrac1{2\cdot8}=-\dfrac1{16}$, ולכן משוואת המשיק:$$\frac{y-\frac12}{x-6}=-\frac1{16}\iff y=-\frac1{16}x+\frac78$$`, ['L6.tangent']),
         st(r`משיק אופקי מתקבל בנקודות שבהן $f'(x)=0$, כלומר $-\dfrac1{2\sqrt{(x-2)^3}}=0$, אך למשוואה זו אין פתרון, ולכן אין משיק אופקי.`, ['L6.tangent'])])),
    ],
  },
  {
    id: 'G1201', lesson: 'L6', homework: 'L6', title: r`גזירות בנקודה לפי ההגדרה`, pdf: BOOK2_PDF, page: 22,
    ex: [
      ex('E12005', r`2.1`, r`<p>הוכיחו על פי הגדרת הנגזרת שהפונקציה גזירה בנקודה $P$ הנתונה.</p>$$f(x)=\begin{cases}x^2-1,&x\ge1\\2x-2,&x<1\end{cases}\qquad P(1,0)$$`, exam('E12005.a',
        r`$f'_+(1)=f'_-(1)=2$, ולכן $f$ גזירה ב־$1$ ו־$f'(1)=2$`,
        [st(r`על פי הגדרת הנגזרת:$$f'(1)=\lim_{h\to0}\frac{f(1+h)-f(1)}h$$הפונקציה מוגדרת בסביבת $x=1$, וכיוון שהיא מוגדרת שונה מימין ומשמאל, לחישוב הגבול שבהגדרת הנגזרת נחשב בנפרד את הגבולות מימין ומשמאל. כאן $f(1)=1^2-1=0$.`, ['L6.one-sided-derivative'], r`$f(1)$ נלקח מהענף שמכיל את $1$, כלומר $x\ge1$.`),
         st(r`כש־$h>0$ אז $1+h>1$, ולכן $f(1+h)=(1+h)^2-1$:$$\lim_{h\to0^+}\frac{f(1+h)-f(1)}h=\lim_{h\to0^+}\frac{\left[(1+h)^2-1\right]-0}h=\lim_{h\to0^+}\frac{2h+h^2}h=\lim_{h\to0^+}(2+h)=2$$`, ['L6.one-sided-derivative', 'L6.derivative-def']),
         st(r`כש־$h<0$ אז $1+h<1$, ולכן $f(1+h)=2(1+h)-2$:$$\lim_{h\to0^-}\frac{f(1+h)-f(1)}h=\lim_{h\to0^-}\frac{\left[2(1+h)-2\right]-0}h=\lim_{h\to0^-}\frac{2h}h=\lim_{h\to0^-}2=2$$`, ['L6.one-sided-derivative']),
         st(r`הגבולות החד־צדדיים קיימים ושווים, ולכן $f$ גזירה ב־$x=1$:$$f'(1)=\lim_{h\to0}\frac{f(1+h)-f(1)}h=2$$`, ['L6.one-sided-derivative'])])),
      ex('E12006', r`3.1`, AT0 + r`$$f(x)=\begin{cases}x\sin\frac1x,&x\ne0\\0,&x=0\end{cases}$$`, exam('E12006.a',
        r`לא קיימת`,
        [st(r`על פי הגדרת הנגזרת, עם $f(0)=0$:$$f'(0)=\lim_{h\to0}\frac{f(0+h)-f(0)}h=\lim_{h\to0}\frac{h\sin\frac1h-0}h=\lim_{h\to0}\sin\frac1h$$`, ['L6.derivative-def']),
         st(r`נראה שהגבול הזה לא קיים. נניח בשלילה ש־$\lim_{h\to0}\sin\tfrac1h=L$. נבחר $\varepsilon=1$, ואז קיים $\delta>0$ כך שלכל $h$ המקיים $0<|h|<\delta$ מתקיים $\left\vert\sin\tfrac1h-L\right\vert<1$.`, ['L3.no-limit'], r`$\sin\tfrac1h$ מקבלת את $1$ ואת $-1$ קרוב ל־$0$ כמה שרוצים. $\varepsilon$ הוא חצי מהפער ביניהם: $L$ לא יכול להיות במרחק פחות מ־$1$ משניהם.`),
         st(r`נבחר $k$ טבעי גדול מספיק כך ש־$h_1=\dfrac1{\frac\pi2+2\pi k}$ ו־$h_2=\dfrac1{\frac{3\pi}2+2\pi k}$ מקיימים $0<h_2<h_1<\delta$. אז $\sin\tfrac1{h_1}=1$ ו־$\sin\tfrac1{h_2}=-1$, ולכן $|1-L|<1$ וגם $|-1-L|<1$.`, [], r`$h_1\to0$ כש־$k\to\infty$, ולכן יש $k$ כזה. $\sin\left(\tfrac\pi2+2\pi k\right)=1$ ו־$\sin\left(\tfrac{3\pi}2+2\pi k\right)=-1$.`),
         st(r`מ־$|1-L|<1$ נובע $0<L<2$, ומ־$|-1-L|<1$ נובע $-2<L<0$. סתירה. לכן $\lim_{h\to0}\sin\tfrac1h$ לא קיים, ו־$f'(0)$ לא קיימת.`, [], r`$f$ כן רציפה ב־$0$ (אפיסה כפול חסומה): רציפות לא גוררת גזירות.`)])),
      ex('E12007', r`3.2`, AT0 + r`$$f(x)=\begin{cases}x^2\sin\frac1x,&x\ne0\\0,&x=0\end{cases}$$`, exam('E12007.a',
        r`קיימת: $f'(0)=0$`,
        [st(r`על פי הגדרת הנגזרת, עם $f(0)=0$:$$f'(0)=\lim_{h\to0}\frac{f(0+h)-f(0)}h=\lim_{h\to0}\frac{h^2\sin\frac1h-0}h=\lim_{h\to0}h\sin\frac1h=0$$`, ['L6.derivative-def']),
         st(r`את הגבול האחרון חישבנו לפי הכלל של מכפלת פונקציה חסומה ($\left\vert\sin\tfrac1h\right\vert\le1$) בפונקציה השואפת לאפס ($h\to0$). לכן $f'(0)$ קיימת ו־$f'(0)=0$.`, ['L3.zero-bounded'], r`אי אפשר לחשב את $\lim h\cdot\lim\sin\tfrac1h$, כי הגבול השני לא קיים; הכלל של אפיסה כפול חסומה לא צריך אותו.`)])),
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

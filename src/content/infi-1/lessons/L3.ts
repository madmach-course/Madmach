import type { Lesson } from '../../types';
import { BOOK_PDF } from '../exercises/_shared';

const r = String.raw;

/*
 * Reconstructed, like lessons 1 and 2: lesson 3 has no PDF of its own, so the material is worked out from homework.md's table
 * and taken from the book's notes (`infi book 1.pdf`, PDF pages below): the precise (ε, δ) definition (PDF 87–95), the theorems
 * on limits including bounded functions (99–103), and the laws of limits up to the order theorem 13 (104–110). The teacher's note
 * on the last row puts claims 14 and 15 (PDF 111) in the next lecture, and the sandwich theorem after them, so neither is here.
 * The style of the proofs follows the worked solutions in `data/infi-1/exercises/answers 1/` (ε given, "רוצים", δ = min{1, …}).
 */

const parabola = (x: number) => x * x - 2 * x + 3;
const half = Math.SQRT1_2;

export const L3: Lesson = {
  id: 'L3',
  n: 3,
  date: '2026-11-17',
  title: r`הגדרת הגבול המדויקת, משפטי גבולות, פונקציה חסומה וחוקי הגבולות`,
  teacher: r`ד"ר אושרית שטוסל`,
  subtitle: r`שוחזר מהחוברת ומשיעורי הבית, בסגנון ההוכחות של הפתרונות מהשנים הקודמות`,
  pdf: BOOK_PDF,
  sections: [
    {
      id: 'L3.s1',
      page: 87,
      title: r`סביבה וסביבה נקובה`,
      body: r`<p>"$f(x)$ מתקרבת ל־$L$" לא מספיק: $x^2-2x+3$ ליד $x=1$ מתקרבת גם ל־$1.5$ "יותר ויותר", ובכל זאת הגבול הוא $2$. לכן מגדירים במדויק.</p><ul><li><b>סביבה</b> של $x_0$ ברדיוס $\delta>0$: הקטע הפתוח $N_\delta(x_0)=(x_0-\delta,x_0+\delta)$.</li><li><b>סביבה נקובה</b>: אותו קטע <b>בלי</b> $x_0$ עצמה, $N^*_\delta(x_0)$. למשל $N^*_1(2)$ הוא $(1,3)$ למעט $2$.</li></ul><p>בערך מוחלט:</p>$$f(x)\in(L-\varepsilon,L+\varepsilon)\iff|f(x)-L|<\varepsilon,\qquad x\in N^*_\delta(x_0)\iff 0<|x-x_0|<\delta$$<p>ה־$0<$ הוא ה"נקובה": מה שקורה ב־$x_0$ עצמה לא משנה את הגבול.</p><p>בשרטוט: לרצועה סביב $y=2$ מוצאים קטע סביב $x=1$ שכל הגרף מעליו נשאר ברצועה.</p><graph/>`,
      graphs: [{
        x: [-1, 3], y: [0, 5],
        curves: [{ f: parabola, label: r`x^2-2x+3`, at: 2.6, side: 'below' }],
        lines: [{ y: 2.5, label: r`L+\varepsilon` }, { y: 1.5, label: r`L-\varepsilon` }],
        points: [{ x: 1, y: 2, label: r`(1,2)`, side: 'below' }, { x: 1 - half, y: 0, label: r`1-\delta`, side: 'left' }, { x: 1 + half, y: 0, label: r`1+\delta`, side: 'right' }],
      }],
    },
    {
      id: 'L3.s2',
      page: 90,
      title: r`הגדרת הגבול לפי קושי ($\varepsilon,\delta$)`,
      body: r`<p>תהי $f$ מוגדרת בקטע פתוח שמכיל את $x_0$, פרט אולי ל־$x_0$ עצמה. $\lim_{x\to x_0}f(x)=L$ אם</p>$$\forall\varepsilon>0\ \exists\delta>0:\quad 0<|x-x_0|<\delta\ \Rightarrow\ |f(x)-L|<\varepsilon$$<p><b>השלילה</b> ("$L$ אינו הגבול"): קיים $\varepsilon_0>0$ כך שלכל $\delta>0$ קיים $x$ עם $0<|x-x_0|<\delta$ אבל $|f(x)-L|\ge\varepsilon_0$.</p><p><b>דוגמה 1:</b> $\lim_{x\to2}(3x-1)=5$. יהי $\varepsilon>0$ כלשהו נתון, ורוצים $\delta>0$ כך שלכל $x$ המקיים $0<|x-2|<\delta$ יתקיים $|(3x-1)-5|<\varepsilon$. אבל</p>$$|(3x-1)-5|=|3x-6|=3|x-2|<3\delta\underset{\text{רוצים}}{\le}\varepsilon$$<p>ולכן בוחרים $\delta=\tfrac\varepsilon3$. <b>בדיקה:</b> אם $0<|x-2|<\tfrac\varepsilon3$ אז $|(3x-1)-5|=3|x-2|<\varepsilon$.</p><p><b>$\delta$ אינו יחיד:</b> אם $\delta_0$ מתאים, כל $0<\delta_1<\delta_0$ מתאים גם הוא. לכן מותר לבחור $\delta$ קטן מהנדרש, וזה מה שמאפשר את $\min$ בסעיפים הבאים.</p>`,
    },
    {
      id: 'L3.s3',
      page: 91,
      title: r`פולינום: מגבילים את $\delta\le1$`,
      body: r`<p><b>דוגמה 2:</b> $\lim_{x\to2}x^2=4$. מפרקים: $|x^2-4|=|x-2|\cdot|x+2|$. הגורם $|x-2|$ קטן מ־$\delta$, אבל $|x+2|$ צריך חסם $k$.</p><p><b>מציאת $k$:</b> מגבילים מראש $\delta\le1$. אז $|x-2|<1$ ולכן, באי־שוויון המשולש,</p>$$|x+2|=|x-2+4|\le|x-2|+4<1+4=5$$<p>ולכן $|x^2-4|<\delta\cdot5\le\varepsilon$, כלומר $\delta\le\tfrac\varepsilon5$. בוחרים</p>$$\delta=\min\left\{1,\tfrac\varepsilon5\right\}$$<p>כך ששני התנאים מתקיימים יחד.</p><p><b>דוגמה 3:</b> $\lim_{x\to1}(2x^3-4x^2+5x+3)=6$. $x=1$ שורש של $2x^3-4x^2+5x-3$, ולכן $(x-1)$ מחלק אותו (חילוק פולינומים): $2x^3-4x^2+5x-3=(x-1)(2x^2-2x+3)$. עם $\delta\le1$: $|x|<2$, ובאי־שוויון המשולש $|2x^2-2x+3|\le2|x|^2+2|x|+3<8+4+3=15$. לכן $\delta=\min\left\{1,\tfrac\varepsilon{15}\right\}$.</p>`,
    },
    {
      id: 'L3.s4',
      page: 92,
      title: r`מנה: מתרחקים מהאפס של המכנה`,
      body: r`<p><b>דוגמה 4:</b> $\lim_{x\to\frac12}\tfrac1x=2$. $\left\vert \tfrac1x-2\right\vert =\left\vert \tfrac{1-2x}x\right\vert =\left\vert \tfrac2x\right\vert \cdot\left\vert x-\tfrac12\right\vert $.</p><p>הגורם $\left\vert \tfrac2x\right\vert $ <b>לא חסום</b> ליד $x=0$:</p><graph/><p>לכן מגבילים את $\delta$ כך שלא נגיע ל־$0$: $\delta\le\tfrac14$. אז $\tfrac14<x<\tfrac34$, כלומר $\left\vert \tfrac2x\right\vert <8$, ו־$\delta=\min\left\{\tfrac14,\tfrac\varepsilon8\right\}$.</p><p><b>דוגמה 5:</b> $\lim_{x\to2}\tfrac{3x}{x^2-1}=2$. $\left\vert \tfrac{3x}{x^2-1}-2\right\vert =\tfrac{|x-2|\cdot|2x+1|}{|x^2-1|}$. המכנה מתאפס ב־$x=1$, במרחק $1$ מ־$2$: מגבילים $\delta\le\tfrac12$. אז $|x|<\tfrac52$, $|2x+1|<6$, ו־$x>\tfrac32$ נותן $x^2-1>\tfrac54$, כלומר $\tfrac1{|x^2-1|}<\tfrac45$. לכן $\delta=\min\left\{\tfrac12,\tfrac{5\varepsilon}{24}\right\}$.</p>`,
      graphs: [{
        x: [-4, 4], y: [0, 8],
        curves: [{ f: x => (x === 0 ? NaN : 2 / Math.abs(x)), label: r`\left\vert\tfrac2x\right\vert`, at: 1, side: 'above' }],
      }],
    },
    {
      id: 'L3.s5',
      page: 93,
      title: r`הוכחה שהגבול לא קיים`,
      body: r`<p>מניחים בשלילה שהגבול קיים ומסמנים אותו $L$, ומגיעים לסתירה. השיטה: הפונקציה מקבלת <b>בכל סביבה נקובה</b> שני ערכים שונים, $A$ ו־$B$. בוחרים $\varepsilon$ <b>חצי מהפער</b> ביניהם, ומקבלים ש־$L$ קרוב לשניהם יחד.</p><p><b>דוגמה 7:</b> $\lim_{x\to0}\tfrac{|x|}x$ לא קיים.</p><graph/><p>נניח שקיים $L$. עבור $\varepsilon=1$ קיים $\delta>0$ כך ש־$0<|x|<\delta\Rightarrow|f(x)-L|<1$. מציבים $x=\tfrac\delta2$ ו־$x=-\tfrac\delta2$: $|1-L|<1$ וגם $|-1-L|<1$, כלומר $0<L<2$ וגם $-2<L<0$. סתירה.</p><p><b>דוגמה 8 (פונקציית דיריכלה):</b> $D(x)=0$ ל־$x$ רציונלי ו־$1$ לאי־רציונלי. בכל סביבה יש גם רציונלי וגם אי־רציונלי, אז עם $\varepsilon=\tfrac12$: $|0-L|<\tfrac12$ וגם $|1-L|<\tfrac12$. סתירה, ולכן ל־$D$ אין גבול באף נקודה.</p><p><b>דוגמאות 6, 9:</b> $\lim_{x\to0}\tfrac1x$ לא קיים (הערכים לא חסומים), ו־$\lim_{x\to0}\sin\tfrac1x$ לא קיים: בכל סביבה של $0$ יש $x=\tfrac1{n\pi}$ שבו הערך $0$, ו־$x=\tfrac2{\pi+4\pi k}$ שבו הערך $1$.</p><graph/>`,
      graphs: [
        { x: [-3, 3], y: [-2, 2], curves: [{ f: x => (x === 0 ? NaN : Math.abs(x) / x), label: r`\tfrac{|x|}x`, at: 2, side: 'above' }], points: [{ x: 0, y: 1, label: r`1`, side: 'left' }, { x: 0, y: -1, label: r`-1`, side: 'right' }] },
        { x: [-1, 1], y: [-1.5, 1.5], curves: [{ f: x => (x === 0 ? NaN : Math.sin(1 / x)), label: r`\sin\tfrac1x`, at: 0.8, side: 'above' }] },
      ],
    },
    {
      id: 'L3.s6',
      page: 99,
      title: r`משפטי גבולות: יחידות, שמירת סימן, קבוע וזהות`,
      body: r`<p><b>משפט 1:</b> הגבול, אם קיים, <b>יחיד</b>.</p><p><b>משפט 2 (שמירת סימן):</b> אם $\lim_{x\to a}f(x)=L>0$ אז יש סביבה נקובה של $a$ שבה $f(x)>0$ (בהוכחה לוקחים $\varepsilon=\tfrac L2$). בדומה, גבול שלילי נותן סביבה שבה $f<0$. למשל $\lim_{x\to2}x^2=4>0$, ולכן $x^2>0$ למשל ב־$(1,3)$:</p><graph/><p><b>ההפך לא נכון:</b> $x^2>0$ בסביבה נקובה של $0$, ובכל זאת $\lim_{x\to0}x^2=0$, לא חיובי.</p><p><b>מסקנה:</b> אם $f(x)\ge0$ בסביבה נקובה של $a$ <b>והגבול קיים</b>, אז $L\ge0$.</p><p><b>משפט 3:</b> $\lim_{x\to a}c=c$ ו־$\lim_{x\to a}x=a$.</p>`,
      graphs: [{ x: [-4, 5], y: [-1, 10], curves: [{ f: x => x * x, label: r`x^2`, at: 2.8, side: 'below' }], points: [{ x: 2, y: 4, label: r`(2,4)`, side: 'right' }, { x: 1, y: 0, label: r`1`, side: 'below' }, { x: 3, y: 0, label: r`3`, side: 'below' }] }],
    },
    {
      id: 'L3.s7',
      page: 101,
      title: r`פונקציה חסומה ואפיסה כפול חסומה`,
      body: r`<p>תהי $D$ קבוצה בתחום של $f$.</p><ul><li>$f$ <b>חסומה מלעיל</b> ב־$D$ אם יש $M_1$ כך ש־$f(x)\le M_1$ לכל $x\in D$.</li><li>$f$ <b>חסומה מלרע</b> ב־$D$ אם יש $M_2$ כך ש־$f(x)\ge M_2$ לכל $x\in D$.</li><li>$f$ <b>חסומה</b> ב־$D$ אם היא חסומה מלעיל וגם מלרע.</li></ul><p><b>טענה 4:</b> $f$ חסומה ב־$D$ אם ורק אם יש $M\ge0$ כך ש־$|f(x)|\le M$ לכל $x\in D$.</p><p>פרבולה אינה חסומה ב־$\mathbb R$ (רק מצד אחד, בערך הקדקוד), אבל חסומה בכל קטע סופי: $2x^2+x-1$ ב־$[-1,2]$ מקיימת $-\tfrac98\le f(x)\le9$.</p><graph/><p>עוד דוגמאות: $|\sin x|\le1$ ו־$|\arctan x|<\tfrac\pi2$ לכל $x$. $\tfrac1{x-2}$ <b>לא</b> חסומה ב־$(2,\infty)$ (חסומה מלרע בלבד), אבל ב־$[3,4]$ חסומה: $\tfrac12\le f(x)\le1$.</p><graph/><p><b>משפט 5 (אפיסה כפול חסומה):</b> אם $\lim_{x\to a}f(x)=0$ ו־$g$ חסומה בסביבה נקובה של $a$, אז $\lim_{x\to a}f(x)g(x)=0$. כך $\lim_{x\to0}x\sin\tfrac1x=0$ ו־$\lim_{x\to0}x\arctan x=0$, אף על פי ש־$\lim_{x\to0}\sin\tfrac1x$ לא קיים.</p><p><b>טענה 6:</b> אם $\lim_{x\to a}g(x)=L$ קיים, אז $g$ חסומה בסביבה נקובה של $a$ (עם $\varepsilon=1$: $|g(x)|<|L|+1$). <b>מסקנה:</b> אם $f\to0$ ו־$g\to L$ אז $fg\to0$.</p>`,
      graphs: [
        { x: [-5, 6], y: [-2, 10], curves: [{ f: x => (x >= -1 && x <= 2 ? 2 * x * x + x - 1 : NaN), label: r`2x^2+x-1`, at: 1.5, side: 'below' }], lines: [{ y: 9, label: r`9` }, { y: -1.125, label: r`-\tfrac98` }], points: [{ x: -1, y: 0, label: r`-1`, side: 'left' }, { x: 2, y: 9, label: r`(2,9)`, side: 'right' }] },
        { x: [-1, 6], y: [-3, 6], curves: [{ f: x => (x === 2 ? NaN : 1 / (x - 2)), label: r`\tfrac1{x-2}`, at: 2.4, side: 'above' }], points: [{ x: 3, y: 1, label: r`(3,1)`, side: 'above' }, { x: 4, y: 0.5, label: r`\left(4,\tfrac12\right)`, side: 'above' }] },
      ],
    },
    {
      id: 'L3.s8',
      page: 104,
      title: r`חוקי הגבולות (אריתמטיקה של גבולות)`,
      body: r`<p><b>משפט 7:</b> אם $\lim_{x\to a}f(x)=L$ ו־$\lim_{x\to a}g(x)=M$ <b>קיימים</b>, ו־$c$ קבוע, אז</p>$$\lim(f\pm g)=L\pm M,\quad \lim(c\cdot f)=c\cdot L,\quad \lim(f\cdot g)=L\cdot M,\quad \lim\frac fg=\frac LM\ \ (M\ne0)$$<p><b>טענת עזר:</b> $\lim f=L\iff\lim(f-L)=0$.</p><p><b>מכאן מחשבים בהצבה</b> (טענות 8–12, משפטים 10–11):</p><ul><li>$\lim_{x\to a}(mx+n)=ma+n$, ו־$\lim[f(x)]^n=L^n$: למשל $\lim_{x\to2}(4x-5)^3=27$.</li><li><b>פולינום:</b> $\lim_{x\to a}P(x)=P(a)$. <b>פונקציה רציונלית</b> $\tfrac PQ$ עם $Q(a)\ne0$: $\lim\tfrac PQ=\tfrac{P(a)}{Q(a)}$.</li><li><b>שורש:</b> $\lim_{x\to a}\sqrt[n]{f(x)}=\sqrt[n]L$ <b>בתנאי שהביטויים מוגדרים</b>: ב־$n$ זוגי צריך $L>0$, או $f\ge0$ בסביבה נקובה. $\lim_{x\to0}\sqrt x$ <b>לא קיים</b>, כי $\sqrt x$ לא מוגדרת משמאל ל־$0$.</li></ul><p>כלומר הגבול של פונקציה אלגברית בנקודה <b>בתחום</b> (מוגדרת משני הצדדים) שווה לערך שלה: היא רציפה שם.</p><p><b>זהירות:</b> החוקים מדברים רק על גבולות ש<b>קיימים</b>. אם $\lim f$ או $\lim g$ לא קיים, החוק לא אומר כלום על $f+g$ או $f\cdot g$, והתשובה תלויה בפונקציות: $\tfrac{|x|}x+\left(-\tfrac{|x|}x\right)=0$ שואפת ל־$0$, ו־$0\cdot\sin\tfrac1x=0$ גם. (טענות 14–15, מתי בכל זאת אפשר להסיק שאין גבול, נלמדות בשיעור הבא.)</p>`,
    },
    {
      id: 'L3.s9',
      page: 110,
      title: r`כשההצבה נותנת $\tfrac00$, ומשפט 13`,
      body: r`<p>בנקודה שבה הפונקציה לא מוגדרת אי אפשר להציב. מפשטים ל־$x\ne a$ (הגבול לא תלוי בערך ב־$a$) ואז מציבים:</p>$$\lim_{x\to2}\frac{x^3-2x^2+3x-6}{x^2-4}=\lim_{x\to2}\frac{(x-2)(x^2+3)}{(x-2)(x+2)}=\frac74$$$$\lim_{x\to2}\frac{x^4-3x^3+8}{x^3-8}=\lim_{x\to2}\frac{(x-2)(x^3-x^2-2x-4)}{(x-2)(x^2+2x+4)}=-\frac13$$$$\lim_{x\to9}\frac{x-9}{\sqrt x-3}=\lim_{x\to9}\frac{(x-9)(\sqrt x+3)}{x-9}=6$$<p>הגורם $(x-a)$ יוצא תמיד: $a$ שורש של מונה ומכנה, ולכן $(x-a)$ מחלק את שניהם. בשורש ריבועי כופלים בצמוד, ובשורש שלישי משתמשים ב־$a^3-b^3=(a-b)(a^2+ab+b^2)$: $1-\sqrt[3]u=\dfrac{1-u}{1+\sqrt[3]u+\sqrt[3]{u^2}}$.</p><p><b>משפט 13 (שמירת סדר):</b> אם $f(x)\le g(x)$ בסביבה נקובה של $a$ ושני הגבולות קיימים, אז $\lim f\le\lim g$. למשל $x^2\le\sqrt x$ ב־$[0,1]$, ולכן $\lim_{x\to\frac14}x^2=\tfrac1{16}\le\tfrac12=\lim_{x\to\frac14}\sqrt x$.</p><graph/>`,
      graphs: [{ x: [-0.5, 1.5], y: [-0.5, 1.5], curves: [{ f: x => x * x, label: r`x^2`, at: 1.2, side: 'below' }, { f: x => (x < 0 ? NaN : Math.sqrt(x)), label: r`\sqrt x`, at: 1.3, side: 'below', tone: 'b' }], points: [{ x: 0.25, y: 0.0625, label: r`\tfrac1{16}`, side: 'below' }, { x: 0.25, y: 0.5, label: r`\tfrac12`, side: 'above' }] }],
    },
  ],
  techniques: [
    { id: 'L3.eps-delta', section: 'L3.s2', title: r`הוכחה לפי ההגדרה`, rule: r`"יהי $\varepsilon>0$ כלשהו נתון, ורוצים $\delta>0$ כך ש־$0<|x-x_0|<\delta\Rightarrow|f(x)-L|<\varepsilon$". מפשטים את $|f(x)-L|$ עד שיוצא הגורם $|x-x_0|$ (הוא תמיד יוצא: $x_0$ שורש), חוסמים $<k\delta\underset{\text{רוצים}}{\le}\varepsilon$, ובוחרים $\delta=\tfrac\varepsilon k$.` },
    { id: 'L3.delta-le-1', section: 'L3.s3', title: r`מגבילים $\delta\le1$ וחוסמים את הגורם השני`, rule: r`כשנשאר גורם שתלוי ב־$x$ (כמו $|x+a|$), מגבילים $\delta\le1$: אז $|x-x_0|<1$, ובאי־שוויון המשולש $|x|<|x_0|+1$, וממנו חסם $k$ לגורם. בוחרים $\delta=\min\left\{1,\tfrac\varepsilon k\right\}$.` },
    { id: 'L3.delta-denominator', section: 'L3.s4', title: r`מנה: מתרחקים מהאפס של המכנה`, rule: r`אם המכנה מתאפס ב־$x_1$, מגבילים את $\delta$ לחצי המרחק מ־$x_0$ ל־$x_1$ (או פחות), ומשם חוסמים $\tfrac1{|\text{מכנה}|}$ מלמעלה. כשהמכנה לא מתאפס בכלל (כמו $x^2+1\ge1$), חוסמים אותו ישר.` },
    { id: 'L3.no-limit', section: 'L3.s5', title: r`גבול לא קיים: $\varepsilon$ חצי מהפער`, rule: r`מניחים בשלילה $\lim f=L$. אם בכל סביבה נקובה יש נקודות עם ערך $A$ ונקודות עם ערך $B$, בוחרים $\varepsilon=\tfrac{|A-B|}2$; נקודה מכל סוג (כמו $x_0\pm\tfrac\delta2$, או רציונלי ואי־רציונלי) נותנת $|A-L|<\varepsilon$ וגם $|B-L|<\varepsilon$: שני קטעים זרים ל־$L$, סתירה.` },
    { id: 'L3.sign-keep', section: 'L3.s6', title: r`שמירת סימן`, rule: r`$\lim f=L>0$ (או $<0$) נותן סביבה נקובה שבה $f>0$ (או $<0$); בפרט $L\ne0$ נותן סביבה שבה $f\ne0$. ובכיוון השני: $f\ge0$ ליד $a$ והגבול קיים $\Rightarrow L\ge0$ (לא $L>0$: $x^2\to0$).` },
    { id: 'L3.bounded', section: 'L3.s7', title: r`חסומה בקטע? מהגרף`, rule: r`משרטטים את הפונקציה על הקטע: חסומה אם יש $M$ עם $|f(x)|\le M$ לכל $x$ בקטע. בקטע סופי שהפונקציה מוגדרת ורציפה בכולו (כולל הקצוות, אם הם בפנים): חסומה, והחסמים הם הקצוות והקדקוד. קרן אינסופית או אסימפטוטה אנכית בתוך הקטע או בקצה פתוח שלו: בודקים אם הערכים גדלים ללא חסם.` },
    { id: 'L3.zero-bounded', section: 'L3.s7', title: r`אפיסה כפול חסומה היא אפיסה`, rule: r`$f\to0$ ו־$|g|\le M$ בסביבה נקובה $\Rightarrow fg\to0$, גם כש־$\lim g$ לא קיים ($\sin\tfrac1x$). חסמים שימושיים: $|\sin|,|\cos|\le1$, $|\arctan|<\tfrac\pi2$, ובמכנה $|2+\cos x|\ge1$. חייבים שהגורם השני ישאף ל־$0$, לא רק יהיה סופי.` },
    { id: 'L3.laws', section: 'L3.s8', title: r`חוקי הגבולות: רק כשהגבולות קיימים`, rule: r`גבול של סכום, הפרש, מכפלה וקבוע כפול פונקציה הוא הסכום, ההפרש, המכפלה; מנה: מנת הגבולות כשגבול המכנה $\ne0$. כותבים ליד כל מעבר איזה חוק, ומוודאים שכל גבול שמפרקים אליו קיים.` },
    { id: 'L3.substitute', section: 'L3.s8', title: r`הצבה: פולינום, רציונלית, שורש`, rule: r`$\lim P(x)=P(a)$; $\lim\tfrac PQ=\tfrac{P(a)}{Q(a)}$ כש־$Q(a)\ne0$; $\lim\sqrt[n]{f}=\sqrt[n]{\lim f}$ כשהביטוי מוגדר בסביבה נקובה של $a$ (שורש זוגי: מה שמתחתיו חיובי משני הצדדים). מכנה $0$ ומונה $\ne0$: אין גבול סופי, "לא ניתן". שורש זוגי שמוגדר רק מצד אחד של $a$: "לא ניתן".` },
    { id: 'L3.counterexample', section: 'L3.s8', title: r`הוכח או הפרך: דוגמה נגדית`, rule: r`כשהחוקים לא חלים (אחד הגבולות לא קיים), טענה כללית מופרכת בדוגמה אחת. דוגמאות שעובדות: $f$ ו־$-f$ (הסכום $0$), $f\equiv0$ (המכפלה $0$), $\tfrac{|x|}x$, $\sin\tfrac1x$, $x$ ו־$\tfrac1x$ (המכפלה $1$). כשהגבולות קיימים, מוכיחים מהחוקים.` },
    { id: 'L3.cube-conjugate', section: 'L3.s9', title: r`צמוד לשורש שלישי`, rule: r`$a-b=\dfrac{a^3-b^3}{a^2+ab+b^2}$: כופלים מונה ומכנה ב־$a^2+ab+b^2$ ומקבלים $a^3-b^3$ בלי שורש. למשל $1-\sqrt[3]u=\dfrac{1-u}{1+\sqrt[3]u+\sqrt[3]{u^2}}$. ב־$\tfrac00$ הגורם $(x-a)$ יוצא אחר כך ומצמצמים.` },
  ],
};

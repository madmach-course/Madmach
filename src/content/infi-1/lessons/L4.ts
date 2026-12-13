import type { Lesson } from '../../types';
import { BOOK_PDF } from '../exercises/_shared';

const r = String.raw;

/*
 * Reconstructed, like lessons 1–3: lesson 4 has no PDF of its own, so the material is worked out from homework.md's table and
 * taken from the book's notes (`infi book 1.pdf`, PDF pages below): claims 14–15 and the sandwich theorem, which lesson 3 left for
 * this lecture (PDF 111–113), then one-sided limits (117–121), infinite limits at a finite point (122–128) and limits at infinity
 * (129–137). The table's last two rows assign the sheet "גבולות חד־צדדיים ואינסופיים" (printed 135–137), which needs all of them.
 * Each section lists in `practice` the homework it makes solvable. The notes' $\sqrt{x^3+5x-1}$ at $-\infty$ (PDF 137) is the radicand of
 * homework 6.14, so L4.s11 shows the same point on another root.
 * The style of the proofs follows the worked solutions in `data/infi-1/exercises/answers 1/` ("יהי M>0 כלשהו נתון ורוצים δ>0…").
 */

const sandwichSin = (x: number) => (x === 0 ? NaN : x * x * Math.sin(1 / x));
const piece4 = (x: number) => (x === 4 ? NaN : x > 4 ? Math.sqrt(x) + 1 : x / 4); // broken at 4, where the points show the values

export const L4: Lesson = {
  id: 'L4',
  n: 4,
  date: '2026-11-24',
  title: r`משפט הסנדוויץ', גבולות חד־צדדיים, גבולות אינסופיים וגבולות באינסוף`,
  teacher: r`ד"ר אושרית שטוסל`,
  subtitle: r`שוחזר מהחוברת ומשיעורי הבית, בסגנון ההוכחות של הפתרונות מהשנים הקודמות`,
  pdf: BOOK_PDF,
  sections: [
    {
      id: 'L4.s1',
      page: 111,
      title: r`טענות 14 ו־15: גבול ועוד פונקציה בלי גבול`,
      takeaway: r`
        <p>תהיינה $f$ ו־$g$ מוגדרות בסביבה של $x=a$, פרט אולי ב־$a$ עצמה.</p>
        <div class="stmt"><div class="k">טענה 14</div><p>אם $\lim_{x\to a}f(x)$ קיים וסופי ו־$\lim_{x\to a}g(x)$ <b>לא</b> קיים, אז גם $\lim_{x\to a}\big(f(x)\pm g(x)\big)$ לא קיים.</p></div>
        <div class="stmt"><div class="k">טענה 15</div><p>אם $\lim_{x\to a}f(x)$ קיים, סופי <b>ושונה מ־$0$</b>, ו־$\lim_{x\to a}g(x)$ לא קיים, אז גם $\lim_{x\to a}\big(f(x)\cdot g(x)\big)$ לא קיים.</p></div>
      `,
      body: r`
        <h4>הוכחת טענה 14</h4>
        <p>נניח בשלילה שקיים $\lim(f+g)$. כיוון ש־$\lim f$ קיים, לפי חוקי הגבולות קיים גם הגבול של ההפרש:</p>$$\lim_{x\to a}\big(f(x)+g(x)\big)-\lim_{x\to a}f(x)=\lim_{x\to a}\big[(f(x)+g(x))-f(x)\big]=\lim_{x\to a}g(x)$$<p>כלומר $\lim g$ קיים, בסתירה לנתון.</p>
        <h4>דוגמה לטענה 14</h4>
        <p>$\lim_{x\to0}\left(x^3+\sin\tfrac1x\right)$ לא קיים: ליד $0$ הגרף ממשיך להתנדנד בין $-1$ ל־$1$.</p><graph/>
        <h4>הוכחת טענה 15</h4>
        <p>נניח בשלילה שקיים $\lim(fg)$. כיוון ש־$\lim f\ne0$, לפי חוקי הגבולות קיים $\lim\tfrac1f=\tfrac1{\lim f}$, ולכן קיים גם הגבול של המכפלה $fg\cdot\tfrac1f=g$. סתירה.</p>
        <h4>דוגמה לטענה 15</h4>
        <p>$\lim_{x\to1}x^2D(x)$ לא קיים ($D$ פונקציית דיריכלה), כי $\lim_{x\to1}x^2=1\ne0$: ליד $1$ הערכים הרציונליים קרובים ל־$1$, והאי־רציונליים נותנים $0$.</p><graph/>
        <h4>למה התנאי $\ne0$ הכרחי</h4>
        <p>$x\to0$ ו־$\sin\tfrac1x$ בלי גבול, ובכל זאת $x\sin\tfrac1x\to0$ (אפיסה כפול חסומה): הגרף כלוא בין $-|x|$ ל־$|x|$.</p><graph/>
      `,
      graphs: [
        { x: [-1, 1], y: [-2, 2], stretch: true, curves: [{ f: x => (x === 0 ? NaN : x ** 3 + Math.sin(1 / x)), label: r`x^3+\sin\tfrac1x`, at: -0.6, side: 'below' }] },
        { x: [-2, 3], y: [-1, 4], curves: [{ f: x => x * x, label: r`x^2\ (x\in\mathbb Q)`, at: 1.5, side: 'below' }, { f: () => 0, label: r`0\ (x\notin\mathbb Q)`, at: 1.6, side: 'above', tone: 'b' }], vlines: [{ x: 1, label: r`x=1` }] },
        { x: [-0.5, 0.5], y: [-0.5, 0.5], stretch: true, curves: [{ f: x => (x === 0 ? NaN : x * Math.sin(1 / x)), label: r`x\sin\tfrac1x`, at: 0.3, side: 'below' }, { f: x => Math.abs(x), label: r`|x|`, at: -0.35, side: 'above', tone: 'b' }, { f: x => -Math.abs(x), label: r`-|x|`, at: 0.35, side: 'above', tone: 'b' }] },
      ],
      practice: ['E7016'],
    },
    {
      id: 'L4.s2',
      page: 112,
      title: r`משפט 16: משפט הסנדוויץ'`,
      takeaway: r`
        <div class="stmt"><div class="k">משפט 16 (הסנדוויץ')</div><p>אם בקטע פתוח שמכיל את $x=a$ מתקיים $f(x)\le h(x)\le g(x)$ לכל $x$ (פרט אולי ב־$a$ עצמה), ואם $\lim_{x\to a}f(x)=\lim_{x\to a}g(x)=L$, אז $\lim_{x\to a}h(x)=L$.</p></div>
      `,
      body: r`
        <h4>הציור</h4>
        <p>$h$ כלואה בין $f$ ל־$g$, ושתיהן נפגשות בגובה $L$ כש־$x\to a$: ל־$h$ אין לאן ללכת.</p><graph/>
        <h4>הוכחה</h4>
        <p>יהי $\varepsilon>0$. קיים $\delta_1$ שבו $L-\varepsilon<f(x)<L+\varepsilon$, ו<b>לאותו</b> $\varepsilon$ קיים $\delta_2$ שבו $L-\varepsilon<g(x)<L+\varepsilon$. עם $\delta=\min\{\delta_1,\delta_2\}$:</p>$$L-\varepsilon<f(x)\le h(x)\le g(x)<L+\varepsilon\iff|h(x)-L|<\varepsilon$$
        <h4>למה שמירת סדר לא מספיקה</h4>
        <p>משפט 13 (שמירת סדר) דורש שהגבול של $h$ <b>קיים</b>, והסנדוויץ' מוכיח שהוא קיים.</p>
        <h4>דוגמה 1</h4>
        <p>$f(x)=x^2$ לרציונלי ו־$-x^2$ לאי־רציונלי. לכל $x$: $-x^2\le f(x)\le x^2$, ושני הצדדים שואפים ל־$0$, ולכן $\lim_{x\to0}f(x)=0$. (אפשר גם: $f=x^2\cdot g$ עם $g=\pm1$ חסומה, אפיסה כפול חסומה.)</p><graph/>
        <h4>דוגמה 2</h4>
        <p>$\lim_{x\to0}x^2\sin\tfrac1x=0$. לכל $x\ne0$: $-1\le\sin\tfrac1x\le1$, וכופלים ב־$x^2>0$:</p>$$-x^2\le x^2\sin\tfrac1x\le x^2,\qquad\lim_{x\to0}(-x^2)=\lim_{x\to0}x^2=0$$<graph/>
        <p><b>הערה:</b> אותה דרך לא עובדת ל־$x\sin\tfrac1x$ בכפל ב־$x$, כי $x$ מחליף סימן ב־$0$ והאי־שוויון מתהפך בצד אחד. שם חוסמים ב־$\pm|x|$, או משתמשים באפיסה כפול חסומה.</p>
      `,
      graphs: [
        { x: [-0.5, 5], y: [-0.5, 4.5], curves: [{ f: x => 2 + 0.3 * (x - 2) ** 2 * Math.sin(3 * x), label: r`h`, at: 4.35, side: 'below' }, { f: x => 2 + 0.4 * (x - 2) ** 2, label: r`g`, at: 0.1, side: 'above', tone: 'b' }, { f: x => 2 - 0.35 * (x - 2) ** 2, label: r`f`, at: 3.8, side: 'above', tone: 'b' }], lines: [{ y: 2 }], vlines: [{ x: 2, label: r`a` }], points: [{ x: 2, y: 2 }, { x: 0, y: 2, label: r`L`, side: 'left' }] },
        { x: [-2, 2], y: [-2, 2], curves: [{ f: x => x * x, label: r`x^2\ (x\in\mathbb Q)`, at: 0.8, side: 'below' }, { f: x => -x * x, label: r`-x^2\ (x\notin\mathbb Q)`, at: 0.8, side: 'above', tone: 'b' }] },
        { x: [-0.3, 0.3], y: [-0.1, 0.1], curves: [{ f: sandwichSin, label: r`x^2\sin\tfrac1x`, at: 0.25, side: 'below' }, { f: x => x * x, label: r`x^2`, at: -0.25, side: 'above', tone: 'b' }, { f: x => -x * x, label: r`-x^2`, at: -0.25, side: 'below', tone: 'b' }] },
      ],
      practice: ['E7017', 'E7018', 'E7019'],
    },
    {
      id: 'L4.s3',
      page: 117,
      title: r`גבולות חד־צדדיים: ההגדרה`,
      takeaway: r`
        <div class="stmt"><div class="k">הגדרה: גבול מימין</div><p>$\lim_{x\to a^+}f(x)=L$ אם לכל $\varepsilon>0$ קיים $\delta>0$ כך שלכל $x$ המקיים $a<x<a+\delta$ מתקיים $|f(x)-L|<\varepsilon$.</p></div>
        <div class="stmt"><div class="k">הגדרה: גבול משמאל</div><p>$\lim_{x\to a^-}f(x)=L$: אותו דבר עם $a-\delta<x<a$.</p></div>
        <div class="stmt"><div class="k">טענה</div><p>$\lim_{x\to0^+}\sqrt[n]x=0$.</p></div>
      `,
      body: r`
        <h4>דוגמה 1: פונקציה עם גבול שונה מכל צד</h4>
        <p>ל־$f(x)=\begin{cases}\sqrt x+1,&x\ge4\\\tfrac14x,&x<4\end{cases}$ אין גבול ב־$4$: מימין הערכים מתקרבים ל־$3$ ומשמאל ל־$1$. אבל כל צד לחוד מתנהג יפה: $\lim_{x\to4^-}f(x)=1$ ו־$\lim_{x\to4^+}f(x)=3$.</p><graph/>
        <p><b>לפי ההגדרה, משמאל:</b> $4-\delta<x<4$ נותן $|x-4|=4-x$, ולכן</p>$$\left\vert\tfrac14x-1\right\vert=\frac{4-x}4<\frac\delta4\underset{\text{רוצים}}{\le}\varepsilon\ \Rightarrow\ \delta=4\varepsilon$$
        <p><b>מימין</b> כופלים בצמוד: $|\sqrt x+1-3|=\left\vert\sqrt x-2\right\vert=\dfrac{x-4}{\sqrt x+2}<\dfrac\delta2\le\varepsilon$, ולכן $\delta=2\varepsilon$.</p>
        <h4>הוכחת הטענה</h4>
        <p>ל־$0<x<\delta$: $\sqrt[n]x<\sqrt[n]\delta\le\varepsilon$, ולכן $\delta=\varepsilon^n$. משמאל ל־$0$ שורש זוגי לא מוגדר, ולכן הטענה היא על הגבול מימין.</p><graph/>
        <h4>דוגמה 2</h4>
        <p>$\lim_{x\to2^+}\sqrt{x^2-4}=0$. מימין ל־$2$: $\sqrt{x^2-4}=\sqrt{x-2}\cdot\sqrt{x+2}$, ו־$0<x-2<\delta$ נותן $\sqrt{x-2}<\sqrt\delta$. מגבילים $\delta\le1$: $x+2<5$. לכן $\sqrt{x^2-4}<\sqrt{5\delta}\le\varepsilon$, כלומר $\delta=\min\left\{1,\tfrac{\varepsilon^2}5\right\}$. (משמאל ל־$-2$ באותה דרך: $\sqrt{2-x}\cdot\sqrt{-(x+2)}$.)</p><graph/>
      `,
      graphs: [
        { x: [-1, 9], y: [-1, 5], curves: [{ f: piece4, label: r`f`, at: 7, side: 'above' }], points: [{ x: 4, y: 3, label: r`(4,3)`, side: 'above' }, { x: 4, y: 1, label: r`(4,1)`, side: 'below', open: true }] },
        { x: [-1, 5], y: [-0.5, 2.5], curves: [{ f: x => (x < 0 ? NaN : Math.sqrt(x)), label: r`\sqrt x`, at: 3.5, side: 'above' }, { f: x => (x < 0 ? NaN : x ** 0.25), label: r`\sqrt[4]x`, at: 3.5, side: 'below', tone: 'b' }], points: [{ x: 0, y: 0 }] },
        { x: [-5, 5], y: [-1, 5], curves: [{ f: x => (x * x < 4 ? NaN : Math.sqrt(x * x - 4)), label: r`\sqrt{x^2-4}`, at: 2.8, side: 'below' }], points: [{ x: 2, y: 0, label: r`2`, side: 'below' }, { x: -2, y: 0, label: r`-2`, side: 'below' }] },
      ],
      practice: ['E8005', 'E8006', 'E8011'],
    },
    {
      id: 'L4.s4',
      page: 120,
      title: r`הגבול קיים אם ורק אם שני הצדדים שווים`,
      takeaway: r`
        <div class="stmt"><div class="k">משפט 1</div><p>$\lim_{x\to a}f(x)=L$ אם ורק אם $\lim_{x\to a^+}f(x)=\lim_{x\to a^-}f(x)=L$.</p><p>כך מוכיחים שגבול <b>לא</b> קיים בלי $\varepsilon$: מחשבים כל צד עם הענף שלו, ומראים שהם שונים.</p></div>
        <div class="stmt"><div class="k">משפט 2</div><p>כל המשפטים והטענות על גבולות דו־צדדיים תקפים גם לחד־צדדיים, בתנאי שהביטויים מוגדרים: גבול של קבוע ושל $x$, שמירת סימן, חוקי הגבולות, שורש וסנדוויץ' חד־צדדי.</p></div>
        <div class="stmt"><div class="k">שימו לב: שורש זוגי</div><p>$\lim_{x\to a^+}f(x)>0$ מבטיח שהשורש מוגדר מימין. אבל $\lim_{x\to a^+}f(x)=0$ לא מספיק.</p></div>
      `,
      body: r`
        <h4>דוגמאות למשפט 1: גבול שלא קיים</h4>
        <p>ב־$f$ מהסעיף הקודם $\lim_{x\to4^+}=3\ne1=\lim_{x\to4^-}$, ולכן $\lim_{x\to4}f$ לא קיים.</p>
        <p>ב־$\tfrac{|x|}x$ סביב $0$: מימין $1$, משמאל $-1$.</p><graph/>
        <h4>דוגמאות לשורש זוגי כשהגבול $0$</h4>
        <p>$\lim_{x\to0^+}(-x)=0$, ו־$\sqrt{-x}$ לא מוגדרת מימין ל־$0$.</p><graph/>
        <p>$\lim_{x\to5}\sqrt{25-x^2}$: משמאל $0$, ומימין הביטוי לא מוגדר.</p><graph/>
      `,
      graphs: [
        { x: [-4, 4], y: [-2, 2], curves: [{ f: x => (x === 0 ? NaN : Math.sign(x)), label: r`\tfrac{|x|}x`, at: 2, side: 'above' }], points: [{ x: 0, y: 1, label: r`1`, side: 'left', open: true }, { x: 0, y: -1, label: r`-1`, side: 'right', open: true }] },
        { x: [-5, 3], y: [-1, 3], curves: [{ f: x => (x > 0 ? NaN : Math.sqrt(-x)), label: r`\sqrt{-x}`, at: -3, side: 'above' }], points: [{ x: 0, y: 0 }] },
        { x: [-7, 7], y: [-1, 6], curves: [{ f: x => (x * x > 25 ? NaN : Math.sqrt(25 - x * x)), label: r`\sqrt{25-x^2}`, at: 3, side: 'above' }], points: [{ x: 5, y: 0, label: r`5`, side: 'below' }, { x: -5, y: 0, label: r`-5`, side: 'below' }] },
      ],
      practice: ['E8000', 'E8001', 'E8002', 'E8003', 'E8004', 'E7020'],
    },
    {
      id: 'L4.s5',
      page: 122,
      title: r`גבול אינסופי בנקודה סופית`,
      takeaway: r`
        <div class="stmt"><div class="k">הגדרה: $\lim_{x\to a}f(x)=\infty$</div><p>לכל $M>0$ קיים $\delta>0$ כך שלכל $x$ המקיים $0<|x-a|<\delta$ מתקיים $f(x)>M$.</p></div>
        <div class="stmt"><div class="k">הגדרה: $\lim_{x\to a}f(x)=-\infty$</div><p>לכל $M<0$ קיים $\delta>0$ כך ש־$0<|x-a|<\delta\Rightarrow f(x)<M$.</p></div>
        <div class="stmt"><div class="k">גבול במובן הרחב</div><p>כשאומרים "הגבול קיים" מתכוונים לגבול סופי. $\lim f=\infty$ פירושו שהגבול לא קיים, אבל יש לו גבול <b>במובן הרחב</b>.</p></div>
        <div class="stmt"><div class="k">משפט</div><p>אם $\lim_{x\to a}f(x)=\infty$ אז $\lim_{x\to a}\tfrac1{f(x)}=0$.</p></div>
      `,
      body: r`
        <h4>דוגמה 1</h4>
        <p>$\tfrac1{x^2}$ גדלה ללא גבול כש־$x\to0$, מאיזה כיוון שלא יהיה: $\lim_{x\to0}\tfrac1{x^2}=\infty$. יהי $M>0$: $\tfrac1{x^2}>M\iff x^2<\tfrac1M\iff|x|<\tfrac1{\sqrt M}$, ולכן $\delta=\tfrac1{\sqrt M}$.</p><graph/>
        <h4>דוגמה 2</h4>
        <p>$\lim_{x\to1}\tfrac{-1}{(x-1)^2}=-\infty$. יהי $M<0$: $\tfrac{-1}{(x-1)^2}<M\iff\tfrac1{(x-1)^2}>-M>0\iff|x-1|<\sqrt{-\tfrac1M}$, ולכן $\delta=\sqrt{-\tfrac1M}$.</p><graph/>
        <h4>דוגמה 3</h4>
        <p>$\lim_{x\to0}\tfrac{x-2}{x^2}=-\infty$. $\tfrac{x-2}{x^2}<M\iff\tfrac{2-x}{x^2}>-M$. מגבילים $\delta\le1$: אז $2-x>1$, וגם $\tfrac1{x^2}>\tfrac1{\delta^2}$, ולכן $\tfrac{2-x}{x^2}>\tfrac1{\delta^2}\underset{\text{רוצים}}{\ge}-M$, כלומר $\delta=\min\left\{1,\sqrt{-\tfrac1M}\right\}$. (בשלושת הציורים $|M|=4$, ולכן $\delta=\tfrac12$.)</p><graph/>
        <h4>הוכחת המשפט</h4>
        <p>לוקחים $M=\tfrac1\varepsilon$ בהגדרה: $f(x)>\tfrac1\varepsilon$ נותן $0<\tfrac1{f(x)}<\varepsilon$.</p>
      `,
      graphs: [
        { x: [-3, 3], y: [-0.5, 6], curves: [{ f: x => (x === 0 ? NaN : 1 / (x * x)), label: r`\tfrac1{x^2}`, at: 1.2, side: 'above' }], lines: [{ y: 4, label: r`M` }], points: [{ x: -0.5, y: 0, label: r`-\delta`, side: 'below' }, { x: 0.5, y: 0, label: r`\delta`, side: 'below' }] },
        { x: [-3, 5], y: [-6, 1], curves: [{ f: x => (x === 1 ? NaN : -1 / (x - 1) ** 2), label: r`\tfrac{-1}{(x-1)^2}`, at: 2, side: 'below' }], lines: [{ y: -4, label: r`M` }], vlines: [{ x: 1, label: r`x=1` }], points: [{ x: 0.5, y: 0, label: r`1-\delta`, side: 'above' }, { x: 1.5, y: 0, label: r`1+\delta`, side: 'above' }] },
        { x: [-4, 5], y: [-6, 1], curves: [{ f: x => (x === 0 ? NaN : (x - 2) / (x * x)), label: r`\tfrac{x-2}{x^2}`, at: 0.9, side: 'below' }], lines: [{ y: -4, label: r`M` }], points: [{ x: -0.5, y: 0, label: r`-\delta`, side: 'above' }, { x: 0.5, y: 0, label: r`\delta`, side: 'above' }] },
      ],
      practice: ['E8013', 'E8014'],
    },
    {
      id: 'L4.s6',
      page: 124,
      title: r`גבולות אינסופיים חד־צדדיים ואסימפטוטה אנכית`,
      takeaway: r`
        <div class="stmt"><div class="k">הגדרה: גבול אינסופי חד־צדדי</div><p>$\lim_{x\to a^+}f(x)=\infty$ אם לכל $M>0$ קיים $\delta>0$ כך ש־$a<x<a+\delta\Rightarrow f(x)>M$; ובאותה דרך $-\infty$ (עם $M<0$ ו־$f(x)<M$) ומשמאל (עם $a-\delta<x<a$).</p></div>
        <div class="stmt"><div class="k">הגדרה: אסימפטוטה אנכית</div><p>הישר $x=a$ הוא <b>אסימפטוטה אנכית</b> של $f$ אם לפחות אחד מהגבולות $\lim_{x\to a^\pm}f(x)$ הוא $\infty$ או $-\infty$.</p></div>
        <div class="stmt"><div class="k">שימו לב</div><p>אפס של המכנה הוא רק מועמד: אם אחרי צמצום הגבול סופי, אין שם אסימפטוטה.</p></div>
      `,
      body: r`
        <h4>דוגמאות לגבול חד־צדדי</h4>
        <p>$\lim_{x\to0^+}\tfrac1x=\infty$: מימין ל־$0$ הענף עולה ללא גבול.</p><graph/>
        <p>$\lim_{x\to1^-}\tfrac1{1-x}=\infty$: משמאל ל־$1$ הענף עולה ללא גבול.</p><graph/>
        <p>$\lim_{x\to2^-}\tfrac1{x-2}=-\infty$: משמאל ל־$2$ הענף יורד ללא גבול.</p><graph/>
        <p>$\lim_{x\to2^+}\tfrac2{2-x}=-\infty$: מימין ל־$2$ הענף יורד ללא גבול.</p><graph/>
        <h4>דוגמה לפי ההגדרה</h4>
        <p>$\lim_{x\to1^+}\tfrac1{x^2-1}=\infty$. יהי $M>0$. $1<x<1+\delta$ נותן $0<x-1<\delta$, כלומר $\tfrac1{x-1}>\tfrac1\delta$. מגבילים $\delta\le1$: $2<x+1<3$, ולכן $\tfrac1{x+1}>\tfrac13$. יחד:</p>$$\frac1{x^2-1}=\frac1{x-1}\cdot\frac1{x+1}>\frac1\delta\cdot\frac13=\frac1{3\delta}\underset{\text{רוצים}}{\ge}M\ \Rightarrow\ \delta=\min\left\{1,\tfrac1{3M}\right\}$$<p>בציור $M=1$, ולכן $\delta=\tfrac13$: בכל הקטע הירוק הגרף מעל הקו $y=M$.</p><graph/>
        <h4>דוגמאות לאסימפטוטה אנכית</h4>
        <p>$x=3$ אסימפטוטה אנכית של $\tfrac1{x-3}$: $\lim_{x\to3^+}=\left(\tfrac1{0^+}\right)=\infty$ ו־$\lim_{x\to3^-}=\left(\tfrac1{0^-}\right)=-\infty$.</p><graph/>
        <p>$x=1$ אסימפטוטה אנכית של $\tfrac2{(x-1)^4}$: משני הצדדים $\left(\tfrac2{0^+}\right)=\infty$.</p><graph/>
        <p>ל־$\tfrac{x^2-1}{x-1}$ <b>אין</b> אסימפטוטה אנכית ב־$1$, כי אחרי צמצום $\lim_{x\to1}(x+1)=2$: הגרף הוא הישר $y=x+1$ עם חור ב־$(1,2)$.</p><graph/>
      `,
      graphs: [
        { x: [-5, 5], y: [-3, 4], curves: [{ f: x => (x === 0 ? NaN : 1 / x), label: r`\tfrac1x`, at: 0.5, side: 'above' }] },
        { x: [-4, 6], y: [-3, 4], curves: [{ f: x => (x === 1 ? NaN : 1 / (1 - x)), label: r`\tfrac1{1-x}`, at: 2, side: 'below' }], vlines: [{ x: 1, label: r`x=1` }] },
        { x: [-3, 7], y: [-4, 3], curves: [{ f: x => (x === 2 ? NaN : 1 / (x - 2)), label: r`\tfrac1{x-2}`, at: 2.5, side: 'above' }], vlines: [{ x: 2, label: r`x=2` }] },
        { x: [-3, 7], y: [-4, 3], curves: [{ f: x => (x === 2 ? NaN : 2 / (2 - x)), label: r`\tfrac2{2-x}`, at: 3.2, side: 'below' }], vlines: [{ x: 2, label: r`x=2` }] },
        {
          // only the side the limit is about; M = 1 gives δ = min{1, 1/(3M)} = 1/3
          x: [-1, 5], y: [-1, 4],
          curves: [{ f: x => (x > 1 ? 1 / (x * x - 1) : NaN), label: r`\tfrac1{x^2-1}`, at: 1.2, side: 'above' }],
          lines: [{ y: 1, label: r`M` }],
          vlines: [{ x: 1, label: r`x=1` }],
          marks: [{ from: 1, to: 4 / 3, label: r`(1,1+\delta)` }],
        },
        { x: [-2, 8], y: [-4, 4], curves: [{ f: x => (x === 3 ? NaN : 1 / (x - 3)), label: r`\tfrac1{x-3}`, at: 3.5, side: 'above' }], vlines: [{ x: 3, label: r`x=3` }] },
        { x: [-4, 6], y: [-1, 6], curves: [{ f: x => (x === 1 ? NaN : 2 / (x - 1) ** 4), label: r`\tfrac2{(x-1)^4}`, at: 2, side: 'above' }], vlines: [{ x: 1, label: r`x=1` }] },
        { x: [-4, 6], y: [-2, 5], curves: [{ f: x => (x === 1 ? NaN : x + 1), label: r`\tfrac{x^2-1}{x-1}`, at: 2.5, side: 'below' }], points: [{ x: 1, y: 2, label: r`(1,2)`, side: 'left', open: true }] },
      ],
      practice: ['E8012'],
    },
    {
      id: 'L4.s7',
      page: 126,
      title: r`מספר חלקי אפס: $\tfrac c{0^+}$ ו־$\tfrac c{0^-}$`,
      takeaway: r`
        <div class="stmt"><div class="k">כלל: $\tfrac c0$</div><p>כש־$\lim f=0$ ו־$c\ne0$, הביטוי $\tfrac cf$ הוא מהסוג $\tfrac c0$. אם המכנה שומר על סימן קבוע ליד הנקודה, הגבול הוא $\infty$ כשהסימנים של המונה והמכנה שווים, ו־$-\infty$ כשהם מנוגדים:</p>$$\frac c{0^+}=\begin{cases}\infty,&c>0\\-\infty,&c<0\end{cases}\qquad\frac c{0^-}=\begin{cases}-\infty,&c>0\\\infty,&c<0\end{cases}$$<p>$0^+$ פירושו שהמכנה שואף ל־$0$ ונשאר חיובי.</p></div>
        <div class="stmt"><div class="k">ואם גם המונה מתאפס</div><p>מצמצמים קודם, ורק אז קובעים סימן.</p></div>
      `,
      body: r`
        <h4>דוגמה 1: חזקה זוגית במכנה</h4>
        <p>חזקה זוגית חיובית משני הצדדים, ולכן שני הענפים הולכים לאותו כיוון. $\lim_{x\to0}\tfrac{2x+1}{x^2}=\left(\tfrac1{0^+}\right)=\infty$:</p><graph/>
        <p>ו־$\lim_{x\to1}\tfrac{x-2}{(x-1)^2}=\left(\tfrac{-1}{0^+}\right)=-\infty$:</p><graph/>
        <h4>דוגמה 2: סימן שונה מכל צד</h4>
        <p>$\lim_{x\to1}\tfrac{4-x^2}{x^2+2x-3}$ היא $\left(\tfrac30\right)$. מפרקים את המכנה ל־$(x-1)(x+3)$ וקובעים סימן מכל צד:</p>$$\lim_{x\to1^+}\frac{4-x^2}{(x-1)(x+3)}=\left(\frac3{0^+\cdot4}\right)=\infty,\qquad\lim_{x\to1^-}\frac{4-x^2}{(x-1)(x+3)}=\left(\frac3{0^-\cdot4}\right)=-\infty$$<p>לכן $x=1$ אסימפטוטה אנכית, ו־$\lim_{x\to1}$ לא קיים אפילו לא במובן הרחב. ב־$-3$: מימין $\left(\tfrac{-5}{-4\cdot0^+}\right)=\infty$, משמאל $\left(\tfrac{-5}{-4\cdot0^-}\right)=-\infty$.</p><graph/>
        <h4>דוגמה 3: גם המונה מתאפס</h4>
        <p>$\dfrac{x^2-1}{x^3+x^2-5x+3}=\dfrac{(x-1)(x+1)}{(x-1)^2(x+3)}=\dfrac{x+1}{(x-1)(x+3)}$, ואז ב־$1$: מימין $\left(\tfrac2{0^+\cdot4}\right)=\infty$, משמאל $-\infty$.</p><graph/>
      `,
      graphs: [
        { x: [-5, 5], y: [-2, 5], curves: [{ f: x => (x === 0 ? NaN : (2 * x + 1) / (x * x)), label: r`\tfrac{2x+1}{x^2}`, at: 1, side: 'above' }] },
        { x: [-4, 6], y: [-6, 1], curves: [{ f: x => (x === 1 ? NaN : (x - 2) / (x - 1) ** 2), label: r`\tfrac{x-2}{(x-1)^2}`, at: 1.5, side: 'below' }], vlines: [{ x: 1, label: r`x=1` }] },
        { x: [-7, 5], y: [-6, 6], curves: [{ f: x => (x === 1 || x === -3 ? NaN : (4 - x * x) / ((x - 1) * (x + 3))), label: r`\tfrac{4-x^2}{x^2+2x-3}`, at: 1.4, side: 'above' }], vlines: [{ x: 1, label: r`x=1` }, { x: -3, label: r`x=-3` }] },
        { x: [-7, 5], y: [-4, 4], curves: [{ f: x => (x === 1 || x === -3 ? NaN : (x + 1) / ((x - 1) * (x + 3))), label: r`\tfrac{x^2-1}{x^3+x^2-5x+3}`, at: 1.4, side: 'above' }], vlines: [{ x: 1, label: r`x=1` }, { x: -3, label: r`x=-3` }] },
      ],
      practice: ['E8007', 'E8008', 'E8009'],
    },
    {
      id: 'L4.s8',
      page: 127,
      title: r`חשבון עם $\infty$, וביטויים לא מוגדרים`,
      takeaway: r`
        <div class="stmt"><div class="k">מה מוגדר</div><p>חוקי הגבולות תקפים גם לגבולות אינסופיים, בתנאי שהביטוי שמתקבל מוגדר:</p>$$\infty+\infty=\infty,\quad-\infty-\infty=-\infty,\quad\infty\cdot\infty=\infty,\quad(-\infty)\cdot\infty=-\infty,\quad\infty\pm c=\infty$$$$c\cdot\infty=\begin{cases}\infty,&c>0\\-\infty,&c<0\end{cases}\qquad\infty^n=\infty,\qquad(-\infty)^n=\begin{cases}\infty,&n\text{ זוגי}\\-\infty,&n\text{ אי־זוגי}\end{cases}$$</div>
        <div class="stmt"><div class="k">מה לא מוגדר</div><p>$\dfrac{\pm\infty}{\pm\infty}$, $0\cdot(\pm\infty)$, $\infty-\infty$, $1^{\pm\infty}$, $\infty^0$. התשובה תלויה בפונקציות, ולכן משנים צורה (מכנה משותף, צמצום, צמוד) ורק אז מחשבים.</p></div>
        <div class="stmt"><div class="k">סנדוויץ' אינסופי</div><p>אם $f(x)\ge g(x)$ ב־$(a,b)$ ו־$\lim_{x\to a^+}g(x)=\infty$, אז גם $\lim_{x\to a^+}f(x)=\infty$; ואם $\lim_{x\to a^+}f(x)=-\infty$ אז $\lim_{x\to a^+}g(x)=-\infty$. מספיק לחסום מצד אחד.</p></div>
      `,
      body: r`
        <h4>דוגמאות לביטויים מוגדרים</h4>
        <p>$\lim_{x\to0}\left[\tfrac1{x^2}+\tfrac1{x^4}\right]=\infty+\infty=\infty$.</p><graph/>
        <p>$\lim_{x\to1^-}\tfrac1{(x-1)^5}=(-\infty)^5=-\infty$.</p><graph/>
        <h4>רעיון ההוכחה</h4>
        <p>ב־$\infty+\infty$ לוקחים $\tfrac M2$ לכל אחד, וב־$\infty\cdot\infty$ לוקחים $\sqrt M$.</p>
        <h4>דוגמאות לביטויים לא מוגדרים</h4>
        $$\lim_{x\to0}\left[\frac1{x^4}-\frac1{x^2}\right]=\lim_{x\to0}\frac{1-x^2}{x^4}=\left(\frac1{0^+}\right)=\infty,\qquad\lim_{x\to0}\left[\frac1{x^2}-\frac1{x^2}\right]=0$$<graph/>$$\lim_{x\to0}x\cdot\frac1{x^3}=\infty,\qquad\lim_{x\to0}x^2\cdot\frac1{x^2}=1,\qquad\lim_{x\to0}x^3\cdot\frac1{x^2}=0$$<p>אותה צורה $\infty-\infty$ או $0\cdot\infty$ נתנה כל פעם תשובה אחרת. בציור שלוש המכפלות מהסוג $0\cdot\infty$:</p><graph/>
      `,
      graphs: [
        { x: [-4, 4], y: [-1, 5], curves: [{ f: x => (x === 0 ? NaN : 1 / x ** 2 + 1 / x ** 4), label: r`\tfrac1{x^2}+\tfrac1{x^4}`, at: 1, side: 'above' }] },
        { x: [-4, 6], y: [-4, 4], curves: [{ f: x => (x === 1 ? NaN : 1 / (x - 1) ** 5), label: r`\tfrac1{(x-1)^5}`, at: 1.85, side: 'above' }], vlines: [{ x: 1, label: r`x=1` }] },
        { x: [-4, 4], y: [-1, 5], curves: [{ f: x => (x === 0 ? NaN : 1 / x ** 4 - 1 / x ** 2), label: r`\tfrac1{x^4}-\tfrac1{x^2}`, at: 0.7, side: 'above' }] },
        { x: [-4, 4], y: [-2, 5], curves: [{ f: x => (x === 0 ? NaN : 1 / (x * x)), label: r`x\cdot\tfrac1{x^3}`, at: 0.6, side: 'above' }, { f: x => (x === 0 ? NaN : 1), label: r`x^2\cdot\tfrac1{x^2}`, at: -3.8, side: 'above', tone: 'b' }, { f: x => (x === 0 ? NaN : x), label: r`x^3\cdot\tfrac1{x^2}`, at: 2, side: 'below', tone: 'in' }], points: [{ x: 0, y: 1, tone: 'b', open: true }, { x: 0, y: 0, tone: 'in', open: true }] },
      ],
    },
    {
      id: 'L4.s9',
      page: 129,
      title: r`גבולות סופיים באינסוף ואסימפטוטה אופקית`,
      takeaway: r`
        <div class="stmt"><div class="k">הגדרה: גבול ב־$\infty$</div><p>$\lim_{x\to\infty}f(x)=L$ אם לכל $\varepsilon>0$ קיים $M>0$ כך שלכל $x>M$ מתקיים $|f(x)-L|<\varepsilon$.</p></div>
        <div class="stmt"><div class="k">הגדרה: גבול ב־$-\infty$</div><p>$\lim_{x\to-\infty}f(x)=L$ אם לכל $\varepsilon>0$ קיים $M<0$ כך שלכל $x<M$ מתקיים $|f(x)-L|<\varepsilon$.</p></div>
        <div class="stmt"><div class="k">הגדרה: אסימפטוטה אופקית</div><p>הישר $y=L$ הוא <b>אסימפטוטה אופקית</b> ב־$\infty$ (או ב־$-\infty$) אם $\lim_{x\to\infty}f(x)=L$ (או $\lim_{x\to-\infty}f(x)=L$).</p></div>
        <div class="stmt"><div class="k">משפט</div><p>לכל $k>0$ רציונלי ו־$c$ ממשי: $\lim_{x\to\pm\infty}\dfrac c{x^k}=0$ (ב־$-\infty$ בתנאי ש־$x^k$ מוגדר).</p></div>
        <div class="stmt"><div class="k">סנדוויץ' באינסוף</div><p>אם קיים $a>0$ כך ש־$f(x)\le h(x)\le g(x)$ לכל $x>a$, ו־$\lim_{x\to\infty}f=\lim_{x\to\infty}g=L$, אז $\lim_{x\to\infty}h=L$.</p></div>
      `,
      body: r`
        <h4>דוגמה 1</h4>
        <p>$f(x)=2+\tfrac1x$ מתקרבת ל־$2$ ככל ש־$x$ גדל, וגם ככל ש־$x$ קטן: $\lim_{x\to\infty}f(x)=\lim_{x\to-\infty}f(x)=2$.</p><graph/>
        <h4>דוגמה 2</h4>
        <p>$\lim_{x\to\infty}\tfrac1{x^2+1}=0$. $\tfrac1{x^2+1}<\varepsilon\iff x^2>\tfrac1\varepsilon-1$, ובהנחה $\varepsilon<1$ ו־$x>0$: $M=\sqrt{\tfrac1\varepsilon-1}$. (בציור $\varepsilon=0.2$, ולכן $M=2$.)</p><graph/>
        <h4>דוגמה 3</h4>
        <p>$\lim_{x\to\pm\infty}\tfrac{2x}{3x+1}=\tfrac23$. $\left\vert\tfrac{2x}{3x+1}-\tfrac23\right\vert=\dfrac2{3|3x+1|}<\varepsilon\iff|3x+1|>\tfrac2{3\varepsilon}$. ב־$\infty$ מספיק $3x+1>\tfrac2{3\varepsilon}$, כלומר $M=\tfrac{2-3\varepsilon}{9\varepsilon}$ (עם $\varepsilon<\tfrac23$); ב־$-\infty$ מספיק $3x+1<-\tfrac2{3\varepsilon}$, כלומר $M=\tfrac{-3\varepsilon-2}{9\varepsilon}$. לכן $y=\tfrac23$ אסימפטוטה אופקית בשני הכיוונים.</p><graph/>
        <h4>הוכחת המשפט ודוגמאות</h4>
        <p>בהוכחה $M=\sqrt[k]{\tfrac{|c|}\varepsilon}$. למשל $\lim_{x\to\infty}\tfrac{-3}{\sqrt x}=0$, $\lim_{x\to-\infty}\tfrac2{x^5}=0$.</p><graph/>
        <h4>הציור לסנדוויץ' באינסוף</h4>
        <p>מספיק ש־$h$ כלואה בין $f$ ל־$g$ מ־$a$ והלאה; מה שקורה לפני $a$ לא משנה לגבול ב־$\infty$.</p><graph/>
      `,
      graphs: [
        { x: [-10, 10], y: [-2, 6], curves: [{ f: x => (x === 0 ? NaN : 2 + 1 / x), label: r`2+\tfrac1x`, at: 0.6, side: 'above' }], lines: [{ y: 2, label: r`y=2`, side: 'below' }] },
        { x: [-6, 6], y: [-0.3, 1.3], stretch: true, curves: [{ f: x => 1 / (x * x + 1), label: r`\tfrac1{x^2+1}`, at: 0.7, side: 'above' }], lines: [{ y: 0.2, label: r`\varepsilon` }], marks: [{ from: 2, to: Infinity, label: r`x>M` }] },
        { x: [-8, 8], y: [-1, 2.5], stretch: true, curves: [{ f: x => (2 * x) / (3 * x + 1), label: r`\tfrac{2x}{3x+1}`, at: 2, side: 'below' }], lines: [{ y: 2 / 3, label: r`y=\tfrac23` }], vlines: [{ x: -1 / 3 }] },
        { x: [-6, 8], y: [-4, 4], curves: [{ f: x => (x <= 0 ? NaN : -3 / Math.sqrt(x)), label: r`\tfrac{-3}{\sqrt x}`, at: 2, side: 'below' }, { f: x => (x === 0 ? NaN : 2 / x ** 5), label: r`\tfrac2{x^5}`, at: 1, side: 'above', tone: 'b' }] },
        { x: [0, 12], y: [0, 5], curves: [{ f: x => 2 + (1.4 * Math.cos(1.6 * x) + 2.5 * Math.exp(-1.5 * x)) / (1 + 0.5 * x), label: r`h`, at: 0.4, side: 'above' }, { f: x => 2 + 2 / (1 + 0.5 * x), label: r`g`, at: 5, side: 'above', tone: 'b' }, { f: x => 2 - 2 / (1 + 0.5 * x), label: r`f`, at: 5, side: 'below', tone: 'b' }], lines: [{ y: 2 }], vlines: [{ x: 2, label: r`a` }], points: [{ x: 0, y: 2, label: r`L`, side: 'left' }] },
      ],
      practice: ['E8010', 'E8015', 'E8016', 'E8017', 'E8029', 'E8030'],
    },
    {
      id: 'L4.s10',
      page: 132,
      title: r`פונקציה רציונלית ומנה של שורשים באינסוף`,
      takeaway: r`
        <div class="stmt"><div class="k">פונקציה רציונלית ב־$\pm\infty$</div><p><b>מחלקים מונה ומכנה ב־$x$ בחזקה הגבוהה ביותר של המכנה</b>, ונעזרים ב־$\tfrac c{x^r}\to0$.</p></div>
        <div class="stmt"><div class="k">מנה של שורשי פולינומים</div><p>מוציאים מהמונה ומהמכנה את החזקה הגבוהה של $x$ כגורם משותף. מתחת לשורש ריבועי יוצא $\sqrt{x^2}=|x|$, ולכן הסימן תלוי בכיוון. בשורש <b>אי־זוגי</b> אין ערך מוחלט: $\sqrt[3]{x^3}=x$ גם ל־$x<0$.</p></div>
      `,
      body: r`
        <h4>דוגמאות לפונקציה רציונלית</h4>
        $$\lim_{x\to\infty}\frac{-2x^4+4x^3-x}{3x^4-6x^2+1}=\lim_{x\to\infty}\frac{-2+\frac4x-\frac1{x^3}}{3-\frac6{x^2}+\frac1{x^4}}=-\frac23$$<graph/>$$\lim_{x\to-\infty}\frac{2x^3-5x+1}{4x^4+7x-9}=\lim_{x\to-\infty}\frac{\frac2x-\frac5{x^3}+\frac1{x^4}}{4+\frac7{x^3}-\frac9{x^4}}=0$$<graph/>
        <h4>דוגמאות למנה של שורשים</h4>
        $$\lim_{x\to\infty}\frac{2x-3}{\sqrt{x^2-5x+1}+4x}=\lim_{x\to\infty}\frac{x\left(2-\frac3x\right)}{|x|\sqrt{1-\frac5x+\frac1{x^2}}+4x}=\frac25\qquad(x\to\infty\Rightarrow|x|=x)$$<graph/>$$\lim_{x\to-\infty}\frac{3x+5}{\sqrt{x^2-7x+2}}=\lim_{x\to-\infty}\frac{x\left(3+\frac5x\right)}{-x\sqrt{1-\frac7x+\frac2{x^2}}}=\frac3{-1}=-3\qquad(x\to-\infty\Rightarrow|x|=-x)$$<graph/>
      `,
      graphs: [
        { x: [0, 16], y: [-2, 2], stretch: true, curves: [{ f: x => (-2 * x ** 4 + 4 * x ** 3 - x) / (3 * x ** 4 - 6 * x * x + 1), label: r`f`, at: 1.6, side: 'above' }], lines: [{ y: -2 / 3, label: r`y=-\tfrac23`, side: 'below' }] },
        { x: [-12, 3], y: [-2, 2], stretch: true, curves: [{ f: x => (2 * x ** 3 - 5 * x + 1) / (4 * x ** 4 + 7 * x - 9), label: r`f`, at: -6, side: 'below' }] },
        { x: [0, 30], y: [-0.2, 0.8], stretch: true, curves: [{ f: x => (x * x - 5 * x + 1 < 0 ? NaN : (2 * x - 3) / (Math.sqrt(x * x - 5 * x + 1) + 4 * x)), label: r`f`, at: 12, side: 'below' }], lines: [{ y: 0.4, label: r`y=\tfrac25` }] },
        { x: [-60, 3], y: [-4, 3], stretch: true, curves: [{ f: x => (x * x - 7 * x + 2 <= 0 ? NaN : (3 * x + 5) / Math.sqrt(x * x - 7 * x + 2)), label: r`f`, at: -20, side: 'above' }], lines: [{ y: -3, label: r`y=-3`, side: 'below' }] },
      ],
      practice: ['E8020', 'E8022', 'E8023', 'E8027', 'E8028'],
    },
    {
      id: 'L4.s11',
      page: 133,
      title: r`גבולות אינסופיים באינסוף, פולינומים, וסיכום לפונקציה רציונלית`,
      takeaway: r`
        <div class="stmt"><div class="k">הגדרה: גבול אינסופי באינסוף</div><ul><li>$\lim_{x\to\infty}f(x)=\infty$ אם לכל $M>0$ קיים $N>0$ כך שלכל $x>N$ מתקיים $f(x)>M$.</li><li>$\lim_{x\to-\infty}f(x)=\infty$: לכל $M>0$ קיים $N<0$ כך ש־$x<N\Rightarrow f(x)>M$.</li><li>$-\infty$ באותה דרך, עם $M<0$ ו־$f(x)<M$.</li></ul></div>
        <div class="stmt"><div class="k">טענה: חזקות</div><p>$\lim_{x\to\infty}x^n=\infty$, ו־$\lim_{x\to-\infty}x^n$ הוא $\infty$ ל־$n$ זוגי ו־$-\infty$ לאי־זוגי.</p></div>
        <div class="stmt"><div class="k">פולינום שואף כמו האיבר המוביל שלו</div>$$\lim_{x\to\pm\infty}P(x)=\lim_{x\to\pm\infty}a_nx^n$$</div>
        <div class="stmt"><div class="k">סיכום: פונקציה רציונלית $\dfrac{a_nx^n+\dots}{b_kx^k+\dots}$ ב־$\pm\infty$</div><p>מחלקים ב־$x^k$:</p><ol><li>$n>k$: $\pm\infty$, לפי הסימן של $\tfrac{a_n}{b_k}x^{n-k}$.</li><li>$n<k$: $0$.</li><li>$n=k$: $\tfrac{a_n}{b_k}$, המנה של המקדמים המובילים.</li></ol></div>
        <div class="stmt"><div class="k">$\infty-\infty$ עם שורש</div><p>כופלים ומחלקים בצמוד.</p></div>
        <div class="stmt"><div class="k">סנדוויץ' אינסופי באינסוף</div><p>אם $f(x)\ge g(x)$ לכל $x>a$ ו־$\lim_{x\to\infty}g=\infty$, אז $\lim_{x\to\infty}f=\infty$ (ובדומה ל־$-\infty$).</p></div>
      `,
      body: r`
        <h4>מה יכול לקרות כש־$x\to\infty$</h4>
        <p>הפונקציה מתקרבת ל־$L$ (כאן $L=1$):</p><graph/>
        <p>או גדלה ללא הגבלה ($\infty$), או קטנה ללא הגבלה ($-\infty$). $x^3$ עושה את הראשון ב־$\infty$ ואת השני ב־$-\infty$:</p><graph/>
        <p>או אף אחד מאלה: $\sin x$ מתנדנדת בין $-1$ ל־$1$, ואין לה גבול באינסוף.</p><graph/>
        <h4>דוגמאות להגדרה</h4>
        <p>$\lim_{x\to\infty}x^2=\infty$ עם $N=\sqrt M$, וב־$-\infty$ עם $N=-\sqrt M$.</p><graph/>
        <p>$-x^2$ שואפת ב־$\infty$ ל־$-\infty$, עם $N=\sqrt{-M}$, וב־$-\infty$ עם $N=-\sqrt{-M}$.</p><graph/>
        <h4>הוכחה ודוגמאות לחזקות</h4>
        <p>בהוכחה $N=\sqrt[n]M$. כך $\lim_{x\to-\infty}\sqrt[3]{x^5}=-\infty$ ו־$\lim_{x\to-\infty}\sqrt[3]{x^4}=\infty$.</p><graph/>
        <p>ו־$\lim_{x\to-\infty}\sqrt{x^5}$ לא קיים: $\sqrt{x^5}$ לא מוגדרת שם.</p><graph/>
        <h4>דוגמאות לפולינום</h4>
        <p>ב־$\lim_{x\to\infty}(2x^3-5x^2+1)$ יש $\infty-\infty$. מוציאים את האיבר המוביל: $2x^3\left(1-\tfrac5{2x}+\tfrac1{2x^3}\right)\to\infty\cdot1$.</p><graph/>
        <p>$\lim_{x\to-\infty}(-2x^5-7x^3+4x-2)=\lim_{x\to-\infty}(-2x^5)=\infty$.</p><graph/>
        <h4>דוגמה ל־$\infty-\infty$ עם שורש</h4>
        $$\lim_{x\to\infty}\left(\sqrt{x^2+2x-1}-x\right)=\lim_{x\to\infty}\frac{2x-1}{\sqrt{x^2+2x-1}+x}=\lim_{x\to\infty}\frac{x\left(2-\frac1x\right)}{x\left(\sqrt{1+\frac2x-\frac1{x^2}}+1\right)}=\frac22=1$$<graph/>
        <h4>דוגמה לשורש שלא מוגדר</h4>
        <p>(לא מהחוברת) $\lim_{x\to\infty}\sqrt{7-2x^3}$ לא קיים, כי $7-2x^3\to-\infty$ ואין קרן $(a,\infty)$ שבה השורש מוגדר.</p><graph/>
        <h4>הציור לסנדוויץ' אינסופי באינסוף</h4>
        <p>מ־$a$ והלאה $f$ מעל $g$, ו־$g$ דוחפת אותה ל־$\infty$.</p><graph/>
      `,
      graphs: [
        { x: [-8, 8], y: [-0.4, 1.4], stretch: true, curves: [{ f: x => (x * x + 1) / (x * x + 3), label: r`f`, at: 1.5, side: 'below' }], lines: [{ y: 1, label: r`y=L` }] },
        { x: [-3, 3], y: [-12, 12], stretch: true, curves: [{ f: x => x ** 3, label: r`x^3`, at: 1.7, side: 'below' }] },
        { x: [-13, 13], y: [-1.6, 1.6], stretch: true, curves: [{ f: Math.sin, label: r`\sin x`, at: 1.9, side: 'above' }], lines: [{ y: 1 }, { y: -1 }] },
        { x: [-4, 4], y: [-1, 10], stretch: true, curves: [{ f: x => x * x, label: r`x^2`, at: 2.8, side: 'below' }], lines: [{ y: 6, label: r`M`, side: 'below' }], vlines: [{ x: Math.sqrt(6), label: r`N=\sqrt M` }, { x: -Math.sqrt(6), label: r`N=-\sqrt M` }] },
        { x: [-4, 4], y: [-10, 1], stretch: true, curves: [{ f: x => -x * x, label: r`-x^2`, at: 1.4, side: 'above' }], lines: [{ y: -6, label: r`M` }], vlines: [{ x: Math.sqrt(6), label: r`N=\sqrt{-M}` }, { x: -Math.sqrt(6), label: r`N=-\sqrt{-M}` }] },
        { x: [-4, 4], y: [-6, 6], stretch: true, curves: [{ f: x => Math.cbrt(x ** 5), label: r`\sqrt[3]{x^5}`, at: -2, side: 'below' }, { f: x => Math.cbrt(x ** 4), label: r`\sqrt[3]{x^4}`, at: -2, side: 'above', tone: 'b' }] },
        { x: [-4, 4], y: [-1, 8], stretch: true, curves: [{ f: x => (x < 0 ? NaN : Math.sqrt(x ** 5)), label: r`\sqrt{x^5}`, at: 1.8, side: 'below' }], points: [{ x: 0, y: 0 }] },
        { x: [-4, 10], y: [-300, 1500], stretch: true, curves: [{ f: x => 2 * x ** 3 - 5 * x * x + 1, label: r`2x^3-5x^2+1`, at: 6.6, side: 'below' }, { f: x => 2 * x ** 3, label: '', at: 8, tone: 'b' }], points: [{ x: 7.6, y: 2 * 7.6 ** 3, label: r`2x^3`, side: 'left', tone: 'b' }] },
        { x: [-4, 3], y: [-600, 2400], stretch: true, curves: [{ f: x => -2 * x ** 5 - 7 * x ** 3 + 4 * x - 2, label: r`-2x^5-7x^3+4x-2`, at: -3.2, side: 'above' }, { f: x => -2 * x ** 5, label: '', at: -3, tone: 'b' }], points: [{ x: -3, y: 486, label: r`-2x^5`, side: 'left', tone: 'b' }] },
        { x: [0, 14], y: [-0.5, 1.5], stretch: true, curves: [{ f: x => (x * x + 2 * x - 1 < 0 ? NaN : Math.sqrt(x * x + 2 * x - 1) - x), label: r`\sqrt{x^2+2x-1}-x`, at: 3, side: 'below' }], lines: [{ y: 1, label: r`y=1` }] },
        { x: [-4, 4], y: [-1, 10], stretch: true, curves: [{ f: x => (7 - 2 * x ** 3 < 0 ? NaN : Math.sqrt(7 - 2 * x ** 3)), label: r`\sqrt{7-2x^3}`, at: -2, side: 'above' }], points: [{ x: Math.cbrt(3.5), y: 0 }] },
        { x: [0, 5], y: [0, 10], stretch: true, curves: [{ f: x => x ** 3 / 4 + 0.5, label: '', at: 3 }, { f: x => x * x / 3 + 0.6, label: r`g`, at: 4, side: 'below', tone: 'b' }], vlines: [{ x: 2, label: r`a` }], points: [{ x: 3, y: 7.25, label: r`f`, side: 'left', tone: 'a' }] },
      ],
      practice: ['E8018', 'E8019', 'E8021', 'E8024', 'E8025', 'E8026'],
    },
  ],
  techniques: [
    { id: 'L4.no-limit-laws', section: 'L4.s1', title: r`גבול כפול פונקציה בלי גבול`, rule: r`$\lim f$ קיים ו־$\lim g$ לא קיים $\Rightarrow$ $\lim(f\pm g)$ לא קיים. $\lim f$ קיים <b>ושונה מ־$0$</b> ו־$\lim g$ לא קיים $\Rightarrow$ $\lim(fg)$ לא קיים. בהוכחה מניחים בשלילה שהגבול קיים ומחלצים את $g$ בחוקי הגבולות. כש־$\lim f=0$ הטענה לא חלה: בודקים אפיסה כפול חסומה.` },
    { id: 'L4.sandwich', section: 'L4.s2', title: r`משפט הסנדוויץ'`, rule: r`חוסמים $f(x)\le h(x)\le g(x)$ בסביבה נקובה, כך ש־$\lim f=\lim g=L$; אז $\lim h=L$. חסמים נפוצים: $-1\le\sin,\cos\le1$ כפול גורם חיובי, $0\le h\le$ (מונה)/(חסם תחתון של המכנה), ו־$0$ או $x^2$ לפונקציה שמוגדרת אחרת ברציונליים. כופלים אי־שוויון רק בגורם שסימנו ידוע.` },
    { id: 'L4.one-sided-def', section: 'L4.s3', title: r`גבול חד־צדדי לפי ההגדרה`, rule: r`כמו הגדרת הגבול, אבל רק $a<x<a+\delta$ (מימין) או $a-\delta<x<a$ (משמאל). שם $|x-a|$ ידוע: $x-a$ מימין ו־$a-x$ משמאל, ולכן מורידים ערכים מוחלטים ומוציאים שורש: $\sqrt{x-a}<\sqrt\delta\underset{\text{רוצים}}{\le}\varepsilon$ נותן $\delta=\varepsilon^2$. גורם נוסף חוסמים אחרי $\delta\le1$.` },
    { id: 'L4.one-sided', section: 'L4.s4', title: r`גבול קיים אם ורק אם שני הצדדים שווים`, rule: r`בנקודת פיצול (ענפים, $|\ \cdot\ |$ שמתאפס, $[x]$ בשלם, מכנה שמתאפס) מחשבים כל צד עם הנוסחה של אותו צד. שווים: זה הגבול. שונים, או צד אחד שהפונקציה לא מוגדרת בו: הגבול לא קיים. ב־$[x]$ ליד שלם $n$: מימין $[x]=n$, משמאל $[x]=n-1$.` },
    { id: 'L4.infinite-def', section: 'L4.s5', title: r`גבול אינסופי לפי ההגדרה`, rule: r`"יהי $M>0$ כלשהו נתון ורוצים $\delta>0$ כך ש־$0<|x-a|<\delta\Rightarrow f(x)>M$" (ב־$-\infty$: $M<0$ ו־$f(x)<M$, ועוברים ל־$-f>-M>0$). חוסמים את $f$ <b>מלמטה</b> בביטוי ב־$\delta$: $\tfrac1{|x-a|}>\tfrac1\delta$, גורם נוסף אחרי $\delta\le1$. "רוצים" $\ge M$ ומבודדים את $\delta$.` },
    { id: 'L4.vertical-asymptote', section: 'L4.s6', title: r`אסימפטוטה אנכית`, rule: r`המועמדים: נקודות שבהן הפונקציה לא מוגדרת (אפס של המכנה, קצה של תחום). לכל מועמד מחשבים גבול חד־צדדי: אם אחד מהם $\pm\infty$, זו אסימפטוטה אנכית. אם אחרי צמצום הגבול סופי, אין אסימפטוטה שם.` },
    { id: 'L4.c-over-zero', section: 'L4.s7', title: r`מספר חלקי אפס: הסימן מכריע`, rule: r`מונה $\to c\ne0$, מכנה $\to0$: מפרקים את המכנה לגורמים וקובעים את הסימן של כל גורם מכל צד ($x-a$ הוא $0^+$ מימין ו־$0^-$ משמאל; חזקה זוגית $0^+$ משני הצדדים). סימנים שווים: $\infty$, מנוגדים: $-\infty$. אם גם המונה $\to0$, מצמצמים קודם.` },
    { id: 'L4.inf-arith', section: 'L4.s8', title: r`חשבון עם $\infty$: מה מוגדר`, rule: r`$\infty+\infty=\infty$, $-\infty-\infty=-\infty$, $c\cdot\infty=\pm\infty$ לפי הסימן של $c\ne0$, $\infty\cdot\infty=\infty$. לא מוגדרים: $\infty-\infty$, $0\cdot\infty$, $\tfrac\infty\infty$, $1^\infty$, $\infty^0$. בצורה לא מוגדרת לא מציבים: משנים צורה (מכנה משותף, צמוד, חזקה גבוהה) ומחשבים שוב.` },
    { id: 'L4.at-infinity-def', section: 'L4.s9', title: r`גבול באינסוף לפי ההגדרה`, rule: r`"יהי $\varepsilon>0$ ורוצים $M>0$ כך ש־$x>M\Rightarrow|f(x)-L|<\varepsilon$" (ב־$-\infty$: $M<0$ ו־$x<M$). מפשטים את $|f(x)-L|$ ל־$\tfrac c{|\text{ביטוי}|}$, חוסמים את המכנה מלמטה בעזרת $x>M$, ו"רוצים" $\le\varepsilon$. לגבול $\pm\infty$ באינסוף: לכל $M$ מוצאים $N$, ובשורש של $x^2$ יש שני פתרונות, $x>\sqrt{\cdot}$ או $x<-\sqrt{\cdot}$: לוקחים את זה שבכיוון.` },
    { id: 'L4.horizontal-asymptote', section: 'L4.s9', title: r`אסימפטוטה אופקית`, rule: r`מחשבים $\lim_{x\to\infty}f$ ו־$\lim_{x\to-\infty}f$ בנפרד. גבול סופי $L$ נותן אסימפטוטה $y=L$ באותו כיוון. בפונקציה רציונלית שני הכיוונים שווים; עם $\sqrt{x^2}=|x|$ הם יכולים להיות שונים.` },
    { id: 'L4.highest-power', section: 'L4.s10', title: r`באינסוף: מחלקים בחזקה הגבוהה של המכנה`, rule: r`מחלקים מונה ומכנה ב־$x^k$, החזקה הגבוהה של המכנה, ו־$\tfrac c{x^r}\to0$. עם שורשים מוציאים את $x$ מתוך השורש: $\sqrt{x^2(\dots)}=|x|\sqrt{\dots}$, ו־$|x|=x$ ב־$\infty$ אבל $|x|=-x$ ב־$-\infty$. שורש אי־זוגי שומר על הסימן. פולינום שואף כמו האיבר המוביל שלו.` },
  ],
};

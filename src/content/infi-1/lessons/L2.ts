import type { Lesson } from '../../types';
import { BOOK_PDF } from '../exercises/_shared';

const r = String.raw;

/*
 * A short cheat sheet, not a transcript. Lesson 2 has no PDF of its own (like lesson 1), so the material is worked out from
 * homework.md's table and taken from the book's notes (`infi book 1.pdf`, PDF pages below): operations and composition of
 * functions (PDF 57–61), inverse functions (66–71), the inverse trigonometric functions (73–76), and the intuitive limit (83–86,
 * which the teacher said to solve after the next lecture). Which examples were on the board is unknown. The exercises still carry
 * generic solutions, so the sections carry no `refs`.
 */
export const L2: Lesson = {
  id: 'L2',
  n: 2,
  date: '2026-11-10',
  title: r`פעולות והרכבת פונקציות, פונקציות הפוכות, טריגונומטריות הפוכות ומושג הגבול`,
  teacher: r`ד"ר אושרית שטוסל`,
  subtitle: r`סיכום קצר להצבה ליד התרגילים, משוחזר מהחוברת ומשיעורי הבית`,
  pdf: BOOK_PDF,
  sections: [
    {
      id: 'L2.s1',
      page: 57,
      title: r`פעולות על פונקציות`,
      body: r`<p>$(f\pm g)(x)=f(x)\pm g(x)$, $(f\cdot g)(x)=f(x)g(x)$, $\left(\tfrac fg\right)(x)=\tfrac{f(x)}{g(x)}$.</p><ul><li><b>התחום</b> הוא <b>החיתוך</b> של שני התחומים, ובמנה גם $g(x)\ne0$.</li><li>$f^n(x)=\big(f(x)\big)^n$, למשל $\sin^2x=(\sin x)^2$. זה לא הרכבה.</li><li>השוויון $f\cdot g=h$ דורש גם <b>אותו תחום</b>: $\sqrt x\cdot\sqrt x$ מוגדרת רק ל־$x\ge0$ ולכן אינה $x$.</li></ul>`,
    },
    {
      id: 'L2.s2',
      page: 58,
      title: r`הרכבת פונקציות`,
      body: r`<p>$(g\circ f)(x)=g\big(f(x)\big)$: קודם $f$, אחר כך $g$. אפשר להרכיב רק כש<b>תמונת $f$ מוכלת בתחום של $g$</b>, ואז $g\circ f$ מוגדרת על התחום של $f$.</p><p>בדרך כלל $g\circ f\ne f\circ g$: עבור $f=x+2$ ו־$g=4x^2-3$, $g\circ f=4(x+2)^2-3$ אבל $f\circ g=4x^2-1$.</p><p><b>לבדוק אם אפשר $g\circ f$:</b> מוצאים את $\operatorname{Im}f$ (מבודדים $x$ כמו בשיעור 1) ובודקים הכלה בתחום $g$. אם אין הכלה, אפשר לצמצם את התחום: כך $\sqrt{\,3-x\,}$ מרכיבה את $\sqrt{\ }$ על $3-x$ רק על $x\le3$.</p><p><b>הפוך (פירוק):</b> לכתוב $h=f\circ g$ בוחרים בפנים את החלק "הפנימי": $h=\sqrt{2x^2-x+1}$ היא $f(x)=\sqrt x$ על $g=2x^2-x+1$.</p><p><b>זוגיות והרכבה:</b> אם $g$ זוגית אז $f\circ g$ זוגית. הרכבה של לינאריות היא לינארית.</p>`,
    },
    {
      id: 'L2.s3',
      page: 66,
      title: r`פונקציה הפיכה והפונקציה ההפוכה`,
      body: r`<p>$f:A\to B$ <b>הפיכה</b> אם ורק אם היא <b>חח"ע ועל $B$</b>. ההפוכה $f^{-1}:B\to A$:</p>$$y=f(x)\iff x=f^{-1}(y),\qquad f^{-1}\circ f=I_A,\quad f\circ f^{-1}=I_B$$<p>$f^{-1}(x)$ <b>אינו</b> $\tfrac1{f(x)}$. אם $f(x)=2x+1$ אז $f^{-1}(x)=\tfrac{x-1}2$.</p><p><b>למצוא את $f^{-1}$:</b></p><ol><li>מוכיחים חח"ע: $f(x_1)=f(x_2)\Rightarrow x_1=x_2$.</li><li>מוצאים את התמונה (מבודדים $x$ לפי $y$, ובודקים שה־$x$ בתחום) ובודקים שהיא שווה לטווח, אחרת מצמצמים את הטווח לתמונה.</li><li>$x=g(y)$ הוא $f^{-1}(y)$. התחום של $f^{-1}$ הוא התמונה של $f$, והטווח שלה הוא התחום של $f$.</li></ol><p>דוגמה: $f(x)=\tfrac{2-x}{x-1}$ על $x\ne1$ הפיכה על $\mathbb R\setminus\{-1\}$, וההפוכה $f^{-1}(y)=\tfrac{2+y}{y+1}$. פרבולה הפיכה רק כשהתחום מצומצם לצד אחד של הקדקוד ($x\ge-\tfrac b{2a}$ או $x\le-\tfrac b{2a}$) והטווח הוא התמונה.</p><p><b>פונקציה מונוטונית</b> (עולה או יורדת בכל התחום) היא חח"ע, ולכן הפיכה על התמונה שלה. ($\tfrac1x$ יורדת בכל קרן אבל לא מונוטונית על תחום הקיום כולו.)</p>`,
    },
    {
      id: 'L2.s4',
      page: 69,
      title: r`הגרף של ההפוכה`,
      body: r`<p>אם $(a,b)$ על הגרף של $f$ אז $(b,a)$ על הגרף של $f^{-1}$. לכן הגרף של $f^{-1}$ הוא <b>השיקוף של הגרף של $f$ ביחס לישר $y=x$</b>. התחום והתמונה מתחלפים.</p><graph/><p>בדוגמה $f(x)=-\sqrt{x-1}$ על $x\ge1$: התמונה $y\le0$, וההפוכה $f^{-1}(y)=y^2+1$ על $y\le0$.</p>`,
      graphs: [{ x: [-3, 5], y: [-3, 5], curves: [{ f: x => (x >= 1 ? -Math.sqrt(x - 1) : NaN), label: r`f(x)=-\sqrt{x-1}`, at: 4, side: 'below' }, { f: x => (x <= 0 ? x * x + 1 : NaN), label: r`f^{-1}`, at: -1.6, side: 'above', tone: 'b' }, { f: x => x, label: r`y=x`, at: 4.2, side: 'above', tone: 'in' }] }],
    },
    {
      id: 'L2.s5',
      page: 73,
      title: r`הטריגונומטריות ההפוכות`,
      body: r`<p>סינוס וחברותיה מחזוריות ולכן לא חח"ע. לכן מצמצמים לקטע שבו הן מונוטוניות ועל התמונה, וההפוכה מוגדרת עליו:</p>$$\begin{array}{lll}\arcsin:[-1,1]\to\left[-\tfrac\pi2,\tfrac\pi2\right]&&\arccos:[-1,1]\to[0,\pi]\\[2pt]\arctan:\mathbb R\to\left(-\tfrac\pi2,\tfrac\pi2\right)&&\operatorname{arccot}:\mathbb R\to(0,\pi)\end{array}$$<p>הטווח הוא חלק מההגדרה, והוא מה שקובע את התשובה: $y=\arcsin x\iff x=\sin y$ <b>ו־$y\in\left[-\tfrac\pi2,\tfrac\pi2\right]$</b>. למשל $\arcsin\tfrac12=\tfrac\pi6$ ולא $\tfrac{5\pi}6$.</p><graph/><p><b>הרכבה ואיפוס:</b></p>$$\sin(\arcsin x)=x\ \ (|x|\le1),\qquad \arcsin(\sin x)=x\ \ \left(-\tfrac\pi2\le x\le\tfrac\pi2\right)$$<p>ובדומה $\arccos(\cos x)=x$ ל־$0\le x\le\pi$ ו־$\arctan(\tan x)=x$ ל־$|x|<\tfrac\pi2$. <b>מחוץ לקטע</b> מחזירים את הזווית לקטע בעזרת זהות, כך $\arcsin\left(\sin\tfrac{2\pi}3\right)=\arcsin\left(\sin\tfrac\pi3\right)=\tfrac\pi3$.</p><p><b>זהויות שצריך להכיר:</b></p>$$\arcsin x+\arccos x=\tfrac\pi2,\qquad \arctan x+\operatorname{arccot}x=\tfrac\pi2$$$$\cos(\arcsin x)=\sqrt{1-x^2},\qquad \cos(\arctan x)=\tfrac1{\sqrt{x^2+1}}$$<p>את השתיים האחרונות מוכיחים כך: מסמנים $y=\arcsin x$, אז $\sin y=x$, $\cos y=\pm\sqrt{1-x^2}$, ו־$\cos y\ge0$ כי $y\in\left[-\tfrac\pi2,\tfrac\pi2\right]$ ולכן בוחרים את הפלוס. <b>בשיטה הזו</b> מוצאים כל ערך כמו $\tan\left(\arcsin\tfrac13\right)$: מסמנים זווית, ומוצאים את שאר הפונקציות לפי הסימן בקטע.</p><p><b>תחום ההגדרה:</b> $\arcsin\big(h(x)\big)$ דורש $-1\le h(x)\le1$.</p>`,
      graphs: [{ x: [-2, 2], y: [-2, 2], curves: [{ f: x => (Math.abs(x) <= Math.PI / 2 ? Math.sin(x) : NaN), label: r`\sin x`, at: 1, side: 'below' }, { f: x => (Math.abs(x) <= 1 ? Math.asin(x) : NaN), label: r`\arcsin x`, at: -0.8, side: 'above', tone: 'b' }, { f: x => x, label: r`y=x`, at: 1.7, side: 'above', tone: 'in' }] }],
    },
    {
      id: 'L2.s6',
      page: 82,
      title: r`מושג הגבול (אינטואיטיבי)`,
      body: r`<p>$\lim_{x\to x_0}f(x)=L$: כש־$x$ מתקרב ל־$x_0$ (<b>משני הצדדים, בכל דרך</b>) ערכי $f(x)$ מתקרבים ל־$L$ היחיד.</p><ul><li>$f(x_0)$ <b>לא משנה</b> ואפילו לא חייבת להיות מוגדרת: $\tfrac{x^2-1}{x-1}=x+1$ ל־$x\ne1$, ולכן הגבול ב־1 הוא 2, ובגרף "חור" ב־$(1,2)$.</li><li>צריך להיות מוגדרת משני צדי $x_0$.</li></ul><p><b>גבולות חד־צדדיים:</b> $x\to x_0^+$ (מימין) ו־$x\to x_0^-$ (משמאל). הגבול <b>קיים אם ורק אם שני החד־צדדיים קיימים ושווים</b>. אם שונים, אין גבול: $\lim_{x\to0}\tfrac{|x|}x$ שווה $1$ מימין ו־$-1$ משמאל.</p><p><b>אינסוף:</b> $\lim_{x\to0^+}\tfrac1x=\infty$ ו־$\lim_{x\to0^-}\tfrac1x=-\infty$, אז אין גבול. $\lim_{x\to0}\tfrac1{x^2}=\infty$ משני הצדדים. $\infty$ אינו מספר, ו"הגבול הוא $\infty$" אומר שהערכים גדלים ללא חסם.</p><graph/><p><b>איך מחשבים בלי הגדרה:</b> משרטטים את הפונקציה ($|x|$ מפרקים לקטעים) ומתבוננים באיזה גובה הענף מגיע משמאל ומימין. אם יש ביטוי עם שורש, כופלים בצמוד: $\tfrac x{\sqrt{x+4}-2}=\sqrt{x+4}+2\to4$.</p><p>ההגדרה המדויקת ($\varepsilon$, $\delta$) נלמדת רק בשיעור הבא.</p>`,
      graphs: [{ x: [-3, 3], y: [-2.5, 2.5], curves: [{ f: x => (x === 0 ? NaN : Math.abs(x) / x), label: r`\tfrac{|x|}x`, at: 2, side: 'above' }], points: [{ x: 0, y: 1, label: r`1`, side: 'right' }, { x: 0, y: -1, label: r`-1`, side: 'left' }] }],
    },
  ],
  techniques: [
    { id: 'L2.domain-ops', section: 'L2.s1', title: r`תחום של $f\pm g$, $fg$, $\tfrac fg$`, rule: r`חיתוך התחומים, ובמנה גם $g(x)\ne0$. פונקציות שוות רק עם אותו תחום.` },
    { id: 'L2.composable', section: 'L2.s2', title: r`הרכבה: האם התמונה בתחום?`, rule: r`$g\circ f$ מוגדרת כש־$\operatorname{Im}f\subseteq\operatorname{Dom}g$. מוצאים את $\operatorname{Im}f$ ומשווים. אם לא, מצמצמים את התחום של $f$ לערכים ש־$f(x)\in\operatorname{Dom}g$. $g\circ f\ne f\circ g$ בדרך כלל.` },
    { id: 'L2.decompose', section: 'L2.s2', title: r`פירוק לפונקציה פנימית וחיצונית`, rule: r`בוחרים כ־$g$ את החלק הפנימי (מתחת לשורש, בתוך הסוגריים) וכ־$f$ את מה שנעשה בו אחר כך.` },
    { id: 'L2.inverse-find', section: 'L2.s3', title: r`מציאת ההפוכה`, rule: r`חח"ע (מניחים שוויון), מוצאים תמונה ומשווים לטווח (מצמצמים את הטווח אם צריך), ואז מבודדים $x$ לפי $y$. התחום והטווח של $f^{-1}$ מתחלפים. $f^{-1}\ne\tfrac1f$.` },
    { id: 'L2.monotone', section: 'L2.s3', title: r`מונוטונית גוררת חח"ע`, rule: r`$x_1<x_2\Rightarrow f(x_1)<f(x_2)$ (או $>$) בכל התחום, ולכן חח"ע. $\tfrac1x$ מונוטונית רק בכל קרן בנפרד.` },
    { id: 'L2.reflect-inverse', section: 'L2.s4', title: r`גרף ההפוכה: שיקוף ב־$y=x$`, rule: r`$(a,b)\mapsto(b,a)$. התחום והתמונה מתחלפים.` },
    { id: 'L2.arc-range', section: 'L2.s5', title: r`הטווח של הפונקציות ההפוכות`, rule: r`$\arcsin\in\left[-\tfrac\pi2,\tfrac\pi2\right]$, $\arccos\in[0,\pi]$, $\arctan\in\left(-\tfrac\pi2,\tfrac\pi2\right)$, $\operatorname{arccot}\in(0,\pi)$. התשובה חייבת להיות בטווח.` },
    { id: 'L2.arc-compose', section: 'L2.s5', title: r`$f^{-1}(f(x))=x$ רק בקטע`, rule: r`$\arcsin(\sin x)=x$ רק ל־$|x|\le\tfrac\pi2$. מחוץ לקטע מחזירים לקטע ($\sin(\pi-x)=\sin x$, $\cos(-x)=\cos x$, ובטנגנס מחזור $\pi$). $\sin(\arcsin x)=x$ ל־$|x|\le1$.` },
    { id: 'L2.arc-identity', section: 'L2.s5', title: r`ביטוי עם הפוכה: מסמנים זווית`, rule: r`$y=\arcsin x$ נותן $\sin y=x$; מוצאים את $\cos y$ מ־$\sin^2+\cos^2=1$ ובוחרים סימן לפי הקטע של $y$. כך $\cos(\arcsin x)=\sqrt{1-x^2}$ ו־$\cos(\arctan x)=\tfrac1{\sqrt{x^2+1}}$.` },
    { id: 'L2.limit-sides', section: 'L2.s6', title: r`גבול מהגרף: שני הצדדים`, rule: r`קוראים את הגובה שאליו מתקרב הגרף משמאל ומימין, בלי קשר ל־$f(x_0)$. הגבול קיים אם ורק אם שני החד־צדדיים קיימים ושווים. $\pm\infty$ משני הצדדים בלי שוויון: אין גבול.` },
    { id: 'L2.limit-cancel', section: 'L2.s6', title: r`צמצום וכפל בצמוד`, rule: r`כש־$x\ne x_0$ מותר לצמצם גורם $(x-x_0)$. בשורש כופלים מונה ומכנה בצמוד.` },
  ],
};

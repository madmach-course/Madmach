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

const cubeHole = (x: number) => (Math.abs(x + 1) < 0.02 ? NaN : x * x - x + 1);
const sign = (x: number) => (x === 0 ? NaN : Math.sign(x));
const recip = (x: number) => (x === 0 ? NaN : 1 / x);
const expAsym = (x: number) => (Math.abs(Math.abs(x) - 1) < 0.01 ? NaN : Math.exp((x * x + 1) / (x * x - 1)));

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
      body: r`<p>באופן אינטואיטיבי, פונקציה רציפה היא פונקציה שאת הגרף שלה אפשר לצייר במשיכת קולמוס אחת: אין בו קפיצות או חורים. זה תיאור, לא הגדרה.</p><p><b>הגדרה 1:</b> תהי $f$ מוגדרת בסביבה של $x=a$. $f$ <b>רציפה ב־$a$</b> אם ורק אם הגבול $\lim_{x\to a}f(x)$ קיים ומתקיים $\lim_{x\to a}f(x)=f(a)$.</p><p>כזכור, גבול "קיים" הוא גבול סופי; גבול אינסופי קיים רק במובן הרחב. לכן כדי ש־$f$ תהיה רציפה ב־$a$ צריכים להתקיים <b>שלושה תנאים</b>:</p><p>א. $f$ מוגדרת ב־$x=a$; &nbsp; ב. הגבול $\lim_{x\to a}f(x)$ קיים; &nbsp; ג. $\lim_{x\to a}f(x)=f(a)$.</p><p>למשל, $f(x)=2x^2+x-1$ רציפה בכל $a$ ממשי, כי לפולינום ראינו ש־$\lim_{x\to a}(2x^2+x-1)=2a^2+a-1$.</p><p>כשהפונקציה מוגדרת אחרת בנקודה עצמה (למשל אחרת לרציונליים), בודקים את שלושת התנאים ישירות, לפעמים בעזרת אפיסה כפול חסומה או טענה 15 משיעור 4.</p>`,
      practice: ['E9036'],
    },
    {
      id: 'L5.s2',
      page: 142,
      title: r`מיון נקודות אי־רציפות`,
      body: r`<p><b>אי־רציפות סליקה:</b> $x=a$ היא נקודת אי־רציפות סליקה של $f$ אם $\lim_{x\to a}f(x)$ <b>קיים</b>, ו־$f(a)$ או לא מוגדר או שונה מהגבול. "סליקה" כי $F(x)=f(x)$ ל־$x\ne a$ ו־$F(a)=\lim_{x\to a}f(x)$ שונה מ־$f$ בנקודה אחת בלבד, והיא רציפה ב־$a$.</p><p>דוגמאות: $\dfrac{x^3+1}{x+1}$ לא מוגדרת ב־$-1$, אבל הגבול שם $3$. $\dfrac{x^4-1}{x^2-1}$ עם $f(1)=3$: הגבול ב־$1$ הוא $2\ne3$. $x\sin\tfrac1x$ לא מוגדרת ב־$0$, אבל הגבול שם $0$ (אפיסה כפול חסומה).</p><graph/><p><b>אי־רציפות ממין ראשון (קפיצתית):</b> $f$ מוגדרת בסביבה נקובה של $a$, $\lim_{x\to a}f(x)$ לא קיים, אבל שני הגבולות החד־צדדיים <b>קיימים (סופיים) ושונים</b>.</p><p>דוגמאות: $\tfrac x{|x|}$ ב־$0$ (מימין $1$, משמאל $-1$). $[x]$ בכל שלם $z_0$: מימין $z_0$, משמאל $z_0-1$. וגם $x-[x]$ בכל שלם: מימין $0$, משמאל $1$.</p><graph/><p><b>אי־רציפות ממין שני:</b> לפחות אחד מהגבולות החד־צדדיים <b>לא קיים</b>. מקרה פרטי הוא <b>אי־רציפות אינסופית</b>: לפחות אחד מהם אינסופי. בכל המקרים $f$ צריכה להיות מוגדרת בסביבה נקובה של $a$.</p><p>דוגמאות: $\tfrac1x$ ב־$0$ (מימין $\infty$, משמאל $-\infty$). $\tfrac1{x^2}$ ל־$x>0$ ו־$2x+3$ ל־$x\le0$: מימין $\infty$, ומספיק צד אחד. $\sin\tfrac1x$ ב־$0$: לשני הצדדים אין גבול.</p><graph/><p><b>איך ממיינים:</b> מחשבים את שני הגבולות החד־צדדיים (מהגרף או מהנוסחה). שניהם סופיים ושווים: הגבול קיים, והשאלה אם הוא $f(a)$ (רציפה או סליקה). סופיים ושונים: קפיצתית. אחד מהם לא קיים או אינסופי: ממין שני.</p>`,
      graphs: [
        { x: [-3, 3], y: [-1, 5], curves: [{ f: cubeHole, label: r`\frac{x^3+1}{x+1}`, at: 2, side: 'below' }], points: [{ x: -1, y: 3, label: r`(-1,3)`, side: 'left' }] },
        { x: [-3, 3], y: [-2, 2], curves: [{ f: sign, label: r`\frac x{|x|}`, at: 1.5, side: 'above' }], points: [{ x: 0, y: 1, label: r`1`, side: 'left' }, { x: 0, y: -1, label: r`-1`, side: 'right' }] },
        { x: [-4, 4], y: [-4, 4], curves: [{ f: recip, label: r`\frac1x`, at: 2, side: 'above' }] },
      ],
      practice: ['E9000', 'E9001', 'E9002', 'E9003', 'E9004'],
    },
    {
      id: 'L5.s3',
      page: 144,
      title: r`רציפות בקטע, ורציפות חד־צדדית`,
      body: r`<p><b>הגדרות:</b></p><p>1. $f$ רציפה בקטע פתוח $(a,b)$ אם היא רציפה בכל נקודה בו. כך גם ב־$(a,\infty)$, ב־$(-\infty,b)$ וב־$\mathbb R$: כל פולינום רציף ב־$\mathbb R$, $\sqrt x$ רציפה ב־$(0,\infty)$.</p><p>2. $f$ <b>רציפה מימין</b> ב־$a$ אם היא מוגדרת בקטע $[a,b)$ ו־$\lim_{x\to a^+}f(x)=f(a)$; <b>רציפה משמאל</b> ב־$a$ אם היא מוגדרת ב־$(b,a]$ ו־$\lim_{x\to a^-}f(x)=f(a)$. למשל $\sqrt x$ רציפה מימין ב־$0$, ו־$\sqrt{1-x}$ רציפה משמאל ב־$1$.</p><p>3. $f$ <b>רציפה בקטע הסגור</b> $[a,b]$ אם היא רציפה בכל נקודה של $(a,b)$, רציפה מימין ב־$a$ ורציפה משמאל ב־$b$. בדומה מגדירים $[a,b)$, $(a,b]$, $[a,\infty)$, $(-\infty,b]$. למשל $\sqrt x$ רציפה ב־$[0,\infty)$.</p><p><b>דוגמה:</b> $|x|$ רציפה ב־$\mathbb R$. ב־$0$: $\lim_{x\to0^+}x=0$ ו־$\lim_{x\to0^-}(-x)=0$, ולכן $\lim_{x\to0}|x|=0=|0|$. ב־$a\ne0$ יש סביבה של $a$ שבה $|x|$ היא $x$ (אם $a>0$) או $-x$ (אם $a<0$), ושם הגבול שווה לערך.</p><p>כשהפונקציה רציפה רק מצד אחד של נקודה, היא <b>לא</b> רציפה בנקודה, אבל אומרים מאיזה צד כן.</p>`,
      practice: ['E9011'],
    },
    {
      id: 'L5.s4',
      page: 146,
      title: r`צירופים של פונקציות רציפות`,
      body: r`<p>ממשפטי הגבולות נובע:</p><p><b>משפט 1:</b> א. כל פולינום רציף ב־$\mathbb R$. ב. כל פונקציה רציונלית רציפה בכל תחום הגדרתה. ג. $\sqrt[n]x$ רציפה ב־$[0,\infty)$ ל־$n$ זוגי, ובכל $\mathbb R$ ל־$n$ אי־זוגי.</p><p><b>הערה:</b> נקודות האי־רציפות של פונקציה רציונלית הן או סליקות או אינסופיות. למשל $h(x)=\dfrac{x^2-9}{x^3-x^2-6x}=\dfrac{(x-3)(x+3)}{x(x-3)(x+2)}$, מוגדרת לכל $x\ne0,3,-2$:</p>$$\lim_{x\to0^\pm}h(x)=\mp\infty\ \ \text{(אינסופית)},\qquad\lim_{x\to3}h(x)=\frac6{15}=\frac25\ \ \text{(סליקה)},\qquad\lim_{x\to-2^\pm}h(x)=\mp\infty\ \ \text{(אינסופית)}$$<p><b>משפט 2:</b> אם $f$ ו־$g$ רציפות ב־$a$, אז גם $f+g$, $f-g$, $f\cdot g$ רציפות שם, וגם $\tfrac fg$ בתנאי ש־$g(a)\ne0$.</p><p>למשל $\dfrac{\sqrt x}{x^2+x+1}$ רציפה ב־$[0,\infty)$: המונה רציף שם, והמכנה פולינום שלא מתאפס.</p><p><b>בפונקציה מפוצלת</b> (ענפים): בתוך כל קטע פתוח הענף רציף לפי המשפטים. נשארות נקודות התפר: בכל אחת מחשבים גבול מימין עם הענף הימני, גבול משמאל עם הענף השמאלי, ואת הערך מהענף שמכיל את הנקודה, ובודקים את שלושת התנאים.</p>`,
      practice: ['E9005', 'E9006', 'E9007', 'E9012', 'E9013', 'E9015', 'E9016', 'E9019'],
    },
    {
      id: 'L5.s5',
      page: 146,
      title: r`הגדרות שקולות, וגבול של הרכבה`,
      body: r`<p><b>הגדרה 2 (שקולה):</b> $f$ רציפה ב־$a$ אם ורק אם לכל $\varepsilon>0$ קיים $\delta>0$ כך ש־$|x-a|<\delta\Rightarrow|f(x)-f(a)|<\varepsilon$. (בהגדרת הגבול נדרש $0<|x-a|$; כאן גם $x=a$ מותר, כי שם $|f(a)-f(a)|=0<\varepsilon$.)</p><p><b>הגדרה 3 (שקולה):</b> $f$ רציפה ב־$a$ אם ורק אם $\lim_{h\to0}f(a+h)=f(a)$ (מציבים $x=a+h$).</p><p><b>משפט 3 (גבול של הרכבה):</b> אם $\lim_{x\to a}g(x)=b$ ו־$f(y)$ רציפה ב־$y=b$, אז</p>$$\lim_{x\to a}f\big(g(x)\big)=f\Big(\lim_{x\to a}g(x)\Big)=f(b)$$<p><b>הוכחה:</b> יהי $\varepsilon>0$. מרציפות $f$ ב־$b$ קיים $\delta_1$ כך ש־$|y-b|<\delta_1\Rightarrow|f(y)-f(b)|<\varepsilon$. מהגבול של $g$, ל־$\delta_1$ הזה קיים $\delta$ כך ש־$0<|x-a|<\delta\Rightarrow|g(x)-b|<\delta_1$. מציבים $y=g(x)$ ומקבלים $|f(g(x))-f(b)|<\varepsilon$.</p><p>למשל $\lim_{x\to-1}\left(\dfrac{x^3+x+2}{x^2-1}\right)^3$: הפנימית $\dfrac{(x+1)(x^2-x+2)}{(x+1)(x-1)}\to-2$, ו־$y^3$ רציפה, ולכן הגבול $(-2)^3=-8$.</p><p><b>חד־צדדי:</b> המשפט נכון גם עם גבולות חד־צדדיים. למשל $\lim_{x\to1^+}\left(\left(\sqrt{x-1}\right)^3+1\right)=0^3+1=1$. ואם $f$ רציפה רק מימין ב־$b$, צריך גם ש־$g(x)\ge b$ ליד $a$.</p><p><b>משפט 4:</b> אם $g$ רציפה ב־$a$ ו־$f$ רציפה ב־$g(a)$, אז $f\circ g$ רציפה ב־$a$: <b>הרכבה של רציפות רציפה</b>. למשל $|2x^4-x^3+1|$ רציפה ב־$\mathbb R$.</p><p><b>שורשים:</b> אם $f$ רציפה ב־$a$ (ול־$n$ זוגי גם $f(a)>0$), אז $\sqrt[n]{f(x)}$ רציפה ב־$a$. למשל $\sqrt{2x^2+1}$ ו־$\sqrt[3]{x^4-1}$ רציפות לכל $x$, ו־$\sqrt[4]{x^2-1}$ לכל $|x|>1$.</p><p><b>דוגמה:</b> $\sqrt{1-x^2}$ רציפה ב־$[-1,1]$. בקטע הפתוח זו הרכבה של $\sqrt y$ (רציפה ל־$y>0$) עם פולינום חיובי. ב־$x=1$: $1-x^2\to0$ משמאל ו־$1-x^2\ge0$ שם, $\sqrt y$ רציפה מימין ב־$0$, ולכן $\lim_{x\to1^-}\sqrt{1-x^2}=0=f(1)$. כך גם ב־$-1$.</p>`,
      practice: ['E9010', 'E9014', 'E9017', 'E9018', 'E9020'],
    },
    {
      id: 'L5.s6',
      page: 150,
      title: r`רציפות הפונקציות הטריגונומטריות, ו־$\frac{\sin x}x\to1$`,
      body: r`<p>$x$ נמדד ברדיאנים.</p><p><b>טענה 5:</b> $\sin x$ ו־$\cos x$ רציפות ב־$0$. מהשרטוט במעגל היחידה, ל־$0<\theta<\tfrac\pi2$: שטח המשולש $OPA$ קטן משטח הגזרה, $\tfrac{\sin\theta}2<\tfrac\theta2$, ולכן $0<\sin\theta<\theta$. בסנדוויץ' $\lim_{\theta\to0^+}\sin\theta=0$, ובאותה דרך משמאל. ואז $\cos\theta=\sqrt{1-\sin^2\theta}\to1$ (ליד $0$ $\cos\theta>0$).</p><p><b>טענה 6:</b> $\sin$ ו־$\cos$ רציפות ב־$\mathbb R$, ו־$\tan$, $\cot$ רציפות בתחום הגדרתן. לפי הגדרה 3:</p>$$\lim_{h\to0}\sin(x+h)=\lim_{h\to0}\big[\sin x\cos h+\cos x\sin h\big]=\sin x\cdot1+\cos x\cdot0=\sin x$$<p>$\cos x=\sin\left(\tfrac\pi2-x\right)$ הרכבה של רציפות; $\tan=\tfrac{\sin}{\cos}$ ו־$\cot=\tfrac{\cos}{\sin}$ מנות של רציפות.</p><p><b>משפט 7:</b></p>$$\lim_{x\to0}\frac{\sin x}x=1$$<p><b>הוכחה:</b> ל־$0<x<\tfrac\pi2$ שטחי המשולש $OPR$, הגזרה והמשולש $OSR$ נותנים $\sin x<x<\tan x$. מחלקים ב־$\sin x>0$: $1<\tfrac x{\sin x}<\tfrac1{\cos x}$, ובהיפוך: $\cos x<\tfrac{\sin x}x<1$. זה נכון גם ל־$-\tfrac\pi2<x<0$ ($\sin$ אי־זוגית, $\cos$ זוגית). $\cos x\to1$, ובסנדוויץ' הגבול $1$.</p><p><b>מסקנה:</b> $\displaystyle\lim_{x\to0}\frac{1-\cos x}x=\lim_{x\to0}\frac{\sin^2x}{x(1+\cos x)}=\lim_{x\to0}\frac{\sin x}x\cdot\frac{\sin x}{1+\cos x}=1\cdot0=0$. וגם $\tfrac x{\sin x}\to1$ (חוקי הגבולות).</p><p><b>עוד שתי עובדות:</b> לכל $x$ ממשי $|\sin x|\le|x|$ (שוויון רק ב־$0$). ו־$\lim_{x\to\pm\infty}\tfrac{\sin x}x=0$: $\tfrac1x\to0$ ו־$\sin x$ חסומה, ולכן $y=0$ אסימפטוטה אופקית של $\tfrac{\sin x}x$.</p><p><b>איך משתמשים:</b> בגבול $\tfrac00$ עם $\sin$ או $\tan$ ב־$0$ "משלימים": כופלים ומחלקים כך שליד כל $\sin(\square)$ יופיע אותו $\square$ במכנה. $\tan=\tfrac{\sin}{\cos}$, ו־$\cos\to1$ לבד.</p>`,
      practice: ['E9009', 'E9021', 'E9024', 'E9025'],
    },
    {
      id: 'L5.s7',
      page: 153,
      title: r`חישוב גבולות בעזרת הצבות`,
      body: r`<p>לפי משפט 3: אם $\lim_{x\to a}g(x)=b$ ו־$f(y)$ רציפה ב־$b$, אז $\lim_{x\to a}f(g(x))=f(b)=\lim_{y\to b}f(y)$. כלומר מציבים $y=g(x)$, מחשבים לאן $y$ שואף, וממשיכים עם $y$. למשל $\lim_{x\to1}\sqrt{2x^3-x+1}$: $y=2x^3-x+1\to2$, ולכן הגבול $\lim_{y\to2}\sqrt y=\sqrt2$.</p><p><b>הערה:</b> אפשר להציב גם כש־$b$ נקודת אי־רציפות <b>סליקה</b> של $f$, בתנאי ש־$g(x)\ne b$ בסביבה נקובה של $a$. למשל $\displaystyle\lim_{x\to0}\frac{\sin x^3}{x^3}\underset{y=x^3\to0}{=}\lim_{y\to0}\frac{\sin y}y=1$.</p><p><b>דוגמאות:</b></p>$$1.\ \lim_{x\to0}\frac{\sin6x}{7x}=\lim_{x\to0}\frac{\sin6x}{6x}\cdot\frac67\underset{t=6x\to0}{=}\frac67\lim_{t\to0}\frac{\sin t}t=\frac67$$$$2.\ \lim_{x\to\infty}\cos\frac1x\underset{t=\frac1x\to0}{=}\lim_{t\to0}\cos t=1\qquad3.\ \lim_{x\to\infty}x\sin\frac1x\underset{t=\frac1x\to0}{=}\lim_{t\to0}\frac{\sin t}t=1$$$$4.\ \lim_{x\to\pi}\frac{\pi-x}{\sin x}\underset{t=\pi-x\to0}{=}\lim_{t\to0}\frac t{\sin(\pi-t)}=\lim_{t\to0}\frac t{\sin t}=1$$<p>בדוגמה 4 הנקודה היא לא $0$: מציבים $t=$ (המרחק מהנקודה), כדי שיופיע $\tfrac{\sin t}t$, ומשתמשים בזהויות ($\sin(\pi-t)=\sin t$, מחזוריות, $\cos\left(\tfrac\pi2-t\right)=\sin t$, $\tan$ של סכום).</p>`,
      practice: ['E9008', 'E9022', 'E9023', 'E9026', 'E9027', 'E9028'],
    },
    {
      id: 'L5.s8',
      page: 154,
      title: r`רציפות הפונקציות הטריגונומטריות ההפוכות`,
      body: r`<p><b>משפט 8 (ללא הוכחה):</b> אם $f:I\to B$ הפיכה ורציפה בקטע $I$ ($B$ התמונה), אז גם $f^{-1}$ רציפה ב־$B$. לכן רציפות בתחום הגדרתן:</p>$$\arcsin:[-1,1]\to\left[-\tfrac\pi2,\tfrac\pi2\right],\quad\arccos:[-1,1]\to[0,\pi],\quad\arctan:\mathbb R\to\left(-\tfrac\pi2,\tfrac\pi2\right),\quad\operatorname{arccot}:\mathbb R\to(0,\pi)$$<p><b>דוגמאות:</b> $\lim_{x\to0}\arcsin x=0$; $\lim_{x\to\frac{\sqrt2}2}\arccos x=\tfrac\pi4$.</p><p>$\lim_{x\to0}\arccos(x+1)^2$: קודם תחום. $-1\le(x+1)^2\le1\iff x^2+2x\le0\iff-2\le x\le0$. מימין ל־$0$ הפונקציה לא מוגדרת, ולכן הגבול <b>לא קיים</b>. לעומת זאת $\lim_{x\to-2^+}\arccos(x+1)^2\underset{t=(x+1)^2\to1}{=}\arccos1=0$.</p><p><b>באינסוף:</b> $\lim_{x\to\infty}\arctan x=\tfrac\pi2$ ו־$\lim_{x\to-\infty}\arctan x=-\tfrac\pi2$ (כי $\tan x\to\pm\infty$ כש־$x\to\pm\tfrac\pi2$): $y=\pm\tfrac\pi2$ אסימפטוטות אופקיות של $\arctan$. בדומה $\lim_{x\to\infty}\operatorname{arccot}x=0$ ו־$\lim_{x\to-\infty}\operatorname{arccot}x=\pi$.</p><p><b>עוד דוגמאות:</b></p>$$\lim_{x\to0}\frac{\arcsin x}x\underset{t=\arcsin x\to0}{=}\lim_{t\to0}\frac t{\sin t}=1,\qquad\lim_{x\to0}\frac{\arctan x}x\underset{t=\arctan x\to0}{=}\lim_{t\to0}\frac t{\tan t}=1$$<p>$\lim_{x\to0}\arctan\tfrac1x$: עם $t=\tfrac1x$, מימין $t\to\infty$ והגבול $\tfrac\pi2$, משמאל $t\to-\infty$ והגבול $-\tfrac\pi2$: לא קיים.</p>$$\lim_{x\to\infty}\arctan\left(\frac{-2x^4+5x^2+1}{3x^3+8x-7}\right)\underset{t\to-\infty}{=}\lim_{t\to-\infty}\arctan t=-\frac\pi2$$<p><b>איך:</b> בודקים תחום (בתוך $\arcsin$, $\arccos$ רק ערכים ב־$[-1,1]$), מציבים $t=$ הביטוי הפנימי, ומשתמשים ברציפות או בגבולות באינסוף.</p>`,
      practice: ['E9029', 'E9030', 'E9031', 'E9032', 'E9033', 'E9034', 'E9035'],
    },
    {
      id: 'L5.s9',
      page: 160,
      title: r`הפונקציה המעריכית`,
      body: r`<p>פונקציה מעריכית: $f(x)=a^x$ לכל $x$ ממשי, עם $a>0$, $a\ne1$ קבוע. $a^n$ ($n$ פעמים), $a^0=1$, $a^{-n}=\tfrac1{a^n}$, $a^{\frac1n}=\sqrt[n]a$, $a^{\frac pq}=\left(\sqrt[q]a\right)^p$; ול־$\gamma$ אי־רציונלי, $a^\gamma=\lim a^{r_n}$ על סדרת רציונליים $r_n\to\gamma$ (למשל $3^{\sqrt2}\approx4.7288$). ההגדרה הזו מבטיחה את רציפות $a^x$.</p><p><b>משפט 1:</b> 1. $a^x$ רציפה ב־$\mathbb R$, חד־חד־ערכית, והתמונה שלה $(0,\infty)$; עולה ל־$a>1$ ויורדת ל־$0<a<1$.<br>2. לכל $x,y$: $a^{x+y}=a^xa^y$, $a^{x-y}=\tfrac{a^x}{a^y}$, $(a^x)^y=a^{xy}$, $(ab)^x=a^xb^x$.</p><graph/><p>תמיד $a^x>0$, וכל הגרפים עוברים ב־$(0,1)$. הגרף של $\left(\tfrac1a\right)^x=a^{-x}$ הוא השיקוף של $a^x$ בציר $y$.</p><p>מהרציפות ומשפט 3: אם $\lim_{x\to x_0}f(x)$ קיים, אז $\lim_{x\to x_0}a^{f(x)}=a^{\lim f(x)}$. למשל $\lim_{x\to3}2^x=8$ ו־$\lim_{x\to0}3^{x^2-1}=3^{-1}=\tfrac13$.</p><p><b>איך:</b> מוצאים את הגבול של המעריך (צמצום, פירוק, הצבה) ומציבים בבסיס. המעריכית מוגדרת לכל מעריך, אבל המעריך עצמו צריך להיות מוגדר.</p>`,
      graphs: [{ x: [-3, 3], y: [-0.5, 5], curves: [{ f: x => 2 ** x, label: r`2^x`, at: 2, side: 'above' }, { f: x => 0.5 ** x, label: r`\left(\tfrac12\right)^x`, at: -2, side: 'above', tone: 'b' }], points: [{ x: 0, y: 1, label: r`(0,1)`, side: 'right' }] }],
      practice: ['E10000', 'E10001'],
    },
    {
      id: 'L5.s10',
      page: 162,
      title: r`הפונקציה הלוגריתמית`,
      body: r`<p>$a^x:\mathbb R\to(0,\infty)$ חד־חד־ערכית ועל, ולכן הפיכה. ההפוכה היא <b>הלוגריתם לפי בסיס $a$</b>: $\log_a:(0,\infty)\to\mathbb R$, ו־$\log_ax=y\iff a^y=x$.</p><p><b>משפט 2:</b> 1. $\log_ax$ חד־חד־ערכית ועל, רציפה בכל תחום הגדרתה, עולה ל־$a>1$ ויורדת ל־$0<a<1$.<br>2. ל־$x,y>0$: $\log_a(xy)=\log_ax+\log_ay$, $\log_a\tfrac xy=\log_ax-\log_ay$, $\log_ax^y=y\log_ax$; ומעבר בסיס $\log_ab=\dfrac{\log_cb}{\log_ca}$.</p><graph/><p>הגרף של $\log_a$ הוא השיקוף של $a^x$ בישר $y=x$, וכולם עוברים ב־$(1,0)$. כהפוכות: $a^{\log_ax}=x$ לכל $x>0$, ו־$\log_aa^x=x$ לכל $x$.</p><p>מהרציפות: אם $\lim f(x)$ קיים ו<b>חיובי</b>, $\lim\log_af(x)=\log_a\lim f(x)$. למשל $\lim_{x\to8}\log_2x=3$, $\lim_{x\to2}\log_{10}(x^2+1)\underset{t=x^2+1\to5}{=}\log_{10}5$.</p><p>"$\log$" בלי בסיס בחוברת הוא לפי בסיס $10$.</p>`,
      graphs: [{ x: [-1, 5], y: [-3, 3], curves: [{ f: x => (x <= 0 ? NaN : Math.log2(x)), label: r`\log_2x`, at: 4, side: 'above' }, { f: x => (x <= 0 ? NaN : -Math.log2(x)), label: r`\log_{0.5}x`, at: 4, side: 'below', tone: 'b' }], points: [{ x: 1, y: 0, label: r`(1,0)`, side: 'below' }] }],
      practice: ['E10002', 'E10003'],
    },
    {
      id: 'L5.s11',
      page: 163,
      title: r`גבולות באינסוף של מעריכיות ולוגריתמים`,
      body: r`<p><b>משפט 3:</b> א. אם $a>1$: $\lim_{x\to\infty}a^x=\infty$ ו־$\lim_{x\to-\infty}a^x=0$. ב. אם $0<a<1$: $\lim_{x\to\infty}a^x=0$ ו־$\lim_{x\to-\infty}a^x=\infty$.</p><p><b>הוכחה</b> (ל־$a>1$, ב־$\infty$): יהי $M>1$. $a^x$ ו־$\log_a$ עולות, ולכן $a^x>M\iff x>\log_aM$: בוחרים $N=\log_aM>0$.</p><p>רושמים בקיצור: $a^\infty=\infty$, $a^{-\infty}=0$ ל־$a>1$; $a^\infty=0$, $a^{-\infty}=\infty$ ל־$0<a<1$.</p><p><b>דוגמאות:</b> ל־$3^{-x}+1$ אסימפטוטה אופקית $y=1$ ב־$\infty$ ($3^{-x}=\left(\tfrac13\right)^x\to0$), ואין לה ב־$-\infty$ (שם $3^{-x}\to\infty$).</p>$$\lim_{x\to-\infty}\frac{2^x+3^x}{2^x-3^x}=\lim_{x\to-\infty}\frac{1+\left(\frac32\right)^x}{1-\left(\frac32\right)^x}=\frac{1+0}{1-0}=1,\qquad\lim_{x\to-\infty}3^{2x^3-x^2+1}\underset{t\to-\infty}{=}\lim_{t\to-\infty}3^t=0$$<p>(בדוגמה האמצעית מחלקים ב־$2^x$, כדי שיישאר בסיס אחד, ושואפים אותו לפי הבסיס.)</p><p><b>משפט 4:</b> א. אם $a>1$: $\lim_{x\to0^+}\log_ax=-\infty$ ו־$\lim_{x\to\infty}\log_ax=\infty$. ב. אם $0<a<1$: $\lim_{x\to0^+}\log_ax=\infty$ ו־$\lim_{x\to\infty}\log_ax=-\infty$.</p><p>למשל $\lim_{x\to-\infty}\log_{\frac17}(x^2+3)\underset{t\to\infty}{=}-\infty$ ו־$\lim_{x\to\infty}\log_{\frac17}\dfrac{3x^2-1}{x-2}=-\infty$.</p>`,
    },
    {
      id: 'L5.s12',
      page: 164,
      title: r`המספר $e$ והלוגריתם הטבעי`,
      body: r`<p>$f(x)^{g(x)}$ מוגדרת כש־$f(x)>0$. למשל $x^x$ ל־$x>0$, ו־$(x^2-1)^{\sqrt x}$ ל־$x>1$.</p><p><b>ביטוי בלתי מסוים</b> הוא ביטוי שבנסיבות שונות מקבל ערכים שונים. למשל $1^\infty$: $\lim f=1$ ו־$\lim g=\infty$. הבסיס שואף ל־$1$ אבל הוא לא הקבוע $1$ (שאז $1^x=1$), ולכן לא ידוע מראש מה הגבול.</p><p>הדוגמה החשובה: אפשר להוכיח שהגבול הבא קיים, וערכו $2.718282\ldots$. מסמנים אותו $e$ (אוילר):</p>$$\lim_{x\to\pm\infty}\left(1+\frac1x\right)^x=e,\qquad\text{ועם }h=\tfrac1x\to0:\quad\lim_{h\to0}(1+h)^{\frac1h}=e$$<p><b>הלוגריתם הטבעי:</b> $\ln x=\log_ex$. $e^x$ ו־$\ln x$ הפוכות זו לזו: $e^{\ln x}=x$ לכל $x>0$ ו־$\ln e^x=x$ לכל $x$. $e>1$, ולכן $e^\infty=\infty$, $e^{-\infty}=0$, $\lim_{x\to0^+}\ln x=-\infty$, $\lim_{x\to\infty}\ln x=\infty$. במעבר בסיס $\log_ax=\tfrac{\ln x}{\ln a}$.</p><p>מרציפות והרכבה: $\lim_{x\to-1}e^{x^2+x}=e^0=1$, $\lim_{x\to2}\ln(x^3-x)=\ln6$.</p><p><b>דוגמה:</b> אסימפטוטות של $f(x)=e^{\frac{x^2+1}{x^2-1}}$, מוגדרת ל־$x\ne\pm1$. ב־$1$: מימין המעריך $\to\left(\tfrac2{0^+}\right)=\infty$ ו־$f\to\infty$, משמאל $f\to e^{-\infty}=0$: $x=1$ אסימפטוטה אנכית. ב־$-1$ בדומה (מימין $0$, משמאל $\infty$): $x=-1$ אסימפטוטה אנכית. ב־$\pm\infty$ המעריך $\to1$: $y=e$ אסימפטוטה אופקית.</p><graph/>`,
      graphs: [{ x: [-4, 4], y: [-1, 7], curves: [{ f: expAsym, label: r`e^{\frac{x^2+1}{x^2-1}}`, at: 3, side: 'above' }], lines: [{ y: Math.E, label: r`y=e` }] }],
      practice: ['E10004', 'E10005', 'E10008', 'E10009'],
    },
    {
      id: 'L5.s13',
      page: 166,
      title: r`חזקה של פונקציות: $f^g=e^{g\ln f}$, ו־$1^\infty$`,
      body: r`<p>כש־$f(x)>0$, לפי חוקי החזקות והגדרת הלוגריתם ($e^{b\ln a}=\left(e^{\ln a}\right)^b=a^b$):</p>$$f(x)^{g(x)}=e^{g(x)\ln f(x)}$$<p>למשל $x^x=e^{x\ln x}$ ו־$(x^2-1)^{\sqrt x}=e^{\sqrt x\ln(x^2-1)}$.</p><p><b>משפט 5:</b> אם $\lim_{x\to a}f(x)$ ו־$\lim_{x\to a}g(x)$ קיימים (סופיים), ו־$\lim f>0$, אז $\lim_{x\to a}f(x)^{g(x)}=\left[\lim f(x)\right]^{\lim g(x)}$.</p><p><b>הוכחה:</b> נסמן $\lim f=b>0$, $\lim g=c$. ליד $a$ $f>0$, ושם $f^g=e^{g\ln f}$. $\ln$ רציפה, ולכן $\ln f\to\ln b$; לפי כלל המכפלה $g\ln f\to c\ln b$; $e^x$ רציפה, ולכן $f^g\to e^{c\ln b}=b^c$. למשל $\lim_{x\to3}(2x^2-5x)^{3x-1}=3^8$.</p><p><b>$1^\infty$:</b> מביאים את הבסיס לצורה $1+\tfrac1{\square}$ (או $1+\square$ עם $\square\to0$), מעלים בחזקת $\square$ כדי לקבל $e$, ומתקנים את המעריך:</p>$$\lim_{x\to\infty}\left(1+\frac2{3x}\right)^{4x}=\lim_{x\to\infty}\left[\left(1+\frac1{\frac{3x}2}\right)^{\frac{3x}2}\right]^{\frac83}=e^{\frac83}$$$$\lim_{x\to\infty}\left(1-\frac4{5x-1}\right)^{7x+3}=\lim_{x\to\infty}\left[\left(1+\frac1{-\frac{5x-1}4}\right)^{-\frac{5x-1}4}\right]^{-\frac{4(7x+3)}{5x-1}}=e^{-\frac{28}5}$$<p>המעבר האחרון הוא משפט 5: הבסיס $\to e>0$ והמעריך $\to$ מספר.</p><p><b>$0^\infty$ ו־$\infty^0$:</b> עוברים ל־$e^{g\ln f}$ ומחשבים את המעריך. למשל (תרגיל 4.2, לא מהשקפים): $\lim_{x\to0^+}x^{-\frac1x}=\lim_{x\to0^+}e^{-\frac1x\ln x}$, והמעריך $(-\infty)\cdot(-\infty)=\infty$, ולכן הגבול $e^\infty=\infty$. כך רואים שתמיד $0^\infty=e^{\infty\cdot\ln0^+}=e^{-\infty}=0$: זו <b>לא</b> צורה בלתי מסוימת. לעומת זאת $\infty^0=e^{0\cdot\ln\infty}=e^{0\cdot\infty}$ בעייתית (למשל $(\cot x)^{\tan x}$ ב־$0^+$), וכך גם $1^\infty$ ו־$0^0$. ובסיס ששואף למספר גדול מ־$1$ בחזקת $\infty$ נותן $\infty$: $\lim_{x\to\infty}\left(2+\tfrac1{x-1}\right)^{\frac{3x^2+1}{x-1}}=2^\infty=\infty$.</p>`,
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

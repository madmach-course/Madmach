import type { Curve, Lesson } from '../../types';

const r = String.raw;

/*
 * Re-authored from "data/mechina/lessons/lesson 4/lesson 4 original.pdf" (the teacher's handwriting), in the order it was taught.
 * The typed version "lesson 4.pdf" in the same folder was used for Hebrew wording only; where the two differ the
 * handwriting wins (it solves cos x = 1/2, the typed version cos x = -1/2).
 */

const D = Math.PI / 180;
/** The unit circle as two curves: the upper and the lower half. */
const circle = (rAt = 0.55): Curve[] => [
  { f: x => Math.sqrt(1 - x * x), label: r`x^2+y^2=1`, at: -0.55, side: 'above' },
  { f: x => -Math.sqrt(1 - x * x), label: r`r=1`, at: rAt, side: 'below' },
];
/** The ray from the origin at `deg` degrees, drawn to the circle (or on through it when `through`). */
const ray = (deg: number, label: string, through = false): Curve => {
  const c = Math.cos(deg * D), s = Math.sin(deg * D), m = s / c;
  const lo = through ? -1.3 : Math.min(0, c), hi = through ? 1.3 : Math.max(0, c);
  return { f: x => (x >= lo && x <= hi ? m * x : NaN), label, at: c / 2, side: s >= 0 ? 'below' : 'above', tone: 'b' };
};
const pt = (deg: number, label: string, side?: 'above' | 'below' | 'left' | 'right') => ({ x: Math.cos(deg * D), y: Math.sin(deg * D), label, side, tone: 'a' as const });
const W = { x: [-1.5, 1.5] as [number, number], y: [-1.5, 1.5] as [number, number] };

export const L4: Lesson = {
  id: 'L4',
  n: 4,
  date: '2026-10-18',
  title: r`טריגונומטריה`,
  teacher: 'משה פרלשטיין',
  subtitle: r`הגדרות במשולש ישר־זווית, מעגל היחידה, זוויות מיוחדות, רדיאנים, זהויות יסודיות ומשוואות טריגונומטריות בסיסיות`,
  pdf: '/data/mechina/lessons/lesson 4/lesson 4 original.pdf',
  sections: [
    {
      id: 'L4.s1',
      page: 1,
      title: r`הגדרות במשולש ישר־זווית`,
      body: r`<p>במשולש ישר־זווית, ביחס לזווית החדה $\alpha$: הניצב <b>שמולה</b> מסומן $a$, הניצב <b>שלידה</b> $b$, והיתר $c$. הזווית הישרה היא $\gamma=90^\circ$.</p>$$\sin\alpha=\frac{\text{ניצב מול}}{\text{יתר}}=\frac ac,\qquad\cos\alpha=\frac{\text{ניצב ליד}}{\text{יתר}}=\frac bc$$$$\tan\alpha=\frac{\text{ניצב מול}}{\text{ניצב ליד}}=\frac ab,\qquad\cot\alpha=\frac{\text{ניצב ליד}}{\text{ניצב מול}}=\frac ba$$<p>יש גם $\sec\alpha=\tfrac cb=\tfrac1{\cos\alpha}$ ו־$\csc\alpha=\tfrac ca=\tfrac1{\sin\alpha}$, אבל כמעט לא נשתמש בהן. שימו לב ש־$\cot\alpha=\tfrac1{\tan\alpha}$.</p><p><b>הקשר בין טנגנס לסינוס וקוסינוס</b> — מציבים את ההגדרות ומצמצמים:</p>$$\frac{\sin\alpha}{\cos\alpha}=\frac{\left(\tfrac ac\right)}{\left(\tfrac bc\right)}=\frac ac\cdot\frac cb=\frac ab=\tan\alpha$$<p>ולכן:</p>$$\tan\alpha=\frac{\sin\alpha}{\cos\alpha},\qquad\cot\alpha=\frac{\cos\alpha}{\sin\alpha}$$`,
    },
    {
      id: 'L4.s2',
      page: 2,
      title: r`היחסים תלויים בזווית בלבד`,
      body: r`<p>המורה מצייר משולש גדול יותר עם אותה זווית $\alpha$, צלעותיו $A,B,C$. שני המשולשים דומים, ולכן היחסים בין הצלעות שווים:</p>$$\tan\alpha=\frac ab=\frac AB,\qquad\sin\alpha=\frac ac=\frac AC,\qquad\cos\alpha=\frac bc=\frac BC,\qquad\cot\alpha=\frac ba=\frac BA$$<p>כלומר הסינוס, הקוסינוס והטנגנס הם תכונה של <b>הזווית</b>, לא של המשולש המסוים.</p><p>סכום הזוויות במשולש:</p>$$\alpha+\beta+\gamma=180^\circ\;\Rightarrow\;\alpha+\beta+90^\circ=180^\circ\;\Rightarrow\;\alpha+\beta=90^\circ\;\Rightarrow\;\beta=90^\circ-\alpha$$<p>במשולש ישר־זווית הזווית החדה מקיימת $0<\alpha<90^\circ$; זווית של $90^\circ$ או יותר לא יכולה להיות זווית חדה במשולש כזה.</p>`,
    },
    {
      id: 'L4.s3',
      page: 2,
      title: r`זוויות משלימות: $90^\circ-\alpha$`,
      body: r`<p>ביחס לזווית $\alpha$ הניצב $a$ הוא "מול", אבל ביחס לזווית השנייה $\beta=90^\circ-\alpha$ אותו ניצב הוא "ליד". לכן:</p>$$\sin(90^\circ-\alpha)=\frac{\text{מול}}{\text{יתר}}=\frac bc=\cos\alpha,\qquad\cos(90^\circ-\alpha)=\frac ac=\sin\alpha$$$$\tan(90^\circ-\alpha)=\frac ba=\cot\alpha,\qquad\cot(90^\circ-\alpha)=\frac ab=\tan\alpha$$<p>סינוס של זווית הוא קוסינוס של הזווית המשלימה, וטנגנס של זווית הוא קוטנגנס של המשלימה.</p>`,
    },
    {
      id: 'L4.s4',
      page: 3,
      title: r`הזהות הפיתגורית`,
      body: r`<p>לפי משפט פיתגורס $a^2+b^2=c^2$. מחלקים את שני האגפים ב־$c^2$:</p>$$\frac{a^2}{c^2}+\frac{b^2}{c^2}=1\;\Rightarrow\;\left(\frac ac\right)^2+\left(\frac bc\right)^2=1$$<p>ומציבים את ההגדרות:</p>$$\sin^2\alpha+\cos^2\alpha=1$$<p>זו הזהות היסודית בטריגונומטריה, והיא נכונה <b>לכל</b> זווית, לא רק לזווית חדה. סימון: $\cos^2\alpha=(\cos\alpha)^2$, וזה <b>לא</b> $\cos(\alpha^2)$.</p>`,
    },
    {
      id: 'L4.s5',
      page: 3,
      title: r`מעגל היחידה`,
      body: r`<p>מעגל היחידה הוא המעגל שמרכזו בראשית ורדיוסו 1. משוואתו $x^2+y^2=1$. על הצירים יושבות הנקודות $(1,0),(0,1),(-1,0),(0,-1)$, ולמשל גם $\left(\tfrac1{\sqrt2},\tfrac1{\sqrt2}\right)$ נמצאת עליו.</p><p>נקודה כללית $(a,b)$ על המעגל, כשהזווית מהכיוון החיובי של ציר $x$ היא $\alpha$: במשולש הקטן היתר הוא הרדיוס 1, ולכן</p>$$\sin\alpha=\frac{\text{מול}}{\text{יתר}}=\frac b1=b\quad(\text{ציר }y),\qquad\cos\alpha=\frac a1=a\quad(\text{ציר }x)$$<graph/><p>כלומר הנקודה על המעגל היא $(\cos\alpha,\sin\alpha)$: <b>הקוסינוס הוא שיעור ה־$x$, הסינוס הוא שיעור ה־$y$.</b> כך מגדירים סינוס וקוסינוס לכל זווית, גם כשהיא אינה זווית חדה במשולש.</p>`,
      graphs: [{ ...W, curves: [...circle(), ray(50, r`\alpha`)], points: [pt(50, r`(a,b)=(\cos\alpha,\sin\alpha)`, 'right'), { x: Math.cos(50 * D), y: 0, label: 'a', side: 'below' }, { x: 0, y: Math.sin(50 * D), label: 'b', side: 'left' }] }],
    },
    {
      id: 'L4.s6',
      page: 4,
      title: r`ארבעת הרבעים וסימני הפונקציות`,
      body: r`<p>סימני השיעורים קובעים את סימני הפונקציות. המורה מסמן נקודה בכל רבע: $(a,b)$ ברבע השני עם הזווית $\alpha$, $(c,d)$ ברבע השלישי עם $\beta$, $(e,f)$ ברבע הרביעי עם $\gamma$:</p><graph/>$$\text{II}:\ \sin\alpha=b>0,\ \cos\alpha=a<0\qquad\text{III}:\ \sin\beta=d<0,\ \cos\beta=c<0\qquad\text{IV}:\ \sin\gamma=f<0,\ \cos\gamma=e>0$$<p>הטנגנס והקוטנגנס הם מנה של השניים, ולכן סימנם הוא מכפלת הסימנים:</p><table class="signs"><tr><th>רבע</th><th>הזוויות</th><th>$\sin$</th><th>$\cos$</th><th>$\tan$</th><th>$\cot$</th></tr><tr><td>I</td><td>$360^\circ k<x<360^\circ k+90^\circ$</td><td>$+$</td><td>$+$</td><td>$+$</td><td>$+$</td></tr><tr><td>II</td><td>$360^\circ k+90^\circ<x<360^\circ k+180^\circ$</td><td>$+$</td><td>$-$</td><td>$-$</td><td>$-$</td></tr><tr><td>III</td><td>$360^\circ k+180^\circ<x<360^\circ k+270^\circ$</td><td>$-$</td><td>$-$</td><td>$+$</td><td>$+$</td></tr><tr><td>IV</td><td>$360^\circ k+270^\circ<x<360^\circ(k+1)$</td><td>$-$</td><td>$+$</td><td>$-$</td><td>$-$</td></tr></table><p>בנקודות שעל הצירים לא כל ארבע הפונקציות מוגדרות: ב־$90^\circ$ ו־$270^\circ$ הקוסינוס 0 והטנגנס לא מוגדר; ב־$0^\circ$ ו־$180^\circ$ הסינוס 0 והקוטנגנס לא מוגדר.</p>`,
      graphs: [{ ...W, curves: [...circle(-0.55), ray(140, r`\alpha`), ray(215, r`\beta`), ray(305, r`\gamma`)], points: [pt(140, '(a,b)', 'left'), pt(215, '(c,d)', 'left'), pt(305, '(e,f)', 'right')] }],
    },
    {
      id: 'L4.s7',
      page: 5,
      title: r`מחזוריות: $\alpha$ ו־$\alpha+360^\circ k$`,
      body: r`<p>סיבוב שלם הוא $360^\circ$. הזוויות $\alpha$ ו־$\alpha+360^\circ$ מגיעות לאותה נקודה על המעגל, וכך גם $\alpha+360^\circ k$ לכל מספר שלם $k=0,\pm1,\pm2,\ldots$</p><graph/>$$\sin(\alpha+360^\circ k)=\sin\alpha,\qquad\cos(\alpha+360^\circ k)=\cos\alpha$$<p>ובכל מקום שבו הן מוגדרות גם $\tan(\alpha+360^\circ k)=\tan\alpha$ ו־$\cot(\alpha+360^\circ k)=\cot\alpha$.</p>`,
      graphs: [{ ...W, curves: [...circle(), ray(40, r`\alpha,\ \alpha+360^\circ,\ \alpha+720^\circ,\ldots`)], points: [pt(40, r`(\cos\alpha,\sin\alpha)`, 'right')] }],
    },
    {
      id: 'L4.s8',
      page: 5,
      title: r`זווית ברבע השני: $180^\circ-\alpha$`,
      body: r`<p>משקפים את הנקודה $(a,b)$ ביחס לציר $y$: מקבלים $(-a,b)$, והזווית שלה היא $180^\circ-\alpha$. שיעור ה־$y$ נשאר, שיעור ה־$x$ מחליף סימן:</p><graph/>$$\sin(180^\circ-\alpha)=b=\sin\alpha,\qquad\cos(180^\circ-\alpha)=-a=-\cos\alpha$$<p>לטנגנס עוברים דרך המנה:</p>$$\tan(180^\circ-\alpha)=\frac{\sin(180^\circ-\alpha)}{\cos(180^\circ-\alpha)}=\frac{\sin\alpha}{-\cos\alpha}=-\tan\alpha,\qquad\cot(180^\circ-\alpha)=\frac{-\cos\alpha}{\sin\alpha}=-\cot\alpha$$<p><b>דוגמה:</b> נתון $\sin30^\circ=\tfrac12$. אז</p>$$\sin150^\circ=\sin(180^\circ-30^\circ)=\sin30^\circ=\tfrac12$$`,
      graphs: [{ ...W, curves: [...circle(), ray(40, r`\alpha`), ray(140, r`180^\circ-\alpha`)], points: [pt(40, '(a,b)', 'right'), pt(140, '(-a,b)', 'left'), { x: 0, y: Math.sin(40 * D), label: 'b', side: 'left' }], lines: [{ y: Math.sin(40 * D) }] }],
    },
    {
      id: 'L4.s9',
      page: 6,
      title: r`מעלות ורדיאנים`,
      body: r`<p>היקף מעגל שרדיוסו $r$ הוא $2\pi r$; במעגל היחידה ($r=1$) ההיקף $2\pi\cdot1=2\pi$. <b>רדיאן</b> מודד זווית לפי אורך הקשת שהיא חותכת על מעגל היחידה: סיבוב שלם הוא $360^\circ=2\pi$ רדיאנים, חצי סיבוב $180^\circ=\pi$, ורבע סיבוב (זווית ישרה) $90^\circ=\tfrac\pi2$.</p><table class="signs"><tr><th>מעלות</th><td>$360^\circ$</td><td>$180^\circ$</td><td>$90^\circ$</td><td>$45^\circ$</td><td>$30^\circ$</td><td>$60^\circ$</td><td>$1^\circ$</td><td>$\left(\tfrac{180}{\pi}\right)^\circ$</td></tr><tr><th>רדיאנים</th><td>$2\pi$</td><td>$\pi$</td><td>$\tfrac\pi2$</td><td>$\tfrac\pi4$</td><td>$\tfrac\pi6$</td><td>$\tfrac\pi3$</td><td>$\tfrac\pi{180}$</td><td>$1$</td></tr></table><p>ממעלות לרדיאנים כופלים ב־$\tfrac{\pi}{180}$, ומרדיאנים למעלות כופלים ב־$\tfrac{180}{\pi}$:</p>$$x^\circ=x\cdot\frac{\pi}{180}\ \text{rad},\qquad x\ \text{rad}=\left(x\cdot\frac{180}{\pi}\right)^\circ$$<p>למשל $60^\circ=60\cdot\tfrac\pi{180}=\tfrac\pi3$.</p>`,
    },
    {
      id: 'L4.s10',
      page: 7,
      title: r`טבלת הערכים המיוחדים`,
      body: r`<table class="signs"><tr><th>$x$</th><td>$0$</td><td>$\tfrac\pi6$</td><td>$\tfrac\pi4$</td><td>$\tfrac\pi3$</td><td>$\tfrac\pi2$</td></tr><tr><th>$\alpha^\circ$</th><td>$0^\circ$</td><td>$30^\circ$</td><td>$45^\circ$</td><td>$60^\circ$</td><td>$90^\circ$</td></tr><tr><th>$\sin x$</th><td>$0=\tfrac{\sqrt0}2$</td><td>$\tfrac12=\tfrac{\sqrt1}2$</td><td>$\tfrac1{\sqrt2}=\tfrac{\sqrt2}2$</td><td>$\tfrac{\sqrt3}2$</td><td>$1=\tfrac{\sqrt4}2$</td></tr><tr><th>$\cos x$</th><td>$1$</td><td>$\tfrac{\sqrt3}2$</td><td>$\tfrac1{\sqrt2}=\tfrac{\sqrt2}2$</td><td>$\tfrac12$</td><td>$0$</td></tr><tr><th>$\tan x$</th><td>$0$</td><td>$\tfrac1{\sqrt3}=\tfrac{\sqrt3}3$</td><td>$1$</td><td>$\sqrt3$</td><td>—</td></tr><tr><th>$\cot x$</th><td>—</td><td>$\sqrt3$</td><td>$1$</td><td>$\tfrac1{\sqrt3}=\tfrac{\sqrt3}3$</td><td>$0$</td></tr></table><p>דרך לזכור: שורת הסינוס היא $\tfrac{\sqrt0}2,\tfrac{\sqrt1}2,\tfrac{\sqrt2}2,\tfrac{\sqrt3}2,\tfrac{\sqrt4}2$, ושורת הקוסינוס אותה שורה הפוכה. הטנגנס הוא סינוס חלקי קוסינוס, והקוטנגנס הופכי לו.</p><p><b>מאיפה $45^\circ$:</b> משולש ישר־זווית ושווה־שוקיים, שני הניצבים $a$ והיתר $c$:</p>$$a^2+a^2=c^2\;\Rightarrow\;2a^2=c^2\;\Rightarrow\;\frac{a^2}{c^2}=\frac12\;\Rightarrow\;\frac ac=\frac1{\sqrt2}\;\Rightarrow\;\sin45^\circ=\cos45^\circ=\frac1{\sqrt2}$$<p><b>בעזרת זוויות משלימות:</b></p>$$\cos60^\circ=\cos(90^\circ-30^\circ)=\sin30^\circ=\tfrac12$$`,
    },
    {
      id: 'L4.s11',
      page: 8,
      title: r`חצי סיבוב וזווית נגדית: $180^\circ+\alpha$ ו־$-\alpha$`,
      body: r`<p>הנוסחאות של $180^\circ-\alpha$ ברדיאנים, עם $\pi$ במקום $180^\circ$:</p>$$\sin(\pi-x)=\sin x,\quad\cos(\pi-x)=-\cos x,\quad\tan(\pi-x)=-\tan x,\quad\cot(\pi-x)=-\cot x$$<p><b>הוספת חצי סיבוב.</b> מהנקודה $(a,b)$ מסתובבים עוד $180^\circ$ ומגיעים לנקודה הנגדית $(-a,-b)$, ברבע השלישי:</p><graph/>$$\sin(180^\circ+\alpha)=-b=-\sin\alpha,\qquad\cos(180^\circ+\alpha)=-a=-\cos\alpha$$<p>שני הסימנים מתחלפים, ובמנה הם מצטמצמים:</p>$$\tan(180^\circ+\alpha)=\frac{-\sin\alpha}{-\cos\alpha}=\tan\alpha,\qquad\cot(180^\circ+\alpha)=\cot\alpha$$<p>וברדיאנים: $\sin(\pi+x)=-\sin x$, $\cos(\pi+x)=-\cos x$, $\tan(\pi+x)=\tan x$, $\cot(\pi+x)=\cot x$.</p><p><b>זווית נגדית.</b> הזווית $-\alpha$ נמדדת עם כיוון השעון, ומגיעה לנקודה $(a,-b)$ — אותה נקודה של $360^\circ-\alpha$. שיעור ה־$x$ נשאר, שיעור ה־$y$ מחליף סימן:</p><graph/>$$\sin(-\alpha)=\sin(360^\circ-\alpha)=-\sin\alpha,\qquad\cos(-\alpha)=\cos(360^\circ-\alpha)=\cos\alpha$$$$\tan(-\alpha)=\tan(360^\circ-\alpha)=-\tan\alpha,\qquad\cot(-\alpha)=\cot(360^\circ-\alpha)=-\cot\alpha$$<p>וברדיאנים: $\sin(-x)=\sin(2\pi-x)=-\sin x$, $\cos(-x)=\cos(2\pi-x)=\cos x$, $\tan(-x)=-\tan x$, $\cot(-x)=-\cot x$.</p>`,
      graphs: [
        { ...W, curves: [...circle(), ray(40, r`\alpha`), ray(220, r`180^\circ+\alpha`)], points: [pt(40, '(a,b)', 'right'), pt(220, '(-a,-b)', 'left')] },
        { ...W, curves: [...circle(), ray(40, r`\alpha`), ray(-40, r`-\alpha=360^\circ-\alpha`)], points: [pt(40, '(a,b)', 'right'), pt(-40, '(a,-b)', 'right')] },
      ],
    },
    {
      id: 'L4.s12',
      page: 10,
      title: r`הטנגנס על המשיק $x=1$`,
      body: r`<p>הישר $x=1$ משיק למעגל היחידה בנקודה $(1,0)$. הקרן בזווית $\alpha$ פוגשת אותו בנקודה $(1,t)$. במשולש שנוצר הניצב ליד הוא 1 והניצב מול הוא $t$:</p>$$\tan\alpha=\frac{\text{מול}}{\text{ליד}}=\frac t1=t$$<graph/><p>כלומר <b>הטנגנס הוא הגובה של נקודת החיתוך עם המשיק</b>. זוויות שנבדלות ב־$180^\circ$ קובעות את אותו ישר דרך הראשית, ולכן אותה נקודת חיתוך ואותו טנגנס:</p>$$\tan(180^\circ+\alpha)=\tan\alpha,\qquad\tan(180^\circ k+\alpha)=\tan\alpha,\qquad\tan(\pi k+x)=\tan x$$<p>המחזור של הטנגנס (וגם של הקוטנגנס) הוא $180^\circ=\pi$, חצי מהמחזור של הסינוס והקוסינוס.</p>`,
      graphs: [{ x: [-1.5, 1.8], y: [-1.5, 1.5], curves: [...circle(), ray(35, r`\alpha`, true)], points: [pt(35, r`(\cos\alpha,\sin\alpha)`, 'left'), { x: 1, y: Math.tan(35 * D), label: r`(1,\tan\alpha)`, side: 'right' }, { x: 1, y: 0, label: '(1,0)', side: 'below' }, pt(215, r`180^\circ+\alpha`, 'left')] }],
    },
    {
      id: 'L4.s13',
      page: 10,
      title: r`גרף הסינוס`,
      body: r`<p>במהלך סיבוב שלם עוקבים אחרי שיעור ה־$y$ של הנקודה על המעגל: בתחילת הסיבוב הסינוס 0, ברבע הסיבוב 1, בחצי הסיבוב שוב 0, בשלושה רבעים $-1$, ובסוף הסיבוב שוב 0.</p>$$\sin0=0,\quad\sin\tfrac\pi2=1,\quad\sin\pi=0,\quad\sin\tfrac{3\pi}2=-1,\quad\sin2\pi=0$$<graph/><p>הסינוס מחזורי עם מחזור $2\pi$, וערכיו תמיד בין $-1$ ל־$1$.</p>`,
      graphs: [{ x: [-0.8, 7], y: [-1.6, 1.6], curves: [{ f: x => Math.sin(x), label: r`y=\sin x`, at: 5.9, side: 'below' }], points: [{ x: Math.PI / 2, y: 1, label: r`\tfrac\pi2\ (90^\circ)` }, { x: Math.PI, y: 0, label: r`\pi\ (180^\circ)`, side: 'below' }, { x: 3 * Math.PI / 2, y: -1, label: r`\tfrac{3\pi}2\ (270^\circ)`, side: 'below' }, { x: 2 * Math.PI, y: 0, label: r`2\pi\ (360^\circ)` }] }],
    },
    {
      id: 'L4.s14',
      page: 11,
      title: r`זהות נוספת: $1+\tan^2\alpha=\dfrac1{\cos^2\alpha}$, וזווית כפולה`,
      body: r`<p>מתחילים מ־$\tan\alpha=\dfrac{\sin\alpha}{\cos\alpha}$ ומוכיחים:</p>$$1+\tan^2\alpha=1+\frac{\sin^2\alpha}{\cos^2\alpha}=\frac{\cos^2\alpha+\sin^2\alpha}{\cos^2\alpha}=\frac1{\cos^2\alpha}$$<p>(מכנה משותף, ואז הזהות הפיתגורית במונה.) באותה דרך $1+\cot^2\alpha=\dfrac1{\sin^2\alpha}$.</p><p>זהות נוספת שמשתמשים בה בהמשך, <b>זווית כפולה</b>:</p>$$\sin(2\alpha)=2\sin\alpha\cos\alpha$$`,
    },
    {
      id: 'L4.s15',
      page: 11,
      title: r`דוגמה: נתון $\tan\alpha=\tfrac23$ ברבע השלישי, חשבו $\sin2\alpha$`,
      body: r`<p>נתון $180^\circ<\alpha<270^\circ$ ו־$\tan\alpha=\tfrac23$. מחשבים את $\cos\alpha$, את $\sin\alpha$, ולבסוף את $\sin2\alpha$.</p><p><b>קוסינוס</b> מהזהות שהוכחנו:</p>$$1+\tan^2\alpha=\frac1{\cos^2\alpha}\;\Rightarrow\;1+\left(\tfrac23\right)^2=\frac1{\cos^2\alpha}\;\Rightarrow\;\frac1{\cos^2\alpha}=1+\frac49=\frac{13}9$$$$\cos^2\alpha=\frac9{13}\;\Rightarrow\;\cos\alpha=\pm\frac3{\sqrt{13}}$$<p>הזווית ברבע השלישי, ושם הקוסינוס שלילי. לכן בוחרים את הסימן השלילי:</p>$$\cos\alpha=-\frac3{\sqrt{13}}$$<p><b>סינוס, דרך I</b> — הזהות הפיתגורית:</p>$$\sin^2\alpha=1-\cos^2\alpha=1-\frac9{13}=\frac{13-9}{13}=\frac4{13}\;\Rightarrow\;\sin\alpha=\pm\frac2{\sqrt{13}}$$<p>גם הסינוס שלילי ברבע השלישי: $\sin\alpha=-\dfrac2{\sqrt{13}}$.</p><p><b>סינוס, דרך II</b> — מהטנגנס:</p>$$\sin\alpha=\cos\alpha\cdot\tan\alpha=\left(-\frac3{\sqrt{13}}\right)\cdot\frac23=-\frac2{\sqrt{13}}$$<p><b>ולבסוף</b> זווית כפולה:</p>$$\sin2\alpha=2\sin\alpha\cos\alpha=2\cdot\left(-\frac2{\sqrt{13}}\right)\cdot\left(-\frac3{\sqrt{13}}\right)=\frac{12}{13}$$`,
    },
    {
      id: 'L4.s16',
      page: 13,
      title: r`משוואה טריגונומטרית: $\sin x=\tfrac12$`,
      body: r`<p>על מעגל היחידה יש <b>שתי</b> נקודות ששיעור ה־$y$ שלהן $\tfrac12$: אחת ברבע הראשון, בזווית $30^\circ$, ואחת ברבע השני, בזווית $180^\circ-30^\circ=150^\circ$. ומכל אחת מהן אפשר להוסיף סיבובים שלמים:</p><graph/>$$x=30^\circ+360^\circ k\quad\text{או}\quad x=150^\circ+360^\circ k,\qquad k\in\mathbb Z$$<p>ברדיאנים:</p>$$x=\frac\pi6+2\pi k\quad\text{או}\quad x=\left(\pi-\frac\pi6\right)+2\pi k=\frac{5\pi}6+2\pi k$$<p><b>עוד אחת:</b> $\sin x=\dfrac{\sqrt3}2$. במחזור אחד הזוויות הן $60^\circ$ ו־$180^\circ-60^\circ=120^\circ$:</p>$$x=60^\circ+360^\circ k\quad\text{או}\quad x=120^\circ+360^\circ k;\qquad x=\frac\pi3+2\pi k\quad\text{או}\quad x=\frac{2\pi}3+2\pi k$$<p><b>הכלל:</b> אם $\sin x=\sin\alpha$ אז $x=\alpha+360^\circ k$ או $x=180^\circ-\alpha+360^\circ k$.</p>`,
      graphs: [{ ...W, curves: [...circle(), ray(30, r`30^\circ`), ray(150, r`150^\circ`)], points: [pt(30, r`\tfrac\pi6`, 'right'), pt(150, r`\tfrac{5\pi}6`, 'left')], lines: [{ y: 0.5, label: r`y=\tfrac12` }] }],
    },
    {
      id: 'L4.s17',
      page: 14,
      title: r`$\cos x=\tfrac12$ ו־$\tan x=\sqrt3$`,
      body: r`<p><b>$\cos x=\tfrac12$.</b> שיעור ה־$x$ של הנקודה הוא $\tfrac12$. ברבע הראשון זו הזווית $60^\circ$, והנקודה השנייה היא השיקוף שלה בציר $x$, כי $\cos(-x)=\cos x$: הזווית $-60^\circ$ (כלומר $300^\circ$).</p><graph/>$$x=60^\circ+360^\circ k\quad\text{או}\quad x=-60^\circ+360^\circ k;\qquad x=\frac\pi3+2\pi k\quad\text{או}\quad x=-\frac\pi3+2\pi k$$<p>בקיצור: $x=\pm60^\circ+360^\circ k$. <b>הכלל:</b> אם $\cos x=\cos\alpha$ אז $x=\pm\alpha+360^\circ k$.</p><p><b>$\tan x=\sqrt3$.</b> מהטבלה $\tan60^\circ=\sqrt3$. לטנגנס מחזור של $180^\circ$, ולכן מספיקה משפחת פתרונות אחת:</p>$$x=60^\circ+180^\circ k;\qquad x=\frac\pi3+\pi k$$<p><b>הכלל:</b> אם $\tan x=\tan\alpha$ אז $x=\alpha+180^\circ k$.</p>`,
      graphs: [{ ...W, curves: [...circle(-0.55), ray(60, r`60^\circ`), ray(-60, r`-60^\circ`)], points: [pt(60, r`\tfrac\pi3`, 'right'), pt(-60, r`-\tfrac\pi3`, 'right'), { x: 0.5, y: 0, label: r`\tfrac12`, side: 'below' }] }],
    },
    {
      id: 'L4.s18',
      page: 14,
      title: r`קוסינוס של ביטוי ליניארי: $\cos(2x-10^\circ)=-0.17364$`,
      body: r`<p>במחשבון מוצאים את הזווית: $\cos100^\circ\approx-0.17364$. מתייחסים ל־$2x-10^\circ$ כאל "הזווית" ופותרים קודם עבורה, בשתי המשפחות של הקוסינוס:</p>$$2x-10^\circ=100^\circ+360^\circ k\quad\text{או}\quad2x-10^\circ=-100^\circ+360^\circ k$$<p>מקרה ראשון:</p>$$2x=110^\circ+360^\circ k\;\Rightarrow\;x=55^\circ+180^\circ k$$<p>מקרה שני:</p>$$2x=-90^\circ+360^\circ k\;\Rightarrow\;x=-45^\circ+180^\circ k$$<p class="eq">$x=55^\circ+180^\circ k$ או $x=-45^\circ+180^\circ k$</p><p>שימו לב: כשמחלקים ב־2 מחלקים גם את $360^\circ k$, והמחזור הופך ל־$180^\circ$.</p>`,
    },
    {
      id: 'L4.s19',
      page: 14,
      title: r`קוסינוס בשני האגפים: $\cos(2x-30^\circ)=\cos(4x+10^\circ)$`,
      body: r`<p>שני קוסינוסים שווים כשהזוויות שוות עד כדי סיבובים שלמים, או כשאחת נגדית לשנייה עד כדי סיבובים שלמים:</p>$$2x-30^\circ=4x+10^\circ+360^\circ k\quad\text{או}\quad2x-30^\circ=-(4x+10^\circ)+360^\circ k$$<p><b>מקרה ראשון:</b></p>$$-2x=40^\circ+360^\circ k\;\Rightarrow\;x=-20^\circ-180^\circ k$$<p>המינוס לפני $180^\circ k$ לא משנה כלום: $k$ עובר על כל המספרים השלמים, ולכן $-180^\circ k$ מקבל בדיוק את אותם ערכים כמו $180^\circ k$ ($k=-1$ נותן $+180^\circ$, $k=1$ נותן $-180^\circ$, וכן הלאה). כותבים:</p>$$x=-20^\circ+180^\circ k$$<p><b>מקרה שני:</b></p>$$2x-30^\circ=-4x-10^\circ+360^\circ k\;\Rightarrow\;6x=20^\circ+360^\circ k\;\Rightarrow\;x=\left(\tfrac{10}3\right)^\circ+60^\circ k$$<p class="eq">$x=-20^\circ+180^\circ k$ או $x=\left(\tfrac{10}3\right)^\circ+60^\circ k$</p><p>אפשר גם לכתוב את המשפחה הראשונה כ־$x=160^\circ+180^\circ k$ (מוסיפים $180^\circ$ ל־$-20^\circ$): זו אותה קבוצת פתרונות.</p>`,
    },
    {
      id: 'L4.s20',
      page: 15,
      title: r`סינוס בשני האגפים: $\sin(3x-10^\circ)=\sin(x-20^\circ)$`,
      body: r`<p>אם $\sin A=\sin B$ אז $A=B+360^\circ k$ או $A=180^\circ-B+360^\circ k$. כאן $A=3x-10^\circ$ ו־$B=x-20^\circ$.</p><p><b>מקרה ראשון:</b></p>$$3x-10^\circ=x-20^\circ+360^\circ k\;\Rightarrow\;2x=-10^\circ+360^\circ k\;\Rightarrow\;x=-5^\circ+180^\circ k$$<p><b>מקרה שני:</b></p>$$3x-10^\circ=180^\circ-(x-20^\circ)+360^\circ k=200^\circ-x+360^\circ k\;\Rightarrow\;4x=210^\circ+360^\circ k\;\Rightarrow\;x=52.5^\circ+90^\circ k$$<p class="eq">$x=-5^\circ+180^\circ k$ או $x=52.5^\circ+90^\circ k$</p>`,
    },
    {
      id: 'L4.s21',
      page: 16,
      title: r`טנגנס בשני האגפים: $\tan5x=\tan(2x-60^\circ)$`,
      body: r`<p>לטנגנס מחזור של $180^\circ$, ולכן יש משפחה אחת: אם $\tan A=\tan B$ אז $A=B+180^\circ k$.</p>$$5x=2x-60^\circ+180^\circ k\;\Rightarrow\;3x=-60^\circ+180^\circ k\;\Rightarrow\;x=-20^\circ+60^\circ k$$<p class="eq">$x=-20^\circ+60^\circ k,\ k\in\mathbb Z$</p>`,
    },
  ],
  techniques: [
    {
      id: 'L4.rightdef',
      section: 'L4.s1',
      title: r`הגדרות במשולש ישר־זווית`,
      rule: r`ביחס לזווית חדה $\alpha$: $\sin\alpha=\dfrac{\text{מול}}{\text{יתר}}$, $\cos\alpha=\dfrac{\text{ליד}}{\text{יתר}}$, $\tan\alpha=\dfrac{\text{מול}}{\text{ליד}}$, $\cot\alpha=\dfrac{\text{ליד}}{\text{מול}}$. היחסים תלויים בזווית בלבד.`,
    },
    {
      id: 'L4.tanratio',
      section: 'L4.s1',
      title: r`טנגנס = סינוס חלקי קוסינוס`,
      rule: r`$\tan\alpha=\dfrac{\sin\alpha}{\cos\alpha}$, $\cot\alpha=\dfrac{\cos\alpha}{\sin\alpha}=\dfrac1{\tan\alpha}$. כדי להוכיח זהות או לפשט ביטוי, מחליפים טנגנס וקוטנגנס בסינוס וקוסינוס.`,
    },
    {
      id: 'L4.cofunction',
      section: 'L4.s3',
      title: r`זוויות משלימות $90^\circ-\alpha$`,
      rule: r`$\sin(90^\circ-\alpha)=\cos\alpha$, $\cos(90^\circ-\alpha)=\sin\alpha$, $\tan(90^\circ-\alpha)=\cot\alpha$, $\cot(90^\circ-\alpha)=\tan\alpha$. הניצב "מול" של $\alpha$ הוא ה"ליד" של $90^\circ-\alpha$.`,
    },
    {
      id: 'L4.pyth',
      section: 'L4.s4',
      title: r`הזהות הפיתגורית`,
      rule: r`$\sin^2\alpha+\cos^2\alpha=1$ לכל זווית. ממנה: $\sin^2\alpha=1-\cos^2\alpha$ ו־$\cos^2\alpha=1-\sin^2\alpha$; וגם $1-\sin^2\alpha=\cos^2\alpha$ כשרוצים להחליף "1 פחות ריבוע". $\cos^2\alpha$ פירושו $(\cos\alpha)^2$.`,
    },
    {
      id: 'L4.unitcircle',
      section: 'L4.s5',
      title: r`מעגל היחידה: $(\cos\alpha,\sin\alpha)$`,
      rule: r`הנקודה על מעגל היחידה בזווית $\alpha$ היא $(\cos\alpha,\sin\alpha)$: הקוסינוס הוא שיעור ה־$x$ והסינוס שיעור ה־$y$. כך מוגדרות הפונקציות לכל זווית, ו"איזו זווית נותנת ערך" פירושו "אילו נקודות על המעגל יש להן שיעור כזה".`,
    },
    {
      id: 'L4.quadsign',
      section: 'L4.s6',
      title: r`סימן לפי רבע`,
      rule: r`I ($0^\circ$–$90^\circ$): הכול חיובי. II ($90^\circ$–$180^\circ$): רק $\sin>0$. III ($180^\circ$–$270^\circ$): רק $\tan,\cot>0$. IV ($270^\circ$–$360^\circ$): רק $\cos>0$. כשמוציאים שורש ומקבלים $\pm$, הרבע שנתון קובע את הסימן.`,
    },
    {
      id: 'L4.period',
      section: 'L4.s7',
      title: r`מחזוריות $360^\circ k$`,
      rule: r`$\sin(\alpha+360^\circ k)=\sin\alpha$ ו־$\cos(\alpha+360^\circ k)=\cos\alpha$ לכל $k\in\mathbb Z$; ברדיאנים $2\pi k$. זווית גדולה מ־$360^\circ$ או שלילית מורידים לסיבוב הראשון לפני שמחשבים.`,
    },
    {
      id: 'L4.supp',
      section: 'L4.s8',
      title: r`זווית ברבע השני: $180^\circ-\alpha$`,
      rule: r`$\sin(180^\circ-\alpha)=\sin\alpha$, $\cos(180^\circ-\alpha)=-\cos\alpha$, $\tan(180^\circ-\alpha)=-\tan\alpha$, $\cot(180^\circ-\alpha)=-\cot\alpha$; ברדיאנים $\pi-x$. זווית ברבע השני כותבים כ־$180^\circ-\alpha$ עם $\alpha$ חדה מהטבלה.`,
    },
    {
      id: 'L4.radians',
      section: 'L4.s9',
      title: r`מעלות $\leftrightarrow$ רדיאנים`,
      rule: r`$180^\circ=\pi$. ממעלות לרדיאנים כופלים ב־$\dfrac\pi{180}$ ומצמצמים; מרדיאנים למעלות מציבים $\pi=180^\circ$ (או כופלים ב־$\dfrac{180}\pi$). למשל $\tfrac{5\pi}6=5\cdot30^\circ=150^\circ$.`,
    },
    {
      id: 'L4.table',
      section: 'L4.s10',
      title: r`טבלת הזוויות המיוחדות`,
      rule: r`$\sin$ של $0^\circ,30^\circ,45^\circ,60^\circ,90^\circ$: $\tfrac{\sqrt0}2,\tfrac{\sqrt1}2,\tfrac{\sqrt2}2,\tfrac{\sqrt3}2,\tfrac{\sqrt4}2$, והקוסינוס אותה שורה הפוכה. $\tan$: $0,\tfrac1{\sqrt3},1,\sqrt3,$ לא מוגדר; $\cot$ הפוך. ברדיאנים: $\tfrac\pi6,\tfrac\pi4,\tfrac\pi3,\tfrac\pi2$.`,
    },
    {
      id: 'L4.halfturn',
      section: 'L4.s11',
      title: r`חצי סיבוב: $180^\circ+\alpha$`,
      rule: r`$\sin(180^\circ+\alpha)=-\sin\alpha$, $\cos(180^\circ+\alpha)=-\cos\alpha$, $\tan(180^\circ+\alpha)=\tan\alpha$, $\cot(180^\circ+\alpha)=\cot\alpha$; ברדיאנים $\pi+x$. זווית ברבע השלישי כותבים כ־$180^\circ+\alpha$ עם $\alpha$ חדה מהטבלה.`,
    },
    {
      id: 'L4.negangle',
      section: 'L4.s11',
      title: r`זווית נגדית: $-\alpha$ ו־$360^\circ-\alpha$`,
      rule: r`$\cos(-\alpha)=\cos\alpha$, ואילו $\sin(-\alpha)=-\sin\alpha$, $\tan(-\alpha)=-\tan\alpha$, $\cot(-\alpha)=-\cot\alpha$. אותו דבר ל־$360^\circ-\alpha$ ($2\pi-x$): זווית ברבע הרביעי כותבים כ־$360^\circ-\alpha$ או $-\alpha$ עם $\alpha$ חדה מהטבלה.`,
    },
    {
      id: 'L4.tanperiod',
      section: 'L4.s12',
      title: r`מחזור הטנגנס $180^\circ$`,
      rule: r`$\tan(\alpha+180^\circ k)=\tan\alpha$ ו־$\cot(\alpha+180^\circ k)=\cot\alpha$ לכל $k\in\mathbb Z$ (ברדיאנים $\pi k$): זוויות שנבדלות ב־$180^\circ$ קובעות אותו ישר דרך הראשית. על המשיק $x=1$ הטנגנס הוא גובה נקודת החיתוך.`,
    },
    {
      id: 'L4.tansq',
      section: 'L4.s14',
      title: r`$1+\tan^2\alpha=\dfrac1{\cos^2\alpha}$`,
      rule: r`$1+\tan^2\alpha=\dfrac1{\cos^2\alpha}$ ובאותה דרך $1+\cot^2\alpha=\dfrac1{\sin^2\alpha}$ (מכנה משותף ואז הזהות הפיתגורית). זו הדרך מטנגנס לקוסינוס: מציבים את הטנגנס, מקבלים $\cos^2\alpha$, ומוציאים שורש עם $\pm$.`,
    },
    {
      id: 'L4.double',
      section: 'L4.s14',
      title: r`זווית כפולה: $\sin2\alpha=2\sin\alpha\cos\alpha$`,
      rule: r`$\sin2\alpha=2\sin\alpha\cos\alpha$. כדי לחשב $\sin2\alpha$ צריך את $\sin\alpha$ ואת $\cos\alpha$ כולל הסימנים שלהם.`,
    },
    {
      id: 'L4.findothers',
      section: 'L4.s15',
      title: r`מנתון אחד ורבע — לכל השאר`,
      rule: r`מטנגנס: $1+\tan^2\alpha=\frac1{\cos^2\alpha}$ נותן $\cos^2\alpha$. מסינוס או קוסינוס: $\sin^2\alpha+\cos^2\alpha=1$ נותן את השני בריבוע. מוציאים שורש עם $\pm$ ובוחרים את הסימן לפי הרבע. את השלישי מקבלים מ־$\tan\alpha=\frac{\sin\alpha}{\cos\alpha}$ או $\sin\alpha=\cos\alpha\tan\alpha$, ו־$\cot\alpha=\frac1{\tan\alpha}$.`,
    },
    {
      id: 'L4.sineq',
      section: 'L4.s16',
      title: r`$\sin A=\sin\alpha$ — שתי משפחות`,
      rule: r`$\sin A=\sin\alpha\iff A=\alpha+360^\circ k$ או $A=180^\circ-\alpha+360^\circ k$ ($k\in\mathbb Z$; ברדיאנים $2\pi k$ ו־$\pi-\alpha$). את $\alpha$ מוצאים מהטבלה (או במחשבון); שתי הנקודות על המעגל עם אותו שיעור $y$.`,
    },
    {
      id: 'L4.coseq',
      section: 'L4.s17',
      title: r`$\cos A=\cos\alpha$ — פלוס־מינוס`,
      rule: r`$\cos A=\cos\alpha\iff A=\pm\alpha+360^\circ k$ ($k\in\mathbb Z$; ברדיאנים $\pm\alpha+2\pi k$), כי $\cos(-\alpha)=\cos\alpha$: שתי הנקודות על המעגל עם אותו שיעור $x$.`,
    },
    {
      id: 'L4.taneq',
      section: 'L4.s17',
      title: r`$\tan A=\tan\alpha$ — משפחה אחת`,
      rule: r`$\tan A=\tan\alpha\iff A=\alpha+180^\circ k$ ($k\in\mathbb Z$; ברדיאנים $\pi k$), וכך גם לקוטנגנס. המחזור הוא $180^\circ$, ולכן אין משפחה שנייה.`,
    },
    {
      id: 'L4.lineq',
      section: 'L4.s18',
      title: r`ביטוי ליניארי בתוך הפונקציה`,
      rule: r`ב־$\sin(ax+b)=c$ וכדומה מתייחסים ל־$ax+b$ כאל "הזווית": כותבים את המשפחות עבורו, ורק אז מבודדים את $x$. כשמחלקים ב־$a$ מחלקים גם את $360^\circ k$ (או $180^\circ k$), והמחזור קטן פי $a$.`,
    },
    {
      id: 'L4.ksign',
      section: 'L4.s19',
      title: r`הסימן של $k$ לא משנה`,
      rule: r`$k$ עובר על כל המספרים השלמים, ולכן $-180^\circ k$ ו־$180^\circ k$ נותנים אותה קבוצה: כותבים תמיד $+$. גם הזזה ב־$180^\circ$ (למשל $-20^\circ+180^\circ k$ מול $160^\circ+180^\circ k$) נותנת אותה קבוצת פתרונות.`,
    },
  ],
};

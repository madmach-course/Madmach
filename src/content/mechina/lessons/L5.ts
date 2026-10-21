import type { Curve, Lesson } from '../../types';

const r = String.raw;

/*
 * Re-authored from "data/mechina/lessons/lesson 5/סדנת רענון 5.pdf" (the teacher's handwriting), in the order it was taught.
 * "Math_Refresher_5_RTL_Corrected.pdf" in the same folder is an AI transcript, used for Hebrew wording only; where the
 * two differ the handwriting wins (the transcript ends sin(3x-10°)+sin4x=0 at -190°+360°k, the handwriting goes on to 170°+360°k;
 * the transcript's closing "tan periodicity" paragraph is the handwriting's domain note on page 14).
 */

const D = Math.PI / 180;
/** The unit circle as two curves: the upper and the lower half. */
const circle = (upAt = -0.55, downAt = 0.55): Curve[] => [
  { f: x => Math.sqrt(1 - x * x), label: r`x^2+y^2=1`, at: upAt, side: 'above' },
  { f: x => -Math.sqrt(1 - x * x), label: r`r=1`, at: downAt, side: 'below' },
];
/** The ray from the origin at `deg` degrees, drawn to the circle (or on through it when `through`). */
const ray = (deg: number, label: string, through = false): Curve => {
  const c = Math.cos(deg * D), s = Math.sin(deg * D), m = s / c;
  const lo = through ? -1.3 : Math.min(0, c), hi = through ? 1.3 : Math.max(0, c);
  return { f: x => (x >= lo && x <= hi ? m * x : NaN), label, at: c / 2, side: s >= 0 ? 'below' : 'above', tone: 'b' };
};
type Side = 'above' | 'below' | 'left' | 'right';
const pt = (deg: number, label: string, side?: Side, tone: 'a' | 'b' = 'a') => ({ x: Math.cos(deg * D), y: Math.sin(deg * D), label, side, tone });
const W = { x: [-1.5, 1.5] as [number, number], y: [-1.5, 1.5] as [number, number] };

export const L5: Lesson = {
  id: 'L5',
  n: 5,
  date: '2026-10-20',
  title: r`משוואות טריגונומטריות`,
  teacher: 'משה פרלשטיין',
  subtitle: r`חזרה על שלוש המשוואות הבסיסיות, פתרונות מיוחדים, סינוס שווה קוסינוס, הצבת משתנה עזר, תחום הערכים, זהויות הזווית הכפולה, פירוק לגורמים, ואי־שוויון לוגריתמי עם בסיס משתנה`,
  pdf: '/data/mechina/lessons/lesson 5/סדנת רענון 5.pdf',
  sections: [
    {
      id: 'L5.s1',
      page: 1,
      title: r`חזרה: $\sin x=\tfrac{\sqrt3}2$`,
      body: r`<p>תזכורת מהשיעור הקודם. הסינוס הוא שיעור ה־$y$ של הנקודה על מעגל היחידה, ויש <b>שתי</b> נקודות על המעגל עם $y=\tfrac{\sqrt3}2$: אחת בזווית $\alpha=\tfrac\pi3$ (מהטבלה) ואחת בזווית $\pi-\alpha$, כי</p>$$\sin(\pi-\alpha)=\sin\alpha,\qquad\sin(180^\circ-\alpha)=\sin\alpha$$<graph/><p>מכל נקודה מוסיפים סיבובים שלמים ($2\pi k$):</p>$$x=\frac\pi3+2\pi k\quad\text{או}\quad x=\left(\pi-\frac\pi3\right)+2\pi k=\frac{2\pi}3+2\pi k,\qquad k\in\mathbb Z$$<p>המורה ממליץ לסמן את שתי הנקודות על המעגל לפני שכותבים את הפתרון הכללי: $\tfrac\pi3$ ברבע הראשון, $\tfrac{2\pi}3$ ברבע השני.</p>`,
      graphs: [{ ...W, curves: [...circle(), ray(60, r`\tfrac\pi3`), ray(120, r`\pi-\tfrac\pi3`)], points: [pt(60, r`\tfrac\pi3`, 'right'), pt(120, r`\tfrac{2\pi}3`, 'left')], lines: [{ y: Math.sqrt(3) / 2, label: r`y=\tfrac{\sqrt3}2` }] }],
    },
    {
      id: 'L5.s2',
      page: 1,
      title: r`חזרה: $\cos x=\tfrac{\sqrt3}2$, ואותה משפחה בכתיב אחר`,
      body: r`<p>הקוסינוס הוא שיעור ה־$x$, ושתי הנקודות עם $x=\tfrac{\sqrt3}2$ הן שיקוף זו של זו בציר $x$: הזוויות $\alpha=\tfrac\pi6$ ו־$-\alpha$, כי</p>$$\cos(-\alpha)=\cos\alpha$$<graph/>$$x=\frac\pi6+2\pi k\quad\text{או}\quad x=-\frac\pi6+2\pi k$$<p><b>אותה משפחה בכתיב אחר.</b> את המשפחה השנייה אפשר לכתוב גם עם זווית חיובית: ב־$k=1$ מקבלים $-\tfrac\pi6+2\pi=\tfrac{-1+12}6\pi=\tfrac{11\pi}6$, ולכן</p>$$-\frac\pi6+2\pi k=\frac{11\pi}6+2\pi(k-1)$$<p>ו־$k-1$ עובר על כל השלמים בדיוק כמו $k$. בודקים: במשפחה $\tfrac{11\pi}6+2\pi k$, $k=0$ נותן $\tfrac{11\pi}6$ ו־$k=-1$ נותן $\tfrac{11\pi}6-2\pi=-\tfrac\pi6$, אותן נקודות.</p>$$x=\frac\pi6+2\pi k\quad\text{או}\quad x=\frac{11\pi}6+2\pi k$$`,
      graphs: [{ ...W, curves: [...circle(), ray(30, r`\tfrac\pi6`), ray(-30, r`-\tfrac\pi6`)], points: [pt(30, r`\tfrac\pi6`, 'right'), pt(-30, r`-\tfrac\pi6=\tfrac{11\pi}6`, 'right'), { x: Math.sqrt(3) / 2, y: 0, label: r`\tfrac{\sqrt3}2`, side: 'below' }] }],
    },
    {
      id: 'L5.s3',
      page: 3,
      title: r`חזרה: $\tan x=\tfrac1{\sqrt3}$, והמחשבון`,
      body: r`<p>לטנגנס מחזור $\pi$: זוויות שנבדלות ב־$\pi$ יושבות על אותו ישר דרך הראשית, ופוגשות את המשיק $x=1$ באותה נקודה:</p>$$\tan(\pi+\alpha)=\tan\alpha,\qquad\tan(180^\circ+\alpha)=\tan\alpha$$<graph/><p>במחשבון (במצב רדיאנים) $\tan^{-1}\tfrac1{\sqrt3}=0.523598\ldots$, וזה בדיוק $\tfrac\pi6$, ערך מהטבלה. משפחה אחת:</p>$$x=\frac\pi6+\pi k,\qquad k\in\mathbb Z$$<p>במעלות באותה דרך: $x=30^\circ+180^\circ k$. המחשבון נותן את הזווית ברדיאנים או במעלות לפי המצב שהוא מכוון אליו; שימו לב באיזה מצב אתם.</p>`,
      graphs: [{ x: [-1.5, 1.8], y: [-1.5, 1.5], curves: [...circle(), ray(30, r`\tfrac\pi6`, true)], points: [pt(30, r`\tfrac\pi6`, 'left'), pt(210, r`\pi+\tfrac\pi6`, 'below'), { x: 1, y: Math.tan(30 * D), label: r`\left(1,\tfrac1{\sqrt3}\right)`, side: 'right' }, { x: 1, y: 0, label: '(1,0)', side: 'below' }] }],
    },
    {
      id: 'L5.s4',
      page: 3,
      title: r`פתרונות מיוחדים: $\sin x=1,\ -1,\ 0$`,
      body: r`<p><b>פתרונות מיוחדים:</b> כש־$\sin x$ או $\cos x$ שווים ל־$0$, $1$ או $-1$ הנקודות על המעגל יושבות על הצירים, וקוראים אותן ישירות.</p><p><b>$\sin x=1$.</b> נקודה אחת בלבד, $(0,1)$, בזווית $90^\circ$:</p>$$x=90^\circ+360^\circ k,\qquad x=\frac\pi2+2\pi k$$<p><b>$\sin x=-1$.</b> הנקודה $(0,-1)$, בזווית $-90^\circ$:</p>$$x=-90^\circ+360^\circ k,\qquad x=-\frac\pi2+2\pi k$$<graph/><p>אפשר לכתוב גם עם הזווית החיובית: $k=1$ נותן $-90^\circ+360^\circ=270^\circ$, כלומר $x=270^\circ+360^\circ k=\tfrac{3\pi}2+2\pi k$, אותה קבוצה.</p><p><b>$\sin x=0$.</b> שתי נקודות, $(1,0)$ ו־$(-1,0)$, בזוויות $0$ ו־$\pi$:</p>$$x=0+2\pi k\quad\text{או}\quad x=\pi+2\pi k$$<graph/><p>שתי הנקודות נגדיות, נבדלות בחצי סיבוב, ולכן שתי המשפחות יחד הן כל הכפולות של $\pi$. מאחדים אותן למשפחה אחת:</p>$$x=180^\circ k,\qquad x=\pi k$$`,
      graphs: [
        { ...W, curves: circle(), points: [pt(90, r`(0,1):\ \sin x=1`, 'above'), pt(-90, r`(0,-1):\ \sin x=-1`, 'below')] },
        { ...W, curves: circle(), points: [pt(0, '(1,0)', 'right'), pt(180, '(-1,0)', 'left')] },
      ],
    },
    {
      id: 'L5.s5',
      page: 4,
      title: r`פתרונות מיוחדים: $\cos x=1,\ -1,\ 0$`,
      body: r`<p><b>$\cos x=1$.</b> הנקודה $(1,0)$: $x=360^\circ k=2\pi k$.</p><p><b>$\cos x=-1$.</b> הנקודה $(-1,0)$: $x=180^\circ+360^\circ k=\pi+2\pi k$.</p><graph/><p><b>$\cos x=0$.</b> שתי הנקודות $(0,1)$ ו־$(0,-1)$, בזוויות $\tfrac\pi2$ ו־$\tfrac{3\pi}2$:</p>$$x=\frac\pi2+2\pi k\quad\text{או}\quad x=\frac{3\pi}2+2\pi k$$<graph/><p>שוב שתי נקודות נגדיות, ולכן משפחה אחת עם מחזור $\pi$:</p>$$x=90^\circ+180^\circ k,\qquad x=\frac\pi2+\pi k$$`,
      graphs: [
        { ...W, curves: circle(), points: [pt(0, r`(1,0):\ \cos x=1`, 'right'), pt(180, r`(-1,0):\ \cos x=-1`, 'left')] },
        { ...W, curves: circle(), points: [pt(90, r`(0,1)`, 'above'), pt(-90, r`(0,-1)`, 'below')] },
      ],
    },
    {
      id: 'L5.s6',
      page: 5,
      title: r`דוגמה: $\sin(3x-10^\circ)+\sin4x=0$`,
      body: r`<p>מעבירים אגף: $\sin(3x-10^\circ)=-\sin4x$. כדי להגיע לצורה "סינוס שווה סינוס" מכניסים את המינוס לתוך הזווית. הסינוס הוא פונקציה אי־זוגית:</p>$$\sin(-\theta)=-\sin\theta$$<graph/><p>(על המעגל: הנקודה של $\theta$ היא $(a,b)$ ושל $-\theta$ היא $(a,-b)$; $\sin\theta=b$ ו־$\sin(-\theta)=-b$.) לכן</p>$$\sin(3x-10^\circ)=\sin(-4x)$$<p>אם $\sin A=\sin B$ אז $A=B+360^\circ k$ או $A=180^\circ-B+360^\circ k$.</p><p><b>אפשרות ראשונה:</b></p>$$3x-10^\circ=-4x+360^\circ k\;\Rightarrow\;7x=10^\circ+360^\circ k\;\Rightarrow\;x=\left(\tfrac{10}7\right)^\circ+\left(\tfrac{360}7\right)^\circ k$$<p><b>אפשרות שנייה:</b></p>$$3x-10^\circ=180^\circ-(-4x)+360^\circ k=180^\circ+4x+360^\circ k\;\Rightarrow\;-x=190^\circ+360^\circ k$$<p>כופלים ב־$(-1)$: $x=-190^\circ-360^\circ k$. הסימן של $k$ לא משנה ($k=1$ ו־$k=-1$ מחליפים תפקידים), ולכן $x=-190^\circ+360^\circ k$. נוח יותר עם זווית חיובית: $k=1$ נותן $-190^\circ+360^\circ=170^\circ$, כלומר $x=170^\circ+360^\circ k$.</p><p class="eq">$x=\left(\tfrac{10}7\right)^\circ+\left(\tfrac{360}7\right)^\circ k$ או $x=170^\circ+360^\circ k$</p>`,
      graphs: [{ ...W, curves: [...circle(), ray(35, r`\theta`), ray(-35, r`-\theta`)], points: [pt(35, '(a,b)', 'right'), pt(-35, '(a,-b)', 'right'), { x: 0, y: Math.sin(35 * D), label: 'b', side: 'left' }, { x: 0, y: -Math.sin(35 * D), label: '-b', side: 'left' }] }],
    },
    {
      id: 'L5.s7',
      page: 6,
      title: r`$\sin x=\cos x$, דרך I: קוסינוס כסינוס של הזווית המשלימה`,
      body: r`<p><b>דרך I.</b> במשולש ישר־זווית עם הזווית $x$: הניצב שליד $x$ הוא הניצב שמול הזווית השנייה, $\tfrac\pi2-x$, ולכן</p>$$\cos x=\frac bc=\sin\!\left(\frac\pi2-x\right)$$<p>כותבים את הקוסינוס כסינוס ומקבלים "סינוס שווה סינוס":</p>$$\sin x=\sin\!\left(\frac\pi2-x\right)$$$$x=\left(\frac\pi2-x\right)+2\pi k\quad\text{או}\quad x=\pi-\left(\frac\pi2-x\right)+2\pi k$$<p>המשפחה הראשונה: $2x=\tfrac\pi2+2\pi k\Rightarrow x=\tfrac\pi4+\pi k$. במשפחה השנייה $x=\tfrac\pi2+x+2\pi k$, ה־$x$ מצטמצם ונשאר $0=\tfrac\pi2+2\pi k$, לא ייתכן לאף $k$ שלם, ולכן אין בה פתרונות.</p><graph/><p class="eq">$x=\dfrac\pi4+\pi k$</p><p>על המעגל: הנקודות $\left(\tfrac{\sqrt2}2,\tfrac{\sqrt2}2\right)$ בזווית $\tfrac\pi4$ ו־$\left(-\tfrac{\sqrt2}2,-\tfrac{\sqrt2}2\right)$ בזווית $\tfrac{5\pi}4$ ($k=1$); בשתיהן שיעור ה־$x$ שווה לשיעור ה־$y$.</p>`,
      graphs: [{ ...W, curves: [...circle(), ray(45, r`\tfrac\pi4`, true)], points: [pt(45, r`\left(\tfrac{\sqrt2}2,\tfrac{\sqrt2}2\right)`, 'right'), pt(225, r`\tfrac{5\pi}4:\ \left(-\tfrac{\sqrt2}2,-\tfrac{\sqrt2}2\right)`, 'left')] }],
    },
    {
      id: 'L5.s8',
      page: 7,
      title: r`$\sin x=\cos x$, דרך II: חלוקה למקרים`,
      body: r`<p><b>דרך II.</b> מתחשק לחלק את שני האגפים ב־$\cos x$, אבל אסור לחלק במשהו שעלול להיות אפס. לכן מפצלים:</p><p><b>מקרה I: $\cos x\ne0$.</b> מותר לחלק:</p>$$\frac{\sin x}{\cos x}=1\;\Rightarrow\;\tan x=1\;\Rightarrow\;x=\frac\pi4+\pi k$$<p><b>מקרה II: $\cos x=0$.</b> מציבים במשוואה המקורית ומקבלים $\sin x=0$. כלומר צריך $\sin x=0$ <b>וגם</b> $\cos x=0$, אבל אין נקודה כזאת על המעגל: ב־$(0,\pm1)$ הקוסינוס 0 והסינוס $\pm1$, ב־$(\pm1,0)$ הסינוס 0 והקוסינוס $\pm1$. תמיד $\sin^2x+\cos^2x=1$, ושניהם לא יכולים להתאפס יחד. למקרה II אין פתרונות.</p><graph/><p class="eq">$x=\dfrac\pi4+\pi k$, כמו בדרך I.</p>`,
      graphs: [{ ...W, curves: circle(), points: [pt(90, r`\cos\tfrac\pi2=0,\ \sin\tfrac\pi2=1`, 'above'), pt(-90, r`\cos\left(-\tfrac\pi2\right)=0,\ \sin\left(-\tfrac\pi2\right)=-1`, 'below'), pt(0, r`\sin0=0,\ \cos0=1`, 'right', 'b'), pt(180, r`\sin\pi=0,\ \cos\pi=-1`, 'left', 'b')] }],
    },
    {
      id: 'L5.s9',
      page: 8,
      title: r`$\sin x=2\cos x$`,
      body: r`<p>אותה חלוקה למקרים.</p><p><b>מקרה I: $\cos x\ne0$.</b> מחלקים: $\tan x=2$. הערך 2 לא בטבלה, ולכן את הזווית מקבלים במחשבון: $\tan^{-1}2\approx1.107$ רדיאנים.</p>$$x=1.107+\pi k$$<p><b>מקרה II: $\cos x=0$.</b> מהמשוואה $\sin x=2\cdot0=0$, ושוב $\sin x=\cos x=0$ בלתי אפשרי: אין פתרונות.</p><p class="eq">$x=1.107+\pi k$</p>`,
    },
    {
      id: 'L5.s10',
      page: 8,
      title: r`משוואה ריבועית בסינוס: $\sin^2x+\tfrac12\sin x=0$`,
      body: r`<p>אותה פונקציה מופיעה בריבוע ובחזקה ראשונה, ולכן מציבים משתנה עזר $t=\sin x$:</p>$$t^2+\tfrac12t=0\;\Rightarrow\;t\left(t+\tfrac12\right)=0\;\Rightarrow\;t=0\quad\text{או}\quad t=-\tfrac12$$<p>חוזרים לפונקציה המקורית, שתי משוואות בסיסיות:</p><p><b>$\sin x=0$:</b> $x=\pi k$ (הנקודות $(\pm1,0)$).</p><p><b>$\sin x=-\tfrac12$:</b> הזווית מהטבלה היא $\tfrac\pi6$, ועם המינוס $\sin\left(-\tfrac\pi6\right)=-\sin\tfrac\pi6=-\tfrac12$. שתי המשפחות:</p>$$x=-\frac\pi6+2\pi k\quad\text{או}\quad x=\left(\pi-\left(-\frac\pi6\right)\right)+2\pi k=\frac{7\pi}6+2\pi k$$<graph/><p class="eq">$x=\pi k$ או $x=-\dfrac\pi6+2\pi k$ או $x=\dfrac{7\pi}6+2\pi k$</p>`,
      graphs: [{ ...W, curves: [...circle(), ray(-30, r`-\tfrac\pi6`), ray(210, r`\tfrac{7\pi}6`)], points: [pt(0, r`\sin x=0`, 'right', 'b'), pt(180, r`\sin x=0`, 'left', 'b'), pt(-30, r`-\tfrac\pi6`, 'right'), pt(210, r`\tfrac{7\pi}6`, 'left')], lines: [{ y: -0.5, label: r`y=-\tfrac12` }] }],
    },
    {
      id: 'L5.s11',
      page: 9,
      title: r`תחום הערכים: $\cos^2x+3\cos x+2=0$`,
      body: r`<p>מציבים $t=\cos x$:</p>$$t^2+3t+2=0\;\Rightarrow\;(t+1)(t+2)=0\qquad\left(\text{או בנוסחה: }t_{1,2}=\frac{-3\pm\sqrt{9-4\cdot1\cdot2}}2=\frac{-3\pm1}2\right)$$$$t=-1\quad\text{או}\quad t=-2$$<p><b>$\cos x=-1$:</b> הנקודה $(-1,0)$, $x=\pi+2\pi k$.</p><graph/><p><b>$\cos x=-2$:</b> אין פתרון! הקוסינוס הוא שיעור ה־$x$ של נקודה על מעגל היחידה, ולכן תמיד</p>$$-1\le\cos x\le1$$<p>(וכך גם הסינוס). גרף הקוסינוס נע בין הישרים $y=-1$ ו־$y=1$ ואף פעם לא מגיע ל־$-2$:</p><graph/><p class="eq">$x=\pi+2\pi k$</p>`,
      graphs: [
        { ...W, curves: circle(), points: [pt(180, r`(-1,0):\ \cos x=-1`, 'left')] },
        { x: [-7, 7], y: [-2.6, 1.8], curves: [{ f: x => Math.cos(x), label: r`y=\cos x`, at: 6.1, side: 'above' }], lines: [{ y: 1, label: '1' }, { y: -1, label: '-1' }, { y: -2, label: r`y=-2` }] },
      ],
    },
    {
      id: 'L5.s12',
      page: 11,
      title: r`הכול דרך פונקציה אחת: $\sin x-\cos^2x-\tfrac12=0$`,
      body: r`<p>יש גם סינוס וגם קוסינוס, אבל הקוסינוס בריבוע, ואת $\cos^2x$ אפשר להחליף בסינוס דרך הזהות היסודית:</p>$$\sin^2x+\cos^2x=1\;\Rightarrow\;\cos^2x=1-\sin^2x$$<p>כך הכול מתבטא בסינוס בלבד:</p>$$\sin x-(1-\sin^2x)-\tfrac12=0\;\Rightarrow\;\sin^2x+\sin x-\tfrac32=0$$<p>מציבים $t=\sin x$:</p>$$t^2+t-\tfrac32=0\;\Rightarrow\;t_{1,2}=\frac{-1\pm\sqrt{1-4\cdot1\cdot\left(-\tfrac32\right)}}2=\frac{-1\pm\sqrt7}2\approx-1.822,\ 0.8229$$<p>$\sin x=-1.822$ נפסל, כי $-1\le\sin x\le1$. נשאר $\sin x=0.8229$; הערך לא בטבלה, ובמחשבון $\sin^{-1}0.8229\approx0.966$ רדיאנים:</p>$$x=0.966+2\pi k\quad\text{או}\quad x=(\pi-0.966)+2\pi k=2.176+2\pi k$$<p class="eq">$x=0.966+2\pi k$ או $x=2.176+2\pi k$</p>`,
    },
    {
      id: 'L5.s13',
      page: 12,
      title: r`ריבוע שווה מספר: $\sin^2x=\tfrac14$`,
      body: r`<p>מציבים $t=\sin x$: $t^2=\tfrac14$, ולכן $t=\tfrac12$ או $t=-\tfrac12$. שתי משוואות בסיסיות, ולכל אחת שתי משפחות.</p><p><b>$\sin x=\tfrac12$:</b> $x=\tfrac\pi6+2\pi k$ או $x=\left(\pi-\tfrac\pi6\right)+2\pi k=\tfrac{5\pi}6+2\pi k$.</p><p><b>$\sin x=-\tfrac12$:</b> $\sin\left(-\tfrac\pi6\right)=-\sin\tfrac\pi6=-\tfrac12$, ולכן $x=-\tfrac\pi6+2\pi k$ או $x=\left(\pi-\left(-\tfrac\pi6\right)\right)+2\pi k=\tfrac{7\pi}6+2\pi k$.</p><graph/><p class="eq">$x=-\dfrac\pi6+2\pi k$ או $x=\dfrac{7\pi}6+2\pi k$ או $x=\dfrac\pi6+2\pi k$ או $x=\dfrac{5\pi}6+2\pi k$</p><p>ארבע נקודות על המעגל, אחת בכל רבע.</p>`,
      graphs: [{ ...W, curves: [...circle(), ray(30, r`\tfrac\pi6`), ray(150, r`\tfrac{5\pi}6`), ray(210, r`\tfrac{7\pi}6`), ray(-30, r`-\tfrac\pi6`)], points: [pt(30, r`\tfrac\pi6`, 'right'), pt(150, r`\tfrac{5\pi}6`, 'left'), pt(210, r`\tfrac{7\pi}6`, 'left'), pt(-30, r`-\tfrac\pi6`, 'right')] }],
    },
    {
      id: 'L5.s14',
      page: 12,
      title: r`זהויות הזווית הכפולה, ודרך שנייה ל־$\sin^2x=\tfrac14$`,
      body: r`<p><b>זהויות הזווית הכפולה:</b></p>$$\sin2x=2\sin x\cos x,\qquad\cos2x=\cos^2x-\sin^2x$$<p>בעזרת $\sin^2x+\cos^2x=1$ מקבלים לקוסינוס עוד שתי צורות: מחליפים את $\cos^2x$ ב־$1-\sin^2x$, או את $\sin^2x$ ב־$1-\cos^2x$:</p>$$\cos2x=(1-\sin^2x)-\sin^2x=1-2\sin^2x,\qquad\cos2x=\cos^2x-(1-\cos^2x)=2\cos^2x-1$$<p>מהצורה הראשונה מבודדים את $\sin^2x$:</p>$$2\sin^2x=1-\cos2x\;\Rightarrow\;\sin^2x=\frac{1-\cos2x}2$$<p>(ובאותה דרך $\cos^2x=\dfrac{1+\cos2x}2$; עם חצי זווית: $\sin^2\tfrac\theta2=\dfrac{1-\cos\theta}2$.)</p><p><b>דרך שנייה ל־$\sin^2x=\tfrac14$:</b> במקום שורש, מחליפים את הריבוע בקוסינוס של הזווית הכפולה:</p>$$\frac{1-\cos2x}2=\frac14\;\Rightarrow\;1-\cos2x=\frac12\;\Rightarrow\;\cos2x=\frac12$$<p>"הזווית" היא $2x$, ו־$\cos\tfrac\pi3=\tfrac12$:</p>$$2x=\frac\pi3+2\pi k\quad\text{או}\quad2x=-\frac\pi3+2\pi k\qquad\Rightarrow\qquad x=\frac\pi6+\pi k\quad\text{או}\quad x=-\frac\pi6+\pi k$$<p>קיבלנו ביטוי שנראה אחר: שתי משפחות עם מחזור $\pi$ במקום ארבע עם מחזור $2\pi$. בודקים על המעגל: $\tfrac\pi6+\pi k$ נותן ב־$k=0,1$ את $\tfrac\pi6$ ו־$\tfrac{7\pi}6$, ו־$-\tfrac\pi6+\pi k$ נותן $-\tfrac\pi6$ ו־$\tfrac{5\pi}6$, בדיוק ארבע הנקודות של הדרך הראשונה. הפתרונות זהים.</p><graph/>`,
      graphs: [{ ...W, curves: [...circle(), ray(30, r`\tfrac\pi6+\pi k`, true), ray(-30, r`-\tfrac\pi6+\pi k`, true)], points: [pt(30, r`\tfrac\pi6\ (k=0)`, 'right'), pt(210, r`\tfrac{7\pi}6\ (k=1)`, 'left'), pt(-30, r`-\tfrac\pi6\ (k=0)`, 'right', 'b'), pt(150, r`\tfrac{5\pi}6\ (k=1)`, 'left', 'b')] }],
    },
    {
      id: 'L5.s15',
      page: 14,
      title: r`תחומי ההגדרה של הפונקציות הטריגונומטריות`,
      body: r`<p>$\sin x$ ו־$\cos x$ מוגדרים לכל $x$ ממשי. הטנגנס $\tan x=\dfrac{\sin x}{\cos x}$ מוגדר רק כשהמכנה שונה מאפס:</p>$$\tan x\ \text{מוגדר כאשר}\ x\ne\frac\pi2+\pi k\qquad(x\ne90^\circ+180^\circ k)$$<p>והקוטנגנס $\cot x=\dfrac{\cos x}{\sin x}$ מוגדר כש־$\sin x\ne0$:</p>$$\cot x\ \text{מוגדר כאשר}\ x\ne\pi k\qquad(x\ne180^\circ k)$$<p>במשוואה שיש בה טנגנס או קוטנגנס רושמים את התחום בהתחלה, ופוסלים בסוף פתרון שנופל עליו.</p>`,
    },
    {
      id: 'L5.s16',
      page: 15,
      title: r`אי־שוויון לוגריתמי עם בסיס משתנה: $\log_x(3x)>\log_x(2x+3)$`,
      body: r`<p>בסוף השיעור עוד תרגיל באי־שוויונים לוגריתמיים, והפעם הבסיס תלוי ב־$x$.</p><p><b>תחום הגדרה:</b> הבסיס חיובי ושונה מ־1, ושני הארגומנטים חיוביים:</p>$$\begin{cases}0<x\ne1\\3x>0\\2x+3>0\end{cases}\;\Rightarrow\;\begin{cases}0<x\ne1\\x>0\\x>-\tfrac32\end{cases}$$<graph/><p class="eq">תחום: $0<x\ne1$</p><p>עכשיו מפצלים לפי הבסיס, כי לא יודעים אם הלוגריתם עולה או יורד.</p><p><b>מקרה I: $x>1$.</b> הלוגריתם עולה, $\log_a x_1>\log_a x_2\iff x_1>x_2$ (עבור $a>1$):</p>$$3x>2x+3\;\Rightarrow\;x>3$$<p>חותכים עם תנאי המקרה $x>1$: $x>3$.</p><p><b>מקרה II: $0<x<1$.</b> הלוגריתם יורד, הופכים כיוון, $\log_a x_1>\log_a x_2\iff x_1<x_2$ (עבור $0<a<1$):</p>$$3x<2x+3\;\Rightarrow\;x<3$$<p>חותכים עם $0<x<1$: כל הקטע $0<x<1$.</p><graph/><p><b>איחוד המקרים:</b></p><p class="eq">$0<x<1$ או $x>3$</p>`,
      graphs: [
        { x: [-3, 4], marks: [{ from: 0, to: Infinity, label: r`0<x\ne1`, tone: 'a' }, { from: 0, to: Infinity, label: r`x>0`, tone: 'b' }, { from: -1.5, to: Infinity, label: r`x>-\tfrac32`, tone: 'a' }, { from: 0, to: Infinity, label: r`0<x\ne1` }] },
        { x: [-1, 5], marks: [{ from: 1, to: Infinity, label: r`x>1`, tone: 'b' }, { from: 3, to: Infinity, label: r`x>3`, tone: 'a' }, { from: 0, to: 1, label: r`0<x<1`, tone: 'b' }, { from: -Infinity, to: 3, label: r`x<3`, tone: 'a' }, { from: 0, to: 1, label: r`0<x<1` }, { from: 3, to: Infinity, label: r`x>3` }] },
      ],
    },
    {
      id: 'L5.s17',
      page: 16,
      title: r`פירוק לגורמים: $2\sin^2x\cos x+\sin^2x-2\cos x-1=0$`,
      body: r`<p>ארבעה איברים: מקבצים ומוציאים גורם משותף:</p>$$\sin^2x(2\cos x+1)-(2\cos x+1)=0\;\Rightarrow\;(\sin^2x-1)(2\cos x+1)=0$$<p>מכפלה שווה אפס כשאחד הגורמים אפס:</p>$$\sin^2x-1=0\quad\text{או}\quad2\cos x+1=0$$<p><b>מהגורם הראשון:</b> $\sin^2x=1$, כלומר $\sin x=1$ או $\sin x=-1$:</p>$$x=\frac\pi2+2\pi k\quad\text{או}\quad x=-\frac\pi2+2\pi k$$<graph/><p>שתי הנקודות $(0,1)$ ו־$(0,-1)$ נגדיות, ולכן מאחדים: $x=\tfrac\pi2+\pi k$.</p><p><b>מהגורם השני:</b> $\cos x=-\tfrac12$. הזווית מהטבלה היא $\tfrac\pi3$, וברבע השני $\cos\left(\pi-\tfrac\pi3\right)=-\cos\tfrac\pi3=-\tfrac12$, כלומר $\alpha=\tfrac{2\pi}3$:</p>$$x=\frac{2\pi}3+2\pi k\quad\text{או}\quad x=-\frac{2\pi}3+2\pi k$$<graph/><p>את המשפחה השנייה אפשר לכתוב גם עם זווית חיובית: $k=1$ נותן $-\tfrac{2\pi}3+2\pi=\tfrac{4\pi}3$.</p><p class="eq">$x=\dfrac\pi2+\pi k$ או $x=\dfrac{2\pi}3+2\pi k$ או $x=\dfrac{4\pi}3+2\pi k$</p>`,
      graphs: [
        { ...W, curves: circle(), points: [pt(90, r`\tfrac\pi2:\ \sin x=1`, 'above'), pt(-90, r`-\tfrac\pi2:\ \sin x=-1`, 'below')] },
        { ...W, curves: [...circle(), ray(120, r`\tfrac{2\pi}3`), ray(240, r`-\tfrac{2\pi}3`)], points: [pt(120, r`\tfrac{2\pi}3`, 'left'), pt(240, r`-\tfrac{2\pi}3=\tfrac{4\pi}3`, 'left'), { x: -0.5, y: 0, label: r`-\tfrac12`, side: 'right' }] },
      ],
    },
  ],
  techniques: [
    {
      id: 'L5.markcircle',
      section: 'L5.s1',
      title: r`לסמן את הנקודות על המעגל`,
      rule: r`לפני שכותבים פתרון כללי מסמנים על מעגל היחידה את הנקודות עם הערך הנתון: לסינוס שתי נקודות עם אותו $y$ ($\alpha$ ו־$\pi-\alpha$), לקוסינוס שתי נקודות עם אותו $x$ ($\pm\alpha$), לטנגנס שתי נקודות נגדיות על ישר אחד ($\alpha$ ו־$\pi+\alpha$). כל נקודה היא משפחה $+2\pi k$; לטנגנס משפחה אחת $+\pi k$.`,
    },
    {
      id: 'L5.represent',
      section: 'L5.s2',
      title: r`אותה משפחה, נציג אחר`,
      rule: r`$-\tfrac\pi6+2\pi k$ ו־$\tfrac{11\pi}6+2\pi k$ הן אותה קבוצה: מוסיפים מחזור שלם לנציג ו־$k$ "זז" ב־1, וזה לא משנה כלום כי $k$ עובר על כל השלמים. בודקים בהצבת $k=0,\pm1$ בשתי הצורות ורואים את אותן נקודות.`,
    },
    {
      id: 'L5.calcangle',
      section: 'L5.s3',
      title: r`זווית שאינה בטבלה: מחשבון`,
      rule: r`כשהערך לא בטבלה, $\sin^{-1}$, $\cos^{-1}$ או $\tan^{-1}$ במחשבון נותנים את $\alpha$ (ברדיאנים או במעלות לפי מצב המחשבון), וכותבים איתו את המשפחות הרגילות: $\tan^{-1}2\approx1.107$, $\sin^{-1}0.8229\approx0.966$. ערך שיוצא מוכר ($0.5236=\tfrac\pi6$) כותבים מהטבלה.`,
    },
    {
      id: 'L5.special',
      section: 'L5.s4',
      title: r`סינוס וקוסינוס שווים ל־$0,\ 1,\ -1$`,
      rule: r`קוראים ישר מהנקודות שעל הצירים: $\sin x=1\Rightarrow x=\tfrac\pi2+2\pi k$; $\sin x=-1\Rightarrow x=-\tfrac\pi2+2\pi k$ ($=\tfrac{3\pi}2+2\pi k$); $\sin x=0\Rightarrow x=\pi k$; $\cos x=1\Rightarrow x=2\pi k$; $\cos x=-1\Rightarrow x=\pi+2\pi k$; $\cos x=0\Rightarrow x=\tfrac\pi2+\pi k$. במעלות: $\pi=180^\circ$.`,
    },
    {
      id: 'L5.merge',
      section: 'L5.s4',
      title: r`נקודות נגדיות: משפחה אחת עם $\pi k$`,
      rule: r`כששתי המשפחות הן נקודות נגדיות על המעגל (נבדלות ב־$\pi$), מאחדים אותן למשפחה אחת עם מחזור $\pi$: $0+2\pi k$ ו־$\pi+2\pi k$ הם $\pi k$; $\tfrac\pi2+2\pi k$ ו־$-\tfrac\pi2+2\pi k$ הם $\tfrac\pi2+\pi k$. כך גם $\sin^2x=1$ או $\cos^2x=1$.`,
    },
    {
      id: 'L5.negsin',
      section: 'L5.s6',
      title: r`מינוס סינוס לתוך הזווית`,
      rule: r`$\sin A=-\sin B$ הופכים ל־$\sin A=\sin(-B)$ כי $\sin(-\theta)=-\sin\theta$, ואז שתי המשפחות של "סינוס שווה סינוס": $A=-B+360^\circ k$ או $A=180^\circ+B+360^\circ k$. לקוסינוס: $-\cos B=\cos(180^\circ-B)$.`,
    },
    {
      id: 'L5.sincos',
      section: 'L5.s7',
      title: r`$\sin x=\cos x$, דרך I: $\cos x=\sin\left(\tfrac\pi2-x\right)$`,
      rule: r`כותבים את הקוסינוס כסינוס של הזווית המשלימה ומקבלים "סינוס שווה סינוס": $\sin x=\sin\left(\tfrac\pi2-x\right)$. המשפחה הראשונה נותנת $x=\tfrac\pi4+\pi k$; בשנייה ה־$x$ מצטמצם ונשאר $0=\tfrac\pi2+2\pi k$, שקר, ולכן אין בה פתרונות.`,
    },
    {
      id: 'L5.divcos',
      section: 'L5.s8',
      title: r`חלוקה ב־$\cos x$: שני מקרים`,
      rule: r`ב־$\sin x=a\cos x$ לא מחלקים סתם. מקרה I $\cos x\ne0$: מחלקים ומקבלים $\tan x=a$, $x=\alpha+\pi k$. מקרה II $\cos x=0$: מציבים במקורית ומקבלים גם $\sin x=0$, ואין נקודה על המעגל שבה שניהם אפס ($\sin^2x+\cos^2x=1$), לכן אין פתרון. הפתרון הוא של מקרה I בלבד.`,
    },
    {
      id: 'L5.subst',
      section: 'L5.s10',
      title: r`הצבה $t=\sin x$`,
      rule: r`כשאותה פונקציה מופיעה בריבוע ובחזקה ראשונה, מסמנים $t=\sin x$ (או $\cos x$, $\tan x$), פותרים את המשוואה הריבועית ב־$t$ (פירוק או נוסחה), וחוזרים: כל ערך של $t$ הוא משוואה בסיסית $\sin x=t$ עם המשפחות שלה. הפתרון הוא איחוד כל המשפחות.`,
    },
    {
      id: 'L5.range',
      section: 'L5.s11',
      title: r`תחום הערכים: $-1\le\sin x,\cos x\le1$`,
      rule: r`סינוס וקוסינוס הם שיעורי נקודה על מעגל היחידה, ולכן תמיד בין $-1$ ל־$1$. ערך $t$ מחוץ לקטע ($\cos x=-2$, $\sin x=-1.822$) נפסל ולא נותן פתרונות. לטנגנס ולקוטנגנס אין מגבלה כזאת.`,
    },
    {
      id: 'L5.onefunc',
      section: 'L5.s12',
      title: r`הכול דרך פונקציה אחת`,
      rule: r`כשיש $\sin x$ לצד $\cos^2x$ (או להפך), מחליפים $\cos^2x=1-\sin^2x$ (או $\sin^2x=1-\cos^2x$) ומקבלים משוואה ריבועית בפונקציה אחת, ואז הצבה $t$. כך גם עם $\cos2x$: כותבים אותו כ־$1-2\sin^2x$ או $2\cos^2x-1$ לפי הפונקציה שכבר יש.`,
    },
    {
      id: 'L5.sqeq',
      section: 'L5.s13',
      title: r`ריבוע של פונקציה שווה מספר`,
      rule: r`$\sin^2x=a$ ($0<a<1$): מוציאים שורש עם $\pm$, $\sin x=\sqrt a$ או $\sin x=-\sqrt a$, ולכל אחת שתי משפחות: ארבע נקודות על המעגל, אחת בכל רבע. אותו דבר ל־$\cos^2x=a$ ו־$\tan^2x=a$ (שם שתי משפחות $\pm\alpha+\pi k$).`,
    },
    {
      id: 'L5.cos2forms',
      section: 'L5.s14',
      title: r`$\cos2x$ בשלוש צורות, ו־$\sin^2x=\dfrac{1-\cos2x}2$`,
      rule: r`$\cos2x=\cos^2x-\sin^2x=1-2\sin^2x=2\cos^2x-1$ (מציבים $\sin^2x+\cos^2x=1$). מכאן $\sin^2x=\dfrac{1-\cos2x}2$ ו־$\cos^2x=\dfrac{1+\cos2x}2$: ריבוע של פונקציה הופך לקוסינוס של הזווית הכפולה, ו־$\sin^2x=a$ נפתר כ־$\cos2x=1-2a$.`,
    },
    {
      id: 'L5.sameset',
      section: 'L5.s14',
      title: r`פתרונות שנראים שונים: לבדוק על המעגל`,
      rule: r`שני פתרונות כלליים יכולים להיות אותה קבוצה בכתיב אחר ($\pm\tfrac\pi6+\pi k$ מול ארבע המשפחות עם $2\pi k$). מציבים $k=0,1$ בכל משפחה ומסמנים על המעגל: אם מתקבלות אותן נקודות, הפתרונות זהים.`,
    },
    {
      id: 'L5.tandomain',
      section: 'L5.s15',
      title: r`תחום ההגדרה של טנגנס וקוטנגנס`,
      rule: r`$\sin x$ ו־$\cos x$ מוגדרים לכל $x$. $\tan x$ דורש $\cos x\ne0$: $x\ne\tfrac\pi2+\pi k$ ($90^\circ+180^\circ k$); $\cot x$ דורש $\sin x\ne0$: $x\ne\pi k$ ($180^\circ k$). במשוואה עם טנגנס או קוטנגנס רושמים את התחום בהתחלה ופוסלים פתרון שנופל עליו.`,
    },
    {
      id: 'L5.logvarbase',
      section: 'L5.s16',
      title: r`לוג בבסיס $x$: שני מקרים`,
      rule: r`תחום: $0<x\ne1$ וכל ארגומנט $>0$. מקרה I $x>1$: הלוגריתם עולה, עוברים לארגומנטים באותו כיוון; מקרה II $0<x<1$: יורד, הופכים כיוון. כל מקרה חותכים עם תנאי המקרה (ועם התחום), ובסוף מאחדים את שני המקרים ב"או".`,
    },
    {
      id: 'L5.factor',
      section: 'L5.s17',
      title: r`פירוק לגורמים: מכפלה שווה אפס`,
      rule: r`כשיש כמה איברים, מקבצים ומוציאים גורם משותף עד שמקבלים $(\ldots)(\ldots)=0$, ואז כל גורם בנפרד שווה אפס: כל גורם הוא משוואה בסיסית, והפתרון הוא איחוד המשפחות של כולם. גם $\sin^2x-1=0$ הוא גורם: $\sin x=\pm1$.`,
    },
  ],
};

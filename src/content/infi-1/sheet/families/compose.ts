import type { IdeaFamily } from '../../../types';

const r = String.raw;

const f = (x: number) => (2 - 3 * x) / (2 * x - 5);
const fInv = (x: number) => (5 * x + 2) / (2 * x + 3);

/** Composition and inverse: the order of a composition, the swap of domain and image, naming an inverse-trig angle. */
export const compose: IdeaFamily = {
  id: 'compose',
  title: r`הרכבה והפוכה`,
  ideas: [
    {
      id: 'I.inside-out',
      lesson: 'L2',
      title: r`מה קורה ל־x קודם: פנימית וחיצונית`,
      why: r`$(f\circ g)(x)=f\big(g(x)\big)$: קודם $g$ פועלת על $x$, ואחר כך $f$ על התוצאה. קוראים נוסחה בסדר שבו מחשבים אותה: הפעולה הראשונה על $x$ היא הפנימית, וכל השאר חיצונית. אותו סדר עונה על פירוק להרכבה, על התחום של הרכבה (קודם $x$ בתחום הפנימית, אחר כך $g(x)$ בתחום החיצונית), על זוגיות של הרכבה ועל גבול של הרכבה.`,
      example: {
        prob: r`$h(x)=\dfrac{\sqrt{x-1}+3}{2-\sqrt{x-1}}$. מצאו פונקציות $f$ ו־$g$ כך ש־$h=f\circ g$. (תרגיל 8.2, עמ' 60)`,
        steps: [
          r`<b>מה מחשבים קודם?</b> $\sqrt{x-1}$: הוא מופיע פעמיים, וכל השאר נבנה ממנו.`,
          r`<b>הפנימית</b> היא הביטוי הזה: $g(x)=\sqrt{x-1}$.`,
          r`<b>החיצונית.</b> מחליפים אותו בכל מקום במשתנה $u$, ולא נשאר $x$: $f(u)=\dfrac{u+3}{2-u}$.`,
          r`<b>בדיקה.</b> $f\big(g(x)\big)=\dfrac{\sqrt{x-1}+3}{2-\sqrt{x-1}}=h(x)$. גם התחומים מתאימים: $h$ מוגדרת ל־$x\ge1$, $x\ne5$, כלומר $x\in\operatorname{Dom}g$ ו־$g(x)\ne2$.`,
        ],
        answer: r`$g(x)=\sqrt{x-1}$, $f(x)=\dfrac{x+3}{2-x}$.`,
      },
      more: [
        {
          lesson: 'L2',
          prob: r`$f(x)=\sqrt{3-x}$, $g(x)=\sqrt{x-1}$: האם ניתן לבצע את $g\circ f$? אם לא, מצאו תחום רחב ככל שניתן שבו היא מוגדרת. (תרגיל 7.2, עמ' 60)`,
          move: r`$f$ פועלת קודם: $x\le3$. אחר כך $g$ דורשת $f(x)\ge1$: $\sqrt{3-x}\ge1\iff x\le2$. לכן $(g\circ f)(x)=\sqrt{\sqrt{3-x}-1}$, מוגדרת על $(-\infty,2]$.`,
        },
        {
          lesson: 'L2',
          prob: r`$f$ אי־זוגית ו־$g$ זוגית, שתיהן מוגדרות על $\mathbb R$. האם $f\circ g$ זוגית, אי־זוגית או לא ניתנת לאפיון? (תרגיל 10.4, עמ' 61)`,
          move: r`מבפנים החוצה: קודם הנתון על הפנימית, $g(-x)=g(x)$. לכן $(f\circ g)(-x)=f\big(g(-x)\big)=f\big(g(x)\big)$: זוגית, בלי להשתמש בכך ש־$f$ אי־זוגית.`,
        },
        {
          lesson: 'L3',
          prob: r`חשבו $\lim_{x\to2}\sqrt[5]{\dfrac{2x^3+4x+8}{5x-9}}$. (תרגיל 5.8, עמ' 112)`,
          move: r`הפנימית היא השבר, והחיצונית השורש החמישי. קודם הגבול של הפנימית, $\tfrac{16+8+8}{1}=32$, ואחר כך החיצונית עליו: $\sqrt[5]{32}=2$.`,
        },
      ],
    },
    {
      id: 'I.swap-domain-image',
      lesson: 'L2',
      title: r`בהפוכה תחום ותמונה מתחלפים`,
      why: r`ההפוכה מחזירה כל ערך של $f$ אל ה־$x$ שנתן אותו: היא מוגדרת בדיוק על התמונה של $f$, והערכים שלה הם התחום של $f$. לכן אחרי שמוצאים את התמונה, התחום והטווח של $f^{-1}$ כבר ידועים. ב־$\arcsin$, $\arccos$, $\arctan$ ו־$\operatorname{arccot}$ הטווח הוא הקטע שאליו צמצמו את $\sin$, $\cos$, $\tan$ ו־$\cot$, והוא שקובע איזו זווית היא התשובה.`,
      example: {
        prob: r`$f(x)=\dfrac{2-3x}{2x-5}:\ \left\{x\in\mathbb R\mid x\ne\tfrac52\right\}\to\mathbb R$. בדקו האם $f$ הפיכה. אם לא, הגדירו פונקציה הפיכה בתחום הרחב ביותר וחשבו את ההפוכה. (תרגיל 1.1, עמ' 75)`,
        steps: [
          r`<b>מבודדים את $x$.</b> $y(2x-5)=2-3x\Rightarrow x(2y+3)=2+5y\Rightarrow x=\dfrac{2+5y}{2y+3}$, בתנאי $y\ne-\tfrac32$. לכל $y$ כזה יש $x$ אחד בלבד, ולכן $f$ חח"ע.`,
          r`<b>ה־$x$ בתחום?</b> $\dfrac{2+5y}{2y+3}=\dfrac52\iff4+10y=10y+15$, סתירה: ה־$x$ שהתקבל אף פעם אינו $\tfrac52$. לכן $\operatorname{Im}f=\mathbb R\setminus\left\{-\tfrac32\right\}$, ו־$f$ אינה על $\mathbb R$.`,
          r`<b>מגדירים מחדש.</b> $f:\mathbb R\setminus\left\{\tfrac52\right\}\to\mathbb R\setminus\left\{-\tfrac32\right\}$ חח"ע ועל, ולכן הפיכה.`,
          r`<b>מחליפים תחום ותמונה.</b> $f^{-1}(x)=\dfrac{5x+2}{2x+3}$, והתחום שלה הוא התמונה של $f$: $f^{-1}:\mathbb R\setminus\left\{-\tfrac32\right\}\to\mathbb R\setminus\left\{\tfrac52\right\}$. בגרף, האסימפטוטות $x=\tfrac52$ ו־$y=-\tfrac32$ מתחלפות ל־$x=-\tfrac32$ ו־$y=\tfrac52$.`,
          r`<b>בדיקה.</b> $f(0)=-\tfrac25$, ו־$f^{-1}\left(-\tfrac25\right)=\dfrac{-2+2}{-\tfrac45+3}=0$.`,
        ],
        answer: r`$f$ חח"ע אבל אינה על $\mathbb R$, ולכן אינה הפיכה. $f:\mathbb R\setminus\left\{\tfrac52\right\}\to\mathbb R\setminus\left\{-\tfrac32\right\}$ הפיכה, ו־$f^{-1}(x)=\dfrac{5x+2}{2x+3}$, $f^{-1}:\mathbb R\setminus\left\{-\tfrac32\right\}\to\mathbb R\setminus\left\{\tfrac52\right\}$.`,
        graph: {
          x: [-7, 7], y: [-7, 7],
          curves: [
            { f: x => (x === 2.5 ? NaN : f(x)), label: r`f`, at: 5, side: 'below' },
            { f: x => (x === -1.5 ? NaN : fInv(x)), label: r`f^{-1}`, at: -5, side: 'above', tone: 'b' },
            { f: x => x, label: r`y=x`, at: 6, side: 'above', tone: 'out' },
          ],
          lines: [{ y: -1.5, label: r`y=-\tfrac32` }, { y: 2.5, label: r`y=\tfrac52` }],
          points: [
            { x: 0, y: -0.4, label: r`\left(0,-\tfrac25\right)`, side: 'right' },
            { x: -0.4, y: 0, label: r`\left(-\tfrac25,0\right)`, side: 'above', tone: 'b' },
          ],
        },
      },
      more: [
        {
          lesson: 'L2',
          prob: r`חשבו $\operatorname{arccot}(-1)$. (תרגיל 2.4, עמ' 75)`,
          move: r`$\cot$ צומצם ל־$(0,\pi)$, וזה הטווח של $\operatorname{arccot}$. מבין הזוויות שבהן $\cot=-1$, רק $\tfrac{3\pi}4$ בטווח ($-\tfrac\pi4$ לא). התשובה $\tfrac{3\pi}4$.`,
        },
        {
          lesson: 'L2',
          prob: r`חשבו $\arcsin\left(\sin\tfrac{5\pi}7\right)$. (תרגיל 5.2, עמ' 75)`,
          move: r`$\arcsin$ מחזירה רק זוויות ב־$\left[-\tfrac\pi2,\tfrac\pi2\right]$, ו־$\tfrac{5\pi}7$ לא שם. מחפשים בטווח זווית עם אותו סינוס: $\sin\tfrac{5\pi}7=\sin\left(\pi-\tfrac{5\pi}7\right)=\sin\tfrac{2\pi}7$, ולכן התשובה $\tfrac{2\pi}7$.`,
        },
      ],
    },
    {
      id: 'I.name-angle',
      lesson: 'L2',
      title: r`מסמנים זווית`,
      why: r`ביטוי כמו $\arcsin a$ הוא זווית. כשמסמנים אותו $\theta$ מקבלים שתי עובדות: $\sin\theta=a$, ו־$\theta$ בקטע $\left[-\tfrac\pi2,\tfrac\pi2\right]$. מכאן זו טריגונומטריה רגילה: פיתגורס נותן את שאר הפונקציות עד כדי סימן, והקטע קובע את הסימן.`,
      example: {
        prob: r`בטאו את $\cot(\arcsin x)$ כפונקציה של $x$ ורשמו את תחום הקיום של הזהות. (תרגיל 9.3, עמ' 76)`,
        steps: [
          r`<b>מסמנים.</b> $\theta=\arcsin x$: $\sin\theta=x$, ו־$\theta\in\left[-\tfrac\pi2,\tfrac\pi2\right]$.`,
          r`<b>פיתגורס.</b> $\cos^2\theta=1-\sin^2\theta=1-x^2$, כלומר $\cos\theta=\pm\sqrt{1-x^2}$.`,
          r`<b>הסימן מהקטע.</b> ב־$\left[-\tfrac\pi2,\tfrac\pi2\right]$, $\cos\theta\ge0$, ולכן $\cos\theta=\sqrt{1-x^2}$.`,
          r`<b>מרכיבים.</b> $\cot\theta=\dfrac{\cos\theta}{\sin\theta}=\dfrac{\sqrt{1-x^2}}x$.`,
          r`<b>תחום הזהות.</b> $-1\le x\le1$ (התחום של $\arcsin$), ו־$x\ne0$: שם $\theta=0$, ו־$\cot0$ לא מוגדר.`,
        ],
        answer: r`$\cot(\arcsin x)=\dfrac{\sqrt{1-x^2}}x$ לכל $-1\le x\le1$, $x\ne0$.`,
      },
      more: [
        {
          lesson: 'L2',
          prob: r`נתון $\theta=\arctan\left(-\sqrt3\right)$. חשבו את $\cos\theta$. (תרגיל 4.1, עמ' 75)`,
          move: r`$\tan\theta=-\sqrt3$ ו־$\theta\in\left(-\tfrac\pi2,\tfrac\pi2\right)$, ולכן $\theta=-\tfrac\pi3$ ו־$\cos\theta=\tfrac12$. (גם בלי הטבלה: $\cos^2\theta=\tfrac1{1+\tan^2\theta}=\tfrac14$, והקטע נותן $\cos\theta>0$.)`,
        },
        {
          lesson: 'L2',
          prob: r`מצאו את תחום ההגדרה של הזהות $\arctan x=\operatorname{arccot}\left(\tfrac1x\right)$ והוכיחו אותה. (תרגיל 11.2, עמ' 76)`,
          move: r`מסמנים $\theta=\arctan x$: $\tan\theta=x$, $\theta\in\left(-\tfrac\pi2,\tfrac\pi2\right)$, ולכן $\cot\theta=\tfrac1x$. זו $\operatorname{arccot}\tfrac1x$ רק כש־$\theta\in(0,\pi)$, כלומר $x>0$: שם הזהות נכונה. ל־$x<0$, $\operatorname{arccot}\tfrac1x=\pi+\arctan x$.`,
        },
      ],
    },
    {
      id: 'I.substitute-inner',
      lesson: 'L5',
      title: r`גבול של הרכבה: מציבים t לביטוי הפנימי`,
      why: r`כשהחיצונית רציפה בנקודה שאליה הפנימית שואפת, $\lim f(g(x))=f(\lim g(x))$. לכן מסמנים $t=$ הביטוי הפנימי, כותבים לאן $t$ שואף, וממשיכים בגבול לפי $t$, שהוא בדרך כלל פשוט ($\arcsin t$, $a^t$, $\ln t$, $\tfrac{\sin t}t$). לפני ההצבה בודקים תחום: אם בצד אחד של הנקודה (או בכלל ליד הנקודה) הפונקציה לא מוגדרת, הגבול לא קיים, ואם $t$ מתקרב לקצה התחום של החיצונית צריך רציפות חד־צדדית ו־$t$ מהצד הנכון.`,
      example: {
        prob: r`בדקו האם $\lim_{x\to2^-}\arcsin\left(-x^2+3\right)$ קיים, ואם כן חשבו אותו. (תרגיל 9.2, עמ' 155)`,
        steps: [
          r`<b>תחום:</b> $-1\le3-x^2\le1\iff2\le x^2\le4$: ליד $2$ מוגדרת רק משמאל, ולכן הגבול החד־צדדי משמאל הוא שנשאל.`,
          r`<b>מציבים</b> $t=3-x^2$: כש־$x\to2^-$, $x^2\to4^-$ ולכן $t\to-1^+$.`,
          r`<b>החיצונית:</b> $\arcsin$ רציפה (מימין) ב־$-1$, ו־$t\ge-1$: $\lim_{t\to-1^+}\arcsin t=\arcsin(-1)=-\tfrac\pi2$.`,
        ],
        answer: r`$-\tfrac\pi2$`,
      },
      more: [
        {
          lesson: 'L5',
          prob: r`חשבו $\lim_{x\to\infty}\cos\tfrac1x$. (דוגמה בחוברת, עמ' 150)`,
          move: r`$t=\tfrac1x\to0$, ו־$\cos$ רציפה ב־$0$: $\cos0=1$.`,
        },
        {
          lesson: 'L5',
          prob: r`חשבו $\lim_{x\to1^-}\dfrac{\arcsin x}{\tan\frac{\pi x}2}$. (תרגיל 9.8, עמ' 156)`,
          move: r`שתי הצבות: $\arcsin x\to\arcsin1=\tfrac\pi2$, ו־$t=\tfrac{\pi x}2\to\tfrac\pi2^-$ נותן $\tan t\to\infty$. מספר חלקי אינסוף: $0$.`,
        },
      ],
    },
  ],
};

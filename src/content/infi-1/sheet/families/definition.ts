import type { IdeaFamily } from '../../../types';

const r = String.raw;

const par41 = (x: number) => 2 * x * x + 3 * x - 1;

/**
 * Definitions and conditions: unfold a definition into the conditions it lists, collect the conditions of every part of a
 * formula, prove one-to-one from an assumed equality, check a theorem's conditions before using it, and the (ε, δ) proof.
 * Examples are book exercises that were not assigned (homework.md of lessons 1–3), or worked examples in the book's notes.
 */
export const definition: IdeaFamily = {
  id: 'definition',
  title: r`הגדרות ותנאים`,
  ideas: [
    {
      id: 'I.unfold-definition',
      lesson: 'L1',
      title: r`פותחים את ההגדרה לתנאים ובודקים כל אחד`,
      why: r`כל מושג בקורס (פונקציה, על, זוגית, הפיכה, הרכבה שניתן לבצע) מוגדר כרשימת תנאים שצריכים להתקיים <b>לכל</b> $x$. כותבים את ההגדרה כרשימה ובודקים כל תנאי על הנתונים: כדי לאשר צריך את כולם לכל $x$, וכדי לפסול מספיק תנאי אחד שנכשל בנקודה אחת.`,
      example: {
        prob: r`האם ההתאמה $f(x)=3x+4:\ \mathbb R\to\mathbb R^+$ מהווה פונקציה? נמקו! (תרגיל 2.1, עמ' 41)`,
        steps: [
          r`<b>פותחים את ההגדרה.</b> התאמה מ־$A$ ל־$B$ היא פונקציה אם לכל $x\in A$: (1) יש לו תמונה, (2) התמונה יחידה, (3) התמונה ב־$B$. כאן $A=\mathbb R$ ו־$B=\mathbb R^+$, שבקורס כולל את $0$.`,
          r`<b>תנאי (1).</b> $3x+4$ מוגדר לכל $x\in\mathbb R$: אין מכנה ואין שורש.`,
          r`<b>תנאי (2).</b> נוסחה אחת בלי $\pm$: לכל $x$ ערך אחד.`,
          r`<b>תנאי (3).</b> צריך $3x+4\ge0$, וזה נכשל לכל $x<-\tfrac43$. למשל $f(-2)=-6+4=-2\notin\mathbb R^+$.`,
          r`<b>מסקנה.</b> תנאי (3) נכשל בנקודה $x=-2$, שנמצאת בתחום, ולכן זו לא פונקציה.`,
        ],
        answer: r`לא פונקציה: $x=-2\in\mathbb R$, אבל $f(-2)=-2\notin\mathbb R^+$.`,
        graph: {
          x: [-3.5, 2], y: [-3, 5],
          curves: [{ f: x => 3 * x + 4, label: r`3x+4`, at: 0, side: 'below' }],
          points: [{ x: -2, y: -2, label: r`(-2,-2)`, side: 'right', tone: 'out' }, { x: -4 / 3, y: 0, label: r`-\tfrac43`, side: 'above' }],
          marks: [{ from: -4 / 3, to: Infinity, closed: true, label: r`3x+4\ge0` }],
        },
      },
      more: [
        {
          lesson: 'L1',
          prob: r`בדקו זוגיות: $f(x)=\sqrt[3]x+x$. (תרגיל 5.5, עמ' 42)`,
          move: r`אי־זוגית פירושה: התחום סימטרי <b>וגם</b> $f(-x)=-f(x)$ לכל $x$. התחום $\mathbb R$, ו־$f(-x)=-\sqrt[3]x-x=-f(x)$: אי־זוגית.`,
        },
        {
          lesson: 'L1',
          prob: r`$f(x)=3-\sqrt{x^2-1}:\ (-\infty,-1]\cup[1,\infty)\to(-\infty,3]$. האם $f$ על? (תרגיל 3.5, עמ' 41)`,
          move: r`על פירושה: כל $y$ בטווח מתקבל, כלומר $\operatorname{Im}f$ שווה לטווח. מבודדים $x=\pm\sqrt{(3-y)^2+1}$, שמוגדר לכל $y\le3$ ונמצא בתחום: $\operatorname{Im}f=(-\infty,3]$, בדיוק הטווח, ולכן על.`,
        },
        {
          lesson: 'L2',
          prob: r`$f(x)=\sqrt{1+x}$ על $[-1,\infty)$ ו־$g(x)=\dfrac{x-2}{x+3}$ על $\mathbb R\setminus\{-3\}$. האם ניתן לבצע את $f\circ g$? (דוגמה בחוברת, עמ' 56–57)`,
          move: r`$f\circ g$ ניתנת לביצוע על כל התחום של $g$ אם $\operatorname{Im}g\subseteq\operatorname{Dom}f$. אבל $g(-2)=-4\notin[-1,\infty)$: התנאי נכשל בנקודה אחת, ולכן לא.`,
        },
      ],
    },
    {
      id: 'I.collect-conditions',
      lesson: 'L1',
      title: r`תחום: אוספים את כל התנאים וחותכים`,
      why: r`נוסחה מוגדרת בדיוק איפה שכל אחד מחלקיה מוגדר. לכן התחום הוא חיתוך של תנאי אחד לכל חלק: כל מכנה $\ne0$, מה שמתחת לכל שורש זוגי $\ge0$, וכל ערך שפונקציה פנימית מוציאה בתוך התחום של החיצונית. התנאים נאספים מהנוסחה <b>כמו שהיא</b>, לפני כל צמצום.`,
      steps: [
        r`רושמים במערכת תנאי לכל חלק של הנוסחה, לפני שמפשטים: מכנה $\ne0$; שורש זוגי $\ge0$ (ובמכנה $>0$); פונקציה פנימית: ערכה בתחום של החיצונית ($-1\le u\le1$ בתוך $\arcsin$); ותחום נתון של כל פונקציה.`,
        r`פותרים כל תנאי לבד: תנאי $\ne$ כמשוואה שמוציאים את פתרונותיה; תנאי $\ge$ או $>$ בשיטת הנחש.`,
        r`חותכים: מסמנים את כל התנאים על ציר אחד ולוקחים רק את מה שמקיים את כולם.`,
      ],
      example: {
        prob: r`קבעו את תחום ההגדרה המרבי של $f(x)=\dfrac{\sqrt[4]{x^3-4x}}{x^2-9}$. (תרגיל 1.2, עמ' 41)`,
        steps: [
          r`<b>התנאים.</b> שורש רביעי (זוגי) במונה ומכנה: $$\begin{cases}x^3-4x\ge0\\x^2-9\ne0\end{cases}$$`,
          r`<b>תנאי ה־$\ne$.</b> $x^2=9\iff x=\pm3$, ולכן $x\ne\pm3$.`,
          r`<b>תנאי ה־$\ge$.</b> $x^3-4x=x(x-2)(x+2)\ge0$. שורשים $-2,0,2$; ב־$x=3$: $3\cdot1\cdot5>0$. מהנחש: $-2\le x\le0$ או $x\ge2$.`,
          r`<b>חיתוך.</b> $-3$ ממילא לא בקבוצה, ו־$3$ כן, ולכן מוציאים אותו: $-2\le x\le0$ או $2\le x<3$ או $x>3$.`,
        ],
        answer: r`$-2\le x\le0$ או $x\ge2$, $x\ne3$.`,
        graph: {
          x: [-3.5, 7],
          marks: [
            { from: -2, to: 0, closed: true, label: r`-2\le x\le0` },
            { from: 2, to: 3, closed: true, label: r`2\le x<3` },
            { from: 3, to: Infinity, label: r`x>3` },
          ],
        },
      },
      more: [
        {
          lesson: 'L4',
          prob: r`מצאו את המועמדים לאסימפטוטה אנכית של $f(x)=\dfrac{4-x^2}{x^2+2x-3}$. (דוגמה בחוברת, עמ' 123)`,
          move: r`המועמדים הם הנקודות שמחוץ לתחום: $x^2+2x-3\ne0$, כלומר $x\ne1,-3$. בכל אחת מחשבים גבול חד־צדדי; כאן בשתיהן הוא אינסופי.`,
        },
        {
          lesson: 'L2',
          prob: r`$f(x)=\sqrt{1+x}$ על $[-1,\infty)$ ו־$g(x)=\dfrac{x-2}{x+3}$. מצאו את התחום הרחב ביותר שבו $f\circ g$ מוגדרת. (דוגמה בחוברת, עמ' 56–57)`,
          move: r`תנאי של הפנימית: $x\ne-3$; תנאי של החיצונית על הערך: $\dfrac{x-2}{x+3}\ge-1\iff\dfrac{2x+1}{x+3}\ge0$. בנחש: $x<-3$ או $x\ge-\tfrac12$.`,
        },
        {
          lesson: 'L2',
          prob: r`מצאו את תחום ההגדרה של $f(x)=\arcsin(x^2-1)$. (דוגמה בחוברת, עמ' 70)`,
          move: r`התנאי של $\arcsin$ על מה שבתוכו: $-1\le x^2-1\le1\iff0\le x^2\le2\iff-\sqrt2\le x\le\sqrt2$.`,
        },
      ],
    },
    {
      id: 'I.assume-equal',
      lesson: 'L1',
      title: r`חח"ע: מניחים שוויון ומגיעים לשוויון המשתנים`,
      why: r`חד־חד־ערכיות פירושה ש־$f(x_1)=f(x_2)$ מכריח $x_1=x_2$. לכן ההוכחה תמיד מתחילה מהשוויון ונגמרת ב־$x_1=x_2$, בפעולות שלא מוסיפות פתרונות: כפל בהצלבה, העלאה בריבוע כששני האגפים $\ge0$, הורדת פונקציה חיצונית חח"ע, או הוצאת $(x_1-x_2)$ כגורם ופסילת הגורם השני בעזרת התחום.`,
      example: {
        prob: r`$f(x)=2x^2+3x-1:\ \mathbb R\to\mathbb R$. האם $f$ חד־חד־ערכית? אם לא, צמצמו את התחום כך שתהיה, והוכיחו. (על פי תרגיל 4.1, עמ' 41)`,
        steps: [
          r`<b>על $\mathbb R$: לא.</b> זו פרבולה עם קדקוד ב־$x=-\tfrac34$, ונקודות סימטריות סביבו נותנות אותו ערך: $f(-1)=2-3-1=-2$ ו־$f\left(-\tfrac12\right)=\tfrac12-\tfrac32-1=-2$.`,
          r`<b>מצמצמים</b> לצד אחד של הקדקוד: $f:\left[-\tfrac34,\infty\right)\to\mathbb R$.`,
          r`<b>מניחים שוויון.</b> יהיו $x_1,x_2\ge-\tfrac34$ עם $f(x_1)=f(x_2)$, כלומר $2x_1^2+3x_1-1=2x_2^2+3x_2-1$.`,
          r`<b>מוציאים $(x_1-x_2)$.</b> $$\begin{aligned}2(x_1^2-x_2^2)+3(x_1-x_2)=0&\iff(x_1-x_2)\big(2(x_1+x_2)+3\big)=0\end{aligned}$$`,
          r`<b>התחום פוסל את הגורם השני.</b> $x_1,x_2\ge-\tfrac34\Rightarrow2(x_1+x_2)+3\ge0$, ושוויון רק כש־$x_1=x_2=-\tfrac34$. בכל מקרה $x_1=x_2$: חח"ע.`,
        ],
        answer: r`$f$ אינה חח"ע על $\mathbb R$: $f(-1)=f\left(-\tfrac12\right)=-2$. על $\left[-\tfrac34,\infty\right)$ היא חח"ע.`,
        graph: {
          x: [-2.5, 1.5], y: [-3, 3],
          curves: [
            { f: par41, label: r`2x^2+3x-1`, at: -2.2, side: 'above' },
            { f: x => (x >= -0.75 ? par41(x) : NaN), label: r`x\ge-\tfrac34`, at: 0.8, side: 'below', tone: 'b' },
          ],
          lines: [{ y: -2, label: r`y=-2` }],
          points: [{ x: -1, y: -2, label: r`-1`, side: 'left' }, { x: -0.5, y: -2, label: r`-\tfrac12`, side: 'right' }, { x: -0.75, y: -17 / 8, label: r`\left(-\tfrac34,-\tfrac{17}8\right)`, side: 'below' }],
        },
      },
      more: [
        {
          lesson: 'L2',
          prob: r`$f(x)=\arctan\sqrt{\dfrac{2-x}x}$ על $(0,2]$. הוכיחו ש־$f$ חח"ע (בדרך להפיכות). (תרגיל פתור בחוברת, עמ' 73–74)`,
          move: r`$\arctan$ חח"ע, ולכן אפשר להוריד אותו: $\sqrt{\tfrac{2-x_1}{x_1}}=\sqrt{\tfrac{2-x_2}{x_2}}$. שני האגפים $\ge0$, בריבוע: $\tfrac2{x_1}-1=\tfrac2{x_2}-1\Rightarrow x_1=x_2$.`,
        },
        {
          lesson: 'L2',
          prob: r`הוכיחו ש־$\arcsin x+\arccos x=\tfrac\pi2$ לכל $-1\le x\le1$. (דוגמה 2 בחוברת, עמ' 72)`,
          move: r`$y=\arcsin x$, $z=\arccos x$: $\sin y=x=\cos z=\sin\left(\tfrac\pi2-z\right)$. שתי הזוויות $y$ ו־$\tfrac\pi2-z$ ב־$\left[-\tfrac\pi2,\tfrac\pi2\right]$, ושם $\sin$ חח"ע, ולכן $y=\tfrac\pi2-z$.`,
        },
      ],
    },
    {
      id: 'I.check-hypotheses',
      lesson: 'L2',
      title: r`לפני שמפעילים משפט: בודקים את התנאים שלו`,
      why: r`לכל כלל בקורס יש תנאי: $\arcsin(\sin x)=x$ רק ל־$x\in\left[-\tfrac\pi2,\tfrac\pi2\right]$; גבול של מכפלה הוא מכפלת הגבולות רק כששניהם קיימים; גבול של מנה רק כשגבול המכנה $\ne0$; הצבה רק כשהביטוי מוגדר משני צדי הנקודה. בודקים את התנאי קודם. אם הוא נכשל הכלל לא אומר כלום: מביאים את השאלה לתוך התנאי (מורידים מחזור, מצמצמים $\tfrac00$) או עונים "לא ניתן".`,
      example: {
        prob: r`חשבו $\arccos(\cos200)$, כש־$200$ ברדיאנים. (תרגיל 5.3, עמ' 75)`,
        steps: [
          r`<b>התנאי.</b> $\arccos(\cos x)=x$ רק ל־$0\le x\le\pi$, כי $\arccos$ מחזירה רק ערכים מהקטע הזה. $200\notin[0,\pi]$, ולכן $\arccos(\cos200)\ne200$.`,
          r`<b>מורידים מחזורים</b> בלי לשנות את הערך: $\tfrac{200}{2\pi}\approx31.83$, ולכן $200-64\pi\approx-1.062$ ו־$\cos200=\cos(200-64\pi)$.`,
          r`<b>מכניסים לקטע</b> בזהות ששומרת על הערך: $\cos(-t)=\cos t$, ולכן $\cos200=\cos(64\pi-200)$, ו־$64\pi-200\approx1.062\in[0,\pi]$.`,
          r`<b>עכשיו התנאי מתקיים,</b> וההפוכה מחזירה את הזווית: $\arccos(\cos200)=\arccos\big(\cos(64\pi-200)\big)=64\pi-200$.`,
        ],
        answer: r`$\arccos(\cos200)=64\pi-200\approx1.062$.`,
        graph: {
          x: [-2, 7], y: [-1, 4],
          curves: [
            { f: x => Math.acos(Math.cos(x)), label: r`\arccos(\cos x)`, at: -1.2, side: 'above' },
            { f: x => x, label: r`y=x`, at: 3.7, side: 'below', tone: 'out' },
          ],
          points: [{ x: 200 - 62 * Math.PI, y: 64 * Math.PI - 200, label: r`64\pi-200`, side: 'right' }],
          marks: [{ from: 0, to: Math.PI, closed: true, label: r`0\le x\le\pi` }],
        },
      },
      more: [
        {
          lesson: 'L3',
          prob: r`חשבו $\lim_{x\to2}\sqrt[5]{\dfrac{2x^3+4x+8}{5x-9}}$, אם ניתן. (תרגיל 5.8, עמ' 112)`,
          move: r`התנאים מתקיימים: גבול המכנה $10-9=1\ne0$ (חוק המנה), והשורש אי־זוגי (חוק השורש). לכן מציבים: $\sqrt[5]{\tfrac{16+8+8}1}=\sqrt[5]{32}=2$.`,
        },
        {
          lesson: 'L6',
          prob: r`$f=2$ ב־$[0,1]$, $f=1$ ב־$(1,2]$: האם יש $c$ עם $f(c)=\tfrac32$? (הערה בחוברת אינפי 2, עמ' 1)`,
          move: r`משפט ערך הביניים דורש רציפות בקטע הסגור, ו־$f$ קופצת ב־$1$. התנאי נכשל, ובאמת אין $c$: $f$ מקבלת רק $1$ ו־$2$.`,
        },
        {
          lesson: 'L4',
          prob: r`חשבו $\lim_{x\to-\infty}\sqrt{x^3+5x-1}$. (הערה בחוברת, עמ' 134)`,
          move: r`גבול ב־$-\infty$ דורש שהפונקציה מוגדרת בקרן $(-\infty,a)$. כאן $x^3+5x-1\to-\infty$ והשורש לא מוגדר שם, ולכן הגבול לא קיים (ולא $\infty$).`,
        },
      ],
    },
    {
      id: 'I.eps-delta',
      lesson: 'L3',
      title: r`הוכחה לפי הגדרת הגבול`,
      why: r`ההגדרה אומרת "לכל $\varepsilon$ קיים $\delta$", ולכן ההוכחה היא בנייה: מקבלים $\varepsilon$ כלשהו ומוצאים $\delta$ שתלוי רק בו. מקטינים את $|f(x)-L|$ עד שהוא לכל היותר קבוע כפול $|x-x_0|$: הגורם $|x-x_0|$ תמיד יוצא, כי $x_0$ מאפס את $f(x)-L$, ואת שאר הגורמים חוסמים בקבוע אחרי שמגבילים את $\delta$.`,
      steps: [
        r`<b>הפתיחה.</b> "יהי $\varepsilon>0$ כלשהו נתון, ורוצים $\delta>0$ כך שלכל $x$ המקיים $0<|x-x_0|<\delta$ מתקיים $|f(x)-L|<\varepsilon$."`,
        r`<b>מפשטים ומוציאים את $|x-x_0|$.</b> מכנה משותף, ואז חילוק פולינומים: $x_0$ שורש של המונה של $f(x)-L$.`,
        r`<b>מגבילים את $\delta$ וחוסמים את שאר הגורמים בקבוע $k$.</b> $\delta\le1$ בפולינום; במנה, $\delta$ קטן מהמרחק מ־$x_0$ לאפס של המכנה (למשל חצי ממנו). מהקטע של $x$: מונה מלמעלה, מכנה מלמטה.`,
        r`<b>בוחרים.</b> $|f(x)-L|<k\delta\le\varepsilon$ ("רוצים"), ולכן $\delta=\min\left\{\text{ההגבלה},\tfrac\varepsilon k\right\}$.`,
      ],
      example: {
        prob: r`הוכיחו על פי ההגדרה: $\lim_{x\to-1}\left(3x^4-4x^3+x^2-5\right)=3$. (תרגיל 4.7, עמ' 94)`,
        steps: [
          r`<b>הפתיחה.</b> יהי $\varepsilon>0$. רוצים $\delta>0$ כך ש־$0<|x+1|<\delta\Rightarrow\left\vert3x^4-4x^3+x^2-5-3\right\vert<\varepsilon$.`,
          r`<b>מוציאים $(x+1)$.</b> $P(-1)=3+4+1-5=3$, ולכן $-1$ שורש של $3x^4-4x^3+x^2-8$. בחילוק: $3x^4-4x^3+x^2-8=(x+1)(3x^3-7x^2+8x-8)$, כלומר $|P(x)-3|=|x+1|\cdot\left\vert3x^3-7x^2+8x-8\right\vert$ (*).`,
          r`<b>מגבילים $\delta\le1$ וחוסמים.</b> $|x+1|<1\Rightarrow-2<x<0\Rightarrow|x|<2$. באי־שוויון המשולש: $\left\vert3x^3-7x^2+8x-8\right\vert\le3|x|^3+7|x|^2+8|x|+8<24+28+16+8=76$.`,
          r`<b>בוחרים.</b> מ־(*): $|P(x)-3|<76\delta\le\varepsilon$, ולכן $\delta=\min\left\{1,\tfrac\varepsilon{76}\right\}$.`,
        ],
        answer: r`לכל $\varepsilon>0$, $\delta=\min\left\{1,\tfrac\varepsilon{76}\right\}$ מקיים $0<|x+1|<\delta\Rightarrow\left\vert3x^4-4x^3+x^2-5-3\right\vert<\varepsilon$.`,
      },
      more: [
        {
          lesson: 'L3',
          prob: r`הוכיחו על פי ההגדרה: $\lim_{x\to3}\dfrac{3x-5}{x^2-4}=\dfrac45$. (תרגיל 4.13, עמ' 94)`,
          move: r`מכנה משותף: $-\dfrac{(x-3)(4x-3)}{5(x^2-4)}$. המכנה מתאפס ב־$2$, במרחק $1$ מ־$3$, לכן $\delta\le\tfrac12$: $\tfrac52<x<\tfrac72$, $|4x-3|<11$, $x^2-4>\tfrac94$. יוצא $<\tfrac{44}{45}|x-3|$, ו־$\delta=\min\left\{\tfrac12,\tfrac{45\varepsilon}{44}\right\}$.`,
        },
        {
          lesson: 'L3',
          prob: r`הוכיחו שאם $|x-1|<\tfrac1{10}$ אז $\left\vert\dfrac{x^2-1}{x+3}\right\vert<\dfrac1{13}$. (תרגיל 3.3, עמ' 94)`,
          move: r`אותו מהלך עם $\delta$ נתון: מוציאים $|x-1|$, ומהקטע $0.9<x<1.1$ חוסמים $|x+1|<\tfrac{21}{10}$, $|x+3|>\tfrac{39}{10}$. יוצא $<\tfrac1{10}\cdot\tfrac{21}{10}\cdot\tfrac{10}{39}=\tfrac7{130}<\tfrac1{13}$.`,
        },
        {
          lesson: 'L4',
          prob: r`הוכיחו על פי ההגדרה: $\lim_{x\to-3^-}\sqrt{x^2-9}=0$. (תרגיל 2.4, עמ' 135)`,
          move: r`חד־צדדי: רק $-3-\delta<x<-3$, ושם $\sqrt{x^2-9}=\sqrt{3-x}\cdot\sqrt{-(x+3)}$, עם $\sqrt{-(x+3)}<\sqrt\delta$. עם $\delta\le1$: $\sqrt{3-x}<\sqrt7$, ולכן $\delta=\min\left\{1,\tfrac{\varepsilon^2}7\right\}$.`,
        },
      ],
    },
    {
      id: 'I.one-sided',
      lesson: 'L4',
      title: r`גבול בנקודת פיצול: כל צד לחוד`,
      why: r`גבול קיים אם ורק אם שני הגבולות החד־צדדיים קיימים ושווים. בנקודה שבה הנוסחה משתנה ($|\ \cdot\ |$ שמתאפס, ענפים, $[x]$ בשלם, מכנה שמתאפס, שורש זוגי שמוגדר רק מצד אחד) כל צד הוא פונקציה פשוטה בלי פיצול, ושם מחשבים כרגיל. צד שבו הפונקציה לא מוגדרת: אין לו גבול, ולכן גם לגבול עצמו.`,
      steps: [
        r`<b>מזהים את הפיצול</b> ואת הנוסחה מימין ומשמאל.`,
        r`<b>מחשבים כל צד</b> עם הנוסחה שלו: הצבה, צמצום, או $\tfrac c{0^\pm}$.`,
        r`<b>משווים:</b> שווים, זה הגבול; שונים, או צד שלא קיים, הגבול לא קיים.`,
      ],
      example: {
        prob: r`חשבו $\lim_{x\to-3^+}f(x)$, $\lim_{x\to-3^-}f(x)$ ו־$\lim_{x\to-3}f(x)$ (אם הם קיימים) עבור $f(x)=\dfrac{\left\vert x^2+x-6\right\vert}{x+3}$. (תרגיל 1.2, עמ' 135)`,
        steps: [
          r`<b>הפיצול.</b> $x^2+x-6=(x+3)(x-2)$ מחליף סימן ב־$-3$ וב־$2$: בין $-3$ ל־$2$ הוא שלילי, ומשמאל ל־$-3$ חיובי.`,
          r`<b>מימין</b> ($-3<x<2$): $f(x)=\dfrac{-(x+3)(x-2)}{x+3}=-x+2\to5$. <b>משמאל</b> ($x<-3$): $f(x)=x-2\to-5$.`,
          r`<b>משווים.</b> $5\ne-5$, ולכן $\lim_{x\to-3}f$ לא קיים.`,
        ],
        answer: r`$\lim_{x\to-3^+}=5$, $\lim_{x\to-3^-}=-5$, $\lim_{x\to-3}$ לא קיים.`,
        graph: {
          x: [-7, 5], y: [-9, 6],
          curves: [{ f: x => (x === -3 ? NaN : Math.abs(x * x + x - 6) / (x + 3)), label: r`f`, at: -5, side: 'above' }],
          points: [{ x: -3, y: 5, label: r`5`, side: 'right' }, { x: -3, y: -5, label: r`-5`, side: 'left' }],
        },
      },
      more: [
        {
          lesson: 'L4',
          prob: r`חשבו את הגבולות ב־$a=4$ עבור $f(x)=x\sqrt{16-x^2}$. (תרגיל 1.4, עמ' 135)`,
          move: r`$\sqrt{16-x^2}$ מוגדרת רק ב־$[-4,4]$: מימין ל־$4$ אין ערכים, ולכן הגבול מימין לא קיים, וגם הגבול עצמו. משמאל מציבים: $4\sqrt0=0$.`,
        },
        {
          lesson: 'L4',
          prob: r`חשבו את הגבולות ב־$a=1$ עבור $f(x)=\sqrt[3]{1-x^3}$. (תרגיל 1.6, עמ' 135)`,
          move: r`שורש שלישי מוגדר משני הצדדים ואין פיצול: שני הצדדים $\sqrt[3]0=0$, ולכן הגבול $0$. ההבדל מ־1.4 הוא השורש האי־זוגי.`,
        },
        {
          lesson: 'L5',
          prob: r`חשבו $\lim_{x\to0}\arctan\tfrac1x$. (דוגמה בחוברת, עמ' 152)`,
          move: r`$\tfrac1x$ מתנהג אחרת בכל צד: מימין $\to\infty$ והגבול $\tfrac\pi2$, משמאל $\to-\infty$ והגבול $-\tfrac\pi2$. שונים: לא קיים.`,
        },
      ],
    },
    {
      id: 'I.def-infinity',
      lesson: 'L4',
      title: r`הוכחה לפי ההגדרה כשמופיע אינסוף`,
      why: r`בגבול אינסופי ה־$\varepsilon$ מתחלף ב־$M$ ("$f(x)>M$"), ובגבול באינסוף ה־$\delta$ מתחלף ב־$M$ או $N$ ("לכל $x>M$"). המבנה זהה להגדרת הגבול: מקבלים את הגודל הנתון ובונים את השני. כש־$f$ צריכה להיות <b>גדולה</b>, חוסמים אותה <b>מלמטה</b> (מונה מלמטה, מכנה מלמעלה); כש־$|f-L|$ צריך להיות קטן, חוסמים את המכנה מלמטה בעזרת $x>M$.`,
      steps: [
        r`<b>הפתיחה המתאימה.</b> $\lim_{x\to a}f=\infty$: "יהי $M>0$, ורוצים $\delta>0$ כך ש־$0<|x-a|<\delta\Rightarrow f(x)>M$". $\lim_{x\to\infty}f=L$: "יהי $\varepsilon>0$, ורוצים $M>0$ כך ש־$x>M\Rightarrow|f(x)-L|<\varepsilon$". ב־$-\infty$ הגודל הנתון או המבוקש שלילי.`,
        r`<b>חוסמים בכיוון הנכון</b> בעזרת $|x-a|<\delta$ (אז $\tfrac1{|x-a|}>\tfrac1\delta$) או $x>M$ (אז $\tfrac1x<\tfrac1M$).`,
        r`<b>"רוצים" ומבודדים</b> את $\delta$ או את $M$. גורם נוסף חוסמים אחרי $\delta\le1$.`,
      ],
      example: {
        prob: r`הוכיחו על פי ההגדרה: $\lim_{x\to2^+}\dfrac1{x^2-4}=\infty$. (תרגיל 5.8, עמ' 136)`,
        steps: [
          r`<b>הפתיחה.</b> יהי $M>0$ כלשהו נתון, ורוצים $\delta>0$ כך ש־$2<x<2+\delta\Rightarrow\tfrac1{x^2-4}>M$.`,
          r`<b>מפרקים וחוסמים מלמטה.</b> $\dfrac1{x^2-4}=\dfrac1{x-2}\cdot\dfrac1{x+2}$. $0<x-2<\delta$ נותן $\tfrac1{x-2}>\tfrac1\delta$. מגבילים $\delta\le1$: $4<x+2<5$, ולכן $\tfrac1{x+2}>\tfrac15$.`,
          r`<b>"רוצים".</b> $\dfrac1{x^2-4}>\dfrac1\delta\cdot\dfrac15=\dfrac1{5\delta}\underset{\text{רוצים}}{\ge}M$, כלומר $\delta\le\tfrac1{5M}$. בוחרים $\delta=\min\left\{1,\tfrac1{5M}\right\}$.`,
        ],
        answer: r`$\delta=\min\left\{1,\tfrac1{5M}\right\}$`,
      },
      more: [
        {
          lesson: 'L4',
          prob: r`הוכיחו על פי ההגדרה: $\lim_{x\to2^-}\dfrac3{(x-2)^3}=-\infty$. (תרגיל 5.6, עמ' 136)`,
          move: r`עם $M<0$ עוברים לחיוביים: $\tfrac3{(x-2)^3}<M\iff\tfrac3{(2-x)^3}>-M$. משמאל $0<2-x<\delta$, ולכן $\tfrac3{(2-x)^3}>\tfrac3{\delta^3}\ge-M$: $\delta=\sqrt[3]{-\tfrac3M}$.`,
        },
        {
          lesson: 'L4',
          prob: r`הוכיחו על פי ההגדרה: $\lim_{x\to-\infty}\dfrac1{x+2}=0$. (תרגיל 5.12, עמ' 136)`,
          move: r`ב־$-\infty$ המבוקש $M<0$: $\left\vert\tfrac1{x+2}\right\vert<\varepsilon\iff|x+2|>\tfrac1\varepsilon$, ובצד השלילי $x+2<-\tfrac1\varepsilon$. בוחרים $M=-2-\tfrac1\varepsilon$.`,
        },
      ],
    },
  ],
};

import type { IdeaFamily } from '../../../types';

const r = String.raw;

const par45 = (x: number) => -x * x - 4 * x + 1;

/**
 * Bounding: working from the end, adding and subtracting, bounding each factor, and zero times bounded. Examples are book exercises
 * that were not assigned (printed 19, 42, 94, 112–113) and the book's own example 11 (printed 18), checked by hand and against the
 * key where the book has one.
 */
export const bound: IdeaFamily = {
  id: 'bound',
  title: r`חסימות`,
  ideas: [
    {
      id: 'I.from-end',
      lesson: 'L1',
      title: r`מתחילים מהסוף, ואז הופכים את הכיוון`,
      why: r`כשלא ברור מאיפה להתחיל, מתחילים מהטענה ומפשטים אותה עד משהו שידוע שהוא נכון (ריבוע $\ge0$, הנתון). אם כל מעבר הוא "אם ורק אם", השרשרת נקראת גם מהסוף להתחלה, וזו ההוכחה. הטיוטה עצמה אינה הוכחה.`,
      example: {
        prob: r`הוכיחו: לכל $a,b\in\mathbb R$, $a^2+ab+b^2\ge0$. (תרגיל 2.4, עמ' 19)`,
        steps: [
          r`<b>טיוטה, מהסוף:</b> כופלים ב־$2$: $2a^2+2ab+2b^2\ge0$, כלומר $a^2+(a^2+2ab+b^2)+b^2\ge0$, כלומר $a^2+(a+b)^2+b^2\ge0$. סכום ריבועים: נכון.`,
          r`<b>כל מעבר הפיך?</b> כפל ב־$2$ (חיובי) וסידור מחדש: כן, כולם "אם ורק אם".`,
          r`<b>ההוכחה, בכיוון ההפוך:</b> $a^2\ge0$, $b^2\ge0$, $(a+b)^2\ge0$. מחברים: $2a^2+2ab+2b^2\ge0$, ומחלקים ב־$2$: $a^2+ab+b^2\ge0$.`,
        ],
        answer: r`$a^2+ab+b^2=\tfrac12\left(a^2+b^2+(a+b)^2\right)\ge0$.`,
      },
      more: [
        {
          lesson: 'L1',
          prob: r`הוכיחו: אם $b\ne0$ ו־$|a|\le b^2$ אז $-|b|\le\dfrac ab\le|b|$. (תרגיל 2.8, עמ' 19)`,
          move: r`מהסוף: $-|b|\le\tfrac ab\le|b|\iff\left\vert\tfrac ab\right\vert\le|b|\iff|a|\le b^2$ (כפל ב־$|b|>0$, הפיך), וזה הנתון. בכיוון ההפוך: $\left\vert\tfrac ab\right\vert=\tfrac{|a|}{|b|}\le\tfrac{b^2}{|b|}=|b|$.`,
        },
        {
          lesson: 'L3',
          prob: r`הוכיחו על פי ההגדרה: $\lim_{x\to3}\left(x^2-6x+12\right)=3$. (תרגיל 4.6, עמ' 94)`,
          move: r`מהסוף ("רוצים"): $\left\vert x^2-6x+12-3\right\vert=(x-3)^2<\varepsilon\iff|x-3|<\sqrt\varepsilon$. בוחרים $\delta=\sqrt\varepsilon$ וכותבים קדימה: $0<|x-3|<\delta\Rightarrow(x-3)^2<\delta^2=\varepsilon$.`,
        },
      ],
    },
    {
      id: 'I.add-subtract',
      lesson: 'L1',
      title: r`מוסיפים ומחסירים`,
      why: r`הוספה והחסרה של אותו מספר לא משנות את הערך, אבל מכניסות לביטוי את מה שידוע עליו: את $x-a$ שהנתון חוסם, או ריבוע שלם. אחרי זה אי־שוויון המשולש (או ריבוע $\ge0$) גומר את העבודה: $|x|=|(x-a)+a|\le|x-a|+|a|$.`,
      example: {
        prob: r`$f(x)=-x^2-4x+1:\ \mathbb R\to\{y\in\mathbb R\mid y\le5\}$. קבעו את התמונה ובדקו האם $f$ חד־חד־ערכית והאם היא על. (תרגיל 4.5, עמ' 42)`,
        steps: [
          r`<b>מוסיפים ומחסירים $4$</b> כדי להשלים לריבוע: $-x^2-4x+1=-(x^2+4x+4)+4+1=5-(x+2)^2$.`,
          r`<b>חסם:</b> $(x+2)^2\ge0$, ולכן $y\le5$, ושוויון ב־$x=-2$.`,
          r`<b>כל $y\le5$ מתקבל:</b> $(x+2)^2=5-y\ge0\Rightarrow x=-2\pm\sqrt{5-y}$. לכן $\operatorname{Im}f=(-\infty,5]$, שווה לטווח: $f$ על.`,
          r`<b>חח"ע?</b> הגרף סימטרי סביב $x=-2$: $f(-1)=f(-3)=4$, ולכן $f$ אינה חח"ע.`,
        ],
        answer: r`$\operatorname{Im}f=(-\infty,5]$; $f$ על ואינה חד־חד־ערכית.`,
        graph: {
          x: [-5, 1], y: [-4, 6],
          curves: [{ f: par45, label: r`5-(x+2)^2`, at: -0.5, side: 'above' }],
          lines: [{ y: 5, label: r`y=5` }],
          points: [{ x: -2, y: 5, label: r`(-2,5)`, side: 'above' }, { x: -3, y: 4, label: r`-3`, side: 'left' }, { x: -1, y: 4, label: r`-1`, side: 'right' }],
        },
      },
      more: [
        {
          lesson: 'L1',
          prob: r`נתון $|x+1|>5$. הוכיחו ש־$|x-1|>3$. (דוגמה 12, עמ' 18)`,
          move: r`$|x-1|=|(x+1)-2|\ge|x+1|-2>5-2=3$. לחסם מלרע משתמשים ב־$|u-v|\ge|u|-|v|$.`,
        },
        {
          lesson: 'L3',
          prob: r`הוכיחו על פי ההגדרה: $\lim_{x\to-1}\left(3x^4-4x^3+x^2-5\right)=3$. (תרגיל 4.7, עמ' 94)`,
          move: r`אחרי ההגבלה $\delta\le1$, כלומר $|x+1|<1$: $|x|=|(x+1)-1|\le|x+1|+1<2$. זה החסם על $|x|$ שממנו חוסמים את הגורם השני.`,
        },
      ],
    },
    {
      id: 'I.bound-factors',
      lesson: 'L1',
      title: r`חוסמים כל גורם: מונה מלמעלה, מכנה מלמטה`,
      why: r`ערך מוחלט של מכפלה חסום במכפלת החסמים של הגורמים, ושבר גדל כשהמונה גדל והמכנה קטן. לכן כדי לחסום $|\text{שבר}|$ מלמעלה חוסמים כל גורם במונה מלמעלה ואת המכנה מלמטה (בחסם חיובי), ובשביל חסם מלמטה הפוך. לפני שהופכים, מוודאים שהמכנה לא מתאפס.`,
      example: {
        prob: r`הוכיחו שאם $|x-1|<\tfrac1{10}$ אז $\left\vert\dfrac{x^2-1}{x+3}\right\vert<\dfrac1{13}$. (תרגיל 3.3, עמ' 94)`,
        steps: [
          r`<b>מפרקים לגורמים</b> כך שהביטוי שבנתון יופיע: $\left\vert\dfrac{x^2-1}{x+3}\right\vert=\dfrac{|x-1|\cdot|x+1|}{|x+3|}$.`,
          r`<b>קטע לכל גורם:</b> $-\tfrac1{10}<x-1<\tfrac1{10}$; מוסיפים $2$: $\tfrac{19}{10}<x+1<\tfrac{21}{10}$, ולכן $|x+1|<\tfrac{21}{10}$. מוסיפים $4$: $\tfrac{39}{10}<x+3<\tfrac{41}{10}$.`,
          r`<b>מונה מלמעלה, מכנה מלמטה:</b> $|x+3|>\tfrac{39}{10}>0$, ולכן $\tfrac1{|x+3|}<\tfrac{10}{39}$.`,
          r`<b>כופלים את החסמים:</b> $\dfrac{|x-1|\cdot|x+1|}{|x+3|}<\dfrac1{10}\cdot\dfrac{21}{10}\cdot\dfrac{10}{39}=\dfrac7{130}<\dfrac{10}{130}=\dfrac1{13}$.`,
        ],
        answer: r`$\left\vert\dfrac{x^2-1}{x+3}\right\vert<\dfrac7{130}<\dfrac1{13}$.`,
      },
      more: [
        {
          lesson: 'L1',
          prob: r`נתון $|x-1|<2$. הוכיחו ש־$\left\vert\dfrac1{x+2}\right\vert>\dfrac15$. (דוגמה 11 ג, עמ' 18)`,
          move: r`חסם מלמטה לשבר צריך חסם <b>מלמעלה</b> למכנה: $|x+2|=|(x-1)+3|\le|x-1|+3<5$. מהנתון $-1<x<3$, ולכן $x+2\ne0$ ו־$0<|x+2|<5$. הופכים: $\tfrac1{|x+2|}>\tfrac15$.`,
        },
        {
          lesson: 'L3',
          prob: r`הוכיחו על פי ההגדרה: $\lim_{x\to3}\dfrac{3x-5}{x^2-4}=\dfrac45$. (תרגיל 4.13, עמ' 94)`,
          move: r`$\left\vert\tfrac{3x-5}{x^2-4}-\tfrac45\right\vert=\tfrac{|x-3|\cdot|4x-3|}{5|x^2-4|}$. מגבילים $\delta\le\tfrac12$ (רחוק מהאפס $2$ של המכנה): $\tfrac52<x<\tfrac72$, ולכן המונה $|4x-3|<11$ והמכנה $x^2-4>\tfrac94$. יחד: $<\tfrac{44}{45}|x-3|$.`,
        },
        {
          lesson: 'L4',
          prob: r`הוכיחו על פי ההגדרה: $\lim_{x\to\infty}\dfrac x{x+1}=1$. (תרגיל 5.10, עמ' 136)`,
          move: r`$\left\vert\tfrac x{x+1}-1\right\vert=\tfrac1{|x+1|}$. את המכנה חוסמים מלמטה בעזרת $x>M>0$: $x+1>M$, ולכן $\tfrac1{x+1}<\tfrac1M\le\varepsilon$, ו־$M=\tfrac1\varepsilon$.`,
        },
      ],
    },
    {
      id: 'I.zero-times-bounded',
      lesson: 'L3',
      title: r`אפיסה כפול חסומה`,
      why: r`אם $f\to0$ ו־$|g|\le M$ בסביבה נקובה, אז $|fg|\le M|f|\to0$, ולכן $fg\to0$ גם כש־$\lim g$ לא קיים. חוק המכפלה צריך ששני הגבולות יהיו קיימים; המשפט הזה צריך רק ש־$g$ תהיה חסומה, וש־$f$ תשאף ל־$0$ (לא רק תהיה סופית).`,
      example: {
        prob: r`חשבו את $\lim_{x\to0}\left[x^5\sin\left(\dfrac1{\sqrt[3]x}\right)\right]$ אם הוא קיים. (תרגיל 7.1, עמ' 112)`,
        steps: [
          r`<b>הגורם שואף ל־$0$:</b> בהצבה, $\lim_{x\to0}x^5=0$.`,
          r`<b>הגורם השני חסום:</b> $\left\vert\sin\tfrac1{\sqrt[3]x}\right\vert\le1$ לכל $x\ne0$ (ואין לו גבול ב־$0$, ולכן חוק המכפלה לא חל).`,
          r`<b>אפיסה כפול חסומה היא אפיסה:</b> $\lim_{x\to0}x^5\sin\tfrac1{\sqrt[3]x}=0$.`,
        ],
        answer: r`$0$`,
      },
      more: [
        {
          lesson: 'L3',
          prob: r`חשבו את $\lim_{x\to0}\left[\left(\sqrt[3]{x-8}+2\right)\cos\left(\dfrac1x\right)\right]$ אם הוא קיים. (תרגיל 7.3, עמ' 112)`,
          move: r`האפיסה "מסתתרת": מחשבים קודם $\sqrt[3]{x-8}+2\to\sqrt[3]{-8}+2=0$. ו־$\left\vert\cos\tfrac1x\right\vert\le1$, ולכן הגבול $0$. (ב־7.2, $\sqrt[3]{x-8}\to-2\ne0$, והמשפט לא חל.)`,
        },
        {
          lesson: 'L3',
          prob: r`חשבו $\lim_{x\to0}(x\arctan x)$. (תרגיל 4.1, עמ' 111)`,
          move: r`$x\to0$, ו־$|\arctan x|<\tfrac\pi2$ לכל $x$: אפיסה כפול חסומה, ולכן הגבול $0$.`,
        },
        {
          lesson: 'L5',
          prob: r`האם ל־$\tfrac{\sin x}x$ אסימפטוטה אופקית? (הערה בחוברת, עמ' 150)`,
          move: r`$\tfrac{\sin x}x=\tfrac1x\cdot\sin x$: $\tfrac1x\to0$ ב־$\pm\infty$ ו־$|\sin x|\le1$. אפיסה כפול חסומה: $y=0$ אסימפטוטה אופקית בשני הכיוונים.`,
        },
      ],
    },
    {
      id: 'I.sandwich',
      lesson: 'L4',
      title: r`סנדוויץ': חוסמים משני הצדדים באותו גבול`,
      why: r`כשאי אפשר לחשב את $h$ ישירות (גורם בלי גבול, פונקציה שמוגדרת אחרת ברציונליים), חוסמים אותה בין שתי פונקציות פשוטות שיש להן אותו גבול $L$. אז $h$ לכודה ביניהן ונאלצת לשאוף ל־$L$. המשפט גם מוכיח שהגבול <b>קיים</b>, ושמירת הסדר לא נותנת את זה. כופלים אי־שוויון רק בגורם שהסימן שלו ידוע.`,
      steps: [
        r`<b>חסם מלמעלה ומלמטה</b> בסביבה נקובה: $f(x)\le h(x)\le g(x)$. מקורות: $-1\le\sin,\cos\le1$ כפול גורם חיובי, מכנה $\ge$ קבוע, ו־$0$ ו־$x^2$ לפונקציה בענפים.`,
        r`<b>שני החסמים לאותו גבול:</b> $\lim f=\lim g=L$, בדרך כלל בהצבה.`,
        r`<b>מסקנה:</b> לפי משפט הסנדוויץ', $\lim h=L$.`,
      ],
      example: {
        prob: r`הוכיחו בעזרת משפט הסנדוויץ' ש־$\lim_{x\to0}x^2\sin\left(\dfrac1x\right)=0$. (דוגמה 2, עמ' 110)`,
        steps: [
          r`<b>חסם.</b> לכל $x\ne0$: $-1\le\sin\tfrac1x\le1$. כופלים ב־$x^2>0$, והכיוון נשמר: $-x^2\le x^2\sin\tfrac1x\le x^2$.`,
          r`<b>אותו גבול.</b> $\lim_{x\to0}(-x^2)=0$ וגם $\lim_{x\to0}x^2=0$.`,
          r`<b>מסקנה.</b> לפי משפט הסנדוויץ', $\lim_{x\to0}x^2\sin\tfrac1x=0$, אף ש־$\lim\sin\tfrac1x$ לא קיים.`,
        ],
        answer: r`$0$`,
        graph: {
          x: [-0.3, 0.3], y: [-0.1, 0.1],
          curves: [
            { f: x => (x === 0 ? NaN : x * x * Math.sin(1 / x)), label: r`x^2\sin\tfrac1x`, at: 0.25, side: 'below' },
            { f: x => x * x, label: r`x^2`, at: -0.25, side: 'above', tone: 'b' },
            { f: x => -x * x, label: r`-x^2`, at: -0.25, side: 'below', tone: 'b' },
          ],
        },
      },
      more: [
        {
          lesson: 'L4',
          prob: r`חשבו $\lim_{x\to0}\left[\left(\sqrt[3]{x-8}+2\right)\cos\left(\dfrac1x\right)\right]$. (תרגיל 7.3, עמ' 112)`,
          move: r`כשהסימן של הגורם לא ידוע חוסמים בערך מוחלט: $-|u|\le u\cos\tfrac1x\le|u|$, עם $u=\sqrt[3]{x-8}+2\to0$. שני החסמים $\to0$, ולכן הגבול $0$.`,
        },
        {
          lesson: 'L4',
          prob: r`הוכיחו את משפט הסנדוויץ' באינסוף: אם $f(x)\le h(x)\le g(x)$ לכל $x>a$ ו־$\lim_{x\to\infty}f=\lim_{x\to\infty}g=L$, אז $\lim_{x\to\infty}h=L$. (תרגיל 5.18, עמ' 136)`,
          move: r`לאותו $\varepsilon$ לוקחים $M_1$ של $f$ ו־$M_2$ של $g$, ו־$M=\max\{M_1,M_2,a\}$: לכל $x>M$, $L-\varepsilon<f(x)\le h(x)\le g(x)<L+\varepsilon$. באינסוף לוקחים $\max$, לא $\min$.`,
        },
      ],
    },
  ],
};

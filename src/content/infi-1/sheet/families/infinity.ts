import type { IdeaFamily } from '../../../types';

const r = String.raw;

/**
 * Infinity: a number over zero, the highest power at ±∞, and which forms with ∞ are defined. All from lesson 4. Examples are
 * book exercises that were not assigned (printed 135–137) and the book's own examples (printed 123–125), checked against the key
 * on printed 138.
 */
export const infinity: IdeaFamily = {
  id: 'infinity',
  title: r`אינסוף`,
  ideas: [
    {
      id: 'I.c-over-zero',
      lesson: 'L4',
      title: r`מספר חלקי אפס: הסימן של המכנה מכריע`,
      why: r`כשהמונה שואף למספר $c\ne0$ והמכנה ל־$0$, השבר גדל בערכו המוחלט ללא גבול, והשאלה היחידה היא הסימן. לכן מפרקים את המכנה לגורמים וקובעים לכל גורם את הסימן שלו מכל צד של הנקודה (שיטת הנחש סביב שורש). הסימנים יכולים להיות שונים משני הצדדים: אז אין גבול גם לא במובן הרחב, אבל יש אסימפטוטה אנכית.`,
      steps: [
        r`<b>מציבים.</b> $\tfrac00$: מצמצמים קודם. $\tfrac c0$ עם $c\ne0$: ממשיכים.`,
        r`<b>מפרקים את המכנה</b> וקובעים סימן מכל צד: $x-a$ הוא $0^+$ מימין ו־$0^-$ משמאל; חזקה זוגית $0^+$ משני הצדדים; שאר הגורמים לפי הערך שלהם בנקודה.`,
        r`<b>קוראים:</b> $\tfrac c{0^\pm}$ עם סימנים שווים הוא $\infty$, עם סימנים מנוגדים $-\infty$.`,
      ],
      example: {
        prob: r`חשבו $\lim_{x\to3^+}f(x)$, $\lim_{x\to3^-}f(x)$ ו־$\lim_{x\to3}f(x)$ עבור $f(x)=\dfrac{1-5x}{(2x-6)^3}$. (תרגיל 3.3, עמ' 136)`,
        steps: [
          r`<b>מציבים.</b> המונה $1-15=-14\ne0$, והמכנה $0$: מקרה של $\tfrac c0$.`,
          r`<b>הסימן של המכנה.</b> $(2x-6)^3$ בחזקה אי־זוגית שומר על הסימן של $2x-6$: מימין ל־$3$ הוא $0^+$, משמאל $0^-$.`,
          r`<b>קוראים.</b> $\lim_{x\to3^+}f=\left(\tfrac{-14}{0^+}\right)=-\infty$ ו־$\lim_{x\to3^-}f=\left(\tfrac{-14}{0^-}\right)=\infty$. הצדדים שונים: הגבול לא קיים, ו־$x=3$ אסימפטוטה אנכית.`,
        ],
        answer: r`$\lim_{x\to3^+}=-\infty$, $\lim_{x\to3^-}=\infty$, $\lim_{x\to3}$ לא קיים.`,
        graph: {
          x: [-1, 7], y: [-4, 4],
          curves: [{ f: x => (x === 3 ? NaN : (1 - 5 * x) / (2 * x - 6) ** 3), label: r`\tfrac{1-5x}{(2x-6)^3}`, at: 5, side: 'below' }],
          points: [{ x: 3, y: 0, label: r`3`, side: 'below' }],
        },
      },
      more: [
        {
          lesson: 'L4',
          prob: r`חשבו את הגבולות החד־צדדיים ב־$a=\tfrac32$ עבור $f(x)=\dfrac{5x}{(2x-3)^2}$. (תרגיל 3.1, עמ' 135)`,
          move: r`המונה $\to\tfrac{15}2>0$, והמכנה ריבוע: $0^+$ משני הצדדים. לכן שני הצדדים $\infty$, ו־$\lim_{x\to\frac32}f=\infty$ במובן הרחב.`,
        },
        {
          lesson: 'L4',
          prob: r`חשבו את הגבולות החד־צדדיים ב־$a=2$ עבור $f(x)=\dfrac{2x}{x^2-5x+6}$. (תרגיל 3.5, עמ' 136)`,
          move: r`$x^2-5x+6=(x-2)(x-3)$, ו־$x-3\to-1$. מימין המכנה $0^+\cdot(-1)=0^-$, ולכן $\tfrac4{0^-}=-\infty$; משמאל $\infty$.`,
        },
        {
          lesson: 'L6',
          prob: r`יהיו $a,b>0$. הוכיחו של־$\tfrac a{x-1}+\tfrac b{x-3}=0$ פתרון ב־$(1,3)$. (דוגמה 5 בחוברת אינפי 2, עמ' 3)`,
          move: r`מימין ל־$1$: $\tfrac a{0^+}=\infty$ ו־$\tfrac b{-2}$ סופי; משמאל ל־$3$: $\tfrac b{0^-}=-\infty$. הסימנים נותנים שתי נקודות עם סימנים מנוגדים.`,
        },
      ],
    },
    {
      id: 'I.highest-power',
      lesson: 'L4',
      title: r`באינסוף: מוציאים את החזקה הגבוהה`,
      why: r`ב־$\pm\infty$ האיבר עם החזקה הגבוהה בולע את כל השאר, כי $\tfrac c{x^r}\to0$. לכן מחלקים מונה ומכנה בחזקה הגבוהה של המכנה (או מוציאים אותה כגורם משותף), וכל שאר האיברים נעלמים. מתחת לשורש ריבועי $x^2$ יוצא כ־$|x|$, שהוא $-x$ ב־$-\infty$: שם מתהפך הסימן. שורש אי־זוגי שומר על הסימן.`,
      steps: [
        r`<b>מוצאים את החזקה הגבוהה של המכנה.</b> בשורש החזקה מתחלקת בסדר השורש: $\sqrt{x^2+\dots}$ מתנהג כמו $|x|$, ו־$\sqrt[3]{x^3+\dots}$ כמו $x$.`,
        r`<b>מחלקים מונה ומכנה בה,</b> או מוציאים אותה כגורם. בשורש זוגי $|x|=x$ ב־$\infty$ ו־$|x|=-x$ ב־$-\infty$.`,
        r`<b>מציבים</b> $\tfrac c{x^r}\to0$. מעלת מונה גדולה: $\pm\infty$; קטנה: $0$; שווה: מנת המקדמים המובילים.`,
      ],
      example: {
        prob: r`חשבו $\lim_{x\to-\infty}\dfrac{(x+4)(3x-1)}{(7x-5)(x+1)}$. (תרגיל 6.3, עמ' 137)`,
        steps: [
          r`<b>החזקה הגבוהה של המכנה:</b> $(7x-5)(x+1)$ ממעלה $2$, ולכן מחלקים ב־$x^2$, $x$ אחד מכל סוגריים.`,
          r`<b>מחלקים:</b> $\dfrac{\left(1+\frac4x\right)\left(3-\frac1x\right)}{\left(7-\frac5x\right)\left(1+\frac1x\right)}$.`,
          r`<b>מציבים</b> $\tfrac cx\to0$: $\dfrac{1\cdot3}{7\cdot1}=\dfrac37$. המעלות שוות, וזו מנת המקדמים המובילים.`,
        ],
        answer: r`$\tfrac37$`,
      },
      more: [
        {
          lesson: 'L4',
          prob: r`חשבו $\lim_{x\to-\infty}\dfrac{4x-1}{\sqrt[3]{x^3+1}}$. (תרגיל 6.7, עמ' 137)`,
          move: r`שורש אי־זוגי: $\sqrt[3]{x^3\left(1+\frac1{x^3}\right)}=x\sqrt[3]{1+\frac1{x^3}}$ גם ל־$x<0$, בלי ערך מוחלט. מצמצמים את $x$: $\tfrac41=4$.`,
        },
        {
          lesson: 'L4',
          prob: r`חשבו $\lim_{x\to\infty}\sqrt[5]{\dfrac{32x^2-x}{(x-1)x}}$. (תרגיל 6.5, עמ' 137)`,
          move: r`בפנים פונקציה רציונלית עם מעלות שוות: מחלקים ב־$x^2$ ומקבלים $\tfrac{32}1$. השורש של הגבול: $\sqrt[5]{32}=2$.`,
        },
        {
          lesson: 'L5',
          prob: r`חשבו $\lim_{x\to-\infty}5^{\frac{2x^4-3x+5}{x^3-x-4}}$. (תרגיל 1.6, עמ' 165)`,
          move: r`המעריך: מעלה $4$ מעל מעלה $3$, כמו $2x\to-\infty$. לכן $5^{-\infty}=0$.`,
        },
      ],
    },
    {
      id: 'I.infinity-arithmetic',
      lesson: 'L4',
      title: r`חשבון עם אינסוף: מה מוגדר ומה לא`,
      why: r`$\infty+\infty$, $-\infty-\infty$, $c\cdot\infty$ ($c\ne0$) ו־$\tfrac c{\pm\infty}$ מוגדרים, ומציבים בהם כמו במספרים. $\infty-\infty$, $0\cdot\infty$ ו־$\tfrac\infty\infty$ <b>לא</b> מוגדרים: אותה צורה נותנת תשובות שונות בפונקציות שונות, ולכן משנים צורה עד שמתקבל ביטוי מוגדר. הצעד הראשון הוא תמיד לזהות איזו צורה יש.`,
      steps: [
        r`<b>מזהים את הצורה</b> אחרי שמציבים את הגבול של כל איבר.`,
        r`<b>מוגדרת:</b> זו התשובה.`,
        r`<b>לא מוגדרת:</b> $\infty-\infty$ עם שורש: צמוד; עם שברים: מכנה משותף; $\tfrac\infty\infty$: מחלקים בחזקה הגבוהה. ואז מזהים שוב.`,
      ],
      example: {
        prob: r`חשבו $\lim_{x\to\infty}\left(\sqrt{4x^2-x}-2x\right)$. (תרגיל 6.9, עמ' 137)`,
        steps: [
          r`<b>הצורה:</b> $\infty-\infty$, לא מוגדרת. לא מפרידים לשני גבולות.`,
          r`<b>מכפלה לא עוזרת:</b> $x\left(\sqrt{4-\frac1x}-2\right)$ היא $\infty\cdot0$, גם היא לא מוגדרת.`,
          r`<b>צמוד:</b> $\dfrac{(4x^2-x)-4x^2}{\sqrt{4x^2-x}+2x}=\dfrac{-x}{x\left(\sqrt{4-\frac1x}+2\right)}$ (כאן $\sqrt{x^2}=x$). עכשיו $\dfrac{-1}{\sqrt{4-\frac1x}+2}\to\dfrac{-1}4$.`,
        ],
        answer: r`$-\tfrac14$`,
      },
      more: [
        {
          lesson: 'L4',
          prob: r`חשבו $\lim_{x\to\infty}\left(\sqrt[3]{x^3-1}-x\right)$. (תרגיל 6.13, עמ' 137)`,
          move: r`$\infty-\infty$ עם שורש שלישי: כופלים ב־$a^2+ab+b^2$ ומקבלים $\dfrac{(x^3-1)-x^3}{\sqrt[3]{(x^3-1)^2}+x\sqrt[3]{x^3-1}+x^2}$, כלומר $\tfrac{-1}{\infty}\to0$.`,
        },
        {
          lesson: 'L4',
          prob: r`חשבו $\lim_{x\to0}\left[\dfrac1{x^4}-\dfrac1{x^2}\right]$. (דוגמה בחוברת, עמ' 125)`,
          move: r`$\infty-\infty$ עם שברים: מכנה משותף, $\dfrac{1-x^2}{x^4}$, ועכשיו זה $\left(\tfrac1{0^+}\right)=\infty$. לעומת זאת $\tfrac1{x^2}-\tfrac1{x^2}\to0$: אותה צורה, תשובה אחרת.`,
        },
      ],
    },
  ],
};

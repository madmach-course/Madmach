import type { IdeaFamily } from '../../../types';

const r = String.raw;

/**
 * Special limits, all lesson 5: $\frac{\sin x}x$, the number $e$ out of $1^\infty$, and a variable power through $e^{g\ln f}$.
 * Examples are unassigned exercises of the continuity sheet (book 1 printed 155) and the exp/log sheet (printed 165), checked
 * against the keys on printed 156 and 166, and the book's own examples (printed 150–152, 163–164).
 */
export const special: IdeaFamily = {
  id: 'special-limits',
  title: r`גבולות מיוחדים: טריגו, e וחזקות משתנות`,
  ideas: [
    {
      id: 'I.sin-over-x',
      lesson: 'L5',
      title: r`משלימים ל־sin של משהו חלקי אותו משהו`,
      why: r`הגבול היחיד שידוע הוא $\lim_{t\to0}\tfrac{\sin t}t=1$ (ומכאן $\tfrac t{\sin t}\to1$, $\tfrac{1-\cos t}t\to0$). כל $\tfrac00$ עם $\sin$ או $\tan$ ליד $0$ מביאים אליו: ליד כל $\sin(\square)$ יוצרים במכנה בדיוק את $\square$, בכפל ובחילוק באותו גורם, והתיקון יוצא כמקדם. $\cos$ ששואף ל־$1$ נשאר לבד, ו־$\tan=\tfrac{\sin}{\cos}$.`,
      example: {
        prob: r`חשבו $\displaystyle\lim_{x\to0}\frac{3x-\sin7x}x$. (תרגיל 8.6, עמ' 155)`,
        steps: [
          r`<b>מפרקים</b> לשני שברים: $\dfrac{3x}x-\dfrac{\sin7x}x=3-\dfrac{\sin7x}x$.`,
          r`<b>משלימים:</b> ליד $\sin7x$ צריך $7x$: $\dfrac{\sin7x}x=7\cdot\dfrac{\sin7x}{7x}$.`,
          r`<b>מציבים</b> $t=7x\to0$: $\tfrac{\sin t}t\to1$, ולכן הגבול $3-7\cdot1=-4$.`,
        ],
        answer: r`$-4$`,
      },
      more: [
        {
          lesson: 'L5',
          prob: r`חשבו $\lim_{x\to-\infty}x\left(1-\cos\tfrac1x\right)$. (תרגיל 8.8, עמ' 155)`,
          move: r`$t=\tfrac1x\to0^-$ הופך את הגבול ל־$\lim_{t\to0^-}\tfrac{1-\cos t}t=0$.`,
        },
        {
          lesson: 'L5',
          prob: r`חשבו $\lim_{x\to0}\tfrac{\arcsin x}x$. (דוגמה בחוברת, עמ' 152)`,
          move: r`מסמנים $t=\arcsin x\to0$, אז $x=\sin t$ והגבול $\lim_{t\to0}\tfrac t{\sin t}=1$.`,
        },
      ],
    },
    {
      id: 'I.one-to-infinity',
      lesson: 'L5',
      title: r`אחד בחזקת אינסוף: בונים את e`,
      why: r`$1^\infty$ אינו $1$: הבסיס רק שואף ל־$1$, והמעריך גדל, והמשחק ביניהם קובע. הצורה היחידה שערכה ידוע היא $\left(1+\tfrac1\square\right)^\square\to e$ כש־$\square\to\pm\infty$ (או $(1+t)^{\frac1t}$ כש־$t\to0$). לכן כותבים את הבסיס כ־$1+\tfrac1\square$, מעלים בחזקת $\square$ ומתקנים את המעריך: $\left[\left(1+\tfrac1\square\right)^\square\right]^{\text{מעריך}/\square}\to e^{\lim(\text{מעריך}/\square)}$. לוגריתם של $1^\infty$ מכניסים לתוך ה־$\ln$.`,
      steps: [
        r`<b>מזהים</b> בסיס $\to1$ ומעריך $\to\pm\infty$.`,
        r`<b>כותבים</b> בסיס $=1+\tfrac1\square$: בשבר, מחסירים $1$ (למשל $\tfrac{x+3}{x-2}=1+\tfrac5{x-2}$, ו־$\square=\tfrac{x-2}5$).`,
        r`<b>מעלים בחזקת</b> $\square$ ומחלקים את המעריך ב־$\square$; הבסיס $\to e$, והגבול $e^{\lim(\text{מעריך}/\square)}$.`,
      ],
      example: {
        prob: r`חשבו $\displaystyle\lim_{x\to\infty}\left(\frac{x+3}{x-2}\right)^{-5x}$. (תרגיל 3.3, עמ' 165)`,
        steps: [
          r`<b>מזהים:</b> $\tfrac{x+3}{x-2}\to1$, $-5x\to-\infty$: $1^{-\infty}$.`,
          r`<b>בסיס:</b> $\tfrac{x+3}{x-2}=1+\tfrac5{x-2}=1+\tfrac1{\frac{x-2}5}$.`,
          r`<b>בונים $e$:</b> $\left[\left(1+\tfrac1{\frac{x-2}5}\right)^{\frac{x-2}5}\right]^{\frac{-25x}{x-2}}$. הבסיס $\to e$, והמעריך $\tfrac{-25x}{x-2}\to-25$.`,
        ],
        answer: r`$e^{-25}=\tfrac1{e^{25}}$`,
      },
      more: [
        {
          lesson: 'L5',
          prob: r`חשבו $\lim_{x\to-\infty}\left(1-\tfrac3{x+2}\right)^{-4x}$. (תרגיל 3.1, עמ' 165)`,
          move: r`$1-\tfrac3{x+2}=1+\tfrac1{-\frac{x+2}3}$; מעלים בחזקת $-\tfrac{x+2}3$, והמעריך שנשאר $\tfrac{12x}{x+2}\to12$: $e^{12}$.`,
        },
        {
          lesson: 'L5',
          prob: r`חשבו $\lim_{x\to0}\dfrac{\ln\frac{1+x}{1-x}}x$. (תרגיל 3.9, עמ' 165)`,
          move: r`$\tfrac1x$ נכנס לתוך ה־$\ln$: $\ln\left[\left(\tfrac{1+x}{1-x}\right)^{\frac1x}\right]$, ובפנים $1+\tfrac{2x}{1-x}$ בחזקת $\tfrac1x$, שואף ל־$e^2$. הגבול $\ln e^2=2$.`,
        },
      ],
    },
    {
      id: 'I.exp-log-form',
      lesson: 'L5',
      title: r`בסיס ומעריך משתנים: עוברים ל־e בחזקת g ln f`,
      why: r`$f^g=e^{g\ln f}$ כש־$f>0$, ו־$e^\square$ רציפה. לכן הגבול של חזקה משתנה הוא $e$ בחזקת הגבול של $g\ln f$, ואת זה מחשבים בכלים הרגילים (אינסוף כפול אינסוף, סימנים). רואים מכך מתי אין בעיה: בסיס $\to0^+$ עם מעריך $\to\infty$ נותן $e^{-\infty}=0$, ובסיס $\to b>1$ עם מעריך $\to\infty$ נותן $\infty$. רק $1^\infty$, $\infty^0$ ו־$0^0$ בלתי מסוימים.`,
      example: {
        prob: r`חשבו $\displaystyle\lim_{x\to0^+}x^{-\frac1x}$. (תרגיל 4.2, עמ' 165)`,
        steps: [
          r`<b>עוברים ל־$e$:</b> $x^{-\frac1x}=e^{-\frac1x\ln x}$.`,
          r`<b>המעריך:</b> $-\tfrac1x\to-\infty$ ו־$\ln x\to-\infty$, ולכן המכפלה $(-\infty)\cdot(-\infty)=\infty$.`,
          r`<b>מציבים:</b> $e^\infty=\infty$.`,
        ],
        answer: r`$\infty$`,
      },
      more: [
        {
          lesson: 'L5',
          prob: r`חשבו $\lim_{x\to3}(2x^2-5x)^{3x-1}$. (דוגמה בחוברת, עמ' 163)`,
          move: r`כשבסיס ומעריך שואפים למספרים והבסיס חיובי, משפט 5 מציב ישר: $3^8$.`,
        },
        {
          lesson: 'L5',
          prob: r`חשבו $\lim_{x\to\infty}\left(2+\tfrac1{x-1}\right)^{\frac{3x^2+1}{x-1}}$. (הערה בחוברת, עמ' 164)`,
          move: r`הבסיס $\to2>1$ והמעריך $\to\infty$: $e^{\infty\cdot\ln2}=\infty$. אין כאן $1^\infty$, ולא צריך לבנות את $e$.`,
        },
      ],
    },
  ],
};

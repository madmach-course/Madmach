import type { IdeaFamily } from '../../../types';

const r = String.raw;

/** The sign function, with a gap at 0 so the drawing does not join its two branches. */
const sign = (x: number) => (Math.abs(x) < 0.04 ? NaN : x > 0 ? 1 : -1);

/**
 * Disproving and contradiction: one example breaks a claim about every case, and a limit that does not exist is shown by
 * assuming it does, with ε half the gap. Examples are book exercises that were not assigned (homework.md of lessons 1–3).
 */
export const disprove: IdeaFamily = {
  id: 'disprove',
  title: r`הפרכה ושלילה`,
  ideas: [
    {
      id: 'I.counterexample',
      lesson: 'L1',
      title: r`הפרכה: דוגמה אחת מספיקה`,
      why: r`טענה "לכל $x$" (או "לכל $f$, $g$") נופלת ברגע שמקרה אחד שובר אותה. לכן מפריכים בדוגמה מפורשת אחת: מספרים או פונקציות מסוימים, <b>בתוך</b> התחום, שמקיימים את ההנחה ולא את המסקנה. ובכיוון ההפוך: דוגמה אחת לא מוכיחה טענה "לכל".`,
      example: {
        prob: r`תהיינה $f$ ו־$g$ מוגדרות בסביבה נקובה של $a$. הוכיחו או הפריכו: אם לא קיימים הגבולות $\lim_{x\to a}f(x)$ ו־$\lim_{x\to a}g(x)$, אז גם לא קיים $\lim_{x\to a}\big(f(x)\cdot g(x)\big)$. (תרגיל 1.2, עמ' 111)`,
        steps: [
          r`<b>מה הטענה אומרת.</b> לכל $f$, $g$ ו־$a$: אם שני הגבולות לא קיימים, אז גם גבול המכפלה לא. להפריך פירושו למצוא $f$, $g$ ו־$a$ <b>אחד</b> שבו ההנחה מתקיימת והמסקנה לא.`,
          r`<b>יש מה להוכיח?</b> חוק המכפלה דורש ששני הגבולות קיימים, וכאן לא, ולכן הוא לא אומר כלום. סימן לחפש דוגמה נגדית: שתי פונקציות שהמכפלה שלהן מתבטלת לקבוע.`,
          r`<b>הדוגמה.</b> $a=0$, $f(x)=\begin{cases}1,&x>0\\-1,&x<0\end{cases}$ (כלומר $\tfrac{|x|}x$), ו־$g=-f$.`,
          r`<b>ההנחה מתקיימת.</b> ל־$f$ אין גבול ב־$0$: מימין הערך $1$ ומשמאל $-1$. כך גם ל־$g$.`,
          r`<b>המסקנה נכשלת.</b> $f(x)g(x)=-f(x)^2=-1$ לכל $x\ne0$, ולכן $\lim_{x\to0}f(x)g(x)=-1$ קיים.`,
        ],
        answer: r`הטענה לא נכונה: $f=\tfrac{|x|}x$, $g=-\tfrac{|x|}x$, $a=0$; לשתיהן אין גבול, ו־$f\cdot g=-1\to-1$.`,
        graph: {
          x: [-3, 3], y: [-1.8, 1.8],
          curves: [
            { f: sign, label: r`f`, at: 2, side: 'above' },
            { f: x => -sign(x), label: r`g`, at: 2, side: 'below', tone: 'b' },
          ],
        },
      },
      more: [
        {
          lesson: 'L1',
          prob: r`האם ההתאמה $f(x)=\pm\sqrt{3+x^4}:\ \mathbb R\to\mathbb R$ מהווה פונקציה? (תרגיל 2.5, עמ' 41)`,
          move: r`נקודה אחת שיש לה שתי תמונות מספיקה: ב־$x=0$ ההתאמה נותנת גם $\sqrt3$ וגם $-\sqrt3$. לא פונקציה.`,
        },
        {
          lesson: 'L1',
          prob: r`$f(x)=-x^2-4x+1:\ \mathbb R\to\{y\le5\}$. האם $f$ חח"ע? (תרגיל 4.5, עמ' 42)`,
          move: r`שתי נקודות בתחום עם אותו ערך, סימטריות סביב הקדקוד $x=-2$: $f(-1)=-1+4+1=4$ ו־$f(-3)=-9+12+1=4$. לא חח"ע.`,
        },
        {
          lesson: 'L2',
          prob: r`מצאו את תחום ההגדרה של הזהות $\arctan x=\operatorname{arccot}\left(\tfrac1x\right)$ והוכיחו אותה. (תרגיל 11.2, עמ' 76)`,
          move: r`שני האגפים מוגדרים לכל $x\ne0$, אבל הזהות לא נכונה בכולם: ב־$x=-1$, $\arctan(-1)=-\tfrac\pi4$ ואילו $\operatorname{arccot}(-1)=\tfrac{3\pi}4$. נקודה אחת מראה שהיא נכונה רק בחלק (כאן $x>0$).`,
        },
      ],
    },
    {
      id: 'I.contradiction-gap',
      lesson: 'L3',
      title: r`גבול לא קיים: מניחים שקיים, ו־ε חצי מהפער`,
      why: r`כדי להראות שאף $L$ לא מתאים, מניחים ש־$L$ כזה קיים ומפעילים את ההגדרה עם $\varepsilon$ מסוים. אם בכל סביבה של $x_0$ יש נקודות שבהן הערך $A$ ונקודות שבהן הערך $B$, אז $\varepsilon=\tfrac{|A-B|}2$ מכריח את $L$ להיות קרוב פחות מ־$\varepsilon$ לשניהם, כלומר בשני קטעים זרים: סתירה.`,
      steps: [
        r`<b>שלילה.</b> "נניח בשלילה שהגבול קיים ונסמן אותו $L$. אז לכל $\varepsilon>0$ קיים $\delta>0$ כך ש־$0<|x-x_0|<\delta\Rightarrow|f(x)-L|<\varepsilon$."`,
        r`<b>$\varepsilon$ חצי מהפער</b> בין שני הערכים שהפונקציה מקבלת בכל סביבה של $x_0$, ומקבלים לו $\delta$.`,
        r`<b>נקודה מכל סוג בתוך הסביבה</b> ($x_0\pm\tfrac\delta2$, או רציונלי ואי־רציונלי), ומה שכל אחת אומרת על $L$.`,
        r`<b>סתירה:</b> שני הקטעים של $L$ זרים.`,
      ],
      example: {
        prob: r`הוכיחו על פי ההגדרה ש־$\lim_{x\to1}f(x)$ לא קיים, עבור $f(x)=\begin{cases}\tfrac13,&x>1\\-\tfrac12,&x\le1\end{cases}$. (תרגיל 5.2, עמ' 94)`,
        steps: [
          r`<b>שלילה.</b> נניח שהגבול קיים ושווה $L$: לכל $\varepsilon>0$ קיים $\delta>0$ כך ש־$0<|x-1|<\delta\Rightarrow|f(x)-L|<\varepsilon$.`,
          r`<b>$\varepsilon$ חצי מהפער.</b> $\varepsilon=\dfrac{\frac13-\left(-\frac12\right)}2=\dfrac5{12}$, וקיים לו $\delta$.`,
          r`<b>נקודה מכל צד.</b> $x_1=1+\tfrac\delta2$: $f(x_1)=\tfrac13$, ולכן $\left\vert\tfrac13-L\right\vert<\tfrac5{12}$, כלומר $-\tfrac1{12}<L<\tfrac34$. $x_2=1-\tfrac\delta2$: $f(x_2)=-\tfrac12$, ולכן $\left\vert-\tfrac12-L\right\vert<\tfrac5{12}$, כלומר $-\tfrac{11}{12}<L<-\tfrac1{12}$.`,
          r`<b>סתירה.</b> $L>-\tfrac1{12}$ וגם $L<-\tfrac1{12}$. לכן הגבול לא קיים.`,
        ],
        answer: r`הגבול לא קיים: עם $\varepsilon=\tfrac5{12}$ מתקבל $-\tfrac1{12}<L<\tfrac34$ וגם $-\tfrac{11}{12}<L<-\tfrac1{12}$.`,
        graph: {
          x: [-2, 4], y: [-1.5, 1.5],
          curves: [{ f: x => (x <= 1 ? -0.5 : x < 1.03 ? NaN : 1 / 3), label: r`f`, at: 3, side: 'above' }],
          points: [{ x: 1, y: -0.5, label: r`-\tfrac12`, side: 'below' }, { x: 1, y: 1 / 3, label: r`\tfrac13`, side: 'above' }],
        },
      },
      more: [
        {
          lesson: 'L3',
          prob: r`בתוך הוכח או הפרך (תרגיל 1.2, עמ' 111): נמקו ש־$f(x)=\tfrac{|x|}x$ אין לה גבול ב־$0$.`,
          move: r`הפער בין $1$ ל־$-1$ הוא $2$, לכן $\varepsilon=1$. נקודה מימין נותנת $|1-L|<1$, כלומר $0<L<2$; נקודה משמאל נותנת $|-1-L|<1$, כלומר $-2<L<0$. סתירה.`,
        },
        {
          lesson: 'L3',
          prob: r`הוכיחו שאם $\lim_{x\to a}f(x)=L$ קיים וסופי, $f(x)>0$ לכל $x<a$ ו־$f(x)<0$ לכל $x>a$, אז $L=0$. (תרגיל 9, עמ' 95)`,
          move: r`נניח בשלילה $L>0$ ונבחר $\varepsilon=\tfrac L2$: ליד $a$ מתקיים $f(x)>L-\tfrac L2=\tfrac L2>0$, גם בנקודות $x>a$ שבהן $f(x)<0$. סתירה. באותו אופן $L<0$ (עם $\varepsilon=-\tfrac L2$ ונקודה $x<a$), ולכן $L=0$.`,
        },
      ],
    },
    {
      id: 'I.isolate-by-laws',
      lesson: 'L4',
      title: r`גבול לא קיים: מניחים שקיים ומחלצים בחוקים`,
      why: r`כשפונקציה בלי גבול מסתתרת בתוך סכום או מכפלה עם פונקציה שיש לה גבול, מניחים בשלילה שהגבול של הכל קיים, ומחלצים ממנו בחוקי הגבולות את החלק בלי הגבול: חיסור במקום סכום, ובמכפלה חילוק, שמותר רק כש־$\lim f\ne0$. אז גם לחלק הזה יש גבול, וזו סתירה. טענות 14 ו־15 הן המהלך הזה, מוכן לציטוט.`,
      example: {
        prob: r`חשבו את $\lim_{x\to0}\left[\left(\sqrt[3]{x+1}\right)\cos\left(\dfrac1x\right)\right]$ אם הוא קיים. אם לא, נמקו מדוע. (תרגיל 7.4, עמ' 113)`,
        steps: [
          r`<b>מה יש לכל גורם.</b> $\lim_{x\to0}\sqrt[3]{x+1}=1\ne0$, ו־$\lim_{x\to0}\cos\tfrac1x$ לא קיים: בכל סביבה של $0$ יש נקודות שבהן $\cos\tfrac1x=1$ ונקודות שבהן $-1$.`,
          r`<b>מניחים בשלילה</b> שהגבול קיים ושווה $L$. כיוון ש־$\lim\sqrt[3]{x+1}=1\ne0$, לפי חוק המנה $\lim\cos\tfrac1x=\lim\dfrac{\sqrt[3]{x+1}\cos\frac1x}{\sqrt[3]{x+1}}=\dfrac L1$ קיים. סתירה.`,
          r`<b>מסקנה</b> (טענה 15): הגבול לא קיים.`,
        ],
        answer: r`לא קיים`,
      },
      more: [
        {
          lesson: 'L4',
          prob: r`בדקו אם $\lim_{x\to0}\left(x^3+\sin\tfrac1x\right)$ קיים. (דוגמה לטענה 14, עמ' 108)`,
          move: r`$\lim x^3=0$ קיים ו־$\lim\sin\tfrac1x$ לא. אילו הסכום היה מתכנס, גם $\left(x^3+\sin\tfrac1x\right)-x^3=\sin\tfrac1x$ היה מתכנס. לכן לא קיים.`,
        },
        {
          lesson: 'L4',
          prob: r`האם $\lim_{x\to1}x^2D(x)$ קיים, כש־$D$ פונקציית דיריכלה? (דוגמה לטענה 15, עמ' 108)`,
          move: r`$\lim_{x\to1}x^2=1\ne0$ ול־$D$ אין גבול באף נקודה, ולכן לפי טענה 15 לא קיים. ב־$0$ דווקא כן: $x^2\to0$ ו־$D$ חסומה, והגבול $0$.`,
        },
      ],
    },
  ],
};

import type { LimitLab } from '../../types';

const r = String.raw;

/**
 * The functions of the ε-δ lab. Each proof's δ is the one the summary works out (the linear 4.1 and the fraction 4.13 are
 * the booklet's, printed 94); the variants are the usual ways a choice of δ goes wrong, and the lab shows where each breaks.
 */
export const labs: LimitLab[] = [
  {
    id: 'linear',
    title: 'ליניארית',
    fTex: r`3x-4`, f: x => 3 * x - 4,
    a: 2, L: 2,
    x: [0, 4], y: [-3, 7],
    eps: [0.2, 4, 1.5],
    choices: [
      { tex: r`\delta=\frac\varepsilon3`, delta: e => e / 3 },
      { tex: r`\delta=\varepsilon`, delta: e => e, why: r`שכחנו את ה־$3$: הגרף עולה פי $3$ מהר יותר מ־$x$, ולכן מגיע לתקרה $y=L+\varepsilon$ עוד לפני הדופן $x=a+\delta$.` },
    ],
    bound: { k: 3, r: Infinity, tex: r`|f(x)-2|=3|x-2|` },
    note: r`בפונקציה ליניארית החסם הוא הפונקציה עצמה, ולכן $\delta=\frac\varepsilon3$ הוא בדיוק הגבול: פינות המלבן נוגעות בגרף.`,
  },
  {
    id: 'poly',
    title: 'פולינום',
    fTex: r`x^3-2x`, f: x => x ** 3 - 2 * x,
    a: 2, L: 4,
    x: [0, 4], y: [-6, 36],
    eps: [1, 30, 8],
    choices: [
      { tex: r`\delta=\min\left\{1,\frac\varepsilon{17}\right\}`, delta: e => Math.min(1, e / 17) },
      { tex: r`\delta=\frac\varepsilon{17}`, delta: e => e / 17, why: r`בלי ה־$\min$: החסם $|x^2+2x+2|<17$ נכון רק כש־$1<x<3$. כש־$\varepsilon>17$ יוצא $\delta>1$, הקטע יוצא מהאזור האפור, והגרף בורח מהחסם. נסו $\varepsilon$ גדול מ־$17$.` },
    ],
    bound: { k: 17, r: 1, tex: r`|f(x)-4|<17|x-2|` },
    note: r`הקווים הכתומים הם החסם $|f(x)-4|<17|x-2|$, והוא נכון רק באזור האפור ($\delta\le1$). ה־$\delta$ של ההוכחה הוא המקום שבו הקווים הכתומים חוצים את הרצועה.`,
  },
  {
    id: 'fraction',
    title: 'שבר',
    fTex: r`\frac{3x-5}{x^2-4}`, f: x => (3 * x - 5) / (x * x - 4),
    a: 3, L: 0.8,
    x: [1, 5], y: [-1.5, 4],
    eps: [0.05, 1.5, 0.3],
    choices: [
      { tex: r`\delta=\min\left\{\frac12,\frac{45\varepsilon}{44}\right\}`, delta: e => Math.min(0.5, (45 * e) / 44) },
      { tex: r`\delta=\min\left\{1,\frac{45\varepsilon}{44}\right\}`, delta: e => Math.min(1, (45 * e) / 44), why: r`הגבלה $\delta\le1$ לא מספיקה: המכנה מתאפס ב־$x=2$, במרחק $1$ בדיוק מ־$3$. הקטע מגיע עד קרוב ל־$2$, ושם הפונקציה עפה לאינסוף. נסו $\varepsilon$ גדול מ־$0.7$.` },
    ],
    bound: { k: 44 / 45, r: 0.5, tex: r`|f(x)-\tfrac45|<\tfrac{44}{45}|x-3|` },
    note: r`הקו האנכי ב־$x=2$ הוא האפס של המכנה. ההגבלה $\delta\le\frac12$ שומרת את הקטע רחוק ממנו, וזה מה שמאפשר לחסום את המכנה מלמטה.`,
  },
  {
    id: 'root',
    title: 'שורש',
    fTex: r`\sqrt x`, f: x => (x < 0 ? NaN : Math.sqrt(x)),
    a: 4, L: 2,
    x: [-1, 9], y: [-1, 4],
    eps: [0.1, 1.9, 0.5],
    choices: [
      { tex: r`\delta=2\varepsilon`, delta: e => 2 * e },
      { tex: r`\delta=4\varepsilon`, delta: e => 4 * e, why: r`$\delta=4\varepsilon$ היה נכון רק אם $\sqrt x+2\ge4$, כלומר רק מימין ל־$4$. משמאל המכנה קטן יותר, הגרף יורד מהר יותר, ומגיע לרצפה $y=L-\varepsilon$ לפני הדופן.` },
    ],
    bound: { k: 0.5, r: Infinity, tex: r`|\sqrt x-2|\le\tfrac12|x-4|` },
    note: r`החסם בא מהמכנה: $\sqrt x+2\ge2$, ולכן $|\sqrt x-2|=\frac{|x-4|}{\sqrt x+2}\le\frac{|x-4|}2$. רואים שמשמאל הגרף קרוב לקו הכתום, ומימין הרבה מתחתיו: החסם "מבזבז" מימין, וזה בסדר.`,
  },
  {
    id: 'jump',
    title: 'קפיצה: אין גבול',
    fTex: r`\begin{cases}1,&x<0\\2,&x\ge0\end{cases}`, f: x => (x < 0 ? 1 : 2),
    a: 0, L: 1.5, free: [0.5, 2.5],
    x: [-2, 2], y: [-0.5, 3],
    eps: [0.1, 1.5, 0.5],
    choices: [],
    note: r`כאן אין $\delta$ של הוכחה: נסו בעצמכם. הזיזו את $L$ ואת $\delta$. כל עוד $\varepsilon\le\frac12$ (חצי מהפער בין $1$ ל־$2$), אף $L$ ואף $\delta$ לא עובדים, כי הרצועה צרה מכדי לתפוס את שני הערכים. לכן בהוכחה בשלילה לוקחים $\varepsilon=\frac12$.`,
  },
];

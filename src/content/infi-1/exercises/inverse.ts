import type { ExerciseGroup, Exercise, Graph, Solution, Step } from '../../types';
import { BOOK_PDF } from './_shared';

const r = String.raw;

/**
 * Book, "תרגיל - פונקציות הפוכות וטריגונומטריות הפוכות" (printed 75–76, PDF 78–79), the numbers homework.md assigned at lesson 2:
 * inverse functions (1.2, 1.4, 1.5) and inverse trigonometric functions (3, 4.2, 5.1, 6.1, 8, 9.2, 10.1, 10.3, 11.1, 11.3, 12.1,
 * 12.2). Solutions follow lesson 2's techniques (REFS below); ones with no entry are generic. Ids: E5000–E5999, G500–G599.
 */
const st = (t: string, why?: string): Step => ({ t, refs: [], ...(why ? { why } : {}) });
/** The techniques of lesson 2 (and lesson 1) each step of a solution uses, keyed by exercise id. A solution without an entry stays generic. */
const REFS: Record<string, string[][]> = {
  E5000: [['L1.onto', 'L2.monotone'], ['L2.inverse-find'], ['L2.reflect-inverse']],
  E5001: [['L1.vertex', 'L2.monotone'], ['L2.inverse-find'], ['L2.inverse-find']],
  E5002: [['L2.monotone', 'L1.onto'], ['L2.inverse-find']],
  E5003: [['L2.arc-range'], []],
  E5004: [['L2.arc-range']],
  E5005: [[]],
  E5006: [['L2.arc-range']],
  E5007: [['L2.arc-compose']],
  E5008: [['L2.arc-range']],
  E5009: [['L2.arc-compose']],
  E5010: [['L2.arc-compose']],
  E5011: [['L2.arc-identity'], ['L2.arc-identity']],
  E5012: [['L2.arc-range'], ['L2.arc-range']],
  E5013: [['L2.arc-range'], ['L2.arc-range']],
  E5014: [['L2.arc-range'], ['L2.arc-identity'], ['L2.arc-range']],
  E5015: [['L2.arc-range'], ['L2.arc-identity'], ['L2.arc-compose'], ['L2.arc-compose']],
  E5016: [[], ['L1.inj-counter'], ['L1.onto', 'L2.arc-range'], ['L2.inverse-find', 'L2.monotone']],
  E5017: [[], ['L1.inj-prove'], ['L2.arc-range', 'L1.onto'], ['L2.inverse-find', 'L1.im-isolate'], ['L2.inverse-find']],
};
const gen = (id: string, answer: string, steps: Step[], math: string[], graph?: Graph): Solution => {
  const rs = REFS[id.split('.')[0]];
  return {
    id, kind: rs ? 'L2' : 'generic', label: r`פתרון`, answer,
    steps: rs ? steps.map((s, i) => ({ ...s, refs: (rs[i] ?? []) as Step['refs'] })) : steps,
    math, ...(graph ? { graph } : {}),
  };
};
const ex = (id: string, num: string, prob: string, sol: Solution): Exercise => ({ id, num, prob, sols: [sol] });

const INV = r`<p>האם הפונקציה הפיכה? אם כן, מצאו את ההפוכה. אחרת, נמקו והגדירו באמצעות הפונקציה הנתונה פונקציה הפיכה בתחום הרחב ביותר האפשרי וחשבו את ההפוכה שלה. בנוסף, שרטטו את גרף הפונקציה (ההפוכה) ועל סמך גרף זה שרטטו את הגרף של $f^{-1}$.</p>`;
const diag = (at = 4) => ({ f: (x: number) => x, label: r`y=x`, at, side: 'below' as const, tone: 'out' as const });

export const inverse: ExerciseGroup[] = [
  {
    id: 'G500', lesson: 'L2', homework: 'L2', title: r`פונקציות הפיכות`, pdf: BOOK_PDF, page: 78,
    ex: [
      ex('E5000', r`1.2`, INV + r`$$f(x)=1-2\sqrt{x+1}:\ \{x\ge-1\}\to\mathbb R$$`, gen('E5000.g',
        r`לא הפיכה כי אינה על $\mathbb R$. בטווח $\{y\le1\}$: $f^{-1}(y)=\frac14\left(y^2-2y-3\right)$`,
        [st(r`$\sqrt{x+1}\ge0$, ולכן $f(x)\le1$: הטווח $(-\infty,1]$ ולא $\mathbb R$, והפונקציה אינה על. היא כן חד־חד־ערכית (יורדת).`),
         st(r`מצמצמים את הטווח ל־$\{y\le1\}$ ומחלצים: $\sqrt{x+1}=\frac{1-y}2$, ואז $x=\left(\frac{1-y}2\right)^2-1$.`),
         st(r`הגרף של ההפוכה הוא שיקוף של $f$ סביב הישר $y=x$.`)],
        [r`$$y=1-2\sqrt{x+1}\ \Rightarrow\ \sqrt{x+1}=\tfrac{1-y}2$$`, r`$$x=\tfrac{(1-y)^2}4-1=\tfrac14\left(y^2-2y-3\right)$$`, r`$$f^{-1}:\{y\le1\}\to\{x\ge-1\}$$`],
        { x: [-6, 9], y: [-6, 9], curves: [{ f: x => (x < -1 ? NaN : 1 - 2 * Math.sqrt(x + 1)), label: r`f`, at: 6, side: 'below' }, { f: x => (x > 1 ? NaN : (x * x - 2 * x - 3) / 4), label: r`f^{-1}`, at: -4, side: 'above', tone: 'b' }, diag()], points: [{ x: -1, y: 1, label: r`(-1,1)`, side: 'above' }, { x: 1, y: -1, label: r`(1,-1)`, side: 'below', tone: 'b' }] })),
      ex('E5001', r`1.4`, INV + r`$$f(x)=-x^2+x+1:\ \left\{x\le\tfrac12\right\}\to\mathbb R$$`, gen('E5001.g',
        r`לא הפיכה כי אינה על $\mathbb R$. בטווח $\{y\le\frac54\}$: $f^{-1}(y)=\frac{1-\sqrt{5-4y}}2$`,
        [st(r`הקודקוד ב־$x=\frac12$ ושם $f=\frac54$. בתחום $x\le\frac12$ הפונקציה עולה, ולכן חד־חד־ערכית, והטווח $(-\infty,\frac54]$ ולא $\mathbb R$.`),
         st(r`מצמצמים את הטווח ל־$\{y\le\frac54\}$ ופותרים משוואה ריבועית ב־$x$: $x^2-x+(y-1)=0$.`),
         st(r`בוחרים את השורש עם $x\le\frac12$, כלומר המינוס.`, r`$\frac{1+\sqrt{\cdot}}2\ge\frac12$ לא בתחום.`)],
        [r`$$x^2-x+(y-1)=0\ \Rightarrow\ x=\frac{1\pm\sqrt{5-4y}}2$$`, r`$$x\le\tfrac12\ \Rightarrow\ f^{-1}(y)=\frac{1-\sqrt{5-4y}}2$$`],
        { x: [-4, 3], y: [-4, 3], curves: [{ f: x => (x > 0.5 ? NaN : -x * x + x + 1), label: r`f`, at: -1.5, side: 'below' }, { f: x => (x > 1.25 ? NaN : (1 - Math.sqrt(5 - 4 * x)) / 2), label: r`f^{-1}`, at: -2.75, side: 'above', tone: 'b' }, diag(2.5)], points: [{ x: 0.5, y: 1.25, label: r`\left(\tfrac12,\tfrac54\right)`, side: 'above' }, { x: 1.25, y: 0.5, label: r`\left(\tfrac54,\tfrac12\right)`, side: 'below', tone: 'b' }] })),
      ex('E5002', r`1.5`, INV + r`$$f(x)=|x^2-1|:\ (-\infty,-1]\to\mathbb R^+$$`, gen('E5002.g',
        r`הפיכה: $f^{-1}(y)=-\sqrt{1+y}$`,
        [st(r`ב־$x\le-1$ מתקיים $x^2-1\ge0$, ולכן $f(x)=x^2-1$, פונקציה יורדת ולכן חד־חד־ערכית. $x^2-1$ מקבלת את כל הערכים $[0,\infty)=\mathbb R^+$ (בקורס $\mathbb R^+$ כולל 0): על.`),
         st(r`מחלצים: $x^2=1+y$, ו־$x\le-1$ לכן $x=-\sqrt{1+y}$.`)],
        [r`$$f(x)=x^2-1,\quad x\le-1$$`, r`$$y=x^2-1\ \Rightarrow\ x=-\sqrt{1+y}$$`, r`$$f^{-1}:\mathbb R^+\to(-\infty,-1]$$`],
        { x: [-4, 6], y: [-4, 6], curves: [{ f: x => (x > -1 ? NaN : x * x - 1), label: r`f`, at: -2.2, side: 'below' }, { f: x => (x < 0 ? NaN : -Math.sqrt(1 + x)), label: r`f^{-1}`, at: 4, side: 'above', tone: 'b' }, diag()], points: [{ x: -1, y: 0, label: r`(-1,0)`, side: 'above' }, { x: 0, y: -1, label: r`(0,-1)`, side: 'right', tone: 'b' }] })),
    ],
  },
  {
    id: 'G501', lesson: 'L2', homework: 'L2', title: r`חישוב ערכים של פונקציות טריגונומטריות הפוכות`, pdf: BOOK_PDF, page: 78,
    ex: [
      ex('E5003', r`3.1`, r`<p>נתון ש־$\theta=\arcsin\left(-\frac{\sqrt3}2\right)$. חשבו את $\cos\theta$.</p>`, gen('E5003.g', r`$\frac12$`,
        [st(r`$\arcsin$ מחזירה זווית ב־$[-\frac\pi2,\frac\pi2]$ שהסינוס שלה $-\frac{\sqrt3}2$: $\theta=-\frac\pi3$.`), st(r`הקוסינוס זוגי: $\cos\left(-\frac\pi3\right)=\frac12$.`)],
        [r`$$\theta=-\tfrac\pi3,\qquad\cos\theta=\tfrac12$$`])),
      ex('E5004', r`3.2`, r`<p>נתון ש־$\theta=\arcsin\left(-\frac{\sqrt3}2\right)$. חשבו את $\tan\theta$.</p>`, gen('E5004.g', r`$-\sqrt3$`,
        [st(r`$\theta=-\frac\pi3$, ולכן $\tan\theta=\frac{\sin\theta}{\cos\theta}=\frac{-\sqrt3/2}{1/2}$.`)],
        [r`$$\tan\theta=\frac{-\sqrt3/2}{1/2}=-\sqrt3$$`])),
      ex('E5005', r`3.3`, r`<p>נתון ש־$\theta=\arcsin\left(-\frac{\sqrt3}2\right)$. חשבו את $\cot\theta$.</p>`, gen('E5005.g', r`$-\frac1{\sqrt3}=-\frac{\sqrt3}3$`,
        [st(r`$\cot\theta=\frac1{\tan\theta}$ ו־$\tan\theta=-\sqrt3$.`)],
        [r`$$\cot\theta=\frac1{-\sqrt3}=-\frac{\sqrt3}3$$`])),
      ex('E5006', r`4.2`, r`<p>נתון ש־$\theta=\arctan\left(-\sqrt3\right)$. חשבו את $\sin\theta$.</p>`, gen('E5006.g', r`$-\frac{\sqrt3}2$`,
        [st(r`$\arctan$ מחזירה זווית ב־$\left(-\frac\pi2,\frac\pi2\right)$ שהטנגנס שלה $-\sqrt3$: $\theta=-\frac\pi3$.`)],
        [r`$$\theta=-\tfrac\pi3,\qquad\sin\theta=-\tfrac{\sqrt3}2$$`])),
      ex('E5007', r`5.1`, r`<p>חשבו: $\arcsin(\sin\pi)$.</p>`, gen('E5007.g', r`$0$`,
        [st(r`$\sin\pi=0$, ו־$\arcsin0=0$. (לא $\pi$: $\pi$ מחוץ לטווח $[-\frac\pi2,\frac\pi2]$ של $\arcsin$.)`)],
        [r`$$\arcsin(\sin\pi)=\arcsin0=0$$`])),
      ex('E5008', r`6.1`, r`<p>חשבו ללא טבלאות וללא מחשבון: $\cos\left(\arcsin\left(-\frac1{\sqrt2}\right)\right)$.</p>`, gen('E5008.g', r`$\frac1{\sqrt2}$`,
        [st(r`$\arcsin\left(-\frac1{\sqrt2}\right)=-\frac\pi4$, ו־$\cos\left(-\frac\pi4\right)=\frac1{\sqrt2}$.`)],
        [r`$$\cos\left(-\tfrac\pi4\right)=\tfrac1{\sqrt2}$$`])),
    ],
  },
  {
    id: 'G502', lesson: 'L2', homework: 'L2', title: r`זהויות עם פונקציות טריגונומטריות הפוכות`, pdf: BOOK_PDF, page: 79,
    ex: [
      ex('E5009', r`8.1`, r`<p>עבור אילו ערכי $x$ מתקיים $\arccos(\cos x)=x$?</p>`, gen('E5009.g', r`$0\le x\le\pi$`,
        [st(r`$\arccos$ מחזירה ערך בטווח $[0,\pi]$, ולכן השוויון יכול להתקיים רק שם. ובתחום הזה $\arccos(\cos x)=x$ בדיוק.`)],
        [r`$$\arccos(\cos x)=x\iff0\le x\le\pi$$`])),
      ex('E5010', r`8.2`, r`<p>עבור אילו ערכי $x$ מתקיים $\cos(\arccos x)=x$?</p>`, gen('E5010.g', r`$-1\le x\le1$`,
        [st(r`$\arccos x$ מוגדרת רק ל־$-1\le x\le1$, ושם $\cos$ של הזווית שהקוסינוס שלה $x$ הוא $x$.`)],
        [r`$$\cos(\arccos x)=x\iff-1\le x\le1$$`])),
      ex('E5011', r`9.2`, r`<p>בטאו את $\tan(\arccos x)$ כפונקציה של $x$ ורשמו את תחום הקיום של הזהות.</p>`, gen('E5011.g', r`$\dfrac{\sqrt{1-x^2}}x$, ל־$-1\le x\le1$, $x\ne0$`,
        [st(r`נסמן $\theta=\arccos x\in[0,\pi]$, ולכן $\cos\theta=x$ ו־$\sin\theta=\sqrt{1-x^2}\ge0$.`, r`בטווח $[0,\pi]$ הסינוס אינו שלילי.`),
         st(r`$\tan\theta=\frac{\sin\theta}{\cos\theta}$, ודרוש $x\ne0$ (שם $\theta=\frac\pi2$ והטנגנס לא מוגדר).`)],
        [r`$$\theta=\arccos x,\ \cos\theta=x,\ \sin\theta=\sqrt{1-x^2}$$`, r`$$\tan(\arccos x)=\frac{\sqrt{1-x^2}}x$$`])),
      ex('E5012', r`10.1`, r`<p>הוכיחו: לכל $-1\le x\le1$ מתקיים $\arcsin(-x)=-\arcsin(x)$.</p>`, gen('E5012.g', r`הוכחה`,
        [st(r`נסמן $\theta=\arcsin x\in[-\frac\pi2,\frac\pi2]$, ולכן $\sin\theta=x$.`),
         st(r`$\sin(-\theta)=-x$ ו־$-\theta\in[-\frac\pi2,\frac\pi2]$, ולכן לפי ההגדרה $\arcsin(-x)=-\theta$.`)],
        [r`$$\sin(-\theta)=-\sin\theta=-x,\quad-\theta\in\left[-\tfrac\pi2,\tfrac\pi2\right]$$`, r`$$\Rightarrow\ \arcsin(-x)=-\theta=-\arcsin x$$`])),
      ex('E5013', r`10.3`, r`<p>הוכיחו: לכל $-1\le x\le1$ מתקיים $\arccos(-x)=\pi-\arccos(x)$.</p>`, gen('E5013.g', r`הוכחה`,
        [st(r`נסמן $\theta=\arccos x\in[0,\pi]$, ולכן $\cos\theta=x$.`),
         st(r`$\cos(\pi-\theta)=-\cos\theta=-x$ ו־$\pi-\theta\in[0,\pi]$, ולכן $\arccos(-x)=\pi-\theta$.`)],
        [r`$$\cos(\pi-\theta)=-\cos\theta=-x,\quad\pi-\theta\in[0,\pi]$$`, r`$$\Rightarrow\ \arccos(-x)=\pi-\arccos x$$`])),
      ex('E5014', r`11.1`, r`<p>מצאו את תחום ההגדרה של הזהות והוכיחו אותה: $\arccos\sqrt{1-x^2}=\arcsin x$.</p>`, gen('E5014.g',
        r`שני הצדדים מוגדרים ל־$-1\le x\le1$, אבל השוויון מתקיים רק ל־$0\le x\le1$`,
        [st(r`הביטוי $\sqrt{1-x^2}$ מוגדר ב־$-1\le x\le1$, ושם גם $\arcsin x$ מוגדרת.`),
         st(r`נסמן $\theta=\arcsin x$. ל־$x\ge0$ מתקיים $\theta\in[0,\frac\pi2]$ ולכן $\cos\theta=\sqrt{1-x^2}$, ומכיוון ש־$\theta\in[0,\pi]$, $\arccos\sqrt{1-x^2}=\theta$.`),
         st(r`ל־$x<0$ אגף שמאל אינו שלילי ואגף ימין שלילי, ולכן אין שוויון: $\arccos\sqrt{1-x^2}=-\arcsin x$.`, r`למשל $x=-\frac12$: $\frac\pi6\ne-\frac\pi6$.`)],
        [r`$$0\le x\le1:\ \cos(\arcsin x)=\sqrt{1-x^2},\ \arcsin x\in[0,\tfrac\pi2]$$`, r`$$\Rightarrow\ \arccos\sqrt{1-x^2}=\arcsin x$$`, r`$$-1\le x<0:\ \arccos\sqrt{1-x^2}=-\arcsin x$$`])),
      ex('E5015', r`11.3`, r`<p>מצאו את תחום ההגדרה של הזהות והוכיחו אותה (רמז: $\tan^2\frac\alpha2=\frac{1-\cos\alpha}{1+\cos\alpha}$):</p>$$\arccos\left(\frac{1-x^2}{1+x^2}\right)=2\arctan x$$`, gen('E5015.g',
        r`שני הצדדים מוגדרים לכל $x$, אבל השוויון מתקיים רק ל־$x\ge0$`,
        [st(r`$\frac{1-x^2}{1+x^2}\in(-1,1]$ לכל $x$, ולכן אגף שמאל מוגדר ב־$\mathbb R$.`),
         st(r`נסמן $\alpha=2\arctan x$, כלומר $\tan^2\frac\alpha2=x^2$. לפי הרמז $\cos\alpha=\frac{1-\tan^2(\alpha/2)}{1+\tan^2(\alpha/2)}=\frac{1-x^2}{1+x^2}$.`),
         st(r`ל־$x\ge0$ מתקיים $\alpha\in[0,\pi)\subset[0,\pi]$, ולכן $\arccos(\cos\alpha)=\alpha$.`),
         st(r`ל־$x<0$ מתקבל $\alpha<0$ ואגף שמאל אינו שלילי, ולכן אין שוויון: אגף שמאל הוא $-2\arctan x$.`, r`למשל $x=-1$: $\frac\pi2\ne-\frac\pi2$.`)],
        [r`$$\cos(2\arctan x)=\frac{1-x^2}{1+x^2}$$`, r`$$x\ge0:\ 2\arctan x\in[0,\pi]\ \Rightarrow\ \arccos\left(\tfrac{1-x^2}{1+x^2}\right)=2\arctan x$$`, r`$$x<0:\ \arccos\left(\tfrac{1-x^2}{1+x^2}\right)=-2\arctan x$$`])),
      ex('E5016', r`12.1`, r`<p>עבור $f(x)=\arcsin\left(x^2-1\right):A\to\mathbb R$: (א) קבעו את $A$, תחום ההגדרה המרבי. (ב) האם $f$ חח"ע ב־$A$? נמקו. (ג) האם $f$ על $\mathbb R$? (ד) מצאו תחום וטווח רחבים ביותר שבהם $f$ הפיכה, הוכיחו ש־$f$ הפיכה וחשבו את ההפוכה.</p>`, gen('E5016.g',
        r`(א) $-\sqrt2\le x\le\sqrt2$ (ב) לא (ג) לא (ד) $f:[0,\sqrt2]\to\left[-\frac\pi2,\frac\pi2\right]$, $f^{-1}(y)=\sqrt{1+\sin y}$`,
        [st(r`(א) $-1\le x^2-1\le1\iff0\le x^2\le2$.`),
         st(r`(ב) $f(-x)=f(x)$, למשל $f(1)=f(-1)$: לא חח"ע.`),
         st(r`(ג) $x^2-1$ מקבלת את $[-1,1]$, ולכן הטווח $\left[-\frac\pi2,\frac\pi2\right]\ne\mathbb R$: לא על.`),
         st(r`(ד) מצמצמים ל־$[0,\sqrt2]$ שבו $x^2-1$ עולה, והטווח הוא $\left[-\frac\pi2,\frac\pi2\right]$ כולו, ולכן $f$ הפיכה. מחלצים: $\sin y=x^2-1$, ו־$x\ge0$.`)],
        [r`$$y=\arcsin(x^2-1)\ \Rightarrow\ x^2=1+\sin y$$`, r`$$x\ge0\ \Rightarrow\ f^{-1}(y)=\sqrt{1+\sin y}$$`])),
      ex('E5017', r`12.2`, r`<p>עבור $f(x)=\arctan\left(\frac{x-1}x\right):A\to\mathbb R$: (א) קבעו את $A$. (ב) האם $f$ חח"ע ב־$A$? נמקו. (ג) האם $f$ על $\mathbb R$? (ד) מצאו תחום וטווח רחבים ביותר שבהם $f$ הפיכה, הוכיחו ש־$f$ הפיכה וחשבו את ההפוכה.</p>`, gen('E5017.g',
        r`(א) $x\ne0$ (ב) כן (ג) לא (ד) $f:\mathbb R\setminus\{0\}\to\left(-\frac\pi2,\frac\pi2\right)\setminus\left\{\frac\pi4\right\}$, $f^{-1}(y)=\frac1{1-\tan y}$`,
        [st(r`(א) $\frac{x-1}x$ דורש $x\ne0$, ו־$\arctan$ מוגדרת לכל ערך.`),
         st(r`(ב) $\frac{x-1}x=1-\frac1x$ חח"ע, ו־$\arctan$ חח"ע, ולכן $f$ חח"ע.`),
         st(r`(ג) הערכים של $\arctan$ בתוך $\left(-\frac\pi2,\frac\pi2\right)$: לא על $\mathbb R$.`),
         st(r`(ד) $1-\frac1x$ מקבלת כל ערך חוץ מ־$1$, ולכן הטווח הוא $\left(-\frac\pi2,\frac\pi2\right)$ בלי $\arctan1=\frac\pi4$. $f$ חח"ע ועל הטווח הזה, ולכן הפיכה.`),
         st(r`מחלצים: $\tan y=1-\frac1x\Rightarrow\frac1x=1-\tan y$.`)],
        [r`$$\tan y=1-\tfrac1x\ \Rightarrow\ x=\frac1{1-\tan y}$$`, r`$$f^{-1}(y)=\frac1{1-\tan y}$$`])),
    ],
  },
];

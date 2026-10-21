import type { Exercise } from '../../../types';
import { circleWith } from '../_circle';

const r = String.raw;

/**
 * General booklet, page 113, the five equations printed at the bottom under "פתור את המשוואות הבאות", each with its
 * answer printed beside it (radians, n ∈ ℤ). Ids E7050–E7054; `num` is the printed number 1–5.
 * The printed answers were checked numerically: #1, #3, #4, #5 agree with the families here (in a compact form);
 * #2 is over-inclusive, it keeps the points sin x = 0 that the multiplication by sin x brings in (see E7051).
 */
export const eqPage113: Exercise[] = [
  {
    id: 'E7050', num: r`1`, prob: r`$\sin\left(\dfrac\pi6-2x\right)=\dfrac{\sqrt3}2$`,
    sols: [{ id: 'E7050.a', kind: 'L5', label: r`"הזווית" היא $\tfrac\pi6-2x$`,
      answer: r`$x=-\tfrac\pi{12}+\pi k$ או $x=-\tfrac\pi4+\pi k$ (בחוברת: $x=(-1)^{n+1}\tfrac\pi6+\tfrac\pi{12}(6n+1)$, אותה קבוצה)`,
      steps: [
        { t: r`הזווית מהטבלה: $\sin\tfrac\pi3=\tfrac{\sqrt3}2$. מתייחסים ל־$\tfrac\pi6-2x$ כאל "הזווית" וכותבים לה את שתי המשפחות של סינוס שווה סינוס.`, refs: ['L4.table', 'L4.lineq', 'L4.sineq', 'L5.markcircle'] },
        { t: r`<b>משפחה ראשונה:</b> $\tfrac\pi6-2x=\tfrac\pi3+2\pi n\Rightarrow-2x=\tfrac\pi6+2\pi n\Rightarrow x=-\tfrac\pi{12}-\pi n$. הסימן של $n$ לא משנה: $x=-\tfrac\pi{12}+\pi n$.`, refs: ['L4.lineq', 'L4.ksign'] },
        { t: r`<b>משפחה שנייה:</b> $\tfrac\pi6-2x=\pi-\tfrac\pi3+2\pi n=\tfrac{2\pi}3+2\pi n\Rightarrow-2x=\tfrac\pi2+2\pi n\Rightarrow x=-\tfrac\pi4+\pi n$.`, refs: ['L4.supp', 'L4.lineq', 'L4.ksign'] },
        { t: r`התשובה בחוברת, $x=(-1)^{n+1}\tfrac\pi6+\tfrac\pi{12}(6n+1)=(-1)^{n+1}\tfrac\pi6+\tfrac\pi{12}+\tfrac\pi2n$, היא אותה קבוצה: $n$ זוגי ($n=2m$) נותן $-\tfrac\pi6+\tfrac\pi{12}+\pi m=-\tfrac\pi{12}+\pi m$, ו־$n$ אי־זוגי ($n=2m+1$) נותן $\tfrac\pi6+\tfrac\pi{12}+\tfrac\pi2+\pi m=\tfrac{3\pi}4+\pi m=-\tfrac\pi4+\pi(m+1)$.`, refs: ['L5.sameset', 'L5.represent'], why: r`הכתיב $(-1)^n\alpha+\pi n$ מאחד את שתי המשפחות של הסינוס לנוסחה אחת; בודקים בהצבת $n=0,1,2,3$ ורואים את אותן ארבע נקודות בסיבוב: $-\tfrac\pi{12},\ \tfrac{3\pi}4,\ \tfrac{11\pi}{12},\ \tfrac{7\pi}4$.` },
      ],
      math: [r`$$\frac\pi6-2x=\frac\pi3+2\pi n\;\Rightarrow\;x=-\frac\pi{12}+\pi n$$`, r`$$\frac\pi6-2x=\frac{2\pi}3+2\pi n\;\Rightarrow\;x=-\frac\pi4+\pi n$$`, r`$$x=-\frac\pi{12}+\pi k\ \text{או}\ x=-\frac\pi4+\pi k\qquad\left(=(-1)^{n+1}\frac\pi6+\frac\pi{12}(6n+1)\right)$$`],
      graph: circleWith([{ deg: 60, label: r`\tfrac\pi6-2x=\tfrac\pi3` }, { deg: 120, label: r`\tfrac{2\pi}3` }], { lines: [{ y: Math.sqrt(3) / 2, label: r`y=\tfrac{\sqrt3}2` }] }),
    }],
  },
  {
    id: 'E7051', num: r`2`, prob: r`$\cos x\cos2x\cos4x=\dfrac18$`,
    sols: [{ id: 'E7051.a', kind: 'L5', label: r`כופלים ב־$8\sin x$, זווית כפולה שלוש פעמים`,
      answer: r`$x=\tfrac{2\pi n}7$ או $x=\tfrac{(2n+1)\pi}9$, פרט ל־$x=\pi k$ (כלומר $n\ne7j$ במשפחה הראשונה, $2n+1\ne9j$ בשנייה)`,
      steps: [
        { t: r`רוצים לכפול ב־$\sin x$, ואסור לכפול במשהו שעלול להיות אפס בלי לבדוק: אם $\sin x=0$ ($x=\pi k$) אז $\cos x=\pm1$ ו־$\cos2x=\cos4x=1$, והמכפלה $\pm1\ne\tfrac18$. לכן בפתרונות $\sin x\ne0$, ומותר לכפול.`, refs: ['L5.divcos', 'L5.special'], why: r`אותו עיקרון כמו בחלוקה ב־$\cos x$ בשיעור: מטפלים קודם במקרה שבו הגורם מתאפס.` },
        { t: r`כופלים ב־$8\sin x$: $8\sin x\cos x\cos2x\cos4x=\sin x$. זווית כפולה: $2\sin x\cos x=\sin2x$, ולכן $4\sin2x\cos2x\cos4x=\sin x$; שוב $2\sin2x\cos2x=\sin4x$: $2\sin4x\cos4x=\sin x$; ושוב: $\sin8x=\sin x$.`, refs: ['L4.double', 'H.double'] },
        { t: r`סינוס שווה סינוס: $8x=x+2\pi n\Rightarrow7x=2\pi n\Rightarrow x=\tfrac{2\pi n}7$, או $8x=\pi-x+2\pi n\Rightarrow9x=\pi+2\pi n\Rightarrow x=\tfrac{(2n+1)\pi}9$.`, refs: ['L4.sineq', 'L4.lineq'] },
        { t: r`פוסלים את הנקודות שבהן $\sin x=0$, שנכנסו בכפל: במשפחה הראשונה $n=7j$ נותן $x=2\pi j$ (שם המכפלה $1$), ובשנייה $2n+1=9j$ (למשל $n=4$) נותן $x=\pi j$ עם $j$ אי־זוגי (שם המכפלה $-1$). התשובה בחוברת משמיטה את הפסילה הזאת.`, refs: ['L5.tandomain', 'L5.special'], why: r`כמו בתחום של טנגנס: כפל ב־$\sin x$ מוסיף את הפתרונות של $\sin x=0$ למשוואה החדשה, ולכן בודקים אותם במקורית ופוסלים.` },
      ],
      math: [r`$$\sin x=0\;\Rightarrow\;\cos x\cos2x\cos4x=\pm1\ne\frac18$$`, r`$$8\sin x\cos x\cos2x\cos4x=\sin x\;\Rightarrow\;4\sin2x\cos2x\cos4x=\sin x\;\Rightarrow\;2\sin4x\cos4x=\sin x\;\Rightarrow\;\sin8x=\sin x$$`, r`$$8x=x+2\pi n\;\Rightarrow\;x=\frac{2\pi n}7,\qquad8x=\pi-x+2\pi n\;\Rightarrow\;x=\frac{(2n+1)\pi}9$$`, r`$$x=\frac{2\pi n}7\ \text{או}\ x=\frac{(2n+1)\pi}9,\qquad x\ne\pi k$$`],
      graph: circleWith(
        [
          { deg: 360 / 7, label: r`\tfrac{2\pi}7` }, { deg: 720 / 7, label: r`\tfrac{4\pi}7` }, { deg: 1080 / 7, label: r`\tfrac{6\pi}7` },
          { deg: 1440 / 7, label: r`\tfrac{8\pi}7` }, { deg: 1800 / 7, label: r`\tfrac{10\pi}7` }, { deg: 2160 / 7, label: r`\tfrac{12\pi}7` },
          { deg: 20, label: r`\tfrac\pi9`, tone: 'b' }, { deg: 60, label: r`\tfrac{3\pi}9`, tone: 'b' }, { deg: 100, label: r`\tfrac{5\pi}9`, tone: 'b' }, { deg: 140, label: r`\tfrac{7\pi}9`, tone: 'b' },
          { deg: 220, label: r`\tfrac{11\pi}9`, tone: 'b' }, { deg: 260, label: r`\tfrac{13\pi}9`, tone: 'b' }, { deg: 300, label: r`\tfrac{15\pi}9`, tone: 'b' }, { deg: 340, label: r`\tfrac{17\pi}9`, tone: 'b' },
        ],
        { points: [{ x: 1, y: 0, label: r`x\ne0`, side: 'right' }, { x: -1, y: 0, label: r`x\ne\pi`, side: 'left' }] },
      ),
    }],
  },
  {
    id: 'E7052', num: r`3`, prob: r`$3\sin^2x\cos\left(\dfrac{3\pi}2+x\right)+3\sin^2x\cos x-\sin x\cos^2x-\sin^2\left(x-\dfrac\pi2\right)\cos x=0$`,
    sols: [{ id: 'E7052.a', kind: 'L5', label: r`נוסחאות הרדוקציה, ואז פירוק לגורמים`,
      answer: r`$x=\tfrac\pi6+\pi k$ או $x=-\tfrac\pi6+\pi k$ או $x=-\tfrac\pi4+\pi k$ (בחוברת: $x_1=\tfrac\pi6(6n\pm1)$, $x_2=\tfrac\pi4(4k-1)$)`,
      steps: [
        { t: r`מורידים סיבוב שלם: $\cos\left(\tfrac{3\pi}2+x\right)=\cos\left(x-\tfrac\pi2\right)$, הקוסינוס זוגי: $=\cos\left(\tfrac\pi2-x\right)$, וזווית משלימה: $=\sin x$.`, refs: ['H.period', 'L4.negangle', 'L4.cofunction'], why: r`$\tfrac{3\pi}2+x-2\pi=x-\tfrac\pi2$.` },
        { t: r`$\sin\left(x-\tfrac\pi2\right)=-\sin\left(\tfrac\pi2-x\right)=-\cos x$, ובריבוע $\sin^2\left(x-\tfrac\pi2\right)=\cos^2x$.`, refs: ['L4.negangle', 'L4.cofunction'] },
        { t: r`המשוואה: $3\sin^3x+3\sin^2x\cos x-\sin x\cos^2x-\cos^3x=0$. מקבצים זוגות: $3\sin^2x(\sin x+\cos x)-\cos^2x(\sin x+\cos x)=0$, ולכן $(\sin x+\cos x)(3\sin^2x-\cos^2x)=0$.`, refs: ['L5.factor'] },
        { t: r`<b>הגורם הראשון:</b> $\sin x=-\cos x$. אם $\cos x=0$ אז גם $\sin x=0$, בלתי אפשרי; מחלקים: $\tan x=-1=\tan\left(-\tfrac\pi4\right)$, $x=-\tfrac\pi4+\pi k$.`, refs: ['L5.divcos', 'L4.table', 'L4.negangle', 'L4.taneq'] },
        { t: r`<b>הגורם השני:</b> $3\sin^2x=\cos^2x$. $\cos x=0$ ייתן $3=0$, לא; מחלקים ב־$\cos^2x$: $\tan^2x=\tfrac13$, $\tan x=\pm\tfrac1{\sqrt3}$, $x=\pm\tfrac\pi6+\pi k$.`, refs: ['L5.divcos', 'L5.sqeq', 'L4.table', 'L4.taneq'] },
        { t: r`בחוברת: $\tfrac\pi6(6n\pm1)=\pi n\pm\tfrac\pi6$ ו־$\tfrac\pi4(4k-1)=\pi k-\tfrac\pi4$, בדיוק המשפחות שקיבלנו.`, refs: ['L5.sameset'] },
      ],
      math: [r`$$\cos\left(\frac{3\pi}2+x\right)=\cos\left(\frac\pi2-x\right)=\sin x,\qquad\sin^2\left(x-\frac\pi2\right)=\cos^2x$$`, r`$$3\sin^3x+3\sin^2x\cos x-\sin x\cos^2x-\cos^3x=0\;\Rightarrow\;(\sin x+\cos x)(3\sin^2x-\cos^2x)=0$$`, r`$$\tan x=-1\;\Rightarrow\;x=-\frac\pi4+\pi k$$`, r`$$\tan^2x=\frac13\;\Rightarrow\;\tan x=\pm\frac1{\sqrt3}\;\Rightarrow\;x=\pm\frac\pi6+\pi k$$`],
      graph: circleWith([
        { deg: 30, label: r`\tfrac\pi6`, side: 'right' }, { deg: 210, label: r`\tfrac{7\pi}6` }, { deg: -30, label: r`-\tfrac\pi6`, side: 'right' }, { deg: 150, label: r`\tfrac{5\pi}6` },
        { deg: -45, label: r`-\tfrac\pi4`, side: 'below', tone: 'b' }, { deg: 135, label: r`\tfrac{3\pi}4`, side: 'above', tone: 'b' },
      ]),
    }],
  },
  {
    id: 'E7053', num: r`4`, prob: r`$\sin(\pi\cos2x)=1$`,
    sols: [{ id: 'E7053.a', kind: 'L5', label: r`פתרון מיוחד מבחוץ, תחום הערכים מבפנים`,
      answer: r`$x=\tfrac\pi6+\pi k$ או $x=-\tfrac\pi6+\pi k$ (בחוברת: $x=\tfrac\pi6(6n\pm1)$)`,
      steps: [
        { t: r`"הזווית" היא $\pi\cos2x$. $\sin\theta=1$ רק בנקודה $(0,1)$: $\pi\cos2x=\tfrac\pi2+2\pi n$.`, refs: ['L5.special', 'L4.lineq'] },
        { t: r`מחלקים ב־$\pi$: $\cos2x=\tfrac12+2n$. אבל $-1\le\cos2x\le1$, ורק $n=0$ נותן ערך בקטע ($n=1$: $2.5$, $n=-1$: $-1.5$, נפסלים). נשאר $\cos2x=\tfrac12$.`, refs: ['L5.range'], why: r`$\pi\cos2x$ נע רק בין $-\pi$ ל־$\pi$, ובקטע הזה הסינוס שווה 1 רק ב־$\tfrac\pi2$.` },
        { t: r`הזווית מהטבלה $\tfrac\pi3$, פלוס־מינוס: $2x=\pm\tfrac\pi3+2\pi k$, ומחלקים ב־2: $x=\pm\tfrac\pi6+\pi k$.`, refs: ['L4.table', 'L4.coseq', 'L4.lineq', 'L5.markcircle'] },
        { t: r`בחוברת $\tfrac\pi6(6n\pm1)=\pi n\pm\tfrac\pi6$, אותו דבר.`, refs: ['L5.sameset'] },
      ],
      math: [r`$$\pi\cos2x=\frac\pi2+2\pi n\;\Rightarrow\;\cos2x=\frac12+2n\;\Rightarrow\;n=0,\ \cos2x=\frac12$$`, r`$$2x=\pm\frac\pi3+2\pi k\;\Rightarrow\;x=\pm\frac\pi6+\pi k$$`],
      graph: circleWith([{ deg: 60, label: r`2x=\tfrac\pi3` }, { deg: -60, label: r`2x=-\tfrac\pi3` }], { points: [{ x: 0.5, y: 0, label: r`\tfrac12`, side: 'below' }] }),
    }],
  },
  {
    id: 'E7054', num: r`5`, prob: r`$\cos3x-\sin x=\sqrt3(\cos x-\sin3x)$`,
    sols: [{ id: 'E7054.a', kind: 'L5', label: r`מקבצים לפי הזווית, ונוסחת ההפרש של קוסינוס לאחור`,
      answer: r`$x=\tfrac\pi{12}+\pi k$ או $x=\tfrac\pi8+\tfrac\pi2k$ (בחוברת: $x_1=\tfrac\pi8(4n+1)$, $x_2=\tfrac\pi{12}(12n+1)$)`,
      steps: [
        { t: r`פותחים סוגריים ומקבצים: כל מה שעם $3x$ באגף שמאל, כל מה שעם $x$ באגף ימין: $\cos3x+\sqrt3\sin3x=\sqrt3\cos x+\sin x$.`, refs: [] },
        { t: r`מחלקים ב־2: $\tfrac12\cos3x+\tfrac{\sqrt3}2\sin3x=\tfrac{\sqrt3}2\cos x+\tfrac12\sin x$. מהטבלה $\tfrac12=\cos\tfrac\pi3$, $\tfrac{\sqrt3}2=\sin\tfrac\pi3$, וגם $\tfrac{\sqrt3}2=\cos\tfrac\pi6$, $\tfrac12=\sin\tfrac\pi6$.`, refs: ['L4.table'], why: r`המקדמים $1$ ו־$\sqrt3$ מרמזים על $\tfrac\pi3$ ו־$\tfrac\pi6$: אחרי חלוקה ב־2 הם בדיוק הסינוס והקוסינוס שלהן.` },
        { t: r`נוסחת ההפרש של קוסינוס, לאחור: $\cos3x\cos\tfrac\pi3+\sin3x\sin\tfrac\pi3=\cos\left(3x-\tfrac\pi3\right)$ ו־$\cos x\cos\tfrac\pi6+\sin x\sin\tfrac\pi6=\cos\left(x-\tfrac\pi6\right)$. קיבלנו קוסינוס שווה קוסינוס: $\cos\left(3x-\tfrac\pi3\right)=\cos\left(x-\tfrac\pi6\right)$.`, refs: ['H.cosaddsub'] },
        { t: r`<b>פלוס:</b> $3x-\tfrac\pi3=x-\tfrac\pi6+2\pi n\Rightarrow2x=\tfrac\pi6+2\pi n\Rightarrow x=\tfrac\pi{12}+\pi n$.`, refs: ['L4.coseq', 'L4.lineq'] },
        { t: r`<b>מינוס:</b> $3x-\tfrac\pi3=-\left(x-\tfrac\pi6\right)+2\pi n\Rightarrow4x=\tfrac\pi3+\tfrac\pi6+2\pi n=\tfrac\pi2+2\pi n\Rightarrow x=\tfrac\pi8+\tfrac\pi2n$.`, refs: ['L4.coseq', 'L4.lineq'] },
        { t: r`בחוברת: $\tfrac\pi8(4n+1)=\tfrac\pi2n+\tfrac\pi8$ ו־$\tfrac\pi{12}(12n+1)=\pi n+\tfrac\pi{12}$, אותן משפחות.`, refs: ['L5.sameset'] },
      ],
      math: [r`$$\cos3x+\sqrt3\sin3x=\sqrt3\cos x+\sin x\;\Rightarrow\;\frac12\cos3x+\frac{\sqrt3}2\sin3x=\frac{\sqrt3}2\cos x+\frac12\sin x$$`, r`$$\cos\left(3x-\frac\pi3\right)=\cos\left(x-\frac\pi6\right)$$`, r`$$3x-\frac\pi3=x-\frac\pi6+2\pi n\;\Rightarrow\;x=\frac\pi{12}+\pi n$$`, r`$$3x-\frac\pi3=-x+\frac\pi6+2\pi n\;\Rightarrow\;x=\frac\pi8+\frac\pi2n$$`],
      graph: circleWith([
        { deg: 15, label: r`\tfrac\pi{12}`, side: 'right' }, { deg: 195, label: r`\tfrac{13\pi}{12}`, side: 'left' },
        { deg: 22.5, label: r`\tfrac\pi8`, side: 'above', tone: 'b' }, { deg: 112.5, label: r`\tfrac{5\pi}8`, tone: 'b' }, { deg: 202.5, label: r`\tfrac{9\pi}8`, side: 'below', tone: 'b' }, { deg: 292.5, label: r`\tfrac{13\pi}8`, tone: 'b' },
      ]),
    }],
  },
];

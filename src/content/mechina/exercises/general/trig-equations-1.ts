import type { Exercise, Graph, Step } from '../../../types';
import { circleWith, D, pt, type CirclePoint } from '../_circle';

const r = String.raw;

/**
 * General booklet page 112, exercises 1–25 ("פתור את המשוואות הבאות (פיתרון כללי)"), assigned at lesson 5.
 * Ids E7000–E7024 (E7000 = exercise 1). Answers in degrees, $k\in\mathbb Z$, as the booklet prints them (page 113).
 * Every answer was checked numerically; where the booklet's printed answer is wrong the solution says so:
 * #21 (the printed $180^\circ k$ is not a solution) and #25 (printed $45^\circ+90^\circ k$, correct $45^\circ+180^\circ k$).
 */

/** One exercise with one lesson-5 solution. */
const ex = (n: number, prob: string, label: string, answer: string, steps: Step[], math: string[], graph: Graph): Exercise => {
  const id = 'E' + (6999 + n);
  return { id, num: String(n), prob, sols: [{ id: id + '.a', kind: 'L5', label, answer, steps, math, graph }] };
};

/** `circleWith`, but a point on the y axis (90°, 270°) is marked without a ray: a vertical ray cannot be drawn as a curve. */
const circ = (pts: CirclePoint[], extra: Partial<Graph> = {}): Graph => {
  const vertical = pts.filter(p => Math.abs(Math.cos(p.deg * D)) < 1e-9);
  const rest = pts.filter(p => !vertical.includes(p));
  return circleWith(rest, { ...extra, points: [...vertical.map(p => pt(p.deg, p.label, p.side, p.tone)), ...(extra.points ?? [])] });
};

const half = { lines: [{ y: 0.5, label: r`y=\tfrac12` }] };
const ATAN3 = Math.atan(3) / D; // 71.565…°

export const eq1to25: Exercise[] = [
  ex(1, r`$\sin2x=\dfrac12$`, r`"הזווית" היא $2x$: שתי משפחות של סינוס`,
    r`$x=15^\circ+180^\circ k$ או $x=75^\circ+180^\circ k$`,
    [
      { t: r`מתייחסים ל־$2x$ כאל "הזווית". הזווית מהטבלה: $\sin30^\circ=\tfrac12$, והנקודה השנייה על המעגל עם $y=\tfrac12$ היא $180^\circ-30^\circ=150^\circ$.`, refs: ['L4.lineq', 'L4.table', 'L4.supp', 'L5.markcircle'] },
      { t: r`שתי המשפחות עבור הזווית $2x$: $2x=30^\circ+360^\circ k$ או $2x=150^\circ+360^\circ k$.`, refs: ['L4.sineq'] },
      { t: r`מחלקים ב־2, גם את המחזור: $x=15^\circ+180^\circ k$ או $x=75^\circ+180^\circ k$.`, refs: ['L4.lineq'], why: r`כשמחלקים את הזווית ב־2 מחלקים גם את $360^\circ k$: המחזור של $\sin2x$ הוא $180^\circ$, חצי מהמחזור של הסינוס.` },
    ],
    [r`$$\sin2x=\frac12\;\Rightarrow\;2x=30^\circ+360^\circ k\ \text{או}\ 2x=150^\circ+360^\circ k$$`, r`<p class="eq">$x=15^\circ+180^\circ k$ או $x=75^\circ+180^\circ k$</p>`],
    circ([{ deg: 30, label: r`2x=30^\circ` }, { deg: 150, label: r`2x=150^\circ` }], half)),

  ex(2, r`$\cos4x=-\dfrac{\sqrt3}2$`, r`"הזווית" היא $4x$: פלוס־מינוס של קוסינוס`,
    r`$x=\pm37.5^\circ+90^\circ k$`,
    [
      { t: r`"הזווית" היא $4x$. מהטבלה $\cos30^\circ=\tfrac{\sqrt3}2$; הערך שלילי, והקוסינוס שלילי ברבע השני: $\cos(180^\circ-30^\circ)=-\cos30^\circ$, ולכן $\alpha=150^\circ$.`, refs: ['L4.lineq', 'L4.table', 'L4.supp', 'L4.quadsign'] },
      { t: r`לקוסינוס שתי הנקודות עם אותו שיעור $x$ הן $\pm\alpha$: $4x=\pm150^\circ+360^\circ k$.`, refs: ['L4.coseq', 'L5.markcircle'] },
      { t: r`מחלקים ב־4: $x=\pm37.5^\circ+90^\circ k$.`, refs: ['L4.lineq'] },
    ],
    [r`$$\cos4x=-\frac{\sqrt3}2=\cos150^\circ\;\Rightarrow\;4x=\pm150^\circ+360^\circ k$$`, r`<p class="eq">$x=\pm37.5^\circ+90^\circ k$</p>`],
    circ([{ deg: 150, label: r`4x=150^\circ` }, { deg: 210, label: r`4x=-150^\circ` }], { points: [{ x: -Math.sqrt(3) / 2, y: 0, label: r`-\tfrac{\sqrt3}2`, side: 'below' }] })),

  ex(3, r`$\tan6x=1$`, r`"הזווית" היא $6x$: משפחה אחת של טנגנס`,
    r`$x=7.5^\circ+30^\circ k$`,
    [
      { t: r`תחום ההגדרה: $\cos6x\ne0$, כלומר $6x\ne90^\circ+180^\circ k$.`, refs: ['L5.tandomain'] },
      { t: r`"הזווית" היא $6x$. מהטבלה $\tan45^\circ=1$, ולטנגנס משפחה אחת עם מחזור $180^\circ$: $6x=45^\circ+180^\circ k$.`, refs: ['L4.lineq', 'L4.table', 'L4.taneq'] },
      { t: r`מחלקים ב־6: $x=7.5^\circ+30^\circ k$. הפתרון בתחום: $6x=45^\circ+180^\circ k$ אינו מהצורה $90^\circ+180^\circ k$.`, refs: ['L4.lineq', 'L5.tandomain'] },
    ],
    [r`$$\cos6x\ne0$$`, r`$$\tan6x=1\;\Rightarrow\;6x=45^\circ+180^\circ k$$`, r`<p class="eq">$x=7.5^\circ+30^\circ k$</p>`],
    circ([{ deg: 45, label: r`6x=45^\circ` }, { deg: 225, label: r`6x=225^\circ` }])),

  ex(4, r`$\sin5x=\dfrac{\sqrt3}2$`, r`"הזווית" היא $5x$: שתי משפחות של סינוס`,
    r`$x=12^\circ+72^\circ k$ או $x=24^\circ+72^\circ k$`,
    [
      { t: r`"הזווית" היא $5x$. מהטבלה $\sin60^\circ=\tfrac{\sqrt3}2$, והנקודה השנייה עם $y=\tfrac{\sqrt3}2$ היא $180^\circ-60^\circ=120^\circ$.`, refs: ['L4.lineq', 'L4.table', 'L4.supp', 'L5.markcircle'] },
      { t: r`$5x=60^\circ+360^\circ k$ או $5x=120^\circ+360^\circ k$, ומחלקים ב־5: $x=12^\circ+72^\circ k$ או $x=24^\circ+72^\circ k$.`, refs: ['L4.sineq', 'L4.lineq'], why: r`בחוברת מודפס "$12.24^\circ+72^\circ k$": טעות דפוס לשתי המשפחות $12^\circ+72^\circ k$ ו־$24^\circ+72^\circ k$.` },
    ],
    [r`$$\sin5x=\frac{\sqrt3}2\;\Rightarrow\;5x=60^\circ+360^\circ k\ \text{או}\ 5x=120^\circ+360^\circ k$$`, r`<p class="eq">$x=12^\circ+72^\circ k$ או $x=24^\circ+72^\circ k$</p>`],
    circ([{ deg: 60, label: r`5x=60^\circ` }, { deg: 120, label: r`5x=120^\circ` }], { lines: [{ y: Math.sqrt(3) / 2, label: r`y=\tfrac{\sqrt3}2` }] })),

  ex(5, r`$\cos3x=0$`, r`פתרון מיוחד: $\cos3x=0$`,
    r`$x=30^\circ+60^\circ k$`,
    [
      { t: r`"הזווית" היא $3x$, ו־$\cos3x=0$ הוא פתרון מיוחד: הנקודות על המעגל עם שיעור $x=0$ הן $(0,1)$ ו־$(0,-1)$, בזוויות $90^\circ$ ו־$270^\circ$.`, refs: ['L4.lineq', 'L5.special', 'L5.markcircle'] },
      { t: r`שתי נקודות נגדיות, ולכן משפחה אחת עם מחזור $180^\circ$: $3x=90^\circ+180^\circ k$. מחלקים ב־3: $x=30^\circ+60^\circ k$.`, refs: ['L5.merge', 'L4.lineq'] },
    ],
    [r`$$\cos3x=0\;\Rightarrow\;3x=90^\circ+180^\circ k$$`, r`<p class="eq">$x=30^\circ+60^\circ k$</p>`],
    circ([{ deg: 90, label: r`3x=90^\circ` }, { deg: 270, label: r`3x=270^\circ` }])),

  ex(6, r`$\sin8x=0$`, r`פתרון מיוחד: $\sin8x=0$`,
    r`$x=22.5^\circ k$`,
    [
      { t: r`"הזווית" היא $8x$, ו־$\sin8x=0$ הוא פתרון מיוחד: הנקודות $(1,0)$ ו־$(-1,0)$, בזוויות $0^\circ$ ו־$180^\circ$. הן נגדיות, ולכן משפחה אחת: $8x=180^\circ k$.`, refs: ['L4.lineq', 'L5.special', 'L5.merge'] },
      { t: r`מחלקים ב־8: $x=22.5^\circ k$ (ברדיאנים $x=\tfrac{\pi k}8$).`, refs: ['L4.lineq'] },
    ],
    [r`$$\sin8x=0\;\Rightarrow\;8x=180^\circ k$$`, r`<p class="eq">$x=22.5^\circ k$</p>`],
    circ([{ deg: 0, label: r`8x=0^\circ` }, { deg: 180, label: r`8x=180^\circ` }])),

  ex(7, r`$\sin(3x-60^\circ)=0$`, r`"הזווית" היא $3x-60^\circ$: פתרון מיוחד`,
    r`$x=20^\circ+60^\circ k$`,
    [
      { t: r`"הזווית" היא $3x-60^\circ$, ו־$\sin(\ldots)=0$ הוא פתרון מיוחד, הנקודות $(\pm1,0)$: $3x-60^\circ=180^\circ k$.`, refs: ['L4.lineq', 'L5.special', 'L5.merge'] },
      { t: r`מעבירים אגף ומחלקים ב־3: $3x=60^\circ+180^\circ k\Rightarrow x=20^\circ+60^\circ k$.`, refs: ['L4.lineq'] },
    ],
    [r`$$3x-60^\circ=180^\circ k\;\Rightarrow\;3x=60^\circ+180^\circ k$$`, r`<p class="eq">$x=20^\circ+60^\circ k$</p>`],
    circ([{ deg: 0, label: r`3x-60^\circ=0^\circ` }, { deg: 180, label: r`3x-60^\circ=180^\circ` }])),

  ex(8, r`$\sin^2x=\dfrac12$`, r`ריבוע שווה מספר: שורש עם $\pm$, ארבע נקודות`,
    r`$x=45^\circ+90^\circ k$`,
    [
      { t: r`מציבים $t=\sin x$: $t^2=\tfrac12$, ולכן $t=\pm\tfrac1{\sqrt2}=\pm\tfrac{\sqrt2}2$.`, refs: ['L5.subst', 'L5.sqeq'] },
      { t: r`$\sin x=\tfrac{\sqrt2}2$: הזווית מהטבלה $45^\circ$, ולכן $x=45^\circ+360^\circ k$ או $x=135^\circ+360^\circ k$.`, refs: ['L4.table', 'L4.sineq', 'L4.supp'] },
      { t: r`$\sin x=-\tfrac{\sqrt2}2$: $\sin(-45^\circ)=-\sin45^\circ$, ולכן $x=-45^\circ+360^\circ k$ ($=315^\circ+360^\circ k$) או $x=225^\circ+360^\circ k$.`, refs: ['L4.sineq', 'L4.negangle', 'L4.halfturn'] },
      { t: r`ארבע נקודות על המעגל, אחת בכל רבע, במרחק $90^\circ$ זו מזו: מאחדים למשפחה אחת $x=45^\circ+90^\circ k$.`, refs: ['L5.sameset', 'L5.represent', 'L5.cos2forms'], why: r`דרך שנייה שנותנת את המשפחה המאוחדת ישירות: $\sin^2x=\dfrac{1-\cos2x}2=\dfrac12\Rightarrow\cos2x=0\Rightarrow2x=90^\circ+180^\circ k\Rightarrow x=45^\circ+90^\circ k$.` },
    ],
    [r`$$t=\sin x:\quad t^2=\frac12\;\Rightarrow\;\sin x=\frac{\sqrt2}2\ \text{או}\ \sin x=-\frac{\sqrt2}2$$`, r`$$x=45^\circ,\ 135^\circ,\ 225^\circ,\ 315^\circ\ (+360^\circ k)$$`, r`<p class="eq">$x=45^\circ+90^\circ k$</p>`],
    circ([{ deg: 45, label: r`45^\circ` }, { deg: 135, label: r`135^\circ` }, { deg: 225, label: r`225^\circ` }, { deg: 315, label: r`315^\circ` }])),

  ex(9, r`$\cot4x=-\dfrac{\sqrt3}3$`, r`"הזווית" היא $4x$: משפחה אחת של קוטנגנס, ותחום`,
    r`$x=-15^\circ+45^\circ k$ (או $x=30^\circ+45^\circ k$, אותה קבוצה)`,
    [
      { t: r`תחום ההגדרה: $\sin4x\ne0$, כלומר $4x\ne180^\circ k$.`, refs: ['L5.tandomain'] },
      { t: r`$-\tfrac{\sqrt3}3=-\tfrac1{\sqrt3}$. מהטבלה $\cot60^\circ=\tfrac1{\sqrt3}$, והקוטנגנס שלילי ברבע הרביעי: $\cot(-60^\circ)=-\cot60^\circ$, ולכן $\alpha=-60^\circ$.`, refs: ['L4.table', 'L4.negangle', 'L4.quadsign'] },
      { t: r`"הזווית" היא $4x$, ולקוטנגנס משפחה אחת עם מחזור $180^\circ$: $4x=-60^\circ+180^\circ k$. מחלקים ב־4: $x=-15^\circ+45^\circ k$.`, refs: ['L4.lineq', 'L4.taneq', 'L4.tanperiod'] },
      { t: r`בדיקת התחום: $4x=-60^\circ+180^\circ k$ אינו כפולה של $180^\circ$, והפתרון תקין. עם הנציג החיובי $120^\circ$ ($k=1$) כותבים $x=30^\circ+45^\circ k$, אותה קבוצה.`, refs: ['L5.tandomain', 'L5.represent'] },
    ],
    [r`$$\sin4x\ne0$$`, r`$$\cot4x=-\frac1{\sqrt3}=\cot(-60^\circ)\;\Rightarrow\;4x=-60^\circ+180^\circ k$$`, r`<p class="eq">$x=-15^\circ+45^\circ k$</p>`],
    circ([{ deg: -60, label: r`4x=-60^\circ` }, { deg: 120, label: r`4x=120^\circ` }])),

  ex(10, r`$\sin^22x=1$`, r`$\sin2x=\pm1$: שתי הנקודות שעל ציר $y$`,
    r`$x=45^\circ+90^\circ k$`,
    [
      { t: r`$t=\sin2x$, $t^2=1$: $\sin2x=1$ או $\sin2x=-1$, פתרונות מיוחדים: הנקודות $(0,1)$ ו־$(0,-1)$, כלומר $2x=90^\circ+360^\circ k$ או $2x=-90^\circ+360^\circ k$.`, refs: ['L5.subst', 'L5.sqeq', 'L5.special'] },
      { t: r`הנקודות נגדיות, ולכן משפחה אחת $2x=90^\circ+180^\circ k$; מחלקים ב־2: $x=45^\circ+90^\circ k$.`, refs: ['L5.merge', 'L4.lineq'] },
    ],
    [r`$$\sin2x=\pm1\;\Rightarrow\;2x=90^\circ+180^\circ k$$`, r`<p class="eq">$x=45^\circ+90^\circ k$</p>`],
    circ([{ deg: 90, label: r`2x=90^\circ` }, { deg: 270, label: r`2x=270^\circ` }])),

  ex(11, r`$3\sin^2x=1+\cos^2x$`, r`הכול דרך סינוס, ואז ריבוע שווה מספר`,
    r`$x=45^\circ+90^\circ k$`,
    [
      { t: r`הכול דרך פונקציה אחת: מחליפים $\cos^2x=1-\sin^2x$.`, refs: ['L5.onefunc', 'H.pyth'] },
      { t: r`$3\sin^2x=2-\sin^2x\Rightarrow4\sin^2x=2\Rightarrow\sin^2x=\tfrac12$.`, refs: ['L5.onefunc'] },
      { t: r`כמו בתרגיל 8: $\sin x=\pm\tfrac{\sqrt2}2$, ארבע נקודות $45^\circ,135^\circ,225^\circ,315^\circ$ במרחק $90^\circ$ זו מזו, כלומר $x=45^\circ+90^\circ k$.`, refs: ['L5.sqeq', 'L4.sineq', 'L5.sameset'], why: r`או דרך $\cos2x$: $\sin^2x=\tfrac12\Rightarrow\cos2x=1-2\cdot\tfrac12=0\Rightarrow x=45^\circ+90^\circ k$.` },
    ],
    [r`$$3\sin^2x=1+(1-\sin^2x)\;\Rightarrow\;4\sin^2x=2\;\Rightarrow\;\sin^2x=\frac12$$`, r`$$\sin x=\pm\frac{\sqrt2}2\;\Rightarrow\;x=45^\circ,\ 135^\circ,\ 225^\circ,\ 315^\circ$$`, r`<p class="eq">$x=45^\circ+90^\circ k$</p>`],
    circ([{ deg: 45, label: r`45^\circ` }, { deg: 135, label: r`135^\circ` }, { deg: 225, label: r`225^\circ` }, { deg: 315, label: r`315^\circ` }])),

  ex(12, r`$2\sin x\tan x+\cos x=1$`, r`תחום, הכפלה ב־$\cos x$, הכול דרך קוסינוס`,
    r`$x=360^\circ k$`,
    [
      { t: r`תחום ההגדרה (יש טנגנס): $\cos x\ne0$.`, refs: ['L5.tandomain'] },
      { t: r`$\tan x=\dfrac{\sin x}{\cos x}$, ומכפילים את כל המשוואה ב־$\cos x$: $2\sin^2x+\cos^2x=\cos x$.`, refs: ['L4.tanratio', 'H.tan'], why: r`ההכפלה ב־$\cos x$ מותרת כי בתחום ההגדרה $\cos x\ne0$.` },
      { t: r`הכול דרך קוסינוס: $\sin^2x=1-\cos^2x$, ומקבלים $2-2\cos^2x+\cos^2x=\cos x\Rightarrow\cos^2x+\cos x-2=0$.`, refs: ['L5.onefunc', 'H.pyth'] },
      { t: r`מציבים $t=\cos x$: $t^2+t-2=(t+2)(t-1)=0$. $t=-2$ נפסל (מחוץ לתחום הערכים $[-1,1]$), נשאר $\cos x=1$.`, refs: ['L5.subst', 'L5.range'] },
      { t: r`$\cos x=1$ הוא פתרון מיוחד: הנקודה $(1,0)$, $x=360^\circ k$. הוא בתחום ($\cos x=1\ne0$).`, refs: ['L5.special', 'L5.tandomain'] },
    ],
    [r`$$\cos x\ne0$$`, r`$$2\sin x\cdot\frac{\sin x}{\cos x}+\cos x=1\;\Rightarrow\;2\sin^2x+\cos^2x=\cos x$$`, r`$$2(1-\cos^2x)+\cos^2x=\cos x\;\Rightarrow\;\cos^2x+\cos x-2=0$$`, r`$$(\cos x+2)(\cos x-1)=0\;\Rightarrow\;\cos x=1\quad(\cos x=-2\ \text{נפסל})$$`, r`<p class="eq">$x=360^\circ k$</p>`],
    circ([{ deg: 0, label: r`\cos x=1` }])),

  ex(13, r`$1-\cos2x=\tan x$`, r`$1-\cos2x=2\sin^2x$, הכפלה ב־$\cos x$ ופירוק`,
    r`$x=180^\circ k$ או $x=45^\circ+180^\circ k$`,
    [
      { t: r`תחום ההגדרה: $\cos x\ne0$.`, refs: ['L5.tandomain'] },
      { t: r`$1-\cos2x=2\sin^2x$ (מהצורה $\cos2x=1-2\sin^2x$).`, refs: ['L5.cos2forms', 'H.cos2'] },
      { t: r`$2\sin^2x=\dfrac{\sin x}{\cos x}$, מכפילים ב־$\cos x$ (שונה מאפס בתחום): $2\sin^2x\cos x-\sin x=0$.`, refs: ['H.tan', 'L4.tanratio'] },
      { t: r`גורם משותף $\sin x$: $\sin x\,(2\sin x\cos x-1)=0$, ו־$2\sin x\cos x=\sin2x$.`, refs: ['L5.factor', 'H.double', 'L4.double'], why: r`לא מחלקים ב־$\sin x$: הוא עלול להיות אפס, ואכן $\sin x=0$ נותן פתרונות.` },
      { t: r`$\sin x=0\Rightarrow x=180^\circ k$; $\sin2x=1\Rightarrow2x=90^\circ+360^\circ k\Rightarrow x=45^\circ+180^\circ k$. שתי המשפחות בתחום.`, refs: ['L5.special', 'L5.merge', 'L4.lineq', 'L5.tandomain'] },
    ],
    [r`$$\cos x\ne0$$`, r`$$2\sin^2x=\frac{\sin x}{\cos x}\;\Rightarrow\;2\sin^2x\cos x-\sin x=0\;\Rightarrow\;\sin x\,(\sin2x-1)=0$$`, r`$$\sin x=0\ \text{או}\ \sin2x=1$$`, r`<p class="eq">$x=180^\circ k$ או $x=45^\circ+180^\circ k$</p>`],
    circ([{ deg: 0, label: r`\sin x=0` }, { deg: 180, label: r`\sin x=0` }, { deg: 90, label: r`2x=90^\circ`, tone: 'b' }])),

  ex(14, r`$\cos^4x-\sin^4x=\cos4x$`, r`הפרש ריבועים, ואז קוסינוס שווה קוסינוס`,
    r`$x=60^\circ k$`,
    [
      { t: r`הפרש ריבועים: $\cos^4x-\sin^4x=(\cos^2x-\sin^2x)(\cos^2x+\sin^2x)=\cos2x\cdot1=\cos2x$.`, refs: ['H.diffsq', 'H.pyth', 'H.double'] },
      { t: r`המשוואה היא $\cos4x=\cos2x$, "קוסינוס שווה קוסינוס": $4x=\pm2x+360^\circ k$.`, refs: ['L4.coseq'] },
      { t: r`סימן פלוס: $2x=360^\circ k\Rightarrow x=180^\circ k$. סימן מינוס: $6x=360^\circ k\Rightarrow x=60^\circ k$.`, refs: ['L4.lineq'] },
      { t: r`המשפחה $180^\circ k$ כלולה ב־$60^\circ k$ (כל כפולה של $180^\circ$ היא כפולה של $60^\circ$), ולכן הפתרון הוא $x=60^\circ k$: שש נקודות על המעגל.`, refs: ['L5.sameset'] },
    ],
    [r`$$\cos^4x-\sin^4x=(\cos^2x-\sin^2x)(\cos^2x+\sin^2x)=\cos2x$$`, r`$$\cos4x=\cos2x\;\Rightarrow\;4x=2x+360^\circ k\ \text{או}\ 4x=-2x+360^\circ k$$`, r`$$x=180^\circ k\ \text{או}\ x=60^\circ k$$`, r`<p class="eq">$x=60^\circ k$</p>`],
    circ([{ deg: 0, label: r`0^\circ`, tone: 'b' }, { deg: 60, label: r`60^\circ` }, { deg: 120, label: r`120^\circ` }, { deg: 180, label: r`180^\circ`, tone: 'b' }, { deg: 240, label: r`240^\circ` }, { deg: 300, label: r`300^\circ` }])),

  ex(15, r`$\sin11x\sin x=\cos10x$`, r`מכפלה לסכום, סכום קוסינוסים למכפלה`,
    r`$x=\tfrac{90^\circ+180^\circ k}{11}$ או $x=90^\circ+180^\circ k$ (המשפחה השנייה כלולה בראשונה)`,
    [
      { t: r`מכפלת סינוסים לסכום: מחסרים את $\cos(\alpha+\beta)=\cos\alpha\cos\beta-\sin\alpha\sin\beta$ מ־$\cos(\alpha-\beta)=\cos\alpha\cos\beta+\sin\alpha\sin\beta$ ומקבלים $2\sin\alpha\sin\beta=\cos(\alpha-\beta)-\cos(\alpha+\beta)$. כאן $\sin11x\sin x=\tfrac12(\cos10x-\cos12x)$, ולכן $\tfrac12(\cos10x-\cos12x)=\cos10x\Rightarrow\cos12x+\cos10x=0$.`, refs: ['H.cosaddsub'] },
      { t: r`סכום קוסינוסים למכפלה: $\cos12x+\cos10x=2\cos11x\cos x=0$.`, refs: ['H.sumtoprodcos'] },
      { t: r`מכפלה שווה אפס: $\cos11x=0$ או $\cos x=0$, שניהם פתרונות מיוחדים (הנקודות $(0,\pm1)$, משפחה אחת עם $180^\circ k$).`, refs: ['L5.factor', 'L5.special', 'L5.merge'] },
      { t: r`$\cos11x=0\Rightarrow11x=90^\circ+180^\circ k\Rightarrow x=\dfrac{90^\circ+180^\circ k}{11}$; $\cos x=0\Rightarrow x=90^\circ+180^\circ k$.`, refs: ['L4.lineq'] },
      { t: r`המשפחה השנייה כלולה בראשונה: $k=5+11m$ נותן $\dfrac{90^\circ+180^\circ(5+11m)}{11}=90^\circ+180^\circ m$. מספיק לכתוב את הראשונה (החוברת כותבת את שתיהן).`, refs: ['L5.sameset', 'L5.represent'] },
    ],
    [r`$$\sin11x\sin x=\frac{\cos10x-\cos12x}2=\cos10x\;\Rightarrow\;\cos12x+\cos10x=0$$`, r`$$2\cos11x\cos x=0\;\Rightarrow\;\cos11x=0\ \text{או}\ \cos x=0$$`, r`$$11x=90^\circ+180^\circ k\ \text{או}\ x=90^\circ+180^\circ k$$`, r`<p class="eq">$x=\dfrac{90^\circ+180^\circ k}{11}$ (וגם $x=90^\circ+180^\circ k$, כלול)</p>`],
    circ([{ deg: 90, label: r`11x=90^\circ,\ x=90^\circ` }, { deg: 270, label: r`11x=270^\circ,\ x=270^\circ` }])),

  ex(16, r`$\sin^22x+\sin^2x=1$`, r`$1-\sin^2x=\cos^2x$, זווית כפולה ופירוק`,
    r`$x=30^\circ+60^\circ k$`,
    [
      { t: r`מעבירים אגף: $\sin^22x=1-\sin^2x=\cos^2x$.`, refs: ['H.pyth', 'L4.pyth'] },
      { t: r`$\sin2x=2\sin x\cos x$: $4\sin^2x\cos^2x=\cos^2x\Rightarrow\cos^2x\,(4\sin^2x-1)=0$.`, refs: ['H.double', 'L5.factor'], why: r`לא מחלקים ב־$\cos^2x$: הוא עלול להיות אפס, ואז היינו מאבדים פתרונות. מעבירים אגף ומוציאים גורם משותף.` },
      { t: r`$\cos x=0\Rightarrow x=90^\circ+180^\circ k$.`, refs: ['L5.special', 'L5.merge'] },
      { t: r`$\sin^2x=\tfrac14\Rightarrow\sin x=\pm\tfrac12$: $x=30^\circ,\ 150^\circ,\ 210^\circ,\ 330^\circ$ ($+360^\circ k$).`, refs: ['L5.sqeq', 'L4.table', 'L4.sineq'] },
      { t: r`על המעגל שש נקודות במרחק $60^\circ$ זו מזו ($30^\circ,90^\circ,150^\circ,210^\circ,270^\circ,330^\circ$): משפחה אחת $x=30^\circ+60^\circ k$.`, refs: ['L5.sameset', 'L5.represent'] },
    ],
    [r`$$\sin^22x=\cos^2x\;\Rightarrow\;4\sin^2x\cos^2x-\cos^2x=0\;\Rightarrow\;\cos^2x\,(4\sin^2x-1)=0$$`, r`$$\cos x=0\ \text{או}\ \sin x=\pm\frac12$$`, r`$$x=90^\circ+180^\circ k\ \text{או}\ x=30^\circ,150^\circ,210^\circ,330^\circ\ (+360^\circ k)$$`, r`<p class="eq">$x=30^\circ+60^\circ k$</p>`],
    circ([{ deg: 30, label: r`30^\circ` }, { deg: 150, label: r`150^\circ` }, { deg: 210, label: r`210^\circ` }, { deg: 330, label: r`330^\circ` }, { deg: 90, label: r`90^\circ`, tone: 'b' }, { deg: 270, label: r`270^\circ`, tone: 'b' }])),

  ex(17, r`$4\sin2x\sin5x\sin7x=\sin4x$`, r`$\sin4x=2\sin2x\cos2x$, מכפלה לסכום ופירוק`,
    r`$x=90^\circ k$ או $x=7.5^\circ+15^\circ k$`,
    [
      { t: r`$\sin4x=2\sin2x\cos2x$, וכל האיברים לאגף אחד עם הגורם המשותף $2\sin2x$: $2\sin2x\,(2\sin5x\sin7x-\cos2x)=0$.`, refs: ['H.double', 'L5.factor'] },
      { t: r`מכפלת סינוסים לסכום (מהפרש הנוסחאות של $\cos(\alpha\mp\beta)$): $2\sin5x\sin7x=\cos(7x-5x)-\cos(7x+5x)=\cos2x-\cos12x$.`, refs: ['H.cosaddsub'] },
      { t: r`בסוגריים נשאר $\cos2x-\cos12x-\cos2x=-\cos12x$, והמשוואה היא $-2\sin2x\cos12x=0$: $\sin2x=0$ או $\cos12x=0$.`, refs: ['L5.factor'] },
      { t: r`$\sin2x=0\Rightarrow2x=180^\circ k\Rightarrow x=90^\circ k$; $\cos12x=0\Rightarrow12x=90^\circ+180^\circ k\Rightarrow x=7.5^\circ+15^\circ k$.`, refs: ['L5.special', 'L5.merge', 'L4.lineq'] },
    ],
    [r`$$4\sin2x\sin5x\sin7x-2\sin2x\cos2x=0\;\Rightarrow\;2\sin2x\,(2\sin5x\sin7x-\cos2x)=0$$`, r`$$2\sin5x\sin7x=\cos2x-\cos12x\;\Rightarrow\;-2\sin2x\cos12x=0$$`, r`$$2x=180^\circ k\ \text{או}\ 12x=90^\circ+180^\circ k$$`, r`<p class="eq">$x=90^\circ k$ או $x=7.5^\circ+15^\circ k$</p>`],
    circ([{ deg: 0, label: r`2x=0^\circ` }, { deg: 180, label: r`2x=180^\circ` }, { deg: 90, label: r`12x=90^\circ`, tone: 'b' }, { deg: 270, label: r`12x=270^\circ`, tone: 'b' }])),

  ex(18, r`$\sin5x+\sin x+2\sin^2x=1$`, r`$1-2\sin^2x=\cos2x$, סכום סינוסים למכפלה ופירוק`,
    r`$x=45^\circ+90^\circ k$ או $x=10^\circ+120^\circ k$ או $x=50^\circ+120^\circ k$`,
    [
      { t: r`$1-2\sin^2x=\cos2x$, ולכן המשוואה היא $\sin5x+\sin x=\cos2x$.`, refs: ['H.cos2', 'L5.cos2forms'] },
      { t: r`סכום סינוסים למכפלה: $\sin5x+\sin x=2\sin3x\cos2x$.`, refs: ['H.sumtoprodsin'] },
      { t: r`$2\sin3x\cos2x-\cos2x=0\Rightarrow\cos2x\,(2\sin3x-1)=0$.`, refs: ['L5.factor'], why: r`לא מחלקים ב־$\cos2x$: הוא עלול להיות אפס, ואכן $\cos2x=0$ נותן פתרונות.` },
      { t: r`$\cos2x=0\Rightarrow2x=90^\circ+180^\circ k\Rightarrow x=45^\circ+90^\circ k$.`, refs: ['L5.special', 'L5.merge', 'L4.lineq'] },
      { t: r`$\sin3x=\tfrac12$: הזווית מהטבלה $30^\circ$, $3x=30^\circ+360^\circ k$ או $3x=150^\circ+360^\circ k$, ומחלקים ב־3: $x=10^\circ+120^\circ k$ או $x=50^\circ+120^\circ k$.`, refs: ['L4.table', 'L4.sineq', 'L4.lineq'] },
    ],
    [r`$$\sin5x+\sin x=1-2\sin^2x=\cos2x\;\Rightarrow\;2\sin3x\cos2x-\cos2x=0$$`, r`$$\cos2x\,(2\sin3x-1)=0\;\Rightarrow\;\cos2x=0\ \text{או}\ \sin3x=\frac12$$`, r`$$2x=90^\circ+180^\circ k\ \text{או}\ 3x=30^\circ+360^\circ k\ \text{או}\ 3x=150^\circ+360^\circ k$$`, r`<p class="eq">$x=45^\circ+90^\circ k$ או $x=10^\circ+120^\circ k$ או $x=50^\circ+120^\circ k$</p>`],
    circ([{ deg: 30, label: r`3x=30^\circ` }, { deg: 150, label: r`3x=150^\circ` }, { deg: 90, label: r`2x=90^\circ`, tone: 'b' }, { deg: 270, label: r`2x=270^\circ`, tone: 'b' }], half)),

  ex(19, r`$(1-2\sin x)\sin x=2\cos2x-1$`, r`הכול דרך סינוס, משוואה ריבועית ב־$t=\sin x$`,
    r`$x=30^\circ+120^\circ k$`,
    [
      { t: r`פותחים סוגריים ומחליפים $\cos2x=1-2\sin^2x$: $\sin x-2\sin^2x=2(1-2\sin^2x)-1=1-4\sin^2x$.`, refs: ['H.cos2', 'L5.onefunc'] },
      { t: r`מעבירים אגף: $2\sin^2x+\sin x-1=0$. מציבים $t=\sin x$: $2t^2+t-1=0$, $t_{1,2}=\dfrac{-1\pm\sqrt{1+8}}4=\dfrac{-1\pm3}4$, כלומר $t=\tfrac12$ או $t=-1$. שניהם בתחום הערכים.`, refs: ['L5.subst', 'H.quad', 'L5.range'] },
      { t: r`$\sin x=\tfrac12\Rightarrow x=30^\circ+360^\circ k$ או $x=150^\circ+360^\circ k$; $\sin x=-1$ פתרון מיוחד, הנקודה $(0,-1)$: $x=270^\circ+360^\circ k$.`, refs: ['L4.table', 'L4.sineq', 'L4.supp', 'L5.special'] },
      { t: r`שלוש הנקודות $30^\circ,150^\circ,270^\circ$ במרחק $120^\circ$ זו מזו: משפחה אחת $x=30^\circ+120^\circ k$.`, refs: ['L5.sameset', 'L5.represent'] },
    ],
    [r`$$\sin x-2\sin^2x=1-4\sin^2x\;\Rightarrow\;2\sin^2x+\sin x-1=0$$`, r`$$t=\sin x:\quad 2t^2+t-1=0\;\Rightarrow\;t=\frac12\ \text{או}\ t=-1$$`, r`$$x=30^\circ+360^\circ k\ \text{או}\ x=150^\circ+360^\circ k\ \text{או}\ x=270^\circ+360^\circ k$$`, r`<p class="eq">$x=30^\circ+120^\circ k$</p>`],
    circ([{ deg: 30, label: r`30^\circ` }, { deg: 150, label: r`150^\circ` }, { deg: 270, label: r`270^\circ:\ \sin x=-1`, tone: 'b' }], half)),

  ex(20, r`$\sin9x=2\sin3x$`, r`הפרש סינוסים למכפלה ופירוק`,
    r`$x=60^\circ k$ או $x=\pm10^\circ+60^\circ k$`,
    [
      { t: r`מעבירים אגף $\sin3x$ אחד: $\sin9x-\sin3x=\sin3x$, והפרש סינוסים למכפלה: $\sin9x-\sin3x=2\sin3x\cos6x$.`, refs: ['H.sumtoprodsin'] },
      { t: r`$2\sin3x\cos6x-\sin3x=0\Rightarrow\sin3x\,(2\cos6x-1)=0$.`, refs: ['L5.factor'], why: r`לא מחלקים ב־$\sin3x$: הוא עלול להיות אפס, ואכן $\sin3x=0$ נותן פתרונות.` },
      { t: r`$\sin3x=0\Rightarrow3x=180^\circ k\Rightarrow x=60^\circ k$.`, refs: ['L5.special', 'L5.merge', 'L4.lineq'] },
      { t: r`$\cos6x=\tfrac12$: מהטבלה $\cos60^\circ=\tfrac12$, $6x=\pm60^\circ+360^\circ k\Rightarrow x=\pm10^\circ+60^\circ k$.`, refs: ['L4.table', 'L4.coseq', 'L4.lineq'] },
    ],
    [r`$$\sin9x-\sin3x=\sin3x\;\Rightarrow\;2\sin3x\cos6x-\sin3x=0\;\Rightarrow\;\sin3x\,(2\cos6x-1)=0$$`, r`$$\sin3x=0\ \text{או}\ \cos6x=\frac12$$`, r`$$3x=180^\circ k\ \text{או}\ 6x=\pm60^\circ+360^\circ k$$`, r`<p class="eq">$x=60^\circ k$ או $x=\pm10^\circ+60^\circ k$</p>`],
    circ([{ deg: 60, label: r`6x=60^\circ` }, { deg: -60, label: r`6x=-60^\circ` }, { deg: 0, label: r`3x=0^\circ`, tone: 'b' }, { deg: 180, label: r`3x=180^\circ`, tone: 'b' }], { points: [{ x: 0.5, y: 0, label: r`\tfrac12`, side: 'below' }] })),

  ex(21, r`$\sin^23x-\sin^2x=2\cos2x$`, r`הפרש ריבועים, סכום והפרש סינוסים למכפלה`,
    r`$x=45^\circ+90^\circ k$`,
    [
      { t: r`הפרש ריבועים: $\sin^23x-\sin^2x=(\sin3x-\sin x)(\sin3x+\sin x)$.`, refs: ['H.diffsq'] },
      { t: r`כל גורם למכפלה: $\sin3x-\sin x=2\sin x\cos2x$ ו־$\sin3x+\sin x=2\sin2x\cos x$. המכפלה: $4\sin x\cos x\cdot\sin2x\cos2x=2\sin^22x\cos2x$, כי $2\sin x\cos x=\sin2x$.`, refs: ['H.sumtoprodsin', 'H.double'] },
      { t: r`$2\sin^22x\cos2x=2\cos2x\Rightarrow\cos2x\,(\sin^22x-1)=0$, ו־$\sin^22x-1=-\cos^22x$: נשאר $\cos^32x=0$, כלומר $\cos2x=0$.`, refs: ['L5.factor', 'H.pyth'], why: r`לא מחלקים ב־$\cos2x$ אלא מעבירים אגף; כאן גם חלוקה הייתה נותנת $\sin^22x=1$, שפירושו שוב $\cos2x=0$.` },
      { t: r`$\cos2x=0\Rightarrow2x=90^\circ+180^\circ k\Rightarrow x=45^\circ+90^\circ k$.`, refs: ['L5.special', 'L5.merge', 'L4.lineq'], why: r`בחוברת מודפסת גם המשפחה $180^\circ k$, והיא שגויה: ב־$x=0$ האגף השמאלי הוא $0$ והימני $2\cos0^\circ=2$.` },
    ],
    [r`$$(\sin3x-\sin x)(\sin3x+\sin x)=2\sin x\cos2x\cdot2\sin2x\cos x=2\sin^22x\cos2x$$`, r`$$2\sin^22x\cos2x=2\cos2x\;\Rightarrow\;\cos2x\,(\sin^22x-1)=0\;\Rightarrow\;\cos^32x=0$$`, r`$$\cos2x=0\;\Rightarrow\;2x=90^\circ+180^\circ k$$`, r`<p class="eq">$x=45^\circ+90^\circ k$</p>`],
    circ([{ deg: 90, label: r`2x=90^\circ` }, { deg: 270, label: r`2x=270^\circ` }])),

  ex(22, r`$\sin3x+\sin x=4\sin^3x$`, r`סכום סינוסים למכפלה ופירוק`,
    r`$x=180^\circ k$ או $x=45^\circ+90^\circ k$`,
    [
      { t: r`סכום סינוסים למכפלה: $\sin3x+\sin x=2\sin2x\cos x=4\sin x\cos^2x$.`, refs: ['H.sumtoprodsin', 'H.double'] },
      { t: r`$4\sin x\cos^2x-4\sin^3x=0\Rightarrow4\sin x\,(\cos^2x-\sin^2x)=0\Rightarrow\sin x\cos2x=0$.`, refs: ['L5.factor', 'H.double'], why: r`לא מחלקים ב־$\sin x$: הוא עלול להיות אפס, ואכן $x=180^\circ k$ הוא פתרון.` },
      { t: r`$\sin x=0\Rightarrow x=180^\circ k$; $\cos2x=0\Rightarrow2x=90^\circ+180^\circ k\Rightarrow x=45^\circ+90^\circ k$.`, refs: ['L5.special', 'L5.merge', 'L4.lineq'] },
    ],
    [r`$$2\sin2x\cos x=4\sin^3x\;\Rightarrow\;4\sin x\cos^2x-4\sin^3x=0\;\Rightarrow\;\sin x\,(\cos^2x-\sin^2x)=0$$`, r`$$\sin x=0\ \text{או}\ \cos2x=0$$`, r`<p class="eq">$x=180^\circ k$ או $x=45^\circ+90^\circ k$</p>`],
    circ([{ deg: 0, label: r`\sin x=0` }, { deg: 180, label: r`\sin x=0` }, { deg: 90, label: r`2x=90^\circ`, tone: 'b' }, { deg: 270, label: r`2x=270^\circ`, tone: 'b' }])),

  ex(23, r`$\sin5x+\sin3x=\cos3x+\cos x$`, r`שני האגפים למכפלה, גורם משותף $\cos x$`,
    r`$x=90^\circ+180^\circ k$ או $x=45^\circ+90^\circ k$ או $x=15^\circ+180^\circ k$ או $x=75^\circ+180^\circ k$`,
    [
      { t: r`שני האגפים למכפלה: $\sin5x+\sin3x=2\sin4x\cos x$ ו־$\cos3x+\cos x=2\cos2x\cos x$.`, refs: ['H.sumtoprodsin', 'H.sumtoprodcos'] },
      { t: r`$2\sin4x\cos x-2\cos2x\cos x=0\Rightarrow\cos x\,(\sin4x-\cos2x)=0$.`, refs: ['L5.factor'], why: r`לא מחלקים ב־$\cos x$: הוא עלול להיות אפס, ואכן $\cos x=0$ נותן פתרונות.` },
      { t: r`$\sin4x=2\sin2x\cos2x$, ולכן $\sin4x-\cos2x=\cos2x\,(2\sin2x-1)$. בסך הכול $\cos x\cos2x\,(2\sin2x-1)=0$.`, refs: ['H.double', 'L5.factor'] },
      { t: r`$\cos x=0\Rightarrow x=90^\circ+180^\circ k$; $\cos2x=0\Rightarrow2x=90^\circ+180^\circ k\Rightarrow x=45^\circ+90^\circ k$.`, refs: ['L5.special', 'L5.merge', 'L4.lineq'] },
      { t: r`$\sin2x=\tfrac12\Rightarrow2x=30^\circ+360^\circ k$ או $2x=150^\circ+360^\circ k\Rightarrow x=15^\circ+180^\circ k$ או $x=75^\circ+180^\circ k$.`, refs: ['L4.table', 'L4.sineq', 'L4.lineq'], why: r`בחוברת מודפס "$75^\circ k+180^\circ k$; $15^\circ k+180^\circ k$": טעות דפוס ל־$75^\circ+180^\circ k$ ו־$15^\circ+180^\circ k$.` },
    ],
    [r`$$2\sin4x\cos x=2\cos2x\cos x\;\Rightarrow\;\cos x\,(\sin4x-\cos2x)=0\;\Rightarrow\;\cos x\cos2x\,(2\sin2x-1)=0$$`, r`$$\cos x=0\ \text{או}\ \cos2x=0\ \text{או}\ \sin2x=\frac12$$`, r`$$x=90^\circ+180^\circ k\ \text{או}\ 2x=90^\circ+180^\circ k\ \text{או}\ 2x=30^\circ,150^\circ\ (+360^\circ k)$$`, r`<p class="eq">$x=90^\circ+180^\circ k$ או $x=45^\circ+90^\circ k$ או $x=15^\circ+180^\circ k$ או $x=75^\circ+180^\circ k$</p>`],
    circ([{ deg: 30, label: r`2x=30^\circ` }, { deg: 150, label: r`2x=150^\circ` }, { deg: 90, label: r`\cos x=0,\ \cos2x=0`, tone: 'b' }, { deg: 270, label: r`\cos x=0,\ \cos2x=0`, tone: 'b' }], half)),

  ex(24, r`$3\sin^2x-4\sin x\cos x+5\cos^2x=2$`, r`משוואה הומוגנית: שני מקרים, חלוקה ב־$\cos^2x$`,
    r`$x=45^\circ+180^\circ k$ או $x=71.57^\circ+180^\circ k$`,
    [
      { t: r`כותבים את ה־$2$ בעזרת הזהות היסודית: $2=2(\sin^2x+\cos^2x)$, ומעבירים אגף: $\sin^2x-4\sin x\cos x+3\cos^2x=0$.`, refs: ['H.pyth', 'L4.pyth'], why: r`כך כל האיברים הם ממעלה שנייה בסינוס ובקוסינוס, ואפשר לחלק ב־$\cos^2x$ ולקבל משוואה בטנגנס.` },
      { t: r`<b>מקרה II, $\cos x=0$:</b> נשאר $\sin^2x=0$, אבל אין נקודה על המעגל שבה גם הסינוס וגם הקוסינוס אפס ($\sin^2x+\cos^2x=1$): אין פתרון.`, refs: ['L5.divcos'] },
      { t: r`<b>מקרה I, $\cos x\ne0$:</b> מחלקים ב־$\cos^2x$ ומקבלים $\tan^2x-4\tan x+3=0$. מציבים $t=\tan x$: $(t-1)(t-3)=0$, $t=1$ או $t=3$.`, refs: ['L5.divcos', 'L4.tanratio', 'L5.subst'] },
      { t: r`$\tan x=1\Rightarrow x=45^\circ+180^\circ k$; $\tan x=3$ לא בטבלה, במחשבון $\tan^{-1}3\approx71.57^\circ$: $x=71.57^\circ+180^\circ k$.`, refs: ['L4.taneq', 'L4.table', 'L5.calcangle'] },
    ],
    [r`$$3\sin^2x-4\sin x\cos x+5\cos^2x=2(\sin^2x+\cos^2x)\;\Rightarrow\;\sin^2x-4\sin x\cos x+3\cos^2x=0$$`, r`$$\cos x=0:\ \sin^2x=0\ \text{בלתי אפשרי}$$`, r`$$\cos x\ne0:\ \tan^2x-4\tan x+3=0\;\Rightarrow\;(\tan x-1)(\tan x-3)=0$$`, r`$$\tan x=1\ \text{או}\ \tan x=3$$`, r`<p class="eq">$x=45^\circ+180^\circ k$ או $x=71.57^\circ+180^\circ k$</p>`],
    circ([{ deg: 45, label: r`\tan x=1`, side: 'right' }, { deg: 225, label: r`225^\circ`, side: 'left' }, { deg: ATAN3, label: r`\tan x=3`, side: 'above', tone: 'b' }, { deg: ATAN3 + 180, label: r`251.57^\circ`, side: 'below', tone: 'b' }])),

  ex(25, r`$\tan x+\cos2x=1$`, r`תחום, $1-\cos2x=2\sin^2x$, הכפלה ב־$\cos x$ ופירוק`,
    r`$x=180^\circ k$ או $x=45^\circ+180^\circ k$`,
    [
      { t: r`תחום ההגדרה: $\cos x\ne0$.`, refs: ['L5.tandomain'] },
      { t: r`מעבירים אגף: $\tan x=1-\cos2x=2\sin^2x$, כלומר $\dfrac{\sin x}{\cos x}=2\sin^2x$.`, refs: ['H.cos2', 'L5.cos2forms', 'H.tan'] },
      { t: r`מכפילים ב־$\cos x$ (שונה מאפס בתחום): $\sin x=2\sin^2x\cos x\Rightarrow\sin x\,(1-2\sin x\cos x)=0\Rightarrow\sin x\,(1-\sin2x)=0$.`, refs: ['L5.factor', 'H.double'], why: r`לא מחלקים ב־$\sin x$: הוא עלול להיות אפס, ואכן $\sin x=0$ נותן פתרונות.` },
      { t: r`$\sin x=0\Rightarrow x=180^\circ k$; $\sin2x=1\Rightarrow2x=90^\circ+360^\circ k\Rightarrow x=45^\circ+180^\circ k$. שתי המשפחות בתחום.`, refs: ['L5.special', 'L5.merge', 'L4.lineq', 'L5.tandomain'], why: r`בחוברת מודפס $45^\circ+90^\circ k$, וזה שגוי: $x=135^\circ$ נותן $\tan135^\circ+\cos270^\circ=-1\ne1$. $\sin2x=1$ הוא נקודה אחת בלבד ($2x=90^\circ+360^\circ k$), לא $\pm1$, ולכן המחזור של $x$ הוא $180^\circ$.` },
    ],
    [r`$$\cos x\ne0$$`, r`$$\frac{\sin x}{\cos x}=1-\cos2x=2\sin^2x\;\Rightarrow\;\sin x=2\sin^2x\cos x\;\Rightarrow\;\sin x\,(1-\sin2x)=0$$`, r`$$\sin x=0\ \text{או}\ \sin2x=1$$`, r`<p class="eq">$x=180^\circ k$ או $x=45^\circ+180^\circ k$</p>`],
    circ([{ deg: 0, label: r`\sin x=0` }, { deg: 180, label: r`\sin x=0` }, { deg: 90, label: r`2x=90^\circ`, tone: 'b' }])),
];

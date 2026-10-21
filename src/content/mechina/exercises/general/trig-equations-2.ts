import type { Exercise, Graph, Step } from '../../../types';
import { circleWith, pt, type CirclePoint, type Side } from '../_circle';

const r = String.raw;

/*
 * General booklet page 112, exercises 26–50 (ids E7025–E7049): trigonometric equations solved the way lesson 5 does,
 * with a unit circle marking the solution points of one period. Answers are in degrees, k ∈ ℤ.
 * Where the printed answers (page 113) are wrong or incomplete, the solution says so: #27 (printed ±30°+180°k, really
 * ±15°+90°k), #28 (printed 180°k, really 60°k), #50 (the family 45°+180°k is missing from the print).
 */

const S = (t: string, refs: string[], why?: string): Step => ({ t, refs, ...(why ? { why } : {}) });
const P = (deg: number, label: string, side?: Side, tone?: 'a' | 'b'): CirclePoint => ({ deg, label, side, tone });
/** `circleWith`, except that points on the y axis (90°, 270°) get no ray: a vertical ray is not a function of x. */
const circ = (pts: CirclePoint[], extra: Partial<Graph> = {}): Graph => {
  const vertical = pts.filter(p => Math.abs(Math.cos(p.deg * Math.PI / 180)) < 1e-9);
  return circleWith(pts.filter(p => !vertical.includes(p)), { ...extra, points: [...vertical.map(p => pt(p.deg, p.label, p.side, p.tone)), ...(extra.points ?? [])] });
};
const one = (id: string, num: string, prob: string, label: string, answer: string, steps: Step[], math: string[], graph: Graph): Exercise => ({
  id, num, prob, sols: [{ id: `${id}.a`, kind: 'L5', label, answer, steps, math, graph }],
});

const DEG = (d: number) => String(d) + r`^\circ`;
const R2 = Math.SQRT1_2, R3 = Math.sqrt(3) / 2;

export const eq26to50: Exercise[] = [
  one('E7025', r`26`, r`$\cos^23x-\cos^2x=\sin^22x$`, r`ריבועים לקוסינוס הזווית הכפולה, הפרש קוסינוסים למכפלה`,
    r`$x=60^\circ k$ או $x=90^\circ+180^\circ k$`, [
      S(r`כל ריבוע של קוסינוס הופך לקוסינוס של הזווית הכפולה: $\cos^23x=\dfrac{1+\cos6x}2$ ו־$\cos^2x=\dfrac{1+\cos2x}2$, ולכן האגף השמאלי הוא $\dfrac{\cos6x-\cos2x}2$.`, ['L5.cos2forms', 'H.cos2']),
      S(r`הפרש קוסינוסים למכפלה: $\cos6x-\cos2x=-2\sin4x\sin2x$, והמשוואה היא $-\sin4x\sin2x=\sin^22x$.`, ['H.sumtoprodcos']),
      S(r`מעבירים אגף ומוציאים גורם משותף: $\sin2x\,(\sin4x+\sin2x)=0$, ולכן $\sin2x=0$ או $\sin4x=-\sin2x$.`, ['L5.factor'], r`לא מחלקים ב־$\sin2x$: הוא עלול להיות אפס, ואז מאבדים פתרונות. מוציאים אותו כגורם.`),
      S(r`<b>$\sin2x=0$:</b> $2x=180^\circ k$, כלומר $x=90^\circ k$.`, ['L5.special', 'L4.lineq']),
      S(r`<b>$\sin4x=-\sin2x=\sin(-2x)$:</b> "סינוס שווה סינוס": $4x=-2x+360^\circ k\Rightarrow x=60^\circ k$, או $4x=180^\circ+2x+360^\circ k\Rightarrow x=90^\circ+180^\circ k$.`, ['L5.negsin', 'L4.sineq', 'L4.lineq']),
      S(r`מאחדים: $90^\circ k$ הוא $180^\circ k$ יחד עם $90^\circ+180^\circ k$, ו־$180^\circ k$ כבר מוכל ב־$60^\circ k$. נשארות שתי משפחות: $60^\circ k$ ו־$90^\circ+180^\circ k$ (שמונה נקודות על המעגל).`, ['L5.sameset', 'L5.merge'], r`בודקים בהצבה: $90^\circ k$ נותן $0^\circ,90^\circ,180^\circ,270^\circ$; $0^\circ$ ו־$180^\circ$ כבר יושבים ב־$60^\circ k$.`),
    ], [
      r`$$\frac{1+\cos6x}2-\frac{1+\cos2x}2=\sin^22x\;\Rightarrow\;\frac{\cos6x-\cos2x}2=\sin^22x$$`,
      r`$$-\sin4x\sin2x=\sin^22x\;\Rightarrow\;\sin2x\,(\sin4x+\sin2x)=0$$`,
      r`$$\sin2x=0\;\Rightarrow\;x=90^\circ k$$`,
      r`$$\sin4x=\sin(-2x)\;\Rightarrow\;4x=-2x+360^\circ k\ \text{או}\ 4x=180^\circ+2x+360^\circ k$$`,
      r`$$x=60^\circ k\ \text{או}\ x=90^\circ+180^\circ k$$`,
    ], circ([P(0, DEG(0)), P(60, DEG(60)), P(120, DEG(120)), P(180, DEG(180)), P(240, DEG(240)), P(300, DEG(300)), P(90, DEG(90), 'above', 'b'), P(270, DEG(270), 'below', 'b')])),

  one('E7026', r`27`, r`$\sin^4x+\cos^4x=\tfrac78$`, r`השלמה לריבוע של $\sin^2x+\cos^2x$, ואז קוסינוס הזווית הכפולה`,
    r`$x=\pm15^\circ+90^\circ k$ (בחוברת מודפס $\pm30^\circ+180^\circ k$, וזה שגוי: $\sin^430^\circ+\cos^430^\circ=\tfrac{10}{16}\ne\tfrac78$)`, [
      S(r`$\sin^4x+\cos^4x$ הוא כמעט ריבוע של סכום: $(\sin^2x+\cos^2x)^2=\sin^4x+2\sin^2x\cos^2x+\cos^4x$, ולכן $\sin^4x+\cos^4x=1-2\sin^2x\cos^2x$.`, ['H.sq', 'H.pyth', 'L4.pyth']),
      S(r`$2\sin x\cos x=\sin2x$, ולכן $2\sin^2x\cos^2x=\dfrac{\sin^22x}2$. המשוואה: $1-\dfrac{\sin^22x}2=\dfrac78$, כלומר $\sin^22x=\dfrac14$.`, ['H.double', 'L4.double']),
      S(r`ריבוע של סינוס הופך לקוסינוס של הזווית הכפולה: $\sin^22x=\dfrac{1-\cos4x}2=\dfrac14$, ומכאן $\cos4x=\dfrac12$.`, ['L5.cos2forms'], r`אפשר גם להוציא שורש, $\sin2x=\pm\tfrac12$, ולקבל ארבע משפחות עם $180^\circ k$; דרך $\cos4x$ מקבלים אותה קבוצה בשתי משפחות.`),
      S(r`הזווית מהטבלה היא $60^\circ$: $4x=\pm60^\circ+360^\circ k$, ומחלקים ב־4: $x=\pm15^\circ+90^\circ k$.`, ['L4.coseq', 'L4.table', 'L4.lineq']),
      S(r`בדיקה: $x=15^\circ$ נותן $\sin^215^\circ=\tfrac{1-\cos30^\circ}2$, $\cos^215^\circ=\tfrac{1+\cos30^\circ}2$, וסכום הריבועים שלהם הוא $\tfrac{1+\cos^230^\circ}2=\tfrac{1+\frac34}2=\tfrac78$. התשובה המודפסת $\pm30^\circ+180^\circ k$ לא מקיימת את המשוואה ($\tfrac1{16}+\tfrac9{16}=\tfrac58$).`, ['L5.cos2forms', 'L4.table']),
    ], [
      r`$$(\sin^2x+\cos^2x)^2-2\sin^2x\cos^2x=\frac78\;\Rightarrow\;1-\frac{\sin^22x}2=\frac78$$`,
      r`$$\sin^22x=\frac14\;\Rightarrow\;\frac{1-\cos4x}2=\frac14\;\Rightarrow\;\cos4x=\frac12$$`,
      r`$$4x=\pm60^\circ+360^\circ k$$`,
      r`$$x=\pm15^\circ+90^\circ k$$`,
    ], circ([P(60, r`4x=60^\circ`), P(-60, r`4x=-60^\circ`)], { points: [{ x: 0.5, y: 0, label: r`\tfrac12`, side: 'below' }] })),

  one('E7027', r`28`, r`$\tan3x-\tan2x-\tan x=0$`, r`תחום הגדרה, טנגנס של סכום, מכפלה שווה אפס`,
    r`$x=60^\circ k$ (בחוברת מודפס $180^\circ k$ בלבד, וחסרות בה $\pm60^\circ+180^\circ k$: למשל $x=60^\circ$ נותן $0-(-\sqrt3)-\sqrt3=0$)`, [
      S(r`<b>תחום הגדרה:</b> שלושה טנגנסים, שלושה תנאים: $x\ne90^\circ+180^\circ k$, $\ 2x\ne90^\circ+180^\circ k$ כלומר $x\ne45^\circ+90^\circ k$, $\ 3x\ne90^\circ+180^\circ k$ כלומר $x\ne30^\circ+60^\circ k$.`, ['L5.tandomain']),
      S(r`$3x=2x+x$, ולכן לפי טנגנס של סכום $\tan3x=\dfrac{\tan2x+\tan x}{1-\tan2x\tan x}$. מכפילים במכנה: $\tan2x+\tan x=\tan3x\,(1-\tan2x\tan x)$.`, ['H.tanaddsub'], r`המכנה $1-\tan2x\tan x$ שונה מאפס בתחום ההגדרה, כי אם היה אפס $\tan3x$ לא היה מוגדר.`),
      S(r`מציבים במשוואה: $\tan3x-\tan3x\,(1-\tan2x\tan x)=0$, כלומר $\tan3x\tan2x\tan x=0$: מכפלה שווה אפס.`, ['L5.factor']),
      S(r`$\tan A=0$ בדיוק כש־$\sin A=0$, כלומר $A=180^\circ k$: $\tan3x=0\Rightarrow x=60^\circ k$; $\tan2x=0\Rightarrow x=90^\circ k$; $\tan x=0\Rightarrow x=180^\circ k$.`, ['H.tan', 'L5.special', 'L4.lineq']),
      S(r`בודקים מול התחום: ב־$90^\circ k$ הזוויות $90^\circ,270^\circ$ נפסלות ($\tan x$ לא מוגדר), נשאר $180^\circ k$. $60^\circ k$ ו־$180^\circ k$ אינם נופלים על אף תנאי. $180^\circ k$ מוכל ב־$60^\circ k$, ולכן משפחה אחת: $x=60^\circ k$.`, ['L5.tandomain', 'L5.sameset'], r`$60^\circ k=90^\circ+180^\circ k'$ היה דורש $k=1.5+3k'$, לא שלם; וכך גם מול $45^\circ+90^\circ k'$ ו־$30^\circ+60^\circ k'$.`),
    ], [
      r`$$x\ne90^\circ+180^\circ k,\quad x\ne45^\circ+90^\circ k,\quad x\ne30^\circ+60^\circ k$$`,
      r`$$\tan2x+\tan x=\tan3x\,(1-\tan2x\tan x)\;\Rightarrow\;\tan3x-\tan3x+\tan3x\tan2x\tan x=0$$`,
      r`$$\tan3x\tan2x\tan x=0\;\Rightarrow\;3x=180^\circ k\ \text{או}\ 2x=180^\circ k\ \text{או}\ x=180^\circ k$$`,
      r`$$x=60^\circ k\ \text{או}\ x=90^\circ k\ (90^\circ,270^\circ\ \text{נפסלות})\ \text{או}\ x=180^\circ k$$`,
      r`$$x=60^\circ k$$`,
    ], circ([P(0, DEG(0)), P(60, DEG(60)), P(120, DEG(120)), P(180, DEG(180)), P(240, DEG(240)), P(300, DEG(300))])),

  one('E7028', r`29`, r`$\sin5x\cos3x=\sin6x\cos2x+\sin2x$`, r`מכפלה לסכום דרך סינוס של סכום והפרש`,
    r`$x=60^\circ k$ או $x=90^\circ+180^\circ k$`, [
      S(r`מחברים את שתי הנוסחאות של סינוס של סכום והפרש: $\sin(\alpha+\beta)+\sin(\alpha-\beta)=2\sin\alpha\cos\beta$, ולכן $\sin\alpha\cos\beta=\dfrac{\sin(\alpha+\beta)+\sin(\alpha-\beta)}2$.`, ['H.sumangle']),
      S(r`$\sin5x\cos3x=\dfrac{\sin8x+\sin2x}2$ ו־$\sin6x\cos2x=\dfrac{\sin8x+\sin4x}2$. מציבים: $\dfrac{\sin8x+\sin2x}2=\dfrac{\sin8x+\sin4x}2+\sin2x$; $\sin8x$ מצטמצם.`, ['H.sumangle']),
      S(r`כופלים ב־2 ומסדרים: $\sin2x=\sin4x+2\sin2x$, כלומר $\sin4x=-\sin2x=\sin(-2x)$.`, ['L5.negsin', 'H.negangle']),
      S(r`"סינוס שווה סינוס": $4x=-2x+360^\circ k\Rightarrow6x=360^\circ k\Rightarrow x=60^\circ k$, או $4x=180^\circ-(-2x)+360^\circ k=180^\circ+2x+360^\circ k\Rightarrow2x=180^\circ+360^\circ k\Rightarrow x=90^\circ+180^\circ k$.`, ['L4.sineq', 'L4.lineq']),
    ], [
      r`$$\frac{\sin8x+\sin2x}2=\frac{\sin8x+\sin4x}2+\sin2x\;\Rightarrow\;\sin2x=\sin4x+2\sin2x$$`,
      r`$$\sin4x=-\sin2x=\sin(-2x)$$`,
      r`$$4x=-2x+360^\circ k\ \text{או}\ 4x=180^\circ+2x+360^\circ k$$`,
      r`$$x=60^\circ k\ \text{או}\ x=90^\circ+180^\circ k$$`,
    ], circ([P(0, DEG(0)), P(60, DEG(60)), P(120, DEG(120)), P(180, DEG(180)), P(240, DEG(240)), P(300, DEG(300)), P(90, DEG(90), 'above', 'b'), P(270, DEG(270), 'below', 'b')])),

  one('E7029', r`30`, r`$2\sin2x\sin4x\sin6x=\sin4x$`, r`גורם משותף $\sin4x$, מכפלת סינוסים להפרש קוסינוסים`,
    r`$x=45^\circ k$ או $x=22.5^\circ+45^\circ k$ או $x=\pm15^\circ+90^\circ k$`, [
      S(r`$\sin4x$ מופיע בשני האגפים: לא מחלקים בו אלא מעבירים אגף ומוציאים גורם: $\sin4x\,(2\sin2x\sin6x-1)=0$.`, ['L5.factor'], r`חלוקה ב־$\sin4x$ הייתה מאבדת את כל הפתרונות של $\sin4x=0$.`),
      S(r`<b>$\sin4x=0$:</b> $4x=180^\circ k$, כלומר $x=45^\circ k$.`, ['L5.special', 'L4.lineq']),
      S(r`<b>$2\sin2x\sin6x=1$:</b> מחסרים את שתי הנוסחאות של קוסינוס של סכום והפרש: $\cos(\alpha-\beta)-\cos(\alpha+\beta)=2\sin\alpha\sin\beta$, ולכן $2\sin2x\sin6x=\cos4x-\cos8x$, והמשוואה היא $\cos4x-\cos8x=1$.`, ['H.cosaddsub']),
      S(r`$8x$ הוא הזווית הכפולה של $4x$: $\cos8x=2\cos^24x-1$. מציבים: $\cos4x-2\cos^24x+1=1$, כלומר $\cos4x\,(1-2\cos4x)=0$.`, ['H.cos2', 'L5.cos2forms', 'L5.factor']),
      S(r`$\cos4x=0\Rightarrow4x=90^\circ+180^\circ k\Rightarrow x=22.5^\circ+45^\circ k$; $\ \cos4x=\tfrac12\Rightarrow4x=\pm60^\circ+360^\circ k\Rightarrow x=\pm15^\circ+90^\circ k$.`, ['L5.special', 'L4.coseq', 'L4.table', 'L4.lineq']),
    ], [
      r`$$\sin4x\,(2\sin2x\sin6x-1)=0$$`,
      r`$$\sin4x=0\;\Rightarrow\;4x=180^\circ k\;\Rightarrow\;x=45^\circ k$$`,
      r`$$2\sin2x\sin6x=\cos4x-\cos8x=1\;\Rightarrow\;\cos4x-(2\cos^24x-1)=1\;\Rightarrow\;\cos4x\,(1-2\cos4x)=0$$`,
      r`$$\cos4x=0\;\Rightarrow\;x=22.5^\circ+45^\circ k,\qquad\cos4x=\frac12\;\Rightarrow\;4x=\pm60^\circ+360^\circ k\;\Rightarrow\;x=\pm15^\circ+90^\circ k$$`,
      r`$$x=45^\circ k\ \text{או}\ x=22.5^\circ+45^\circ k\ \text{או}\ x=\pm15^\circ+90^\circ k$$`,
    ], circ([P(0, r`4x=0^\circ`), P(180, r`4x=180^\circ`), P(90, r`4x=90^\circ`, 'above'), P(270, r`4x=270^\circ`, 'below'), P(60, r`4x=60^\circ`, 'right', 'b'), P(-60, r`4x=-60^\circ`, 'right', 'b')], { points: [{ x: 0.5, y: 0, label: r`\tfrac12`, side: 'below' }] })),

  one('E7030', r`31`, r`$\sin^2x+\cos x=1$`, r`הכול דרך קוסינוס, גורם משותף`,
    r`$x=90^\circ+180^\circ k$ או $x=360^\circ k$`, [
      S(r`$\sin^2x=1-\cos^2x$, וכך הכול בקוסינוס: $1-\cos^2x+\cos x=1$, כלומר $\cos x-\cos^2x=0$.`, ['L5.onefunc', 'L4.pyth']),
      S(r`מוציאים גורם משותף: $\cos x\,(1-\cos x)=0$, ולכן $\cos x=0$ או $\cos x=1$.`, ['L5.factor']),
      S(r`ערכים מיוחדים, ישר מהמעגל: $\cos x=0$ בנקודות $(0,\pm1)$, $x=90^\circ+180^\circ k$; $\cos x=1$ בנקודה $(1,0)$, $x=360^\circ k$.`, ['L5.special', 'L5.merge']),
    ], [
      r`$$1-\cos^2x+\cos x=1\;\Rightarrow\;\cos x\,(1-\cos x)=0$$`,
      r`$$\cos x=0\ \text{או}\ \cos x=1$$`,
      r`$$x=90^\circ+180^\circ k\ \text{או}\ x=360^\circ k$$`,
    ], circ([P(90, DEG(90)), P(270, DEG(270)), P(0, DEG(0), 'right', 'b')])),

  one('E7031', r`32`, r`$\cos2x-3\cos x+2=0$`, r`$\cos2x=2\cos^2x-1$, הצבה $t=\cos x$`,
    r`$x=\pm60^\circ+360^\circ k$ או $x=360^\circ k$`, [
      S(r`יש $\cos x$, ולכן כותבים את $\cos2x$ בצורה עם קוסינוס: $\cos2x=2\cos^2x-1$. המשוואה: $2\cos^2x-3\cos x+1=0$.`, ['L5.onefunc', 'L5.cos2forms', 'H.cos2']),
      S(r`מציבים $t=\cos x$: $2t^2-3t+1=0$, $t_{1,2}=\dfrac{3\pm\sqrt{9-8}}4=\dfrac{3\pm1}4$, כלומר $t=1$ או $t=\tfrac12$. שניהם בתחום $[-1,1]$.`, ['L5.subst', 'H.quad', 'L5.range']),
      S(r`<b>$\cos x=1$:</b> הנקודה $(1,0)$, $x=360^\circ k$.`, ['L5.special']),
      S(r`<b>$\cos x=\tfrac12$:</b> הזווית מהטבלה $60^\circ$, ושתי הנקודות עם $x=\tfrac12$ הן $\pm60^\circ$: $x=\pm60^\circ+360^\circ k$.`, ['L4.coseq', 'L4.table', 'L5.markcircle']),
    ], [
      r`$$2\cos^2x-1-3\cos x+2=0\;\Rightarrow\;2t^2-3t+1=0,\quad t=\cos x$$`,
      r`$$t=\frac{3\pm1}4\;\Rightarrow\;\cos x=1\ \text{או}\ \cos x=\frac12$$`,
      r`$$x=360^\circ k\ \text{או}\ x=\pm60^\circ+360^\circ k$$`,
    ], circ([P(0, DEG(0)), P(60, DEG(60), 'right', 'b'), P(-60, DEG(-60), 'right', 'b')], { points: [{ x: 0.5, y: 0, label: r`\tfrac12`, side: 'below' }] })),

  one('E7032', r`33`, r`$\tan x+\cot x=2$`, r`תחום הגדרה, הצבה $t=\tan x$`,
    r`$x=45^\circ+180^\circ k$`, [
      S(r`<b>תחום הגדרה:</b> $\tan x$ דורש $\cos x\ne0$ ו־$\cot x$ דורש $\sin x\ne0$: $x\ne90^\circ k$.`, ['L5.tandomain']),
      S(r`$\cot x=\dfrac1{\tan x}$. מציבים $t=\tan x$: $t+\dfrac1t=2$, כופלים ב־$t$ ($t\ne0$ בתחום): $t^2-2t+1=0$, כלומר $(t-1)^2=0$, $t=1$.`, ['H.cotinv', 'L5.subst', 'H.sq']),
      S(r`$\tan x=1$: הזווית מהטבלה $45^\circ$, ולטנגנס משפחה אחת עם מחזור $180^\circ$: $x=45^\circ+180^\circ k$. לא נופל על $90^\circ k$.`, ['L4.taneq', 'L4.table', 'L5.tandomain']),
    ], [
      r`$$x\ne90^\circ k$$`,
      r`$$t+\frac1t=2\;\Rightarrow\;t^2-2t+1=0\;\Rightarrow\;(t-1)^2=0\;\Rightarrow\;\tan x=1$$`,
      r`$$x=45^\circ+180^\circ k$$`,
    ], circ([P(45, DEG(45)), P(225, DEG(225))])),

  one('E7033', r`34`, r`$3\tan^2x+\cot^2x=4$`, r`תחום הגדרה, הצבה $t=\tan^2x$`,
    r`$x=\pm30^\circ+180^\circ k$ או $x=45^\circ+90^\circ k$`, [
      S(r`<b>תחום הגדרה:</b> $x\ne90^\circ k$ (גם סינוס וגם קוסינוס שונים מאפס).`, ['L5.tandomain']),
      S(r`$\cot^2x=\dfrac1{\tan^2x}$. מציבים $t=\tan^2x$ ($t>0$): $3t+\dfrac1t=4$, כופלים ב־$t$: $3t^2-4t+1=0$, $t_{1,2}=\dfrac{4\pm\sqrt{16-12}}6=\dfrac{4\pm2}6$, כלומר $t=1$ או $t=\tfrac13$.`, ['H.cotinv', 'L5.subst', 'H.quad']),
      S(r`<b>$\tan^2x=1$:</b> $\tan x=\pm1$, $x=\pm45^\circ+180^\circ k$. ארבע הנקודות $45^\circ,135^\circ,225^\circ,315^\circ$ נבדלות ב־$90^\circ$: $x=45^\circ+90^\circ k$.`, ['L5.sqeq', 'L4.taneq', 'L4.table', 'L5.sameset']),
      S(r`<b>$\tan^2x=\tfrac13$:</b> $\tan x=\pm\dfrac1{\sqrt3}$, הזווית מהטבלה $30^\circ$: $x=\pm30^\circ+180^\circ k$. אף פתרון לא נופל על $90^\circ k$.`, ['L5.sqeq', 'L4.taneq', 'L4.table', 'L5.tandomain']),
    ], [
      r`$$x\ne90^\circ k$$`,
      r`$$3t+\frac1t=4\;\Rightarrow\;3t^2-4t+1=0\;\Rightarrow\;t=1\ \text{או}\ t=\frac13,\quad t=\tan^2x$$`,
      r`$$\tan x=\pm1\;\Rightarrow\;x=45^\circ+90^\circ k,\qquad\tan x=\pm\frac1{\sqrt3}\;\Rightarrow\;x=\pm30^\circ+180^\circ k$$`,
      r`$$x=\pm30^\circ+180^\circ k\ \text{או}\ x=45^\circ+90^\circ k$$`,
    ], circ([P(30, DEG(30), 'right'), P(150, DEG(150), 'left'), P(210, DEG(210), 'left'), P(330, DEG(330), 'right'), P(45, DEG(45), 'above', 'b'), P(135, DEG(135), 'above', 'b'), P(225, DEG(225), 'below', 'b'), P(315, DEG(315), 'below', 'b')])),

  one('E7034', r`35`, r`$4\sin^4x+7\cos2x=1$`, r`$\cos2x=1-2\sin^2x$, הצבה $t=\sin^2x$`,
    r`$x=45^\circ+90^\circ k$`, [
      S(r`יש $\sin^4x=(\sin^2x)^2$, ולכן כותבים את $\cos2x$ עם סינוס: $\cos2x=1-2\sin^2x$. המשוואה: $4\sin^4x+7-14\sin^2x=1$.`, ['L5.onefunc', 'L5.cos2forms', 'H.cos2']),
      S(r`מציבים $t=\sin^2x$: $4t^2-14t+6=0$, מחלקים ב־2: $2t^2-7t+3=0$, $t_{1,2}=\dfrac{7\pm\sqrt{49-24}}4=\dfrac{7\pm5}4$, כלומר $t=3$ או $t=\tfrac12$.`, ['L5.subst', 'H.quad']),
      S(r`$\sin^2x=3$ נפסל: $\sin^2x\le1$. נשאר $\sin^2x=\tfrac12$.`, ['L5.range']),
      S(r`מוציאים שורש: $\sin x=\pm\dfrac{\sqrt2}2$, הזווית מהטבלה $45^\circ$: ארבע נקודות $45^\circ,135^\circ,225^\circ,315^\circ$, אחת בכל רבע, בהפרשים של $90^\circ$: $x=45^\circ+90^\circ k$.`, ['L5.sqeq', 'L4.sineq', 'L4.table', 'L5.sameset']),
    ], [
      r`$$4\sin^4x+7(1-2\sin^2x)=1\;\Rightarrow\;2t^2-7t+3=0,\quad t=\sin^2x$$`,
      r`$$t=\frac{7\pm5}4\;\Rightarrow\;t=3\ (\text{נפסל})\ \text{או}\ t=\frac12$$`,
      r`$$\sin x=\pm\frac{\sqrt2}2\;\Rightarrow\;x=\pm45^\circ+360^\circ k,\ 180^\circ\mp45^\circ+360^\circ k$$`,
      r`$$x=45^\circ+90^\circ k$$`,
    ], circ([P(45, DEG(45)), P(135, DEG(135)), P(225, DEG(225)), P(315, DEG(315))], { lines: [{ y: R2, label: r`y=\tfrac{\sqrt2}2` }, { y: -R2, label: r`y=-\tfrac{\sqrt2}2` }] })),

  one('E7035', r`36`, r`$9\cot^2x+4\sin^2x=6$`, r`תחום הגדרה, $1+\cot^2x=\tfrac1{\sin^2x}$, הצבה $t=\sin^2x$`,
    r`$x=\pm60^\circ+180^\circ k$`, [
      S(r`<b>תחום הגדרה:</b> $\cot x$ דורש $\sin x\ne0$: $x\ne180^\circ k$.`, ['L5.tandomain']),
      S(r`מעבירים לסינוס: $\cot^2x=\dfrac1{\sin^2x}-1$. מציבים $t=\sin^2x$ ($t\ne0$): $\dfrac9t-9+4t=6$, כופלים ב־$t$: $4t^2-15t+9=0$.`, ['H.cotsq', 'L4.tansq', 'L5.onefunc', 'L5.subst']),
      S(r`$t_{1,2}=\dfrac{15\pm\sqrt{225-144}}8=\dfrac{15\pm9}8$, כלומר $t=3$ או $t=\tfrac34$. $\sin^2x=3$ נפסל ($\sin^2x\le1$).`, ['H.quad', 'L5.range']),
      S(r`$\sin^2x=\tfrac34$: $\sin x=\pm\dfrac{\sqrt3}2$, הזווית מהטבלה $60^\circ$. ארבע נקודות: $60^\circ,120^\circ$ (עם $+$) ו־$240^\circ,300^\circ$ (עם $-$); $60^\circ$ ו־$240^\circ$ נגדיות, וכך גם $120^\circ$ ו־$300^\circ=-60^\circ$: $x=\pm60^\circ+180^\circ k$. לא נופל על $180^\circ k$.`, ['L5.sqeq', 'L4.sineq', 'L4.table', 'L5.merge', 'L5.tandomain']),
    ], [
      r`$$x\ne180^\circ k$$`,
      r`$$9\left(\frac1{\sin^2x}-1\right)+4\sin^2x=6\;\Rightarrow\;4t^2-15t+9=0,\quad t=\sin^2x$$`,
      r`$$t=\frac{15\pm9}8\;\Rightarrow\;t=3\ (\text{נפסל})\ \text{או}\ t=\frac34\;\Rightarrow\;\sin x=\pm\frac{\sqrt3}2$$`,
      r`$$x=\pm60^\circ+180^\circ k$$`,
    ], circ([P(60, DEG(60)), P(120, DEG(120)), P(240, DEG(240)), P(300, DEG(300))], { lines: [{ y: R3, label: r`y=\tfrac{\sqrt3}2` }, { y: -R3, label: r`y=-\tfrac{\sqrt3}2` }] })),

  one('E7036', r`37`, r`$\sqrt3\sin2x+2\cos^2x=3$`, r`$3=3(\sin^2x+\cos^2x)$, ריבוע שלם, חלוקה ב־$\cos x$`,
    r`$x=30^\circ+180^\circ k$`, [
      S(r`$\sin2x=2\sin x\cos x$, ואת ה־3 שבאגף ימין כותבים כ־$3(\sin^2x+\cos^2x)$: $2\sqrt3\sin x\cos x+2\cos^2x=3\sin^2x+3\cos^2x$.`, ['H.double', 'L4.double', 'H.pyth', 'L4.pyth'], r`כך כל האיברים מדרגה שתיים בסינוס ובקוסינוס, ואפשר לפרק.`),
      S(r`מעבירים אגף: $3\sin^2x-2\sqrt3\sin x\cos x+\cos^2x=0$, וזה ריבוע שלם: $(\sqrt3\sin x-\cos x)^2=0$, כלומר $\sqrt3\sin x=\cos x$.`, ['H.sq', 'L5.factor']),
      S(r`<b>מקרה $\cos x=0$:</b> אז $\sin x=0$ גם, בלתי אפשרי. <b>מקרה $\cos x\ne0$:</b> מחלקים: $\tan x=\dfrac1{\sqrt3}$.`, ['L5.divcos']),
      S(r`הזווית מהטבלה $30^\circ$, משפחה אחת: $x=30^\circ+180^\circ k$.`, ['L4.taneq', 'L4.table']),
    ], [
      r`$$2\sqrt3\sin x\cos x+2\cos^2x=3\sin^2x+3\cos^2x\;\Rightarrow\;3\sin^2x-2\sqrt3\sin x\cos x+\cos^2x=0$$`,
      r`$$(\sqrt3\sin x-\cos x)^2=0\;\Rightarrow\;\sqrt3\sin x=\cos x\;\Rightarrow\;\tan x=\frac1{\sqrt3}$$`,
      r`$$x=30^\circ+180^\circ k$$`,
    ], circ([P(30, DEG(30)), P(210, DEG(210))])),

  one('E7037', r`38`, r`$2\sin^3x=\sin x$`, r`גורם משותף $\sin x$, ריבוע שווה מספר`,
    r`$x=180^\circ k$ או $x=45^\circ+90^\circ k$`, [
      S(r`לא מחלקים ב־$\sin x$ (עלול להיות אפס). מעבירים אגף ומוציאים גורם: $\sin x\,(2\sin^2x-1)=0$.`, ['L5.factor']),
      S(r`<b>$\sin x=0$:</b> הנקודות $(\pm1,0)$, $x=180^\circ k$.`, ['L5.special', 'L5.merge']),
      S(r`<b>$\sin^2x=\tfrac12$:</b> $\sin x=\pm\dfrac{\sqrt2}2$, הזווית מהטבלה $45^\circ$, ארבע נקודות $45^\circ,135^\circ,225^\circ,315^\circ$ בהפרשים של $90^\circ$: $x=45^\circ+90^\circ k$.`, ['L5.sqeq', 'L4.sineq', 'L4.table', 'L5.sameset']),
    ], [
      r`$$\sin x\,(2\sin^2x-1)=0$$`,
      r`$$\sin x=0\;\Rightarrow\;x=180^\circ k,\qquad\sin^2x=\frac12\;\Rightarrow\;\sin x=\pm\frac{\sqrt2}2$$`,
      r`$$x=180^\circ k\ \text{או}\ x=45^\circ+90^\circ k$$`,
    ], circ([P(45, DEG(45)), P(135, DEG(135)), P(225, DEG(225)), P(315, DEG(315)), P(0, DEG(0), 'right', 'b'), P(180, DEG(180), 'left', 'b')], { lines: [{ y: R2, label: r`y=\tfrac{\sqrt2}2` }, { y: -R2, label: r`y=-\tfrac{\sqrt2}2` }] })),

  one('E7038', r`39`, r`$1+\sin2x=\sin^2x$`, r`$1=\sin^2x+\cos^2x$, גורם משותף, מחשבון`,
    r`$x=90^\circ+180^\circ k$ או $x=-26.6^\circ+180^\circ k$ ($\tan^{-1}\tfrac12\approx26.57^\circ$; בחוברת מודפס $-26.5^\circ$)`, [
      S(r`כותבים $1=\sin^2x+\cos^2x$ ו־$\sin2x=2\sin x\cos x$: $\sin^2x+\cos^2x+2\sin x\cos x=\sin^2x$, ו־$\sin^2x$ מצטמצם: $\cos^2x+2\sin x\cos x=0$.`, ['H.pyth', 'L4.pyth', 'H.double', 'L4.double']),
      S(r`גורם משותף: $\cos x\,(\cos x+2\sin x)=0$, ולכן $\cos x=0$ או $\cos x=-2\sin x$.`, ['L5.factor']),
      S(r`<b>$\cos x=0$:</b> $x=90^\circ+180^\circ k$.`, ['L5.special']),
      S(r`<b>$\cos x=-2\sin x$:</b> כאן $\cos x\ne0$ (אחרת גם $\sin x=0$, בלתי אפשרי), מחלקים ב־$\cos x$: $1=-2\tan x$, $\tan x=-\tfrac12$.`, ['L5.divcos', 'H.tan']),
      S(r`הערך לא בטבלה: במחשבון $\tan^{-1}\tfrac12\approx26.6^\circ$, ועם המינוס $\tan(-26.6^\circ)=-\tfrac12$: $x=-26.6^\circ+180^\circ k$ (או $153.4^\circ+180^\circ k$).`, ['L5.calcangle', 'L4.negangle', 'L4.taneq', 'L4.ksign']),
    ], [
      r`$$\sin^2x+\cos^2x+2\sin x\cos x=\sin^2x\;\Rightarrow\;\cos x\,(\cos x+2\sin x)=0$$`,
      r`$$\cos x=0\;\Rightarrow\;x=90^\circ+180^\circ k$$`,
      r`$$\cos x=-2\sin x\;\Rightarrow\;\tan x=-\frac12\;\Rightarrow\;x=-26.6^\circ+180^\circ k$$`,
      r`$$x=90^\circ+180^\circ k\ \text{או}\ x=-26.6^\circ+180^\circ k$$`,
    ], circ([P(90, DEG(90)), P(270, DEG(270)), P(-26.57, r`-26.6^\circ`, 'right', 'b'), P(153.43, r`153.4^\circ`, 'left', 'b')])),

  one('E7039', r`40`, r`$\sin^2x-\sin x+\sin x\cos x=\cos x$`, r`קיבוץ וגורם משותף $(\sin x-1)$, חלוקה ב־$\cos x$`,
    r`$x=90^\circ+360^\circ k$ או $x=135^\circ+180^\circ k$`, [
      S(r`מקבצים: $\sin x\,(\sin x-1)+\cos x\,(\sin x-1)=0$, ולכן $(\sin x-1)(\sin x+\cos x)=0$.`, ['L5.factor']),
      S(r`<b>$\sin x=1$:</b> נקודה אחת, $(0,1)$: $x=90^\circ+360^\circ k$.`, ['L5.special']),
      S(r`<b>$\sin x=-\cos x$:</b> $\cos x\ne0$ (אחרת גם $\sin x=0$), מחלקים: $\tan x=-1$. הזווית מהטבלה $45^\circ$, ועם המינוס $-45^\circ$: $x=-45^\circ+180^\circ k$, וב־$k=1$ זה $135^\circ$: $x=135^\circ+180^\circ k$.`, ['L5.divcos', 'L4.taneq', 'L4.negangle', 'L4.ksign']),
    ], [
      r`$$(\sin x-1)(\sin x+\cos x)=0$$`,
      r`$$\sin x=1\;\Rightarrow\;x=90^\circ+360^\circ k,\qquad\sin x=-\cos x\;\Rightarrow\;\tan x=-1\;\Rightarrow\;x=135^\circ+180^\circ k$$`,
      r`$$x=90^\circ+360^\circ k\ \text{או}\ x=135^\circ+180^\circ k$$`,
    ], circ([P(90, DEG(90), 'above'), P(135, DEG(135), 'left', 'b'), P(315, DEG(315), 'right', 'b')], { lines: [{ y: 1, label: r`y=1` }] })),

  one('E7040', r`41`, r`$\sin^3x+\cos^2x+\sin x=2$`, r`הכול דרך סינוס, קיבוץ וגורם משותף`,
    r`$x=90^\circ+360^\circ k$`, [
      S(r`$\cos^2x=1-\sin^2x$: $\sin^3x+1-\sin^2x+\sin x-2=0$, כלומר $\sin^3x-\sin^2x+\sin x-1=0$.`, ['L5.onefunc', 'L4.pyth']),
      S(r`מקבצים: $\sin^2x\,(\sin x-1)+(\sin x-1)=0$, ולכן $(\sin x-1)(\sin^2x+1)=0$.`, ['L5.factor']),
      S(r`$\sin^2x+1\ge1>0$ תמיד, ולכן נשאר רק $\sin x=1$: הנקודה $(0,1)$, $x=90^\circ+360^\circ k$.`, ['L5.special'], r`$\sin^2x=-1$ בלתי אפשרי: ריבוע אינו שלילי.`),
    ], [
      r`$$\sin^3x+(1-\sin^2x)+\sin x-2=0\;\Rightarrow\;\sin^2x\,(\sin x-1)+(\sin x-1)=0$$`,
      r`$$(\sin x-1)(\sin^2x+1)=0\;\Rightarrow\;\sin x=1$$`,
      r`$$x=90^\circ+360^\circ k$$`,
    ], circ([P(90, DEG(90), 'above')], { lines: [{ y: 1, label: r`y=1` }] })),

  one('E7041', r`42`, r`$\sin^3x+\cos^3x=\sin x$`, r`$\sin^2x-1=-\cos^2x$, גורם משותף $\cos^2x$`,
    r`$x=45^\circ+180^\circ k$ או $x=90^\circ+180^\circ k$`, [
      S(r`מעבירים אגף ומקבצים: $\sin x\,(\sin^2x-1)+\cos^3x=0$, ו־$\sin^2x-1=-\cos^2x$: $-\sin x\cos^2x+\cos^3x=0$.`, ['L4.pyth', 'L5.onefunc']),
      S(r`גורם משותף: $\cos^2x\,(\cos x-\sin x)=0$, ולכן $\cos x=0$ או $\sin x=\cos x$.`, ['L5.factor']),
      S(r`<b>$\cos x=0$:</b> $x=90^\circ+180^\circ k$.`, ['L5.special']),
      S(r`<b>$\sin x=\cos x$:</b> כמו בשיעור, $\tan x=1$ (המקרה $\cos x=0$ כבר נלקח, ושם $\sin x=\pm1\ne0$): $x=45^\circ+180^\circ k$.`, ['L5.sincos', 'L5.divcos', 'L4.taneq']),
    ], [
      r`$$\sin x\,(\sin^2x-1)+\cos^3x=0\;\Rightarrow\;-\sin x\cos^2x+\cos^3x=0\;\Rightarrow\;\cos^2x\,(\cos x-\sin x)=0$$`,
      r`$$\cos x=0\;\Rightarrow\;x=90^\circ+180^\circ k,\qquad\sin x=\cos x\;\Rightarrow\;\tan x=1\;\Rightarrow\;x=45^\circ+180^\circ k$$`,
      r`$$x=45^\circ+180^\circ k\ \text{או}\ x=90^\circ+180^\circ k$$`,
    ], circ([P(90, DEG(90)), P(270, DEG(270)), P(45, DEG(45), 'right', 'b'), P(225, DEG(225), 'left', 'b')])),

  one('E7042', r`43`, r`$\sin^4x+\cos^4x=1$`, r`השלמה לריבוע של $\sin^2x+\cos^2x$, מכפלה שווה אפס`,
    r`$x=90^\circ k$`, [
      S(r`$\sin^4x+\cos^4x=(\sin^2x+\cos^2x)^2-2\sin^2x\cos^2x=1-2\sin^2x\cos^2x$.`, ['H.sq', 'H.pyth', 'L4.pyth']),
      S(r`המשוואה: $1-2\sin^2x\cos^2x=1$, כלומר $\sin^2x\cos^2x=0$: $\sin x=0$ או $\cos x=0$.`, ['L5.factor']),
      S(r`$\sin x=0\Rightarrow x=180^\circ k$; $\cos x=0\Rightarrow x=90^\circ+180^\circ k$. יחד אלה ארבע הנקודות שעל הצירים, בהפרשים של $90^\circ$: $x=90^\circ k$.`, ['L5.special', 'L5.merge', 'L5.sameset']),
    ], [
      r`$$(\sin^2x+\cos^2x)^2-2\sin^2x\cos^2x=1\;\Rightarrow\;\sin^2x\cos^2x=0$$`,
      r`$$\sin x=0\;\Rightarrow\;x=180^\circ k,\qquad\cos x=0\;\Rightarrow\;x=90^\circ+180^\circ k$$`,
      r`$$x=90^\circ k$$`,
    ], circ([P(0, DEG(0)), P(180, DEG(180)), P(90, DEG(90), 'above', 'b'), P(270, DEG(270), 'below', 'b')])),

  one('E7043', r`44`, r`$1+\cos^2x=\sin^2x$`, r`הכול דרך קוסינוס`,
    r`$x=90^\circ+180^\circ k$`, [
      S(r`$\sin^2x=1-\cos^2x$: $1+\cos^2x=1-\cos^2x$, כלומר $2\cos^2x=0$, $\cos x=0$.`, ['L5.onefunc', 'L4.pyth']),
      S(r`$\cos x=0$ בנקודות $(0,\pm1)$: $x=90^\circ+180^\circ k$.`, ['L5.special', 'L5.merge'], r`אפשר גם להעביר אגף: $1=\sin^2x-\cos^2x=-\cos2x$, $\cos2x=-1$, $2x=180^\circ+360^\circ k$, אותה תשובה.`),
    ], [
      r`$$1+\cos^2x=1-\cos^2x\;\Rightarrow\;\cos^2x=0\;\Rightarrow\;\cos x=0$$`,
      r`$$x=90^\circ+180^\circ k$$`,
    ], circ([P(90, DEG(90)), P(270, DEG(270))])),

  one('E7044', r`45`, r`$\sqrt3\tan x=2\sin x$`, r`תחום הגדרה, טנגנס כסינוס חלקי קוסינוס, גורם משותף`,
    r`$x=180^\circ k$ או $x=\pm30^\circ+360^\circ k$`, [
      S(r`<b>תחום הגדרה:</b> $\cos x\ne0$, $x\ne90^\circ+180^\circ k$.`, ['L5.tandomain']),
      S(r`$\tan x=\dfrac{\sin x}{\cos x}$, וכופלים ב־$\cos x$ (שונה מאפס בתחום): $\sqrt3\sin x=2\sin x\cos x$.`, ['H.tan', 'L4.tanratio']),
      S(r`לא מחלקים ב־$\sin x$: מעבירים אגף ומוציאים גורם: $\sin x\,(\sqrt3-2\cos x)=0$.`, ['L5.factor'], r`חלוקה ב־$\sin x$ הייתה מאבדת את $x=180^\circ k$.`),
      S(r`<b>$\sin x=0$:</b> $x=180^\circ k$ (בתחום). <b>$\cos x=\tfrac{\sqrt3}2$:</b> הזווית מהטבלה $30^\circ$, $x=\pm30^\circ+360^\circ k$ (בתחום).`, ['L5.special', 'L4.coseq', 'L4.table', 'L5.tandomain']),
    ], [
      r`$$x\ne90^\circ+180^\circ k$$`,
      r`$$\sqrt3\,\frac{\sin x}{\cos x}=2\sin x\;\Rightarrow\;\sqrt3\sin x=2\sin x\cos x\;\Rightarrow\;\sin x\,(\sqrt3-2\cos x)=0$$`,
      r`$$\sin x=0\;\Rightarrow\;x=180^\circ k,\qquad\cos x=\frac{\sqrt3}2\;\Rightarrow\;x=\pm30^\circ+360^\circ k$$`,
      r`$$x=180^\circ k\ \text{או}\ x=\pm30^\circ+360^\circ k$$`,
    ], circ([P(0, DEG(0), 'right'), P(180, DEG(180)), P(30, DEG(30), 'above', 'b'), P(-30, DEG(-30), 'below', 'b')], { points: [{ x: R3, y: 0, label: r`\tfrac{\sqrt3}2`, side: 'below' }] })),

  one('E7045', r`46`, r`$2\sin x\tan x=3$`, r`תחום הגדרה, הכול דרך קוסינוס, הצבה $t=\cos x$`,
    r`$x=\pm60^\circ+360^\circ k$`, [
      S(r`<b>תחום הגדרה:</b> $x\ne90^\circ+180^\circ k$.`, ['L5.tandomain']),
      S(r`$\tan x=\dfrac{\sin x}{\cos x}$: $\dfrac{2\sin^2x}{\cos x}=3$, כופלים ב־$\cos x$: $2\sin^2x=3\cos x$, ו־$\sin^2x=1-\cos^2x$: $2-2\cos^2x=3\cos x$.`, ['H.tan', 'L5.onefunc', 'L4.pyth']),
      S(r`מציבים $t=\cos x$: $2t^2+3t-2=0$, $t_{1,2}=\dfrac{-3\pm\sqrt{9+16}}4=\dfrac{-3\pm5}4$, כלומר $t=\tfrac12$ או $t=-2$.`, ['L5.subst', 'H.quad']),
      S(r`$\cos x=-2$ נפסל ($-1\le\cos x\le1$). $\cos x=\tfrac12$: הזווית מהטבלה $60^\circ$, $x=\pm60^\circ+360^\circ k$, בתחום.`, ['L5.range', 'L4.coseq', 'L4.table', 'L5.tandomain']),
    ], [
      r`$$x\ne90^\circ+180^\circ k$$`,
      r`$$\frac{2\sin^2x}{\cos x}=3\;\Rightarrow\;2(1-\cos^2x)=3\cos x\;\Rightarrow\;2t^2+3t-2=0,\quad t=\cos x$$`,
      r`$$t=\frac{-3\pm5}4\;\Rightarrow\;\cos x=\frac12\ \text{או}\ \cos x=-2\ (\text{נפסל})$$`,
      r`$$x=\pm60^\circ+360^\circ k$$`,
    ], circ([P(60, DEG(60)), P(-60, DEG(-60))], { points: [{ x: 0.5, y: 0, label: r`\tfrac12`, side: 'below' }] })),

  one('E7046', r`47`, r`$\cos x+2\sin x\tan x=1$`, r`תחום הגדרה, הכול דרך קוסינוס, הצבה $t=\cos x$`,
    r`$x=360^\circ k$`, [
      S(r`<b>תחום הגדרה:</b> $x\ne90^\circ+180^\circ k$.`, ['L5.tandomain']),
      S(r`$\sin x\tan x=\dfrac{\sin^2x}{\cos x}$. כופלים ב־$\cos x$: $\cos^2x+2\sin^2x=\cos x$, ו־$\sin^2x=1-\cos^2x$: $\cos^2x+2-2\cos^2x=\cos x$.`, ['H.tan', 'L5.onefunc', 'L4.pyth']),
      S(r`מציבים $t=\cos x$: $t^2+t-2=0$, $(t+2)(t-1)=0$, $t=1$ או $t=-2$.`, ['L5.subst', 'H.vieta']),
      S(r`$\cos x=-2$ נפסל. $\cos x=1$: הנקודה $(1,0)$, $x=360^\circ k$, בתחום.`, ['L5.range', 'L5.special', 'L5.tandomain']),
    ], [
      r`$$x\ne90^\circ+180^\circ k$$`,
      r`$$\cos^2x+2\sin^2x=\cos x\;\Rightarrow\;\cos^2x+2(1-\cos^2x)=\cos x\;\Rightarrow\;t^2+t-2=0,\quad t=\cos x$$`,
      r`$$(t+2)(t-1)=0\;\Rightarrow\;\cos x=1\ (\cos x=-2\ \text{נפסל})$$`,
      r`$$x=360^\circ k$$`,
    ], circ([P(0, DEG(0), 'right')], { points: [{ x: 1, y: 0, label: r`(1,0)`, side: 'below' }] })),

  one('E7047', r`48`, r`$\tan x+5\cot x=6$`, r`תחום הגדרה, הצבה $t=\tan x$, מחשבון`,
    r`$x=45^\circ+180^\circ k$ או $x=78.7^\circ+180^\circ k$ ($\tan^{-1}5\approx78.69^\circ$; בחוברת מודפס $78^\circ$)`, [
      S(r`<b>תחום הגדרה:</b> $x\ne90^\circ k$.`, ['L5.tandomain']),
      S(r`$\cot x=\dfrac1{\tan x}$. מציבים $t=\tan x$: $t+\dfrac5t=6$, כופלים ב־$t$: $t^2-6t+5=0$, $(t-1)(t-5)=0$, $t=1$ או $t=5$.`, ['H.cotinv', 'L5.subst', 'H.vieta']),
      S(r`<b>$\tan x=1$:</b> $x=45^\circ+180^\circ k$.`, ['L4.taneq', 'L4.table']),
      S(r`<b>$\tan x=5$:</b> לא בטבלה; במחשבון $\tan^{-1}5\approx78.7^\circ$: $x=78.7^\circ+180^\circ k$. אף פתרון לא נופל על $90^\circ k$.`, ['L5.calcangle', 'L4.taneq', 'L5.tandomain']),
    ], [
      r`$$x\ne90^\circ k$$`,
      r`$$t+\frac5t=6\;\Rightarrow\;t^2-6t+5=0\;\Rightarrow\;\tan x=1\ \text{או}\ \tan x=5$$`,
      r`$$x=45^\circ+180^\circ k\ \text{או}\ x=78.7^\circ+180^\circ k$$`,
    ], circ([P(45, DEG(45), 'right'), P(225, DEG(225), 'left'), P(78.69, r`78.7^\circ`, 'above', 'b'), P(258.69, r`258.7^\circ`, 'below', 'b')])),

  one('E7048', r`49`, r`$\sin^23x=\cos^23x$`, r`הפרש הריבועים הוא $\cos6x$`,
    r`$x=15^\circ+30^\circ k$ (התשובה לא מודפסת בחוברת)`, [
      S(r`מעבירים אגף: $\cos^23x-\sin^23x=0$, וזה בדיוק קוסינוס הזווית הכפולה: $\cos6x=0$.`, ['H.double', 'L5.cos2forms'], r`אפשר גם $\tan^23x=1$ (כש־$\cos3x=0$ האגפים הם $1$ ו־$0$, לא שווים, ולכן מותר לחלק): $\tan3x=\pm1$, $3x=\pm45^\circ+180^\circ k=45^\circ+90^\circ k$, אותה תשובה.`),
      S(r`$\cos6x=0$: $6x=90^\circ+180^\circ k$, מחלקים ב־6: $x=15^\circ+30^\circ k$.`, ['L5.special', 'L4.lineq']),
    ], [
      r`$$\cos^23x-\sin^23x=0\;\Rightarrow\;\cos6x=0$$`,
      r`$$6x=90^\circ+180^\circ k$$`,
      r`$$x=15^\circ+30^\circ k$$`,
    ], circ([P(90, r`6x=90^\circ`, 'above'), P(270, r`6x=270^\circ`, 'below')])),

  one('E7049', r`50`, r`$\cos^2x=\cos x\sin3x$`, r`גורם משותף $\cos x$, קוסינוס כסינוס של הזווית המשלימה`,
    r`$x=90^\circ+180^\circ k$ או $x=22.5^\circ+90^\circ k$ או $x=45^\circ+180^\circ k$ (בחוברת חסרה המשפחה $45^\circ+180^\circ k$: $x=45^\circ$ נותן $\tfrac12=\tfrac{\sqrt2}2\cdot\sin135^\circ$)`, [
      S(r`לא מחלקים ב־$\cos x$: מעבירים אגף ומוציאים גורם: $\cos x\,(\cos x-\sin3x)=0$.`, ['L5.factor'], r`חלוקה ב־$\cos x$ הייתה מאבדת את $\cos x=0$.`),
      S(r`<b>$\cos x=0$:</b> $x=90^\circ+180^\circ k$.`, ['L5.special']),
      S(r`<b>$\sin3x=\cos x$:</b> כותבים את הקוסינוס כסינוס של הזווית המשלימה, $\cos x=\sin(90^\circ-x)$, ומקבלים "סינוס שווה סינוס": $\sin3x=\sin(90^\circ-x)$.`, ['L5.sincos', 'L4.cofunction']),
      S(r`משפחה ראשונה: $3x=90^\circ-x+360^\circ k\Rightarrow4x=90^\circ+360^\circ k\Rightarrow x=22.5^\circ+90^\circ k$.`, ['L4.sineq', 'L4.lineq']),
      S(r`משפחה שנייה: $3x=180^\circ-(90^\circ-x)+360^\circ k=90^\circ+x+360^\circ k\Rightarrow2x=90^\circ+360^\circ k\Rightarrow x=45^\circ+180^\circ k$. בדיקה: $x=45^\circ$ נותן $\cos^245^\circ=\tfrac12$ ו־$\cos45^\circ\sin135^\circ=\tfrac{\sqrt2}2\cdot\tfrac{\sqrt2}2=\tfrac12$. המשפחה הזאת חסרה בתשובות החוברת.`, ['L4.sineq', 'L4.lineq', 'L4.supp']),
    ], [
      r`$$\cos x\,(\cos x-\sin3x)=0$$`,
      r`$$\cos x=0\;\Rightarrow\;x=90^\circ+180^\circ k$$`,
      r`$$\sin3x=\cos x=\sin(90^\circ-x)\;\Rightarrow\;3x=90^\circ-x+360^\circ k\ \text{או}\ 3x=90^\circ+x+360^\circ k$$`,
      r`$$x=22.5^\circ+90^\circ k\ \text{או}\ x=45^\circ+180^\circ k$$`,
      r`$$x=90^\circ+180^\circ k\ \text{או}\ x=22.5^\circ+90^\circ k\ \text{או}\ x=45^\circ+180^\circ k$$`,
    ], circ([P(90, DEG(90), 'above'), P(270, DEG(270), 'below'), P(22.5, r`22.5^\circ`, 'right', 'b'), P(112.5, r`112.5^\circ`, 'left', 'b'), P(202.5, r`202.5^\circ`, 'left', 'b'), P(292.5, r`292.5^\circ`, 'right', 'b'), P(45, DEG(45), 'above', 'b'), P(225, DEG(225), 'below', 'b')])),
];

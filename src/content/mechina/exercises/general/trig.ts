import type { Curve, Exercise, ExerciseGroup, Graph, Step } from '../../../types';
import { GENERAL_PDF } from './_shared';

const r = String.raw;

/**
 * General booklet, chapter 14: trigonometry, assigned at lesson 4 ("פרק 14 טריגונומטריה (עמ' 105-113)").
 * Ids: E6000–E6999, G600–G699. In this chapter the printed page number equals the PDF page (105–113).
 * The equations on pages 112–113 were deferred at lesson 4 ("תוכלו לחכות עם משוואות לשיעור הבא") and assigned again at
 * lesson 5; they live in trig-equations*.ts (E7000+ / G700+).
 * Three parts: pages 105–108 (unit circle, radians, the table, numeric identities, "find the others"),
 * pages 109–110 (the 25 identities to prove) and pages 110–111 (expressions, computations, simplifying, the tg/ctg identities).
 */

/* ---------- pages 105–108 ---------- */

/**
 * General booklet, chapter 14 (trigonometry), pages 105–108: the unit circle, degrees ↔ radians, the table of the
 * special angles beyond 90°, numeric identities and "find the other functions". Assigned at lesson 4.
 * Ids: G600–G605, E6000–E6027. In this chapter the printed page number equals the PDF page.
 */

/** A one-step solution. */
const one = (id: string, label: string, answer: string, t: string, refs: string[], math: string[], why?: string) =>
  [{ id, kind: 'L4' as const, label, answer, steps: [{ t, refs, ...(why ? { why } : {}) }], math }];
/** A multi-step solution. */
const sol = (id: string, label: string, answer: string, steps: Step[], math: string[]) => [{ id, kind: 'L4' as const, label, answer, steps, math }];

const D = Math.PI / 180;
const circle = (): Curve[] => [
  { f: x => Math.sqrt(1 - x * x), label: r`x^2+y^2=1`, at: -0.55, side: 'above' },
  { f: x => -Math.sqrt(1 - x * x), label: r`r=1`, at: 0.55, side: 'below' },
];
/** The ray at `deg` from the origin out to the tangent line $x=1$. */
const rayToTangent = (deg: number, label: string): Curve => {
  const m = Math.tan(deg * D);
  return { f: x => (x >= 0 && x <= 1 ? m * x : NaN), label, at: 0.3, side: 'below', tone: 'b' };
};

/** The drawing printed on page 105: A on the circle at angle α, C its foot, D=(1,0), B on the tangent x=1. */
const A = 50;
const unit: Graph = {
  x: [-1.5, 1.8],
  y: [-1.5, 1.5],
  curves: [...circle(), rayToTangent(A, r`\alpha`)],
  points: [
    { x: 0, y: 0, label: 'O', side: 'left' },
    { x: Math.cos(A * D), y: Math.sin(A * D), label: 'A', side: 'left', tone: 'a' },
    { x: 1, y: Math.tan(A * D), label: 'B', side: 'right', tone: 'a' },
    { x: Math.cos(A * D), y: 0, label: 'C', side: 'below' },
    { x: 1, y: 0, label: 'D', side: 'below' },
  ],
};

const trigCircle: ExerciseGroup[] = [
  {
    id: 'G600',
    lesson: 'L4',
    homework: 'L4',
    title: r`מעגל היחידה`,
    pdf: GENERAL_PDF,
    page: 105,
    ex: [
      {
        id: 'E6000', num: r`1`, prob: r`מהו אורך רדיוס המעגל?`, graph: unit,
        sols: one('E6000.a', r`לפי הציור`, r`הרדיוס הוא $1$: $OA=OD=1$`, r`המעגל עובר דרך הנקודה $D=(1,0)$ ודרך $(0,1)$, ומרכזו בראשית $O$. לכן הרדיוס $OD=OA=1$.`, ['L4.unitcircle'], [r`$$R=OD=OA=1$$`]),
      },
      {
        id: 'E6001', num: r`2`, prob: r`איך מכונה המעגל?`, graph: unit,
        sols: one('E6001.a', r`מעגל היחידה`, r`מעגל היחידה (המעגל הטריגונומטרי), משוואתו $x^2+y^2=1$`, r`מעגל שמרכזו בראשית ורדיוסו $1$ נקרא <b>מעגל היחידה</b>. כל נקודה $(x,y)$ עליו מקיימת $x^2+y^2=1$, והנקודה בזווית $\alpha$ היא $(\cos\alpha,\sin\alpha)$.`, ['L4.unitcircle'], [r`$$x^2+y^2=1$$`]),
      },
      {
        id: 'E6002', num: r`3`, prob: r`איזה קטע שווה ל־$\sin\alpha$?`, graph: unit,
        sols: sol('E6002.a', r`משולש $OCA$`, r`$\sin\alpha=AC$ (שיעור ה־$y$ של $A$)`, [
          { t: r`במשולש ישר־הזווית $OCA$ ($\angle C=90^\circ$) היתר הוא הרדיוס $OA=1$, והניצב שמול $\alpha$ הוא $AC$.`, refs: ['L4.rightdef'] },
          { t: r`לכן $\sin\alpha=\dfrac{AC}{OA}=\dfrac{AC}1=AC$: הסינוס הוא הגובה של $A$, כלומר שיעור ה־$y$ שלה.`, refs: ['L4.rightdef', 'L4.unitcircle'], why: r`כשהיתר הוא 1 היחס "מול חלקי יתר" הוא פשוט אורך הניצב שמול.` },
        ], [r`$$\sin\alpha=\frac{\text{מול}}{\text{יתר}}=\frac{AC}{OA}=\frac{AC}{1}=AC$$`]),
      },
      {
        id: 'E6003', num: r`4`, prob: r`איזה קטע שווה ל־$\cos\alpha$?`, graph: unit,
        sols: sol('E6003.a', r`משולש $OCA$`, r`$\cos\alpha=OC$ (שיעור ה־$x$ של $A$)`, [
          { t: r`באותו משולש $OCA$ הניצב שליד $\alpha$ הוא $OC$, והיתר $OA=1$.`, refs: ['L4.rightdef'] },
          { t: r`לכן $\cos\alpha=\dfrac{OC}{OA}=\dfrac{OC}1=OC$: הקוסינוס הוא שיעור ה־$x$ של $A$.`, refs: ['L4.rightdef', 'L4.unitcircle'] },
        ], [r`$$\cos\alpha=\frac{\text{ליד}}{\text{יתר}}=\frac{OC}{OA}=\frac{OC}{1}=OC$$`]),
      },
      {
        id: 'E6004', num: r`5`, prob: r`איזה קטע שווה ל־$\tan\alpha$?`, graph: unit,
        sols: sol('E6004.a', r`משולש $ODB$`, r`$\tan\alpha=BD$ (הגובה על המשיק $x=1$)`, [
          { t: r`הישר $BD$ משיק למעגל ב־$D=(1,0)$ ומאונך לציר $x$, ולכן המשולש $ODB$ ישר־זווית ב־$D$. הניצב שליד $\alpha$ הוא $OD=1$ (רדיוס), והניצב שמול הוא $BD$.`, refs: ['L4.tanperiod', 'L4.rightdef'] },
          { t: r`לכן $\tan\alpha=\dfrac{BD}{OD}=\dfrac{BD}1=BD$: הטנגנס הוא גובה נקודת החיתוך של הקרן עם המשיק $x=1$.`, refs: ['L4.rightdef', 'L4.tanperiod'], why: r`אפשר לראות זאת גם מדמיון המשולשים $OCA$ ו־$ODB$: $\tan\alpha=\tfrac{AC}{OC}=\tfrac{BD}{OD}=BD$.` },
        ], [r`$$\tan\alpha=\frac{\text{מול}}{\text{ליד}}=\frac{BD}{OD}=\frac{BD}{1}=BD$$`]),
      },
    ],
  },
  {
    id: 'G601',
    lesson: 'L4',
    homework: 'L4',
    title: r`הפוך מעלות לרדיאנים`,
    pdf: GENERAL_PDF,
    page: 107,
    ex: [
      {
        id: 'E6005', num: r`1`,
        prob: r`$15^\circ,\ 30^\circ,\ 45^\circ,\ 75^\circ,\ 150^\circ,\ 180^\circ,\ 210^\circ,\ 300^\circ,\ 450^\circ,\ 720^\circ,\ 2160^\circ,\ -40^\circ,\ -120^\circ,\ -135^\circ,\ -315^\circ$`,
        sols: sol('E6005.a', r`כפל ב־$\tfrac{\pi}{180}$`,
          r`$15^\circ=\tfrac{\pi}{12},\ 30^\circ=\tfrac{\pi}6,\ 45^\circ=\tfrac{\pi}4,\ 75^\circ=\tfrac{5\pi}{12},\ 150^\circ=\tfrac{5\pi}6,\ 180^\circ=\pi,\ 210^\circ=\tfrac{7\pi}6,\ 300^\circ=\tfrac{5\pi}3,\ 450^\circ=\tfrac{5\pi}2,\ 720^\circ=4\pi,\ 2160^\circ=12\pi,\ -40^\circ=-\tfrac{2\pi}9,\ -120^\circ=-\tfrac{2\pi}3,\ -135^\circ=-\tfrac{3\pi}4,\ -315^\circ=-\tfrac{7\pi}4$`,
          [
            { t: r`$180^\circ=\pi$, ולכן ממעלות לרדיאנים כופלים ב־$\tfrac{\pi}{180}$ ומצמצמים את השבר. למשל $15^\circ=15\cdot\tfrac{\pi}{180}=\tfrac{\pi}{12}$ ו־$75^\circ=\tfrac{75\pi}{180}=\tfrac{5\pi}{12}$.`, refs: ['L4.radians'] },
            { t: r`הזוויות המיוחדות ישר מהטבלה: $30^\circ=\tfrac\pi6$, $45^\circ=\tfrac\pi4$, $180^\circ=\pi$; וכפולות שלהן: $150^\circ=5\cdot30^\circ=\tfrac{5\pi}6$, $210^\circ=7\cdot30^\circ=\tfrac{7\pi}6$, $300^\circ=5\cdot60^\circ=\tfrac{5\pi}3$.`, refs: ['L4.radians', 'L4.table'] },
            { t: r`זוויות גדולות מסיבוב: $450^\circ=\tfrac{450\pi}{180}=\tfrac{5\pi}2$, $720^\circ=2\cdot360^\circ=4\pi$, $2160^\circ=6\cdot360^\circ=12\pi$.`, refs: ['L4.radians'] },
            { t: r`זוויות שליליות — אותו חישוב, הסימן נשאר: $-40^\circ=-\tfrac{40\pi}{180}=-\tfrac{2\pi}9$, $-120^\circ=-\tfrac{2\pi}3$, $-135^\circ=-\tfrac{3\pi}4$, $-315^\circ=-\tfrac{315\pi}{180}=-\tfrac{7\pi}4$.`, refs: ['L4.radians'] },
          ],
          [
            r`$$15^\circ=15\cdot\frac{\pi}{180}=\frac{\pi}{12},\qquad30^\circ=\frac{\pi}6,\qquad45^\circ=\frac{\pi}4$$`,
            r`$$75^\circ=\frac{75\pi}{180}=\frac{5\pi}{12},\qquad150^\circ=\frac{5\pi}6,\qquad180^\circ=\pi$$`,
            r`$$210^\circ=\frac{7\pi}6,\qquad300^\circ=\frac{5\pi}3,\qquad450^\circ=\frac{450\pi}{180}=\frac{5\pi}2$$`,
            r`$$720^\circ=4\pi,\qquad2160^\circ=12\pi,\qquad-40^\circ=-\frac{40\pi}{180}=-\frac{2\pi}9$$`,
            r`$$-120^\circ=-\frac{2\pi}3,\qquad-135^\circ=-\frac{3\pi}4,\qquad-315^\circ=-\frac{315\pi}{180}=-\frac{7\pi}4$$`,
          ]),
      },
    ],
  },
  {
    id: 'G602',
    lesson: 'L4',
    homework: 'L4',
    title: r`הפוך רדיאנים למעלות`,
    pdf: GENERAL_PDF,
    page: 107,
    ex: [
      {
        id: 'E6006', num: r`2`,
        prob: r`$\tfrac16\pi,\ \tfrac56\pi,\ \tfrac54\pi,\ \tfrac76\pi,\ \tfrac{13}6\pi,\ \tfrac7{12}\pi,\ \tfrac{11}4\pi,\ -\tfrac23\pi,\ -\tfrac74\pi,\ -\tfrac52\pi,\ -\tfrac{17}{12}\pi$`,
        sols: sol('E6006.a', r`מציבים $\pi=180^\circ$`,
          r`$\tfrac\pi6=30^\circ,\ \tfrac{5\pi}6=150^\circ,\ \tfrac{5\pi}4=225^\circ,\ \tfrac{7\pi}6=210^\circ,\ \tfrac{13\pi}6=390^\circ,\ \tfrac{7\pi}{12}=105^\circ,\ \tfrac{11\pi}4=495^\circ,\ -\tfrac{2\pi}3=-120^\circ,\ -\tfrac{7\pi}4=-315^\circ,\ -\tfrac{5\pi}2=-450^\circ,\ -\tfrac{17\pi}{12}=-255^\circ$`,
          [
            { t: r`מרדיאנים למעלות מציבים $\pi=180^\circ$: $\tfrac{k}{n}\pi=k\cdot\tfrac{180^\circ}{n}$. למשל $\tfrac16\pi=\tfrac{180^\circ}6=30^\circ$, $\tfrac56\pi=5\cdot30^\circ=150^\circ$, $\tfrac54\pi=5\cdot45^\circ=225^\circ$, $\tfrac76\pi=7\cdot30^\circ=210^\circ$.`, refs: ['L4.radians'] },
            { t: r`עם מכנה 12: $\tfrac{180^\circ}{12}=15^\circ$, ולכן $\tfrac7{12}\pi=7\cdot15^\circ=105^\circ$ ו־$-\tfrac{17}{12}\pi=-17\cdot15^\circ=-255^\circ$.`, refs: ['L4.radians'] },
            { t: r`זוויות גדולות מסיבוב או שליליות — אותו דבר: $\tfrac{13}6\pi=13\cdot30^\circ=390^\circ$, $\tfrac{11}4\pi=11\cdot45^\circ=495^\circ$, $-\tfrac23\pi=-2\cdot60^\circ=-120^\circ$, $-\tfrac74\pi=-7\cdot45^\circ=-315^\circ$, $-\tfrac52\pi=-5\cdot90^\circ=-450^\circ$.`, refs: ['L4.radians'] },
          ],
          [
            r`$$\frac16\pi=\frac{180^\circ}6=30^\circ,\qquad\frac56\pi=5\cdot30^\circ=150^\circ,\qquad\frac54\pi=5\cdot45^\circ=225^\circ$$`,
            r`$$\frac76\pi=7\cdot30^\circ=210^\circ,\qquad\frac{13}6\pi=13\cdot30^\circ=390^\circ,\qquad\frac7{12}\pi=7\cdot15^\circ=105^\circ$$`,
            r`$$\frac{11}4\pi=11\cdot45^\circ=495^\circ,\qquad-\frac23\pi=-2\cdot60^\circ=-120^\circ,\qquad-\frac74\pi=-7\cdot45^\circ=-315^\circ$$`,
            r`$$-\frac52\pi=-5\cdot90^\circ=-450^\circ,\qquad-\frac{17}{12}\pi=-17\cdot15^\circ=-255^\circ$$`,
          ]),
      },
    ],
  },
  {
    id: 'G603',
    lesson: 'L4',
    homework: 'L4',
    title: r`מלא את הטבלה`,
    pdf: GENERAL_PDF,
    page: 107,
    ex: [
      {
        id: 'E6007', num: r`3`,
        prob: r`לכל אחת מהזוויות $120^\circ,135^\circ,150^\circ,210^\circ,240^\circ,270^\circ,300^\circ,315^\circ,330^\circ$: $\alpha$ ברדיאנים, $\sin\alpha$, $\cos\alpha$, $\tan\alpha$.`,
        sols: sol('E6007.a', r`לפי הרבע ואז הטבלה`,
          r`<table class="signs"><tr><th>$\alpha^\circ$</th><th>$\alpha$ (rad)</th><th>$\sin\alpha$</th><th>$\cos\alpha$</th><th>$\tan\alpha$</th></tr><tr><td>$120^\circ$</td><td>$\tfrac{2\pi}3$</td><td>$\tfrac{\sqrt3}2$</td><td>$-\tfrac12$</td><td>$-\sqrt3$</td></tr><tr><td>$135^\circ$</td><td>$\tfrac{3\pi}4$</td><td>$\tfrac{\sqrt2}2$</td><td>$-\tfrac{\sqrt2}2$</td><td>$-1$</td></tr><tr><td>$150^\circ$</td><td>$\tfrac{5\pi}6$</td><td>$\tfrac12$</td><td>$-\tfrac{\sqrt3}2$</td><td>$-\tfrac1{\sqrt3}$</td></tr><tr><td>$210^\circ$</td><td>$\tfrac{7\pi}6$</td><td>$-\tfrac12$</td><td>$-\tfrac{\sqrt3}2$</td><td>$\tfrac1{\sqrt3}$</td></tr><tr><td>$240^\circ$</td><td>$\tfrac{4\pi}3$</td><td>$-\tfrac{\sqrt3}2$</td><td>$-\tfrac12$</td><td>$\sqrt3$</td></tr><tr><td>$270^\circ$</td><td>$\tfrac{3\pi}2$</td><td>$-1$</td><td>$0$</td><td>לא מוגדר</td></tr><tr><td>$300^\circ$</td><td>$\tfrac{5\pi}3$</td><td>$-\tfrac{\sqrt3}2$</td><td>$\tfrac12$</td><td>$-\sqrt3$</td></tr><tr><td>$315^\circ$</td><td>$\tfrac{7\pi}4$</td><td>$-\tfrac{\sqrt2}2$</td><td>$\tfrac{\sqrt2}2$</td><td>$-1$</td></tr><tr><td>$330^\circ$</td><td>$\tfrac{11\pi}6$</td><td>$-\tfrac12$</td><td>$\tfrac{\sqrt3}2$</td><td>$-\tfrac1{\sqrt3}$</td></tr></table>`,
          [
            { t: r`רדיאנים: כופלים ב־$\tfrac{\pi}{180}$. $120^\circ=\tfrac{2\pi}3$, $135^\circ=\tfrac{3\pi}4$, $150^\circ=\tfrac{5\pi}6$, $210^\circ=\tfrac{7\pi}6$, $240^\circ=\tfrac{4\pi}3$, $270^\circ=\tfrac{3\pi}2$, $300^\circ=\tfrac{5\pi}3$, $315^\circ=\tfrac{7\pi}4$, $330^\circ=\tfrac{11\pi}6$.`, refs: ['L4.radians'] },
            { t: r`<b>רבע שני</b> ($120^\circ,135^\circ,150^\circ$) כותבים כ־$180^\circ-\alpha$: הסינוס נשאר, הקוסינוס והטנגנס מחליפים סימן. למשל $120^\circ=180^\circ-60^\circ$: $\sin120^\circ=\sin60^\circ=\tfrac{\sqrt3}2$, $\cos120^\circ=-\cos60^\circ=-\tfrac12$, $\tan120^\circ=-\tan60^\circ=-\sqrt3$. באותה דרך $135^\circ=180^\circ-45^\circ$ ו־$150^\circ=180^\circ-30^\circ$.`, refs: ['L4.supp', 'L4.table'] },
            { t: r`<b>רבע שלישי</b> ($210^\circ,240^\circ$) כותבים כ־$180^\circ+\alpha$: הסינוס והקוסינוס שליליים, הטנגנס חיובי. למשל $210^\circ=180^\circ+30^\circ$: $\sin210^\circ=-\sin30^\circ=-\tfrac12$, $\cos210^\circ=-\cos30^\circ=-\tfrac{\sqrt3}2$, $\tan210^\circ=\tan30^\circ=\tfrac1{\sqrt3}$. וכך $240^\circ=180^\circ+60^\circ$.`, refs: ['L4.halfturn', 'L4.table'] },
            { t: r`$270^\circ=\tfrac{3\pi}2$ היא הנקודה $(0,-1)$ על מעגל היחידה: $\sin270^\circ=-1$, $\cos270^\circ=0$, והטנגנס $\tfrac{\sin}{\cos}=\tfrac{-1}0$ לא מוגדר.`, refs: ['L4.unitcircle', 'L4.tanratio'], why: r`בנקודות שעל הצירים לא כל ארבע הפונקציות מוגדרות.` },
            { t: r`<b>רבע רביעי</b> ($300^\circ,315^\circ,330^\circ$) כותבים כ־$360^\circ-\alpha$: הקוסינוס נשאר, הסינוס והטנגנס מחליפים סימן. למשל $300^\circ=360^\circ-60^\circ$: $\sin300^\circ=-\sin60^\circ=-\tfrac{\sqrt3}2$, $\cos300^\circ=\cos60^\circ=\tfrac12$, $\tan300^\circ=-\tan60^\circ=-\sqrt3$. וכך $315^\circ=360^\circ-45^\circ$ ו־$330^\circ=360^\circ-30^\circ$.`, refs: ['L4.negangle', 'L4.table'] },
            { t: r`בדיקת הסימנים לפי הרבע: II רק $\sin>0$, III רק $\tan>0$, IV רק $\cos>0$ — מתאים לטבלה.`, refs: ['L4.quadsign'] },
          ],
          [
            r`$$120^\circ=\frac{2\pi}3=180^\circ-60^\circ:\quad\sin=\frac{\sqrt3}2,\ \cos=-\frac12,\ \tan=-\sqrt3$$`,
            r`$$135^\circ=\frac{3\pi}4=180^\circ-45^\circ:\quad\sin=\frac{\sqrt2}2,\ \cos=-\frac{\sqrt2}2,\ \tan=-1$$`,
            r`$$150^\circ=\frac{5\pi}6=180^\circ-30^\circ:\quad\sin=\frac12,\ \cos=-\frac{\sqrt3}2,\ \tan=-\frac1{\sqrt3}$$`,
            r`$$210^\circ=\frac{7\pi}6=180^\circ+30^\circ:\quad\sin=-\frac12,\ \cos=-\frac{\sqrt3}2,\ \tan=\frac1{\sqrt3}$$`,
            r`$$240^\circ=\frac{4\pi}3=180^\circ+60^\circ:\quad\sin=-\frac{\sqrt3}2,\ \cos=-\frac12,\ \tan=\sqrt3$$`,
            r`$$270^\circ=\frac{3\pi}2:\quad\sin=-1,\ \cos=0,\ \tan\text{ לא מוגדר}$$`,
            r`$$300^\circ=\frac{5\pi}3=360^\circ-60^\circ:\quad\sin=-\frac{\sqrt3}2,\ \cos=\frac12,\ \tan=-\sqrt3$$`,
            r`$$315^\circ=\frac{7\pi}4=360^\circ-45^\circ:\quad\sin=-\frac{\sqrt2}2,\ \cos=\frac{\sqrt2}2,\ \tan=-1$$`,
            r`$$330^\circ=\frac{11\pi}6=360^\circ-30^\circ:\quad\sin=-\frac12,\ \cos=\frac{\sqrt3}2,\ \tan=-\frac1{\sqrt3}$$`,
          ]),
      },
    ],
  },
  {
    id: 'G604',
    lesson: 'L4',
    homework: 'L4',
    title: r`הוכח את הזהויות הבאות (ללא עזרת מחשב)`,
    pdf: GENERAL_PDF,
    page: 108,
    ex: [
      {
        id: 'E6008', num: r`4`, prob: r`$\tan\tfrac{7\pi}6\cdot\cos\tfrac{5\pi}6=\tan\tfrac{5\pi}6\cdot\cos\tfrac{11\pi}6$`,
        sols: sol('E6008.a', r`רדיאנים ואז הטבלה`, r`הזהות נכונה: שני האגפים שווים $-\tfrac12$`, [
          { t: r`מעבירים למעלות: $\tfrac{7\pi}6=210^\circ$, $\tfrac{5\pi}6=150^\circ$, $\tfrac{11\pi}6=330^\circ$.`, refs: ['L4.radians'] },
          { t: r`אגף שמאל: $\tan210^\circ=\tan(180^\circ+30^\circ)=\tan30^\circ=\tfrac1{\sqrt3}$ ו־$\cos150^\circ=\cos(180^\circ-30^\circ)=-\cos30^\circ=-\tfrac{\sqrt3}2$. המכפלה: $\tfrac1{\sqrt3}\cdot\left(-\tfrac{\sqrt3}2\right)=-\tfrac12$.`, refs: ['L4.halfturn', 'L4.supp', 'L4.table'] },
          { t: r`אגף ימין: $\tan150^\circ=-\tan30^\circ=-\tfrac1{\sqrt3}$ ו־$\cos330^\circ=\cos(360^\circ-30^\circ)=\cos30^\circ=\tfrac{\sqrt3}2$. המכפלה: $-\tfrac1{\sqrt3}\cdot\tfrac{\sqrt3}2=-\tfrac12$.`, refs: ['L4.supp', 'L4.negangle', 'L4.table'] },
          { t: r`שני האגפים שווים $-\tfrac12$, והזהות נכונה.`, refs: [] },
        ], [
          r`$$\tan210^\circ\cdot\cos150^\circ=\frac1{\sqrt3}\cdot\left(-\frac{\sqrt3}2\right)=-\frac12$$`,
          r`$$\tan150^\circ\cdot\cos330^\circ=-\frac1{\sqrt3}\cdot\frac{\sqrt3}2=-\frac12$$`,
        ]),
      },
      {
        id: 'E6009', num: r`5`, prob: r`$\tan\tfrac{3\pi}4\cdot\cos\tfrac{5\pi}6=\sin\tfrac{2\pi}3\cdot\tan\tfrac{5\pi}4$`,
        sols: sol('E6009.a', r`רדיאנים ואז הטבלה`, r`הזהות נכונה: שני האגפים שווים $\tfrac{\sqrt3}2$`, [
          { t: r`מעבירים למעלות: $\tfrac{3\pi}4=135^\circ$, $\tfrac{5\pi}6=150^\circ$, $\tfrac{2\pi}3=120^\circ$, $\tfrac{5\pi}4=225^\circ$.`, refs: ['L4.radians'] },
          { t: r`אגף שמאל: $\tan135^\circ=\tan(180^\circ-45^\circ)=-\tan45^\circ=-1$, $\cos150^\circ=-\cos30^\circ=-\tfrac{\sqrt3}2$. המכפלה: $(-1)\cdot\left(-\tfrac{\sqrt3}2\right)=\tfrac{\sqrt3}2$.`, refs: ['L4.supp', 'L4.table'] },
          { t: r`אגף ימין: $\sin120^\circ=\sin(180^\circ-60^\circ)=\sin60^\circ=\tfrac{\sqrt3}2$, $\tan225^\circ=\tan(180^\circ+45^\circ)=\tan45^\circ=1$. המכפלה: $\tfrac{\sqrt3}2$.`, refs: ['L4.supp', 'L4.halfturn', 'L4.table'] },
          { t: r`שני האגפים שווים $\tfrac{\sqrt3}2$.`, refs: [] },
        ], [
          r`$$\tan135^\circ\cdot\cos150^\circ=(-1)\cdot\left(-\frac{\sqrt3}2\right)=\frac{\sqrt3}2$$`,
          r`$$\sin120^\circ\cdot\tan225^\circ=\frac{\sqrt3}2\cdot1=\frac{\sqrt3}2$$`,
        ]),
      },
      {
        id: 'E6010', num: r`6`, prob: r`$4\cos\tfrac{5\pi}6\cdot\sin\tfrac{4\pi}3\cdot\tan\tfrac{5\pi}4+\sqrt6=0$`,
        sols: sol('E6010.a', r`רדיאנים ואז הטבלה`, r`כפי שמודפס הזהות <b>אינה</b> נכונה: אגף שמאל שווה $3+\sqrt6\ne0$. כנראה טעות דפוס — עם $\sin\tfrac{3\pi}4$ במקום $\sin\tfrac{4\pi}3$ מקבלים $-\sqrt6+\sqrt6=0$ והזהות מתקיימת`, [
          { t: r`מעבירים למעלות: $\tfrac{5\pi}6=150^\circ$, $\tfrac{4\pi}3=240^\circ$, $\tfrac{5\pi}4=225^\circ$.`, refs: ['L4.radians'] },
          { t: r`$\cos150^\circ=\cos(180^\circ-30^\circ)=-\tfrac{\sqrt3}2$; $\sin240^\circ=\sin(180^\circ+60^\circ)=-\sin60^\circ=-\tfrac{\sqrt3}2$; $\tan225^\circ=\tan(180^\circ+45^\circ)=1$.`, refs: ['L4.supp', 'L4.halfturn', 'L4.table'] },
          { t: r`מציבים: $4\cdot\left(-\tfrac{\sqrt3}2\right)\cdot\left(-\tfrac{\sqrt3}2\right)\cdot1+\sqrt6=4\cdot\tfrac34+\sqrt6=3+\sqrt6$, וזה לא $0$. הזהות כפי שהיא מודפסת אינה נכונה.`, refs: [], why: r`המכפלה של שני ערכים שליליים חיובית, ואין במכפלה גורם $\sqrt2$ שיכול לתת $\sqrt6$ — סימן לטעות בספר.` },
          { t: r`הגרסה הסבירה (החלפת הספרות $\tfrac43\to\tfrac34$): $\sin\tfrac{3\pi}4=\sin135^\circ=\sin45^\circ=\tfrac{\sqrt2}2$, ואז $4\cdot\left(-\tfrac{\sqrt3}2\right)\cdot\tfrac{\sqrt2}2\cdot1+\sqrt6=-\sqrt6+\sqrt6=0$.`, refs: ['L4.supp', 'L4.table'], why: r`$\tfrac{\sqrt3}2\cdot\tfrac{\sqrt2}2=\tfrac{\sqrt6}4$, וכפול 4 נותן $\sqrt6$.` },
        ], [
          r`$$4\cos150^\circ\cdot\sin240^\circ\cdot\tan225^\circ+\sqrt6=4\cdot\left(-\frac{\sqrt3}2\right)\cdot\left(-\frac{\sqrt3}2\right)\cdot1+\sqrt6=3+\sqrt6\ne0$$`,
          r`$$\text{עם }\sin\tfrac{3\pi}4:\quad4\cdot\left(-\frac{\sqrt3}2\right)\cdot\frac{\sqrt2}2\cdot1+\sqrt6=-\sqrt6+\sqrt6=0$$`,
        ]),
      },
      {
        id: 'E6011', num: r`7`, prob: r`$2\sin\tfrac{3\pi}4\cdot\cos\tfrac{7\pi}4+\tan\tfrac{\pi}4=2$`,
        sols: sol('E6011.a', r`רדיאנים ואז הטבלה`, r`הזהות נכונה: $1+1=2$`, [
          { t: r`מעבירים למעלות: $\tfrac{3\pi}4=135^\circ$, $\tfrac{7\pi}4=315^\circ$, $\tfrac\pi4=45^\circ$.`, refs: ['L4.radians'] },
          { t: r`$\sin135^\circ=\sin(180^\circ-45^\circ)=\sin45^\circ=\tfrac{\sqrt2}2$; $\cos315^\circ=\cos(360^\circ-45^\circ)=\cos45^\circ=\tfrac{\sqrt2}2$; $\tan45^\circ=1$.`, refs: ['L4.supp', 'L4.negangle', 'L4.table'] },
          { t: r`מציבים: $2\cdot\tfrac{\sqrt2}2\cdot\tfrac{\sqrt2}2+1=2\cdot\tfrac24+1=1+1=2$.`, refs: [] },
        ], [r`$$2\cdot\frac{\sqrt2}2\cdot\frac{\sqrt2}2+1=2\cdot\frac12+1=2$$`]),
      },
      {
        id: 'E6012', num: r`8`, prob: r`$\cos\tfrac{4\pi}3\cdot\cos\tfrac{5\pi}4=\cos\tfrac{7\pi}4\cdot\cos\tfrac{5\pi}3$`,
        sols: sol('E6012.a', r`רדיאנים ואז הטבלה`, r`הזהות נכונה: שני האגפים שווים $\tfrac{\sqrt2}4$`, [
          { t: r`מעבירים למעלות: $\tfrac{4\pi}3=240^\circ$, $\tfrac{5\pi}4=225^\circ$, $\tfrac{7\pi}4=315^\circ$, $\tfrac{5\pi}3=300^\circ$.`, refs: ['L4.radians'] },
          { t: r`אגף שמאל (רבע שלישי): $\cos240^\circ=-\cos60^\circ=-\tfrac12$, $\cos225^\circ=-\cos45^\circ=-\tfrac{\sqrt2}2$. המכפלה: $\left(-\tfrac12\right)\cdot\left(-\tfrac{\sqrt2}2\right)=\tfrac{\sqrt2}4$.`, refs: ['L4.halfturn', 'L4.table'] },
          { t: r`אגף ימין (רבע רביעי): $\cos315^\circ=\cos45^\circ=\tfrac{\sqrt2}2$, $\cos300^\circ=\cos60^\circ=\tfrac12$. המכפלה: $\tfrac{\sqrt2}4$.`, refs: ['L4.negangle', 'L4.table'] },
          { t: r`שני האגפים שווים $\tfrac{\sqrt2}4$.`, refs: [] },
        ], [
          r`$$\cos240^\circ\cdot\cos225^\circ=\left(-\frac12\right)\cdot\left(-\frac{\sqrt2}2\right)=\frac{\sqrt2}4$$`,
          r`$$\cos315^\circ\cdot\cos300^\circ=\frac{\sqrt2}2\cdot\frac12=\frac{\sqrt2}4$$`,
        ]),
      },
      {
        id: 'E6013', num: r`9`, prob: r`$\cos150^\circ\cdot\tan225^\circ\cdot\cos210^\circ=\tfrac34$`,
        sols: sol('E6013.a', r`לפי הרבע ואז הטבלה`, r`הזהות נכונה: $\left(-\tfrac{\sqrt3}2\right)\cdot1\cdot\left(-\tfrac{\sqrt3}2\right)=\tfrac34$`, [
          { t: r`$\cos150^\circ=\cos(180^\circ-30^\circ)=-\cos30^\circ=-\tfrac{\sqrt3}2$.`, refs: ['L4.supp', 'L4.table'] },
          { t: r`$\tan225^\circ=\tan(180^\circ+45^\circ)=\tan45^\circ=1$ ו־$\cos210^\circ=\cos(180^\circ+30^\circ)=-\cos30^\circ=-\tfrac{\sqrt3}2$.`, refs: ['L4.halfturn', 'L4.table'] },
          { t: r`מציבים: $\left(-\tfrac{\sqrt3}2\right)\cdot1\cdot\left(-\tfrac{\sqrt3}2\right)=\tfrac34$.`, refs: [] },
        ], [r`$$\left(-\frac{\sqrt3}2\right)\cdot1\cdot\left(-\frac{\sqrt3}2\right)=\frac34$$`]),
      },
      {
        id: 'E6014', num: r`10`, prob: r`$\cos315^\circ\cdot\cos300^\circ=\cos240^\circ\cdot\cos225^\circ$`,
        sols: sol('E6014.a', r`לפי הרבע ואז הטבלה`, r`הזהות נכונה: שני האגפים שווים $\tfrac{\sqrt2}4$`, [
          { t: r`אגף שמאל, רבע רביעי: $\cos315^\circ=\cos(360^\circ-45^\circ)=\tfrac{\sqrt2}2$, $\cos300^\circ=\cos(360^\circ-60^\circ)=\tfrac12$. המכפלה $\tfrac{\sqrt2}4$.`, refs: ['L4.negangle', 'L4.table'] },
          { t: r`אגף ימין, רבע שלישי: $\cos240^\circ=\cos(180^\circ+60^\circ)=-\tfrac12$, $\cos225^\circ=\cos(180^\circ+45^\circ)=-\tfrac{\sqrt2}2$. המכפלה $\left(-\tfrac12\right)\left(-\tfrac{\sqrt2}2\right)=\tfrac{\sqrt2}4$.`, refs: ['L4.halfturn', 'L4.table'] },
          { t: r`שני האגפים שווים $\tfrac{\sqrt2}4$.`, refs: [] },
        ], [
          r`$$\cos315^\circ\cdot\cos300^\circ=\frac{\sqrt2}2\cdot\frac12=\frac{\sqrt2}4$$`,
          r`$$\cos240^\circ\cdot\cos225^\circ=\left(-\frac12\right)\cdot\left(-\frac{\sqrt2}2\right)=\frac{\sqrt2}4$$`,
        ]),
      },
      {
        id: 'E6015', num: r`11`, prob: r`$2\tan300^\circ\cdot\sin120^\circ+3=0$`,
        sols: sol('E6015.a', r`לפי הרבע ואז הטבלה`, r`הזהות נכונה: $-3+3=0$`, [
          { t: r`$\tan300^\circ=\tan(360^\circ-60^\circ)=-\tan60^\circ=-\sqrt3$.`, refs: ['L4.negangle', 'L4.table'] },
          { t: r`$\sin120^\circ=\sin(180^\circ-60^\circ)=\sin60^\circ=\tfrac{\sqrt3}2$.`, refs: ['L4.supp', 'L4.table'] },
          { t: r`מציבים: $2\cdot(-\sqrt3)\cdot\tfrac{\sqrt3}2+3=-3+3=0$.`, refs: [] },
        ], [r`$$2\cdot(-\sqrt3)\cdot\frac{\sqrt3}2+3=-3+3=0$$`]),
      },
      {
        id: 'E6016', num: r`12`, prob: r`$\sin120^\circ\cdot\cos30^\circ+\sin150^\circ\cdot\cos60^\circ=1$`,
        sols: sol('E6016.a', r`לפי הרבע ואז הטבלה`, r`הזהות נכונה: $\tfrac34+\tfrac14=1$`, [
          { t: r`$\sin120^\circ=\sin60^\circ=\tfrac{\sqrt3}2$ ו־$\sin150^\circ=\sin30^\circ=\tfrac12$ (רבע שני, $180^\circ-\alpha$).`, refs: ['L4.supp', 'L4.table'] },
          { t: r`מהטבלה $\cos30^\circ=\tfrac{\sqrt3}2$, $\cos60^\circ=\tfrac12$. מציבים: $\tfrac{\sqrt3}2\cdot\tfrac{\sqrt3}2+\tfrac12\cdot\tfrac12=\tfrac34+\tfrac14=1$.`, refs: ['L4.table'] },
        ], [r`$$\frac{\sqrt3}2\cdot\frac{\sqrt3}2+\frac12\cdot\frac12=\frac34+\frac14=1$$`]),
      },
      {
        id: 'E6017', num: r`13`, prob: r`$\left(\sin135^\circ\cdot\cot240^\circ+\cos225^\circ\cdot\tan330^\circ\right)^2=\tfrac23$`,
        sols: sol('E6017.a', r`לפי הרבע ואז הטבלה`, r`הזהות נכונה: הסוגריים שווים $\tfrac{\sqrt2}{\sqrt3}$, ובריבוע $\tfrac23$`, [
          { t: r`$\sin135^\circ=\sin(180^\circ-45^\circ)=\tfrac{\sqrt2}2$; $\cot240^\circ=\cot(180^\circ+60^\circ)=\cot60^\circ=\tfrac1{\sqrt3}$. המכפלה הראשונה: $\tfrac{\sqrt2}2\cdot\tfrac1{\sqrt3}=\tfrac{\sqrt2}{2\sqrt3}$.`, refs: ['L4.supp', 'L4.halfturn', 'L4.table'] },
          { t: r`$\cos225^\circ=\cos(180^\circ+45^\circ)=-\tfrac{\sqrt2}2$; $\tan330^\circ=\tan(360^\circ-30^\circ)=-\tan30^\circ=-\tfrac1{\sqrt3}$. המכפלה השנייה: $\left(-\tfrac{\sqrt2}2\right)\cdot\left(-\tfrac1{\sqrt3}\right)=\tfrac{\sqrt2}{2\sqrt3}$.`, refs: ['L4.halfturn', 'L4.negangle', 'L4.table'] },
          { t: r`הסכום: $\tfrac{\sqrt2}{2\sqrt3}+\tfrac{\sqrt2}{2\sqrt3}=\tfrac{\sqrt2}{\sqrt3}$, ובריבוע $\left(\tfrac{\sqrt2}{\sqrt3}\right)^2=\tfrac23$.`, refs: ['H.root'] },
        ], [
          r`$$\frac{\sqrt2}2\cdot\frac1{\sqrt3}+\left(-\frac{\sqrt2}2\right)\cdot\left(-\frac1{\sqrt3}\right)=\frac{\sqrt2}{2\sqrt3}+\frac{\sqrt2}{2\sqrt3}=\frac{\sqrt2}{\sqrt3}$$`,
          r`$$\left(\frac{\sqrt2}{\sqrt3}\right)^2=\frac23$$`,
        ]),
      },
      {
        id: 'E6018', num: r`14`, prob: r`$\sin^2120^\circ\cdot\cot^2120^\circ-\cos^2240^\circ\cdot\tan^2240^\circ=-\tfrac12$`,
        sols: sol('E6018.a', r`לפי הרבע ואז הטבלה`, r`הזהות נכונה: $\tfrac14-\tfrac34=-\tfrac12$`, [
          { t: r`רבע שני: $\sin120^\circ=\sin60^\circ=\tfrac{\sqrt3}2$, $\cot120^\circ=-\cot60^\circ=-\tfrac1{\sqrt3}$. בריבוע: $\sin^2120^\circ\cdot\cot^2120^\circ=\tfrac34\cdot\tfrac13=\tfrac14$.`, refs: ['L4.supp', 'L4.table'], why: r`קיצור: $\sin^2\alpha\cdot\cot^2\alpha=\sin^2\alpha\cdot\tfrac{\cos^2\alpha}{\sin^2\alpha}=\cos^2\alpha$, ואכן $\cos^2120^\circ=\tfrac14$.` },
          { t: r`רבע שלישי: $\cos240^\circ=-\cos60^\circ=-\tfrac12$, $\tan240^\circ=\tan60^\circ=\sqrt3$. בריבוע: $\cos^2240^\circ\cdot\tan^2240^\circ=\tfrac14\cdot3=\tfrac34$.`, refs: ['L4.halfturn', 'L4.table'], why: r`וגם כאן $\cos^2\alpha\cdot\tan^2\alpha=\sin^2\alpha$, ואכן $\sin^2240^\circ=\tfrac34$.` },
          { t: r`ההפרש: $\tfrac14-\tfrac34=-\tfrac12$.`, refs: [] },
        ], [
          r`$$\left(\frac{\sqrt3}2\right)^2\cdot\left(-\frac1{\sqrt3}\right)^2-\left(-\frac12\right)^2\cdot\left(\sqrt3\right)^2=\frac34\cdot\frac13-\frac14\cdot3=\frac14-\frac34=-\frac12$$`,
        ]),
      },
      {
        id: 'E6019', num: r`15`, prob: r`$\left(\tan225^\circ+\sin45^\circ\right)\cdot\left(\tan45^\circ+\sin225^\circ\right)=\tfrac12$`,
        sols: sol('E6019.a', r`הפרש ריבועים`, r`הזהות נכונה: $\left(1+\tfrac{\sqrt2}2\right)\left(1-\tfrac{\sqrt2}2\right)=1-\tfrac12=\tfrac12$`, [
          { t: r`$\tan225^\circ=\tan(180^\circ+45^\circ)=\tan45^\circ=1$ ו־$\sin225^\circ=\sin(180^\circ+45^\circ)=-\sin45^\circ=-\tfrac{\sqrt2}2$; מהטבלה $\tan45^\circ=1$, $\sin45^\circ=\tfrac{\sqrt2}2$.`, refs: ['L4.halfturn', 'L4.table'] },
          { t: r`מציבים: $\left(1+\tfrac{\sqrt2}2\right)\cdot\left(1-\tfrac{\sqrt2}2\right)$ — הפרש ריבועים: $1-\left(\tfrac{\sqrt2}2\right)^2=1-\tfrac24=\tfrac12$.`, refs: ['H.diffsq'] },
        ], [r`$$\left(1+\frac{\sqrt2}2\right)\left(1-\frac{\sqrt2}2\right)=1-\frac24=\frac12$$`]),
      },
      {
        id: 'E6020', num: r`16`, prob: r`$\dfrac{\cot120^\circ\cdot\tan60^\circ\cdot\tan225^\circ}{\cot30^\circ\cdot\cot135^\circ\cdot\tan210^\circ}=1$`,
        sols: sol('E6020.a', r`לפי הרבע ואז הטבלה`, r`הזהות נכונה: $\tfrac{-1}{-1}=1$`, [
          { t: r`מונה: $\cot120^\circ=\cot(180^\circ-60^\circ)=-\cot60^\circ=-\tfrac1{\sqrt3}$, $\tan60^\circ=\sqrt3$, $\tan225^\circ=\tan(180^\circ+45^\circ)=1$. המכפלה: $-\tfrac1{\sqrt3}\cdot\sqrt3\cdot1=-1$.`, refs: ['L4.supp', 'L4.halfturn', 'L4.table'] },
          { t: r`מכנה: $\cot30^\circ=\sqrt3$, $\cot135^\circ=\cot(180^\circ-45^\circ)=-\cot45^\circ=-1$, $\tan210^\circ=\tan(180^\circ+30^\circ)=\tan30^\circ=\tfrac1{\sqrt3}$. המכפלה: $\sqrt3\cdot(-1)\cdot\tfrac1{\sqrt3}=-1$.`, refs: ['L4.supp', 'L4.halfturn', 'L4.table'] },
          { t: r`המנה: $\tfrac{-1}{-1}=1$.`, refs: [] },
        ], [
          r`$$\frac{\left(-\frac1{\sqrt3}\right)\cdot\sqrt3\cdot1}{\sqrt3\cdot(-1)\cdot\frac1{\sqrt3}}=\frac{-1}{-1}=1$$`,
        ]),
      },
      {
        id: 'E6021', num: r`17`, prob: r`$5\tan30^\circ+\tfrac23\sin240^\circ+\tfrac23\cos150^\circ=\sqrt3$`,
        sols: sol('E6021.a', r`לפי הרבע ואז הטבלה`, r`הזהות נכונה: $\tfrac{5\sqrt3}3-\tfrac{\sqrt3}3-\tfrac{\sqrt3}3=\sqrt3$`, [
          { t: r`$\tan30^\circ=\tfrac1{\sqrt3}=\tfrac{\sqrt3}3$, ולכן $5\tan30^\circ=\tfrac{5\sqrt3}3$.`, refs: ['L4.table', 'H.root'] },
          { t: r`$\sin240^\circ=\sin(180^\circ+60^\circ)=-\tfrac{\sqrt3}2$ ו־$\cos150^\circ=\cos(180^\circ-30^\circ)=-\tfrac{\sqrt3}2$. כל אחד כפול $\tfrac23$: $\tfrac23\cdot\left(-\tfrac{\sqrt3}2\right)=-\tfrac{\sqrt3}3$.`, refs: ['L4.halfturn', 'L4.supp', 'L4.table'] },
          { t: r`הסכום: $\tfrac{5\sqrt3}3-\tfrac{\sqrt3}3-\tfrac{\sqrt3}3=\tfrac{3\sqrt3}3=\sqrt3$.`, refs: [] },
        ], [r`$$\frac{5\sqrt3}3+\frac23\cdot\left(-\frac{\sqrt3}2\right)+\frac23\cdot\left(-\frac{\sqrt3}2\right)=\frac{5\sqrt3-\sqrt3-\sqrt3}3=\sqrt3$$`]),
      },
      {
        id: 'E6022', num: r`18`, prob: r`$\dfrac1{\tan210^\circ}-\dfrac{\cos120^\circ}{1+\sin60^\circ}=2$`,
        sols: sol('E6022.a', r`הטבלה וצמצום שורש`, r`הזהות נכונה: $\sqrt3+(2-\sqrt3)=2$`, [
          { t: r`$\dfrac1{\tan210^\circ}=\cot210^\circ=\cot(180^\circ+30^\circ)=\cot30^\circ=\sqrt3$.`, refs: ['L4.tanratio', 'L4.halfturn', 'L4.table'] },
          { t: r`$\cos120^\circ=\cos(180^\circ-60^\circ)=-\tfrac12$ ו־$\sin60^\circ=\tfrac{\sqrt3}2$, ולכן $-\dfrac{\cos120^\circ}{1+\sin60^\circ}=\dfrac{\tfrac12}{1+\tfrac{\sqrt3}2}=\dfrac{\tfrac12}{\tfrac{2+\sqrt3}2}=\dfrac1{2+\sqrt3}$.`, refs: ['L4.supp', 'L4.table'] },
          { t: r`מצמצמים את השורש במכנה: $\dfrac1{2+\sqrt3}\cdot\dfrac{2-\sqrt3}{2-\sqrt3}=\dfrac{2-\sqrt3}{4-3}=2-\sqrt3$.`, refs: ['H.diffsq'], why: r`כופלים בצמוד $2-\sqrt3$; במכנה מתקבל הפרש ריבועים $2^2-(\sqrt3)^2=1$.` },
          { t: r`הסכום: $\sqrt3+2-\sqrt3=2$.`, refs: [] },
        ], [
          r`$$\frac1{\tan210^\circ}=\cot30^\circ=\sqrt3$$`,
          r`$$-\frac{\cos120^\circ}{1+\sin60^\circ}=\frac{\frac12}{\frac{2+\sqrt3}2}=\frac1{2+\sqrt3}=\frac{2-\sqrt3}{4-3}=2-\sqrt3$$`,
          r`$$\sqrt3+2-\sqrt3=2$$`,
        ]),
      },
    ],
  },
  {
    id: 'G605',
    lesson: 'L4',
    homework: 'L4',
    title: r`חשב את ערכי הפונקציות הטריגונומטריות האחרות, אם נתון`,
    pdf: GENERAL_PDF,
    page: 108,
    ex: [
      {
        id: 'E6023', num: r`19`, prob: r`$\sin\alpha=-\tfrac8{17},\qquad180^\circ<\alpha<270^\circ$`,
        sols: sol('E6023.a', r`הזהות הפיתגורית`, r`$\cos\alpha=-\tfrac{15}{17},\ \tan\alpha=\tfrac8{15},\ \cot\alpha=\tfrac{15}8$`, [
          { t: r`מהזהות הפיתגורית: $\cos^2\alpha=1-\sin^2\alpha=1-\tfrac{64}{289}=\tfrac{225}{289}$, ולכן $\cos\alpha=\pm\tfrac{15}{17}$.`, refs: ['L4.pyth', 'L4.findothers'] },
          { t: r`$\alpha$ ברבע השלישי, ושם הקוסינוס שלילי: $\cos\alpha=-\tfrac{15}{17}$.`, refs: ['L4.quadsign'] },
          { t: r`$\tan\alpha=\dfrac{\sin\alpha}{\cos\alpha}=\dfrac{-\tfrac8{17}}{-\tfrac{15}{17}}=\tfrac8{15}$ (חיובי ברבע השלישי, כצפוי), ו־$\cot\alpha=\dfrac1{\tan\alpha}=\tfrac{15}8$.`, refs: ['L4.tanratio', 'L4.findothers'] },
        ], [
          r`$$\cos^2\alpha=1-\left(-\frac8{17}\right)^2=\frac{225}{289}\;\Rightarrow\;\cos\alpha=-\frac{15}{17}\quad(\text{III})$$`,
          r`$$\tan\alpha=\frac{-\frac8{17}}{-\frac{15}{17}}=\frac8{15},\qquad\cot\alpha=\frac{15}8$$`,
        ]),
      },
      {
        id: 'E6024', num: r`20`, prob: r`$\cos\alpha=-\tfrac{11}{14},\qquad90^\circ<\alpha<180^\circ$`,
        sols: sol('E6024.a', r`הזהות הפיתגורית`, r`$\sin\alpha=\tfrac{5\sqrt3}{14},\ \tan\alpha=-\tfrac{5\sqrt3}{11},\ \cot\alpha=-\tfrac{11}{5\sqrt3}=-\tfrac{11\sqrt3}{15}$`, [
          { t: r`$\sin^2\alpha=1-\cos^2\alpha=1-\tfrac{121}{196}=\tfrac{75}{196}$, ולכן $\sin\alpha=\pm\tfrac{\sqrt{75}}{14}=\pm\tfrac{5\sqrt3}{14}$.`, refs: ['L4.pyth', 'L4.findothers', 'H.root'], why: r`$\sqrt{75}=\sqrt{25\cdot3}=5\sqrt3$.` },
          { t: r`ברבע השני הסינוס חיובי: $\sin\alpha=\tfrac{5\sqrt3}{14}$.`, refs: ['L4.quadsign'] },
          { t: r`$\tan\alpha=\dfrac{\sin\alpha}{\cos\alpha}=\dfrac{\tfrac{5\sqrt3}{14}}{-\tfrac{11}{14}}=-\tfrac{5\sqrt3}{11}$, ו־$\cot\alpha=\dfrac1{\tan\alpha}=-\tfrac{11}{5\sqrt3}=-\tfrac{11\sqrt3}{15}$.`, refs: ['L4.tanratio', 'L4.findothers', 'H.root'] },
        ], [
          r`$$\sin^2\alpha=1-\left(-\frac{11}{14}\right)^2=\frac{75}{196}\;\Rightarrow\;\sin\alpha=\frac{5\sqrt3}{14}\quad(\text{II})$$`,
          r`$$\tan\alpha=\frac{\frac{5\sqrt3}{14}}{-\frac{11}{14}}=-\frac{5\sqrt3}{11},\qquad\cot\alpha=-\frac{11}{5\sqrt3}=-\frac{11\sqrt3}{15}$$`,
        ]),
      },
      {
        id: 'E6025', num: r`21`, prob: r`$\tan\alpha=-3,\qquad270^\circ<\alpha<360^\circ$`,
        sols: sol('E6025.a', r`$1+\tan^2\alpha=\tfrac1{\cos^2\alpha}$`, r`$\cos\alpha=\tfrac1{\sqrt{10}},\ \sin\alpha=-\tfrac3{\sqrt{10}},\ \cot\alpha=-\tfrac13$`, [
          { t: r`מהטנגנס לקוסינוס: $1+\tan^2\alpha=\dfrac1{\cos^2\alpha}$, כלומר $1+9=\dfrac1{\cos^2\alpha}$, ולכן $\cos^2\alpha=\tfrac1{10}$ ו־$\cos\alpha=\pm\tfrac1{\sqrt{10}}$.`, refs: ['L4.tansq', 'L4.findothers'] },
          { t: r`ברבע הרביעי הקוסינוס חיובי: $\cos\alpha=\tfrac1{\sqrt{10}}$.`, refs: ['L4.quadsign'] },
          { t: r`$\sin\alpha=\cos\alpha\cdot\tan\alpha=\tfrac1{\sqrt{10}}\cdot(-3)=-\tfrac3{\sqrt{10}}$ (שלילי ברבע הרביעי, כצפוי), ו־$\cot\alpha=\dfrac1{\tan\alpha}=-\tfrac13$.`, refs: ['L4.tanratio', 'L4.findothers'] },
        ], [
          r`$$1+(-3)^2=\frac1{\cos^2\alpha}\;\Rightarrow\;\cos^2\alpha=\frac1{10}\;\Rightarrow\;\cos\alpha=\frac1{\sqrt{10}}\quad(\text{IV})$$`,
          r`$$\sin\alpha=\cos\alpha\cdot\tan\alpha=-\frac3{\sqrt{10}},\qquad\cot\alpha=-\frac13$$`,
        ]),
      },
      {
        id: 'E6026', num: r`22`, prob: r`$\cot\alpha=2,\qquad180^\circ<\alpha<270^\circ$`,
        sols: sol('E6026.a', r`$1+\tan^2\alpha=\tfrac1{\cos^2\alpha}$`, r`$\tan\alpha=\tfrac12,\ \cos\alpha=-\tfrac2{\sqrt5},\ \sin\alpha=-\tfrac1{\sqrt5}$`, [
          { t: r`$\tan\alpha=\dfrac1{\cot\alpha}=\tfrac12$.`, refs: ['L4.tanratio'] },
          { t: r`$1+\tan^2\alpha=\dfrac1{\cos^2\alpha}$: $1+\tfrac14=\tfrac54=\dfrac1{\cos^2\alpha}$, ולכן $\cos^2\alpha=\tfrac45$ ו־$\cos\alpha=\pm\tfrac2{\sqrt5}$.`, refs: ['L4.tansq', 'L4.findothers'], why: r`אפשר גם $1+\cot^2\alpha=\tfrac1{\sin^2\alpha}$: $1+4=5$, $\sin^2\alpha=\tfrac15$.` },
          { t: r`ברבע השלישי הקוסינוס שלילי: $\cos\alpha=-\tfrac2{\sqrt5}$.`, refs: ['L4.quadsign'] },
          { t: r`$\sin\alpha=\cos\alpha\cdot\tan\alpha=-\tfrac2{\sqrt5}\cdot\tfrac12=-\tfrac1{\sqrt5}$ (שלילי ברבע השלישי, כצפוי).`, refs: ['L4.tanratio', 'L4.findothers'] },
        ], [
          r`$$\tan\alpha=\frac12,\qquad1+\frac14=\frac1{\cos^2\alpha}\;\Rightarrow\;\cos^2\alpha=\frac45\;\Rightarrow\;\cos\alpha=-\frac2{\sqrt5}\quad(\text{III})$$`,
          r`$$\sin\alpha=\cos\alpha\cdot\tan\alpha=-\frac2{\sqrt5}\cdot\frac12=-\frac1{\sqrt5}$$`,
        ]),
      },
      {
        id: 'E6027', num: r`23`, prob: r`$\sin\alpha=\tfrac7{25},\qquad90^\circ<\alpha<180^\circ$`,
        sols: sol('E6027.a', r`הזהות הפיתגורית`, r`$\cos\alpha=-\tfrac{24}{25},\ \tan\alpha=-\tfrac7{24},\ \cot\alpha=-\tfrac{24}7$`, [
          { t: r`$\cos^2\alpha=1-\sin^2\alpha=1-\tfrac{49}{625}=\tfrac{576}{625}$, ולכן $\cos\alpha=\pm\tfrac{24}{25}$.`, refs: ['L4.pyth', 'L4.findothers'] },
          { t: r`ברבע השני הקוסינוס שלילי: $\cos\alpha=-\tfrac{24}{25}$.`, refs: ['L4.quadsign'] },
          { t: r`$\tan\alpha=\dfrac{\sin\alpha}{\cos\alpha}=\dfrac{\tfrac7{25}}{-\tfrac{24}{25}}=-\tfrac7{24}$, ו־$\cot\alpha=\dfrac1{\tan\alpha}=-\tfrac{24}7$.`, refs: ['L4.tanratio', 'L4.findothers'] },
        ], [
          r`$$\cos^2\alpha=1-\left(\frac7{25}\right)^2=\frac{576}{625}\;\Rightarrow\;\cos\alpha=-\frac{24}{25}\quad(\text{II})$$`,
          r`$$\tan\alpha=\frac{\frac7{25}}{-\frac{24}{25}}=-\frac7{24},\qquad\cot\alpha=-\frac{24}7$$`,
        ]),
      },
    ],
  },
];

/* ---------- pages 109–110 ---------- */

const step = (t: string, refs: string[], why?: string): Step => ({ t, refs, ...(why ? { why } : {}) });

/** A proof of an identity: one solution, its answer "the identity holds" plus the key equality. */
const proof = (id: string, num: string, prob: string, label: string, key: string, steps: Step[], math: string[]): Exercise => ({
  id,
  num,
  prob,
  sols: [{ id: `${id}.a`, kind: 'L4', label, answer: r`הזהות נכונה: ${key}`, steps, math }],
});

/**
 * General booklet, chapter 14 (trigonometry), pages 109–110: "הוכח את הזהויות הבאות", identities 1–25,
 * assigned at lesson 4. Ids: G606–G607, E6028–E6052. From chapter 14 on the printed page is the PDF page.
 */
const trigIdentities: ExerciseGroup[] = [
  {
    id: 'G606',
    lesson: 'L4',
    homework: 'L4',
    title: r`הוכח את הזהויות הבאות`,
    pdf: GENERAL_PDF,
    page: 109,
    ex: [
      proof('E6028', r`1`, r`$(1+\tan^2\alpha)\cdot(1-\sin^2\alpha)=1$`, r`שתי הזהויות היסודיות`, r`$\tfrac1{\cos^2\alpha}\cdot\cos^2\alpha=1$`, [
        step(r`הגורם הראשון: $1+\tan^2\alpha=\tfrac1{\cos^2\alpha}$.`, ['L4.tansq']),
        step(r`הגורם השני: $1-\sin^2\alpha=\cos^2\alpha$.`, ['L4.pyth']),
        step(r`המכפלה: $\tfrac1{\cos^2\alpha}\cdot\cos^2\alpha=1$, וזה האגף הימני.`, []),
      ], [
        r`$$(1+\tan^2\alpha)(1-\sin^2\alpha)=\frac1{\cos^2\alpha}\cdot\cos^2\alpha=1$$`,
      ]),
      proof('E6029', r`2`, r`$\dfrac{\cos\alpha}{1+\sin\alpha}+\tan\alpha=\dfrac1{\cos\alpha}$`, r`מכנה משותף`, r`$\tfrac{1+\sin\alpha}{\cos\alpha(1+\sin\alpha)}=\tfrac1{\cos\alpha}$`, [
        step(r`באגף השמאלי מחליפים את הטנגנס: $\tan\alpha=\tfrac{\sin\alpha}{\cos\alpha}$.`, ['L4.tanratio']),
        step(r`מכנה משותף $\cos\alpha(1+\sin\alpha)$: המונה הוא $\cos\alpha\cdot\cos\alpha+\sin\alpha(1+\sin\alpha)=\cos^2\alpha+\sin\alpha+\sin^2\alpha$.`, []),
        step(r`$\cos^2\alpha+\sin^2\alpha=1$, ולכן המונה הוא $1+\sin\alpha$.`, ['L4.pyth']),
        step(r`מצמצמים ב־$1+\sin\alpha$ ונשאר $\tfrac1{\cos\alpha}$ — האגף הימני.`, [], r`הצמצום מותר: $1+\sin\alpha\ne0$ וגם $\cos\alpha\ne0$, אחרת האגף השמאלי לא מוגדר מלכתחילה.`),
      ], [
        r`$$\frac{\cos\alpha}{1+\sin\alpha}+\frac{\sin\alpha}{\cos\alpha}=\frac{\cos^2\alpha+\sin\alpha+\sin^2\alpha}{\cos\alpha(1+\sin\alpha)}$$`,
        r`$$=\frac{1+\sin\alpha}{\cos\alpha(1+\sin\alpha)}=\frac1{\cos\alpha}$$`,
      ]),
      proof('E6030', r`3`, r`$\cos^4\alpha-\sin^4\alpha=\cos^2\alpha-\sin^2\alpha$`, r`הפרש ריבועים`, r`$(\cos^2\alpha-\sin^2\alpha)\cdot1$`, [
        step(r`$\cos^4\alpha-\sin^4\alpha$ הוא הפרש ריבועים של $\cos^2\alpha$ ו־$\sin^2\alpha$: $(\cos^2\alpha-\sin^2\alpha)(\cos^2\alpha+\sin^2\alpha)$.`, ['H.diffsq'], r`$\cos^4\alpha=(\cos^2\alpha)^2$.`),
        step(r`הגורם השני הוא $1$, ונשאר $\cos^2\alpha-\sin^2\alpha$.`, ['L4.pyth']),
      ], [
        r`$$\cos^4\alpha-\sin^4\alpha=(\cos^2\alpha-\sin^2\alpha)(\cos^2\alpha+\sin^2\alpha)=(\cos^2\alpha-\sin^2\alpha)\cdot1$$`,
      ]),
      proof('E6031', r`4`, r`$(1+\cos\alpha)\cdot(1+\sin\alpha)=(\tan\alpha+\sin\alpha)\cdot(\cot\alpha+\cos\alpha)$`, r`הצבה סינוס וקוסינוס`, r`$\tfrac{\sin\alpha(1+\cos\alpha)}{\cos\alpha}\cdot\tfrac{\cos\alpha(1+\sin\alpha)}{\sin\alpha}=(1+\cos\alpha)(1+\sin\alpha)$`, [
        step(r`עובדים על האגף הימני: $\tan\alpha=\tfrac{\sin\alpha}{\cos\alpha}$, $\cot\alpha=\tfrac{\cos\alpha}{\sin\alpha}$.`, ['L4.tanratio']),
        step(r`בגורם הראשון מכנה משותף $\cos\alpha$: $\tfrac{\sin\alpha+\sin\alpha\cos\alpha}{\cos\alpha}=\tfrac{\sin\alpha(1+\cos\alpha)}{\cos\alpha}$.`, []),
        step(r`בגורם השני מכנה משותף $\sin\alpha$: $\tfrac{\cos\alpha+\cos\alpha\sin\alpha}{\sin\alpha}=\tfrac{\cos\alpha(1+\sin\alpha)}{\sin\alpha}$.`, []),
        step(r`במכפלה $\sin\alpha$ ו־$\cos\alpha$ מצטמצמים ונשאר $(1+\cos\alpha)(1+\sin\alpha)$ — האגף השמאלי.`, []),
      ], [
        r`$$(\tan\alpha+\sin\alpha)(\cot\alpha+\cos\alpha)=\left(\frac{\sin\alpha}{\cos\alpha}+\sin\alpha\right)\left(\frac{\cos\alpha}{\sin\alpha}+\cos\alpha\right)$$`,
        r`$$=\frac{\sin\alpha(1+\cos\alpha)}{\cos\alpha}\cdot\frac{\cos\alpha(1+\sin\alpha)}{\sin\alpha}=(1+\cos\alpha)(1+\sin\alpha)$$`,
      ]),
      proof('E6032', r`5`, r`$\cos^2\alpha-\cos^2\beta=\sin^2\beta-\sin^2\alpha$`, r`הזהות הפיתגורית`, r`$(1-\sin^2\alpha)-(1-\sin^2\beta)=\sin^2\beta-\sin^2\alpha$`, [
        step(r`באגף השמאלי מחליפים כל קוסינוס בריבוע: $\cos^2\alpha=1-\sin^2\alpha$, $\cos^2\beta=1-\sin^2\beta$.`, ['L4.pyth']),
        step(r`$(1-\sin^2\alpha)-(1-\sin^2\beta)=-\sin^2\alpha+\sin^2\beta=\sin^2\beta-\sin^2\alpha$ — האגף הימני.`, []),
      ], [
        r`$$\cos^2\alpha-\cos^2\beta=(1-\sin^2\alpha)-(1-\sin^2\beta)=\sin^2\beta-\sin^2\alpha$$`,
      ]),
      proof('E6033', r`6`, r`$\dfrac1{\cos\alpha}-\cos\alpha=\cos\alpha\cdot\tan^2\alpha$`, r`מכנה משותף`, r`$\tfrac{\sin^2\alpha}{\cos\alpha}=\cos\alpha\tan^2\alpha$`, [
        step(r`באגף השמאלי מכנה משותף $\cos\alpha$: $\tfrac{1-\cos^2\alpha}{\cos\alpha}$.`, []),
        step(r`$1-\cos^2\alpha=\sin^2\alpha$, ולכן האגף השמאלי הוא $\tfrac{\sin^2\alpha}{\cos\alpha}$.`, ['L4.pyth']),
        step(r`כותבים $\tfrac{\sin^2\alpha}{\cos\alpha}=\tfrac{\sin^2\alpha}{\cos^2\alpha}\cdot\cos\alpha=\tan^2\alpha\cdot\cos\alpha$ — האגף הימני.`, ['L4.tanratio'], r`מכפילים ומחלקים ב־$\cos\alpha$ כדי לקבל $\tfrac{\sin^2\alpha}{\cos^2\alpha}=\tan^2\alpha$.`),
      ], [
        r`$$\frac1{\cos\alpha}-\cos\alpha=\frac{1-\cos^2\alpha}{\cos\alpha}=\frac{\sin^2\alpha}{\cos\alpha}=\frac{\sin^2\alpha}{\cos^2\alpha}\cdot\cos\alpha=\tan^2\alpha\cos\alpha$$`,
      ]),
      proof('E6034', r`7`, r`$\dfrac{\sin\alpha}{1-\cos\alpha}=\dfrac{1+\cos\alpha}{\sin\alpha}$`, r`הרחבה ב־$1+\cos\alpha$`, r`$\tfrac{\sin\alpha(1+\cos\alpha)}{\sin^2\alpha}=\tfrac{1+\cos\alpha}{\sin\alpha}$`, [
        step(r`מרחיבים את האגף השמאלי ב־$1+\cos\alpha$: $\tfrac{\sin\alpha(1+\cos\alpha)}{(1-\cos\alpha)(1+\cos\alpha)}$.`, [], r`כדי שבמכנה ייווצר הפרש ריבועים.`),
        step(r`במכנה: $(1-\cos\alpha)(1+\cos\alpha)=1-\cos^2\alpha$.`, ['H.diffsq']),
        step(r`$1-\cos^2\alpha=\sin^2\alpha$, ולכן קיבלנו $\tfrac{\sin\alpha(1+\cos\alpha)}{\sin^2\alpha}$.`, ['L4.pyth']),
        step(r`מצמצמים ב־$\sin\alpha$: $\tfrac{1+\cos\alpha}{\sin\alpha}$ — האגף הימני.`, [], r`הזהות מוגדרת כש־$\sin\alpha\ne0$ ו־$\cos\alpha\ne1$, כלומר $\alpha\ne180^\circ k$; שני האגפים דורשים זאת.`),
      ], [
        r`$$\frac{\sin\alpha}{1-\cos\alpha}=\frac{\sin\alpha(1+\cos\alpha)}{(1-\cos\alpha)(1+\cos\alpha)}=\frac{\sin\alpha(1+\cos\alpha)}{1-\cos^2\alpha}$$`,
        r`$$=\frac{\sin\alpha(1+\cos\alpha)}{\sin^2\alpha}=\frac{1+\cos\alpha}{\sin\alpha}$$`,
      ]),
      proof('E6035', r`8`, r`$\dfrac{\cot\alpha+\cot\beta}{\tan\alpha+\tan\beta}=\cot\alpha\cdot\cot\beta$`, r`קוטנגנס כהופכי`, r`$\tfrac{\tan\beta+\tan\alpha}{\tan\alpha\tan\beta}:(\tan\alpha+\tan\beta)=\tfrac1{\tan\alpha\tan\beta}$`, [
        step(r`במונה מחליפים $\cot\alpha=\tfrac1{\tan\alpha}$, $\cot\beta=\tfrac1{\tan\beta}$.`, ['H.cotinv']),
        step(r`מכנה משותף במונה: $\tfrac1{\tan\alpha}+\tfrac1{\tan\beta}=\tfrac{\tan\beta+\tan\alpha}{\tan\alpha\tan\beta}$.`, []),
        step(r`מחלקים ב־$\tan\alpha+\tan\beta$: הסכום מצטמצם ונשאר $\tfrac1{\tan\alpha\tan\beta}$.`, []),
        step(r`$\tfrac1{\tan\alpha}\cdot\tfrac1{\tan\beta}=\cot\alpha\cdot\cot\beta$ — האגף הימני.`, ['H.cotinv']),
      ], [
        r`$$\frac{\cot\alpha+\cot\beta}{\tan\alpha+\tan\beta}=\frac{\frac1{\tan\alpha}+\frac1{\tan\beta}}{\tan\alpha+\tan\beta}=\frac{\tan\beta+\tan\alpha}{\tan\alpha\tan\beta(\tan\alpha+\tan\beta)}$$`,
        r`$$=\frac1{\tan\alpha\tan\beta}=\cot\alpha\cot\beta$$`,
      ]),
      proof('E6036', r`9`, r`$\tan^2\alpha-\sin^2\alpha=\tan^2\alpha\cdot\sin^2\alpha$`, r`הצבה סינוס וקוסינוס`, r`$\tfrac{\sin^2\alpha(1-\cos^2\alpha)}{\cos^2\alpha}=\tfrac{\sin^2\alpha}{\cos^2\alpha}\cdot\sin^2\alpha$`, [
        step(r`באגף השמאלי $\tan^2\alpha=\tfrac{\sin^2\alpha}{\cos^2\alpha}$.`, ['L4.tanratio']),
        step(r`מכנה משותף $\cos^2\alpha$: $\tfrac{\sin^2\alpha-\sin^2\alpha\cos^2\alpha}{\cos^2\alpha}$, ובמונה גורם משותף: $\tfrac{\sin^2\alpha(1-\cos^2\alpha)}{\cos^2\alpha}$.`, []),
        step(r`$1-\cos^2\alpha=\sin^2\alpha$: $\tfrac{\sin^2\alpha\cdot\sin^2\alpha}{\cos^2\alpha}$.`, ['L4.pyth']),
        step(r`$\tfrac{\sin^2\alpha}{\cos^2\alpha}\cdot\sin^2\alpha=\tan^2\alpha\cdot\sin^2\alpha$ — האגף הימני.`, ['L4.tanratio']),
      ], [
        r`$$\tan^2\alpha-\sin^2\alpha=\frac{\sin^2\alpha}{\cos^2\alpha}-\sin^2\alpha=\frac{\sin^2\alpha(1-\cos^2\alpha)}{\cos^2\alpha}$$`,
        r`$$=\frac{\sin^2\alpha\cdot\sin^2\alpha}{\cos^2\alpha}=\tan^2\alpha\sin^2\alpha$$`,
      ]),
      proof('E6037', r`10`, r`$\dfrac{1+\sin\alpha}{1-\sin\alpha}+\dfrac{1-\sin\alpha}{1+\sin\alpha}=2+4\tan^2\alpha$`, r`מכנה משותף`, r`$\tfrac{2+2\sin^2\alpha}{\cos^2\alpha}=2(1+\tan^2\alpha)+2\tan^2\alpha$`, [
        step(r`מכנה משותף $(1-\sin\alpha)(1+\sin\alpha)$: המונה הוא $(1+\sin\alpha)^2+(1-\sin\alpha)^2$.`, []),
        step(r`פותחים את הריבועים: $1+2\sin\alpha+\sin^2\alpha+1-2\sin\alpha+\sin^2\alpha=2+2\sin^2\alpha$.`, ['H.sq']),
        step(r`המכנה: $(1-\sin\alpha)(1+\sin\alpha)=1-\sin^2\alpha=\cos^2\alpha$.`, ['H.diffsq', 'L4.pyth']),
        step(r`מפרידים: $\tfrac{2+2\sin^2\alpha}{\cos^2\alpha}=\tfrac2{\cos^2\alpha}+2\cdot\tfrac{\sin^2\alpha}{\cos^2\alpha}$.`, []),
        step(r`$\tfrac1{\cos^2\alpha}=1+\tan^2\alpha$ ו־$\tfrac{\sin^2\alpha}{\cos^2\alpha}=\tan^2\alpha$: $2(1+\tan^2\alpha)+2\tan^2\alpha=2+4\tan^2\alpha$ — האגף הימני.`, ['L4.tansq', 'L4.tanratio']),
      ], [
        r`$$\frac{1+\sin\alpha}{1-\sin\alpha}+\frac{1-\sin\alpha}{1+\sin\alpha}=\frac{(1+\sin\alpha)^2+(1-\sin\alpha)^2}{(1-\sin\alpha)(1+\sin\alpha)}=\frac{2+2\sin^2\alpha}{1-\sin^2\alpha}$$`,
        r`$$=\frac{2+2\sin^2\alpha}{\cos^2\alpha}=\frac2{\cos^2\alpha}+2\tan^2\alpha=2(1+\tan^2\alpha)+2\tan^2\alpha=2+4\tan^2\alpha$$`,
      ]),
      proof('E6038', r`11`, r`$(\sin\alpha+\cos\alpha)^2=1+2\sin\alpha\cos\alpha$`, r`ריבוע של סכום`, r`$\sin^2\alpha+2\sin\alpha\cos\alpha+\cos^2\alpha=1+2\sin\alpha\cos\alpha$`, [
        step(r`פותחים את הריבוע: $\sin^2\alpha+2\sin\alpha\cos\alpha+\cos^2\alpha$.`, ['H.sq']),
        step(r`$\sin^2\alpha+\cos^2\alpha=1$, ולכן נשאר $1+2\sin\alpha\cos\alpha$ — האגף הימני.`, ['L4.pyth']),
      ], [
        r`$$(\sin\alpha+\cos\alpha)^2=\sin^2\alpha+2\sin\alpha\cos\alpha+\cos^2\alpha=1+2\sin\alpha\cos\alpha$$`,
      ]),
      proof('E6039', r`12`, r`$\sin\alpha-\sin^3\alpha=\tan\alpha\cos^3\alpha$`, r`הוצאת גורם משותף`, r`$\sin\alpha\cos^2\alpha=\tfrac{\sin\alpha}{\cos\alpha}\cos^3\alpha$`, [
        step(r`באגף השמאלי גורם משותף $\sin\alpha$: $\sin\alpha(1-\sin^2\alpha)$.`, []),
        step(r`$1-\sin^2\alpha=\cos^2\alpha$: $\sin\alpha\cos^2\alpha$.`, ['L4.pyth']),
        step(r`מכפילים ומחלקים ב־$\cos\alpha$: $\tfrac{\sin\alpha}{\cos\alpha}\cdot\cos^3\alpha=\tan\alpha\cos^3\alpha$ — האגף הימני.`, ['L4.tanratio']),
      ], [
        r`$$\sin\alpha-\sin^3\alpha=\sin\alpha(1-\sin^2\alpha)=\sin\alpha\cos^2\alpha=\frac{\sin\alpha}{\cos\alpha}\cdot\cos^3\alpha=\tan\alpha\cos^3\alpha$$`,
      ]),
      proof('E6040', r`13`, r`$\dfrac{\cos^2\alpha-\cos^4\alpha}{\sin^2\alpha-\sin^4\alpha}=1$`, r`הוצאת גורם משותף`, r`$\tfrac{\cos^2\alpha\sin^2\alpha}{\sin^2\alpha\cos^2\alpha}=1$`, [
        step(r`במונה גורם משותף $\cos^2\alpha$: $\cos^2\alpha(1-\cos^2\alpha)=\cos^2\alpha\sin^2\alpha$.`, ['L4.pyth']),
        step(r`במכנה גורם משותף $\sin^2\alpha$: $\sin^2\alpha(1-\sin^2\alpha)=\sin^2\alpha\cos^2\alpha$.`, ['L4.pyth']),
        step(r`המונה והמכנה שווים, והמנה היא $1$.`, [], r`כש־$\sin\alpha\cos\alpha\ne0$; אם אחד מהם אפס, המכנה אפס והביטוי לא מוגדר.`),
      ], [
        r`$$\frac{\cos^2\alpha-\cos^4\alpha}{\sin^2\alpha-\sin^4\alpha}=\frac{\cos^2\alpha(1-\cos^2\alpha)}{\sin^2\alpha(1-\sin^2\alpha)}=\frac{\cos^2\alpha\sin^2\alpha}{\sin^2\alpha\cos^2\alpha}=1$$`,
      ]),
      proof('E6041', r`14`, r`$\tan\alpha+\cot\alpha=\dfrac1{\sin\alpha\cos\alpha}$`, r`מכנה משותף`, r`$\tfrac{\sin^2\alpha+\cos^2\alpha}{\sin\alpha\cos\alpha}=\tfrac1{\sin\alpha\cos\alpha}$`, [
        step(r`$\tan\alpha=\tfrac{\sin\alpha}{\cos\alpha}$, $\cot\alpha=\tfrac{\cos\alpha}{\sin\alpha}$.`, ['L4.tanratio']),
        step(r`מכנה משותף $\sin\alpha\cos\alpha$: $\tfrac{\sin^2\alpha+\cos^2\alpha}{\sin\alpha\cos\alpha}$.`, []),
        step(r`המונה הוא $1$: $\tfrac1{\sin\alpha\cos\alpha}$ — האגף הימני.`, ['L4.pyth']),
      ], [
        r`$$\tan\alpha+\cot\alpha=\frac{\sin\alpha}{\cos\alpha}+\frac{\cos\alpha}{\sin\alpha}=\frac{\sin^2\alpha+\cos^2\alpha}{\sin\alpha\cos\alpha}=\frac1{\sin\alpha\cos\alpha}$$`,
      ]),
      proof('E6042', r`15`, r`$\dfrac{\cos^3\alpha}{\cos\alpha-\cos^3\alpha}=\cot^2\alpha$`, r`הוצאת גורם משותף`, r`$\tfrac{\cos^2\alpha}{\sin^2\alpha}=\cot^2\alpha$`, [
        step(r`במכנה גורם משותף $\cos\alpha$: $\cos\alpha(1-\cos^2\alpha)$, ומצמצמים ב־$\cos\alpha$: $\tfrac{\cos^2\alpha}{1-\cos^2\alpha}$.`, []),
        step(r`$1-\cos^2\alpha=\sin^2\alpha$: $\tfrac{\cos^2\alpha}{\sin^2\alpha}$.`, ['L4.pyth']),
        step(r`$\tfrac{\cos^2\alpha}{\sin^2\alpha}=\left(\tfrac{\cos\alpha}{\sin\alpha}\right)^2=\cot^2\alpha$ — האגף הימני.`, ['L4.tanratio']),
      ], [
        r`$$\frac{\cos^3\alpha}{\cos\alpha-\cos^3\alpha}=\frac{\cos^3\alpha}{\cos\alpha(1-\cos^2\alpha)}=\frac{\cos^2\alpha}{\sin^2\alpha}=\cot^2\alpha$$`,
      ]),
      proof('E6043', r`16`, r`$\dfrac{\sin\alpha-\sin^3\alpha}{\cos\alpha-\cos^3\alpha}=\cot\alpha$`, r`הוצאת גורם משותף`, r`$\tfrac{\sin\alpha\cos^2\alpha}{\cos\alpha\sin^2\alpha}=\tfrac{\cos\alpha}{\sin\alpha}$`, [
        step(r`במונה גורם משותף $\sin\alpha$: $\sin\alpha(1-\sin^2\alpha)=\sin\alpha\cos^2\alpha$.`, ['L4.pyth']),
        step(r`במכנה גורם משותף $\cos\alpha$: $\cos\alpha(1-\cos^2\alpha)=\cos\alpha\sin^2\alpha$.`, ['L4.pyth']),
        step(r`מצמצמים ב־$\sin\alpha\cos\alpha$: $\tfrac{\cos\alpha}{\sin\alpha}=\cot\alpha$ — האגף הימני.`, ['L4.tanratio']),
      ], [
        r`$$\frac{\sin\alpha-\sin^3\alpha}{\cos\alpha-\cos^3\alpha}=\frac{\sin\alpha(1-\sin^2\alpha)}{\cos\alpha(1-\cos^2\alpha)}=\frac{\sin\alpha\cos^2\alpha}{\cos\alpha\sin^2\alpha}=\frac{\cos\alpha}{\sin\alpha}=\cot\alpha$$`,
      ]),
      proof('E6044', r`17`, r`$\dfrac{\tan\alpha\cdot\cot\alpha}{\tan\alpha+\cot\alpha}=\sin\alpha\cdot\cos\alpha$`, r`טנגנס כפול קוטנגנס`, r`$1:\tfrac1{\sin\alpha\cos\alpha}=\sin\alpha\cos\alpha$`, [
        step(r`המונה: $\tan\alpha\cdot\cot\alpha=\tan\alpha\cdot\tfrac1{\tan\alpha}=1$.`, ['H.cotinv']),
        step(r`המכנה: $\tan\alpha+\cot\alpha=\tfrac{\sin\alpha}{\cos\alpha}+\tfrac{\cos\alpha}{\sin\alpha}=\tfrac{\sin^2\alpha+\cos^2\alpha}{\sin\alpha\cos\alpha}=\tfrac1{\sin\alpha\cos\alpha}$.`, ['L4.tanratio', 'L4.pyth'], r`זו זהות 14.`),
        step(r`$1$ חלקי $\tfrac1{\sin\alpha\cos\alpha}$ הוא $\sin\alpha\cos\alpha$ — האגף הימני.`, []),
      ], [
        r`$$\tan\alpha\cot\alpha=1,\qquad \tan\alpha+\cot\alpha=\frac{\sin^2\alpha+\cos^2\alpha}{\sin\alpha\cos\alpha}=\frac1{\sin\alpha\cos\alpha}$$`,
        r`$$\frac{\tan\alpha\cot\alpha}{\tan\alpha+\cot\alpha}=\frac{1}{\frac1{\sin\alpha\cos\alpha}}=\sin\alpha\cos\alpha$$`,
      ]),
    ],
  },
  {
    id: 'G607',
    lesson: 'L4',
    homework: 'L4',
    title: r`הוכח את הזהויות הבאות`,
    pdf: GENERAL_PDF,
    page: 110,
    ex: [
      proof('E6045', r`18`, r`$\dfrac{\sin^2\alpha}{\tan^2\alpha}+\dfrac{\cos^2\alpha}{\cot^2\alpha}=1$`, r`חילוק בשבר`, r`$\cos^2\alpha+\sin^2\alpha=1$`, [
        step(r`$\tan^2\alpha=\tfrac{\sin^2\alpha}{\cos^2\alpha}$, $\cot^2\alpha=\tfrac{\cos^2\alpha}{\sin^2\alpha}$.`, ['L4.tanratio']),
        step(r`חילוק בשבר הוא כפל בהופכי: $\tfrac{\sin^2\alpha}{\tan^2\alpha}=\sin^2\alpha\cdot\tfrac{\cos^2\alpha}{\sin^2\alpha}=\cos^2\alpha$, ובאותה דרך $\tfrac{\cos^2\alpha}{\cot^2\alpha}=\sin^2\alpha$.`, []),
        step(r`$\cos^2\alpha+\sin^2\alpha=1$ — האגף הימני.`, ['L4.pyth']),
      ], [
        r`$$\frac{\sin^2\alpha}{\tan^2\alpha}+\frac{\cos^2\alpha}{\cot^2\alpha}=\sin^2\alpha\cdot\frac{\cos^2\alpha}{\sin^2\alpha}+\cos^2\alpha\cdot\frac{\sin^2\alpha}{\cos^2\alpha}=\cos^2\alpha+\sin^2\alpha=1$$`,
      ]),
      proof('E6046', r`19`, r`$\dfrac{1+\cos\alpha}{1-\cos\alpha}+\dfrac{1-\cos\alpha}{1+\cos\alpha}=2+4\cot^2\alpha$`, r`מכנה משותף`, r`$\tfrac{2+2\cos^2\alpha}{\sin^2\alpha}=2(1+\cot^2\alpha)+2\cot^2\alpha$`, [
        step(r`מכנה משותף $(1-\cos\alpha)(1+\cos\alpha)$: המונה הוא $(1+\cos\alpha)^2+(1-\cos\alpha)^2$.`, []),
        step(r`פותחים את הריבועים: $1+2\cos\alpha+\cos^2\alpha+1-2\cos\alpha+\cos^2\alpha=2+2\cos^2\alpha$.`, ['H.sq']),
        step(r`המכנה: $(1-\cos\alpha)(1+\cos\alpha)=1-\cos^2\alpha=\sin^2\alpha$.`, ['H.diffsq', 'L4.pyth']),
        step(r`מפרידים: $\tfrac{2+2\cos^2\alpha}{\sin^2\alpha}=\tfrac2{\sin^2\alpha}+2\cdot\tfrac{\cos^2\alpha}{\sin^2\alpha}$.`, []),
        step(r`$\tfrac1{\sin^2\alpha}=1+\cot^2\alpha$ ו־$\tfrac{\cos^2\alpha}{\sin^2\alpha}=\cot^2\alpha$: $2(1+\cot^2\alpha)+2\cot^2\alpha=2+4\cot^2\alpha$ — האגף הימני.`, ['H.cotsq', 'L4.tanratio'], r`כמו זהות 10, עם קוסינוס במקום סינוס.`),
      ], [
        r`$$\frac{1+\cos\alpha}{1-\cos\alpha}+\frac{1-\cos\alpha}{1+\cos\alpha}=\frac{(1+\cos\alpha)^2+(1-\cos\alpha)^2}{(1-\cos\alpha)(1+\cos\alpha)}=\frac{2+2\cos^2\alpha}{1-\cos^2\alpha}$$`,
        r`$$=\frac{2+2\cos^2\alpha}{\sin^2\alpha}=\frac2{\sin^2\alpha}+2\cot^2\alpha=2(1+\cot^2\alpha)+2\cot^2\alpha=2+4\cot^2\alpha$$`,
      ]),
      proof('E6047', r`20`, r`$\dfrac{1+\tan\alpha}{1-\tan\alpha}+\dfrac{1-\tan\alpha}{1+\tan\alpha}=\dfrac2{\cos^2\alpha-\sin^2\alpha}$`, r`מכנה משותף`, r`$\tfrac{2(1+\tan^2\alpha)}{1-\tan^2\alpha}=\tfrac{2/\cos^2\alpha}{(\cos^2\alpha-\sin^2\alpha)/\cos^2\alpha}$`, [
        step(r`מכנה משותף $(1-\tan\alpha)(1+\tan\alpha)$: המונה הוא $(1+\tan\alpha)^2+(1-\tan\alpha)^2$.`, []),
        step(r`פותחים את הריבועים: $1+2\tan\alpha+\tan^2\alpha+1-2\tan\alpha+\tan^2\alpha=2+2\tan^2\alpha=2(1+\tan^2\alpha)$.`, ['H.sq']),
        step(r`המכנה: $(1-\tan\alpha)(1+\tan\alpha)=1-\tan^2\alpha$.`, ['H.diffsq']),
        step(r`במונה $1+\tan^2\alpha=\tfrac1{\cos^2\alpha}$.`, ['L4.tansq']),
        step(r`במכנה $\tan^2\alpha=\tfrac{\sin^2\alpha}{\cos^2\alpha}$, ומכנה משותף: $1-\tan^2\alpha=\tfrac{\cos^2\alpha-\sin^2\alpha}{\cos^2\alpha}$.`, ['L4.tanratio']),
        step(r`מחלקים שבר בשבר: $\tfrac2{\cos^2\alpha}\cdot\tfrac{\cos^2\alpha}{\cos^2\alpha-\sin^2\alpha}=\tfrac2{\cos^2\alpha-\sin^2\alpha}$ — האגף הימני.`, [], r`$\cos^2\alpha$ מצטמצם. הזהות מוגדרת כש־$\tan\alpha\ne\pm1$, כלומר $\cos^2\alpha\ne\sin^2\alpha$ — אותו תנאי בשני האגפים.`),
      ], [
        r`$$\frac{1+\tan\alpha}{1-\tan\alpha}+\frac{1-\tan\alpha}{1+\tan\alpha}=\frac{(1+\tan\alpha)^2+(1-\tan\alpha)^2}{(1-\tan\alpha)(1+\tan\alpha)}=\frac{2(1+\tan^2\alpha)}{1-\tan^2\alpha}$$`,
        r`$$=\frac{\frac2{\cos^2\alpha}}{\frac{\cos^2\alpha-\sin^2\alpha}{\cos^2\alpha}}=\frac2{\cos^2\alpha}\cdot\frac{\cos^2\alpha}{\cos^2\alpha-\sin^2\alpha}=\frac2{\cos^2\alpha-\sin^2\alpha}$$`,
      ]),
      proof('E6048', r`21`, r`$\tan^2\alpha-\sin^2\alpha=\tan^2\alpha\cdot\sin^2\alpha$`, r`פתיחת האגף הימני`, r`$\tan^2\alpha(1-\cos^2\alpha)=\tan^2\alpha-\sin^2\alpha$`, [
        step(r`עובדים על האגף הימני: $\sin^2\alpha=1-\cos^2\alpha$, ולכן $\tan^2\alpha\sin^2\alpha=\tan^2\alpha(1-\cos^2\alpha)$.`, ['L4.pyth'], r`זו זהות 9 שוב; הפעם מהאגף הימני לשמאלי.`),
        step(r`פותחים סוגריים: $\tan^2\alpha-\tan^2\alpha\cos^2\alpha$.`, []),
        step(r`$\tan^2\alpha\cos^2\alpha=\tfrac{\sin^2\alpha}{\cos^2\alpha}\cdot\cos^2\alpha=\sin^2\alpha$, ונשאר $\tan^2\alpha-\sin^2\alpha$ — האגף השמאלי.`, ['L4.tanratio']),
      ], [
        r`$$\tan^2\alpha\sin^2\alpha=\tan^2\alpha(1-\cos^2\alpha)=\tan^2\alpha-\frac{\sin^2\alpha}{\cos^2\alpha}\cos^2\alpha=\tan^2\alpha-\sin^2\alpha$$`,
      ]),
      proof('E6049', r`22`, r`$\cot^2\alpha\cdot\cos^2\alpha=\cot^2\alpha-\cos^2\alpha$`, r`הזהות הפיתגורית`, r`$\cot^2\alpha(1-\sin^2\alpha)=\cot^2\alpha-\cos^2\alpha$`, [
        step(r`באגף השמאלי $\cos^2\alpha=1-\sin^2\alpha$: $\cot^2\alpha(1-\sin^2\alpha)$.`, ['L4.pyth']),
        step(r`פותחים סוגריים: $\cot^2\alpha-\cot^2\alpha\sin^2\alpha$.`, []),
        step(r`$\cot^2\alpha\sin^2\alpha=\tfrac{\cos^2\alpha}{\sin^2\alpha}\cdot\sin^2\alpha=\cos^2\alpha$, ונשאר $\cot^2\alpha-\cos^2\alpha$ — האגף הימני.`, ['L4.tanratio']),
      ], [
        r`$$\cot^2\alpha\cos^2\alpha=\cot^2\alpha(1-\sin^2\alpha)=\cot^2\alpha-\frac{\cos^2\alpha}{\sin^2\alpha}\sin^2\alpha=\cot^2\alpha-\cos^2\alpha$$`,
      ]),
      proof('E6050', r`23`, r`$\dfrac{\cot\alpha}{\cos\alpha}-\dfrac{\cos\alpha}{\tan\alpha}=\sin\alpha$`, r`הצבה סינוס וקוסינוס`, r`$\tfrac1{\sin\alpha}-\tfrac{\cos^2\alpha}{\sin\alpha}=\tfrac{\sin^2\alpha}{\sin\alpha}$`, [
        step(r`השבר הראשון: $\tfrac{\cot\alpha}{\cos\alpha}=\tfrac{\cos\alpha}{\sin\alpha}:\cos\alpha=\tfrac1{\sin\alpha}$.`, ['L4.tanratio']),
        step(r`השבר השני: $\tfrac{\cos\alpha}{\tan\alpha}=\cos\alpha:\tfrac{\sin\alpha}{\cos\alpha}=\tfrac{\cos^2\alpha}{\sin\alpha}$.`, ['L4.tanratio'], r`חילוק בשבר הוא כפל בהופכי.`),
        step(r`ההפרש, עם המכנה המשותף $\sin\alpha$: $\tfrac{1-\cos^2\alpha}{\sin\alpha}$.`, []),
        step(r`$1-\cos^2\alpha=\sin^2\alpha$: $\tfrac{\sin^2\alpha}{\sin\alpha}=\sin\alpha$ — האגף הימני.`, ['L4.pyth']),
      ], [
        r`$$\frac{\cot\alpha}{\cos\alpha}-\frac{\cos\alpha}{\tan\alpha}=\frac1{\sin\alpha}-\frac{\cos^2\alpha}{\sin\alpha}=\frac{1-\cos^2\alpha}{\sin\alpha}=\frac{\sin^2\alpha}{\sin\alpha}=\sin\alpha$$`,
      ]),
      proof('E6051', r`24`, r`$\dfrac{\tan^2\alpha-\tan\alpha}{\cot\alpha-\cot^2\alpha}=\tan^3\alpha$`, r`קוטנגנס כהופכי`, r`$\tfrac{\tan\alpha(\tan\alpha-1)}{(\tan\alpha-1)/\tan^2\alpha}=\tan^3\alpha$`, [
        step(r`במונה גורם משותף: $\tan^2\alpha-\tan\alpha=\tan\alpha(\tan\alpha-1)$.`, []),
        step(r`במכנה מחליפים $\cot\alpha=\tfrac1{\tan\alpha}$: $\tfrac1{\tan\alpha}-\tfrac1{\tan^2\alpha}$.`, ['H.cotinv']),
        step(r`מכנה משותף $\tan^2\alpha$: $\tfrac{\tan\alpha-1}{\tan^2\alpha}$.`, []),
        step(r`מחלקים שבר בשבר: $\tan\alpha(\tan\alpha-1)\cdot\tfrac{\tan^2\alpha}{\tan\alpha-1}=\tan^3\alpha$ — האגף הימני.`, [], r`$\tan\alpha-1$ מצטמצם; הזהות מוגדרת כש־$\tan\alpha\ne1$ (אחרת המכנה אפס) וכש־$\tan\alpha\ne0$.`),
      ], [
        r`$$\frac{\tan^2\alpha-\tan\alpha}{\cot\alpha-\cot^2\alpha}=\frac{\tan\alpha(\tan\alpha-1)}{\frac1{\tan\alpha}-\frac1{\tan^2\alpha}}=\frac{\tan\alpha(\tan\alpha-1)}{\frac{\tan\alpha-1}{\tan^2\alpha}}$$`,
        r`$$=\tan\alpha(\tan\alpha-1)\cdot\frac{\tan^2\alpha}{\tan\alpha-1}=\tan^3\alpha$$`,
      ]),
      proof('E6052', r`25`, r`$\dfrac{\cos\alpha}{1+\sin\alpha}+\dfrac{1+\sin\alpha}{\cos\alpha}=\dfrac2{\cos\alpha}$`, r`מכנה משותף`, r`$\tfrac{2(1+\sin\alpha)}{\cos\alpha(1+\sin\alpha)}=\tfrac2{\cos\alpha}$`, [
        step(r`מכנה משותף $\cos\alpha(1+\sin\alpha)$: המונה הוא $\cos^2\alpha+(1+\sin\alpha)^2$.`, []),
        step(r`פותחים את הריבוע: $\cos^2\alpha+1+2\sin\alpha+\sin^2\alpha$.`, ['H.sq']),
        step(r`$\cos^2\alpha+\sin^2\alpha=1$, ולכן המונה הוא $2+2\sin\alpha=2(1+\sin\alpha)$.`, ['L4.pyth']),
        step(r`מצמצמים ב־$1+\sin\alpha$: $\tfrac2{\cos\alpha}$ — האגף הימני.`, [], r`$1+\sin\alpha\ne0$ ו־$\cos\alpha\ne0$ נדרשים כבר כדי שהאגף השמאלי יהיה מוגדר.`),
      ], [
        r`$$\frac{\cos\alpha}{1+\sin\alpha}+\frac{1+\sin\alpha}{\cos\alpha}=\frac{\cos^2\alpha+(1+\sin\alpha)^2}{\cos\alpha(1+\sin\alpha)}=\frac{\cos^2\alpha+1+2\sin\alpha+\sin^2\alpha}{\cos\alpha(1+\sin\alpha)}$$`,
        r`$$=\frac{2+2\sin\alpha}{\cos\alpha(1+\sin\alpha)}=\frac{2(1+\sin\alpha)}{\cos\alpha(1+\sin\alpha)}=\frac2{\cos\alpha}$$`,
      ]),
    ],
  },
];

/* ---------- pages 110–111 ---------- */

/*
 * General booklet, chapter 14 (trigonometry), pages 110–111: finding the other functions from one of them,
 * expressions in m, computations by the table, simplifying, and five identities (printed in the old tg / ctg
 * notation). Ids: G608–G614, E6053–E6082. From chapter 14 on the printed page number equals the PDF page.
 * No printed answers exist for these exercises (page 113 answers the equations of page 112).
 */


/** The closing sentence of every "find the others" exercise: no quadrant was given, so the angle was taken acute. */
const quad: Step = {
  t: r`לא נתון באיזה רבע $\alpha$, ולכן פתרנו לזווית חדה (רבע I, שבו הכול חיובי). ברבע אחר הערכים בערכם המוחלט זהים, והסימנים נקבעים לפי הרבע.`,
  refs: ['L4.quadsign'],
};

/** Given sin α (or cos α): the Pythagorean identity gives the other one, then tan = sin / cos and cot = 1 / tan. */
const fromSinCos = (
  id: string, num: string, given: 'sin' | 'cos',
  gv: string, gsq: string, osq: string, ov: string, tanCalc: string, tanV: string, cotV: string, why?: string,
) => {
  const other = given === 'sin' ? 'cos' : 'sin';
  const g = `\\${given}`, o = `\\${other}`;
  return {
    id, num, prob: r`$${g}\alpha=${gv}$`,
    sols: sol(`${id}.a`, r`זהות פיתגורית`, r`$${o}\alpha=${ov},\ \tan\alpha=${tanV},\ \cot\alpha=${cotV}$`, [
      { t: r`מהזהות הפיתגורית: $${o}^2\alpha=1-${g}^2\alpha=1-${gsq}=${osq}$, ולזווית חדה $${o}\alpha=${ov}$.`, refs: ['L4.findothers', 'L4.pyth'], ...(why ? { why } : {}) },
      { t: r`$\tan\alpha=\dfrac{\sin\alpha}{\cos\alpha}=${tanCalc}=${tanV}$, ו־$\cot\alpha=\dfrac1{\tan\alpha}=${cotV}$.`, refs: ['L4.tanratio', 'H.cotinv'] },
      quad,
    ], [
      r`$$${o}^2\alpha=1-${gsq}=${osq}\;\Rightarrow\;${o}\alpha=${ov}$$`,
      r`$$\tan\alpha=${tanCalc}=${tanV},\qquad \cot\alpha=${cotV}$$`,
    ]),
  };
};

/** Given tan α: cot = 1 / tan, then 1 + tan² = 1 / cos² gives cos, then sin = tan · cos. */
const fromTan = (
  id: string, num: string, tanV: string, cotV: string, tsq: string, sum: string, cossq: string, cosV: string, sinCalc: string, sinV: string, why?: string,
) => ({
  id, num, prob: r`$\tan\alpha=${tanV}$`,
  sols: sol(`${id}.a`, r`1+tan² = 1/cos²`, r`$\cot\alpha=${cotV},\ \cos\alpha=${cosV},\ \sin\alpha=${sinV}$`, [
    { t: r`$\cot\alpha=\dfrac1{\tan\alpha}=${cotV}$.`, refs: ['H.cotinv'] },
    { t: r`מטנגנס לקוסינוס: $1+\tan^2\alpha=\dfrac1{\cos^2\alpha}$. כאן $1+${tsq}=${sum}$, ולכן $\cos^2\alpha=${cossq}$, ולזווית חדה $\cos\alpha=${cosV}$.`, refs: ['L4.findothers', 'L4.tansq'], ...(why ? { why } : {}) },
    { t: r`$\sin\alpha=\tan\alpha\cdot\cos\alpha=${sinCalc}=${sinV}$.`, refs: ['L4.findothers', 'L4.tanratio'] },
    quad,
  ], [
    r`$$\cot\alpha=${cotV}$$`,
    r`$$\frac1{\cos^2\alpha}=1+${tsq}=${sum}\;\Rightarrow\;\cos^2\alpha=${cossq}\;\Rightarrow\;\cos\alpha=${cosV}$$`,
    r`$$\sin\alpha=${sinCalc}=${sinV}$$`,
  ]),
});

/** A table value: name the acute angle and read the other three off the table. */
const fromTable = (id: string, num: string, given: string, deg: string, others: string, answer: string, check: string) => ({
  id, num, prob: r`$${given}$`,
  sols: sol(`${id}.a`, r`לפי הטבלה`, answer, [
    { t: r`$${given}$ הוא ערך מהטבלה: הזווית החדה היא $\alpha=${deg}^\circ$.`, refs: ['L4.table'], why: r`בדיקה בדרך הכללית: ${check}` },
    { t: r`קוראים מהטבלה את שלוש האחרות: ${others}.`, refs: ['L4.table', 'L4.tanratio'] },
    quad,
  ], [
    r`$$${given}\;\Rightarrow\;\alpha=${deg}^\circ$$`,
    r`$$${answer.replace(/^\$|\$$/g, '')}$$`,
  ]),
});

const trigCompute: ExerciseGroup[] = [
  {
    id: 'G608',
    lesson: 'L4',
    homework: 'L4',
    title: r`מצא את הפונקציות הטריגונומטריות לפי אחת מהן`,
    pdf: GENERAL_PDF,
    page: 110,
    ex: [
      fromSinCos('E6053', r`26`, 'sin', r`\tfrac{7}{25}`, r`\tfrac{49}{625}`, r`\tfrac{576}{625}`, r`\tfrac{24}{25}`, r`\tfrac{7}{25}:\tfrac{24}{25}`, r`\tfrac{7}{24}`, r`\tfrac{24}{7}`),
      fromSinCos('E6054', r`27`, 'cos', r`\tfrac{15}{17}`, r`\tfrac{225}{289}`, r`\tfrac{64}{289}`, r`\tfrac{8}{17}`, r`\tfrac{8}{17}:\tfrac{15}{17}`, r`\tfrac{8}{15}`, r`\tfrac{15}{8}`),
      fromTan('E6055', r`28`, r`\sqrt3`, r`\tfrac1{\sqrt3}=\tfrac{\sqrt3}{3}`, r`3`, r`4`, r`\tfrac14`, r`\tfrac12`, r`\sqrt3\cdot\tfrac12`, r`\tfrac{\sqrt3}{2}`,
        r`$\tan\alpha=\sqrt3$ הוא ערך מהטבלה: $\alpha=60^\circ$, ואכן $\cos60^\circ=\tfrac12$, $\sin60^\circ=\tfrac{\sqrt3}2$.`),
      fromTan('E6056', r`29`, r`3`, r`\tfrac13`, r`9`, r`10`, r`\tfrac1{10}`, r`\tfrac1{\sqrt{10}}=\tfrac{\sqrt{10}}{10}`, r`3\cdot\tfrac1{\sqrt{10}}`, r`\tfrac{3}{\sqrt{10}}=\tfrac{3\sqrt{10}}{10}`),
      {
        id: 'E6057', num: r`30`, prob: r`$\cot\alpha=1$`,
        sols: sol('E6057.a', r`1+tan² = 1/cos²`, r`$\tan\alpha=1,\ \cos\alpha=\tfrac{\sqrt2}{2},\ \sin\alpha=\tfrac{\sqrt2}{2}$`, [
          { t: r`$\tan\alpha=\dfrac1{\cot\alpha}=1$.`, refs: ['H.cotinv'] },
          { t: r`$1+\tan^2\alpha=\dfrac1{\cos^2\alpha}$: $1+1=2$, ולכן $\cos^2\alpha=\tfrac12$, ולזווית חדה $\cos\alpha=\tfrac1{\sqrt2}=\tfrac{\sqrt2}2$.`, refs: ['L4.findothers', 'L4.tansq'], why: r`$\cot\alpha=1$ הוא ערך מהטבלה: $\alpha=45^\circ$, ואכן $\sin45^\circ=\cos45^\circ=\tfrac{\sqrt2}2$.` },
          { t: r`$\sin\alpha=\tan\alpha\cdot\cos\alpha=1\cdot\tfrac{\sqrt2}2=\tfrac{\sqrt2}2$.`, refs: ['L4.findothers', 'L4.tanratio'] },
          quad,
        ], [
          r`$$\tan\alpha=1$$`,
          r`$$\frac1{\cos^2\alpha}=1+1=2\;\Rightarrow\;\cos\alpha=\tfrac{\sqrt2}{2}$$`,
          r`$$\sin\alpha=1\cdot\tfrac{\sqrt2}{2}=\tfrac{\sqrt2}{2}$$`,
        ]),
      },
      fromSinCos('E6058', r`31`, 'sin', r`\tfrac{40}{41}`, r`\tfrac{1600}{1681}`, r`\tfrac{81}{1681}`, r`\tfrac{9}{41}`, r`\tfrac{40}{41}:\tfrac{9}{41}`, r`\tfrac{40}{9}`, r`\tfrac{9}{40}`),
      fromSinCos('E6059', r`32`, 'cos', r`\tfrac34`, r`\tfrac{9}{16}`, r`\tfrac{7}{16}`, r`\tfrac{\sqrt7}{4}`, r`\tfrac{\sqrt7}{4}:\tfrac34`, r`\tfrac{\sqrt7}{3}`, r`\tfrac{3}{\sqrt7}=\tfrac{3\sqrt7}{7}`,
        r`$\sqrt{\tfrac{7}{16}}=\tfrac{\sqrt7}{\sqrt{16}}=\tfrac{\sqrt7}4$.`),
      fromTan('E6060', r`33`, r`\tfrac{15}{8}`, r`\tfrac{8}{15}`, r`\tfrac{225}{64}`, r`\tfrac{289}{64}`, r`\tfrac{64}{289}`, r`\tfrac{8}{17}`, r`\tfrac{15}{8}\cdot\tfrac{8}{17}`, r`\tfrac{15}{17}`),
      fromSinCos('E6061', r`34`, 'sin', r`\tfrac{9}{41}`, r`\tfrac{81}{1681}`, r`\tfrac{1600}{1681}`, r`\tfrac{40}{41}`, r`\tfrac{9}{41}:\tfrac{40}{41}`, r`\tfrac{9}{40}`, r`\tfrac{40}{9}`),
      fromTable('E6062', r`35`, r`\cos\alpha=\tfrac{\sqrt3}{2}`, r`30`,
        r`$\sin30^\circ=\tfrac12$, $\tan30^\circ=\tfrac1{\sqrt3}=\tfrac{\sqrt3}3$, $\cot30^\circ=\sqrt3$`,
        r`$\sin\alpha=\tfrac12,\ \tan\alpha=\tfrac{\sqrt3}{3},\ \cot\alpha=\sqrt3$`,
        r`$\sin^2\alpha=1-\tfrac34=\tfrac14$, $\sin\alpha=\tfrac12$, $\tan\alpha=\tfrac12:\tfrac{\sqrt3}2=\tfrac1{\sqrt3}$.`),
      fromTable('E6063', r`36`, r`\cos\alpha=\tfrac12`, r`60`,
        r`$\sin60^\circ=\tfrac{\sqrt3}2$, $\tan60^\circ=\sqrt3$, $\cot60^\circ=\tfrac1{\sqrt3}=\tfrac{\sqrt3}3$`,
        r`$\sin\alpha=\tfrac{\sqrt3}{2},\ \tan\alpha=\sqrt3,\ \cot\alpha=\tfrac{\sqrt3}{3}$`,
        r`$\sin^2\alpha=1-\tfrac14=\tfrac34$, $\sin\alpha=\tfrac{\sqrt3}2$, $\tan\alpha=\tfrac{\sqrt3}2:\tfrac12=\sqrt3$.`),
      fromTable('E6064', r`37`, r`\sin\alpha=\tfrac{\sqrt2}{2}`, r`45`,
        r`$\cos45^\circ=\tfrac{\sqrt2}2$, $\tan45^\circ=1$, $\cot45^\circ=1$`,
        r`$\cos\alpha=\tfrac{\sqrt2}{2},\ \tan\alpha=1,\ \cot\alpha=1$`,
        r`$\cos^2\alpha=1-\tfrac24=\tfrac12$, $\cos\alpha=\tfrac{\sqrt2}2$, $\tan\alpha=\tfrac{\sqrt2}2:\tfrac{\sqrt2}2=1$.`),
    ],
  },
  {
    id: 'G609',
    lesson: 'L4',
    homework: 'L4',
    title: r`נתון $\tan\alpha=m$. הבע באמצעות $m$ את $\sin\alpha$, $\cos\alpha$, $\cot\alpha$`,
    pdf: GENERAL_PDF,
    page: 110,
    ex: [
      {
        id: 'E6065', num: r`38`, prob: r`נתון $\tan\alpha=m$. הבע באמצעות $m$ את $\sin\alpha$, $\cos\alpha$, $\cot\alpha$.`,
        sols: sol('E6065.a', r`1+tan² = 1/cos²`, r`$\cot\alpha=\tfrac1m,\ \cos\alpha=\pm\tfrac{1}{\sqrt{1+m^2}},\ \sin\alpha=\pm\tfrac{m}{\sqrt{1+m^2}}$ (הסימן לפי הרבע)`, [
          { t: r`$\cot\alpha=\dfrac1{\tan\alpha}=\dfrac1m$.`, refs: ['H.cotinv'] },
          { t: r`מטנגנס לקוסינוס: $1+\tan^2\alpha=\dfrac1{\cos^2\alpha}$, ולכן $\cos^2\alpha=\dfrac1{1+m^2}$ ו־$\cos\alpha=\pm\dfrac1{\sqrt{1+m^2}}$.`, refs: ['L4.findothers', 'L4.tansq'] },
          { t: r`$\sin\alpha=\tan\alpha\cdot\cos\alpha=\pm\dfrac{m}{\sqrt{1+m^2}}$.`, refs: ['L4.findothers', 'L4.tanratio'] },
          { t: r`הסימן תלוי ברבע: ברבעים I ו־IV $\cos\alpha>0$, ברבעים II ו־III $\cos\alpha<0$; הסימן של $\sin\alpha$ נקבע אז מ־$\sin\alpha=m\cos\alpha$ (אותו סימן כמו הקוסינוס כש־$m>0$, הפוך כש־$m<0$).`, refs: ['L4.quadsign'], why: r`ברבעים I ו־III ($m>0$) הסינוס והקוסינוס באותו סימן; ברבעים II ו־IV ($m<0$) בסימנים הפוכים.` },
        ], [
          r`$$\cot\alpha=\frac1m$$`,
          r`$$\frac1{\cos^2\alpha}=1+m^2\;\Rightarrow\;\cos\alpha=\pm\frac1{\sqrt{1+m^2}}$$`,
          r`$$\sin\alpha=m\cos\alpha=\pm\frac{m}{\sqrt{1+m^2}}$$`,
        ]),
      },
    ],
  },
  {
    id: 'G610',
    lesson: 'L4',
    homework: 'L4',
    title: r`נתון $\sin\alpha+\cos\alpha=m$. הבע באמצעות $m$ את ערך הביטויים`,
    pdf: GENERAL_PDF,
    page: 110,
    ex: [
      {
        id: 'E6066', num: r`39`, prob: r`$\sin\alpha\cdot\cos\alpha$`,
        sols: sol('E6066.a', r`העלאת הנתון בריבוע`, r`$\sin\alpha\cos\alpha=\dfrac{m^2-1}{2}$`, [
          { t: r`מעלים את הנתון בריבוע: $(\sin\alpha+\cos\alpha)^2=m^2$, כלומר $\sin^2\alpha+2\sin\alpha\cos\alpha+\cos^2\alpha=m^2$.`, refs: ['H.sq'], why: r`הריבוע של הסכום מכיל את המכפלה המבוקשת, ואת שני הריבועים מחליפה הזהות היסודית.` },
          { t: r`$\sin^2\alpha+\cos^2\alpha=1$, ולכן $1+2\sin\alpha\cos\alpha=m^2$, ומכאן $\sin\alpha\cos\alpha=\dfrac{m^2-1}2$.`, refs: ['L4.pyth', 'H.pyth'] },
        ], [
          r`$$(\sin\alpha+\cos\alpha)^2=m^2\;\Rightarrow\;\sin^2\alpha+2\sin\alpha\cos\alpha+\cos^2\alpha=m^2$$`,
          r`$$1+2\sin\alpha\cos\alpha=m^2\;\Rightarrow\;\sin\alpha\cos\alpha=\frac{m^2-1}{2}$$`,
        ]),
      },
      {
        id: 'E6067', num: r`40`, prob: r`$\sin\alpha-\cos\alpha$`,
        sols: sol('E6067.a', r`ריבוע ההפרש`, r`$\sin\alpha-\cos\alpha=\pm\sqrt{2-m^2}$ (הסימן לפי הזווית)`, [
          { t: r`מעלים את ההפרש בריבוע: $(\sin\alpha-\cos\alpha)^2=\sin^2\alpha-2\sin\alpha\cos\alpha+\cos^2\alpha=1-2\sin\alpha\cos\alpha$.`, refs: ['H.sq', 'L4.pyth'] },
          { t: r`מציבים את תרגיל 39, $\sin\alpha\cos\alpha=\dfrac{m^2-1}2$: $1-2\cdot\dfrac{m^2-1}2=1-(m^2-1)=2-m^2$.`, refs: ['H.sq'], why: r`המכפלה $\sin\alpha\cos\alpha$ כבר הובעה באמצעות $m$ בתרגיל הקודם.` },
          { t: r`מוציאים שורש: $\sin\alpha-\cos\alpha=\pm\sqrt{2-m^2}$. הסימן תלוי בזווית: חיובי כש־$\sin\alpha>\cos\alpha$ ושלילי אחרת (הריבוע מאבד את הסימן).`, refs: ['L4.quadsign'] },
        ], [
          r`$$(\sin\alpha-\cos\alpha)^2=1-2\sin\alpha\cos\alpha=1-(m^2-1)=2-m^2$$`,
          r`$$\sin\alpha-\cos\alpha=\pm\sqrt{2-m^2}$$`,
        ]),
      },
      {
        id: 'E6068', num: r`41`, prob: r`$\sin^3\alpha+\cos^3\alpha$`,
        sols: sol('E6068.a', r`פירוק סכום חזקות שלישיות`, r`$\sin^3\alpha+\cos^3\alpha=\dfrac{m(3-m^2)}{2}$`, [
          { t: r`סכום חזקות שלישיות: $\sin^3\alpha+\cos^3\alpha=(\sin\alpha+\cos\alpha)(\sin^2\alpha-\sin\alpha\cos\alpha+\cos^2\alpha)$.`, refs: ['H.cubes'] },
          { t: r`הגורם הראשון הוא $m$; בשני $\sin^2\alpha+\cos^2\alpha=1$ ו־$\sin\alpha\cos\alpha=\dfrac{m^2-1}2$ (תרגיל 39): $m\left(1-\dfrac{m^2-1}2\right)$.`, refs: ['L4.pyth', 'H.sq'] },
          { t: r`$1-\dfrac{m^2-1}2=\dfrac{2-m^2+1}2=\dfrac{3-m^2}2$, ולכן הביטוי שווה $\dfrac{m(3-m^2)}2$.`, refs: ['H.cubes'] },
        ], [
          r`$$\sin^3\alpha+\cos^3\alpha=(\sin\alpha+\cos\alpha)(\sin^2\alpha+\cos^2\alpha-\sin\alpha\cos\alpha)$$`,
          r`$$=m\left(1-\frac{m^2-1}{2}\right)=\frac{m(3-m^2)}{2}$$`,
        ]),
      },
    ],
  },
  {
    id: 'G611',
    lesson: 'L4',
    homework: 'L4',
    title: r`חישובים מנתון אחד`,
    pdf: GENERAL_PDF,
    page: 110,
    ex: [
      {
        id: 'E6069', num: r`42`, prob: r`נתון $\sin\alpha=0.6$. חשב את $\tan^2\alpha+\cot^2\alpha$.`,
        sols: sol('E6069.a', r`זהות פיתגורית`, r`$\tan^2\alpha+\cot^2\alpha=\tfrac{337}{144}\approx2.34$`, [
          { t: r`$\cos^2\alpha=1-\sin^2\alpha=1-0.36=0.64$, ולכן $\cos\alpha=\pm0.8$.`, refs: ['L4.findothers', 'L4.pyth'] },
          { t: r`$\tan\alpha=\dfrac{\sin\alpha}{\cos\alpha}=\pm\dfrac{0.6}{0.8}=\pm\dfrac34$ ו־$\cot\alpha=\pm\dfrac43$. הסימן אינו משנה: הביטוי המבוקש מכיל רק ריבועים.`, refs: ['L4.tanratio', 'H.cotinv', 'L4.quadsign'], why: r`$\sin\alpha=0.6$ אפשרי ברבע I או II; בשניהם $\tan^2\alpha$ ו־$\cot^2\alpha$ זהים.` },
          { t: r`$\tan^2\alpha+\cot^2\alpha=\dfrac9{16}+\dfrac{16}9=\dfrac{81+256}{144}=\dfrac{337}{144}\approx2.34$.`, refs: ['L4.tanratio'] },
        ], [
          r`$$\cos^2\alpha=1-0.6^2=0.64\;\Rightarrow\;\cos\alpha=\pm0.8$$`,
          r`$$\tan\alpha=\pm\frac{0.6}{0.8}=\pm\frac34,\qquad \cot\alpha=\pm\frac43$$`,
          r`$$\tan^2\alpha+\cot^2\alpha=\frac{9}{16}+\frac{16}{9}=\frac{337}{144}\approx2.34$$`,
        ]),
      },
      {
        id: 'E6070', num: r`43`, prob: r`נתון $\tan\alpha=0.5$. חשב את $\sin^2\alpha+\cos^2\alpha$.`,
        sols: sol('E6070.a', r`זהות פיתגורית`, r`$\sin^2\alpha+\cos^2\alpha=1$`, [
          { t: r`$\sin^2\alpha+\cos^2\alpha=1$ לכל זווית, ולכן הערך הוא $1$ בלי להשתמש בנתון כלל.`, refs: ['L4.pyth', 'H.pyth'], why: r`זו הזהות היסודית; הנתון $\tan\alpha=0.5$ אינו משנה אותה. אפשר לבדוק: $\cos^2\alpha=\tfrac1{1+0.25}=0.8$, $\sin^2\alpha=\tan^2\alpha\cos^2\alpha=0.25\cdot0.8=0.2$, והסכום $1$.` },
        ], [
          r`$$\sin^2\alpha+\cos^2\alpha=1$$`,
        ]),
      },
      {
        id: 'E6071', num: r`44`, prob: r`נתון $\tan\alpha=\tfrac37$. חשב את $\dfrac{3\sin\alpha-4\cos\alpha}{2\sin\alpha+5\cos\alpha}$.`,
        sols: sol('E6071.a', r`חלוקה ב־cos α`, r`$-\tfrac{19}{41}$`, [
          { t: r`מחלקים מונה ומכנה ב־$\cos\alpha$ (שונה מאפס, כי הטנגנס מוגדר): $\dfrac{3\tan\alpha-4}{2\tan\alpha+5}$.`, refs: ['L4.tanratio', 'H.tan'], why: r`הטריק: כל $\dfrac{\sin\alpha}{\cos\alpha}$ הופך ל־$\tan\alpha$, ואין צורך למצוא את $\sin\alpha$ ואת $\cos\alpha$ עצמם, וגם הרבע לא משנה.` },
          { t: r`מציבים $\tan\alpha=\tfrac37$: $\dfrac{3\cdot\frac37-4}{2\cdot\frac37+5}=\dfrac{\frac97-\frac{28}7}{\frac67+\frac{35}7}=\dfrac{-\frac{19}7}{\frac{41}7}=-\dfrac{19}{41}$.`, refs: ['L4.tanratio'] },
        ], [
          r`$$\frac{3\sin\alpha-4\cos\alpha}{2\sin\alpha+5\cos\alpha}=\frac{3\tan\alpha-4}{2\tan\alpha+5}$$`,
          r`$$=\frac{3\cdot\frac37-4}{2\cdot\frac37+5}=\frac{-\frac{19}{7}}{\frac{41}{7}}=-\frac{19}{41}$$`,
        ]),
      },
    ],
  },
  {
    id: 'G612',
    lesson: 'L4',
    homework: 'L4',
    title: r`חשב את ערך הביטויים הבאים (ללא עזרת מחשב)`,
    pdf: GENERAL_PDF,
    page: 111,
    ex: [
      {
        id: 'E6072', num: r`45`, prob: r`$\dfrac{\tan60^\circ}{\tan30^\circ}-\tan^245^\circ$`,
        sols: sol('E6072.a', r`לפי הטבלה`, r`$2$`, [
          { t: r`מהטבלה: $\tan60^\circ=\sqrt3$, $\tan30^\circ=\tfrac1{\sqrt3}$, $\tan45^\circ=1$.`, refs: ['L4.table'] },
          { t: r`$\dfrac{\sqrt3}{1/\sqrt3}=\sqrt3\cdot\sqrt3=3$, ולכן $3-1^2=2$.`, refs: ['L4.table'] },
        ], [
          r`$$\frac{\sqrt3}{\frac1{\sqrt3}}-1^2=3-1=2$$`,
        ]),
      },
      {
        id: 'E6073', num: r`46`, prob: r`$\tan60^\circ\cdot\cot30^\circ-\sin^230^\circ$`,
        sols: sol('E6073.a', r`לפי הטבלה`, r`$2\tfrac34=\tfrac{11}{4}$`, [
          { t: r`מהטבלה: $\tan60^\circ=\sqrt3$, $\cot30^\circ=\sqrt3$, $\sin30^\circ=\tfrac12$.`, refs: ['L4.table'], why: r`$\cot30^\circ=\dfrac1{\tan30^\circ}=\sqrt3$, וגם $\cot30^\circ=\tan60^\circ$ (זוויות משלימות).` },
          { t: r`$\sqrt3\cdot\sqrt3-\left(\tfrac12\right)^2=3-\tfrac14=2\tfrac34$.`, refs: ['L4.table'] },
        ], [
          r`$$\sqrt3\cdot\sqrt3-\left(\tfrac12\right)^2=3-\tfrac14=\tfrac{11}{4}$$`,
        ]),
      },
      {
        id: 'E6074', num: r`47`, prob: r`$\sin60^\circ\cdot\cos30^\circ+\cos60^\circ\cdot\sin30^\circ$`,
        sols: sol('E6074.a', r`לפי הטבלה`, r`$1$`, [
          { t: r`מהטבלה: $\sin60^\circ=\cos30^\circ=\tfrac{\sqrt3}2$, $\cos60^\circ=\sin30^\circ=\tfrac12$.`, refs: ['L4.table', 'L4.cofunction'] },
          { t: r`$\tfrac{\sqrt3}2\cdot\tfrac{\sqrt3}2+\tfrac12\cdot\tfrac12=\tfrac34+\tfrac14=1$.`, refs: ['L4.table'] },
          { t: r`דרך שנייה: זו בדיוק נוסחת הסינוס של סכום, $\sin(60^\circ+30^\circ)=\sin90^\circ=1$.`, refs: ['H.sumangle', 'L4.table'], why: r`$\sin(\alpha+\beta)=\sin\alpha\cos\beta+\cos\alpha\sin\beta$ עם $\alpha=60^\circ$, $\beta=30^\circ$.` },
        ], [
          r`$$\tfrac{\sqrt3}{2}\cdot\tfrac{\sqrt3}{2}+\tfrac12\cdot\tfrac12=\tfrac34+\tfrac14=1$$`,
          r`$$\sin(60^\circ+30^\circ)=\sin90^\circ=1$$`,
        ]),
      },
    ],
  },
  {
    id: 'G613',
    lesson: 'L4',
    homework: 'L4',
    title: r`הבע את הביטויים הבאים לצורה הפשוטה ביותר`,
    pdf: GENERAL_PDF,
    page: 111,
    ex: [
      {
        id: 'E6075', num: r`48`, prob: r`$\dfrac{\cos\alpha-\cos^3\alpha}{\sin\alpha-\sin^3\alpha}$`,
        sols: sol('E6075.a', r`הוצאת גורם משותף`, r`$\tan\alpha$`, [
          { t: r`מוציאים גורם משותף במונה ובמכנה: $\dfrac{\cos\alpha(1-\cos^2\alpha)}{\sin\alpha(1-\sin^2\alpha)}$.`, refs: ['L4.pyth'] },
          { t: r`$1-\cos^2\alpha=\sin^2\alpha$ ו־$1-\sin^2\alpha=\cos^2\alpha$: $\dfrac{\cos\alpha\sin^2\alpha}{\sin\alpha\cos^2\alpha}$.`, refs: ['L4.pyth', 'H.pyth'] },
          { t: r`מצמצמים ב־$\sin\alpha\cos\alpha$: $\dfrac{\sin\alpha}{\cos\alpha}=\tan\alpha$.`, refs: ['L4.tanratio', 'H.tan'] },
        ], [
          r`$$\frac{\cos\alpha(1-\cos^2\alpha)}{\sin\alpha(1-\sin^2\alpha)}=\frac{\cos\alpha\sin^2\alpha}{\sin\alpha\cos^2\alpha}=\frac{\sin\alpha}{\cos\alpha}=\tan\alpha$$`,
        ]),
      },
      {
        id: 'E6076', num: r`49`, prob: r`$\sqrt{\dfrac{1+\tan^2\alpha}{1+\cot^2\alpha}}$`,
        sols: sol('E6076.a', r`1+tan² = 1/cos²`, r`$|\tan\alpha|$ (לזווית חדה: $\tan\alpha$)`, [
          { t: r`$1+\tan^2\alpha=\dfrac1{\cos^2\alpha}$ ו־$1+\cot^2\alpha=\dfrac1{\sin^2\alpha}$: בתוך השורש $\dfrac{1/\cos^2\alpha}{1/\sin^2\alpha}=\dfrac{\sin^2\alpha}{\cos^2\alpha}=\tan^2\alpha$.`, refs: ['L4.tansq', 'H.tansq', 'H.cotsq', 'L4.tanratio'] },
          { t: r`$\sqrt{\tan^2\alpha}=|\tan\alpha|$; לזווית חדה (רבע I) $\tan\alpha>0$ והתשובה $\tan\alpha$.`, refs: ['L4.quadsign'], why: r`שורש של ריבוע הוא הערך המוחלט: ברבע II או IV הטנגנס שלילי והשורש נותן $-\tan\alpha$.` },
        ], [
          r`$$\sqrt{\frac{\frac1{\cos^2\alpha}}{\frac1{\sin^2\alpha}}}=\sqrt{\frac{\sin^2\alpha}{\cos^2\alpha}}=\sqrt{\tan^2\alpha}=|\tan\alpha|$$`,
        ]),
      },
      {
        id: 'E6077', num: r`50`, prob: r`$\dfrac{\sin\alpha}{1+\cos\alpha}+\dfrac{1+\cos\alpha}{\sin\alpha}$`,
        sols: sol('E6077.a', r`מכנה משותף`, r`$\dfrac{2}{\sin\alpha}$`, [
          { t: r`מכנה משותף $(1+\cos\alpha)\sin\alpha$: $\dfrac{\sin^2\alpha+(1+\cos\alpha)^2}{(1+\cos\alpha)\sin\alpha}$.`, refs: ['H.sq'] },
          { t: r`פותחים את הריבוע: $\sin^2\alpha+1+2\cos\alpha+\cos^2\alpha$, ועם $\sin^2\alpha+\cos^2\alpha=1$ המונה הוא $2+2\cos\alpha=2(1+\cos\alpha)$.`, refs: ['H.sq', 'L4.pyth'] },
          { t: r`מצמצמים ב־$1+\cos\alpha$: $\dfrac{2(1+\cos\alpha)}{(1+\cos\alpha)\sin\alpha}=\dfrac2{\sin\alpha}$.`, refs: ['L4.pyth'] },
        ], [
          r`$$\frac{\sin^2\alpha+(1+\cos\alpha)^2}{(1+\cos\alpha)\sin\alpha}=\frac{\sin^2\alpha+\cos^2\alpha+1+2\cos\alpha}{(1+\cos\alpha)\sin\alpha}$$`,
          r`$$=\frac{2(1+\cos\alpha)}{(1+\cos\alpha)\sin\alpha}=\frac{2}{\sin\alpha}$$`,
        ]),
      },
    ],
  },
  {
    id: 'G614',
    lesson: 'L4',
    homework: 'L4',
    title: r`הוכח את הזהויות הבאות (בחוברת בסימון הישן: tg = tan, ctg = cot)`,
    pdf: GENERAL_PDF,
    page: 111,
    ex: [
      {
        id: 'E6078', num: r`1`, prob: r`$\left(1+\cos^{-1}2\alpha+\tan2\alpha\right)\left(1-\cos^{-1}2\alpha+\tan2\alpha\right)=2\tan2\alpha$`,
        sols: sol('E6078.a', r`הפרש ריבועים`, r`הזהות נכונה: $(1+\tan2\alpha)^2-\dfrac1{\cos^22\alpha}=2\tan2\alpha$`, [
          { t: r`$\cos^{-1}2\alpha$ כאן הוא חזקה $-1$, כלומר $\dfrac1{\cos2\alpha}$ (לא הפונקציה ההפוכה). מסדרים כל סוגריים כ־$(1+\tan2\alpha)\pm\dfrac1{\cos2\alpha}$.`, refs: ['H.diffsq'], why: r`שני הגורמים הם סכום והפרש של אותם שני איברים, $A=1+\tan2\alpha$ ו־$B=\dfrac1{\cos2\alpha}$.` },
          { t: r`הפרש ריבועים: $(A+B)(A-B)=A^2-B^2=(1+\tan2\alpha)^2-\dfrac1{\cos^22\alpha}$.`, refs: ['H.diffsq'] },
          { t: r`פותחים את הריבוע: $1+2\tan2\alpha+\tan^22\alpha-\dfrac1{\cos^22\alpha}$.`, refs: ['H.sq'] },
          { t: r`$\dfrac1{\cos^22\alpha}=1+\tan^22\alpha$, ולכן נשאר $1+2\tan2\alpha+\tan^22\alpha-1-\tan^22\alpha=2\tan2\alpha$: האגף הימני.`, refs: ['L4.tansq', 'H.tansq'] },
        ], [
          r`$$\left[(1+\tan2\alpha)+\tfrac1{\cos2\alpha}\right]\left[(1+\tan2\alpha)-\tfrac1{\cos2\alpha}\right]=(1+\tan2\alpha)^2-\frac1{\cos^22\alpha}$$`,
          r`$$=1+2\tan2\alpha+\tan^22\alpha-(1+\tan^22\alpha)=2\tan2\alpha$$`,
        ]),
      },
      {
        id: 'E6079', num: r`2`, prob: r`$\dfrac{\tan2\alpha+\cot3\beta}{\cot2\alpha+\tan3\beta}=\dfrac{\tan2\alpha}{\tan3\beta}$`,
        sols: sol('E6079.a', r`קוטנגנס כ־1/tan`, r`הזהות נכונה: מונה ומכנה שווים $\dfrac{1+\tan2\alpha\tan3\beta}{\tan3\beta}$ ו־$\dfrac{1+\tan2\alpha\tan3\beta}{\tan2\alpha}$`, [
          { t: r`מחליפים כל קוטנגנס ב־$1/\tan$: המונה $\tan2\alpha+\dfrac1{\tan3\beta}=\dfrac{\tan2\alpha\tan3\beta+1}{\tan3\beta}$.`, refs: ['H.cotinv', 'L4.tanratio'] },
          { t: r`המכנה: $\dfrac1{\tan2\alpha}+\tan3\beta=\dfrac{1+\tan2\alpha\tan3\beta}{\tan2\alpha}$.`, refs: ['H.cotinv'] },
          { t: r`מחלקים שבר בשבר: $\dfrac{1+\tan2\alpha\tan3\beta}{\tan3\beta}\cdot\dfrac{\tan2\alpha}{1+\tan2\alpha\tan3\beta}$; הגורם $1+\tan2\alpha\tan3\beta$ מצטמצם ונשאר $\dfrac{\tan2\alpha}{\tan3\beta}$: האגף הימני.`, refs: ['L4.tanratio'], why: r`במונה ובמכנה הופיע אותו גורם $1+\tan2\alpha\tan3\beta$; זה בדיוק הטריק של "טנגנס ועוד קוטנגנס".` },
        ], [
          r`$$\frac{\tan2\alpha+\frac1{\tan3\beta}}{\frac1{\tan2\alpha}+\tan3\beta}=\frac{\frac{\tan2\alpha\tan3\beta+1}{\tan3\beta}}{\frac{1+\tan2\alpha\tan3\beta}{\tan2\alpha}}$$`,
          r`$$=\frac{1+\tan2\alpha\tan3\beta}{\tan3\beta}\cdot\frac{\tan2\alpha}{1+\tan2\alpha\tan3\beta}=\frac{\tan2\alpha}{\tan3\beta}$$`,
        ]),
      },
      {
        id: 'E6080', num: r`3`, prob: r`$(\sin\alpha)^{-1}+(\tan\alpha)^{-1}=\cot\dfrac{\alpha}{2}$`,
        sols: sol('E6080.a', r`זווית כפולה של α/2`, r`הזהות נכונה: $\dfrac{1+\cos\alpha}{\sin\alpha}=\dfrac{2\cos^2\frac\alpha2}{2\sin\frac\alpha2\cos\frac\alpha2}=\cot\dfrac\alpha2$`, [
          { t: r`חזקה $-1$ היא הופכי: $\dfrac1{\sin\alpha}+\dfrac1{\tan\alpha}=\dfrac1{\sin\alpha}+\dfrac{\cos\alpha}{\sin\alpha}=\dfrac{1+\cos\alpha}{\sin\alpha}$.`, refs: ['H.cotinv', 'L4.tanratio'] },
          { t: r`$\alpha$ היא הזווית הכפולה של $\dfrac\alpha2$: $\cos\alpha=2\cos^2\dfrac\alpha2-1$, ולכן $1+\cos\alpha=2\cos^2\dfrac\alpha2$.`, refs: ['H.cos2'], why: r`$\cos2x=2\cos^2x-1$ עם $x=\dfrac\alpha2$.` },
          { t: r`וכן $\sin\alpha=2\sin\dfrac\alpha2\cos\dfrac\alpha2$.`, refs: ['H.double', 'L4.double'] },
          { t: r`$\dfrac{2\cos^2\frac\alpha2}{2\sin\frac\alpha2\cos\frac\alpha2}=\dfrac{\cos\frac\alpha2}{\sin\frac\alpha2}=\cot\dfrac\alpha2$: האגף הימני.`, refs: ['L4.tanratio', 'H.tan'] },
        ], [
          r`$$\frac1{\sin\alpha}+\frac{\cos\alpha}{\sin\alpha}=\frac{1+\cos\alpha}{\sin\alpha}$$`,
          r`$$=\frac{2\cos^2\frac\alpha2}{2\sin\frac\alpha2\cos\frac\alpha2}=\frac{\cos\frac\alpha2}{\sin\frac\alpha2}=\cot\frac\alpha2$$`,
        ]),
      },
      {
        id: 'E6081', num: r`4`, prob: r`$\dfrac{1-\tan(90^\circ+\alpha)}{1+\cot(360^\circ-\alpha)}=\dfrac{\tan(180^\circ+\alpha)+1}{\cot(270^\circ-\alpha)-1}$`,
        sols: sol('E6081.a', r`הורדה לזווית α`, r`הזהות נכונה: שני האגפים שווים $\dfrac{\tan\alpha+1}{\tan\alpha-1}$`, [
          { t: r`מורידים כל זווית ל־$\alpha$. $\tan(90^\circ+\alpha)=\tan\big(180^\circ-(90^\circ-\alpha)\big)=-\tan(90^\circ-\alpha)=-\cot\alpha$.`, refs: ['L4.supp', 'L4.cofunction'], why: r`$90^\circ+\alpha$ ברבע II: כותבים אותה כ־$180^\circ$ פחות זווית חדה, $90^\circ-\alpha$, והזווית המשלימה נותנת קוטנגנס.` },
          { t: r`$\cot(360^\circ-\alpha)=-\cot\alpha$ (רבע IV), ו־$\tan(180^\circ+\alpha)=\tan\alpha$ (רבע III).`, refs: ['L4.negangle', 'L4.halfturn'] },
          { t: r`$\cot(270^\circ-\alpha)=\cot\big(180^\circ+(90^\circ-\alpha)\big)=\cot(90^\circ-\alpha)=\tan\alpha$.`, refs: ['L4.halfturn', 'L4.cofunction'] },
          { t: r`האגף השמאלי: $\dfrac{1-(-\cot\alpha)}{1+(-\cot\alpha)}=\dfrac{1+\cot\alpha}{1-\cot\alpha}$. האגף הימני: $\dfrac{\tan\alpha+1}{\tan\alpha-1}$.`, refs: ['L4.supp'] },
          { t: r`כופלים מונה ומכנה של האגף השמאלי ב־$\tan\alpha$ ($\tan\alpha\cot\alpha=1$): $\dfrac{\tan\alpha+1}{\tan\alpha-1}$, בדיוק האגף הימני.`, refs: ['H.cotinv', 'L4.tanratio'] },
        ], [
          r`$$\tan(90^\circ+\alpha)=-\cot\alpha,\quad \cot(360^\circ-\alpha)=-\cot\alpha,\quad \tan(180^\circ+\alpha)=\tan\alpha,\quad \cot(270^\circ-\alpha)=\tan\alpha$$`,
          r`$$\frac{1+\cot\alpha}{1-\cot\alpha}=\frac{\tan\alpha+1}{\tan\alpha-1}$$`,
        ]),
      },
      {
        id: 'E6082', num: r`5`, prob: r`$\tan4\alpha+\cos^{-1}4\alpha=\dfrac{\cos2\alpha+\sin2\alpha}{\cos2\alpha-\sin2\alpha}$`,
        sols: sol('E6082.a', r`זווית כפולה של 2α`, r`הזהות נכונה: $\dfrac{1+\sin4\alpha}{\cos4\alpha}=\dfrac{(\sin2\alpha+\cos2\alpha)^2}{(\cos2\alpha-\sin2\alpha)(\cos2\alpha+\sin2\alpha)}$`, [
          { t: r`$\cos^{-1}4\alpha=\dfrac1{\cos4\alpha}$ (חזקה $-1$). האגף השמאלי: $\dfrac{\sin4\alpha}{\cos4\alpha}+\dfrac1{\cos4\alpha}=\dfrac{1+\sin4\alpha}{\cos4\alpha}$.`, refs: ['L4.tanratio', 'H.tan'] },
          { t: r`$4\alpha$ היא הזווית הכפולה של $2\alpha$: $\sin4\alpha=2\sin2\alpha\cos2\alpha$, $\cos4\alpha=\cos^22\alpha-\sin^22\alpha$.`, refs: ['H.double', 'L4.double'] },
          { t: r`במונה כותבים $1=\sin^22\alpha+\cos^22\alpha$: $\sin^22\alpha+2\sin2\alpha\cos2\alpha+\cos^22\alpha=(\sin2\alpha+\cos2\alpha)^2$.`, refs: ['L4.pyth', 'H.sq'], why: r`"1 ועוד פעמיים מכפלה" הוא ריבוע של סכום אחרי שמחליפים את ה־1 בסכום הריבועים.` },
          { t: r`במכנה הפרש ריבועים: $\cos^22\alpha-\sin^22\alpha=(\cos2\alpha-\sin2\alpha)(\cos2\alpha+\sin2\alpha)$.`, refs: ['H.diffsq'] },
          { t: r`מצמצמים ב־$\cos2\alpha+\sin2\alpha$: $\dfrac{\cos2\alpha+\sin2\alpha}{\cos2\alpha-\sin2\alpha}$, האגף הימני.`, refs: ['H.diffsq'] },
        ], [
          r`$$\tan4\alpha+\frac1{\cos4\alpha}=\frac{1+\sin4\alpha}{\cos4\alpha}=\frac{\sin^22\alpha+2\sin2\alpha\cos2\alpha+\cos^22\alpha}{\cos^22\alpha-\sin^22\alpha}$$`,
          r`$$=\frac{(\sin2\alpha+\cos2\alpha)^2}{(\cos2\alpha-\sin2\alpha)(\cos2\alpha+\sin2\alpha)}=\frac{\cos2\alpha+\sin2\alpha}{\cos2\alpha-\sin2\alpha}$$`,
        ]),
      },
    ],
  },
];

export const trig: ExerciseGroup[] = [...trigCircle, ...trigIdentities, ...trigCompute];

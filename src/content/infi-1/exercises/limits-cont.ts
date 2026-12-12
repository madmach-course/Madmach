import type { ExerciseGroup, Exercise, Graph, Solution, Step } from '../../types';
import { BOOK_PDF } from './_shared';

const r = String.raw;

/**
 * Book, "תרגיל - גבול של פונקציה - המשך" (printed 111–113, PDF 114–116), the numbers homework.md assigned at lesson 3: rows
 * "משפטים של גבולות (כולל פונקציה חסומה)" 1.1, 1.3, 2.1, 3.1, 3.3, 4.2, and "חוקים של גבולות" 5.1, 5.3, 5.7, 5.9, 6.1, 6.4, 6.8,
 * 6.9, 6.11, 6.12. Solutions follow lesson 3's techniques (REFS below), in the style of `answers 1/תרגיל 6- גבול של פונקציה-המשך`:
 * every step of a computed limit names the law it uses. Answers are checked against the key on printed 113. Then the numbers
 * lesson 4 assigned from the same sheet (row "משפט הסנדוויץ"): 7.2, 8, 9.1, 9.2, 10, which follow lesson 4 (REFS4); the key has
 * only 7.2. Ids: E7000–E7999, G700–G799.
 */
const st = (t: string, why?: string): Step => ({ t, refs: [], ...(why ? { why } : {}) });
/** The techniques of lesson 3 (and earlier lessons) each step of a solution uses, keyed by exercise id. */
const REFS: Record<string, string[][]> = {
  E7000: [['L3.counterexample'], ['L3.no-limit'], ['L3.laws']],
  E7001: [['L3.counterexample'], ['L3.zero-bounded']],
  E7002: [['L3.counterexample'], ['L3.no-limit']],
  E7003: [['L1.vertex', 'L3.bounded'], ['L3.bounded'], ['L3.bounded'], ['L3.bounded'], ['L3.bounded']],
  E7004: [['L1.floor', 'L3.bounded'], ['L3.bounded'], ['L3.bounded'], ['L3.bounded']],
  E7005: [['L3.substitute'], ['L1.triangle', 'L3.zero-bounded'], ['L3.zero-bounded']],
  E7006: [['L3.laws'], ['L3.substitute']],
  E7007: [['L3.substitute']],
  E7008: [['L3.laws'], ['L3.laws'], ['L3.substitute']],
  E7009: [['L3.substitute'], ['L3.substitute']],
  E7010: [['L3.substitute'], ['L1.root-thm', 'L2.limit-cancel'], ['L3.substitute']],
  E7011: [['L3.substitute'], ['L1.root-thm', 'L1.long-div'], ['L2.limit-cancel', 'L3.substitute']],
  E7012: [['L3.substitute'], ['L2.limit-cancel'], ['L2.limit-cancel', 'L3.substitute']],
  E7013: [['L3.substitute', 'L3.sign-keep'], ['L2.limit-cancel'], ['L2.limit-cancel', 'L3.substitute']],
  E7014: [['L3.substitute'], ['L3.cube-conjugate'], ['L2.limit-cancel', 'L3.substitute']],
  E7015: [['L3.substitute'], [], ['L2.limit-cancel'], ['L2.limit-cancel', 'L3.substitute']],
};
/** The same for the exercises lesson 4 assigned: these follow lesson 4. */
const REFS4: Record<string, string[][]> = {
  E7016: [['L3.substitute', 'L3.zero-bounded'], ['L4.no-limit-laws', 'L3.laws'], ['L4.no-limit-laws']],
  E7017: [['L4.sandwich'], ['L3.substitute'], ['L4.sandwich']],
  E7018: [['L1.order'], ['L4.sandwich'], ['L4.sandwich', 'L3.substitute']],
  E7019: [['L4.sandwich'], ['L4.sandwich', 'L3.substitute']],
  E7020: [['L1.domain'], ['L2.limit-cancel', 'L3.substitute'], ['L1.split-abs', 'L4.one-sided'], ['L3.zero-bounded'], ['L4.no-limit-laws']],
};
const gen = (id: string, answer: string, steps: Step[], math: string[], graph?: Graph): Solution => {
  const key = id.split('.')[0];
  const rs = REFS4[key] ?? REFS[key];
  return {
    id, kind: REFS4[key] ? 'L4' : rs ? 'L3' : 'generic', label: r`פתרון`, answer,
    steps: rs ? steps.map((s, i) => ({ ...s, refs: (rs[i] ?? []) as Step['refs'] })) : steps,
    math, ...(graph ? { graph } : {}),
  };
};
const ex = (id: string, num: string, prob: string, sol: Solution, graph?: Graph): Exercise =>
  ({ id, num, prob, ...(graph ? { graph } : {}), sols: [sol] });
/** A solution lesson 4 added to an exercise that already had one: it shows as unread. */
const add = (e: Exercise, s: Solution): Exercise => ({ ...e, sols: [...e.sols, s] });

const FG = r`<p>תהיינה $f$ ו־$g$ שתי פונקציות מוגדרות בסביבה של $x=a$ פרט אולי ב־$x=a$ עצמה. הוכיחו או הפריכו:</p>`;
const BOUNDED = r`<p>בדקו (באמצעות הגרף) האם הפונקציה חסומה בתחום הנתון.</p>`;
const LAWS = r`<p>חשבו את הגבול, <b>בהסתמך על המשפטים והטענות שהוכחו</b>, אם ניתן. אם לא ניתן, הסבירו מדוע.</p>`;
const CALC = r`<p>חשבו את הגבול.</p>`;

/** [x − 2], with a gap just before each jump so that the drawing shows steps, not a staircase joined by risers. */
const floorStep = (x: number) => (x - Math.floor(x) > 0.95 ? NaN : Math.floor(x - 2));

export const limitsCont: ExerciseGroup[] = [
  {
    id: 'G700', lesson: 'L3', homework: 'L3', title: r`הוכח או הפרך: גבול של סכום ומכפלה`, pdf: BOOK_PDF, page: 114,
    ex: [
      ex('E7000', r`1.1`, FG + r`<p>אם לא קיימים הגבולות $\lim_{x\to a}f(x)$ ו־$\lim_{x\to a}g(x)$, אז גם לא קיים הגבול $\lim_{x\to a}\big(f(x)+g(x)\big)$.</p>`, gen('E7000.g',
        r`לא נכון. דוגמה נגדית: $f(x)=\sin\tfrac1x$, $g(x)=-\sin\tfrac1x$, $a=0$: $f+g=0\to0$`,
        [st(r`החוק "גבול של סכום" חל רק כששני הגבולות קיימים, ולכן כאן הוא לא אומר כלום. מחפשים דוגמה נגדית: $g=-f$, כך שהסכום מתבטל.`),
         st(r`$f(x)=\sin\tfrac1x$ ו־$g(x)=-\sin\tfrac1x$, $a=0$: $\lim_{x\to0}\sin\tfrac1x$ לא קיים (דוגמה 9), ולכן גם $\lim_{x\to0}\left(-\sin\tfrac1x\right)$ לא קיים.`, r`אם $\lim(-\sin\tfrac1x)$ היה קיים, אז לפי חוק הקבוע גם $\lim\sin\tfrac1x=-\lim(-\sin\tfrac1x)$ היה קיים.`),
         st(r`אבל $f(x)+g(x)=0$ לכל $x\ne0$, ו־$\lim_{x\to0}0=0$ קיים. הטענה לא נכונה.`)],
        [r`הטענה לא נכונה. דוגמה נגדית:`, r`$$f(x)=\sin\tfrac1x,\quad g(x)=-\sin\tfrac1x,\quad a=0$$`, r`$$\nexists\lim_{x\to0}f,\quad\nexists\lim_{x\to0}g$$`, r`$$\lim_{x\to0}(f+g)=\lim_{x\to0}0=0$$`, r`כלומר קיים גבול לסכום הפונקציות.`])),
      ex('E7001', r`1.3`, FG + r`<p>אם $\lim_{x\to a}f(x)$ קיים וסופי ואם $\lim_{x\to a}g(x)$ לא קיים, גם $\lim_{x\to a}\big(f(x)\cdot g(x)\big)$ לא קיים.</p>`, gen('E7001.g',
        r`לא נכון. דוגמה נגדית: $f(x)=x$, $g(x)=\sin\tfrac1x$, $a=0$: $f\cdot g\to0$`,
        [st(r`$f(x)=x$ ו־$g(x)=\sin\tfrac1x$, $a=0$: $\lim_{x\to0}x=0$ קיים וסופי, ו־$\lim_{x\to0}\sin\tfrac1x$ לא קיים.`, r`הטענה נכשלת רק כש־$\lim f=0$: אם $\lim f\ne0$ היא נכונה (טענה 15, בשיעור הבא). לכן הדוגמה הנגדית חייבת $f\to0$.`),
         st(r`$|\sin\tfrac1x|\le1$, כלומר $g$ חסומה, ו־$x\to0$: אפיסה כפול חסומה, $\lim_{x\to0}x\sin\tfrac1x=0$ קיים. הטענה לא נכונה.`)],
        [r`הטענה לא נכונה. דוגמה נגדית:`, r`$$f(x)=x,\ \lim_{x\to0}f(x)=0,\qquad g(x)=\sin\tfrac1x:\ \nexists\lim_{x\to0}g$$`, r`$$\left\vert \sin\tfrac1x\right\vert \le1\ \Rightarrow\ \lim_{x\to0}x\sin\tfrac1x=0$$`, r`(אפסה כפול חסומה היא אפסה), כלומר הגבול של המכפלה קיים.`],
        { x: [-0.5, 0.5], y: [-0.5, 0.5], curves: [{ f: x => (x === 0 ? NaN : x * Math.sin(1 / x)), label: r`x\sin\tfrac1x`, at: 0.4, side: 'below' }, { f: x => Math.abs(x), label: r`|x|`, at: -0.35, side: 'above', tone: 'b' }, { f: x => -Math.abs(x), label: r`-|x|`, at: -0.35, side: 'below', tone: 'b' }] })),
    ],
  },
  {
    id: 'G701', lesson: 'L3', homework: 'L3', title: r`הוכח או הפרך: גבול המכפלה ידוע`, pdf: BOOK_PDF, page: 114,
    ex: [
      ex('E7002', r`2.1`, r`<p>תהיינה $f$ ו־$g$ שתי פונקציות מוגדרות בסביבה של $x=a$ פרט אולי ב־$x=a$ עצמה, ונניח ש־$\lim_{x\to a}[f(x)\cdot g(x)]=L$ (הגבול קיים וסופי). הוכיחו או הפריכו:</p>` + r`<p>אם $\lim_{x\to a}f(x)$ קיים וסופי אז גם $\lim_{x\to a}g(x)$ קיים וסופי.</p>`, gen('E7002.g',
        r`לא נכון. דוגמה נגדית: $f(x)=0$ לכל $x$, $g(x)=\sin\tfrac1x$, $a=0$`,
        [st(r`בוחרים $f(x)=0$ לכל $x$ (פונקציית האפס). אז $f\cdot g=0$ לכל $g$, ו־$\lim f=0$ וגם $\lim(f\cdot g)=0$ קיימים וסופיים.`, r`כדי לחלץ את $g=\tfrac{fg}f$ צריך $\lim f\ne0$ (סעיף 2.2, שבו הטענה נכונה). לכן הדוגמה הנגדית חייבת $f\to0$.`),
         st(r`בוחרים $g$ בלי גבול, למשל $g(x)=\sin\tfrac1x$ ב־$a=0$ (דוגמה 9). אז $\lim g$ לא קיים, והטענה לא נכונה.`)],
        [r`הטענה לא נכונה. דוגמה נגדית:`, r`$$f\equiv0,\quad g(x)=\sin\tfrac1x,\quad a=0$$`, r`$$\lim_{x\to0}f=0,\quad\lim_{x\to0}fg=\lim_{x\to0}0=0,\quad\nexists\lim_{x\to0}g$$`])),
    ],
  },
  {
    id: 'G702', lesson: 'L3', homework: 'L3', title: r`פונקציה חסומה`, pdf: BOOK_PDF, page: 114,
    ex: [
      ex('E7003', r`3.1`, BOUNDED + r`$$f(x)=8x^2+16x$$<p><b>א.</b> בקטע $\left(-2,\tfrac14\right)$<br><b>ב.</b> בקטע $(0,5)$<br><b>ג.</b> בקטע $\left(-\tfrac34,\infty\right)$<br><b>ד.</b> ב־$\mathbb R$</p>`, gen('E7003.g',
        r`א. חסומה: $-8\le f(x)<\tfrac92$, $|f(x)|\le8$<br>ב. חסומה: $0<f(x)<280$<br>ג. לא חסומה (חסומה מלרע בלבד, $f(x)>-\tfrac{15}2$)<br>ד. לא חסומה (חסומה מלרע בלבד, $f(x)\ge-8$)`,
        [st(r`$f(x)=8x(x+2)$: פרבולה "מחייכת" עם שורשים $-2,0$ וקדקוד ב־$x=-1$, $f(-1)=8-16=-8$. משמאל לקדקוד יורדת, מימינו עולה.`),
         st(r`<b>א.</b> בקטע $\left(-2,\tfrac14\right)$ הקדקוד בפנים ונותן את המינימום $-8$; הערכים בקצוות: $f(-2)=0$, $f\left(\tfrac14\right)=\tfrac12+4=\tfrac92$. לכן $-8\le f(x)<\tfrac92$: חסומה, $|f(x)|\le8$.`),
         st(r`<b>ב.</b> ב־$(0,5)$ הפונקציה עולה: $f(0)=0<f(x)<f(5)=200+80=280$. חסומה.`),
         st(r`<b>ג.</b> ב־$\left(-\tfrac34,\infty\right)$ הפונקציה עולה מ־$f\left(-\tfrac34\right)=\tfrac92-12=-\tfrac{15}2$ וגדלה ללא חסם כש־$x\to\infty$: חסומה מלרע אבל לא מלעיל, ולכן לא חסומה.`),
         st(r`<b>ד.</b> ב־$\mathbb R$: $f(x)\ge-8$ (הקדקוד), אבל גדלה ללא חסם. לא חסומה.`)],
        [r`$$f(x)=8x(x+2),\quad f(-1)=-8$$`, r`$$\text{א}\qquad -8\le f(x)<f\left(\tfrac14\right)=\tfrac92$$`, r`$$\text{ב}\qquad 0<f(x)<f(5)=280$$`, r`$$\text{ג}\qquad f(x)>-\tfrac{15}2,\ f\xrightarrow[x\to\infty]{}\infty$$`, r`$$\text{ד}\qquad f(x)\ge-8,\ f\xrightarrow[x\to\infty]{}\infty$$`],
        { x: [-6, 4], y: [-9, 6], curves: [{ f: x => 8 * x * x + 16 * x, label: r`8x^2+16x`, at: 0.1, side: 'below' }], points: [{ x: -1, y: -8, label: r`(-1,-8)`, side: 'below' }, { x: -2, y: 0, label: r`-2`, side: 'left' }, { x: 0.25, y: 4.5, label: r`\left(\tfrac14,\tfrac92\right)`, side: 'left' }, { x: -0.75, y: -7.5, label: r`-\tfrac{15}2`, side: 'right' }] })),
      ex('E7004', r`3.3`, BOUNDED + r`$$f(x)=[x-2]$$<p><b>א.</b> ב־$\mathbb R$<br><b>ב.</b> בקטע $(1,4)$<br><b>ג.</b> בקטע $[1,4]$<br><b>ד.</b> בקטע $(1,\infty)$</p>`, gen('E7004.g',
        r`א. לא חסומה<br>ב. חסומה: $f(x)\in\{-1,0,1\}$, $|f(x)|\le1$<br>ג. חסומה: $f(x)\in\{-1,0,1,2\}$, $|f(x)|\le2$<br>ד. לא חסומה (חסומה מלרע, $f(x)\ge-1$)`,
        [st(r`$[x-2]$ היא מדרגות: $[x-2]=k$ כש־$k\le x-2<k+1$. היא עולה (לא ממש) ומקבלת כל שלם. <b>א.</b> ב־$\mathbb R$ אין לה חסם מלעיל ולא מלרע: לא חסומה.`),
         st(r`<b>ב.</b> $1<x<4\Rightarrow-1<x-2<2$, ולכן $[x-2]\in\{-1,0,1\}$: $|f(x)|\le1$, חסומה.`),
         st(r`<b>ג.</b> $1\le x\le4\Rightarrow-1\le x-2\le2$, ולכן $[x-2]\in\{-1,0,1,2\}$ ($f(4)=2$): $|f(x)|\le2$, חסומה.`),
         st(r`<b>ד.</b> ב־$(1,\infty)$: $f(x)\ge-1$, אבל $f(n)=n-2$ גדל ללא חסם: חסומה מלרע בלבד, לא חסומה.`)],
        [r`$$\text{א}\qquad f(\mathbb R)=\mathbb Z$$`, r`$$\text{ב}\qquad -1<x-2<2\Rightarrow f(x)\in\{-1,0,1\},\ |f(x)|\le1$$`, r`$$\text{ג}\qquad -1\le x-2\le2\Rightarrow f(x)\in\{-1,0,1,2\},\ |f(x)|\le2$$`, r`$$\text{ד}\qquad f(x)\ge-1,\ f(n)=n-2\to\infty$$`],
        { x: [-1, 7], y: [-4, 5], curves: [{ f: floorStep, label: r`[x-2]`, at: 5.5, side: 'above' }], points: [{ x: 1, y: -1, label: r`(1,-1)`, side: 'below' }, { x: 4, y: 2, label: r`(4,2)`, side: 'above' }] })),
    ],
  },
  {
    id: 'G703', lesson: 'L3', homework: 'L3', title: r`אפיסה כפול חסומה`, pdf: BOOK_PDF, page: 114,
    ex: [
      add(ex('E7005', r`4.2`, r`<p>חשבו: $$\lim_{x\to0}\left(x\cdot\frac{\sin x}{2+\cos x}\right)$$</p>`, gen('E7005.g',
        r`$0$`,
        [st(r`$\lim_{x\to0}x=0$: הגורם הראשון הוא אפיסה.`),
         st(r`הגורם השני חסום: $|\sin x|\le1$, ובאי־שוויון המשולש $|2+\cos x|\ge2-|\cos x|\ge2-1=1$, ולכן $\left\vert\tfrac{\sin x}{2+\cos x}\right\vert\le\tfrac11=1$ לכל $x$.`),
         st(r`אפיסה כפול חסומה היא אפיסה: הגבול $0$.`, r`כאן גם הצבה ישירה עובדת ($0\cdot\tfrac{\sin0}{2+\cos0}=0\cdot0$), כי $\sin$ ו־$\cos$ רציפות; אבל רציפותן תוכח רק בהמשך, ולכן התרגיל מבקש את משפט 5.`)],
        [r`$$\lim_{x\to0}x=0$$`, r`$$|2+\cos x|\ge2-|\cos x|\ge1\ \Rightarrow\ \left\vert\frac{\sin x}{2+\cos x}\right\vert\le1$$`, r`$$\lim_{x\to0}x\cdot\frac{\sin x}{2+\cos x}=0$$`, r`לפי א׳ ו־ב׳: אפסה כפול חסומה היא אפסה.`])), {
        id: 'E7005.a', kind: 'L5', addedAfter: 'L5', label: r`רציפות`,
        answer: r`$0$`,
        steps: [
          { t: r`אחרי שיעור 5: $\sin$ ו־$\cos$ רציפות ב־$\mathbb R$, ו־$x$ פולינום. המכנה $2+\cos x\ge1>0$ לא מתאפס, ולכן $x\cdot\tfrac{\sin x}{2+\cos x}$ רציפה בכל $\mathbb R$ (מכפלה ומנה של רציפות).`, refs: ['L5.sin-limit', 'L5.continuity-rules'] },
          { t: r`גבול של פונקציה רציפה הוא הערך שלה: מציבים $x=0$ ומקבלים $0\cdot\tfrac{\sin0}{2+\cos0}=0\cdot\tfrac03=0$.`, refs: ['L5.continuity-def'], why: r`זו ההצבה הישירה שהפתרון הראשון לא יכול היה להשתמש בה, כי רציפות $\sin$ ו־$\cos$ עוד לא הוכחה בשיעור 3.` },
        ],
        math: [r`$$\sin,\ \cos\ \text{רציפות},\quad2+\cos x\ge1\ \Rightarrow\ x\cdot\frac{\sin x}{2+\cos x}\ \text{רציפה}$$`, r`$$\lim_{x\to0}x\cdot\frac{\sin x}{2+\cos x}=0\cdot\frac{\sin0}{2+\cos0}=0$$`],
      }),
    ],
  },
  {
    id: 'G704', lesson: 'L3', homework: 'L3', title: r`חישוב גבולות בעזרת החוקים`, pdf: BOOK_PDF, page: 115,
    ex: [
      ex('E7006', r`5.1`, LAWS + r`$$\lim_{x\to4}(x^2-6)(2x-5)$$`, gen('E7006.g',
        r`$30$`,
        [st(r`גבול של מכפלה שווה למכפלת הגבולות, כי כל אחד מהם קיים: $\lim_{x\to4}(x^2-6)\cdot\lim_{x\to4}(2x-5)$.`),
         st(r`גבול של פולינום שווה לערכו בנקודה: $(16-6)(8-5)=10\cdot3=30$.`)],
        [r`$$\lim_{x\to4}(x^2-6)(2x-5)=\lim_{x\to4}(x^2-6)\cdot\lim_{x\to4}(2x-5)=(4^2-6)(2\cdot4-5)=30$$`])),
      ex('E7007', r`5.3`, LAWS + r`$$\lim_{t\to2}\frac{3t+5}{4-5t}$$`, gen('E7007.g',
        r`$-\tfrac{11}6$`,
        [st(r`פונקציה רציונלית, והמכנה בנקודה $4-10=-6\ne0$: $2$ בתחום ההגדרה, ולכן הגבול הוא הערך בנקודה: $\tfrac{6+5}{-6}=-\tfrac{11}6$.`)],
        [r`$$\lim_{t\to2}\frac{3t+5}{4-5t}=\frac{3\cdot2+5}{4-5\cdot2}=\frac{11}{-6}=-\frac{11}6$$`])),
      ex('E7008', r`5.7`, LAWS + r`$$\lim_{x\to16}\frac{-3\sqrt[4]x+\sqrt x}{\sqrt[4]{x^3}-7}$$`, gen('E7008.g',
        r`$-2$`,
        [st(r`גבול של מנה הוא מנת הגבולות, אם שניהם קיימים וגבול המכנה $\ne0$: מפרקים ל־$\dfrac{\lim(-3\sqrt[4]x+\sqrt x)}{\lim(\sqrt[4]{x^3}-7)}$ ובודקים אחר כך שהמכנה $\ne0$.`),
         st(r`גבול של סכום/הפרש וכפל בקבוע: $\dfrac{-3\lim\sqrt[4]x+\lim\sqrt x}{\lim\sqrt[4]{x^3}-\lim7}$.`),
         st(r`גבול של שורש הוא שורש הגבול ($16>0$, הביטויים מוגדרים): $\dfrac{-3\cdot2+4}{8-7}=\dfrac{-2}1=-2$. המכנה $1\ne0$, ולכן הפירוק בצעד הראשון מותר.`, r`$\sqrt[4]{16^3}=\left(\sqrt[4]{16}\right)^3=2^3=8$.`)],
        [r`$$\lim_{x\to16}\frac{-3\sqrt[4]x+\sqrt x}{\sqrt[4]{x^3}-7}=\frac{\lim(-3\sqrt[4]x+\sqrt x)}{\lim(\sqrt[4]{x^3}-7)}=\frac{-3\lim\sqrt[4]x+\lim\sqrt x}{\lim\sqrt[4]{x^3}-\lim7}$$`, r`$$=\frac{-3\sqrt[4]{16}+\sqrt{16}}{\sqrt[4]{16^3}-7}=\frac{-6+4}{8-7}=-2$$`])),
      add(ex('E7009', r`5.9`, LAWS + r`$$\lim_{x\to5}\left(\sqrt{25-x^2}+3x\right)$$`, gen('E7009.g',
        r`לא ניתן: $\sqrt{25-x^2}$ לא מוגדרת מימין ל־$5$`,
        [st(r`$\sqrt{25-x^2}$ מוגדרת רק כש־$25-x^2\ge0$, כלומר $-5\le x\le5$. מימין ל־$5$ אין ערכים.`),
         st(r`הגבול $\lim_{x\to5}$ דורש שהפונקציה תהיה מוגדרת בסביבה נקובה של $5$, משני הצדדים, ומשפט השורש דורש שהביטוי יהיה מוגדר. לכן אי אפשר לחשב: "לא ניתן".`, r`$L=\lim(25-x^2)=0$, ובשורש זוגי עם $L=0$ צריך $25-x^2\ge0$ בסביבה נקובה, וזה לא מתקיים. מצד שמאל בלבד הערכים מתקרבים ל־$0+15=15$: זה גבול חד־צדדי, שנלמד בהמשך.`)],
        [r`$$25-x^2\ge0\iff-5\le x\le5$$`, r`$$\text{אין סביבה נקובה של }5\text{ בתחום}\ \Rightarrow\ \text{לא ניתן}$$`],
        { x: [-12, 14], y: [-17, 17], curves: [{ f: x => (x * x > 25 ? NaN : Math.sqrt(25 - x * x) + 3 * x), label: r`\sqrt{25-x^2}+3x`, at: 1, side: 'above' }], points: [{ x: 5, y: 15, label: r`(5,15)`, side: 'right' }, { x: -5, y: -15, label: r`(-5,-15)`, side: 'right' }] })), {
        id: 'E7009.a', kind: 'L4', addedAfter: 'L4', label: r`גבולות חד־צדדיים`,
        answer: r`לא ניתן: $\lim_{x\to5^+}$ לא קיים (הביטוי לא מוגדר מימין ל־$5$), והגבול משמאל הוא $\lim_{x\to5^-}=15$`,
        steps: [
          { t: r`$\sqrt{25-x^2}$ מוגדרת רק ב־$[-5,5]$: מימין ל־$5$ אין ערכים, ולכן $\lim_{x\to5^+}$ לא קיים.`, refs: ['L4.one-sided'] },
          { t: r`משמאל: חוקי הגבולות תקפים גם לגבול חד־צדדי. $\lim_{x\to5^-}(25-x^2)=0$ ו־$25-x^2>0$ ב־$(-5,5)$, ולכן $\lim_{x\to5^-}\sqrt{25-x^2}=0$, ו־$\lim_{x\to5^-}\left(\sqrt{25-x^2}+3x\right)=0+15=15$.`, refs: ['L4.one-sided', 'L3.substitute'], why: r`בשורש זוגי עם גבול $0$ צריך שמה שמתחתיו יהיה אי־שלילי בצד שבודקים, וכאן זה מתקיים רק משמאל.` },
          { t: r`הגבול $\lim_{x\to5}$ קיים רק אם שני הצדדים קיימים ושווים. הצד הימני לא קיים, ולכן התשובה נשארת "לא ניתן", ומה שאפשר לחשב הוא הגבול משמאל, $15$.`, refs: ['L4.one-sided'] },
        ],
        math: [r`$$25-x^2\ge0\iff-5\le x\le5\ \Rightarrow\ \nexists\lim_{x\to5^+}$$`, r`$$\lim_{x\to5^-}\left(\sqrt{25-x^2}+3x\right)=\sqrt0+15=15$$`, r`$$\nexists\lim_{x\to5^+}\ \Rightarrow\ \nexists\lim_{x\to5}\quad(\text{לא ניתן})$$`],
        graph: { x: [-12, 14], y: [-17, 17], curves: [{ f: x => (x * x > 25 ? NaN : Math.sqrt(25 - x * x) + 3 * x), label: r`\sqrt{25-x^2}+3x`, at: 1, side: 'above' }], points: [{ x: 5, y: 15, label: r`(5,15)`, side: 'right' }] },
      }),
    ],
  },
  {
    id: 'G705', lesson: 'L3', homework: 'L3', title: r`גבולות מהצורה 0 חלקי 0`, pdf: BOOK_PDF, page: 115,
    ex: [
      ex('E7010', r`6.1`, CALC + r`$$\lim_{x\to5}\frac{x^2-25}{-3x^2+14x+5}$$`, gen('E7010.g',
        r`$-\tfrac58$`,
        [st(r`הצבה: $\tfrac{25-25}{-75+70+5}=\tfrac00$. אי אפשר להשתמש בכלל המנה (גבול המכנה $0$).`),
         st(r`$5$ שורש של המונה ושל המכנה, ולכן $(x-5)$ מחלק את שניהם: $x^2-25=(x-5)(x+5)$, $-3x^2+14x+5=-(3x^2-14x-5)=-(x-5)(3x+1)$. מצמצמים, כי $x\ne5$.`),
         st(r`עכשיו המכנה לא מתאפס ב־$5$: מציבים, $\tfrac{10}{-16}=-\tfrac58$.`)],
        [r`$$\lim_{x\to5}\frac{x^2-25}{-3x^2+14x+5}\overset{\frac00}=\lim_{x\to5}\frac{(x-5)(x+5)}{-(x-5)(3x+1)}=\lim_{x\to5}\frac{x+5}{-(3x+1)}=\frac{10}{-16}=-\frac58$$`])),
      ex('E7011', r`6.4`, CALC + r`$$\lim_{x\to1}\frac{3x^4-5x^3+x+1}{x^3+x^2-2}$$`, gen('E7011.g',
        r`$-\tfrac25$`,
        [st(r`הצבה: $\tfrac{3-5+1+1}{1+1-2}=\tfrac00$.`),
         st(r`$1$ שורש של שניהם, ולכן מחלקים כל אחד ב־$(x-1)$ (חילוק פולינומים): $3x^4-5x^3+x+1=(x-1)(3x^3-2x^2-2x-1)$ ו־$x^3+x^2-2=(x-1)(x^2+2x+2)$.`, r`בחילוק כותבים את האיבר החסר $0x^2$ במונה.`),
         st(r`מצמצמים ($x\ne1$) ומציבים: המכנה $1+2+2=5\ne0$, והמונה $3-2-2-1=-2$.`)],
        [r`$$\lim_{x\to1}\frac{3x^4-5x^3+x+1}{x^3+x^2-2}\overset{\frac00}=\lim_{x\to1}\frac{(x-1)(3x^3-2x^2-2x-1)}{(x-1)(x^2+2x+2)}$$`, r`$$=\lim_{x\to1}\frac{3x^3-2x^2-2x-1}{x^2+2x+2}=\frac{3-2-2-1}{1+2+2}=-\frac25$$`])),
      ex('E7012', r`6.8`, CALC + r`$$\lim_{x\to2}\frac{\sqrt{3x-1}-\sqrt{2x+1}}{x^2+x-6}$$`, gen('E7012.g',
        r`$\tfrac1{10\sqrt5}$`,
        [st(r`הצבה: $\tfrac{\sqrt5-\sqrt5}{4+2-6}=\tfrac00$.`),
         st(r`כופלים מונה ומכנה בצמוד של המונה, $\sqrt{3x-1}+\sqrt{2x+1}$: המונה נהיה $(3x-1)-(2x+1)=x-2$. המכנה: $x^2+x-6=(x-2)(x+3)$.`),
         st(r`מצמצמים את $(x-2)$ ומציבים: $\dfrac1{5\cdot2\sqrt5}=\dfrac1{10\sqrt5}$.`)],
        [r`$$\lim_{x\to2}\frac{\sqrt{3x-1}-\sqrt{2x+1}}{x^2+x-6}\overset{\frac00}=\lim_{x\to2}\frac{(3x-1)-(2x+1)}{(x^2+x-6)\left(\sqrt{3x-1}+\sqrt{2x+1}\right)}$$`, r`$$=\lim_{x\to2}\frac{x-2}{(x-2)(x+3)\left(\sqrt{3x-1}+\sqrt{2x+1}\right)}=\frac1{5\cdot2\sqrt5}=\frac1{10\sqrt5}$$`])),
      ex('E7013', r`6.9`, CALC + r`$$\lim_{x\to4}\frac{\sqrt{3x-10}-\sqrt2}{\sqrt3-\sqrt{x-1}}$$`, gen('E7013.g',
        r`$-3\sqrt{\tfrac32}$`,
        [st(r`הצבה: $\tfrac{\sqrt2-\sqrt2}{\sqrt3-\sqrt3}=\tfrac00$. השורש מופיע גם במונה וגם במכנה, ולכן כופלים <b>בשני הצמודים</b>. הגבולות שלהם: $\sqrt{3x-10}+\sqrt2\to2\sqrt2\ne0$ ו־$\sqrt3+\sqrt{x-1}\to2\sqrt3\ne0$.`, r`שמירת סימן: יש סביבה של $4$ שבה הצמודים לא מתאפסים, ולכן מותר לכפול ולחלק בהם.`),
         st(r`המונה כפול צמודו: $(3x-10)-2=3(x-4)$. המכנה כפול צמודו: $3-(x-1)=4-x=-(x-4)$.`),
         st(r`מצמצמים את $(x-4)$ ומציבים: $\dfrac{3\cdot2\sqrt3}{-2\sqrt2}=-3\sqrt{\tfrac32}$.`)],
        [r`$$\lim_{x\to4}\frac{\sqrt{3x-10}-\sqrt2}{\sqrt3-\sqrt{x-1}}\overset{\frac00}=\lim_{x\to4}\frac{\big((3x-10)-2\big)\left(\sqrt3+\sqrt{x-1}\right)}{\big(3-(x-1)\big)\left(\sqrt{3x-10}+\sqrt2\right)}$$`, r`$$=\lim_{x\to4}\frac{3(x-4)\left(\sqrt3+\sqrt{x-1}\right)}{-(x-4)\left(\sqrt{3x-10}+\sqrt2\right)}=\frac{3\cdot2\sqrt3}{-2\sqrt2}=-3\sqrt{\frac32}$$`])),
      ex('E7014', r`6.11`, CALC + r`$$\lim_{x\to-2}\frac{1-\sqrt[3]{2x+5}}{x^2-4}\qquad\text{רמז: }a^3-b^3=(a-b)(a^2+ab+b^2)$$`, gen('E7014.g',
        r`$\tfrac16$`,
        [st(r`הצבה: $\sqrt[3]{-4+5}=1$, ולכן $\tfrac{1-1}{4-4}=\tfrac00$.`),
         st(r`$a=1$, $b=\sqrt[3]{2x+5}$: כופלים מונה ומכנה ב־$a^2+ab+b^2=1+\sqrt[3]{2x+5}+\sqrt[3]{(2x+5)^2}$, והמונה נהיה $1-(2x+5)=-2(x+2)$. המכנה: $x^2-4=(x-2)(x+2)$.`, r`$a^3-b^3$ מוציא את השורש השלישי כמו שהצמוד מוציא שורש ריבועי.`),
         st(r`מצמצמים את $(x+2)$ ומציבים: הסוגר הוא $1+1+1=3$, ולכן $\dfrac{-2}{(-4)\cdot3}=\dfrac16$.`)],
        [r`$$\lim_{x\to-2}\frac{1-\sqrt[3]{2x+5}}{x^2-4}\overset{\frac00}=\lim_{x\to-2}\frac{1-(2x+5)}{(x^2-4)\left(1+\sqrt[3]{2x+5}+\sqrt[3]{(2x+5)^2}\right)}$$`, r`$$=\lim_{x\to-2}\frac{-2(x+2)}{(x-2)(x+2)\left(1+\sqrt[3]{2x+5}+\sqrt[3]{(2x+5)^2}\right)}=\frac{-2}{-4\cdot3}=\frac16$$`])),
      ex('E7015', r`6.12`, CALC + r`$$\lim_{x\to-1}\left[\frac1{x+1}\left(1-\frac1{\sqrt{x+2}}\right)\right]$$`, gen('E7015.g',
        r`$\tfrac12$`,
        [st(r`הצבה: $\tfrac1{x+1}$ לא מוגדרת ב־$-1$, והסוגריים שואפים ל־$1-1=0$. אי אפשר להשתמש בכלל המכפלה (הגבול של $\tfrac1{x+1}$ לא קיים), ולכן מכנסים לשבר אחד.`),
         st(r`$1-\tfrac1{\sqrt{x+2}}=\tfrac{\sqrt{x+2}-1}{\sqrt{x+2}}$, ולכן הביטוי הוא $\dfrac{\sqrt{x+2}-1}{(x+1)\sqrt{x+2}}$, מהצורה $\tfrac00$.`),
         st(r`כופלים בצמוד $\sqrt{x+2}+1$: המונה נהיה $(x+2)-1=x+1$.`),
         st(r`מצמצמים את $(x+1)$ ומציבים: $\dfrac1{\sqrt1\left(\sqrt1+1\right)}=\dfrac12$.`)],
        [r`$$\lim_{x\to-1}\frac1{x+1}\left(1-\frac1{\sqrt{x+2}}\right)=\lim_{x\to-1}\frac{\sqrt{x+2}-1}{(x+1)\sqrt{x+2}}\overset{\frac00}=\lim_{x\to-1}\frac{(x+2)-1}{(x+1)\sqrt{x+2}\left(\sqrt{x+2}+1\right)}$$`, r`$$=\lim_{x\to-1}\frac1{\sqrt{x+2}\left(\sqrt{x+2}+1\right)}=\frac1{1\cdot2}=\frac12$$`])),
    ],
  },
  {
    id: 'G706', lesson: 'L4', homework: 'L4', title: r`גבול של מכפלה: גורם עם גבול שונה מאפס`, pdf: BOOK_PDF, page: 115,
    ex: [
      ex('E7016', r`7.2`, r`<p>חשבו את הגבול אם הוא קיים. אם לא, נמקו מדוע.</p>$$\lim_{x\to0}\left[\sqrt[3]{x-8}\cdot\sin\left(\frac1x\right)\right]$$`, gen('E7016.g',
        r`לא קיים`,
        [st(r`$\lim_{x\to0}\sqrt[3]{x-8}=\sqrt[3]{-8}=-2\ne0$ (גבול של שורש), ו־$\lim_{x\to0}\sin\tfrac1x$ לא קיים. אפיסה כפול חסומה לא חלה כאן: הגורם הראשון לא שואף ל־$0$.`),
         st(r`נניח בשלילה שהגבול קיים ושווה $L$. כיוון ש־$\lim\sqrt[3]{x-8}=-2\ne0$, לפי חוק המנה $\lim_{x\to0}\sin\tfrac1x=\lim_{x\to0}\dfrac{\sqrt[3]{x-8}\sin\frac1x}{\sqrt[3]{x-8}}=\dfrac L{-2}$ קיים. סתירה.`, r`זו ההוכחה של טענה 15; בפתרון מספיק לצטט אותה.`),
         st(r`לכן הגבול לא קיים (טענה 15: גבול שונה מאפס כפול פונקציה בלי גבול).`)],
        [r`$$\lim_{x\to0}\sqrt[3]{x-8}=-2\ne0,\qquad\nexists\lim_{x\to0}\sin\tfrac1x$$`, r`$$\text{טענה 15}\ \Rightarrow\ \nexists\lim_{x\to0}\left[\sqrt[3]{x-8}\sin\tfrac1x\right]$$`])),
    ],
  },
  {
    id: 'G707', lesson: 'L4', homework: 'L4', title: r`משפט הסנדוויץ'`, pdf: BOOK_PDF, page: 116,
    ex: [
      ex('E7017', r`8`, r`<p>הוכיחו שאם בסביבת $x=1$ מתקיים $0\le f(x)\le c$ עבור $c$ קבוע ממשי, אז</p>$$\lim_{x\to1}\left[(x-1)^4f(x)\right]=0$$`, gen('E7017.g',
        r`$0\le(x-1)^4f(x)\le c(x-1)^4$, ושני החסמים שואפים ל־$0$: לפי משפט הסנדוויץ' הגבול $0$`,
        [st(r`$(x-1)^4\ge0$, ולכן מותר לכפול בו את $0\le f(x)\le c$ בלי להפוך את הכיוון: בסביבה של $1$, $0\le(x-1)^4f(x)\le c(x-1)^4$.`),
         st(r`שני החסמים שואפים ל־$0$: $\lim_{x\to1}0=0$, ו־$\lim_{x\to1}c(x-1)^4=c\cdot0^4=0$ (הצבה בפולינום).`),
         st(r`לפי משפט הסנדוויץ', $\lim_{x\to1}(x-1)^4f(x)=0$.`, r`אפשר גם: $(x-1)^4\to0$ ו־$|f(x)|\le c$, אפיסה כפול חסומה. לא צריך לדעת אם ל־$f$ יש גבול.`)],
        [r`$$0\le f(x)\le c,\quad(x-1)^4\ge0\ \Rightarrow\ 0\le(x-1)^4f(x)\le c(x-1)^4$$`, r`$$\lim_{x\to1}0=0=\lim_{x\to1}c(x-1)^4$$`, r`ולכן לפי משפט הסנדוויץ' $\lim_{x\to1}(x-1)^4f(x)=0$.`])),
      ex('E7018', r`9.1`, r`<p>היעזרו במשפט הסנדוויץ' על מנת להוכיח ש־</p>$$\lim_{x\to0}\frac{x^2}{\sqrt{x^6+5x^4+3}}=0$$`, gen('E7018.g',
        r`$0\le\dfrac{x^2}{\sqrt{x^6+5x^4+3}}\le\dfrac{x^2}{\sqrt3}$, ושני החסמים שואפים ל־$0$`,
        [st(r`המכנה: $x^6+5x^4\ge0$ (חזקות זוגיות), ולכן $x^6+5x^4+3\ge3$, השורש מוגדר לכל $x$ ו־$\sqrt{x^6+5x^4+3}\ge\sqrt3$. כלומר $\dfrac1{\sqrt{x^6+5x^4+3}}\le\dfrac1{\sqrt3}$.`, r`חוסמים את המכנה מלמטה, כי מחלקים בו.`),
         st(r`כופלים ב־$x^2\ge0$: $\dfrac{x^2}{\sqrt{x^6+5x^4+3}}\le\dfrac{x^2}{\sqrt3}$. ומלמטה: המונה והמכנה אי־שליליים, ולכן הביטוי $\ge0$.`),
         st(r`$\lim_{x\to0}0=0$ וגם $\lim_{x\to0}\tfrac{x^2}{\sqrt3}=0$, ולכן לפי משפט הסנדוויץ' הגבול $0$.`, r`כאן גם הצבה נותנת $\tfrac0{\sqrt3}=0$; התרגיל מבקש את הסנדוויץ' כתרגול.`)],
        [r`$$x^6+5x^4+3\ge3\ \Rightarrow\ \frac1{\sqrt{x^6+5x^4+3}}\le\frac1{\sqrt3}$$`, r`$$0\le\frac{x^2}{\sqrt{x^6+5x^4+3}}\le\frac{x^2}{\sqrt3}\xrightarrow[x\to0]{}0$$`, r`ולכן לפי משפט הסנדוויץ' $\lim_{x\to0}\dfrac{x^2}{\sqrt{x^6+5x^4+3}}=0$.`],
        { x: [-2.5, 2.5], y: [-1, 3], curves: [{ f: x => x * x / Math.sqrt(x ** 6 + 5 * x ** 4 + 3), label: r`\tfrac{x^2}{\sqrt{x^6+5x^4+3}}`, at: 1.8, side: 'below' }, { f: x => x * x / Math.sqrt(3), label: r`\tfrac{x^2}{\sqrt3}`, at: -1.8, side: 'above', tone: 'b' }, { f: () => 0, label: r`0`, at: -2, side: 'below', tone: 'b' }] })),
      ex('E7019', r`9.2`, r`<p>היעזרו במשפט הסנדוויץ' על מנת להוכיח ש־$\lim_{x\to0}f(x)=0$ עבור</p>$$f(x)=\begin{cases}x^2,&x\text{ רציונלי}\\0,&x\text{ אי־רציונלי}\end{cases}$$`, gen('E7019.g',
        r`$0\le f(x)\le x^2$ לכל $x$, ו־$\lim_{x\to0}0=\lim_{x\to0}x^2=0$: הגבול $0$`,
        [st(r`בין אם $x$ רציונלי ובין אם לא: $0\le f(x)\le x^2$. לרציונלי זה $0\le x^2\le x^2$, ולאי־רציונלי $0\le0\le x^2$.`, r`חוסמים את שני הענפים באותם שני חסמים, כי בכל סביבה יש נקודות משני הסוגים.`),
         st(r`$\lim_{x\to0}0=0$ וגם $\lim_{x\to0}x^2=0$, ולכן לפי משפט הסנדוויץ' $\lim_{x\to0}f(x)=0$.`)],
        [r`$$x\in\mathbb Q:\ 0\le x^2\le x^2,\qquad x\notin\mathbb Q:\ 0\le0\le x^2$$`, r`$$0\le f(x)\le x^2,\qquad\lim_{x\to0}0=\lim_{x\to0}x^2=0$$`, r`ולכן לפי משפט הסנדוויץ' $\lim_{x\to0}f(x)=0$.`])),
    ],
  },
  {
    id: 'G708', lesson: 'L4', homework: 'L4', title: r`שאלה מסכמת: תחום וגבולות`, pdf: BOOK_PDF, page: 116,
    ex: [
      ex('E7020', r`10`, r`<p>נתונות הפונקציות $f(x)=\dfrac{\sqrt{x+5}-\sqrt{5-x}}{x^2+x}$, $h(x)=\dfrac{\left\vert x^2-x\right\vert}x$ ו־$g(x)=\sin\left(\dfrac1x\right)$.</p><p><b>א.</b> קבעו את תחום ההגדרה של כל אחת מהפונקציות הנתונות.<br><b>ב.</b> בדקו האם קיימים הגבולות הבאים. אם כן, חשבו אותם ונמקו; אחרת נמקו!</p><p>1. $\lim_{x\to0}f(x)$<br>2. $\lim_{x\to0}h(x)$<br>3. $\lim_{x\to0}\left[x^2\cdot g(x)\right]$<br>4. $\lim_{x\to0}\left[f(x)\cdot g(x)\right]$</p>`, gen('E7020.g',
        r`א. $f$: $[-5,5]\setminus\{-1,0\}$; $h$ ו־$g$: $x\ne0$<br>ב1. $\tfrac1{\sqrt5}$<br>ב2. לא קיים (מימין $1$, משמאל $-1$)<br>ב3. $0$<br>ב4. לא קיים`,
        [st(r`<b>א.</b> $f$: $x+5\ge0$, $5-x\ge0$ ו־$x^2+x=x(x+1)\ne0$, כלומר $[-5,5]\setminus\{-1,0\}$. $h$ ו־$g$: רק $x\ne0$.`),
         st(r`<b>ב1.</b> הצבה נותנת $\tfrac00$. כופלים בצמוד $\sqrt{x+5}+\sqrt{5-x}$: המונה נעשה $(x+5)-(5-x)=2x$, ומצמצמים את $x$: $\dfrac2{(x+1)\left(\sqrt{x+5}+\sqrt{5-x}\right)}\to\dfrac2{1\cdot2\sqrt5}=\dfrac1{\sqrt5}$.`),
         st(r`<b>ב2.</b> $\left\vert x^2-x\right\vert=|x|\cdot|x-1|$, וליד $0$: $|x-1|=1-x$. מימין $|x|=x$ ולכן $h(x)=1-x\to1$; משמאל $|x|=-x$ ולכן $h(x)=x-1\to-1$. הגבולות החד־צדדיים שונים, ולכן $\lim_{x\to0}h$ לא קיים.`),
         st(r`<b>ב3.</b> $x^2\to0$ ו־$\left\vert\sin\tfrac1x\right\vert\le1$: אפיסה כפול חסומה, ולכן הגבול $0$.`),
         st(r`<b>ב4.</b> מ־ב1, $\lim_{x\to0}f=\tfrac1{\sqrt5}\ne0$, ו־$\lim_{x\to0}\sin\tfrac1x$ לא קיים. לפי טענה 15, $\lim_{x\to0}f(x)g(x)$ לא קיים.`)],
        [r`$$\text{א}\qquad D_f=[-5,5]\setminus\{-1,0\},\quad D_h=D_g=\{x\ne0\}$$`, r`$$\text{ב1}\qquad\lim_{x\to0}\frac{2x}{x(x+1)\left(\sqrt{x+5}+\sqrt{5-x}\right)}=\frac2{2\sqrt5}=\frac1{\sqrt5}$$`, r`$$\text{ב2}\qquad\lim_{x\to0^+}(1-x)=1\ne-1=\lim_{x\to0^-}(x-1)$$`, r`$$\text{ב3}\qquad x^2\to0,\ \left\vert\sin\tfrac1x\right\vert\le1\ \Rightarrow\ 0$$`, r`$$\text{ב4}\qquad\tfrac1{\sqrt5}\ne0,\ \nexists\lim g\ \Rightarrow\ \nexists\lim fg$$`],
        { x: [-3, 3], y: [-4, 2], curves: [{ f: x => (x === 0 ? NaN : Math.abs(x * x - x) / x), label: r`h`, at: 2, side: 'above' }], points: [{ x: 0, y: 1, label: r`1`, side: 'right' }, { x: 0, y: -1, label: r`-1`, side: 'left' }] })),
    ],
  },
];

import type { ExerciseGroup, Exercise, Graph, Solution, Step } from '../../types';
import { BOOK_PDF } from './_shared';

const r = String.raw;

/**
 * Book 1, "תרגיל – משפט ערך הביניים" (printed 170, PDF 173), all of it: homework.md of lesson 6 assigns "1–6". The same page is
 * printed 4 in book 2 (PDF 8), where the worked solution `answers 2/אינפי2-תשעז-1פתרון תרגיל משפט ערך הביניים-2.pdf` places it
 * ("עמוד 4"); it solves 2.1–2.3, 3א, 4א–ב and 6, and sets the style: define h = f − g (or f − w), continuity by the rules, the
 * values or one-sided limits at the ends, then the theorem. The book prints no answers for this page. Ids: E11000–E11999,
 * G1100–G1199.
 */
const st = (t: string, refs: string[], why?: string): Step => ({ t, refs, ...(why ? { why } : {}) });
const sol = (id: string, answer: string, steps: Step[], math: string[], graph?: Graph): Solution =>
  ({ id, kind: 'L6', label: r`פתרון`, answer, steps, math, ...(graph ? { graph } : {}) });
const ex = (id: string, num: string, prob: string, s: Solution): Exercise => ({ id, num, prob, sols: [s] });

const USE = r`<p>היעזרו במשפט ערך הביניים כדי להוכיח:</p>`;
const F4 = r`<p>תהי $f(x)=\dfrac{2x^3+x^2+x-1}{x(x-3)}$.</p>`;
const F5 = r`<p>תהי $f(x)=\begin{cases}\dfrac1x,&0<x\le1\\100,&x=0\end{cases}$.</p>`;
const FG3 = r`<p>נתונות פונקציות $f(x)$ ו־$g(x)$ המוגדרות בקטע $[a,b]$, כך ש־$f(a)>g(a)$ ו־$f(b)<g(b)$.</p>`;

const f4 = (x: number) => (x === 0 || x === 3 ? NaN : (2 * x ** 3 + x * x + x - 1) / (x * (x - 3)));

export const ivt: ExerciseGroup[] = [
  {
    id: 'G1100', lesson: 'L6', homework: 'L6', title: r`משפט ערך הביניים: אימות וקיום פתרון`, pdf: BOOK_PDF, page: 173,
    ex: [
      ex('E11000', r`1`, r`<p>נתונה הפונקציה $f(x)=2x^2-3x+1$ בקטע הסגור $[-1,2]$. אמתו את משפט ערך הביניים על ידי מציאת $c$ כך ש־$-1<c<2$ והמקיים $f(c)=w$, עבור $w$ כלשהו כך ש־$f(-1)>w>f(2)$.</p>`, sol('E11000.a',
        r`$f(-1)=6$, $f(2)=3$; לכל $3<w<6$: $c=\dfrac{3-\sqrt{1+8w}}4$, ואז $-1<c<-\tfrac12$`,
        [st(r`$f$ פולינום, רציפה ב־$[-1,2]$. $f(-1)=2+3+1=6$ ו־$f(2)=8-6+1=3$, ולכן $w$ הוא מספר כלשהו בין $3$ ל־$6$.`, ['L5.continuity-rules', 'L6.ivt']),
         st(r`פותרים $f(c)=w$: $2c^2-3c+1-w=0$, ולכן $c=\dfrac{3\pm\sqrt{9-8(1-w)}}4=\dfrac{3\pm\sqrt{1+8w}}4$.`, ['L1.from-end']),
         st(r`ל־$3<w<6$: $25<1+8w<49$, כלומר $5<\sqrt{1+8w}<7$. עם $+$: $2<c<2.5$, מחוץ לקטע. עם $-$: $-1<c<-\tfrac12$, בתוך $(-1,2)$. זה ה־$c$ שהמשפט מבטיח.`, ['L1.order', 'L6.ivt'])],
        [r`$$f(-1)=6,\quad f(2)=3,\qquad3<w<6$$`, r`$$2c^2-3c+1=w\iff c=\frac{3\pm\sqrt{1+8w}}4$$`, r`$$5<\sqrt{1+8w}<7\ \Rightarrow\ c=\frac{3-\sqrt{1+8w}}4\in\left(-1,-\tfrac12\right)\subset(-1,2)$$`],
        { x: [-2, 3], y: [-1, 7], curves: [{ f: x => 2 * x * x - 3 * x + 1, label: r`f`, at: 2.4, side: 'above' }], lines: [{ y: 4.5, label: r`w` }], points: [{ x: -1, y: 6, label: r`(-1,6)`, side: 'right' }, { x: 2, y: 3, label: r`(2,3)`, side: 'right' }, { x: (3 - Math.sqrt(37)) / 4, y: 4.5, label: r`c`, side: 'left' }] })),
      ex('E11001', r`2.1`, USE + r`<p>לפונקציה $f(x)=2x^5-4x^3+x^2-1$ יש לפחות שורש אחד בקטע $[1,2]$.</p>`, sol('E11001.a',
        r`$f(1)=-2<0$, $f(2)=35>0$, ו־$f$ רציפה: יש $c\in(1,2)$ עם $f(c)=0$`,
        [st(r`$f$ פולינום, ולכן רציפה בכל $\mathbb R$ ובפרט ב־$[1,2]$.`, ['L5.continuity-rules']),
         st(r`$f(1)=2-4+1-1=-2<0$ ו־$f(2)=64-32+4-1=35>0$: סימנים מנוגדים בקצוות.`, ['L6.ivt-root']),
         st(r`לפי המסקנה ממשפט ערך הביניים קיים $c\in(1,2)$ עם $f(c)=0$, כלומר $2c^5-4c^3+c^2-1=0$.`, ['L6.ivt-root'])],
        [r`$f$ רציפה ב־$[1,2]$ (פולינום).`, r`$$f(1)=-2<0,\qquad f(2)=35>0$$`, r`$$\Rightarrow\ \exists c\in(1,2):\ f(c)=0$$`])),
      ex('E11002', r`2.2`, USE + r`<p>קיים מספר ממשי $a>0$ כך ש־$f(a)=50$ עבור $f(x)=2x^3-4x^2+5x-8$.</p>`, sol('E11002.a',
        r`$f(0)=-8<50<76=f(4)$ ו־$f$ רציפה: יש $a\in(0,4)$ עם $f(a)=50$`,
        [st(r`$f$ פולינום, רציפה ב־$[0,4]$.`, ['L5.continuity-rules']),
         st(r`מחפשים קטע שבו $50$ בין ערכי הקצוות: $f(0)=-8<50$ ו־$f(4)=128-64+20-8=76>50$.`, ['L6.ivt'], r`כל קצה ימני שבו $f>50$ מתאים; $4$ הוא הראשון השלם ($f(3)=31$).`),
         st(r`לפי משפט ערך הביניים קיים $a\in(0,4)$ עם $f(a)=50$, ו־$a>0$. ($a$ לא בקצה, כי שם הערכים $-8$ ו־$76$.)`, ['L6.ivt'])],
        [r`$$f(0)=-8<50<76=f(4)$$`, r`$$f\ \text{רציפה ב־}[0,4]\ \Rightarrow\ \exists a\in(0,4):\ f(a)=50$$`])),
      ex('E11003', r`2.3`, USE + r`<p>הגרפים של $f(x)=x^3+2x^2+4$ ו־$g(x)=-x^3+9x^2-8x+7$ חותכים זה את זה בין $x=-2$ ל־$x=2$.</p>`, sol('E11003.a',
        r`$h=f-g=2x^3-7x^2+8x-3$: $h(-2)=-63<0<1=h(2)$, ולכן יש $c\in(-2,2)$ עם $f(c)=g(c)$`,
        [st(r`נקודת חיתוך היא $c$ עם $f(c)=g(c)$. נגדיר $h(x)=f(x)-g(x)=2x^3-7x^2+8x-3$, פולינום רציף ב־$[-2,2]$.`, ['L6.ivt-root', 'L5.continuity-rules']),
         st(r`$h(-2)=-16-28-16-3=-63<0$ ו־$h(2)=16-28+16-3=1>0$.`, ['L6.ivt-root']),
         st(r`לכן קיים $c\in(-2,2)$ עם $h(c)=0$, כלומר $f(c)=g(c)$: שם הגרפים נחתכים.`, ['L6.ivt-root'], r`כאן אפשר גם לנחש: $h(1)=0$. אבל המשפט מוכיח קיום בלי לפתור.`)],
        [r`$$h(x)=f(x)-g(x)=2x^3-7x^2+8x-3$$`, r`$$h(-2)=-63<0<1=h(2)$$`, r`$$\Rightarrow\ \exists c\in(-2,2):\ h(c)=0\iff f(c)=g(c)$$`])),
    ],
  },
  {
    id: 'G1101', lesson: 'L6', homework: 'L6', title: r`פתרון בקטע פתוח, ותנאי הרציפות`, pdf: BOOK_PDF, page: 173,
    ex: [
      ex('E11004', r`3א`, FG3 + r`<p>נתון ש־$f(x)$ ו־$g(x)$ רציפות ב־$[a,b]$. הוכיחו כי למשוואה $f(x)=g(x)$ יש לפחות פתרון אחד בקטע הפתוח $(a,b)$.</p>`, sol('E11004.a',
        r`הוכחה: $h=f-g$ רציפה, $h(a)>0>h(b)$, ולכן יש $c\in(a,b)$ עם $h(c)=0$`,
        [st(r`נגדיר $h(x)=f(x)-g(x)$. $h$ רציפה ב־$[a,b]$ כהפרש של רציפות.`, ['L5.continuity-rules', 'L6.ivt-root']),
         st(r`$h(a)=f(a)-g(a)>0$ ו־$h(b)=f(b)-g(b)<0$. לפי משפט ערך הביניים קיים $c$ בקטע עם $h(c)=0$.`, ['L6.ivt-root']),
         st(r`$c\ne a$ כי $h(a)>0=h(c)$, ו־$c\ne b$ כי $h(b)<0$. לכן $c\in(a,b)$ ו־$f(c)=g(c)$.`, ['L6.ivt-root'])],
        [r`$$h=f-g\ \text{רציפה ב־}[a,b],\qquad h(a)>0,\ h(b)<0$$`, r`$$\Rightarrow\ \exists c:\ h(c)=0;\quad h(a)\ne0\ne h(b)\ \Rightarrow\ c\in(a,b),\ f(c)=g(c)$$`])),
      ex('E11005', r`3ב`, FG3 + r`<p>הוכיחו שהטענה ב־א אינה נכונה אם $f(x)$ ו־$g(x)$ אינן רציפות בקטע $[a,b]$.</p>`, sol('E11005.a',
        r`דוגמה נגדית: ב־$[0,1]$, $g(x)=0$ ו־$f(x)=1$ ל־$x\le\tfrac12$, $f(x)=-1$ ל־$x>\tfrac12$. אז $f(0)>g(0)$, $f(1)<g(1)$, ו־$f\ne g$ בכל נקודה`,
        [st(r`מספיקה דוגמה אחת שבה כל הנתונים מתקיימים חוץ מהרציפות, והמסקנה לא. ניקח $[a,b]=[0,1]$, $g(x)=0$, ו־$f$ שקופצת מעל $g$ אל מתחתיה בלי לעבור דרכה.`, ['L3.counterexample']),
         st(r`$f(x)=1$ ל־$0\le x\le\tfrac12$ ו־$f(x)=-1$ ל־$\tfrac12<x\le1$. אז $f(0)=1>0=g(0)$ ו־$f(1)=-1<0=g(1)$, אבל $f(x)\in\{1,-1\}$, ולכן $f(x)\ne g(x)$ לכל $x$.`, ['L6.ivt']),
         st(r`$f$ לא רציפה ב־$\tfrac12$ (משמאל $1$, מימין $-1$): בדיוק תנאי הרציפות חסר, והמשפט לא חל.`, ['L5.classify'])],
        [r`$$[a,b]=[0,1],\quad g(x)=0,\quad f(x)=\begin{cases}1,&0\le x\le\frac12\\-1,&\frac12<x\le1\end{cases}$$`, r`$$f(0)=1>0=g(0),\qquad f(1)=-1<0=g(1)$$`, r`$f(x)\ne g(x)$ לכל $x\in[0,1]$: הטענה לא נכונה בלי רציפות.`],
        { x: [-0.5, 1.5], y: [-1.5, 1.5], curves: [{ f: x => (x < 0 || x > 1 || Math.abs(x - 0.5) < 0.01 ? NaN : x <= 0.5 ? 1 : -1), label: r`f`, at: 0.25, side: 'above' }, { f: x => (x < 0 || x > 1 ? NaN : 0), label: r`g`, at: 0.8, side: 'above', tone: 'b' }] })),
      ex('E11006', r`4א`, F4 + r`<p>הוכיחו כי למשוואה $f(x)=0$ יש לפחות פתרון אחד בקטע $(0,3)$.</p>`, sol('E11006.a',
        r`$\lim_{x\to0^+}f=\infty$ ו־$\lim_{x\to3^-}f=-\infty$: יש $x_1<x_2$ ב־$(0,3)$ עם $f(x_1)>0>f(x_2)$, ובין שתיהן שורש`,
        [st(r`$f$ רציונלית, רציפה בכל $(0,3)$ (המכנה מתאפס רק ב־$0$ וב־$3$). אבל בקצוות היא לא מוגדרת, ולכן אי אפשר להציב בהם: מחשבים גבולות חד־צדדיים.`, ['L5.continuity-rules', 'L6.ivt-limits']),
         st(r`$\lim_{x\to0^+}f=\left(\tfrac{-1}{0^+\cdot(-3)}\right)=\left(\tfrac{-1}{0^-}\right)=\infty$, ולכן קיימת $x_1>0$ קרובה ל־$0$ עם $f(x_1)>0$. $\lim_{x\to3^-}f=\left(\tfrac{65}{3\cdot0^-}\right)=-\infty$, ולכן קיימת $x_2<3$ עם $f(x_2)<0$; אפשר לבחור $x_1<x_2$.`, ['L4.c-over-zero', 'L6.ivt-limits']),
         st(r`$f$ רציפה ב־$[x_1,x_2]$ ובעלת סימנים מנוגדים בקצוות, ולכן יש לה שורש ב־$(x_1,x_2)\subset(0,3)$.`, ['L6.ivt-root'])],
        [r`$$\lim_{x\to0^+}\frac{2x^3+x^2+x-1}{x(x-3)}=\left(\frac{-1}{0^+\cdot(-3)}\right)=\infty\ \Rightarrow\ \exists x_1>0:\ f(x_1)>0$$`, r`$$\lim_{x\to3^-}\frac{2x^3+x^2+x-1}{x(x-3)}=\left(\frac{65}{3\cdot0^-}\right)=-\infty\ \Rightarrow\ \exists x_2<3:\ f(x_2)<0$$`, r`$$x_1<x_2,\ f\ \text{רציפה ב־}[x_1,x_2]\ \Rightarrow\ \exists c\in(x_1,x_2)\subset(0,3):\ f(c)=0$$`],
        { x: [-1, 4], y: [-6, 6], curves: [{ f: f4, label: r`f`, at: 1, side: 'above' }], points: [{ x: 0, y: 0, label: r`0`, side: 'below' }, { x: 3, y: 0, label: r`3`, side: 'below' }] })),
      ex('E11007', r`4ב`, F4 + r`<p>הוכיחו כי גם למשוואה $f(x)=100$ יש לפחות פתרון אחד בקטע $(0,3)$.</p>`, sol('E11007.a',
        r`$g=f-100$: $\lim_{x\to0^+}g=\infty$, $\lim_{x\to3^-}g=-\infty$, ולכן יש $c\in(0,3)$ עם $f(c)=100$`,
        [st(r`נגדיר $g(x)=f(x)-100$, רציפה ב־$(0,3)$ כמו $f$.`, ['L6.ivt-root', 'L5.continuity-rules']),
         st(r`$\lim_{x\to0^+}g=\infty-100=\infty$ ו־$\lim_{x\to3^-}g=-\infty-100=-\infty$. לכן יש $0<x_1<x_2<3$ עם $g(x_1)>0$ ו־$g(x_2)<0$.`, ['L4.inf-arith', 'L6.ivt-limits']),
         st(r`לפי משפט ערך הביניים יש $c\in(x_1,x_2)$ עם $g(c)=0$, כלומר $f(c)=100$.`, ['L6.ivt-root'], r`אותו נימוק עובד לכל מספר במקום $100$: $f$ מקבלת ב־$(0,3)$ כל ערך ממשי.`)],
        [r`$$g(x)=f(x)-100$$`, r`$$\lim_{x\to0^+}g=\infty,\qquad\lim_{x\to3^-}g=-\infty$$`, r`$$\Rightarrow\ \exists c\in(0,3):\ g(c)=0\iff f(c)=100$$`])),
      ex('E11008', r`5א`, F5 + r`<p>הוכיחו כי $f(x)$ מקבלת בקטע $[0,1]$ כל ערך ביניים, כלומר: לכל $1\le p\le100$ קיים $c$ בקטע $[0,1]$ כך ש־$f(c)=p$.</p>`, sol('E11008.a',
        r`לכל $1\le p\le100$: $c=\tfrac1p\in\left[\tfrac1{100},1\right]$ ו־$f(c)=p$`,
        [st(r`$f(0)=100$ ו־$f(1)=1$, ולכן "ערך ביניים" הוא $p$ בין $1$ ל־$100$. כאן $f$ לא רציפה, ולכן לא משתמשים במשפט: מוצאים את $c$ במפורש.`, ['L6.ivt']),
         st(r`פותרים $\tfrac1c=p$: $c=\tfrac1p$. כש־$1\le p\le100$: $\tfrac1{100}\le c\le1$, ולכן $c\in(0,1]$, שם $f(c)=\tfrac1c=p$.`, ['L1.from-end'])],
        [r`$$f(0)=100,\qquad f(1)=1$$`, r`$$1\le p\le100\ \Rightarrow\ c=\frac1p\in\left[\frac1{100},1\right],\quad f(c)=\frac1{1/p}=p$$`])),
      ex('E11009', r`5ב`, F5 + r`<p>הוכיחו כי $f(x)$ אינה רציפה בקטע הסגור $[0,1]$.</p>`, sol('E11009.a',
        r`$\lim_{x\to0^+}f=\infty\ne100=f(0)$: $f$ לא רציפה מימין ב־$0$, ולכן לא רציפה ב־$[0,1]$`,
        [st(r`רציפות בקטע סגור דורשת רציפות מימין בקצה השמאלי: $\lim_{x\to0^+}f(x)=f(0)$.`, ['L5.interval-continuity']),
         st(r`$\lim_{x\to0^+}\tfrac1x=\left(\tfrac1{0^+}\right)=\infty$, לא $100$. לכן $f$ לא רציפה מימין ב־$0$ ולא רציפה ב־$[0,1]$.`, ['L4.c-over-zero']),
         st(r`יחד עם א: התנאי של משפט ערך הביניים (רציפות) מספיק אבל לא הכרחי. פונקציה לא רציפה יכולה לקבל כל ערך ביניים.`, ['L6.ivt'])],
        [r`$$\lim_{x\to0^+}f(x)=\lim_{x\to0^+}\frac1x=\infty\ne100=f(0)$$`, r`$f$ לא רציפה מימין ב־$0$ $\Rightarrow$ לא רציפה ב־$[0,1]$.`])),
      ex('E11010', r`6`, r`<p>נתונה הפונקציה $f(x)=\dfrac{x-1}{x(x-2)}$. הוכיחו כי למשוואה $f(x)=100$ יש לפחות פתרון אחד בקטע $(0,2)$.</p>`, sol('E11010.a',
        r`$g=f-100$: $\lim_{x\to0^+}g=\infty$, $\lim_{x\to2^-}g=-\infty$, ולכן יש $c\in(0,2)$ עם $f(c)=100$`,
        [st(r`$g(x)=f(x)-100$ רציפה ב־$(0,2)$ לפי כללי הרציפות (המכנה מתאפס רק ב־$0$ וב־$2$).`, ['L5.continuity-rules', 'L6.ivt-root']),
         st(r`$\lim_{x\to0^+}g=\left(\tfrac{-1}{0^+\cdot(-2)}\right)-100=\infty$ ו־$\lim_{x\to2^-}g=\left(\tfrac1{2\cdot0^-}\right)-100=-\infty$. לכן יש $0<x_1<x_2<2$ עם $g(x_1)>0>g(x_2)$.`, ['L4.c-over-zero', 'L6.ivt-limits']),
         st(r`$g$ רציפה ב־$[x_1,x_2]$ עם סימנים מנוגדים בקצוות: יש $c\in(x_1,x_2)$ עם $g(c)=0$, כלומר $f(c)=100$.`, ['L6.ivt-root'])],
        [r`$$g(x)=\frac{x-1}{x(x-2)}-100$$`, r`$$\lim_{x\to0^+}g=\left(\frac{-1}{0^+\cdot(-2)}\right)=\infty,\qquad\lim_{x\to2^-}g=\left(\frac1{2\cdot0^-}\right)=-\infty$$`, r`$$\Rightarrow\ \exists c\in(0,2):\ g(c)=0\iff f(c)=100$$`])),
    ],
  },
];

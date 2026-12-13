import type { Lesson } from '../../types';
import { BOOK_PDF, BOOK2_PDF } from '../exercises/_shared';

const r = String.raw;

/*
 * Reconstructed, like lessons 1–5: lesson 6 has no PDF of its own. The material is the second book (`infi book 2.pdf`, PDF pages
 * below): chapter 1, the intermediate value theorem (5–7; the same notes close book 1, PDF 170–172), and chapter 2, the derivative
 * up to the exercise sheet (9–21). homework.md assigns IVT "1–6" (book 1 printed 170, `exercises/ivt.ts`) and the derivative sheet
 * (book 2 printed 18–20, `exercises/derivative.ts`). No in-lesson exercises: the notes only work examples. One spoiler is avoided:
 * book 2 PDF 14–15 works $x\sin\frac1x$ and $x^2\sin\frac1x$ at $0$, which are homework 3.1 and 3.2, so s7 shows the method on
 * $x|x|$ instead and s8 leaves out the one-sided $x^2\sin\frac1x$.
 */

const ivtCurve = (x: number) => 0.5 + 0.675 * x + 0.8 * Math.sin(1.6 * x);
const quintic = (x: number) => x ** 5 + 2 * x ** 4 - 6 * x ** 3 + 2 * x - 3;
const corner = (x: number) => (x >= 1 ? x * x : x);
const cusp = (x: number) => Math.cbrt(x * x);

export const L6: Lesson = {
  id: 'L6',
  n: 6,
  date: '2026-12-08',
  title: r`משפט ערך הביניים, והנגזרת`,
  teacher: r`ד"ר אושרית שטוסל`,
  subtitle: r`שוחזר מחוברת אינפי 2 ומשיעורי הבית, בסגנון הפתרונות מהשנים הקודמות`,
  pdf: BOOK2_PDF,
  sections: [
    {
      id: 'L6.s1',
      page: 5,
      title: r`משפט ערך הביניים`,
      book: { pdf: BOOK_PDF, page: 170, label: r`חוברת אינפי 1, עמ' 167` },
      takeaway: r`
        <div class="stmt"><div class="k">משפט ערך הביניים (ללא הוכחה)</div><p>תהי $f$ <b>רציפה בקטע הסגור</b> $[a,b]$, ו־$w$ ערך בין $f(a)$ ל־$f(b)$, כלומר $f(a)<w<f(b)$ או $f(b)<w<f(a)$. אז קיימת נקודה $c$ בקטע הפתוח $(a,b)$ כך ש־$f(c)=w$.</p><p><b>ניסוח שקול:</b> אם $w$ בין $f(a)$ ל־$f(b)$ כולל שוויון, יש $c$ בקטע הסגור $[a,b]$ עם $f(c)=w$.</p></div>
        <div class="stmt"><div class="k">שימו לב לתנאי</div><p><b>תנאי הרציפות חשוב:</b> בלעדיו המשפט לא חל. אבל הוא <b>מספיק ולא הכרחי</b>.</p></div>
        <div class="stmt"><div class="k">איך משתמשים</div><p>בודקים רציפות בקטע סגור (לפי כללי הרציפות), מחשבים את $f$ בשני הקצוות, ומראים ש־$w$ ביניהם. כשצריך $c$ במפורש, פותרים $f(c)=w$ ובוחרים את הפתרון שבקטע. כשרוצים להראות שהמשפט לא חל, מספיקה דוגמה עם קפיצה.</p></div>
      `,
      body: r`
        <h4>המשמעות הגיאומטרית</h4>
        <p>כל ישר אופקי שעובר בין $f(a)$ ל־$f(b)$ חותך את הגרף בלפחות נקודה אחת.</p><graph/>
        <h4>דוגמה: בלי רציפות זה לא עובד</h4>
        <p>$f(x)=2$ ל־$0\le x\le1$ ו־$f(x)=1$ ל־$1<x\le2$ מוגדרת ב־$[0,2]$ ולא רציפה ב־$1$. $w=\tfrac32$ בין $f(0)=2$ ל־$f(2)=1$, ואין $c$ עם $f(c)=\tfrac32$.</p><graph/>
        <h4>למה התנאי לא הכרחי</h4>
        <p>יש פונקציות לא רציפות ב־$[a,b]$ שבכל זאת מקבלות כל ערך בין $f(a)$ ל־$f(b)$. למשל (לא מהחוברת) $f(x)=2x$ ל־$0\le x\le1$ ו־$f(x)=x$ ל־$1<x\le2$: לא רציפה ב־$1$, ובכל זאת מקבלת כל ערך בין $f(0)=0$ ל־$f(2)=2$.</p><graph/>
      `,
      graphs: [
        { x: [-1, 5], y: [-1, 4], curves: [{ f: x => (x < 0 || x > 4 ? NaN : ivtCurve(x)), label: r`f`, at: 3.7, side: 'below' }], lines: [{ y: 1.85, label: r`w` }], points: [{ x: 0, y: ivtCurve(0), label: r`f(a)`, side: 'left' }, { x: 4, y: ivtCurve(4), label: r`f(b)`, side: 'right' }] },
        { x: [-0.5, 2.5], y: [-0.5, 2.5], curves: [{ f: x => (x < 0 || x > 2 || x === 1 ? NaN : x < 1 ? 2 : 1), label: r`f`, at: 0.5, side: 'above' }], lines: [{ y: 1.5, label: r`w=\tfrac32` }], points: [{ x: 0, y: 2 }, { x: 1, y: 2 }, { x: 1, y: 1, open: true }, { x: 2, y: 1 }] },
        { x: [-0.5, 2.5], y: [-0.5, 2.5], curves: [{ f: x => (x < 0 || x > 2 || x === 1 ? NaN : x < 1 ? 2 * x : x), label: r`f`, at: 0.5, side: 'below' }], points: [{ x: 0, y: 0 }, { x: 1, y: 2 }, { x: 1, y: 1, open: true }, { x: 2, y: 2 }] },
      ],
      practice: ['E11000', 'E11002', 'E11005', 'E11008', 'E11009'],
    },
    {
      id: 'L6.s2',
      page: 6,
      title: r`מסקנה: החלפת סימן נותנת שורש`,
      book: { pdf: BOOK_PDF, page: 171, label: r`חוברת אינפי 1, עמ' 168` },
      takeaway: r`
        <div class="stmt"><div class="k">מסקנה</div><p>אם $f$ רציפה בקטע הסגור $[a,b]$ ו־$f(a)\cdot f(b)<0$ (סימנים מנוגדים), אז קיימת $c$ עם $a<c<b$ ו־$f(c)=0$: למשוואה $f(x)=0$ יש לפחות שורש אחד ב־$(a,b)$.</p></div>
        <div class="stmt"><div class="k">הטריק</div><p>משוואה $f(x)=g(x)$, או $f(x)=w$, הופכים לשורש של $h=f-g$ (או $h=f-w$), רציפה כהפרש של רציפות, ובודקים את הסימנים של $h$ בקצוות.</p></div>
      `,
      body: r`
        <h4>הוכחה</h4>
        <p>זה משפט ערך הביניים עם $w=0$.</p>
        <h4>דוגמה 1</h4>
        <p>ל־$x^3-x-1=0$ יש פתרון ממשי. $f(x)=x^3-x-1$ רציפה ב־$[1,2]$, $f(1)=-1<0$ ו־$f(2)=5>0$, ולכן יש שורש ב־$(1,2)$. האמצע $1.5$ אומדן שלו עד $0.5$; מחלקים את הקטע ל־$10$ חלקים, ובחלק שבו מתחלף הסימן האמצע מדויק פי $10$.</p><graph/>
        <h4>דוגמה 2</h4>
        <p>ל־$x^5+2x^4-6x^3+2x-3$ יש לפחות שלושה שורשים ב־$[-4,2]$. טבלת ערכים:</p>$$\begin{array}{c|ccccccc}x&-4&-3&-2&-1&0&1&2\\\hline f(x)&-139&72&41&2&-3&-4&17\end{array}$$<p>הסימן מתחלף ב־$[-4,-3]$, ב־$[-1,0]$ וב־$[1,2]$: שורש בכל אחד.</p><graph/>
        <h4>דוגמה 3: הטריק</h4>
        <p>ל־$\sin2x=x$ יש פתרון ב־$\left(\tfrac\pi4,\tfrac\pi3\right)$, בלי לפתור: $f(x)=\sin2x-x$ רציפה, $f\left(\tfrac\pi4\right)=1-\tfrac\pi4>0$ ו־$f\left(\tfrac\pi3\right)=\tfrac{\sqrt3}2-\tfrac\pi3<0$. על הגרף: $\sin2x$ מעל הישר $y=x$ ב־$\tfrac\pi4$ ומתחתיו ב־$\tfrac\pi3$.</p><graph/>
      `,
      graphs: [
        { x: [-2, 3], y: [-3, 6], stretch: true, curves: [{ f: x => x ** 3 - x - 1, label: r`x^3-x-1`, at: 1.7, side: 'below' }], points: [{ x: 1, y: -1, label: r`(1,-1)`, side: 'below' }, { x: 2, y: 5, label: r`(2,5)`, side: 'left' }, { x: 1.3247, y: 0, tone: 'in' }] },
        { x: [-4.5, 2.5], y: [-150, 100], stretch: true, curves: [{ f: quintic, label: r`f`, at: -2.2, side: 'above' }], marks: [{ from: -4, to: -3 }, { from: -1, to: 0 }, { from: 1, to: 2 }] },
        { x: [-0.3, 1.8], y: [-0.2, 1.3], curves: [{ f: x => Math.sin(2 * x), label: r`\sin2x`, at: 1.2, side: 'above' }, { f: x => x, label: r`y=x`, at: 0.3, side: 'below', tone: 'b' }], vlines: [{ x: Math.PI / 4, label: r`\tfrac\pi4` }, { x: Math.PI / 3, label: r`\tfrac\pi3` }], points: [{ x: 0.9477, y: 0.9477, tone: 'in' }] },
      ],
      practice: ['E11001', 'E11003', 'E11004'],
    },
    {
      id: 'L6.s3',
      page: 7,
      title: r`כשהקצוות לא בתחום: גבולות במקום ערכים`,
      book: { pdf: BOOK_PDF, page: 172, label: r`חוברת אינפי 1, עמ' 169` },
      takeaway: r`
        <div class="stmt"><div class="k">גבולות במקום ערכי הקצוות</div><p>כשהקטע פתוח או אינסופי, ו־$f$ לא מוגדרת בקצוות, מחליפים את ערכי הקצוות בגבולות: גבול $\infty$ אומר שיש נקודה שבה $f>0$, גבול $-\infty$ שיש נקודה שבה $f<0$. בין שתי הנקודות האלה מפעילים את המסקנה.</p></div>
        <div class="stmt"><div class="k">חשוב</div><p>בוחרים את שתי הנקודות בתוך הקטע ו־$x_1<x_2$, ורק עליהן מפעילים את המשפט, כי $f$ רציפה בקטע הסגור $[x_1,x_2]$ (ולא בקטע המקורי עם הקצוות).</p></div>
        <div class="stmt"><div class="k">טענה (דוגמה 4)</div><p>לכל פולינום ממעלה אי־זוגית יש שורש ממשי.</p></div>
      `,
      body: r`
        <h4>דוגמה 4: הוכחת הטענה על פולינום</h4>
        <p>נניח $a_n>0$: $\lim_{x\to\infty}p(x)=\lim a_nx^n=\infty$ ו־$\lim_{x\to-\infty}p(x)=-\infty$. לכן יש $x_1>0$ עם $p(x_1)>0$ ו־$x_2<0$ עם $p(x_2)<0$, ו־$p$ רציף ב־$[x_2,x_1]$: יש שורש ב־$(x_2,x_1)$.</p><graph/>
        <h4>דוגמה 5</h4>
        <p>יהיו $a,b>0$. ל־$\dfrac a{x-1}+\dfrac b{x-3}=0$ יש פתרון ב־$(1,3)$. $f$ רציפה ב־$(1,3)$, ו־$\lim_{x\to1^+}f=\infty$, $\lim_{x\to3^-}f=-\infty$. לכן יש $x_1>1$ עם $f(x_1)>0$ ו־$x_2<3$ עם $f(x_2)<0$; אפשר לבחור $x_1<x_2$, ו־$f$ רציפה ב־$[x_1,x_2]$: יש שורש ב־$(x_1,x_2)\subset(1,3)$. (בציור $a=b=1$.)</p><graph/>
        <h4>דוגמה 6</h4>
        <p>ל־$e^x+\ln x=0$ יש שורש חיובי. $f$ רציפה ב־$(0,\infty)$; $\lim_{x\to0^+}(e^x+\ln x)=1-\infty=-\infty$ ו־$\lim_{x\to\infty}(e^x+\ln x)=\infty$. לכן יש $x_1>0$ עם $f(x_1)<0$ ו־$x_2>x_1$ עם $f(x_2)>0$, ושורש ביניהם.</p><graph/>
      `,
      graphs: [
        { x: [-3, 3], y: [-8, 8], stretch: true, curves: [{ f: x => x ** 3 - 4 * x + 1, label: r`p`, at: 1.7, side: 'below' }], points: [{ x: 2.4, y: 2.4 ** 3 - 9.6 + 1, label: r`p(x_1)>0`, side: 'left' }, { x: -2.4, y: -(2.4 ** 3) + 9.6 + 1, label: r`p(x_2)<0`, side: 'right' }] },
        { x: [-1, 5], y: [-5, 5], stretch: true, curves: [{ f: x => (x === 1 || x === 3 ? NaN : 1 / (x - 1) + 1 / (x - 3)), label: r`f`, at: 3.5, side: 'above' }], vlines: [{ x: 1, label: r`x=1` }, { x: 3, label: r`x=3` }], points: [{ x: 1.3, y: 1 / 0.3 - 1 / 1.7, label: r`f(x_1)>0`, side: 'right' }, { x: 2.7, y: 1 / 1.7 - 1 / 0.3, label: r`f(x_2)<0`, side: 'left' }, { x: 2, y: 0, tone: 'in' }] },
        { x: [-0.5, 2], y: [-4, 6], stretch: true, curves: [{ f: x => (x <= 0 ? NaN : Math.exp(x) + Math.log(x)), label: r`e^x+\ln x`, at: 1.3, side: 'below' }], points: [{ x: 0.1, y: Math.exp(0.1) + Math.log(0.1), label: r`f(x_1)<0`, side: 'right' }, { x: 1, y: Math.E, label: r`f(x_2)>0`, side: 'left' }, { x: 0.2698, y: 0, tone: 'in' }] },
      ],
      practice: ['E11006', 'E11007', 'E11010'],
    },
    {
      id: 'L6.s4',
      page: 9,
      title: r`משיק לעקומה וקצב שינוי`,
      takeaway: r`
        <div class="stmt"><div class="k">הגדרה: משיק</div><p>המשיק לגרף של $f$ ב־$P(a,f(a))$ הוא הישר היחיד שעובר דרך $P$ ושיפועו</p>$$\lim_{h\to0}\frac{f(a+h)-f(a)}h$$<p>בתנאי שהגבול קיים. אם לא, אין משיק בנקודה.</p></div>
        <div class="stmt"><div class="k">משוואת המשיק</div><p>בנקודה $(a,f(a))$ עם שיפוע $m$: $y-f(a)=m(x-a)$. המשיק <b>אופקי</b> כשהשיפוע $0$.</p></div>
        <div class="stmt"><div class="k">קצב שינוי</div><p>קצב השינוי הממוצע של $f$ ב־$[a,a+h]$ הוא $\dfrac{f(a+h)-f(a)}h$, והרגעי ב־$a$ הוא הגבול שלו כש־$h\to0$.</p></div>
      `,
      body: r`
        <h4>מאיפה זה בא: מחותך למשיק</h4>
        <p>תהי $f$ רציפה בסביבת $x=a$ ו־$P(a,f(a))$ על הגרף. ניקח נקודה "קרובה" $Q(a+h,f(a+h))$: $\Delta y=f(a+h)-f(a)$, $\Delta x=h$. דרך $P$ ו־$Q$ עובר <b>חותך</b>, ושיפועו $m_{PQ}=\dfrac{f(a+h)-f(a)}h$. כש־$h\to0^+$ הנקודות $Q$ מתקרבות ל־$P$ מימין, וכש־$h\to0^-$ משמאל. החותך (סגול) מסתובב סביב $P$ עד שהוא נהיה המשיק (ירוק).</p><graph/>
        <h4>דוגמה למשיק</h4>
        <p>שיפוע המשיק ל־$f(x)=x^2$ ב־$P(a,a^2)$:</p>$$\lim_{h\to0}\frac{(a+h)^2-a^2}h=\lim_{h\to0}\frac{h(2a+h)}h=2a$$<p>ב־$Q(-3,9)$ השיפוע $-6$, והמשיק $\dfrac{y-9}{x+3}=-6$, כלומר $y=-6x-9$.</p><graph/>
        <h4>דוגמה לקצב שינוי: מהירות</h4>
        <p>אם $S(t)$ המרחק של גוף מנקודת היציאה, $\tfrac{S(a+h)-S(a)}h$ המהירות הממוצעת והגבול שלה המהירות הרגעית (לא בהכרח חיובית: גוף שנזרק למעלה חוזר). בציור $S(t)=4t-t^2$: בשיא, ב־$t=2$, המשיק אופקי והמהירות הרגעית $0$, ואחריו היא שלילית.</p><graph/>
      `,
      graphs: [
        { x: [-1, 4.5], y: [-1, 6], curves: [{ f: x => 0.4 * x * x + 0.5, label: r`f`, at: -0.8, side: 'above' }, { f: x => 0.9 + 1.6 * (x - 1), label: '', at: 2, tone: 'b' }, { f: x => 0.9 + 0.8 * (x - 1), label: '', at: 2, tone: 'in' }], points: [{ x: 1, y: 0.9, label: r`P`, side: 'above' }, { x: 3, y: 4.1, label: r`Q`, side: 'left' }], vlines: [{ x: 1, label: r`a` }, { x: 3, label: r`a+h` }] },
        { x: [-6, 2], y: [-1, 11], curves: [{ f: x => x * x, label: r`x^2`, at: 1.5, side: 'below' }, { f: x => -6 * x - 9, label: r`y=-6x-9`, at: -2, side: 'below', tone: 'b' }], points: [{ x: -3, y: 9, label: r`(-3,9)`, side: 'left' }] },
        { x: [0, 4.5], y: [-0.5, 5], axes: { x: 't', y: 'S' }, curves: [{ f: x => 4 * x - x * x, label: r`S(t)`, at: 3.2, side: 'above' }, { f: x => (x < 1.2 || x > 2.8 ? NaN : 4), label: '', at: 2, tone: 'in' }], points: [{ x: 2, y: 4, label: r`S'(2)=0`, side: 'above' }] },
      ],
    },
    {
      id: 'L6.s5',
      page: 11,
      title: r`הנגזרת: הגדרה ופונקציית הנגזרת`,
      takeaway: r`
        <div class="stmt"><div class="k">הגדרה: הנגזרת בנקודה</div><p>$f$ מוגדרת בסביבה של $a$. $f$ <b>גזירה ב־$a$</b> אם קיים (סופי) הגבול</p>$$f'(a)=\lim_{h\to0}\frac{f(a+h)-f(a)}h=\lim_{x\to a}\frac{f(x)-f(a)}{x-a}$$<p>והוא נקרא הנגזרת של $f$ ב־$a$, ומסומן גם $\tfrac{df}{dx}(a)$. זה שיפוע המשיק, וזה גם קצב השינוי הרגעי.</p></div>
        <div class="stmt"><div class="k">הגדרה: פונקציית הנגזרת</div><p>אם $f$ גזירה בכל נקודה של תחום $D$, <b>פונקציית הנגזרת</b> $f'$ מוגדרת ב־$D$ על ידי $f'(x)=\lim_{h\to0}\dfrac{f(x+h)-f(x)}h$ (מסמנים גם $\tfrac{df}{dx}$, $D_xf$).</p></div>
        <div class="stmt"><div class="k">איך מחשבים לפי ההגדרה</div><p>כותבים $f(x+h)-f(x)$ ומפשטים עד שאפשר לצמצם $h$: פותחים סוגריים (פולינום), כופלים בצמוד (שורש ריבועי), $a^3-b^3$ (שורש שלישי), מכנה משותף (שבר). אחרי הצמצום מציבים $h=0$.</p></div>
        <div class="stmt"><div class="k">תחום ההגדרה של $f'$</div><p>ה־$x$־ים שבהם הגבול יצא סופי; בנקודה שבה המכנה מתאפס (למשל קצה של שורש) הנגזרת לא קיימת.</p></div>
      `,
      body: r`
        <h4>דוגמה: נגזרת לפי ההגדרה</h4>
        <p>$f(x)=3x^2-5x+2$:</p>$$\begin{aligned}f'(a)&=\lim_{h\to0}\frac{\left[3(a+h)^2-5(a+h)+2\right]-\left[3a^2-5a+2\right]}h\\&=\lim_{h\to0}\frac{6ah+3h^2-5h}h=\lim_{h\to0}(6a+3h-5)=6a-5\end{aligned}$$<p>ופונקציית הנגזרת היא $f'(x)=6x-5$: שלילית איפה ש־$f$ יורדת, חיובית איפה שהיא עולה, ו־$0$ בקודקוד.</p><graph/>
        <h4>המשך הדוגמה: המשיק</h4>
        <p>המשיק ב־$P(2,4)$: שיפוע $f'(2)=7$, $\dfrac{y-4}{x-2}=7$, כלומר $y=7x-10$.</p><graph/>
      `,
      graphs: [
        { x: [-1, 3], y: [-8, 10], stretch: true, curves: [{ f: x => 3 * x * x - 5 * x + 2, label: r`f`, at: -0.5, side: 'above' }, { f: x => 6 * x - 5, label: r`f'`, at: 0.2, side: 'below', tone: 'b' }], points: [{ x: 5 / 6, y: 0, tone: 'b' }, { x: 5 / 6, y: 2 - 25 / 12, tone: 'a' }] },
        { x: [-1, 4], y: [-4, 10], stretch: true, curves: [{ f: x => 3 * x * x - 5 * x + 2, label: r`f`, at: -0.4, side: 'above' }, { f: x => 7 * x - 10, label: r`y=7x-10`, at: 1.5, side: 'below', tone: 'b' }], points: [{ x: 2, y: 4, label: r`(2,4)`, side: 'left' }] },
      ],
      practice: ['E12000', 'E12001', 'E12002', 'E12003', 'E12004', 'E12006', 'E12007'],
    },
    {
      id: 'L6.s6',
      page: 12,
      title: r`כללי גזירה בסיסיים`,
      takeaway: r`
        <div class="stmt"><div class="k">כלל 1: קבוע</div><p>$f(x)=c$ קבוע $\Rightarrow$ $f'(x)=0$.</p></div>
        <div class="stmt"><div class="k">כלל 2: ישר</div><p>$f(x)=ax+b$ $\Rightarrow$ $f'(x)=a$.</p></div>
        <div class="stmt"><div class="k">כלל 3: חזקה</div><p>$f(x)=x^\alpha$, $\alpha$ ממשי $\Rightarrow$ $f'(x)=\alpha x^{\alpha-1}$.</p></div>
        <div class="stmt"><div class="k">כלל 4: חזקה עם מקדם</div><p>$f(x)=cx^\alpha$ $\Rightarrow$ $f'(x)=c\alpha x^{\alpha-1}$.</p></div>
        <div class="stmt"><div class="k">איך גוזרים שורשים ושברים</div><p>כותבים אותם כחזקות ($\sqrt[n]{x^m}=x^{\frac mn}$, $\tfrac1{x^k}=x^{-k}$), גוזרים, ומחזירים לשורשים. תחום ההגדרה של $f'$: איפה שהנוסחה מוגדרת (חזקה שלילית: $x\ne0$).</p></div>
      `,
      body: r`
        <h4>הוכחת כללים 1 ו־2</h4>
        <p>כלל 1: $\lim_{h\to0}\tfrac{c-c}h=0$. כלל 2: $\dfrac{[a(x+h)+b]-[ax+b]}h=\dfrac{ah}h=a$.</p>
        <h4>הוכחת כלל 3, בשלבים</h4>
        <p>ל־$\alpha=n$ טבעי, בעזרת $x^n-a^n=(x-a)(x^{n-1}+x^{n-2}a+\dots+xa^{n-2}+a^{n-1})$:</p>$$f'(a)=\lim_{x\to a}\frac{x^n-a^n}{x-a}=\lim_{x\to a}\left(x^{n-1}+x^{n-2}a+\dots+a^{n-1}\right)=\underbrace{a^{n-1}+\dots+a^{n-1}}_{n}=na^{n-1}$$
        <p>ל־$\alpha=-k$ שלם שלילי ($a\ne0$): $\dfrac{x^{-k}-a^{-k}}{x-a}=-\dfrac{x^k-a^k}{x-a}\cdot\dfrac1{x^ka^k}\to-ka^{k-1}\cdot\dfrac1{a^{2k}}=-ka^{-k-1}$.</p>
        <p>ל־$\alpha=\tfrac1n$ מציבים $t=x^{\frac1n}$ ומקבלים $f'(a)=\tfrac1na^{\frac1n-1}$ (ל־$n$ זוגי $a>0$, לאי־זוגי $a\ne0$).</p>
        <p>ל־$\alpha=\tfrac mn$ רציונלי ול־$\alpha$ ממשי כללי ההוכחה תבוא בהמשך (גזירת הרכבה, ופונקציות מעריכיות).</p>
        <h4>דוגמאות</h4>
        <p>בכל ציור $f$ בכחול ו־$f'$ בסגול.</p>
        <p>$(x^5)'=5x^4$</p><graph/>
        <p>$\left(\sqrt x\right)'=\left(x^{\frac12}\right)'=\tfrac1{2\sqrt x}$ ל־$x>0$</p><graph/>
        <p>$\left(\tfrac1{x^2}\right)'=(x^{-2})'=-\tfrac2{x^3}$ ל־$x\ne0$</p><graph/>
      `,
      graphs: [
        { x: [-2, 2], y: [-4, 6], stretch: true, curves: [{ f: x => x ** 5, label: r`x^5`, at: 1.25, side: 'below' }, { f: x => 5 * x ** 4, label: r`5x^4`, at: -0.9, side: 'above', tone: 'b' }] },
        { x: [-1, 5], y: [-0.5, 2.5], curves: [{ f: x => (x < 0 ? NaN : Math.sqrt(x)), label: r`\sqrt x`, at: 3, side: 'below' }, { f: x => (x <= 0 ? NaN : 1 / (2 * Math.sqrt(x))), label: r`\tfrac1{2\sqrt x}`, at: 0.12, side: 'above', tone: 'b' }], points: [{ x: 0, y: 0, tone: 'a' }] },
        { x: [-4, 4], y: [-5, 5], stretch: true, curves: [{ f: x => (x === 0 ? NaN : 1 / (x * x)), label: r`\tfrac1{x^2}`, at: 0.7, side: 'above' }, { f: x => (x === 0 ? NaN : -2 / x ** 3), label: r`-\tfrac2{x^3}`, at: 1, side: 'below', tone: 'b' }] },
      ],
      practice: ['E12008'],
    },
    {
      id: 'L6.s7',
      page: 14,
      title: r`גזירות ורציפות`,
      takeaway: r`
        <div class="stmt"><div class="k">מתי לא גזירה</div><p>$f$ <b>לא</b> גזירה ב־$a$ אם הגבול $\lim_{h\to0}\tfrac{f(a+h)-f(a)}h$ לא קיים, כולל אם הוא אינסופי.</p></div>
        <div class="stmt"><div class="k">משפט</div><p>אם $f$ גזירה ב־$a$, אז היא רציפה ב־$a$. הכיוון ההפוך לא נכון ($|x|$).</p><p><b>מסקנה:</b> אם $f$ לא רציפה ב־$a$, היא לא גזירה שם.</p></div>
        <div class="stmt"><div class="k">איך משתמשים</div><ul><li>המשפט משמש גם "לחלץ" ערך: אם נתון ש־$f$ גזירה ב־$a$, אז $f(a)=\lim_{x\to a}f(x)$.</li><li>כדי לבדוק גזירות ב־$0$ (כמו בשאלה 3 בתרגיל): כותבים את מנת ההפרשים ב־$0$ לפי ההגדרה, מצמצמים, ובודקים אם יש לה גבול (למשל בעזרת אפיסה כפול חסומה, או שני ערכים שהיא מקבלת קרוב ל־$0$).</li></ul></div>
      `,
      body: r`
        <h4>דוגמה: רציפה ולא גזירה</h4>
        <p>$|x|$ רציפה ב־$0$ ולא גזירה שם: $\dfrac{f(x)-f(0)}{x-0}=\dfrac{|x|}x$, מימין $1$ ומשמאל $-1$, ולכן אין גבול. על הגרף: ב־$0$ יש פינה, ואין ישר אחד שמשיק לשני הצדדים.</p><graph/>
        <h4>דוגמה (לא מהחוברת): כן גזירה</h4>
        <p>$f(x)=x|x|$ גזירה ב־$0$: $\dfrac{f(h)-f(0)}h=\dfrac{h|h|}h=|h|\to0$, ולכן $f'(0)=0$: המשיק שם הוא ציר $x$.</p><graph/>
        <h4>הוכחת המשפט</h4>
        <p>ל־$x\ne a$: $f(x)=\dfrac{f(x)-f(a)}{x-a}(x-a)+f(a)$, ולפי חוקי הגבולות</p>$$\lim_{x\to a}f(x)=\lim_{x\to a}\frac{f(x)-f(a)}{x-a}\cdot\lim_{x\to a}(x-a)+f(a)=f'(a)\cdot0+f(a)=f(a)$$
        <h4>דוגמה למסקנה</h4>
        <p>$x^2$ ל־$x\ge1$ ו־$2x$ ל־$x<1$ לא רציפה ב־$1$ (משמאל $2$, $f(1)=1$), ולכן לא גזירה שם.</p><graph/>
      `,
      graphs: [
        { x: [-3, 3], y: [-1, 3], curves: [{ f: Math.abs, label: r`|x|`, at: 1.5, side: 'below' }], points: [{ x: 0, y: 0 }] },
        { x: [-2.5, 2.5], y: [-3, 3], stretch: true, curves: [{ f: x => x * Math.abs(x), label: r`x|x|`, at: 1.2, side: 'below' }], points: [{ x: 0, y: 0 }] },
        { x: [-1, 3], y: [-2, 5], stretch: true, curves: [{ f: x => (x === 1 ? NaN : x > 1 ? x * x : 2 * x), label: r`f`, at: 1.7, side: 'below' }], points: [{ x: 1, y: 1, label: r`(1,1)`, side: 'right' }, { x: 1, y: 2, label: r`(1,2)`, side: 'left', open: true }] },
      ],
      practice: ['E12012', 'E12013'],
    },
    {
      id: 'L6.s8',
      page: 15,
      title: r`נגזרות חד־צדדיות`,
      takeaway: r`
        <div class="stmt"><div class="k">הגדרה: נגזרות חד־צדדיות</div>$$f'_+(x)=\lim_{h\to0^+}\frac{f(x+h)-f(x)}h,\qquad f'_-(x)=\lim_{h\to0^-}\frac{f(x+h)-f(x)}h$$<p>כשהן קיימות אומרים ש־$f$ גזירה מימין / משמאל.</p></div>
        <div class="stmt"><div class="k">הגדרה: גזירה בקטע סגור</div><p>$f$ גזירה בקטע הסגור $[a,b]$ אם היא גזירה בכל נקודה של $(a,b)$, גזירה מימין ב־$a$ ומשמאל ב־$b$. גזירה בקטע סגור רציפה שם.</p></div>
        <div class="stmt"><div class="k">חשוב</div><p>אם $f$ מוגדרת בקטע פתוח סביב $a$, $f$ גזירה ב־$a$ אם ורק אם $f'_+(a)=f'_-(a)$.</p><p><b>בנקודת פיצול</b> מחשבים כל צד לפי ההגדרה עם הענף של אותו צד, ו־$f(a)$ תמיד מהענף שמכיל את $a$.</p></div>
        <div class="stmt"><div class="k">טענה: קיצור דרך (תוכח בהמשך)</div><p>אם $f$ <b>רציפה</b> ב־$[a,a+H]$, גזירה ב־$(a,a+H)$, וקיים $\lim_{x\to a^+}f'(x)$, אז $f'_+(a)=\lim_{x\to a^+}f'(x)$. כך גם משמאל, ושני הצדדים יחד נותנים $f'(a)=\lim_{x\to a}f'(x)$.</p><ul><li><b>זהירות:</b> הטענה דורשת רציפות.</li><li>אם $\lim f'$ לא קיים, לא מסיקים שאין נגזרת; רק שהטענה לא עוזרת, וחוזרים להגדרה.</li></ul></div>
      `,
      body: r`
        <h4>דוגמאות להגדרות</h4>
        <ul><li>ל־$|x|$: $f'_+(0)=\lim_{h\to0^+}\tfrac hh=1$ ו־$f'_-(0)=\lim_{h\to0^-}\tfrac{-h}h=-1$.</li><li>$2x+3$ גזירה ב־$[1,4]$, כל ישר גזיר בכל $[a,b]$.</li></ul>
        <h4>המשמעות הגיאומטרית</h4>
        <p>החותכים מימין שואפים לישר $l_1$ ומשמאל לישר $l_2$; כשהשיפועים שונים אין משיק.</p><graph/>
        <h4>דוגמה לקיצור הדרך</h4>
        <p>$f=x$ ל־$x\ge1$ ו־$2x-1$ ל־$x<1$ רציפה ב־$1$; מימין $f'=1$ ומשמאל $f'=2$, ולכן $f'_+(1)=1\ne2=f'_-(1)$: לא גזירה ב־$1$.</p><graph/>
        <h4>דוגמה: בלי רציפות הקיצור מטעה</h4>
        <p>$f=1$ ל־$x\ge0$ ו־$-1$ ל־$x<0$: אם גוזרים כל ענף מקבלים $0$ משני הצדדים, אבל $f$ לא רציפה ב־$0$ ולכן לא גזירה. לפי ההגדרה $f'_-(0)=\lim_{h\to0^-}\tfrac{-1-1}h=\infty$, ומימין $f'_+(0)=0$.</p><graph/>
        <h4>דוגמאות: כש־$\lim f'$ לא קיים, וכשכן</h4>
        <p>$f=x^2$ ל־$x\ge0$ ו־$\sqrt[3]x$ ל־$x<0$: $f'_+(0)=0$, אבל משמאל $\tfrac1{3\sqrt[3]{x^2}}\to\infty$; לפי ההגדרה $f'_-(0)=\lim_{h\to0^-}\tfrac{\sqrt[3]h}h=\infty$: לא גזירה.</p><graph/>
        <p>$x^2$ ל־$x\ge0$ ו־$\sqrt[3]{x^5}$ ל־$x<0$: שני הצדדים $0$, ו־$f'(0)=0$.</p><graph/>
      `,
      graphs: [
        { x: [-2, 4], y: [-1, 5], curves: [{ f: x => (x >= 1 ? 1 + (x - 1) + 0.5 * (x - 1) ** 2 : 1 - 0.8 * (x - 1) + 0.3 * (x - 1) ** 2), label: r`f`, at: -0.8, side: 'above' }, { f: x => (x < 0.2 ? NaN : x), label: r`l_1`, at: 3.2, side: 'below', tone: 'b' }, { f: x => (x > 2 ? NaN : 1.8 - 0.8 * x), label: r`l_2`, at: 1.6, side: 'above', tone: 'in' }], points: [{ x: 1, y: 1 }] },
        { x: [-1, 4], y: [-3, 4], stretch: true, curves: [{ f: x => (x >= 1 ? x : 2 * x - 1), label: r`f`, at: 2.5, side: 'below' }], points: [{ x: 1, y: 1, label: r`(1,1)`, side: 'right' }] },
        { x: [-4, 4], y: [-2, 2], curves: [{ f: x => (x === 0 ? NaN : Math.sign(x)), label: r`f`, at: 2, side: 'above' }], points: [{ x: 0, y: 1, label: r`1`, side: 'left' }, { x: 0, y: -1, label: r`-1`, side: 'right', open: true }] },
        { x: [-3, 3], y: [-2, 4], curves: [{ f: x => (x >= 0 ? x * x : Math.cbrt(x)), label: r`f`, at: 1.4, side: 'below' }], points: [{ x: 0, y: 0 }] },
        { x: [-3, 3], y: [-3, 4], curves: [{ f: x => (x >= 0 ? x * x : Math.cbrt(x ** 5)), label: r`f`, at: 1.4, side: 'below' }], points: [{ x: 0, y: 0 }] },
      ],
      practice: ['E12005', 'E12009', 'E12010', 'E12011'],
    },
    {
      id: 'L6.s9',
      page: 19,
      title: r`סוגים של נקודות אי־גזירות: פינה, משיק אנכי, חוד`,
      takeaway: r`
        <p>בכל המקרים כאן $f$ <b>רציפה</b> ב־$P$ ולא גזירה שם.</p>
        <div class="stmt"><div class="k">פינה (corner)</div><p>$f$ רציפה ב־$a$, והנגזרות החד־צדדיות קיימות וסופיות אבל שונות, או שאחת מהן אינסופית (לא שתיהן).</p></div>
        <div class="stmt"><div class="k">משיק אנכי</div><p>$f$ רציפה ב־$a$ ו־$\lim_{x\to a}|f'(x)|=\infty$ (בנקודת קצה: הנגזרת החד־צדדית הרלוונטית). אז $x=a$ משיק אנכי.</p></div>
        <div class="stmt"><div class="k">חוד</div><p>$f$ רציפה ב־$a$, ו־$f'\to\infty$ מצד אחד ו־$f'\to-\infty$ מהצד השני.</p></div>
        <div class="stmt"><div class="k">איך מסווגים</div><p>בודקים רציפות; מחשבים $f'$ משני הצדדים (או את הגבולות שלה, כשהטענה חלה):</p><ul><li>סופיות ושונות: פינה.</li><li>אחת אינסופית: פינה.</li><li>שתיהן $\infty$ באותו סימן: משיק אנכי.</li><li>אינסופיות בסימנים מנוגדים: חוד.</li></ul></div>
      `,
      body: r`
        <h4>דוגמה 1 לפינה</h4>
        <p>$x^2$ ל־$x\ge1$, $x$ ל־$x<1$, רציפה ב־$1$; $f'=2x$ מימין ו־$1$ משמאל, ולכן $f'_+(1)=2\ne1=f'_-(1)$: $(1,1)$ פינה.</p><graph/>
        <h4>דוגמה 2 לפינה: צד אחד אינסופי</h4>
        <p>$0$ ל־$x\le0$, $\sqrt x$ ל־$x>0$, רציפה ב־$0$. משמאל $f'_-(0)=0$; מימין $\tfrac1{2\sqrt x}\to\infty$: $(0,0)$ פינה.</p><graph/>
        <h4>דוגמאות למשיק אנכי</h4>
        <p>$\sqrt[3]x$, עם $f'=\tfrac1{3\sqrt[3]{x^2}}\to\infty$ ב־$0$, ו־$\sqrt x$ בקצה $0$:</p><graph/>
        <p>$\sqrt{1-x^2}$ ב־$\pm1$:</p><graph/>
        <h4>דוגמה לחוד</h4>
        <p>$\sqrt[3]{x^2}$: $f'=\tfrac2{3\sqrt[3]x}\to\pm\infty$ כש־$x\to0^\pm$, ולכן $(0,0)$ חוד (ו־$x=0$ משיק אנכי).</p><graph/>
      `,
      graphs: [
        { x: [-1, 3], y: [-1, 3], curves: [{ f: corner, label: r`f`, at: 1.6, side: 'below' }], points: [{ x: 1, y: 1, label: r`(1,1)`, side: 'right' }] },
        { x: [-3, 4], y: [-1, 2.5], curves: [{ f: x => (x <= 0 ? 0 : Math.sqrt(x)), label: r`f`, at: 2.5, side: 'below' }], points: [{ x: 0, y: 0 }] },
        { x: [-4, 4], y: [-2, 2.5], curves: [{ f: Math.cbrt, label: r`\sqrt[3]x`, at: 2.6, side: 'below' }, { f: x => (x < 0 ? NaN : Math.sqrt(x)), label: r`\sqrt x`, at: 2, side: 'above', tone: 'b' }], points: [{ x: 0, y: 0 }] },
        { x: [-2, 2], y: [-0.5, 1.5], curves: [{ f: x => (x * x > 1 ? NaN : Math.sqrt(1 - x * x)), label: r`\sqrt{1-x^2}`, at: 0.5, side: 'above' }], vlines: [{ x: 1, label: r`x=1` }, { x: -1, label: r`x=-1` }], points: [{ x: 1, y: 0 }, { x: -1, y: 0 }] },
        { x: [-3, 3], y: [-1, 3], curves: [{ f: cusp, label: r`\sqrt[3]{x^2}`, at: 2, side: 'below' }], points: [{ x: 0, y: 0, label: r`(0,0)`, side: 'below' }] },
      ],
    },
  ],
  techniques: [
    { id: 'L6.ivt', section: 'L6.s1', title: r`משפט ערך הביניים`, rule: r`$f$ <b>רציפה בקטע סגור</b> $[a,b]$ ו־$w$ בין $f(a)$ ל־$f(b)$ $\Rightarrow$ יש $c\in(a,b)$ עם $f(c)=w$. בודקים: רציפות (כללי הרציפות), ערכי הקצוות, $w$ ביניהם. בלי רציפות המשפט לא חל (דוגמה נגדית: קפיצה מעל $w$), אבל המסקנה עוד יכולה להתקיים.` },
    { id: 'L6.ivt-root', section: 'L6.s2', title: r`החלפת סימן: $h=f-g$`, rule: r`$f$ רציפה ב־$[a,b]$ ו־$f(a)f(b)<0$ $\Rightarrow$ שורש ב־$(a,b)$. למשוואה $f=g$ או $f=w$ מגדירים $h=f-g$ ($h=f-w$), רציפה, ומראים סימנים מנוגדים בקצוות. $c$ לא בקצה כי שם $h\ne0$.` },
    { id: 'L6.ivt-limits', section: 'L6.s3', title: r`קצוות אינסופיים: גבולות במקום ערכים`, rule: r`כש־$f$ לא מוגדרת בקצה (או הקטע אינסופי): $\lim=\infty$ נותן $x_1$ עם $f(x_1)>0$, $\lim=-\infty$ נותן $x_2$ עם $f(x_2)<0$. בוחרים $x_1<x_2$ בתוך הקטע ומפעילים את המסקנה ב־$[x_1,x_2]$.` },
    { id: 'L6.tangent', section: 'L6.s4', title: r`משוואת המשיק`, rule: r`בנקודה $P(a,f(a))$: שיפוע $m=f'(a)$, והמשיק $y-f(a)=f'(a)(x-a)$. משיק <b>אופקי</b>: פותרים $f'(x)=0$ ומציבים ב־$f$ לקבל את הנקודות. $f'$ שלא מתאפסת (שבר עם מונה קבוע, שורש במכנה): אין.` },
    { id: 'L6.derivative-def', section: 'L6.s5', title: r`נגזרת לפי ההגדרה`, rule: r`$f'(x)=\lim_{h\to0}\tfrac{f(x+h)-f(x)}h$ (או $\lim_{x\to a}\tfrac{f(x)-f(a)}{x-a}$). מפשטים עד שאפשר לצמצם $h$: פתיחת סוגריים, צמוד לשורש, $a^3-b^3$ לשורש שלישי, מכנה משותף לשבר. אחרי הצמצום מציבים $h=0$. תחום $f'$: איפה שהגבול סופי.` },
    { id: 'L6.basic-rules', section: 'L6.s6', title: r`כללי גזירה: $c$, $ax+b$, $cx^\alpha$`, rule: r`$(c)'=0$, $(ax+b)'=a$, $(cx^\alpha)'=c\alpha x^{\alpha-1}$ לכל $\alpha$ ממשי. כותבים שורש כחזקה: $\sqrt[n]{x^m}=x^{\frac mn}$, $\tfrac1{x^k}=x^{-k}$, גוזרים ומחזירים. מעריך שלילי אחרי הגזירה: $x\ne0$.` },
    { id: 'L6.diff-cont', section: 'L6.s7', title: r`גזירה גוררת רציפה`, rule: r`$f$ גזירה ב־$a$ $\Rightarrow$ רציפה ב־$a$. לכן לא רציפה $\Rightarrow$ לא גזירה (בודקים רציפות לפני שגוזרים ענפים). ההפך לא נכון: $|x|$. ומנתון "גזירה ב־$a$" מחלצים $f(a)=\lim_{x\to a}f(x)$.` },
    { id: 'L6.one-sided-derivative', section: 'L6.s8', title: r`נגזרות חד־צדדיות בנקודת פיצול`, rule: r`$f'_\pm(a)=\lim_{h\to0^\pm}\tfrac{f(a+h)-f(a)}h$, כל צד עם הענף שלו ו־$f(a)$ מהענף שמכיל את $a$. גזירה $\iff$ שתיהן קיימות ושוות. קיצור: כשהפונקציה <b>רציפה</b> בנקודה, $f'_\pm(a)=\lim_{x\to a^\pm}f'(x)$ אם הגבול קיים; בלי רציפות חוזרים להגדרה.` },
    { id: 'L6.corner-cusp', section: 'L6.s9', title: r`פינה, משיק אנכי, חוד`, rule: r`$f$ רציפה ולא גזירה: נגזרות חד־צדדיות סופיות ושונות, או אחת אינסופית: <b>פינה</b>. $f'\to\infty$ (או $-\infty$) משני הצדדים: <b>משיק אנכי</b>. $f'\to\infty$ מצד אחד ו־$-\infty$ מהשני: <b>חוד</b> (גם משיק אנכי).` },
  ],
};

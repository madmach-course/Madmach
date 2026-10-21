import type { Curve, ExerciseGroup } from '../../types';
import { circleWith } from './_circle';

const r = String.raw;
const EXERCISES_PDF = '/data/mechina/exercises/course exercises (חוברת מכינת אלצ).pdf';

/* Chapter 5 (page 13): the booklet's drawing of the unit circle, shared by the five questions on it. */
const D = Math.PI / 180;
const circle = (): Curve[] => [
  { f: x => Math.sqrt(1 - x * x), label: r`x^2+y^2=1`, at: -0.55, side: 'above' },
  { f: x => -Math.sqrt(1 - x * x), label: r`r=1`, at: 0.55, side: 'below' },
];
/** The ray OA at `deg` degrees, drawn on from A to B on the tangent line x=1. */
const rayToTangent = (deg: number, label: string): Curve => {
  const m = Math.tan(deg * D);
  return { f: x => (x >= 0 && x <= 1 ? m * x : NaN), label, at: Math.cos(deg * D) / 2, side: 'below', tone: 'b' };
};
const UNIT_CIRCLE_FIGURE = {
  x: [-1.5, 1.5] as [number, number],
  y: [-1.5, 1.5] as [number, number],
  curves: [...circle(), rayToTangent(50, r`\alpha`)],
  points: [
    { x: 0, y: 0, label: 'O', side: 'below' as const },
    { x: Math.cos(50 * D), y: Math.sin(50 * D), label: 'A', side: 'right' as const, tone: 'a' as const },
    { x: Math.cos(50 * D), y: 0, label: 'C', side: 'below' as const },
    { x: 1, y: 0, label: 'D', side: 'below' as const },
    { x: 1, y: Math.tan(50 * D), label: 'B', side: 'right' as const, tone: 'a' as const },
  ],
};

/**
 * Exercises from the אלצ booklet, grouped by its topic headings and placed under the lesson that teaches each.
 * Ids: E1–E999, G1–G99. `homework` is the lesson whose homework.md assigned the group (chapter 2 at lesson 1 except its
 * last page, chapter 3 equations at lesson 2, chapter 3 inequalities and chapter 4 at lesson 3, chapter 5 at lesson 4).
 */
export const alatz: ExerciseGroup[] = [
  {
    id: 'G60',
    lesson: 'L1',
    homework: 'L1',
    title: r`תכונות אי־שוויונות והוכחות`,
    pdf: EXERCISES_PDF,
    page: 3,
    ex: [
      {
        id: 'E108',
        num: r`1`,
        prob: r`עבור $a,b$ ממשיים, אם $a<b$, איזו טענה <b>בהכרח</b> מתקיימת? א. $-a<-b$ ב. $-a>-b$ ג. $a<-b$ ד. $-a>b$`,
        sols: [
          {
            id: 'E108.a',
            kind: 'L1',
            label: r`כפל במינוס 1`,
            answer: r`ב. $-a>-b$`,
            steps: [
              {
                t: r`כופלים את $a<b$ ב־$(-1)$. הכופל שלילי, ולכן הכיוון מתהפך: $-a>-b$.`,
                refs: ['L1.neg'],
              },
              {
                t: r`שאר הטענות משוות בין $a$ ל־$-b$ (או $-a$ ל־$b$), וזה תלוי בסימנים: למשל $a=1,\ b=2$ נותן $a<-b$ לא נכון, ואילו $a=-3,\ b=-2$ נותן $a<-b$ נכון. רק ב מתקיימת תמיד.`,
                refs: [],
                why: r`טענה "בהכרח" חייבת להתקיים לכל בחירה של $a,b$. דוגמה נגדית אחת מספיקה לפסול.`,
              },
            ],
            math: [
              r`$$a<b \;\Big/\cdot(-1)$$`,
              r`$$-a>-b$$`,
              r`<p class="eq">תשובה: ב</p>`,
            ],
          },
        ],
      },
      {
        id: 'E109',
        num: r`2`,
        prob: r`עבור $a,b$ חיוביים, אם $a<b$, אילו אי־שוויונות נכונים? $$-a>-b,\quad -a<-b,\quad \tfrac1a>\tfrac1b,\quad \tfrac1a<\tfrac1b,\quad -\tfrac1a>-\tfrac1b,\quad -\tfrac1a<-\tfrac1b$$`,
        sols: [
          {
            id: 'E109.a',
            kind: 'L1',
            label: r`מינוס והופכיים`,
            answer: r`$-a>-b$, $\ \tfrac1a>\tfrac1b$, $\ -\tfrac1a<-\tfrac1b$`,
            steps: [
              {
                t: r`כפל ב־$(-1)$ הופך את הכיוון: מ־$a<b$ מקבלים $-a>-b$. לכן $-a>-b$ נכון ו־$-a<-b$ לא.`,
                refs: ['L1.neg'],
                why: r`בדיקה במספרים: $a=1,\ b=2$ נותן $-1>-2$.`,
              },
              {
                t: r`$a,b$ באותו סימן (חיוביים), ולכן מעבר להופכיים הופך את הסדר: $\tfrac1a>\tfrac1b$. ($1>\tfrac12$)`,
                refs: ['L1.recip'],
              },
              {
                t: r`כופלים את $\tfrac1a>\tfrac1b$ ב־$(-1)$ והכיוון מתהפך: $-\tfrac1a<-\tfrac1b$. ($-1<-\tfrac12$)`,
                refs: ['L1.neg'],
              },
            ],
            math: [
              r`$$a<b \;\Rightarrow\; -a>-b$$`,
              r`$$0<a<b \;\Rightarrow\; \tfrac1a>\tfrac1b$$`,
              r`$$\tfrac1a>\tfrac1b \;\Rightarrow\; -\tfrac1a<-\tfrac1b$$`,
              r`<p class="eq">נכונים: $-a>-b,\ \ \tfrac1a>\tfrac1b,\ \ -\tfrac1a<-\tfrac1b$</p>`,
            ],
          },
        ],
      },
      {
        id: 'E110',
        num: r`3`,
        prob: r`אם $b<0$ ומתקיים $\dfrac ab>\dfrac cb$, מהו היחס בין $a$ ו־$c$?`,
        sols: [
          {
            id: 'E110.a',
            kind: 'L1',
            label: r`כפל במכנה שלילי`,
            answer: r`$a<c$`,
            steps: [
              {
                t: r`כופלים את שני האגפים ב־$b$. ידוע ש־$b<0$, ולכן הכיוון מתהפך: $a<c$.`,
                refs: ['L1.neg'],
                why: r`כאן מותר לכפול במכנה כי הסימן שלו ידוע. כשהסימן לא ידוע לא כופלים.`,
              },
              {
                t: r`בדיקה: $b=-1,\ a=1,\ c=2$: $\tfrac{1}{-1}=-1>-2=\tfrac{2}{-1}$ נכון, ואכן $a<c$.`,
                refs: [],
              },
            ],
            math: [
              r`$$\frac ab>\frac cb \;\Big/\cdot b,\ \ b<0$$`,
              r`$$a<c$$`,
            ],
          },
        ],
      },
      {
        id: 'E111',
        num: r`4א`,
        prob: r`$\dfrac{3x-7}{4}+\dfrac{3x+7}{5}-2x+8>3-\dfrac{x+3}{4}$`,
        sols: [
          {
            id: 'E111.a',
            kind: 'L1',
            label: r`כפל במכנה המשותף`,
            graph: { x: [0, 20], marks: [{ from: -Infinity, to: 13.5, label: r`x<13.5` }, { from: 13.5, to: Infinity, tone: 'out' }] },
            answer: r`$x<13.5$`,
            steps: [
              {
                t: r`המכנה המשותף הוא $20$, חיובי, ולכן כופלים בו בלי לשנות כיוון: $$5(3x-7)+4(3x+7)-40x+160>60-5(x+3)$$`,
                refs: ['L1.neg'],
                why: r`כפל במספר חיובי שומר על כיוון אי־השוויון, וכך נפטרים מהשברים.`,
              },
              {
                t: r`פותחים סוגריים ומכנסים: $$15x-35+12x+28-40x+160>60-5x-15$$ $$-13x+153>45-5x$$`,
                refs: [],
              },
              {
                t: r`מעבירים אגפים: $108>8x$, כלומר $x<13.5$.`,
                refs: ['L1.neg'],
              },
              {
                t: r`בדיקה: $x=0$: אגף שמאל $-1.75+1.4+8=7.65$, אגף ימין $2.25$ — מתקיים. $x=20$: שמאל $13.25+13.4-32=-5.35$, ימין $-2.75$ — לא מתקיים.`,
                refs: [],
              },
            ],
            math: [
              r`$$\frac{3x-7}{4}+\frac{3x+7}{5}-2x+8>3-\frac{x+3}{4} \;\Big/\cdot 20$$`,
              r`$$5(3x-7)+4(3x+7)-40x+160>60-5(x+3)$$`,
              r`$$-13x+153>45-5x$$`,
              r`$$108>8x$$`,
              r`$$x<13.5$$`,
            ],
          },
        ],
      },
      {
        id: 'E112',
        num: r`4ב`,
        prob: r`$8(5x-8)-7(4x+9)>10(6x+7)-6(8x+7)$`,
        sols: [
          {
            id: 'E112.a',
            kind: 'L1',
            label: r`פתיחת סוגריים`,
            answer: r`אין פתרון`,
            steps: [
              {
                t: r`פותחים סוגריים בכל אגף: $$40x-64-28x-63>60x+70-48x-42$$ $$12x-127>12x+28$$`,
                refs: [],
              },
              {
                t: r`ה־$x$ מצטמצם: $-127>28$, וזה לא נכון לאף $x$. אין פתרון.`,
                refs: [],
                why: r`כשהנעלם נעלם מתקבלת טענה מספרית: אם היא שקרית — אין פתרון, אם אמיתית — כל $x$.`,
              },
            ],
            math: [
              r`$$40x-64-28x-63>60x+70-48x-42$$`,
              r`$$12x-127>12x+28$$`,
              r`$$-127>28$$`,
              r`<p class="eq">אין פתרון</p>`,
            ],
          },
        ],
      },
      {
        id: 'E113',
        num: r`4ג`,
        prob: r`$7(3x+4)-8(2x-7)>9(4x+6)-31x$`,
        sols: [
          {
            id: 'E113.a',
            kind: 'L1',
            label: r`פתיחת סוגריים`,
            graph: { x: [-5, 5], marks: [{ from: -Infinity, to: Infinity, label: r`\mathbb R` }] },
            answer: r`כל $x$`,
            steps: [
              {
                t: r`פותחים סוגריים בכל אגף: $$21x+28-16x+56>36x+54-31x$$ $$5x+84>5x+54$$`,
                refs: [],
              },
              {
                t: r`ה־$x$ מצטמצם: $84>54$, וזה נכון תמיד. כל $x$ הוא פתרון.`,
                refs: [],
                why: r`הטענה המספרית שנשארה אמיתית, ולכן אי־השוויון מתקיים לכל $x$.`,
              },
            ],
            math: [
              r`$$21x+28-16x+56>36x+54-31x$$`,
              r`$$5x+84>5x+54$$`,
              r`$$84>54$$`,
              r`<p class="eq">כל $x$</p>`,
            ],
          },
        ],
      },
      {
        id: 'E114',
        num: r`5`,
        prob: r`הוכיחו שאם $a>b>0$ וגם $c>d>0$ אז $ac>bd>0$.`,
        sols: [
          {
            id: 'E114.a',
            kind: 'L1',
            label: r`שרשרת כפל בחיובי`,
            answer: r`$ac>bc>bd>0$, ולכן $ac>bd>0$`,
            steps: [
              {
                t: r`כופלים את $a>b$ ב־$c>0$. הכופל חיובי, הכיוון נשמר: $ac>bc$.`,
                refs: ['L1.neg'],
              },
              {
                t: r`כופלים את $c>d$ ב־$b>0$: $bc>bd$.`,
                refs: ['L1.neg'],
                why: r`בשני הצעדים כפלנו באותו "גשר" $bc$, כדי לחבר את שני אי־השוויונות לשרשרת אחת.`,
              },
              {
                t: r`מטרנזיטיביות: $ac>bc>bd$, ולכן $ac>bd$. וכיוון ש־$b,d$ חיוביים, $bd>0$.`,
                refs: [],
              },
            ],
            math: [
              r`$$a>b \;\Big/\cdot c>0 \;\Rightarrow\; ac>bc$$`,
              r`$$c>d \;\Big/\cdot b>0 \;\Rightarrow\; bc>bd$$`,
              r`$$ac>bc>bd>0$$`,
            ],
          },
        ],
      },
      {
        id: 'E115',
        num: r`6`,
        prob: r`הוכיחו שאם $0<a<b$ אז $\dfrac{1}{1+a^2}>\dfrac{1}{1+b^2}$.`,
        sols: [
          {
            id: 'E115.a',
            kind: 'L1',
            label: r`ריבוע ואז הופכיים`,
            answer: r`$1+a^2<1+b^2$, ושניהם חיוביים, ולכן ההופכיים בסדר הפוך`,
            steps: [
              {
                t: r`$a,b$ חיוביים, ולכן העלאה בריבוע שומרת על הסדר: $a^2<b^2$.`,
                refs: [],
                why: r`למספרים חיוביים $a<b$ גורר $a^2<b^2$ (כפל של $a<b$ ב־$a$ וב־$b$).`,
              },
              {
                t: r`מוסיפים $1$ לשני האגפים: $1+a^2<1+b^2$.`,
                refs: [],
              },
              {
                t: r`שני האגפים חיוביים, ולכן מעבר להופכיים הופך את הסדר: $\dfrac{1}{1+a^2}>\dfrac{1}{1+b^2}$.`,
                refs: ['L1.recip'],
              },
            ],
            math: [
              r`$$0<a<b \;\Rightarrow\; a^2<b^2$$`,
              r`$$1+a^2<1+b^2$$`,
              r`$$\frac{1}{1+a^2}>\frac{1}{1+b^2}$$`,
            ],
          },
        ],
      },
      {
        id: 'E116',
        num: r`7`,
        prob: r`הוכיחו שאם $0\le a\le b$ אז $\dfrac{a}{1+a}\le\dfrac{b}{1+b}$.`,
        sols: [
          {
            id: 'E116.a',
            kind: 'L1',
            label: r`כפל במכנים החיוביים`,
            answer: r`אי־השוויון שקול ל־$a\le b$, שנתון`,
            steps: [
              {
                t: r`המכנים $1+a$ ו־$1+b$ חיוביים (כי $a,b\ge 0$), ולכן מותר לכפול בהם בלי לשנות כיוון. האי־שוויון המבוקש שקול ל: $$a(1+b)\le b(1+a)$$`,
                refs: ['L1.neg'],
                why: r`כופלים רק כשהסימן של המכנה ידוע. כאן שניהם חיוביים.`,
              },
              {
                t: r`פותחים: $a+ab\le b+ab$, ואחרי החסרת $ab$ משני האגפים: $a\le b$ — וזה הנתון.`,
                refs: [],
              },
              {
                t: r`כל המעברים הפיכים, ולכן מהנתון $a\le b$ נובע אי־השוויון המבוקש.`,
                refs: [],
                why: r`בהוכחה "מהסוף להתחלה" חייבים לוודא שכל צעד הוא שקילות, אחרת ההוכחה לא תקפה.`,
              },
            ],
            math: [
              r`$$\frac{a}{1+a}\le\frac{b}{1+b} \;\Big/\cdot(1+a)(1+b)>0$$`,
              r`$$a(1+b)\le b(1+a)$$`,
              r`$$a+ab\le b+ab$$`,
              r`$$a\le b \quad\checkmark$$`,
            ],
          },
        ],
      },
      {
        id: 'E117',
        num: r`8א`,
        prob: r`הוכיחו ש־$a^2+b^2\ge 2ab$ לכל $a,b\in\mathbb R$.`,
        sols: [
          {
            id: 'E117.a',
            kind: 'L1',
            label: r`ריבוע תמיד אי־שלילי`,
            answer: r`$(a-b)^2\ge 0$ נותן $a^2-2ab+b^2\ge 0$`,
            steps: [
              {
                t: r`לכל מספר ממשי הריבוע אי־שלילי: $(a-b)^2\ge 0$.`,
                refs: [],
              },
              {
                t: r`פותחים לפי נוסחת הכפל המקוצר: $a^2-2ab+b^2\ge 0$, ומעבירים: $a^2+b^2\ge 2ab$.`,
                refs: ['H.sq'],
                why: r`הטריק של רוב ההוכחות מהסוג הזה: לזהות ריבוע שלם שמופיע בהפרש בין שני האגפים.`,
              },
            ],
            math: [
              r`$$(a-b)^2\ge 0$$`,
              r`$$a^2-2ab+b^2\ge 0$$`,
              r`$$a^2+b^2\ge 2ab$$`,
            ],
          },
        ],
      },
      {
        id: 'E118',
        num: r`8ב`,
        prob: r`הוכיחו שאם $a+b=1$ אז $\tfrac12\le a^2+b^2$.`,
        sols: [
          {
            id: 'E118.a',
            kind: 'L1',
            label: r`ריבוע הסכום + סעיף א`,
            answer: r`$1=(a+b)^2\le 2(a^2+b^2)$`,
            steps: [
              {
                t: r`מעלים את הנתון בריבוע: $(a+b)^2=1$, כלומר $a^2+2ab+b^2=1$.`,
                refs: ['H.sq'],
              },
              {
                t: r`מסעיף א: $2ab\le a^2+b^2$. מחליפים את $2ab$ בביטוי הגדול ממנו: $$1=a^2+2ab+b^2\le a^2+b^2+a^2+b^2=2(a^2+b^2)$$`,
                refs: [],
                why: r`הגדלנו רק איבר אחד בסכום, ולכן הסכום כולו רק גדל (או נשאר).`,
              },
              {
                t: r`מחלקים ב־$2$ (חיובי): $a^2+b^2\ge\tfrac12$.`,
                refs: ['L1.neg'],
              },
            ],
            math: [
              r`$$(a+b)^2=1 \;\Rightarrow\; a^2+2ab+b^2=1$$`,
              r`$$2ab\le a^2+b^2$$`,
              r`$$1\le 2(a^2+b^2)$$`,
              r`$$a^2+b^2\ge\tfrac12$$`,
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'G1',
    lesson: 'L1',
    homework: 'L1',
    title: r`מערכות "וגם" / "או"`,
    pdf: EXERCISES_PDF,
    page: 4,
    ex: [
      {
        id: 'E1',
        num: r`"וגם" 2`,
        prob: r`$x>3$ וגם $x<7$`,
        sols: [
          {
            id: 'E1.a',
            kind: 'L1',
            label: r`חיתוך תחומים`,
            graph: {
              x: [0, 10],
              marks: [
                { from: 3, to: Infinity, label: r`x>3`, tone: 'a' },
                { from: -Infinity, to: 7, label: r`x<7`, tone: 'b' },
                { from: 3, to: 7, label: r`3<x<7` },
              ],
            },
            answer: r`$3<x<7$`,
            steps: [
              {
                t: r`"וגם": שני התנאים צריכים להתקיים יחד, ולכן לוקחים את <b>החיתוך</b> של התחומים.`,
                refs: ['L1.andor'],
                why: r`המילה "וגם" מחייבת שכל אחד מהתנאים יתקיים, כך שנשארים רק המספרים שנמצאים בשני התחומים.`,
              },
              {
                t: r`על ציר המספרים: $x>3$ הוא כל מה שמימין ל־3, ו־$x<7$ כל מה שמשמאל ל־7. החלק המשותף הוא הקטע ביניהם.`,
                refs: [],
              },
            ],
            math: [r`$$x>3,\ \ x<7$$`, r`$$3<x<7$$`],
          },
        ],
      },
      {
        id: 'E2',
        num: r`"או" 1`,
        prob: r`$x>3$ או $x>5$`,
        sols: [
          {
            id: 'E2.a',
            kind: 'L1',
            label: r`איחוד תחומים`,
            graph: {
              x: [0, 10],
              marks: [
                { from: 3, to: Infinity, label: r`x>3`, tone: 'a' },
                { from: 5, to: Infinity, label: r`x>5`, tone: 'b' },
                { from: 3, to: Infinity, label: r`x>3` },
              ],
            },
            answer: r`$x>3$`,
            steps: [
              {
                t: r`"או": מספיק שאחד התנאים יתקיים, ולכן לוקחים את <b>האיחוד</b>.`,
                refs: ['L1.andor'],
              },
              {
                t: r`כל מספר שגדול מ־5 גדול גם מ־3, כך שהאיחוד הוא פשוט $x>3$.`,
                refs: [],
              },
            ],
            math: [r`$$x>3,\ \ x>5$$`, r`$$x>3$$`],
          },
        ],
      },
      {
        id: 'E119',
        num: r`"וגם" 1`,
        prob: r`$x<5$ וגם $x<2$`,
        sols: [
          {
            id: 'E119.a',
            kind: 'L1',
            label: r`חיתוך תחומים`,
            graph: {
              x: [-2, 8],
              marks: [
                { from: -Infinity, to: 5, label: r`x<5`, tone: 'a' },
                { from: -Infinity, to: 2, label: r`x<2`, tone: 'b' },
                { from: -Infinity, to: 2, label: r`x<2` },
              ],
            },
            answer: r`$x<2$`,
            steps: [
              {
                t: r`"וגם": לוקחים את <b>החיתוך</b>. כל מספר שקטן מ־2 קטן גם מ־5, ולכן החלק המשותף הוא $x<2$.`,
                refs: ['L1.andor'],
                why: r`התנאי המחמיר יותר "בולע" את השני.`,
              },
            ],
            math: [r`$$x<5,\ \ x<2$$`, r`$$x<2$$`],
          },
        ],
      },
      {
        id: 'E120',
        num: r`"וגם" 3`,
        prob: r`$x<4$ וגם $x>0$`,
        sols: [
          {
            id: 'E120.a',
            kind: 'L1',
            label: r`חיתוך תחומים`,
            graph: {
              x: [-3, 7],
              marks: [
                { from: -Infinity, to: 4, label: r`x<4`, tone: 'a' },
                { from: 0, to: Infinity, label: r`x>0`, tone: 'b' },
                { from: 0, to: 4, label: r`0<x<4` },
              ],
            },
            answer: r`$0<x<4$`,
            steps: [
              {
                t: r`"וגם": חיתוך. משמאל ל־4 וגם מימין ל־0 — הקטע שביניהם.`,
                refs: ['L1.andor'],
              },
            ],
            math: [r`$$x<4,\ \ x>0$$`, r`$$0<x<4$$`],
          },
        ],
      },
      {
        id: 'E121',
        num: r`"וגם" 4`,
        prob: r`$x\le 6$ וגם $x>2$`,
        sols: [
          {
            id: 'E121.a',
            kind: 'L1',
            label: r`חיתוך תחומים`,
            graph: {
              x: [-1, 9],
              marks: [
                { from: -Infinity, to: 6, label: r`x\le 6`, tone: 'a', closed: true },
                { from: 2, to: Infinity, label: r`x>2`, tone: 'b' },
                { from: 2, to: 6, label: r`2<x\le 6` },
              ],
            },
            answer: r`$2<x\le 6$`,
            steps: [
              {
                t: r`"וגם": חיתוך. הקטע בין 2 ל־6; הנקודה 6 נכללת (יש $\le$) והנקודה 2 לא (יש $>$).`,
                refs: ['L1.andor'],
                why: r`כל קצה יורש את סוג אי־השוויון של התנאי שהגדיר אותו.`,
              },
            ],
            math: [r`$$x\le 6,\ \ x>2$$`, r`$$2<x\le 6$$`],
          },
        ],
      },
      {
        id: 'E122',
        num: r`"וגם" 5`,
        prob: r`$x\ge 5$ וגם $x<5$`,
        sols: [
          {
            id: 'E122.a',
            kind: 'L1',
            label: r`חיתוך ריק`,
            graph: {
              x: [0, 10],
              marks: [
                { from: 5, to: Infinity, label: r`x\ge 5`, tone: 'a', closed: true },
                { from: -Infinity, to: 5, label: r`x<5`, tone: 'b' },
              ],
            },
            answer: r`אין פתרון`,
            steps: [
              {
                t: r`"וגם": חיתוך. התחום הראשון מתחיל ב־5 (כולל), השני נגמר לפני 5. אין מספר שנמצא בשניהם.`,
                refs: ['L1.andor'],
                why: r`הנקודה 5 עצמה שייכת רק לתנאי הראשון, ולכן גם היא לא פתרון.`,
              },
            ],
            math: [r`$$x\ge 5,\ \ x<5$$`, r`<p class="eq">אין פתרון</p>`],
          },
        ],
      },
      {
        id: 'E123',
        num: r`"וגם" 6`,
        prob: r`$x\ge 5$ וגם $x\le 5$`,
        sols: [
          {
            id: 'E123.a',
            kind: 'L1',
            label: r`חיתוך של נקודה`,
            graph: {
              x: [0, 10],
              marks: [
                { from: 5, to: Infinity, label: r`x\ge 5`, tone: 'a', closed: true },
                { from: -Infinity, to: 5, label: r`x\le 5`, tone: 'b', closed: true },
              ],
            },
            answer: r`$x=5$`,
            steps: [
              {
                t: r`"וגם": חיתוך. שני התחומים נפגשים רק בנקודה 5, והיא נכללת בשניהם (בשניהם יש שוויון).`,
                refs: ['L1.andor'],
              },
            ],
            math: [r`$$x\ge 5,\ \ x\le 5$$`, r`$$x=5$$`],
          },
        ],
      },
      {
        id: 'E124',
        num: r`"וגם" 7`,
        prob: r`$-3<x<4$ וגם $-10\le x\le 2$`,
        sols: [
          {
            id: 'E124.a',
            kind: 'L1',
            label: r`חיתוך תחומים`,
            graph: {
              x: [-12, 6],
              marks: [
                { from: -3, to: 4, label: r`-3<x<4`, tone: 'a' },
                { from: -10, to: 2, label: r`-10\le x\le 2`, tone: 'b', closed: true },
                { from: -3, to: 2, label: r`-3<x\le 2` },
              ],
            },
            answer: r`$-3<x\le 2$`,
            steps: [
              {
                t: r`"וגם": חיתוך של שני קטעים. הקצה השמאלי הוא הגדול מבין $-3$ ו־$-10$, כלומר $-3$ (פתוח), והימני הוא הקטן מבין $4$ ו־$2$, כלומר $2$ (סגור).`,
                refs: ['L1.andor'],
                why: r`חיתוך של קטעים: לוקחים את ההתחלה המאוחרת ואת הסוף המוקדם.`,
              },
            ],
            math: [r`$$-3<x<4,\ \ -10\le x\le 2$$`, r`$$-3<x\le 2$$`],
          },
        ],
      },
      {
        id: 'E125',
        num: r`"וגם" 8`,
        prob: r`עבור אילו ערכי $m$ יש למשוואה $2x-2m=5x+3+4m$ פתרון אי־שלילי הקטן מ־1?`,
        sols: [
          {
            id: 'E125.a',
            kind: 'L1',
            label: r`פותרים ב־m ואז "וגם"`,
            graph: {
              x: [-2.5, 1],
              marks: [
                { from: -Infinity, to: -0.5, label: r`m\le-\tfrac12`, tone: 'a', closed: true },
                { from: -1, to: Infinity, label: r`m>-1`, tone: 'b' },
                { from: -1, to: -0.5, label: r`-1<m\le-\tfrac12` },
              ],
            },
            answer: r`$-1<m\le-\tfrac12$`,
            steps: [
              {
                t: r`פותרים את המשוואה כשהפתרון תלוי ב־$m$: $$2x-5x=3+4m+2m \;\Rightarrow\; -3x=3+6m \;\Rightarrow\; x=-1-2m$$`,
                refs: ['L1.neg'],
              },
              {
                t: r`הדרישה "אי־שלילי וגם קטן מ־1" היא מערכת "וגם": $0\le -1-2m$ וגם $-1-2m<1$.`,
                refs: ['L1.andor'],
                why: r`שני תנאים על אותו פתרון חייבים להתקיים יחד — חיתוך.`,
              },
              {
                t: r`מהראשון: $2m\le-1$, כלומר $m\le-\tfrac12$. מהשני: $-2m<2$, חילוק בשלילי הופך כיוון: $m>-1$.`,
                refs: ['L1.neg'],
              },
              {
                t: r`חיתוך: $-1<m\le-\tfrac12$. בדיקה: $m=-\tfrac34$ נותן $x=\tfrac12$ — אי־שלילי וקטן מ־1.`,
                refs: ['L1.andor'],
              },
            ],
            math: [
              r`$$2x-2m=5x+3+4m \;\Rightarrow\; x=-1-2m$$`,
              r`$$0\le -1-2m<1$$`,
              r`$$0\le-1-2m \;\Rightarrow\; m\le-\tfrac12$$`,
              r`$$-1-2m<1 \;\Rightarrow\; m>-1$$`,
              r`$$-1<m\le-\tfrac12$$`,
            ],
          },
        ],
      },
      {
        id: 'E126',
        num: r`"וגם" 9`,
        prob: r`נתונים הישרים $y=3x+m-6$, $y=-2x+2m$. עבור אילו ערכי $m$ נקודת החיתוך של שני הישרים נמצאת ברביע: א. הראשון? ב. השני? ג. השלישי? ד. הרביעי?`,
        sols: [
          {
            id: 'E126.a',
            kind: 'L1',
            label: r`נקודת חיתוך ב־m, ואז סימני x ו־y`,
            answer: r`א. $m>1.5$ ב. אין $m$ כזה ג. $m<-6$ ד. $-6<m<1.5$`,
            steps: [
              {
                t: r`מוצאים את נקודת החיתוך: משווים $3x+m-6=-2x+2m$, ולכן $5x=m+6$ ו־$x=\dfrac{m+6}{5}$. מציבים: $y=-2\cdot\dfrac{m+6}{5}+2m=\dfrac{8m-12}{5}$.`,
                refs: [],
              },
              {
                t: r`הסימנים: $x>0 \iff m>-6$, ו־$y>0 \iff 8m>12 \iff m>1.5$.`,
                refs: ['L1.neg'],
                why: r`הרביע נקבע לפי סימני $x$ ו־$y$ של הנקודה, וכל רביע הוא מערכת "וגם" של שני תנאים.`,
              },
              {
                t: r`א. רביע ראשון: $x>0$ וגם $y>0$: $m>-6$ וגם $m>1.5$, כלומר $m>1.5$.`,
                refs: ['L1.andor'],
              },
              {
                t: r`ב. רביע שני: $x<0$ וגם $y>0$: $m<-6$ וגם $m>1.5$ — חיתוך ריק, אין $m$ כזה.`,
                refs: ['L1.andor'],
              },
              {
                t: r`ג. רביע שלישי: $x<0$ וגם $y<0$: $m<-6$ וגם $m<1.5$, כלומר $m<-6$.`,
                refs: ['L1.andor'],
              },
              {
                t: r`ד. רביע רביעי: $x>0$ וגם $y<0$: $m>-6$ וגם $m<1.5$, כלומר $-6<m<1.5$.`,
                refs: ['L1.andor'],
              },
            ],
            math: [
              r`$$3x+m-6=-2x+2m \;\Rightarrow\; x=\frac{m+6}{5},\ \ y=\frac{8m-12}{5}$$`,
              r`$$x>0 \iff m>-6,\qquad y>0 \iff m>1.5$$`,
              r`$$\text{I: } m>1.5\qquad \text{II: } \varnothing\qquad \text{III: } m<-6\qquad \text{IV: } -6<m<1.5$$`,
            ],
          },
        ],
      },
      {
        id: 'E127',
        num: r`"או" 2`,
        prob: r`$x>0$ או $x<7$`,
        sols: [
          {
            id: 'E127.a',
            kind: 'L1',
            label: r`איחוד תחומים`,
            graph: {
              x: [-3, 10],
              marks: [
                { from: 0, to: Infinity, label: r`x>0`, tone: 'a' },
                { from: -Infinity, to: 7, label: r`x<7`, tone: 'b' },
                { from: -Infinity, to: Infinity, label: r`\mathbb R` },
              ],
            },
            answer: r`כל $x$`,
            steps: [
              {
                t: r`"או": איחוד. שני התחומים חופפים בקטע $0<x<7$, ויחד הם מכסים את כל הציר: כל מספר הוא או חיובי או קטן מ־7 (או שניהם).`,
                refs: ['L1.andor'],
                why: r`כשאחד התחומים מתחיל לפני שהשני נגמר, האיחוד הוא כל הישר.`,
              },
            ],
            math: [r`$$x>0,\ \ x<7$$`, r`<p class="eq">כל $x$</p>`],
          },
        ],
      },
      {
        id: 'E128',
        num: r`"או" 3`,
        prob: r`$x<1$ או $x>6$`,
        sols: [
          {
            id: 'E128.a',
            kind: 'L1',
            label: r`איחוד תחומים`,
            graph: {
              x: [-3, 10],
              marks: [
                { from: -Infinity, to: 1, label: r`x<1`, tone: 'a' },
                { from: 6, to: Infinity, label: r`x>6`, tone: 'b' },
                { from: -Infinity, to: 1 },
                { from: 6, to: Infinity, label: r`x<1\ \text{או}\ x>6` },
              ],
            },
            answer: r`$x<1$ או $x>6$`,
            steps: [
              {
                t: r`"או": איחוד. שני התחומים לא נוגעים זה בזה, ולכן האיחוד הוא פשוט שניהם יחד — התשובה נשארת כפי שהיא.`,
                refs: ['L1.andor'],
              },
            ],
            math: [r`$$x<1,\ \ x>6$$`, r`$$x<1\ \text{או}\ x>6$$`],
          },
        ],
      },
      {
        id: 'E129',
        num: r`"או" 4`,
        prob: r`$x>3$ או $x<3$`,
        sols: [
          {
            id: 'E129.a',
            kind: 'L1',
            label: r`איחוד תחומים`,
            graph: {
              x: [-2, 8],
              marks: [
                { from: 3, to: Infinity, label: r`x>3`, tone: 'a' },
                { from: -Infinity, to: 3, label: r`x<3`, tone: 'b' },
                { from: -Infinity, to: 3 },
                { from: 3, to: Infinity, label: r`x\ne 3` },
              ],
            },
            answer: r`$x\ne 3$`,
            steps: [
              {
                t: r`"או": איחוד. כל הציר חוץ מהנקודה 3 עצמה, שלא שייכת לאף אחד מהתחומים.`,
                refs: ['L1.andor'],
              },
            ],
            math: [r`$$x>3,\ \ x<3$$`, r`$$x\ne 3$$`],
          },
        ],
      },
      {
        id: 'E130',
        num: r`"או" 5`,
        prob: r`$x>7$ או $x>2$ או $x<-9$`,
        sols: [
          {
            id: 'E130.a',
            kind: 'L1',
            label: r`איחוד תחומים`,
            graph: {
              x: [-12, 10],
              marks: [
                { from: 7, to: Infinity, label: r`x>7`, tone: 'a' },
                { from: 2, to: Infinity, label: r`x>2`, tone: 'b' },
                { from: -Infinity, to: -9, label: r`x<-9`, tone: 'a' },
                { from: -Infinity, to: -9 },
                { from: 2, to: Infinity, label: r`x<-9\ \text{או}\ x>2` },
              ],
            },
            answer: r`$x<-9$ או $x>2$`,
            steps: [
              {
                t: r`"או": איחוד. $x>7$ מוכל ב־$x>2$, ולכן הוא לא מוסיף כלום. נשאר $x>2$ או $x<-9$.`,
                refs: ['L1.andor'],
                why: r`באיחוד, התחום הרחב יותר "בולע" את הצר.`,
              },
            ],
            math: [r`$$x>7,\ \ x>2,\ \ x<-9$$`, r`$$x<-9\ \text{או}\ x>2$$`],
          },
        ],
      },
      {
        id: 'E131',
        num: r`"או" 6`,
        prob: r`פתרו את מערכת אי־השוויונות: $5x>35$ וגם $\big(2x-5\le x+4$ או $x-6\le 2x-5\big)$`,
        sols: [
          {
            id: 'E131.a',
            kind: 'L1',
            label: r`קודם הסוגריים, אחר כך החיתוך`,
            graph: {
              x: [-4, 12],
              marks: [
                { from: 7, to: Infinity, label: r`x>7`, tone: 'a' },
                { from: -Infinity, to: Infinity, label: r`\text{הסוגריים: כל } x`, tone: 'b' },
                { from: 7, to: Infinity, label: r`x>7` },
              ],
            },
            answer: r`$x>7$`,
            steps: [
              {
                t: r`פותרים כל אי־שוויון: $5x>35 \Rightarrow x>7$. בסוגריים: $2x-5\le x+4 \Rightarrow x\le 9$, ו־$x-6\le 2x-5 \Rightarrow -1\le x$.`,
                refs: ['L1.neg'],
              },
              {
                t: r`בתוך הסוגריים "או": איחוד של $x\le 9$ ו־$x\ge-1$ הוא כל הציר (התחומים חופפים ב־$-1\le x\le 9$).`,
                refs: ['L1.andor'],
                why: r`סוגריים קודם: קודם מחשבים את ה"או" הפנימי, ורק אחר כך את ה"וגם" החיצוני.`,
              },
              {
                t: r`"וגם" עם $x>7$: חיתוך של $x>7$ עם כל הציר הוא $x>7$.`,
                refs: ['L1.andor'],
              },
            ],
            math: [
              r`$$5x>35 \;\Rightarrow\; x>7$$`,
              r`$$2x-5\le x+4 \;\Rightarrow\; x\le 9 \qquad x-6\le 2x-5 \;\Rightarrow\; x\ge-1$$`,
              r`$$x\le 9\ \text{או}\ x\ge-1 \;\Rightarrow\; \text{כל } x$$`,
              r`$$x>7$$`,
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'G2',
    lesson: 'L1',
    homework: 'L1',
    title: r`אי־שוויון ריבועי`,
    pdf: EXERCISES_PDF,
    page: 5,
    ex: [
      {
        id: 'E3',
        num: r`1`,
        prob: r`$x^2-7x+10<0$`,
        sols: [
          {
            id: 'E3.a',
            kind: 'L1',
            label: r`נוסחת השורשים`,
            graph: {
              x: [-1, 8], y: [-4, 12],
              curves: [{ f: x => x * x - 7 * x + 10, label: r`y=x^2-7x+10`, at: 7.2, side: 'below' }],
              points: [{ x: 2, y: 0, label: r`2`, side: 'below' }, { x: 5, y: 0, label: r`5`, side: 'below' }],
              marks: [{ from: 2, to: 5, label: r`2<x<5` }, { from: -Infinity, to: 2, tone: 'out' }, { from: 5, to: Infinity, tone: 'out' }],
            },
            answer: r`$2<x<5$`,
            steps: [
              {
                t: r`נמצא את נקודות האפס בנוסחת השורשים: $$x_{1,2}=\frac{7\pm\sqrt{49-40}}{2}=\frac{7\pm 3}{2}$$ כלומר $x=2$ או $x=5$.`,
                refs: ['H.quad'],
                why: r`כדי לדעת איפה ביטוי ריבועי שלילי, צריך קודם לדעת איפה הוא מתאפס — רק שם הוא יכול להחליף סימן.`,
              },
              {
                t: r`המקדם של $x^2$ חיובי, הפרבולה פתוחה כלפי מעלה, ולכן היא <b>שלילית בין השורשים</b>.`,
                refs: ['L1.quadineq'],
                why: r`פרבולה שפתוחה כלפי מעלה נמצאת מתחת לציר רק בקטע שבין נקודות החיתוך.`,
              },
              {
                t: r`אי־השוויון חזק ($<$), ולכן הקצוות לא נכללים.`,
                refs: [],
              },
            ],
            math: [
              r`$$x^2-7x+10=0$$`,
              r`$$x_{1,2}=\frac{7\pm\sqrt{49-40}}{2}=\frac{7\pm3}{2}$$`,
              r`$$x_1=2,\quad x_2=5$$`,
              r`$$a=1>0$$`,
              r`$$2<x<5$$`,
            ],
          },
          {
            id: 'E3.b',
            kind: 'L1',
            label: r`סכום ומכפלה`,
            graph: {
              x: [-1, 8], y: [-4, 12],
              curves: [{ f: x => x * x - 7 * x + 10, label: r`y=x^2-7x+10`, at: 7.2, side: 'below' }],
              points: [{ x: 2, y: 0, label: r`2`, side: 'below' }, { x: 5, y: 0, label: r`5`, side: 'below' }],
              marks: [{ from: 2, to: 5, label: r`2<x<5` }, { from: -Infinity, to: 2, tone: 'out' }, { from: 5, to: Infinity, tone: 'out' }],
            },
            answer: r`$2<x<5$`,
            steps: [
              {
                t: r`מחפשים שני מספרים שסכומם $7$ ומכפלתם $10$: אלה $2$ ו־$5$. לכן $$(x-2)(x-5)<0$$`,
                refs: ['L1.sumprod', 'H.vieta'],
                why: r`כשהמקדם של $x^2$ הוא 1, סכום השורשים הוא המקדם של $x$ עם סימן הפוך, והמכפלה היא המקדם החופשי. חוסך את נוסחת השורשים.`,
              },
              {
                t: r`האיבר המוביל $x\cdot x=x^2$ חיובי, ולכן המכפלה שלילית בין השורשים, בלי הקצוות.`,
                refs: ['L1.quadineq'],
              },
            ],
            math: [r`$$(x-2)(x-5)<0$$`, r`$$x_1=2,\quad x_2=5$$`, r`$$2<x<5$$`],
          },
        ],
      },
      {
        id: 'E4',
        num: r`2`,
        prob: r`$x^2-2x-15\le 0$`,
        sols: [
          {
            id: 'E4.a',
            kind: 'L1',
            label: r`סכום ומכפלה`,
            graph: {
              x: [-6, 8], y: [-18, 10],
              curves: [{ f: x => x * x - 2 * x - 15, label: r`y=x^2-2x-15`, at: 5.8, side: 'below' }],
              points: [{ x: -3, y: 0, label: r`-3`, side: 'above' }, { x: 5, y: 0, label: r`5`, side: 'above' }],
              marks: [{ from: -3, to: 5, label: r`-3\le x\le 5`, closed: true }, { from: -Infinity, to: -3, tone: 'out' }, { from: 5, to: Infinity, tone: 'out' }],
            },
            answer: r`$-3\le x\le 5$`,
            steps: [
              {
                t: r`שני מספרים שסכומם $2$ ומכפלתם $-15$: אלה $5$ ו־$-3$. $$(x-5)(x+3)\le 0$$`,
                refs: ['L1.sumprod'],
              },
              {
                t: r`האיבר המוביל חיובי, ולכן הביטוי אי־חיובי בין השורשים. אי־השוויון חלש ($\le$), ולכן השורשים עצמם נכללים.`,
                refs: ['L1.quadineq'],
                why: r`ב־$\le$ גם הנקודות שבהן הביטוי שווה לאפס מקיימות את אי־השוויון.`,
              },
            ],
            math: [r`$$x^2-2x-15\le 0$$`, r`$$(x-5)(x+3)\le 0$$`, r`$$-3\le x\le 5$$`],
          },
        ],
      },
      {
        id: 'E5',
        num: r`5`,
        prob: r`$x^2-8x+20\le 0$`,
        sols: [
          {
            id: 'E5.a',
            kind: 'L1',
            label: r`דיסקרימיננטה`,
            graph: {
              x: [-1, 9], y: [-2, 12],
              curves: [{ f: x => x * x - 8 * x + 20, label: r`y=x^2-8x+20`, at: 6.5, side: 'below' }],
              points: [{ x: 4, y: 4, label: r`(4,4)`, side: 'below' }],
              marks: [{ from: -Infinity, to: Infinity, label: r`\text{אין פתרון}`, tone: 'out' }],
            },
            answer: r`אין פתרון`,
            steps: [
              {
                t: r`$$\Delta=(-8)^2-4\cdot1\cdot20=64-80=-16<0$$ אין נקודות אפס.`,
                refs: ['L1.disc', 'H.quad'],
              },
              {
                t: r`המקדם המוביל חיובי והפרבולה לא חותכת את הציר, ולכן היא כולה מעל הציר: $x^2-8x+20>0$ לכל $x$.`,
                refs: ['L1.quadineq'],
                why: r`פרבולה שפתוחה כלפי מעלה ולא פוגשת את הציר חייבת להיות כולה מעליו.`,
              },
              {
                t: r`לכן הביטוי אף פעם לא $\le 0$.`,
                refs: [],
              },
            ],
            math: [
              r`$$\Delta=(-8)^2-4\cdot1\cdot20=-16<0$$`,
              r`$$a=1>0 \;\Rightarrow\; x^2-8x+20>0$$`,
              r`<p class="eq">אין פתרון</p>`,
            ],
          },
        ],
      },
      {
        id: 'E132',
        num: r`3`,
        prob: r`$x^2-6x+5>0$`,
        sols: [
          {
            id: 'E132.a',
            kind: 'L1',
            label: r`סכום ומכפלה + איבר מוביל`,
            graph: {
              x: [-2, 8], y: [-6, 8],
              curves: [{ f: x => x * x - 6 * x + 5, label: r`y=x^2-6x+5`, at: 6.2, side: 'below' }],
              points: [{ x: 1, y: 0, label: r`1`, side: 'below' }, { x: 5, y: 0, label: r`5`, side: 'below' }],
              marks: [{ from: -Infinity, to: 1 }, { from: 5, to: Infinity, label: r`x<1\ \text{או}\ x>5` }, { from: 1, to: 5, tone: 'out' }],
            },
            answer: r`$x<1$ או $x>5$`,
            steps: [
              {
                t: r`שני מספרים שסכומם $6$ ומכפלתם $5$: $1$ ו־$5$. לכן $(x-1)(x-5)>0$ ונקודות האפס הן $1$ ו־$5$.`,
                refs: ['L1.sumprod'],
              },
              {
                t: r`האיבר המוביל $x^2$ חיובי, הפרבולה פתוחה כלפי מעלה, ולכן היא <b>חיובית מחוץ לשורשים</b>. אי־השוויון חזק, הקצוות לא נכללים.`,
                refs: ['L1.quadineq'],
                why: r`פרבולה שפתוחה כלפי מעלה נמצאת מעל הציר משני צידי נקודות החיתוך.`,
              },
              {
                t: r`בדיקה: $x=0$: $5>0$ מתקיים. $x=3$: $9-18+5=-4$ לא מתקיים.`,
                refs: [],
              },
            ],
            math: [
              r`$$(x-1)(x-5)>0$$`,
              r`$$x_1=1,\quad x_2=5,\quad a=1>0$$`,
              r`$$x<1\ \text{או}\ x>5$$`,
            ],
          },
        ],
      },
      {
        id: 'E133',
        num: r`4`,
        prob: r`$-x^2+10x-21\le 0$`,
        sols: [
          {
            id: 'E133.a',
            kind: 'L1',
            label: r`איבר מוביל שלילי`,
            graph: {
              x: [-1, 11], y: [-8, 6],
              curves: [{ f: x => -x * x + 10 * x - 21, label: r`y=-x^2+10x-21`, at: 2, side: 'above' }],
              points: [{ x: 3, y: 0, label: r`3`, side: 'above' }, { x: 7, y: 0, label: r`7`, side: 'above' }],
              marks: [{ from: -Infinity, to: 3, closed: true }, { from: 7, to: Infinity, label: r`x\le 3\ \text{או}\ x\ge 7`, closed: true }, { from: 3, to: 7, tone: 'out' }],
            },
            answer: r`$x\le 3$ או $x\ge 7$`,
            steps: [
              {
                t: r`נקודות האפס: $-x^2+10x-21=0$, כלומר $x^2-10x+21=0$. שני מספרים שסכומם $10$ ומכפלתם $21$: $3$ ו־$7$.`,
                refs: ['L1.sumprod'],
              },
              {
                t: r`האיבר המוביל $-x^2$ שלילי, הפרבולה פתוחה כלפי מטה: חיובית בין השורשים ושלילית מחוץ להם. מבקשים $\le 0$, ולכן מחוץ לשורשים, כולל הקצוות.`,
                refs: ['L1.quadineq'],
                why: r`לא חייבים לכפול במינוס: קוראים את הסימן ישירות מכיוון הפרבולה.`,
              },
              {
                t: r`בדיקה: $x=0$: $-21\le 0$ מתקיים. $x=5$: $-25+50-21=4$ לא מתקיים.`,
                refs: [],
              },
            ],
            math: [
              r`$$x^2-10x+21=0 \;\Rightarrow\; x_1=3,\ x_2=7$$`,
              r`$$a=-1<0$$`,
              r`$$x\le 3\ \text{או}\ x\ge 7$$`,
            ],
          },
        ],
      },
      {
        id: 'E134',
        num: r`6`,
        prob: r`$-x^2+10x-39\le 0$`,
        sols: [
          {
            id: 'E134.a',
            kind: 'L1',
            label: r`דיסקרימיננטה`,
            graph: {
              x: [-2, 12], y: [-30, 6],
              curves: [{ f: x => -x * x + 10 * x - 39, label: r`y=-x^2+10x-39`, at: 5, side: 'above' }],
              points: [{ x: 5, y: -14, label: r`(5,-14)`, side: 'below' }],
              marks: [{ from: -Infinity, to: Infinity, label: r`\mathbb R` }],
            },
            answer: r`כל $x$`,
            steps: [
              {
                t: r`$$\Delta=10^2-4\cdot(-1)\cdot(-39)=100-156=-56<0$$ אין נקודות אפס.`,
                refs: ['L1.disc', 'H.quad'],
              },
              {
                t: r`האיבר המוביל שלילי והפרבולה לא חותכת את הציר, ולכן היא כולה מתחת לציר: $-x^2+10x-39<0$ לכל $x$, ובפרט $\le 0$.`,
                refs: ['L1.quadineq'],
                why: r`פרבולה שפתוחה כלפי מטה ולא פוגשת את הציר חייבת להיות כולה מתחתיו.`,
              },
              {
                t: r`בדיקה: $x=5$ (הקודקוד): $-25+50-39=-14\le 0$.`,
                refs: [],
              },
            ],
            math: [
              r`$$\Delta=100-156=-56<0$$`,
              r`$$a=-1<0 \;\Rightarrow\; -x^2+10x-39<0$$`,
              r`<p class="eq">כל $x$</p>`,
            ],
          },
        ],
      },
      {
        id: 'E135',
        num: r`6א`,
        prob: r`עבור אילו ערכי $m$ גרף הפונקציה $f(x)=(m+2)x^2+8x+m-4$ נמצא כולו מעל ציר ה־$x$?`,
        sols: [
          {
            id: 'E135.a',
            kind: 'L1',
            label: r`פתוחה למעלה + דיסקרימיננטה שלילית`,
            graph: {
              x: [-7, 9], y: [-28, 12],
              curves: [{ f: m => m * m - 2 * m - 24, label: r`m^2-2m-24`, at: 7, side: 'below' }],
              points: [{ x: -4, y: 0, label: r`-4`, side: 'above' }, { x: 6, y: 0, label: r`6`, side: 'above' }, { x: -2, y: 0, label: r`-2`, side: 'below' }],
              marks: [{ from: -4, to: 6, tone: 'out' }, { from: -2, to: 6, label: r`m>-2`, tone: 'b' }, { from: 6, to: Infinity, label: r`m>6` }],
            },
            answer: r`$m>6$`,
            steps: [
              {
                t: r`פרבולה כולה מעל הציר: פתוחה כלפי מעלה, $m+2>0$, <b>וגם</b> לא חותכת את הציר, $\Delta<0$.`,
                refs: ['L1.disc', 'L1.andor'],
                why: r`אם $m+2=0$ הפונקציה היא הישר $8x-6$, שחוצה את הציר, ולכן גם המקרה הזה נפסל.`,
              },
              {
                t: r`$$\Delta=64-4(m+2)(m-4)=64-4(m^2-2m-8)=-4m^2+8m+96$$ הדרישה $\Delta<0$: $-4m^2+8m+96<0$, מחלקים ב־$(-4)$ והכיוון מתהפך: $m^2-2m-24>0$.`,
                refs: ['L1.neg'],
              },
              {
                t: r`שני מספרים שסכומם $2$ ומכפלתם $-24$: $6$ ו־$-4$. $(m-6)(m+4)>0$, פרבולה פתוחה למעלה: $m<-4$ או $m>6$.`,
                refs: ['L1.sumprod', 'L1.quadineq'],
              },
              {
                t: r`חיתוך עם $m>-2$: $m>6$. בדיקה: $m=7$: $9x^2+8x+3$, $\Delta=64-108<0$ ✓.`,
                refs: ['L1.andor'],
              },
            ],
            math: [
              r`$$m+2>0 \;\Rightarrow\; m>-2$$`,
              r`$$\Delta=64-4(m+2)(m-4)=-4m^2+8m+96<0$$`,
              r`$$m^2-2m-24>0 \;\Rightarrow\; (m-6)(m+4)>0$$`,
              r`$$m<-4\ \text{או}\ m>6$$`,
              r`$$m>6$$`,
            ],
          },
        ],
      },
      {
        id: 'E136',
        num: r`6ב`,
        prob: r`עבור אילו ערכי $m$ גרף הפונקציה $f(x)=(m+2)x^2+8x+m-4$ נמצא כולו מתחת לציר ה־$x$?`,
        sols: [
          {
            id: 'E136.a',
            kind: 'L1',
            label: r`פתוחה למטה + דיסקרימיננטה שלילית`,
            graph: {
              x: [-7, 9], y: [-28, 12],
              curves: [{ f: m => m * m - 2 * m - 24, label: r`m^2-2m-24`, at: 7, side: 'below' }],
              points: [{ x: -4, y: 0, label: r`-4`, side: 'above' }, { x: 6, y: 0, label: r`6`, side: 'above' }, { x: -2, y: 0, label: r`-2`, side: 'below' }],
              marks: [{ from: -4, to: 6, tone: 'out' }, { from: -Infinity, to: -2, label: r`m<-2`, tone: 'b' }, { from: -Infinity, to: -4, label: r`m<-4` }],
            },
            answer: r`$m<-4$`,
            steps: [
              {
                t: r`פרבולה כולה מתחת לציר: פתוחה כלפי מטה, $m+2<0$, <b>וגם</b> $\Delta<0$.`,
                refs: ['L1.disc', 'L1.andor'],
              },
              {
                t: r`כמו בסעיף א, $\Delta<0$ שקול ל־$(m-6)(m+4)>0$, כלומר $m<-4$ או $m>6$.`,
                refs: ['L1.quadineq'],
              },
              {
                t: r`חיתוך עם $m<-2$: $m<-4$. בדיקה: $m=-5$: $-3x^2+8x-9$, $\Delta=64-108<0$ ואיבר מוביל שלילי ✓.`,
                refs: ['L1.andor'],
              },
            ],
            math: [
              r`$$m+2<0 \;\Rightarrow\; m<-2$$`,
              r`$$\Delta<0 \;\Rightarrow\; m<-4\ \text{או}\ m>6$$`,
              r`$$m<-4$$`,
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'G3',
    lesson: 'L1',
    homework: 'L1',
    title: r`פולינום ממעלה גבוהה ורציונלי`,
    pdf: EXERCISES_PDF,
    page: 5,
    ex: [
      {
        id: 'E6',
        num: r`1`,
        prob: r`$(x^2-36)(x-7)<0$`,
        sols: [
          {
            id: 'E6.a',
            kind: 'L1',
            label: r`שיטת הסימנים`,
            graph: {
              x: [-10, 10],
              marks: [
                { from: -Infinity, to: -6, label: r`x<-6` },
                { from: 6, to: 7, label: r`6<x<7` },
                { from: -6, to: 6, tone: 'out' },
                { from: 7, to: Infinity, tone: 'out' },
              ],
            },
            answer: r`$x<-6$ או $6<x<7$`,
            steps: [
              {
                t: r`הגורם הראשון הוא הפרש ריבועים: $$(x-6)(x+6)(x-7)<0$$`,
                refs: ['H.diffsq'],
              },
              {
                t: r`נקודות האפס על הציר: $-6<6<7$. האיבר המוביל $x\cdot x\cdot x=x^3$ חיובי.`,
                refs: ['L1.signs'],
              },
              {
                t: r`מימין ל־7 הסימן חיובי, ובכל שורש הוא מתחלף. משמאל לימין: $-\ +\ -\ +$. בוחרים את התחומים השליליים, בלי הקצוות.`,
                refs: ['L1.signs'],
                why: r`כל השורשים פשוטים (ריבוי 1), ולכן בכל אחד מהם הסימן מתחלף.`,
              },
            ],
            math: [
              r`$$(x-6)(x+6)(x-7)<0$$`,
              r`$$x=-6,\quad x=6,\quad x=7$$`,
              r`$$-\quad+\quad-\quad+$$`,
              r`<p class="eq">$x<-6$ או $6<x<7$</p>`,
            ],
          },
        ],
      },
      {
        id: 'E7',
        num: r`2`,
        prob: r`$(x-4)^2(x-2)(x-5)\ge 0$`,
        sols: [
          {
            id: 'E7.a',
            kind: 'L1',
            label: r`שיטת הסימנים + ריבוי`,
            graph: {
              x: [1.5, 5.5], y: [-3, 3],
              curves: [{ f: x => (x - 4) ** 2 * (x - 2) * (x - 5), label: r`y=(x-4)^2(x-2)(x-5)`, at: 3, side: 'below' }],
              points: [{ x: 2, y: 0, label: r`2`, side: 'above' }, { x: 4, y: 0, label: r`4`, side: 'above', tone: 'in' }, { x: 5, y: 0, label: r`5`, side: 'above' }],
              marks: [{ from: -Infinity, to: 2, label: r`x\le 2`, closed: true }, { from: 5, to: Infinity, label: r`x\ge 5`, closed: true }, { from: 2, to: 4, tone: 'out' }, { from: 4, to: 5, tone: 'out' }],
            },
            answer: r`$x\le 2$ או $x=4$ או $x\ge 5$`,
            steps: [
              {
                t: r`נקודות האפס: $2$, $4$ (ריבוי 2), $5$. האיבר המוביל $x^2\cdot x\cdot x=x^4$ חיובי.`,
                refs: ['L1.signs'],
              },
              {
                t: r`מימין ל־5 חיובי. ב־5 וב־2 הסימן מתחלף, ב־4 (ריבוי זוגי) לא. משמאל לימין: $+\ -\ -\ +$.`,
                refs: ['L1.mult'],
                why: r`הגורם $(x-4)^2$ תמיד אי־שלילי, ולכן הוא לא משנה את הסימן של המכפלה כשעוברים דרך 4.`,
              },
              {
                t: r`$\ge 0$: לוקחים את התחומים החיוביים ואת כל נקודות האפס. $x=4$ נכלל כנקודה בודדת.`,
                refs: [],
              },
            ],
            math: [
              r`$$(x-4)^2(x-2)(x-5)\ge 0$$`,
              r`$$x=2,\quad x=4\ (\times 2),\quad x=5$$`,
              r`$$+\quad-\quad-\quad+$$`,
              r`<p class="eq">$x\le 2$ או $x=4$ או $x\ge 5$</p>`,
            ],
          },
        ],
      },
      {
        id: 'E8',
        num: r`4`,
        prob: r`$\dfrac{3x+2}{2x-3}<8$`,
        sols: [
          {
            id: 'E8.a',
            kind: 'L1',
            label: r`ריבוע המכנה`,
            graph: {
              x: [-1, 4],
              marks: [
                { from: -Infinity, to: 1.5, label: r`x<\tfrac32` },
                { from: 2, to: Infinity, label: r`x>2` },
                { from: 1.5, to: 2, tone: 'out' },
              ],
            },
            answer: r`$x<\tfrac32$ או $x>2$`,
            steps: [
              {
                t: r`תחום הצבה: $x\ne\tfrac32$. לא כופלים במכנה! מעבירים לאגף אחד: $$\frac{3x+2-8(2x-3)}{2x-3}<0 \;\Rightarrow\; \frac{-13x+26}{2x-3}<0$$`,
                refs: ['L1.rational'],
                why: r`אנחנו לא יודעים אם $2x-3$ חיובי או שלילי. כפל בשלילי היה הופך את הכיוון, ולכן אסור לכפול בו ישירות.`,
              },
              {
                t: r`כופלים בריבוע המכנה, שהוא חיובי: $$(-13x+26)(2x-3)<0$$`,
                refs: ['L1.rational', 'L1.neg'],
              },
              {
                t: r`השורשים הם $\tfrac32$ ו־$2$. האיבר המוביל $-13x\cdot 2x=-26x^2$ שלילי, ולכן המכפלה שלילית מחוץ לקטע שבין השורשים.`,
                refs: ['L1.quadineq'],
              },
            ],
            math: [
              r`$$x\ne\tfrac32$$`,
              r`$$\frac{3x+2}{2x-3}-8<0$$`,
              r`$$\frac{-13x+26}{2x-3}<0$$`,
              r`$$(-13x+26)(2x-3)<0$$`,
              r`$$x_1=\tfrac32,\quad x_2=2$$`,
              r`<p class="eq">$x<\tfrac32$ או $x>2$</p>`,
            ],
          },
        ],
      },
      {
        id: 'E137',
        num: r`3`,
        prob: r`$\dfrac{x^2-4x-5}{x^2-x-6}\le 0$`,
        sols: [
          {
            id: 'E137.a',
            kind: 'L1',
            label: r`פירוק + כפל בריבוע המכנה`,
            graph: {
              x: [-4, 7],
              marks: [
                { from: -2, to: -1, label: r`-2<x\le-1` },
                { from: 3, to: 5, label: r`3<x\le 5` },
                { from: -Infinity, to: -2, tone: 'out' },
                { from: -1, to: 3, tone: 'out' },
                { from: 5, to: Infinity, tone: 'out' },
              ],
            },
            answer: r`$-2<x\le-1$ או $3<x\le 5$`,
            steps: [
              {
                t: r`מפרקים לגורמים לפי סכום ומכפלה: המונה $x^2-4x-5=(x-5)(x+1)$, המכנה $x^2-x-6=(x-3)(x+2)$. תחום ההצבה: $x\ne 3,\ x\ne-2$.`,
                refs: ['L1.sumprod', 'L1.rational'],
              },
              {
                t: r`לא כופלים במכנה (הסימן שלו לא ידוע). כופלים בריבוע המכנה, שהוא חיובי: $$(x-5)(x+1)(x-3)(x+2)\le 0$$`,
                refs: ['L1.rational'],
                why: r`ריבוע המכנה חיובי בתחום ההצבה, ולכן הכיוון נשמר, והמכנה בעצמו הופך לגורם רגיל.`,
              },
              {
                t: r`נקודות האפס מסודרות: $-2,\ -1,\ 3,\ 5$. האיבר המוביל $x^4$ חיובי, ולכן מימין ל־$5$ המכפלה חיובית, ובכל שורש הסימן מתחלף: $+\ -\ +\ -\ +$ משמאל לימין.`,
                refs: ['L1.signs'],
              },
              {
                t: r`מבקשים $\le 0$: הקטעים $-2<x<-1$ ו־$3<x<5$ עם שוויון בשורשי המונה ($-1$ ו־$5$) ובלי שורשי המכנה ($-2$ ו־$3$). בדיקה: $x=4$: $\tfrac{-5}{6}\le 0$ ✓; $x=0$: $\tfrac{-5}{-6}>0$ ✗.`,
                refs: ['L1.rational'],
                why: r`שורש של המונה מאפס את השבר ולכן נכלל ב־$\le$; שורש של המכנה מחוץ לתחום ההצבה ואף פעם לא נכלל.`,
              },
            ],
            math: [
              r`$$\frac{(x-5)(x+1)}{(x-3)(x+2)}\le 0,\qquad x\ne 3,\ x\ne-2$$`,
              r`$$(x-5)(x+1)(x-3)(x+2)\le 0$$`,
              r`$$-2,\ -1,\ 3,\ 5:\quad +\ \ -\ \ +\ \ -\ \ +$$`,
              r`$$-2<x\le-1\ \text{או}\ 3<x\le 5$$`,
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'G4',
    lesson: 'L2',
    homework: 'L1',
    title: r`אי־שוויון עם שורשים`,
    pdf: EXERCISES_PDF,
    page: 5,
    ex: [
      {
        id: 'E9',
        num: r`1`,
        prob: r`$\sqrt{3x-5}>1$`,
        sols: [
          {
            id: 'E9.g',
            kind: 'generic',
            label: r`פתרון כללי`,
            graph: {
              x: [0, 5],
              marks: [
                { from: 1.6666666666666667, to: Infinity, label: r`x\ge\tfrac53`, tone: 'a', closed: true },
                { from: 2, to: Infinity, label: r`3x-5>1`, tone: 'b' },
                { from: 2, to: Infinity, label: r`x>2` },
              ],
            },
            answer: r`$x>2$`,
            steps: [
              {
                t: r`שני האגפים חיוביים, ולכן מעלים בריבוע: $3x-5>1 \Rightarrow x>2$.`,
                refs: [],
              },
              {
                t: r`כל $x>2$ גם מקיים $3x-5\ge 0$, ולכן זה הפתרון.`,
                refs: [],
              },
            ],
            math: [r`$$3x-5>1$$`, r`$$x>2$$`],
          },
          {
            id: 'E9.a',
            kind: 'L2',
            label: r`תחום הגדרה + ריבוע`,
            graph: {
              x: [0, 5],
              marks: [
                { from: 1.6666666666666667, to: Infinity, label: r`x\ge\tfrac53`, tone: 'a', closed: true },
                { from: 2, to: Infinity, label: r`3x-5>1`, tone: 'b' },
                { from: 2, to: Infinity, label: r`x>2` },
              ],
            },
            answer: r`$x>2$`,
            steps: [
              {
                t: r`<b>שלב א — תחום הגדרה:</b> $3x-5\ge 0 \Rightarrow x\ge\tfrac53$.`,
                refs: ['L2.domain'],
              },
              {
                t: r`<b>שלב ב:</b> השורש אי־שלילי וגם $1\ge 0$, ולכן מותר להעלות בריבוע: $3x-5>1 \Rightarrow x>2$.`,
                refs: ['L2.square', 'L1.sqrt'],
                why: r`ריבוע שומר על הסדר רק כששני האגפים אי־שליליים. כאן השורש תמיד $\ge 0$ ו־1 חיובי.`,
              },
              {
                t: r`חיתוך עם תחום ההגדרה: כל $x>2$ כבר מקיים $x\ge\tfrac53$.`,
                refs: ['L1.andor'],
              },
            ],
            math: [r`$$3x-5\ge 0 \;\Rightarrow\; x\ge\tfrac53$$`, r`$$3x-5>1 \;\Rightarrow\; x>2$$`, r`$$x>2$$`],
            addedAfter: 'L2',
          },
        ],
      },
      {
        id: 'E10',
        num: r`3`,
        prob: r`$\sqrt{x-4}-2<\sqrt{x-1}$`,
        sols: [
          {
            id: 'E10.g',
            kind: 'generic',
            label: r`פתרון כללי`,
            graph: {
              x: [-1, 8],
              marks: [
                { from: 4, to: Infinity, label: r`x\ge 4`, tone: 'a', closed: true },
                { from: 1, to: Infinity, label: r`x\ge 1`, tone: 'b', closed: true },
                { from: 4, to: Infinity, label: r`x\ge 4`, closed: true },
              ],
            },
            answer: r`$x\ge 4$`,
            steps: [
              {
                t: r`תחום הגדרה: $x\ge 4$.`,
                refs: [],
              },
              {
                t: r`בתחום, $x-4<x-1$, ולכן $\sqrt{x-4}<\sqrt{x-1}$, ומכאן $\sqrt{x-4}-2<\sqrt{x-1}$ תמיד.`,
                refs: [],
              },
            ],
            math: [r`$$x\ge 4$$`, r`$$x-4<x-1 \;\Rightarrow\; \sqrt{x-4}<\sqrt{x-1}$$`, r`$$x\ge 4$$`],
          },
          {
            id: 'E10.a',
            kind: 'L2',
            label: r`חלוקה למקרים`,
            graph: {
              x: [-1, 8],
              marks: [
                { from: 4, to: Infinity, label: r`x\ge 4`, tone: 'a', closed: true },
                { from: 1, to: Infinity, label: r`x\ge 1`, tone: 'b', closed: true },
                { from: 4, to: Infinity, label: r`x\ge 4`, closed: true },
              ],
            },
            answer: r`$x\ge 4$`,
            steps: [
              {
                t: r`<b>תחום הגדרה:</b> $x-4\ge 0$ וגם $x-1\ge 0$, כלומר $x\ge 4$.`,
                refs: ['L2.domain', 'L1.andor'],
              },
              {
                t: r`מסדרים: $\sqrt{x-4}-\sqrt{x-1}<2$, ובודקים את סימן אגף שמאל בשלושה מקרים.`,
                refs: ['L2.cases'],
              },
              {
                t: r`<b>שלילי:</b> $\sqrt{x-4}<\sqrt{x-1}$. שני האגפים אי־שליליים, מעלים בריבוע: $-4<-1$, נכון תמיד.`,
                refs: ['L2.square'],
              },
              {
                t: r`<b>חיובי</b> נותן $-4>-1$ ו<b>אפס</b> נותן $-4=-1$: שתי סתירות. ההפרש תמיד שלילי, ולכן קטן מ־2 בכל התחום.`,
                refs: [],
              },
            ],
            math: [
              r`$$x\ge 4$$`,
              r`$$\sqrt{x-4}-\sqrt{x-1}<2$$`,
              r`$$\sqrt{x-4}<\sqrt{x-1} \;\Rightarrow\; x-4<x-1 \;\Rightarrow\; -4<-1$$`,
              r`$$x\ge 4$$`,
            ],
            addedAfter: 'L2',
          },
        ],
      },
      {
        id: 'E11',
        num: r`5`,
        prob: r`$\sqrt{3x-5}<-1$`,
        sols: [
          {
            id: 'E11.a',
            kind: 'L1',
            label: r`שורש אי־שלילי`,
            graph: {
              x: [0, 5],
              marks: [
                { from: 1.6666666666666667, to: Infinity, label: r`x\ge\tfrac53`, tone: 'a', closed: true },
                { from: -Infinity, to: Infinity, label: r`\sqrt{\ }\ge 0>-1:\ \text{אין פתרון}`, tone: 'out' },
              ],
            },
            answer: r`אין פתרון`,
            steps: [
              {
                t: r`שורש ריבועי הוא תמיד אי־שלילי, ולכן הוא לא יכול להיות קטן מ־$-1$.`,
                refs: ['L1.sqrt'],
                why: r`בלי לחשב כלום: אגף שמאל $\ge 0$, אגף ימין שלילי.`,
              },
            ],
            math: [r`$$\sqrt{3x-5}\ge 0>-1$$`, r`<p class="eq">אין פתרון</p>`],
          },
        ],
      },
      {
        id: 'E14',
        num: r`2`,
        prob: r`$\sqrt{x+1}<\sqrt{3-2x}$`,
        sols: [
          {
            id: 'E14.a',
            kind: 'L2',
            label: r`תחום הגדרה + ריבוע`,
            graph: {
              x: [-2.5, 2.5],
              marks: [
                { from: -1, to: 1.5, label: r`-1\le x\le\tfrac32`, tone: 'a', closed: true },
                { from: -Infinity, to: 0.6666666666666666, label: r`x<\tfrac23`, tone: 'b' },
                { from: -1, to: 0.6666666666666666, label: r`-1\le x<\tfrac23` },
              ],
            },
            answer: r`$-1\le x<\tfrac23$`,
            steps: [
              {
                t: r`<b>שלב א — תחום הגדרה:</b> $x+1\ge 0$ וגם $3-2x\ge 0$, כלומר $x\ge -1$ וגם $x\le\tfrac32$: $-1\le x\le\tfrac32$.`,
                refs: ['L2.domain', 'L1.andor'],
              },
              {
                t: r`<b>שלב ב:</b> שני האגפים שורשים, ולכן אי־שליליים. מעלים בריבוע: $x+1<3-2x \Rightarrow 3x<2 \Rightarrow x<\tfrac23$.`,
                refs: ['L2.square'],
                why: r`ריבוע שומר על הכיוון רק כששני האגפים אי־שליליים, ושורש תמיד כזה.`,
              },
              {
                t: r`<b>שלב ג — חיתוך עם תחום ההגדרה:</b> $-1\le x<\tfrac23$ (הגבול $\tfrac32$ כבר לא משנה).`,
                refs: ['L1.andor'],
              },
            ],
            math: [
              r`$$x+1\ge 0,\quad 3-2x\ge 0 \;\Rightarrow\; -1\le x\le\tfrac32$$`,
              r`$$x+1<3-2x \;\Rightarrow\; 3x<2 \;\Rightarrow\; x<\tfrac23$$`,
              r`$$-1\le x<\tfrac23$$`,
            ],
          },
        ],
      },
      {
        id: 'E15',
        num: r`4`,
        prob: r`$\sqrt{3x-5}>-1$`,
        sols: [
          {
            id: 'E15.a',
            kind: 'L2',
            label: r`תחום הגדרה + שורש אי־שלילי`,
            graph: {
              x: [0, 4],
              marks: [
                { from: 1.6666666666666667, to: Infinity, label: r`x\ge\tfrac53`, tone: 'a', closed: true },
                { from: 1.6666666666666667, to: Infinity, label: r`x\ge\tfrac53`, closed: true },
              ],
            },
            answer: r`$x\ge\tfrac53$`,
            steps: [
              {
                t: r`<b>תחום הגדרה:</b> $3x-5\ge 0 \Rightarrow x\ge\tfrac53$.`,
                refs: ['L2.domain'],
              },
              {
                t: r`השורש תמיד $\ge 0$, ו־$0>-1$. לכן אי־השוויון מתקיים בכל תחום ההגדרה.`,
                refs: ['L1.sqrt'],
                why: r`כאן לא מעלים בריבוע: אגף ימין שלילי, אז הכלל לא חל — וגם אין צורך בו.`,
              },
            ],
            math: [r`$$3x-5\ge 0 \;\Rightarrow\; x\ge\tfrac53$$`, r`$$\sqrt{3x-5}\ge 0>-1$$`, r`$$x\ge\tfrac53$$`],
          },
        ],
      },
      {
        id: 'E16',
        num: r`6`,
        prob: r`$x-5\le\sqrt{x+15}$`,
        sols: [
          {
            id: 'E16.a',
            kind: 'L2',
            label: r`חלוקה למקרים לפי סימן`,
            graph: {
              x: [-18, 14],
              marks: [
                { from: -15, to: Infinity, label: r`x\ge -15`, tone: 'a', closed: true },
                { from: -Infinity, to: 10, label: r`x\le 10`, tone: 'b', closed: true },
                { from: -15, to: 10, label: r`-15\le x\le 10`, closed: true },
              ],
            },
            answer: r`$-15\le x\le 10$`,
            steps: [
              {
                t: r`<b>תחום הגדרה:</b> $x+15\ge 0 \Rightarrow x\ge -15$.`,
                refs: ['L2.domain'],
              },
              {
                t: r`אגף ימין אי־שלילי, אז בודקים את סימן אגף שמאל. <b>מקרה א — $x-5<0$</b>, כלומר $x<5$: אגף שמאל שלילי ואגף ימין $\ge 0$, ולכן אי־השוויון מתקיים תמיד. בחיתוך עם התחום: $-15\le x<5$.`,
                refs: ['L2.cases', 'L1.sqrt', 'L1.andor'],
                why: r`מספר שלילי תמיד קטן ממספר אי־שלילי, בלי שום חישוב.`,
              },
              {
                t: r`<b>מקרה ב — $x-5\ge 0$</b>, כלומר $x\ge 5$: שני האגפים אי־שליליים, מעלים בריבוע: $(x-5)^2\le x+15 \Rightarrow x^2-10x+25\le x+15 \Rightarrow x^2-11x+10\le 0$.`,
                refs: ['L2.square', 'H.sq'],
              },
              {
                t: r`סכום $11$ ומכפלה $10$: השורשים $1$ ו־$10$. הפרבולה פתוחה כלפי מעלה, ולכן אי־חיובית בין השורשים: $1\le x\le 10$. בחיתוך עם $x\ge 5$: $5\le x\le 10$.`,
                refs: ['L1.sumprod', 'L1.quadineq', 'L1.andor'],
              },
              {
                t: r`<b>איחוד שני המקרים:</b> $-15\le x<5$ או $5\le x\le 10$, כלומר $-15\le x\le 10$.`,
                refs: ['L1.andor'],
              },
            ],
            math: [
              r`$$x+15\ge 0 \;\Rightarrow\; x\ge -15$$`,
              r`$$x<5:\quad x-5<0\le\sqrt{x+15} \;\Rightarrow\; -15\le x<5$$`,
              r`$$x\ge 5:\quad (x-5)^2\le x+15 \;\Rightarrow\; x^2-11x+10\le 0$$`,
              r`$$(x-1)(x-10)\le 0 \;\Rightarrow\; 1\le x\le 10 \;\Rightarrow\; 5\le x\le 10$$`,
              r`$$-15\le x\le 10$$`,
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'G5',
    lesson: 'L2',
    homework: 'L2',
    title: r`ערך מוחלט`,
    pdf: EXERCISES_PDF,
    page: 6,
    ex: [
      {
        id: 'E17',
        num: r`1`,
        prob: r`$f(x)=|x|$. רשמו לפי ההגדרה ושרטטו, ופתרו $f(x)<5$ ו־$f(x)>5$.`,
        sols: [
          {
            id: 'E17.a',
            kind: 'L2',
            label: r`הגדרה + בין/מחוץ`,
            graph: {
              x: [-8, 8], y: [-1.5, 8.5],
              curves: [{ f: x => Math.abs(x), label: r`y=|x|`, at: -6.4, side: 'above' }],
              lines: [{ y: 5, label: r`y=5` }],
              points: [{ x: -5, y: 5, label: r`(-5,5)`, side: 'right' }, { x: 5, y: 5, label: r`(5,5)`, side: 'left' }, { x: 0, y: 0 }],
              marks: [
                { from: -5, to: 5, label: r`f(x)<5` },
                { from: -Infinity, to: -5, label: r`f(x)>5`, tone: 'out' },
                { from: 5, to: Infinity, label: r`f(x)>5`, tone: 'out' },
              ],
            },
            answer: r`$f(x)<5$: $-5<x<5$. $f(x)>5$: $x<-5$ או $x>5$`,
            steps: [
              {
                t: r`לפי ההגדרה: $$f(x)=\begin{cases}x & x\ge 0\\ -x & x<0\end{cases}$$ הגרף הוא V עם קודקוד ב־$(0,0)$: הישר $y=x$ מימין והישר $y=-x$ משמאל.`,
                refs: ['L2.absdef'],
              },
              {
                t: r`$f(x)<5$: ערך מוחלט קטן ממספר חיובי, כלומר בין: $-5<x<5$.`,
                refs: ['L2.absless'],
              },
              {
                t: r`$f(x)>5$: ערך מוחלט גדול ממספר חיובי, כלומר מחוץ: $x<-5$ או $x>5$.`,
                refs: ['L2.absmore'],
              },
            ],
            math: [
              r`$$f(x)=\begin{cases}x & x\ge 0\\ -x & x<0\end{cases}$$`,
              r`$$|x|<5 \;\Rightarrow\; -5<x<5$$`,
              r`<p class="eq">$|x|>5 \;\Rightarrow\; x<-5$ או $x>5$</p>`,
            ],
          },
        ],
      },
      {
        id: 'E18',
        num: r`2`,
        prob: r`$f(x)=|8-x|$. רשמו לפי ההגדרה ושרטטו, ופתרו $f(x)<5$ ו־$f(x)>5$.`,
        sols: [
          {
            id: 'E18.a',
            kind: 'L2',
            label: r`הגדרה + בין/מחוץ`,
            graph: {
              x: [-2, 18], y: [-1.5, 8.5],
              curves: [{ f: x => Math.abs(8 - x), label: r`y=|8-x|`, at: 1.5, side: 'above' }],
              lines: [{ y: 5, label: r`y=5` }],
              points: [{ x: 3, y: 5, label: r`(3,5)`, side: 'right' }, { x: 13, y: 5, label: r`(13,5)`, side: 'left' }, { x: 8, y: 0 }],
              marks: [
                { from: 3, to: 13, label: r`f(x)<5` },
                { from: -Infinity, to: 3, label: r`f(x)>5`, tone: 'out' },
                { from: 13, to: Infinity, label: r`f(x)>5`, tone: 'out' },
              ],
            },
            answer: r`$f(x)<5$: $3<x<13$. $f(x)>5$: $x<3$ או $x>13$`,
            steps: [
              {
                t: r`$8-x\ge 0$ כאשר $x\le 8$, ולכן: $$f(x)=\begin{cases}8-x & x\le 8\\ x-8 & x>8\end{cases}$$ הגרף הוא V עם קודקוד ב־$(8,0)$.`,
                refs: ['L2.absdef'],
              },
              {
                t: r`$f(x)<5$: $-5<8-x<5$. מחסירים 8: $-13<-x<-3$, וכופלים ב־$-1$ והופכים כיוון: $3<x<13$.`,
                refs: ['L2.absless', 'L1.neg'],
              },
              {
                t: r`$f(x)>5$: $8-x<-5 \Rightarrow x>13$, או $8-x>5 \Rightarrow x<3$.`,
                refs: ['L2.absmore', 'L1.neg'],
              },
            ],
            math: [
              r`$$f(x)=\begin{cases}8-x & x\le 8\\ x-8 & x>8\end{cases}$$`,
              r`$$-5<8-x<5 \;\Rightarrow\; -13<-x<-3 \;\Rightarrow\; 3<x<13$$`,
              r`<p class="eq">$8-x<-5$ או $8-x>5 \;\Rightarrow\; x<3$ או $x>13$</p>`,
            ],
          },
        ],
      },
      {
        id: 'E19',
        num: r`3`,
        prob: r`$f(x)=|2x+5|$. רשמו לפי ההגדרה ושרטטו, ופתרו $f(x)<5$ ו־$f(x)>5$.`,
        sols: [
          {
            id: 'E19.a',
            kind: 'L2',
            label: r`הגדרה + בין/מחוץ`,
            graph: {
              x: [-8, 4], y: [-1.5, 8.5],
              curves: [{ f: x => Math.abs(2 * x + 5), label: r`y=|2x+5|`, at: 1.2 }],
              lines: [{ y: 5, label: r`y=5` }],
              points: [{ x: -5, y: 5, label: r`(-5,5)`, side: 'right' }, { x: 0, y: 5, label: r`(0,5)`, side: 'left' }, { x: -2.5, y: 0 }],
              marks: [
                { from: -5, to: 0, label: r`f(x)<5` },
                { from: -Infinity, to: -5, label: r`f(x)>5`, tone: 'out' },
                { from: 0, to: Infinity, label: r`f(x)>5`, tone: 'out' },
              ],
            },
            answer: r`$f(x)<5$: $-5<x<0$. $f(x)>5$: $x<-5$ או $x>0$`,
            steps: [
              {
                t: r`$2x+5\ge 0$ כאשר $x\ge -\tfrac52$, ולכן: $$f(x)=\begin{cases}2x+5 & x\ge -\tfrac52\\ -2x-5 & x<-\tfrac52\end{cases}$$ הגרף הוא V עם קודקוד ב־$\left(-\tfrac52,0\right)$.`,
                refs: ['L2.absdef'],
              },
              {
                t: r`$f(x)<5$: $-5<2x+5<5 \Rightarrow -10<2x<0 \Rightarrow -5<x<0$.`,
                refs: ['L2.absless'],
              },
              {
                t: r`$f(x)>5$: $2x+5<-5 \Rightarrow x<-5$, או $2x+5>5 \Rightarrow x>0$.`,
                refs: ['L2.absmore'],
              },
            ],
            math: [
              r`$$f(x)=\begin{cases}2x+5 & x\ge -\tfrac52\\ -2x-5 & x<-\tfrac52\end{cases}$$`,
              r`$$-5<2x+5<5 \;\Rightarrow\; -5<x<0$$`,
              r`<p class="eq">$2x+5<-5$ או $2x+5>5 \;\Rightarrow\; x<-5$ או $x>0$</p>`,
            ],
          },
        ],
      },
      {
        id: 'E12',
        num: r`4`,
        prob: r`$|5x-6|<4$`,
        sols: [
          {
            id: 'E12.g',
            kind: 'generic',
            label: r`פתרון כללי`,
            graph: {
              x: [-1, 3],
              marks: [
                { from: -Infinity, to: 2, label: r`5x-6<4`, tone: 'a' },
                { from: 0.4, to: Infinity, label: r`5x-6>-4`, tone: 'b' },
                { from: 0.4, to: 2, label: r`\tfrac25<x<2` },
              ],
            },
            answer: r`$\tfrac25<x<2$`,
            steps: [
              {
                t: r`ערך מוחלט קטן מ־4 פירושו שהביטוי בין $-4$ ל־$4$: $$-4<5x-6<4$$`,
                refs: [],
                why: r`$|A|<b \iff -b<A<b$ (עבור $b>0$): המרחק של $A$ מאפס קטן מ־$b$.`,
              },
              {
                t: r`מוסיפים 6: $2<5x<10$. מחלקים ב־5 (חיובי, הכיוון נשמר).`,
                refs: ['L1.neg'],
              },
            ],
            math: [r`$$-4<5x-6<4$$`, r`$$2<5x<10$$`, r`$$\tfrac25<x<2$$`],
          },
          {
            id: 'E12.a',
            kind: 'L2',
            label: r`ערך מוחלט קטן — בין`,
            graph: {
              x: [-1, 3],
              marks: [
                { from: -Infinity, to: 2, label: r`5x-6<4`, tone: 'a' },
                { from: 0.4, to: Infinity, label: r`5x-6>-4`, tone: 'b' },
                { from: 0.4, to: 2, label: r`\tfrac25<x<2` },
              ],
            },
            answer: r`$\tfrac25<x<2$`,
            steps: [
              {
                t: r`ערך מוחלט קטן ממספר חיובי: הביטוי נמצא <b>בין</b> $-4$ ל־$4$: $$-4<5x-6<4$$`,
                refs: ['L2.absless'],
              },
              {
                t: r`מוסיפים 6: $2<5x<10$, ומחלקים ב־5 (חיובי, הכיוון נשמר): $\tfrac25<x<2$.`,
                refs: ['L1.neg'],
              },
            ],
            math: [r`$$-4<5x-6<4$$`, r`$$2<5x<10$$`, r`$$\tfrac25<x<2$$`],
            addedAfter: 'L2',
          },
        ],
      },
      {
        id: 'E20',
        num: r`5`,
        prob: r`$|5x-6|\ge 4$`,
        sols: [
          {
            id: 'E20.a',
            kind: 'L2',
            label: r`ערך מוחלט גדול — מחוץ`,
            graph: {
              x: [-1, 3],
              marks: [
                { from: -Infinity, to: 0.4, label: r`x\le\tfrac25`, closed: true },
                { from: 2, to: Infinity, label: r`x\ge 2`, closed: true },
                { from: 0.4, to: 2, tone: 'out' },
              ],
            },
            answer: r`$x\le\tfrac25$ או $x\ge 2$`,
            steps: [
              {
                t: r`גדול או שווה: הביטוי <b>מחוץ</b> לקטע, כולל הקצוות: $5x-6\le -4$ או $5x-6\ge 4$.`,
                refs: ['L2.absmore'],
                why: r`זה בדיוק המשלים של תרגיל 4, שבו $|5x-6|<4$ נתן את הקטע שבין.`,
              },
              {
                t: r`המקרה הראשון: $5x\le 2 \Rightarrow x\le\tfrac25$. המקרה השני: $5x\ge 10 \Rightarrow x\ge 2$. "או": מאחדים.`,
                refs: ['L1.andor'],
              },
            ],
            math: [
              r`<p class="eq">$5x-6\le -4$ או $5x-6\ge 4$</p>`,
              r`<p class="eq">$x\le\tfrac25$ או $x\ge 2$</p>`,
            ],
          },
        ],
      },
      {
        id: 'E21',
        num: r`6`,
        prob: r`$6<|3x-6|<18$`,
        sols: [
          {
            id: 'E21.a',
            kind: 'L2',
            label: r`שני תנאים ב"וגם"`,
            graph: {
              x: [-6, 10],
              marks: [
                { from: -Infinity, to: 0, label: r`x<0`, tone: 'a' },
                { from: 4, to: Infinity, label: r`x>4`, tone: 'a' },
                { from: -4, to: 8, label: r`-4<x<8`, tone: 'b' },
                { from: -4, to: 0, label: r`-4<x<0` },
                { from: 4, to: 8, label: r`4<x<8` },
              ],
            },
            answer: r`$-4<x<0$ או $4<x<8$`,
            steps: [
              {
                t: r`אי־שוויון כפול הוא שני תנאים ב"וגם": $|3x-6|>6$ וגם $|3x-6|<18$.`,
                refs: ['L1.andor'],
              },
              {
                t: r`$|3x-6|<18$ (בין): $-18<3x-6<18 \Rightarrow -12<3x<24 \Rightarrow -4<x<8$.`,
                refs: ['L2.absless'],
              },
              {
                t: r`$|3x-6|>6$ (מחוץ): $3x-6<-6 \Rightarrow x<0$, או $3x-6>6 \Rightarrow x>4$.`,
                refs: ['L2.absmore'],
              },
              {
                t: r`חיתוך: מתוך $-4<x<8$ לוקחים רק את $x<0$ או $x>4$: $-4<x<0$ או $4<x<8$.`,
                refs: ['L1.andor'],
              },
            ],
            math: [
              r`$$-18<3x-6<18 \;\Rightarrow\; -4<x<8$$`,
              r`<p class="eq">$|3x-6|>6 \;\Rightarrow\; x<0$ או $x>4$</p>`,
              r`<p class="eq">$-4<x<0$ או $4<x<8$</p>`,
            ],
          },
        ],
      },
      {
        id: 'E22',
        num: r`7`,
        prob: r`$|x|<2x+3$`,
        sols: [
          {
            id: 'E22.a',
            kind: 'L2',
            label: r`פתיחה לפי ההגדרה`,
            graph: {
              x: [-3, 3],
              marks: [
                { from: 0, to: Infinity, label: r`x\ge 0:\ x>-3`, tone: 'a', closed: true },
                { from: -1, to: 0, label: r`x<0:\ x>-1`, tone: 'b' },
                { from: -1, to: Infinity, label: r`x>-1` },
              ],
            },
            answer: r`$x>-1$`,
            steps: [
              {
                t: r`אגף ימין אינו מספר קבוע, ולכן פותחים את הערך המוחלט לפי ההגדרה בשני תחומים: $x\ge 0$ ו־$x<0$.`,
                refs: ['L2.absdef', 'L2.absregions'],
                why: r`הכלל "$|x|<a$ אז $-a<x<a$" נוח מול מספר. כאן $a$ תלוי ב־$x$, אז בטוח יותר לעבוד לפי ההגדרה.`,
              },
              {
                t: r`<b>תחום I — $x\ge 0$:</b> $|x|=x$, ולכן $x<2x+3 \Rightarrow x>-3$. בחיתוך עם התחום: $x\ge 0$.`,
                refs: ['L1.andor'],
              },
              {
                t: r`<b>תחום II — $x<0$:</b> $|x|=-x$, ולכן $-x<2x+3 \Rightarrow -3x<3 \Rightarrow x>-1$ (חילוק בשלילי הופך כיוון). בחיתוך עם התחום: $-1<x<0$.`,
                refs: ['L1.neg', 'L1.andor'],
              },
              {
                t: r`איחוד: $-1<x<0$ או $x\ge 0$, כלומר $x>-1$.`,
                refs: ['L1.andor'],
              },
            ],
            math: [
              r`$$x\ge 0:\quad x<2x+3 \;\Rightarrow\; x>-3 \;\Rightarrow\; x\ge 0$$`,
              r`$$x<0:\quad -x<2x+3 \;\Rightarrow\; -3x<3 \;\Rightarrow\; x>-1 \;\Rightarrow\; -1<x<0$$`,
              r`$$x>-1$$`,
            ],
          },
        ],
      },
      {
        id: 'E23',
        num: r`8`,
        prob: r`$0<|6x-3|$`,
        sols: [
          {
            id: 'E23.a',
            kind: 'L2',
            label: r`ערך מוחלט אי־שלילי`,
            graph: {
              x: [-2, 3],
              marks: [
                { from: -Infinity, to: 0.5, label: r`x\ne\tfrac12` },
                { from: 0.5, to: Infinity },
              ],
            },
            answer: r`$x\ne\tfrac12$`,
            steps: [
              {
                t: r`ערך מוחלט הוא תמיד $\ge 0$, והוא שווה לאפס רק כשהביטוי שבפנים מתאפס: $6x-3=0 \Rightarrow x=\tfrac12$.`,
                refs: ['L2.absdef', 'L2.abseq'],
              },
              {
                t: r`לכן $|6x-3|>0$ לכל $x$ פרט ל־$\tfrac12$.`,
                refs: [],
              },
            ],
            math: [r`$$|6x-3|=0 \iff 6x-3=0 \iff x=\tfrac12$$`, r`$$x\ne\tfrac12$$`],
          },
        ],
      },
      {
        id: 'E24',
        num: r`9`,
        prob: r`$\left\lvert\dfrac{2x+6}{x-5}\right\rvert\le 3$`,
        sols: [
          {
            id: 'E24.a',
            kind: 'L2',
            label: r`מנה בתוך ערך מוחלט`,
            graph: {
              x: [-5, 25],
              marks: [
                { from: -Infinity, to: 1.8, label: r`x\le\tfrac95`, closed: true },
                { from: 21, to: Infinity, label: r`x\ge 21`, closed: true },
                { from: 1.8, to: 5, tone: 'out' },
                { from: 5, to: 21, tone: 'out' },
              ],
            },
            answer: r`$x\le\tfrac95$ או $x\ge 21$`,
            steps: [
              {
                t: r`<b>תחום הגדרה:</b> $x-5\ne 0 \Rightarrow x\ne 5$.`,
                refs: ['L2.absquot'],
              },
              {
                t: r`קטן או שווה: <b>בין</b>. $-3\le\dfrac{2x+6}{x-5}\le 3$, כלומר שני אי־שוויונים רציונליים ב"וגם".`,
                refs: ['L2.absless', 'L2.absquot'],
                why: r`לא כופלים במכנה: הסימן שלו תלוי ב־$x$. מעבירים לאגף אחד ובודקים סימנים.`,
              },
              {
                t: r`<b>הימני:</b> $\dfrac{2x+6}{x-5}-3\le 0 \Rightarrow \dfrac{2x+6-3(x-5)}{x-5}\le 0 \Rightarrow \dfrac{21-x}{x-5}\le 0$. נקודות: $5$ (אסורה) ו־$21$ (מותרת). בדיקת סימנים: $x<5$ או $x\ge 21$.`,
                refs: ['L1.rational', 'L1.signs'],
              },
              {
                t: r`<b>השמאלי:</b> $\dfrac{2x+6}{x-5}+3\ge 0 \Rightarrow \dfrac{2x+6+3(x-5)}{x-5}\ge 0 \Rightarrow \dfrac{5x-9}{x-5}\ge 0$. נקודות: $\tfrac95$ (מותרת) ו־$5$ (אסורה): $x\le\tfrac95$ או $x>5$.`,
                refs: ['L1.rational', 'L1.signs'],
              },
              {
                t: r`חיתוך שני התנאים: $x\le\tfrac95$ או $x\ge 21$.`,
                refs: ['L1.andor'],
              },
            ],
            math: [
              r`$$x\ne 5$$`,
              r`$$-3\le\frac{2x+6}{x-5}\le 3$$`,
              r`<p class="eq">$\dfrac{2x+6}{x-5}-3\le 0 \;\Rightarrow\; \dfrac{21-x}{x-5}\le 0 \;\Rightarrow\; x<5$ או $x\ge 21$</p>`,
              r`<p class="eq">$\dfrac{2x+6}{x-5}+3\ge 0 \;\Rightarrow\; \dfrac{5x-9}{x-5}\ge 0 \;\Rightarrow\; x\le\tfrac95$ או $x>5$</p>`,
              r`<p class="eq">$x\le\tfrac95$ או $x\ge 21$</p>`,
            ],
          },
        ],
      },
      {
        id: 'E25',
        num: r`10`,
        prob: r`$|x+6|-|2x-5|>6$`,
        sols: [
          {
            id: 'E25.a',
            kind: 'L2',
            label: r`חלוקה לתחומים`,
            graph: {
              x: [-8, 8],
              marks: [
                { from: -Infinity, to: -6, label: r`x<-6`, tone: 'a' },
                { from: -6, to: 2.5, label: r`-6\le x<\tfrac52`, tone: 'a' },
                { from: 2.5, to: Infinity, label: r`x\ge\tfrac52`, tone: 'a' },
                { from: 1.6666666666666667, to: 5, label: r`\tfrac53<x<5` },
                { from: -Infinity, to: 1.6666666666666667, tone: 'out' },
                { from: 5, to: Infinity, tone: 'out' },
              ],
            },
            answer: r`$\tfrac53<x<5$`,
            steps: [
              {
                t: r`נקודות האפס: $x+6=0 \Rightarrow x=-6$, $2x-5=0 \Rightarrow x=\tfrac52$. הן מחלקות את הציר לשלושה תחומים.`,
                refs: ['L2.absregions'],
              },
              {
                t: r`<b>תחום I — $x<-6$:</b> שני הביטויים שליליים: $|x+6|=-x-6$, $|2x-5|=-2x+5$. $-x-6-(-2x+5)>6 \Rightarrow x-11>6 \Rightarrow x>17$. בחיתוך עם $x<-6$: אין פתרון.`,
                refs: ['L2.absdef', 'L1.andor'],
              },
              {
                t: r`<b>תחום II — $-6\le x<\tfrac52$:</b> $|x+6|=x+6$, $|2x-5|=-2x+5$. $x+6-(-2x+5)>6 \Rightarrow 3x+1>6 \Rightarrow x>\tfrac53$. בחיתוך: $\tfrac53<x<\tfrac52$.`,
                refs: ['L2.absdef', 'L1.andor'],
              },
              {
                t: r`<b>תחום III — $x\ge\tfrac52$:</b> שניהם אי־שליליים: $x+6-(2x-5)>6 \Rightarrow -x+11>6 \Rightarrow x<5$. בחיתוך: $\tfrac52\le x<5$.`,
                refs: ['L2.absdef', 'L1.andor'],
              },
              {
                t: r`איחוד: $\tfrac53<x<\tfrac52$ או $\tfrac52\le x<5$, כלומר $\tfrac53<x<5$.`,
                refs: ['L1.andor'],
              },
            ],
            math: [
              r`$$x<-6:\quad (-x-6)-(-2x+5)>6 \;\Rightarrow\; x>17 \;\Rightarrow\; \varnothing$$`,
              r`$$-6\le x<\tfrac52:\quad (x+6)-(-2x+5)>6 \;\Rightarrow\; x>\tfrac53 \;\Rightarrow\; \tfrac53<x<\tfrac52$$`,
              r`$$x\ge\tfrac52:\quad (x+6)-(2x-5)>6 \;\Rightarrow\; x<5 \;\Rightarrow\; \tfrac52\le x<5$$`,
              r`$$\tfrac53<x<5$$`,
            ],
          },
        ],
      },
      {
        id: 'E26',
        num: r`11`,
        prob: r`$|x|+|x-1|+|x+1|<9$`,
        sols: [
          {
            id: 'E26.a',
            kind: 'L2',
            label: r`חלוקה לתחומים`,
            graph: {
              x: [-5, 5],
              marks: [
                { from: -Infinity, to: -1, label: r`x<-1`, tone: 'a' },
                { from: -1, to: 0, label: r`-1\le x<0`, tone: 'a' },
                { from: 0, to: 1, label: r`0\le x<1`, tone: 'a' },
                { from: 1, to: Infinity, label: r`x\ge 1`, tone: 'a' },
                { from: -3, to: 3, label: r`-3<x<3` },
                { from: -Infinity, to: -3, tone: 'out' },
                { from: 3, to: Infinity, tone: 'out' },
              ],
            },
            answer: r`$-3<x<3$`,
            steps: [
              {
                t: r`נקודות האפס: $-1$, $0$, $1$. ארבעה תחומים.`,
                refs: ['L2.absregions'],
              },
              {
                t: r`<b>$x<-1$:</b> שלושתם שליליים: $-x-(x-1)-(x+1)=-3x<9 \Rightarrow x>-3$. בחיתוך: $-3<x<-1$.`,
                refs: ['L2.absdef', 'L1.neg', 'L1.andor'],
              },
              {
                t: r`<b>$-1\le x<0$:</b> $-x-(x-1)+(x+1)=-x+2<9 \Rightarrow x>-7$: כל התחום, $-1\le x<0$.`,
                refs: ['L2.absdef', 'L1.andor'],
              },
              {
                t: r`<b>$0\le x<1$:</b> $x-(x-1)+(x+1)=x+2<9 \Rightarrow x<7$: כל התחום, $0\le x<1$.`,
                refs: ['L2.absdef', 'L1.andor'],
              },
              {
                t: r`<b>$x\ge 1$:</b> שלושתם אי־שליליים: $x+(x-1)+(x+1)=3x<9 \Rightarrow x<3$. בחיתוך: $1\le x<3$.`,
                refs: ['L2.absdef', 'L1.andor'],
              },
              {
                t: r`איחוד ארבעת התחומים: $-3<x<3$.`,
                refs: ['L1.andor'],
              },
            ],
            math: [
              r`$$x<-1:\quad -3x<9 \;\Rightarrow\; -3<x<-1$$`,
              r`$$-1\le x<0:\quad -x+2<9 \;\Rightarrow\; -1\le x<0$$`,
              r`$$0\le x<1:\quad x+2<9 \;\Rightarrow\; 0\le x<1$$`,
              r`$$x\ge 1:\quad 3x<9 \;\Rightarrow\; 1\le x<3$$`,
              r`$$-3<x<3$$`,
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'G7',
    lesson: 'L2',
    homework: 'L2',
    title: r`מציאת תחום ההגדרה של פונקציות`,
    pdf: EXERCISES_PDF,
    page: 6,
    ex: [
      {
        id: 'E27',
        num: r`1`,
        prob: r`$f(x)=\sqrt{3x+12}+\dfrac{1}{\sqrt[3]{4x-2}}$`,
        sols: [
          {
            id: 'E27.a',
            kind: 'L2',
            label: r`תנאי לכל שורש ולכל מכנה`,
            graph: {
              x: [-6, 4],
              marks: [
                { from: -4, to: Infinity, label: r`3x+12\ge 0`, tone: 'a', closed: true },
                { from: -Infinity, to: 0.5, label: r`4x-2\ne 0`, tone: 'b' },
                { from: 0.5, to: Infinity, tone: 'b' },
                { from: -4, to: 0.5, label: r`x\ge -4`, closed: true },
                { from: 0.5, to: Infinity, label: r`x\ne\tfrac12` },
              ],
            },
            answer: r`$x\ge -4$ וגם $x\ne\tfrac12$`,
            steps: [
              {
                t: r`שורש ריבועי: $3x+12\ge 0 \Rightarrow x\ge -4$.`,
                refs: ['L2.domain'],
              },
              {
                t: r`שורש שלישי מוגדר לכל מספר, אבל הוא במכנה ולכן אסור שיתאפס: $4x-2\ne 0 \Rightarrow x\ne\tfrac12$.`,
                refs: [],
                why: r`שורש אי־זוגי מוגדר גם לשליליים, אז התנאי היחיד מגיע מהמכנה.`,
              },
              {
                t: r`שני התנאים ב"וגם": $x\ge -4$ וגם $x\ne\tfrac12$.`,
                refs: ['L1.andor'],
              },
            ],
            math: [
              r`$$3x+12\ge 0 \;\Rightarrow\; x\ge -4$$`,
              r`$$4x-2\ne 0 \;\Rightarrow\; x\ne\tfrac12$$`,
              r`<p class="eq">$x\ge -4$ וגם $x\ne\tfrac12$</p>`,
            ],
          },
        ],
      },
      {
        id: 'E28',
        num: r`2`,
        prob: r`$f(x)=\sqrt{|x-2|-5}$`,
        sols: [
          {
            id: 'E28.a',
            kind: 'L2',
            label: r`תחום הגדרה + ערך מוחלט גדול`,
            graph: {
              x: [-6, 10],
              marks: [
                { from: -Infinity, to: -3, label: r`x\le -3`, closed: true },
                { from: 7, to: Infinity, label: r`x\ge 7`, closed: true },
                { from: -3, to: 7, tone: 'out' },
              ],
            },
            answer: r`$x\le -3$ או $x\ge 7$`,
            steps: [
              {
                t: r`הביטוי בתוך השורש חייב להיות $\ge 0$: $|x-2|-5\ge 0 \Rightarrow |x-2|\ge 5$.`,
                refs: ['L2.domain'],
              },
              {
                t: r`גדול או שווה: מחוץ, כולל הקצוות. $x-2\le -5 \Rightarrow x\le -3$, או $x-2\ge 5 \Rightarrow x\ge 7$.`,
                refs: ['L2.absmore'],
              },
            ],
            math: [
              r`$$|x-2|-5\ge 0 \;\Rightarrow\; |x-2|\ge 5$$`,
              r`<p class="eq">$x-2\le -5$ או $x-2\ge 5$</p>`,
              r`<p class="eq">$x\le -3$ או $x\ge 7$</p>`,
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'G8',
    lesson: 'L2',
    homework: 'L2',
    title: r`הפונקציה המעריכית וחוקי חזקות`,
    pdf: EXERCISES_PDF,
    page: 7,
    ex: [
      {
        id: 'E29',
        num: r`א, ב`,
        prob: r`שרטטו את גרף הפונקציה: א. $y=2^x$ ב. $y=0.5^x$`,
        sols: [
          {
            id: 'E29.a',
            kind: 'L2',
            label: r`תכונות הפונקציה המעריכית`,
            graph: {
              x: [-3.5, 3.5], y: [-1, 5],
              curves: [
                { f: x => 2 ** x, label: r`y=2^x`, at: 2.25, tone: 'a' },
                { f: x => 0.5 ** x, label: r`y=0.5^x`, at: -2.25, side: 'above', tone: 'b' },
              ],
              points: [
                { x: 0, y: 1, label: r`(0,1)`, side: 'below' },
                { x: 1, y: 2, label: r`(1,2)`, side: 'right', tone: 'a' }, { x: 2, y: 4, tone: 'a' }, { x: -1, y: 0.5, tone: 'a' },
                { x: -1, y: 2, label: r`(-1,2)`, side: 'left', tone: 'b' }, { x: -2, y: 4, tone: 'b' }, { x: 1, y: 0.5, tone: 'b' },
              ],
            },
            answer: r`שני הגרפים חיוביים תמיד ועוברים ב־$(0,1)$; $y=2^x$ עולה, $y=0.5^x$ יורדת ומהווה תמונת ראי שלו ביחס לציר $y$`,
            steps: [
              {
                t: r`<b>א.</b> $y=2^x$: הבסיס גדול מ־1, ולכן הפונקציה עולה. נקודות לשרטוט: $\left(-1,\tfrac12\right)$, $(0,1)$, $(1,2)$, $(2,4)$. משמאל הגרף מתקרב לציר $x$ ואינו נוגע בו.`,
                refs: ['L2.exppos'],
              },
              {
                t: r`<b>ב.</b> $y=0.5^x=\left(\tfrac12\right)^x=2^{-x}$: הבסיס בין 0 ל־1, ולכן הפונקציה יורדת. נקודות: $(-2,4)$, $(-1,2)$, $(0,1)$, $\left(1,\tfrac12\right)$. זו תמונת ראי של הגרף הראשון ביחס לציר $y$.`,
                refs: ['L2.exppos', 'L2.powmeaning'],
                why: r`$2^{-x}$ מקבל ב־$x$ את מה ש־$2^x$ מקבל ב־$-x$, ולכן הגרפים סימטריים.`,
              },
            ],
            math: [
              r`$$y=2^x:\quad \left(-1,\tfrac12\right),\ (0,1),\ (1,2),\ (2,4)$$`,
              r`$$y=0.5^x=2^{-x}:\quad (-2,4),\ (-1,2),\ (0,1),\ \left(1,\tfrac12\right)$$`,
              r`$$a^x>0$$`,
            ],
          },
        ],
      },
      {
        id: 'E30',
        num: r`1`,
        prob: r`$25^{-7}\cdot 125^{5}$`,
        sols: [
          {
            id: 'E30.a',
            kind: 'L2',
            label: r`אותו בסיס`,
            answer: r`$5$`,
            steps: [
              {
                t: r`כותבים הכול כחזקות של 5: $25=5^2$, $125=5^3$. לפי חזקה של חזקה: $(5^2)^{-7}\cdot(5^3)^5=5^{-14}\cdot 5^{15}$.`,
                refs: ['L2.matchbase', 'L2.powrules'],
              },
              {
                t: r`כפל חזקות באותו בסיס: $5^{-14+15}=5^1=5$.`,
                refs: ['L2.powrules'],
              },
            ],
            math: [r`$$25^{-7}\cdot 125^{5}=(5^2)^{-7}\cdot(5^3)^{5}=5^{-14}\cdot 5^{15}$$`, r`$$=5^{1}=5$$`],
          },
        ],
      },
      {
        id: 'E31',
        num: r`2`,
        prob: r`$2^{-1}:2^{-4}$`,
        sols: [
          {
            id: 'E31.a',
            kind: 'L2',
            label: r`חילוק חזקות`,
            answer: r`$8$`,
            steps: [
              {
                t: r`חילוק חזקות באותו בסיס: מחסירים מעריכים. $2^{-1-(-4)}=2^{3}=8$.`,
                refs: ['L2.powrules'],
                why: r`זהירות בסימן: $-1-(-4)=-1+4=3$.`,
              },
            ],
            math: [r`$$2^{-1}:2^{-4}=2^{-1-(-4)}=2^{3}=8$$`],
          },
        ],
      },
      {
        id: 'E32',
        num: r`3`,
        prob: r`$\dfrac{3^{-5}\cdot 9^{2}}{27^{-1}\cdot 3}$`,
        sols: [
          {
            id: 'E32.a',
            kind: 'L2',
            label: r`אותו בסיס`,
            answer: r`$3$`,
            steps: [
              {
                t: r`כותבים הכול כחזקות של 3: $9^2=(3^2)^2=3^4$, $27^{-1}=(3^3)^{-1}=3^{-3}$.`,
                refs: ['L2.matchbase', 'L2.powrules'],
              },
              {
                t: r`מונה: $3^{-5}\cdot 3^{4}=3^{-1}$. מכנה: $3^{-3}\cdot 3^{1}=3^{-2}$. מנה: $3^{-1-(-2)}=3^{1}=3$.`,
                refs: ['L2.powrules'],
              },
            ],
            math: [
              r`$$\frac{3^{-5}\cdot 3^{4}}{3^{-3}\cdot 3^{1}}=\frac{3^{-1}}{3^{-2}}$$`,
              r`$$=3^{-1-(-2)}=3^{1}=3$$`,
            ],
          },
        ],
      },
      {
        id: 'E33',
        num: r`4`,
        prob: r`$3^{\frac23}\cdot 9^{\frac23}$`,
        sols: [
          {
            id: 'E33.a',
            kind: 'L2',
            label: r`אותו בסיס`,
            answer: r`$9$`,
            steps: [
              {
                t: r`$9^{2/3}=(3^2)^{2/3}=3^{4/3}$, ולכן $3^{2/3}\cdot 3^{4/3}=3^{2/3+4/3}=3^{2}=9$.`,
                refs: ['L2.matchbase', 'L2.powrules'],
                why: r`דרך שנייה: אותו מעריך, אז $(3\cdot 9)^{2/3}=27^{2/3}=\left(\sqrt[3]{27}\right)^2=3^2=9$.`,
              },
            ],
            math: [r`$$3^{2/3}\cdot(3^2)^{2/3}=3^{2/3}\cdot 3^{4/3}=3^{2}=9$$`],
          },
        ],
      },
      {
        id: 'E34',
        num: r`5`,
        prob: r`$5^{\frac43}\cdot\sqrt[3]{25}$`,
        sols: [
          {
            id: 'E34.a',
            kind: 'L2',
            label: r`שורש כחזקה`,
            answer: r`$25$`,
            steps: [
              {
                t: r`שורש שלישי הוא חזקה $\tfrac13$: $\sqrt[3]{25}=25^{1/3}=(5^2)^{1/3}=5^{2/3}$.`,
                refs: ['L2.powmeaning', 'H.root'],
              },
              {
                t: r`$5^{4/3}\cdot 5^{2/3}=5^{4/3+2/3}=5^{2}=25$.`,
                refs: ['L2.powrules'],
              },
            ],
            math: [r`$$\sqrt[3]{25}=(5^2)^{1/3}=5^{2/3}$$`, r`$$5^{4/3}\cdot 5^{2/3}=5^{2}=25$$`],
          },
        ],
      },
    ],
  },
  {
    id: 'G9',
    lesson: 'L2',
    homework: 'L2',
    title: r`המשוואה המעריכית`,
    pdf: EXERCISES_PDF,
    page: 8,
    ex: [
      {
        id: 'E35',
        num: r`1`,
        prob: r`$5^x=125$`,
        sols: [
          {
            id: 'E35.a',
            kind: 'L2',
            label: r`התאמת בסיסים`,
            answer: r`$x=3$`,
            steps: [
              {
                t: r`$125=5^3$, ולכן $5^x=5^3$. אותו בסיס (חיובי ושונה מ־1): משווים מעריכים, $x=3$.`,
                refs: ['L2.matchbase', 'L2.samebase'],
              },
            ],
            math: [r`$$5^x=5^3$$`, r`$$x=3$$`],
          },
        ],
      },
      {
        id: 'E36',
        num: r`2`,
        prob: r`$\left(\tfrac18\right)^{\frac x3-2}=4^{4x-\frac32}$`,
        sols: [
          {
            id: 'E36.a',
            kind: 'L2',
            label: r`התאמת בסיסים`,
            answer: r`$x=1$`,
            steps: [
              {
                t: r`כותבים את שני הבסיסים כחזקות של 2: $\tfrac18=2^{-3}$, $4=2^2$.`,
                refs: ['L2.matchbase', 'L2.powmeaning'],
              },
              {
                t: r`חזקה של חזקה: אגף שמאל $2^{-3\left(\frac x3-2\right)}=2^{-x+6}$, אגף ימין $2^{2\left(4x-\frac32\right)}=2^{8x-3}$.`,
                refs: ['L2.powrules'],
              },
              {
                t: r`משווים מעריכים: $-x+6=8x-3 \Rightarrow 9=9x \Rightarrow x=1$.`,
                refs: ['L2.samebase'],
              },
            ],
            math: [
              r`$$(2^{-3})^{\frac x3-2}=(2^2)^{4x-\frac32}$$`,
              r`$$2^{-x+6}=2^{8x-3}$$`,
              r`$$-x+6=8x-3 \;\Rightarrow\; x=1$$`,
            ],
          },
        ],
      },
      {
        id: 'E37',
        num: r`3`,
        prob: r`$2^{3-5x}=0.5^{2x-1}$`,
        sols: [
          {
            id: 'E37.a',
            kind: 'L2',
            label: r`התאמת בסיסים`,
            answer: r`$x=\tfrac23$`,
            steps: [
              {
                t: r`$0.5=\tfrac12=2^{-1}$, ולכן אגף ימין: $(2^{-1})^{2x-1}=2^{-(2x-1)}=2^{1-2x}$.`,
                refs: ['L2.matchbase', 'L2.powrules'],
              },
              {
                t: r`משווים מעריכים: $3-5x=1-2x \Rightarrow 2=3x \Rightarrow x=\tfrac23$.`,
                refs: ['L2.samebase'],
              },
            ],
            math: [r`$$2^{3-5x}=2^{1-2x}$$`, r`$$3-5x=1-2x \;\Rightarrow\; x=\tfrac23$$`],
          },
        ],
      },
      {
        id: 'E38',
        num: r`4`,
        prob: r`$9^{x^2}=\left(\tfrac13\right)^{6-7x}$`,
        sols: [
          {
            id: 'E38.a',
            kind: 'L2',
            label: r`התאמת בסיסים + משוואה ריבועית`,
            answer: r`$x=\tfrac32$ או $x=2$`,
            steps: [
              {
                t: r`בסיס 3: $9^{x^2}=3^{2x^2}$, $\left(\tfrac13\right)^{6-7x}=3^{-(6-7x)}=3^{7x-6}$.`,
                refs: ['L2.matchbase', 'L2.powrules'],
              },
              {
                t: r`משווים מעריכים: $2x^2=7x-6 \Rightarrow 2x^2-7x+6=0$.`,
                refs: ['L2.samebase'],
              },
              {
                t: r`נוסחת השורשים: $x_{1,2}=\dfrac{7\pm\sqrt{49-48}}{4}=\dfrac{7\pm 1}{4}$, כלומר $x=2$ או $x=\tfrac32$.`,
                refs: ['H.quad'],
              },
            ],
            math: [
              r`$$3^{2x^2}=3^{7x-6}$$`,
              r`$$2x^2-7x+6=0$$`,
              r`$$x_{1,2}=\frac{7\pm\sqrt{49-48}}{4}=\frac{7\pm1}{4}$$`,
              r`<p class="eq">$x=\tfrac32$ או $x=2$</p>`,
            ],
          },
        ],
      },
      {
        id: 'E39',
        num: r`5`,
        prob: r`$96\cdot 8^x=256\cdot 3^x$`,
        sols: [
          {
            id: 'E39.a',
            kind: 'L2',
            label: r`בסיסים שונים — מחלקים ומאחדים`,
            answer: r`$x=1$`,
            steps: [
              {
                t: r`מחלקים ב־$3^x$ (חיובי) וב־$96$: $\dfrac{8^x}{3^x}=\dfrac{256}{96}=\dfrac83$.`,
                refs: ['L2.joinbases', 'L2.exppos'],
                why: r`$256$ ו־$96$ מתחלקים ב־$32$: $\tfrac{256}{96}=\tfrac{8}{3}$.`,
              },
              {
                t: r`אותו מעריך: $\left(\tfrac83\right)^x=\left(\tfrac83\right)^1$, ולכן $x=1$.`,
                refs: ['L2.joinbases', 'L2.samebase'],
              },
            ],
            math: [r`$$\frac{8^x}{3^x}=\frac{256}{96}=\frac83$$`, r`$$\left(\tfrac83\right)^x=\left(\tfrac83\right)^1$$`, r`$$x=1$$`],
          },
        ],
      },
      {
        id: 'E40',
        num: r`6`,
        prob: r`$3\cdot 2^x+4\cdot 2^x=224$`,
        sols: [
          {
            id: 'E40.a',
            kind: 'L2',
            label: r`כינוס איברים`,
            answer: r`$x=5$`,
            steps: [
              {
                t: r`$2^x$ הוא איבר משותף: $7\cdot 2^x=224 \Rightarrow 2^x=32$.`,
                refs: [],
              },
              {
                t: r`$32=2^5$, ולכן $x=5$.`,
                refs: ['L2.matchbase', 'L2.samebase'],
              },
            ],
            math: [r`$$7\cdot 2^x=224 \;\Rightarrow\; 2^x=32=2^5$$`, r`$$x=5$$`],
          },
        ],
      },
      {
        id: 'E41',
        num: r`7`,
        prob: r`$9^x+9^{x+1}=270$`,
        sols: [
          {
            id: 'E41.a',
            kind: 'L2',
            label: r`פירוק החזקה וכינוס`,
            answer: r`$x=\tfrac32$`,
            steps: [
              {
                t: r`$9^{x+1}=9^x\cdot 9$, ולכן $9^x+9\cdot 9^x=10\cdot 9^x=270 \Rightarrow 9^x=27$.`,
                refs: ['L2.powrules'],
              },
              {
                t: r`בסיס 3: $3^{2x}=3^3 \Rightarrow 2x=3 \Rightarrow x=\tfrac32$.`,
                refs: ['L2.matchbase', 'L2.samebase'],
              },
            ],
            math: [r`$$9^x(1+9)=270 \;\Rightarrow\; 9^x=27$$`, r`$$3^{2x}=3^3 \;\Rightarrow\; x=\tfrac32$$`],
          },
        ],
      },
      {
        id: 'E42',
        num: r`8`,
        prob: r`$5\cdot 9^x-9^{x+\frac12}=6$`,
        sols: [
          {
            id: 'E42.a',
            kind: 'L2',
            label: r`פירוק החזקה וכינוס`,
            answer: r`$x=\tfrac12$`,
            steps: [
              {
                t: r`$9^{x+\frac12}=9^x\cdot 9^{\frac12}=3\cdot 9^x$, ולכן $5\cdot 9^x-3\cdot 9^x=2\cdot 9^x=6 \Rightarrow 9^x=3$.`,
                refs: ['L2.powrules', 'L2.powmeaning'],
              },
              {
                t: r`$3^{2x}=3^1 \Rightarrow x=\tfrac12$.`,
                refs: ['L2.matchbase', 'L2.samebase'],
              },
            ],
            math: [r`$$9^x(5-3)=6 \;\Rightarrow\; 9^x=3$$`, r`$$3^{2x}=3^1 \;\Rightarrow\; x=\tfrac12$$`],
          },
        ],
      },
      {
        id: 'E43',
        num: r`9`,
        prob: r`$10^x+2^{x+1}\cdot 5^x=300$`,
        sols: [
          {
            id: 'E43.a',
            kind: 'L2',
            label: r`איחוד בסיסים וכינוס`,
            answer: r`$x=2$`,
            steps: [
              {
                t: r`$2^{x+1}\cdot 5^x=2\cdot 2^x\cdot 5^x=2\cdot(2\cdot5)^x=2\cdot 10^x$.`,
                refs: ['L2.powrules', 'L2.joinbases'],
              },
              {
                t: r`$10^x+2\cdot 10^x=3\cdot 10^x=300 \Rightarrow 10^x=100=10^2 \Rightarrow x=2$.`,
                refs: ['L2.matchbase', 'L2.samebase'],
              },
            ],
            math: [r`$$10^x+2\cdot 10^x=300 \;\Rightarrow\; 10^x=100$$`, r`$$x=2$$`],
          },
        ],
      },
      {
        id: 'E44',
        num: r`10`,
        prob: r`$9^{x+1}-3^{2x-1}=78$`,
        sols: [
          {
            id: 'E44.a',
            kind: 'L2',
            label: r`בסיס 3 וכינוס`,
            answer: r`$x=1$`,
            steps: [
              {
                t: r`בסיס 3: $9^{x+1}=3^{2x+2}=9\cdot 3^{2x}$, ו־$3^{2x-1}=\dfrac{3^{2x}}{3}$.`,
                refs: ['L2.matchbase', 'L2.powrules'],
              },
              {
                t: r`$3^{2x}\left(9-\tfrac13\right)=\tfrac{26}{3}\cdot 3^{2x}=78 \Rightarrow 3^{2x}=9=3^2 \Rightarrow 2x=2 \Rightarrow x=1$.`,
                refs: ['L2.samebase'],
              },
            ],
            math: [
              r`$$9\cdot 3^{2x}-\tfrac13\cdot 3^{2x}=78 \;\Rightarrow\; \tfrac{26}{3}\cdot 3^{2x}=78$$`,
              r`$$3^{2x}=9=3^2 \;\Rightarrow\; x=1$$`,
            ],
          },
        ],
      },
      {
        id: 'E45',
        num: r`11`,
        prob: r`$25^x-26\cdot 5^x+25=0$`,
        sols: [
          {
            id: 'E45.a',
            kind: 'L2',
            label: r`הצבה $t=5^x$`,
            answer: r`$x=0$ או $x=2$`,
            steps: [
              {
                t: r`$25^x=(5^x)^2$. מסמנים $t=5^x$ ($t>0$): $t^2-26t+25=0$.`,
                refs: ['L2.subst', 'L2.powrules'],
              },
              {
                t: r`סכום $26$ ומכפלה $25$: $(t-1)(t-25)=0$, כלומר $t=1$ או $t=25$. שניהם חיוביים.`,
                refs: ['L1.sumprod'],
              },
              {
                t: r`$5^x=1=5^0 \Rightarrow x=0$; $5^x=25=5^2 \Rightarrow x=2$.`,
                refs: ['L2.matchbase', 'L2.samebase'],
              },
            ],
            math: [
              r`$$t=5^x:\quad t^2-26t+25=0$$`,
              r`$$(t-1)(t-25)=0 \;\Rightarrow\; t=1,\ t=25$$`,
              r`<p class="eq">$5^x=5^0$ או $5^x=5^2 \;\Rightarrow\; x=0$ או $x=2$</p>`,
            ],
          },
        ],
      },
      {
        id: 'E46',
        num: r`12`,
        prob: r`$2^{2x+1}-10\cdot 2^{x+1}+32=0$`,
        sols: [
          {
            id: 'E46.a',
            kind: 'L2',
            label: r`הצבה $t=2^x$`,
            answer: r`$x=1$ או $x=3$`,
            steps: [
              {
                t: r`$2^{2x+1}=2\cdot(2^x)^2$, $2^{x+1}=2\cdot 2^x$. מסמנים $t=2^x$: $2t^2-20t+32=0$, ומחלקים ב־2: $t^2-10t+16=0$.`,
                refs: ['L2.powrules', 'L2.subst'],
              },
              {
                t: r`סכום $10$ ומכפלה $16$: $(t-2)(t-8)=0$, כלומר $t=2$ או $t=8$.`,
                refs: ['L1.sumprod'],
              },
              {
                t: r`$2^x=2^1 \Rightarrow x=1$; $2^x=2^3 \Rightarrow x=3$.`,
                refs: ['L2.samebase'],
              },
            ],
            math: [
              r`$$t=2^x:\quad 2t^2-20t+32=0 \;\Rightarrow\; t^2-10t+16=0$$`,
              r`$$(t-2)(t-8)=0 \;\Rightarrow\; t=2,\ t=8$$`,
              r`<p class="eq">$x=1$ או $x=3$</p>`,
            ],
          },
        ],
      },
      {
        id: 'E47',
        num: r`13`,
        prob: r`$3^x+3^{1-x}=4$`,
        sols: [
          {
            id: 'E47.a',
            kind: 'L2',
            label: r`הצבה $t=3^x$`,
            answer: r`$x=0$ או $x=1$`,
            steps: [
              {
                t: r`$3^{1-x}=\dfrac{3}{3^x}$. מסמנים $t=3^x$: $t+\dfrac3t=4$.`,
                refs: ['L2.powrules', 'L2.subst'],
              },
              {
                t: r`כופלים ב־$t$ (מותר, כי $t>0$ ולכן שונה מאפס):$t^2-4t+3=0 \Rightarrow (t-1)(t-3)=0$, כלומר $t=1$ או $t=3$.`,
                refs: ['L2.exppos', 'L1.sumprod'],
              },
              {
                t: r`$3^x=3^0 \Rightarrow x=0$; $3^x=3^1 \Rightarrow x=1$.`,
                refs: ['L2.samebase'],
              },
            ],
            math: [
              r`$$t=3^x:\quad t+\frac3t=4 \;\Rightarrow\; t^2-4t+3=0$$`,
              r`$$(t-1)(t-3)=0 \;\Rightarrow\; t=1,\ t=3$$`,
              r`<p class="eq">$x=0$ או $x=1$</p>`,
            ],
          },
        ],
      },
      {
        id: 'E48',
        num: r`14`,
        prob: r`$4\cdot 5^{2x}-29\cdot 10^x+25\cdot 4^x=0$`,
        sols: [
          {
            id: 'E48.a',
            kind: 'L2',
            label: r`חלוקה ב־$4^x$ והצבה`,
            answer: r`$x=0$ או $x=2$`,
            steps: [
              {
                t: r`$10^x=5^x\cdot 2^x$ ו־$4^x=2^{2x}$. מחלקים ב־$2^{2x}$ (חיובי): $$4\cdot\frac{5^{2x}}{2^{2x}}-29\cdot\frac{5^x\cdot 2^x}{2^{2x}}+25=0 \;\Rightarrow\; 4\left(\tfrac52\right)^{2x}-29\left(\tfrac52\right)^x+25=0$$`,
                refs: ['L2.powrules', 'L2.joinbases', 'L2.exppos'],
                why: r`בדיוק כמו בשיעור: שלושה בסיסים שונים, מחלקים באחד מהם כדי להישאר עם בסיס אחד.`,
              },
              {
                t: r`מסמנים $t=\left(\tfrac52\right)^x$: $4t^2-29t+25=0$. נוסחת השורשים: $t_{1,2}=\dfrac{29\pm\sqrt{841-400}}{8}=\dfrac{29\pm 21}{8}$, כלומר $t=\tfrac{25}{4}$ או $t=1$.`,
                refs: ['L2.subst', 'H.quad'],
              },
              {
                t: r`$\left(\tfrac52\right)^x=\tfrac{25}{4}=\left(\tfrac52\right)^2 \Rightarrow x=2$; $\left(\tfrac52\right)^x=1=\left(\tfrac52\right)^0 \Rightarrow x=0$.`,
                refs: ['L2.samebase'],
              },
            ],
            math: [
              r`$$4\left(\tfrac52\right)^{2x}-29\left(\tfrac52\right)^x+25=0$$`,
              r`$$t=\left(\tfrac52\right)^x:\quad 4t^2-29t+25=0$$`,
              r`$$t_{1,2}=\frac{29\pm\sqrt{841-400}}{8}=\frac{29\pm21}{8} \;\Rightarrow\; t=\tfrac{25}{4},\ t=1$$`,
              r`<p class="eq">$x=2$ או $x=0$</p>`,
            ],
          },
        ],
      },
      {
        id: 'E49',
        num: r`15`,
        prob: r`$x^{2x+1}=x^5$`,
        sols: [
          {
            id: 'E49.a',
            kind: 'L2',
            label: r`נעלם בבסיס`,
            answer: r`$x=1$ או $x=2$`,
            steps: [
              {
                t: r`<b>תחום הגדרה:</b> הבסיס חיובי, $x>0$.`,
                refs: ['L2.varbase'],
                why: r`כלל השוואת המעריכים דורש בסיס חיובי ושונה מ־1, ולכן כך הוגדר התחום בשיעור.`,
              },
              {
                t: r`<b>מקרה א — בסיס 1:</b> $x=1$. שני האגפים שווים ל־1, ולכן זה פתרון.`,
                refs: ['L2.varbase'],
              },
              {
                t: r`<b>מקרה ב — בסיס $\ne 1$:</b> משווים מעריכים: $2x+1=5 \Rightarrow x=2$, והוא בתחום.`,
                refs: ['L2.samebase'],
              },
            ],
            math: [
              r`$$x>0$$`,
              r`$$x=1:\quad 1^3=1^5 \;\checkmark$$`,
              r`$$x\ne 1:\quad 2x+1=5 \;\Rightarrow\; x=2$$`,
              r`<p class="eq">$x=1$ או $x=2$</p>`,
            ],
          },
        ],
      },
      {
        id: 'E50',
        num: r`16`,
        prob: r`$(x+3)^{5x-1}=(x+3)^{x+11}$`,
        sols: [
          {
            id: 'E50.a',
            kind: 'L2',
            label: r`נעלם בבסיס`,
            answer: r`$x=-2$ או $x=3$`,
            steps: [
              {
                t: r`<b>תחום הגדרה:</b> $x+3>0 \Rightarrow x>-3$.`,
                refs: ['L2.varbase'],
              },
              {
                t: r`<b>מקרה א — בסיס 1:</b> $x+3=1 \Rightarrow x=-2$. שני האגפים שווים ל־1: פתרון.`,
                refs: ['L2.varbase'],
              },
              {
                t: r`<b>מקרה ב — בסיס $\ne 1$:</b> $5x-1=x+11 \Rightarrow 4x=12 \Rightarrow x=3$, בתחום.`,
                refs: ['L2.samebase'],
              },
            ],
            math: [
              r`$$x>-3$$`,
              r`$$x+3=1 \;\Rightarrow\; x=-2$$`,
              r`$$5x-1=x+11 \;\Rightarrow\; x=3$$`,
              r`<p class="eq">$x=-2$ או $x=3$</p>`,
            ],
          },
        ],
      },
      {
        id: 'E51',
        num: r`17`,
        prob: r`$(x-1)^{x+1}=(x-1)^{2x^2}$`,
        sols: [
          {
            id: 'E51.a',
            kind: 'L2',
            label: r`נעלם בבסיס`,
            answer: r`$x=2$`,
            steps: [
              {
                t: r`<b>תחום הגדרה:</b> $x-1>0 \Rightarrow x>1$.`,
                refs: ['L2.varbase'],
              },
              {
                t: r`<b>מקרה א — בסיס 1:</b> $x-1=1 \Rightarrow x=2$. שני האגפים שווים ל־1: פתרון.`,
                refs: ['L2.varbase'],
              },
              {
                t: r`<b>מקרה ב — בסיס $\ne 1$:</b> $x+1=2x^2 \Rightarrow 2x^2-x-1=0 \Rightarrow x_{1,2}=\dfrac{1\pm\sqrt{1+8}}{4}=\dfrac{1\pm 3}{4}$, כלומר $x=1$ או $x=-\tfrac12$. שניהם מחוץ לתחום $x>1$ ונפסלים.`,
                refs: ['L2.samebase', 'H.quad'],
                why: r`$x=1$ נותן בסיס 0 ו־$x=-\tfrac12$ בסיס שלילי; שניהם מחוץ לתחום שהוגדר.`,
              },
            ],
            math: [
              r`$$x>1$$`,
              r`$$x-1=1 \;\Rightarrow\; x=2$$`,
              r`$$x+1=2x^2 \;\Rightarrow\; 2x^2-x-1=0 \;\Rightarrow\; x=1,\ x=-\tfrac12$$`,
              r`<p class="eq">שניהם מחוץ לתחום $x>1$ — נפסלים</p>`,
              r`$$x=2$$`,
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'G10',
    lesson: 'L2',
    homework: 'L2',
    title: r`תחום הגדרה של פונקציה מעריכית`,
    pdf: EXERCISES_PDF,
    page: 9,
    ex: [
      {
        id: 'E52',
        num: r`א`,
        prob: r`$f(x)=\dfrac{1}{2^{x^2-6}-8}$`,
        sols: [
          {
            id: 'E52.a',
            kind: 'L2',
            label: r`מכנה שונה מאפס`,
            answer: r`$x\ne -3$ וגם $x\ne 3$`,
            steps: [
              {
                t: r`החזקה מוגדרת לכל $x$; התנאי היחיד הוא שהמכנה לא יתאפס: $2^{x^2-6}\ne 8$.`,
                refs: ['L2.exppos'],
              },
              {
                t: r`$8=2^3$, ואותו בסיס: $x^2-6\ne 3 \Rightarrow x^2\ne 9 \Rightarrow x\ne\pm 3$.`,
                refs: ['L2.matchbase', 'L2.samebase'],
              },
            ],
            math: [
              r`$$2^{x^2-6}\ne 2^3 \;\Rightarrow\; x^2-6\ne 3$$`,
              r`$$x^2\ne 9 \;\Rightarrow\; x\ne\pm 3$$`,
            ],
          },
        ],
      },
      {
        id: 'E53',
        num: r`ב`,
        prob: r`$f(x)=\left(2x^2-5x+3\right)^x$`,
        sols: [
          {
            id: 'E53.a',
            kind: 'L2',
            label: r`בסיס חיובי`,
            graph: {
              x: [-0.5, 3], y: [-1, 4],
              curves: [{ f: x => 2 * x * x - 5 * x + 3, label: r`y=2x^2-5x+3`, at: 2.5, side: 'below' }],
              points: [{ x: 1, y: 0, label: r`1`, side: 'above' }, { x: 1.5, y: 0, label: r`\tfrac32`, side: 'above' }],
              marks: [{ from: -Infinity, to: 1, label: r`x<1` }, { from: 1.5, to: Infinity, label: r`x>\tfrac32` }, { from: 1, to: 1.5, tone: 'out' }],
            },
            answer: r`$x<1$ או $x>\tfrac32$`,
            steps: [
              {
                t: r`מעריך שתלוי ב־$x$ דורש בסיס חיובי: $2x^2-5x+3>0$.`,
                refs: ['L2.varbase'],
              },
              {
                t: r`שורשים: $x_{1,2}=\dfrac{5\pm\sqrt{25-24}}{4}=\dfrac{5\pm 1}{4}$, כלומר $1$ ו־$\tfrac32$. האיבר המוביל חיובי, ולכן הפרבולה חיובית מחוץ לקטע שבין השורשים.`,
                refs: ['H.quad', 'L1.quadineq'],
              },
            ],
            math: [
              r`$$2x^2-5x+3>0$$`,
              r`$$x_{1,2}=\frac{5\pm\sqrt{25-24}}{4}=\frac{5\pm1}{4} \;\Rightarrow\; x_1=1,\ x_2=\tfrac32$$`,
              r`<p class="eq">$x<1$ או $x>\tfrac32$</p>`,
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'G11',
    lesson: 'L3',
    homework: 'L3',
    title: r`אי־שוויון מעריכי`,
    pdf: EXERCISES_PDF,
    page: 9,
    ex: [
      {
        id: 'E54',
        num: r`1`,
        prob: r`$3^{3x+5}\ge 9^{x+1}$`,
        sols: [
          {
            id: 'E54.a',
            kind: 'L3',
            label: r`בסיס גדול מ־1`,
            graph: {
              x: [-6, 3],
              marks: [
                { from: -3, to: Infinity, label: r`3x+5\ge 2x+2`, tone: 'a', closed: true },
                { from: -3, to: Infinity, label: r`x\ge -3`, closed: true },
              ],
            },
            answer: r`$x\ge -3$`,
            steps: [
              { t: r`מביאים לאותו בסיס: $9^{x+1}=(3^2)^{x+1}=3^{2x+2}$.`, refs: ['L2.matchbase', 'L2.powrules'] },
              { t: r`הבסיס $3>1$, הכיוון נשמר: $3x+5\ge 2x+2 \Rightarrow x\ge -3$.`, refs: ['L3.expgt1'] },
            ],
            math: [r`$$3^{3x+5}\ge 3^{2x+2}$$`, r`$$3x+5\ge 2x+2$$`, r`$$x\ge -3$$`],
          },
        ],
      },
      {
        id: 'E55',
        num: r`2`,
        prob: r`$25^{2x-1}>\left(\tfrac1{125}\right)^{x+3}$`,
        sols: [
          {
            id: 'E55.a',
            kind: 'L3',
            label: r`בסיס גדול מ־1`,
            graph: {
              x: [-4, 3],
              marks: [
                { from: -1, to: Infinity, label: r`4x-2>-3x-9`, tone: 'a' },
                { from: -1, to: Infinity, label: r`x>-1` },
              ],
            },
            answer: r`$x>-1$`,
            steps: [
              { t: r`בסיס 5: $25=5^2$ ו־$\tfrac1{125}=5^{-3}$. אגף שמאל $5^{4x-2}$, אגף ימין $5^{-3x-9}$.`, refs: ['L2.matchbase', 'L2.powmeaning', 'L2.powrules'] },
              { t: r`הבסיס $5>1$, הכיוון נשמר: $4x-2>-3x-9 \Rightarrow 7x>-7 \Rightarrow x>-1$.`, refs: ['L3.expgt1'] },
            ],
            math: [r`$$5^{4x-2}>5^{-3x-9}$$`, r`$$4x-2>-3x-9$$`, r`$$x>-1$$`],
          },
        ],
      },
      {
        id: 'E56',
        num: r`3`,
        prob: r`$3^{8-2x}<1$`,
        sols: [
          {
            id: 'E56.a',
            kind: 'L3',
            label: r`בסיס גדול מ־1`,
            graph: {
              x: [0, 8],
              marks: [
                { from: 4, to: Infinity, label: r`8-2x<0`, tone: 'a' },
                { from: 4, to: Infinity, label: r`x>4` },
              ],
            },
            answer: r`$x>4$`,
            steps: [
              { t: r`כותבים את 1 כחזקה של 3: $1=3^0$.`, refs: ['L2.powmeaning', 'L2.matchbase'] },
              { t: r`הבסיס $3>1$: $8-2x<0 \Rightarrow x>4$.`, refs: ['L3.expgt1'] },
            ],
            math: [r`$$3^{8-2x}<3^0$$`, r`$$8-2x<0$$`, r`$$x>4$$`],
          },
        ],
      },
      {
        id: 'E57',
        num: r`4`,
        prob: r`$0.5^{x^2-x}<0.25$`,
        sols: [
          {
            id: 'E57.a',
            kind: 'L3',
            label: r`בסיס בין 0 ל־1`,
            graph: {
              x: [-3, 4], y: [-3, 6],
              curves: [{ f: x => x * x - x - 2, label: r`y=x^2-x-2`, at: 3.3, side: 'below' }],
              points: [{ x: -1, y: 0, label: r`-1`, side: 'above' }, { x: 2, y: 0, label: r`2`, side: 'above' }],
              marks: [{ from: -Infinity, to: -1, label: r`x<-1` }, { from: 2, to: Infinity, label: r`x>2` }, { from: -1, to: 2, tone: 'out' }],
            },
            answer: r`$x<-1$ או $x>2$`,
            steps: [
              { t: r`אותו בסיס: $0.25=0.5^2$.`, refs: ['L2.matchbase'] },
              { t: r`הבסיס $0<0.5<1$, הפונקציה יורדת — הופכים כיוון: $x^2-x>2$.`, refs: ['L3.explt1'] },
              { t: r`$x^2-x-2>0$: שורשים $-1$ ו־$2$ (סכום $1$, מכפלה $-2$), איבר מוביל חיובי — חיובי מחוץ לשורשים.`, refs: ['L1.sumprod', 'L1.quadineq'] },
            ],
            math: [r`$$0.5^{x^2-x}<0.5^2$$`, r`$$x^2-x>2$$`, r`$$x^2-x-2>0 \;\Rightarrow\; (x-2)(x+1)>0$$`, r`<p class="eq">$x<-1$ או $x>2$</p>`],
          },
        ],
      },
      {
        id: 'E58',
        num: r`5`,
        prob: r`$x^{2x-5}>x^{10-x^2}$`,
        sols: [
          {
            id: 'E58.a',
            kind: 'L3',
            label: r`בסיס תלוי ב־$x$ — שלושה מקרים`,
            graph: {
              x: [-2, 6],
              marks: [
                { from: 0, to: 1, label: r`0<x<1:\ \text{הופך}`, tone: 'a' },
                { from: 1, to: Infinity, label: r`x>1:\ \text{נשמר}`, tone: 'b' },
                { from: 0, to: 1, label: r`0<x<1` },
                { from: 3, to: Infinity, label: r`x>3` },
                { from: -Infinity, to: 0, tone: 'out' },
                { from: 1, to: 3, tone: 'out' },
              ],
            },
            answer: r`$0<x<1$ או $x>3$`,
            steps: [
              { t: r`<b>תחום הגדרה:</b> הבסיס חיובי, $x>0$.`, refs: ['L3.expvarbase'] },
              { t: r`<b>מקרה I — $x>1$:</b> הכיוון נשמר: $2x-5>10-x^2 \Rightarrow x^2+2x-15>0 \Rightarrow (x+5)(x-3)>0 \Rightarrow x<-5$ או $x>3$. עם $x>1$: $x>3$.`, refs: ['L3.expgt1', 'L1.sumprod', 'L1.quadineq'] },
              { t: r`<b>מקרה II — $0<x<1$:</b> הופכים כיוון: $2x-5<10-x^2 \Rightarrow x^2+2x-15<0 \Rightarrow -5<x<3$. עם $0<x<1$: $0<x<1$.`, refs: ['L3.explt1', 'L1.quadineq'] },
              { t: r`<b>מקרה III — $x=1$:</b> $1>1$ שקר, אין פתרון.`, refs: ['L3.expvarbase'] },
              { t: r`מאחדים את המקרים.`, refs: ['L1.andor'] },
            ],
            math: [
              r`$$x>0$$`,
              r`$$x>1:\quad 2x-5>10-x^2 \;\Rightarrow\; (x+5)(x-3)>0 \;\Rightarrow\; x>3$$`,
              r`$$0<x<1:\quad 2x-5<10-x^2 \;\Rightarrow\; -5<x<3 \;\Rightarrow\; 0<x<1$$`,
              r`$$x=1:\quad 1>1\ \text{שקר}$$`,
              r`<p class="eq">$0<x<1$ או $x>3$</p>`,
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'G12',
    lesson: 'L3',
    homework: 'L3',
    title: r`תחום הגדרה של פונקציה לוגריתמית`,
    pdf: EXERCISES_PDF,
    page: 10,
    ex: [
      {
        id: 'E59',
        num: r`1א`,
        prob: r`$f(x)=\log_2(x^2-3x)$`,
        sols: [
          {
            id: 'E59.a',
            kind: 'L3',
            label: r`ארגומנט חיובי`,
            graph: {
              x: [-2, 5], y: [-3, 6],
              curves: [{ f: x => x * x - 3 * x, label: r`y=x^2-3x`, at: 4.3, side: 'below' }],
              points: [{ x: 0, y: 0, label: r`0`, side: 'above' }, { x: 3, y: 0, label: r`3`, side: 'above' }],
              marks: [{ from: -Infinity, to: 0, label: r`x<0` }, { from: 3, to: Infinity, label: r`x>3` }, { from: 0, to: 3, tone: 'out' }],
            },
            answer: r`$x<0$ או $x>3$`,
            steps: [
              { t: r`הארגומנט חיובי: $x^2-3x>0 \Rightarrow x(x-3)>0$.`, refs: ['L3.logdomain'] },
              { t: r`שורשים $0$ ו־$3$, איבר מוביל חיובי — חיובי מחוץ לשורשים.`, refs: ['L1.quadineq'] },
            ],
            math: [r`$$x^2-3x>0 \;\Rightarrow\; x(x-3)>0$$`, r`<p class="eq">$x<0$ או $x>3$</p>`],
          },
        ],
      },
      {
        id: 'E60',
        num: r`1ב`,
        prob: r`$f(x)=\log_3(-x^2+x+6)$`,
        sols: [
          {
            id: 'E60.a',
            kind: 'L3',
            label: r`ארגומנט חיובי`,
            graph: {
              x: [-4, 5], y: [-6, 8],
              curves: [{ f: x => -x * x + x + 6, label: r`y=-x^2+x+6`, at: -2.8, side: 'below' }],
              points: [{ x: -2, y: 0, label: r`-2`, side: 'below' }, { x: 3, y: 0, label: r`3`, side: 'below' }],
              marks: [{ from: -2, to: 3, label: r`-2<x<3` }, { from: -Infinity, to: -2, tone: 'out' }, { from: 3, to: Infinity, tone: 'out' }],
            },
            answer: r`$-2<x<3$`,
            steps: [
              { t: r`$-x^2+x+6>0$. כופלים ב־$-1$ והופכים כיוון: $x^2-x-6<0$.`, refs: ['L3.logdomain', 'L1.neg'] },
              { t: r`שורשים $-2$ ו־$3$ (סכום $1$, מכפלה $-6$), איבר מוביל חיובי — שלילי בין השורשים.`, refs: ['L1.sumprod', 'L1.quadineq'] },
            ],
            math: [r`$$-x^2+x+6>0 \;\Rightarrow\; x^2-x-6<0$$`, r`$$(x-3)(x+2)<0$$`, r`$$-2<x<3$$`],
          },
        ],
      },
      {
        id: 'E61',
        num: r`1ג`,
        prob: r`$f(x)=\log_{10}\left(\dfrac{x}{x-2}\right)$`,
        sols: [
          {
            id: 'E61.a',
            kind: 'L3',
            label: r`ארגומנט חיובי`,
            graph: {
              x: [-3, 5],
              marks: [
                { from: -Infinity, to: 0, label: r`x<0` },
                { from: 2, to: Infinity, label: r`x>2` },
                { from: 0, to: 2, tone: 'out' },
              ],
            },
            answer: r`$x<0$ או $x>2$`,
            steps: [
              { t: r`$\dfrac{x}{x-2}>0$: נקודות הבדיקה $x=0$ (מונה) ו־$x=2$ (מכנה).`, refs: ['L3.logdomain', 'L1.rational'] },
              { t: r`בדיקת סימנים: מימין ל־2 חיובי, בין 0 ל־2 שלילי, משמאל ל־0 חיובי. המכנה אסור שיתאפס.`, refs: ['L1.signs'] },
            ],
            math: [r`$$\frac{x}{x-2}>0$$`, r`<p class="eq">$x<0$ או $x>2$</p>`],
          },
        ],
      },
      {
        id: 'E62',
        num: r`1ד`,
        prob: r`$f(x)=\dfrac{1}{\log_2(x-3)}$`,
        sols: [
          {
            id: 'E62.a',
            kind: 'L3',
            label: r`ארגומנט חיובי ומכנה שונה מאפס`,
            graph: {
              x: [1, 7],
              marks: [
                { from: 3, to: Infinity, label: r`x-3>0`, tone: 'a' },
                { from: -Infinity, to: 4, label: r`x-3\ne 1`, tone: 'b' },
                { from: 4, to: Infinity, tone: 'b' },
                { from: 3, to: 4, label: r`3<x<4` },
                { from: 4, to: Infinity, label: r`x>4` },
              ],
            },
            answer: r`$x>3$, $x\ne 4$`,
            steps: [
              { t: r`ארגומנט חיובי: $x-3>0 \Rightarrow x>3$.`, refs: ['L3.logdomain'] },
              { t: r`המכנה שונה מאפס: $\log_2(x-3)\ne 0$. מכיוון ש־$\log_2 1=0$, צריך $x-3\ne 1$, כלומר $x\ne 4$.`, refs: ['L3.logdef'] },
            ],
            math: [r`$$x-3>0 \;\Rightarrow\; x>3$$`, r`$$\log_2(x-3)\ne 0 \;\Rightarrow\; x-3\ne 1 \;\Rightarrow\; x\ne 4$$`, r`<p class="eq">$x>3$, $x\ne 4$</p>`],
          },
        ],
      },
      {
        id: 'E63',
        num: r`1ה`,
        prob: r`$f(x)=\sqrt{\log_3(x-2)}$`,
        sols: [
          {
            id: 'E63.a',
            kind: 'L3',
            label: r`שרשרת`,
            graph: {
              x: [0, 6],
              marks: [
                { from: 2, to: Infinity, label: r`x-2>0`, tone: 'a' },
                { from: 3, to: Infinity, label: r`x-2\ge 1`, tone: 'b', closed: true },
                { from: 3, to: Infinity, label: r`x\ge 3`, closed: true },
              ],
            },
            answer: r`$x\ge 3$`,
            steps: [
              { t: r`בתוך השורש אי־שלילי: $\log_3(x-2)\ge 0$. כותבים $0=\log_3 1$.`, refs: ['L2.domain', 'L3.numaslog'] },
              { t: r`הבסיס $3>1$, הכיוון נשמר, ותחום הגדרה של הלוגריתם בשרשרת: $x-2\ge 1>0$, כלומר $x\ge 3$.`, refs: ['L3.chain'], why: r`$x-2\ge 1$ כבר גורר $x-2>0$, ולכן אין צורך לכתוב את תחום ההגדרה בנפרד.` },
            ],
            math: [r`$$\log_3(x-2)\ge \log_3 1$$`, r`$$x-2\ge 1>0$$`, r`$$x\ge 3$$`],
          },
        ],
      },
    ],
  },
  {
    id: 'G13',
    lesson: 'L3',
    homework: 'L3',
    title: r`חישוב לוגריתמים לפי ההגדרה`,
    pdf: EXERCISES_PDF,
    page: 10,
    ex: [
      {
        id: 'E64',
        num: r`2א`,
        prob: r`$\log_3 81$`,
        sols: [{ id: 'E64.a', kind: 'L3', label: r`לפי ההגדרה`, answer: r`$4$`, steps: [{ t: r`$3^{\square}=81$: $3^4=81$, ולכן $\log_3 81=4$.`, refs: ['L3.logdef'] }], math: [r`$$3^4=81 \;\Rightarrow\; \log_3 81=4$$`] }],
      },
      {
        id: 'E65',
        num: r`2ב`,
        prob: r`$\log_6 216$`,
        sols: [{ id: 'E65.a', kind: 'L3', label: r`לפי ההגדרה`, answer: r`$3$`, steps: [{ t: r`$6^{\square}=216$: $6^3=216$, ולכן $\log_6 216=3$.`, refs: ['L3.logdef'] }], math: [r`$$6^3=216 \;\Rightarrow\; \log_6 216=3$$`] }],
      },
      {
        id: 'E66',
        num: r`2ג`,
        prob: r`$\log_7 1$`,
        sols: [{ id: 'E66.a', kind: 'L3', label: r`לפי ההגדרה`, answer: r`$0$`, steps: [{ t: r`$7^0=1$, ולכן $\log_7 1=0$. לוגריתם של 1 הוא תמיד 0.`, refs: ['L3.logdef'] }], math: [r`$$7^0=1 \;\Rightarrow\; \log_7 1=0$$`] }],
      },
      {
        id: 'E67',
        num: r`2ד`,
        prob: r`$\log_8 2$`,
        sols: [{ id: 'E67.a', kind: 'L3', label: r`לפי ההגדרה`, answer: r`$\tfrac13$`, steps: [{ t: r`$8^{\square}=2$: $8^{1/3}=\sqrt[3]{8}=2$, ולכן $\log_8 2=\tfrac13$.`, refs: ['L3.logdef', 'L2.powmeaning'] }], math: [r`$$8^{1/3}=\sqrt[3]{8}=2 \;\Rightarrow\; \log_8 2=\tfrac13$$`] }],
      },
      {
        id: 'E68',
        num: r`2ה`,
        prob: r`$\log_8 16$`,
        sols: [{ id: 'E68.a', kind: 'L3', label: r`לפי ההגדרה`, answer: r`$\tfrac43$`, steps: [
          { t: r`$8^{\square}=16$. שניהם חזקות של 2: $8=2^3$, $16=2^4$. אז $8^x=2^{3x}=2^4 \Rightarrow 3x=4 \Rightarrow x=\tfrac43$.`, refs: ['L3.logdef', 'L2.matchbase', 'L2.samebase'] },
          { t: r`בדיקה: $8^{4/3}=\left(\sqrt[3]{8}\right)^4=2^4=16$.`, refs: ['L2.powmeaning'] },
        ], math: [r`$$8^x=16 \;\Rightarrow\; 2^{3x}=2^4 \;\Rightarrow\; x=\tfrac43$$`, r`$$\log_8 16=\tfrac43$$`] }],
      },
      {
        id: 'E69',
        num: r`2ו`,
        prob: r`$\log_7\tfrac1{49}$`,
        sols: [{ id: 'E69.a', kind: 'L3', label: r`לפי ההגדרה`, answer: r`$-2$`, steps: [{ t: r`$7^{\square}=\tfrac1{49}$: $7^{-2}=\tfrac1{7^2}=\tfrac1{49}$, ולכן $\log_7\tfrac1{49}=-2$.`, refs: ['L3.logdef', 'L2.powmeaning'] }], math: [r`$$7^{-2}=\tfrac1{49} \;\Rightarrow\; \log_7\tfrac1{49}=-2$$`] }],
      },
      {
        id: 'E70',
        num: r`2ז`,
        prob: r`$\log_{\frac19} 27$`,
        sols: [{ id: 'E70.a', kind: 'L3', label: r`לפי ההגדרה`, answer: r`$-\tfrac32$`, steps: [
          { t: r`$\left(\tfrac19\right)^{\square}=27$. בסיס 3: $\tfrac19=3^{-2}$, $27=3^3$. אז $3^{-2x}=3^3 \Rightarrow -2x=3 \Rightarrow x=-\tfrac32$.`, refs: ['L3.logdef', 'L2.matchbase', 'L2.samebase'] },
          { t: r`בדיקה: $\left(\tfrac19\right)^{-3/2}=9^{3/2}=\left(\sqrt9\right)^3=27$.`, refs: ['L2.powmeaning'] },
        ], math: [r`$$\left(\tfrac19\right)^x=27 \;\Rightarrow\; 3^{-2x}=3^3 \;\Rightarrow\; x=-\tfrac32$$`, r`$$\log_{1/9}27=-\tfrac32$$`] }],
      },
    ],
  },
  {
    id: 'G14',
    lesson: 'L3',
    homework: 'L3',
    title: r`חזקה שהמעריך שלה לוגריתם`,
    pdf: EXERCISES_PDF,
    page: 10,
    ex: [
      {
        id: 'E71',
        num: r`3א`,
        prob: r`$3^{\log_3 12}$`,
        sols: [{ id: 'E71.a', kind: 'L3', label: r`לפי ההגדרה`, answer: r`$12$`, steps: [{ t: r`$\log_3 12$ הוא בדיוק המעריך שמעלים בו את 3 כדי לקבל 12, ולכן $3^{\log_3 12}=12$.`, refs: ['H.alogax', 'L3.logdef'], why: r`מההגדרה: אם $\log_a b=x$ אז $a^x=b$, כלומר $a^{\log_a b}=b$.` }], math: [r`$$3^{\log_3 12}=12$$`] }],
      },
      {
        id: 'E72',
        num: r`3ב`,
        prob: r`$10^{\log_{10} 8}$`,
        sols: [{ id: 'E72.a', kind: 'L3', label: r`לפי ההגדרה`, answer: r`$8$`, steps: [{ t: r`$a^{\log_a b}=b$: $10^{\log_{10}8}=8$.`, refs: ['H.alogax', 'L3.logdef'] }], math: [r`$$10^{\log_{10}8}=8$$`] }],
      },
      {
        id: 'E73',
        num: r`3ג`,
        prob: r`$4^{\log_2 3}$`,
        sols: [{ id: 'E73.a', kind: 'L3', label: r`מעבר לבסיס הלוגריתם`, answer: r`$9$`, steps: [
          { t: r`הבסיס של החזקה (4) שונה מבסיס הלוגריתם (2). כותבים $4=2^2$: $4^{\log_2 3}=\left(2^2\right)^{\log_2 3}=\left(2^{\log_2 3}\right)^2$.`, refs: ['L2.matchbase', 'L2.powrules'] },
          { t: r`$2^{\log_2 3}=3$, ולכן התוצאה $3^2=9$.`, refs: ['H.alogax', 'L3.logdef'] },
        ], math: [r`$$4^{\log_2 3}=\left(2^{\log_2 3}\right)^2=3^2=9$$`] }],
      },
      {
        id: 'E74',
        num: r`3ד`,
        prob: r`$8^{\log_2 10}$`,
        sols: [{ id: 'E74.a', kind: 'L3', label: r`מעבר לבסיס הלוגריתם`, answer: r`$1000$`, steps: [
          { t: r`$8=2^3$: $8^{\log_2 10}=\left(2^{\log_2 10}\right)^3$.`, refs: ['L2.matchbase', 'L2.powrules'] },
          { t: r`$2^{\log_2 10}=10$, ולכן $10^3=1000$.`, refs: ['H.alogax', 'L3.logdef'] },
        ], math: [r`$$8^{\log_2 10}=\left(2^{\log_2 10}\right)^3=10^3=1000$$`] }],
      },
      {
        id: 'E75',
        num: r`3ה`,
        prob: r`$27^{\log_9 16}$`,
        sols: [{ id: 'E75.a', kind: 'L3', label: r`מעבר לבסיס הלוגריתם`, answer: r`$64$`, steps: [
          { t: r`כותבים את 27 כחזקה של 9: $27=3^3=\left(9^{1/2}\right)^3=9^{3/2}$.`, refs: ['L2.matchbase', 'L2.powmeaning', 'L2.powrules'] },
          { t: r`$27^{\log_9 16}=\left(9^{\log_9 16}\right)^{3/2}=16^{3/2}=\left(\sqrt{16}\right)^3=4^3=64$.`, refs: ['H.alogax', 'L3.logdef', 'L2.powmeaning'] },
        ], math: [r`$$27=9^{3/2}$$`, r`$$27^{\log_9 16}=\left(9^{\log_9 16}\right)^{3/2}=16^{3/2}=64$$`] }],
      },
      {
        id: 'E76',
        num: r`3ו`,
        prob: r`$\left(\tfrac12\right)^{\log_2 3}$`,
        sols: [{ id: 'E76.a', kind: 'L3', label: r`מעבר לבסיס הלוגריתם`, answer: r`$\tfrac13$`, steps: [
          { t: r`$\tfrac12=2^{-1}$: $\left(\tfrac12\right)^{\log_2 3}=\left(2^{\log_2 3}\right)^{-1}=3^{-1}=\tfrac13$.`, refs: ['L2.powmeaning', 'L2.powrules', 'H.alogax', 'L3.logdef'] },
        ], math: [r`$$\left(\tfrac12\right)^{\log_2 3}=\left(2^{\log_2 3}\right)^{-1}=3^{-1}=\tfrac13$$`] }],
      },
    ],
  },
  {
    id: 'G15',
    lesson: 'L3',
    homework: 'L3',
    title: r`חישוב ביטויים בחוקי הלוגריתמים`,
    pdf: EXERCISES_PDF,
    page: 11,
    ex: [
      {
        id: 'E77',
        num: r`4א`,
        prob: r`$\log_6 9+\log_6 4=x$`,
        sols: [{ id: 'E77.a', kind: 'L3', label: r`חוק המכפלה`, answer: r`$x=2$`, steps: [
          { t: r`סכום לוגריתמים באותו בסיס — לוג של המכפלה: $\log_6(9\cdot4)=\log_6 36$.`, refs: ['L3.logprod'] },
          { t: r`$6^2=36$, ולכן $x=2$.`, refs: ['L3.logdef'] },
        ], math: [r`$$\log_6 9+\log_6 4=\log_6 36=2$$`] }],
      },
      {
        id: 'E78',
        num: r`4ב`,
        prob: r`$\log_3 54-\log_3 2=x$`,
        sols: [{ id: 'E78.a', kind: 'L3', label: r`חוק המנה`, answer: r`$x=3$`, steps: [
          { t: r`הפרש לוגריתמים — לוג של המנה: $\log_3\tfrac{54}{2}=\log_3 27$.`, refs: ['L3.logquot'] },
          { t: r`$3^3=27$, ולכן $x=3$.`, refs: ['L3.logdef'] },
        ], math: [r`$$\log_3 54-\log_3 2=\log_3 27=3$$`] }],
      },
      {
        id: 'E79',
        num: r`4ג`,
        prob: r`$\log_2 12+\log_2 4-\log_2 3=x$`,
        sols: [{ id: 'E79.a', kind: 'L3', label: r`חוק המכפלה והמנה`, answer: r`$x=4$`, steps: [
          { t: r`מאחדים: $\log_2\dfrac{12\cdot4}{3}=\log_2 16$.`, refs: ['L3.logprod', 'L3.logquot'] },
          { t: r`$2^4=16$, ולכן $x=4$.`, refs: ['L3.logdef'] },
        ], math: [r`$$\log_2\frac{12\cdot 4}{3}=\log_2 16=4$$`] }],
      },
      {
        id: 'E80',
        num: r`4ד`,
        prob: r`$\tfrac23\log 8+2\log 5=x$`,
        sols: [{ id: 'E80.a', kind: 'L3', label: r`חוק החזקה והמכפלה`, answer: r`$x=2$`, steps: [
          { t: r`בלי בסיס — הכוונה לבסיס 10. המקדמים נכנסים כמעריכים: $\log 8^{2/3}+\log 5^2=\log 4+\log 25$.`, refs: ['L3.logpow', 'L2.powmeaning'], why: r`$8^{2/3}=\left(\sqrt[3]{8}\right)^2=2^2=4$.` },
          { t: r`$\log(4\cdot25)=\log 100=2$, כי $10^2=100$.`, refs: ['L3.logprod', 'L3.logdef'] },
        ], math: [r`$$\log 8^{2/3}+\log 5^2=\log 4+\log 25$$`, r`$$=\log 100=2$$`] }],
      },
      {
        id: 'E81',
        num: r`4ה`,
        prob: r`$\log_2 10+\log_2 8-\tfrac12\left(\log_2 150-\log_2 6\right)=x$`,
        sols: [{ id: 'E81.a', kind: 'L3', label: r`חוקי הלוגריתמים`, answer: r`$x=4$`, steps: [
          { t: r`בסוגריים: $\log_2 150-\log_2 6=\log_2 25$, ואז $\tfrac12\log_2 25=\log_2 25^{1/2}=\log_2 5$.`, refs: ['L3.logquot', 'L3.logpow'] },
          { t: r`$\log_2 10+\log_2 8=\log_2 80$, ואז $\log_2 80-\log_2 5=\log_2 16=4$.`, refs: ['L3.logprod', 'L3.logquot', 'L3.logdef'] },
        ], math: [r`$$\tfrac12(\log_2 150-\log_2 6)=\tfrac12\log_2 25=\log_2 5$$`, r`$$\log_2 80-\log_2 5=\log_2 16=4$$`] }],
      },
    ],
  },
  {
    id: 'G16',
    lesson: 'L3',
    homework: 'L3',
    title: r`משוואות לוגריתמיות פשוטות`,
    pdf: EXERCISES_PDF,
    page: 11,
    ex: [
      {
        id: 'E82',
        num: r`5א`,
        prob: r`$\log_x 8=3$`,
        sols: [{ id: 'E82.a', kind: 'L3', label: r`מלוג לחזקה`, answer: r`$x=2$`, steps: [
          { t: r`<b>תחום הגדרה:</b> הבסיס $x>0$, $x\ne1$.`, refs: ['L3.logdomain'] },
          { t: r`לפי ההגדרה $x^3=8$, ולכן $x=2$ (חזקה אי־זוגית — פתרון יחיד). בתחום.`, refs: ['L3.logtoexp'] },
        ], math: [r`$$0<x\ne1$$`, r`$$x^3=8 \;\Rightarrow\; x=2$$`] }],
      },
      {
        id: 'E83',
        num: r`5ב`,
        prob: r`$\log_x 16=\tfrac45$`,
        sols: [{ id: 'E83.a', kind: 'L3', label: r`מלוג לחזקה`, answer: r`$x=32$`, steps: [
          { t: r`<b>תחום הגדרה:</b> $0<x\ne1$.`, refs: ['L3.logdomain'] },
          { t: r`$x^{4/5}=16$. מעלים בחזקת $\tfrac54$: $x=16^{5/4}=\left(\sqrt[4]{16}\right)^5=2^5=32$.`, refs: ['L3.logtoexp', 'L2.powrules', 'L2.powmeaning'], why: r`$\left(x^{4/5}\right)^{5/4}=x^{1}$.` },
        ], math: [r`$$x^{4/5}=16 \;\Rightarrow\; x=16^{5/4}=2^5=32$$`] }],
      },
      {
        id: 'E84',
        num: r`5ג`,
        prob: r`$\log_x\sqrt8=3$`,
        sols: [{ id: 'E84.a', kind: 'L3', label: r`מלוג לחזקה`, answer: r`$x=\sqrt2$`, steps: [
          { t: r`<b>תחום הגדרה:</b> $0<x\ne1$.`, refs: ['L3.logdomain'] },
          { t: r`$x^3=\sqrt8=8^{1/2}=\left(2^3\right)^{1/2}=2^{3/2}=\left(2^{1/2}\right)^3$, ולכן $x=2^{1/2}=\sqrt2$.`, refs: ['L3.logtoexp', 'L2.powrules', 'L2.powmeaning'] },
        ], math: [r`$$x^3=\sqrt8=2^{3/2}=\left(\sqrt2\right)^3 \;\Rightarrow\; x=\sqrt2$$`] }],
      },
      {
        id: 'E85',
        num: r`5ד`,
        prob: r`$\log_4 x=-2$`,
        sols: [{ id: 'E85.a', kind: 'L3', label: r`מלוג לחזקה`, answer: r`$x=\tfrac1{16}$`, steps: [
          { t: r`$x=4^{-2}=\tfrac1{16}$. חיובי, בתחום.`, refs: ['L3.logtoexp', 'L2.powmeaning'] },
        ], math: [r`$$x=4^{-2}=\tfrac1{16}$$`] }],
      },
      {
        id: 'E86',
        num: r`5ה`,
        prob: r`$\log_{\frac14}x=-\tfrac32$`,
        sols: [{ id: 'E86.a', kind: 'L3', label: r`מלוג לחזקה`, answer: r`$x=8$`, steps: [
          { t: r`$x=\left(\tfrac14\right)^{-3/2}=4^{3/2}=\left(\sqrt4\right)^3=8$.`, refs: ['L3.logtoexp', 'L2.powmeaning'] },
        ], math: [r`$$x=\left(\tfrac14\right)^{-3/2}=4^{3/2}=8$$`] }],
      },
      {
        id: 'E87',
        num: r`5ו`,
        prob: r`$\log_3(2x+5)=2$`,
        sols: [{ id: 'E87.a', kind: 'L3', label: r`מלוג לחזקה`, answer: r`$x=2$`, steps: [
          { t: r`<b>תחום הגדרה:</b> $2x+5>0 \Rightarrow x>-\tfrac52$.`, refs: ['L3.logdomain'] },
          { t: r`$2x+5=3^2=9 \Rightarrow x=2$. בתחום.`, refs: ['L3.logtoexp'] },
        ], math: [r`$$x>-\tfrac52$$`, r`$$2x+5=9 \;\Rightarrow\; x=2$$`] }],
      },
      {
        id: 'E88',
        num: r`5ז`,
        prob: r`$\log_{10}x=3\log_{10}2+2\log_{10}5$`,
        sols: [{ id: 'E88.a', kind: 'L3', label: r`איחוד ללוג אחד והשוואה`, answer: r`$x=200$`, steps: [
          { t: r`המקדמים נכנסים כמעריכים: $\log 2^3+\log 5^2=\log 8+\log 25=\log 200$.`, refs: ['L3.logpow', 'L3.logprod'] },
          { t: r`$\log x=\log 200$, אותו בסיס — משווים ארגומנטים: $x=200$.`, refs: ['L3.logeq'] },
        ], math: [r`$$\log x=\log 8+\log 25=\log 200$$`, r`$$x=200$$`] }],
      },
      {
        id: 'E89',
        num: r`5ח`,
        prob: r`$\log_5 x=\tfrac23\log_5 27-\tfrac14\log_5 16$`,
        sols: [{ id: 'E89.a', kind: 'L3', label: r`איחוד ללוג אחד והשוואה`, answer: r`$x=\tfrac92$`, steps: [
          { t: r`$\tfrac23\log_5 27=\log_5 27^{2/3}=\log_5 9$ ו־$\tfrac14\log_5 16=\log_5 16^{1/4}=\log_5 2$.`, refs: ['L3.logpow', 'L2.powmeaning'], why: r`$27^{2/3}=\left(\sqrt[3]{27}\right)^2=9$, $16^{1/4}=2$.` },
          { t: r`$\log_5 9-\log_5 2=\log_5\tfrac92$, ומשווים ארגומנטים: $x=\tfrac92$.`, refs: ['L3.logquot', 'L3.logeq'] },
        ], math: [r`$$\log_5 x=\log_5 9-\log_5 2=\log_5\tfrac92$$`, r`$$x=\tfrac92$$`] }],
      },
      {
        id: 'E90',
        num: r`5ט`,
        prob: r`$\log_2 x=3+\tfrac14\log_2 81$`,
        sols: [{ id: 'E90.a', kind: 'L3', label: r`מספר כלוג ואיחוד`, answer: r`$x=24$`, steps: [
          { t: r`$3=\log_2 8$, ו־$\tfrac14\log_2 81=\log_2 81^{1/4}=\log_2 3$.`, refs: ['L3.numaslog', 'L3.logpow'] },
          { t: r`$\log_2 8+\log_2 3=\log_2 24$, ומשווים ארגומנטים: $x=24$.`, refs: ['L3.logprod', 'L3.logeq'] },
        ], math: [r`$$\log_2 x=\log_2 8+\log_2 3=\log_2 24$$`, r`$$x=24$$`] }],
      },
      {
        id: 'E91',
        num: r`5י`,
        prob: r`$\log_3 x=2-\tfrac43\log_3 8$`,
        sols: [{ id: 'E91.a', kind: 'L3', label: r`מספר כלוג ואיחוד`, answer: r`$x=\tfrac9{16}$`, steps: [
          { t: r`$2=\log_3 9$, ו־$\tfrac43\log_3 8=\log_3 8^{4/3}=\log_3 16$.`, refs: ['L3.numaslog', 'L3.logpow'], why: r`$8^{4/3}=\left(\sqrt[3]{8}\right)^4=2^4=16$.` },
          { t: r`$\log_3 9-\log_3 16=\log_3\tfrac9{16}$, ומשווים ארגומנטים: $x=\tfrac9{16}$.`, refs: ['L3.logquot', 'L3.logeq'] },
        ], math: [r`$$\log_3 x=\log_3 9-\log_3 16=\log_3\tfrac9{16}$$`, r`$$x=\tfrac9{16}$$`] }],
      },
    ],
  },
  {
    id: 'G17',
    lesson: 'L3',
    homework: 'L3',
    title: r`שינוי בסיס`,
    pdf: EXERCISES_PDF,
    page: 11,
    ex: [
      {
        id: 'E92',
        num: r`6א`,
        prob: r`$\log_3 7\cdot\log_{49}81$`,
        sols: [{ id: 'E92.a', kind: 'L3', label: r`שינוי בסיס`, answer: r`$2$`, steps: [
          { t: r`מעבירים את $\log_{49}81$ לבסיס 3: $\log_{49}81=\dfrac{\log_3 81}{\log_3 49}=\dfrac{4}{\log_3 7^2}=\dfrac{4}{2\log_3 7}$.`, refs: ['L3.changebase', 'L3.logdef', 'L3.logpow'] },
          { t: r`$\log_3 7\cdot\dfrac{4}{2\log_3 7}=2$.`, refs: [] },
        ], math: [r`$$\log_{49}81=\frac{\log_3 81}{\log_3 49}=\frac{4}{2\log_3 7}$$`, r`$$\log_3 7\cdot\frac{4}{2\log_3 7}=2$$`] }],
      },
      {
        id: 'E93',
        num: r`6ב`,
        prob: r`$\log_5 16\cdot\log_{0.25}125$`,
        sols: [{ id: 'E93.a', kind: 'L3', label: r`שינוי בסיס`, answer: r`$-6$`, steps: [
          { t: r`מעבירים לבסיס 5: $\log_{0.25}125=\dfrac{\log_5 125}{\log_5 0.25}=\dfrac{3}{\log_5 4^{-1}}=\dfrac{3}{-\log_5 4}$.`, refs: ['L3.changebase', 'L3.logdef', 'L3.logpow', 'L2.powmeaning'], why: r`$0.25=\tfrac14=4^{-1}$.` },
          { t: r`$\log_5 16=\log_5 4^2=2\log_5 4$, ולכן המכפלה $2\log_5 4\cdot\dfrac{3}{-\log_5 4}=-6$.`, refs: ['L3.logpow'] },
        ], math: [r`$$\log_{0.25}125=\frac{\log_5 125}{\log_5 4^{-1}}=\frac{3}{-\log_5 4}$$`, r`$$2\log_5 4\cdot\frac{3}{-\log_5 4}=-6$$`] }],
      },
      {
        id: 'E94',
        num: r`6ג`,
        prob: r`$\log_2 3\cdot\log_3 48-\log_2 7\cdot\log_7 6$`,
        sols: [{ id: 'E94.a', kind: 'L3', label: r`שינוי בסיס`, answer: r`$3$`, steps: [
          { t: r`$\log_3 48=\dfrac{\log_2 48}{\log_2 3}$, ולכן $\log_2 3\cdot\log_3 48=\log_2 48$. באותו אופן $\log_2 7\cdot\log_7 6=\log_2 6$.`, refs: ['L3.changebase'] },
          { t: r`$\log_2 48-\log_2 6=\log_2 8=3$.`, refs: ['L3.logquot', 'L3.logdef'] },
        ], math: [r`$$\log_2 3\cdot\frac{\log_2 48}{\log_2 3}-\log_2 7\cdot\frac{\log_2 6}{\log_2 7}=\log_2 48-\log_2 6$$`, r`$$=\log_2 8=3$$`] }],
      },
    ],
  },
  {
    id: 'G18',
    lesson: 'L3',
    homework: 'L3',
    title: r`משוואות לוגריתמיות`,
    pdf: EXERCISES_PDF,
    page: 11,
    ex: [
      {
        id: 'E95',
        num: r`7א`,
        prob: r`$\log_x(x^2-6x+12)=2$`,
        sols: [{ id: 'E95.a', kind: 'L3', label: r`מלוג לחזקה`, answer: r`$x=2$`, steps: [
          { t: r`<b>תחום הגדרה:</b> בסיס $0<x\ne1$; ארגומנט $x^2-6x+12>0$ — $\Delta=36-48<0$ והאיבר המוביל חיובי, ולכן תמיד חיובי.`, refs: ['L3.logdomain', 'L1.disc', 'L1.quadineq'] },
          { t: r`לפי ההגדרה $x^2-6x+12=x^2 \Rightarrow -6x+12=0 \Rightarrow x=2$. בתחום.`, refs: ['L3.logtoexp'] },
        ], math: [r`$$0<x\ne1$$`, r`$$x^2-6x+12=x^2 \;\Rightarrow\; x=2$$`] }],
      },
      {
        id: 'E96',
        num: r`7ב`,
        prob: r`$\log_5(\log_2 x)=1$`,
        sols: [{ id: 'E96.a', kind: 'L3', label: r`מלוג לחזקה, פעמיים`, answer: r`$x=32$`, steps: [
          { t: r`<b>תחום הגדרה:</b> $x>0$ וגם $\log_2 x>0$.`, refs: ['L3.logdomain'] },
          { t: r`הלוג החיצוני: $\log_2 x=5^1=5$. הפנימי: $x=2^5=32$. $\log_2 32=5>0$, בתחום.`, refs: ['L3.logtoexp'] },
        ], math: [r`$$\log_2 x=5$$`, r`$$x=2^5=32$$`] }],
      },
      {
        id: 'E97',
        num: r`7ג`,
        prob: r`$\dfrac{3}{\log_2 x}+\dfrac{7}{\log_2 x+4}=2$`,
        sols: [{ id: 'E97.a', kind: 'L3', label: r`הצבה $t=\log_2 x$`, answer: r`$x=8$ או $x=\tfrac14$`, steps: [
          { t: r`<b>תחום הגדרה:</b> $x>0$, והמכנים שונים מאפס: $\log_2 x\ne0$ ו־$\log_2 x\ne-4$.`, refs: ['L3.logdomain'] },
          { t: r`מציבים $t=\log_2 x$ ($t\ne0,-4$): $\dfrac3t+\dfrac7{t+4}=2$. כופלים ב־$t(t+4)$: $3(t+4)+7t=2t(t+4)$.`, refs: ['L3.logsubst'] },
          { t: r`$10t+12=2t^2+8t \Rightarrow 2t^2-2t-12=0 \Rightarrow t^2-t-6=0 \Rightarrow (t-3)(t+2)=0$, כלומר $t=3$ או $t=-2$.`, refs: ['L1.sumprod'] },
          { t: r`חוזרים ל־$x$: $t=3$: $x=2^3=8$. $t=-2$: $x=2^{-2}=\tfrac14$. שניהם חיוביים ולא מאפסים מכנה.`, refs: ['L3.logtoexp'] },
        ], math: [r`$$t=\log_2 x:\quad \frac3t+\frac7{t+4}=2$$`, r`$$3(t+4)+7t=2t(t+4) \;\Rightarrow\; t^2-t-6=0$$`, r`$$t=3 \;\Rightarrow\; x=8,\qquad t=-2 \;\Rightarrow\; x=\tfrac14$$`] }],
      },
      {
        id: 'E98',
        num: r`7ד`,
        prob: r`$\log_2 x+\log_2 5=\log_2(x+12)$`,
        sols: [{ id: 'E98.a', kind: 'L3', label: r`איחוד והשוואת ארגומנטים`, answer: r`$x=3$`, steps: [
          { t: r`<b>תחום הגדרה:</b> $x>0$ (ואז גם $x+12>0$).`, refs: ['L3.logdomain'] },
          { t: r`$\log_2(5x)=\log_2(x+12)$, משווים ארגומנטים: $5x=x+12 \Rightarrow x=3$. בתחום.`, refs: ['L3.logprod', 'L3.logeq'] },
        ], math: [r`$$x>0$$`, r`$$\log_2(5x)=\log_2(x+12) \;\Rightarrow\; 5x=x+12 \;\Rightarrow\; x=3$$`] }],
      },
      {
        id: 'E99',
        num: r`7ה`,
        prob: r`$2\log_4(3^x+5)-\log_2(3^{x-1}+7)=1$`,
        sols: [{ id: 'E99.a', kind: 'L3', label: r`שינוי בסיס ואיחוד`, answer: r`$x=3$`, steps: [
          { t: r`<b>תחום הגדרה:</b> $3^x+5>0$ ו־$3^{x-1}+7>0$ תמיד (חזקה חיובית). כל $x$.`, refs: ['L3.logdomain', 'L2.exppos'] },
          { t: r`מעבירים את $\log_4$ לבסיס 2: $\log_4 A=\dfrac{\log_2 A}{\log_2 4}=\tfrac12\log_2 A$, ולכן $2\log_4(3^x+5)=\log_2(3^x+5)$.`, refs: ['L3.changebase'] },
          { t: r`$\log_2(3^x+5)-\log_2(3^{x-1}+7)=1$: חוק המנה, ואז $1=\log_2 2$ ומשווים ארגומנטים: $\dfrac{3^x+5}{3^{x-1}+7}=2$.`, refs: ['L3.logquot', 'L3.numaslog', 'L3.logeq'] },
          { t: r`$3^x+5=2\cdot3^{x-1}+14$. מציבים $t=3^x$, אז $3^{x-1}=\tfrac t3$: $t+5=\tfrac23t+14 \Rightarrow \tfrac13t=9 \Rightarrow t=27$.`, refs: ['L2.subst', 'L2.powrules'] },
          { t: r`$3^x=27=3^3 \Rightarrow x=3$.`, refs: ['L2.samebase'] },
        ], math: [r`$$\log_2(3^x+5)-\log_2(3^{x-1}+7)=1$$`, r`$$\frac{3^x+5}{3^{x-1}+7}=2 \;\Rightarrow\; 3^x+5=2\cdot3^{x-1}+14$$`, r`$$t=3^x:\quad t+5=\tfrac23t+14 \;\Rightarrow\; t=27$$`, r`$$3^x=3^3 \;\Rightarrow\; x=3$$`] }],
      },
      {
        id: 'E100',
        num: r`7ו`,
        prob: r`$\log_2 8x+\log_{4x}16=-4$`,
        sols: [{ id: 'E100.a', kind: 'L3', label: r`שינוי בסיס והצבה`, answer: r`$x=\tfrac18$ או $x=\tfrac1{64}$`, steps: [
          { t: r`<b>תחום הגדרה:</b> $x>0$, והבסיס $4x\ne1$, כלומר $x\ne\tfrac14$.`, refs: ['L3.logdomain'] },
          { t: r`הכול לבסיס 2: $\log_2 8x=\log_2 8+\log_2 x=3+\log_2 x$, ו־$\log_{4x}16=\dfrac{\log_2 16}{\log_2 4x}=\dfrac{4}{2+\log_2 x}$.`, refs: ['L3.logprod', 'L3.changebase'] },
          { t: r`מציבים $t=\log_2 x$ ($t\ne-2$): $3+t+\dfrac4{t+2}=-4$. כופלים ב־$t+2$: $(t+7)(t+2)+4=0 \Rightarrow t^2+9t+18=0 \Rightarrow (t+3)(t+6)=0$.`, refs: ['L3.logsubst', 'L1.sumprod'] },
          { t: r`$t=-3$: $x=2^{-3}=\tfrac18$. $t=-6$: $x=2^{-6}=\tfrac1{64}$. שניהם חיוביים ושונים מ־$\tfrac14$.`, refs: ['L3.logtoexp'] },
        ], math: [r`$$3+\log_2 x+\frac{4}{2+\log_2 x}=-4$$`, r`$$t=\log_2 x:\quad (t+7)(t+2)+4=0 \;\Rightarrow\; t^2+9t+18=0$$`, r`$$t=-3 \;\Rightarrow\; x=\tfrac18,\qquad t=-6 \;\Rightarrow\; x=\tfrac1{64}$$`] }],
      },
      {
        id: 'E101',
        num: r`7ז`,
        prob: r`$\left(\dfrac{x^2}{8}\right)^{\log_2\frac{16}{x}}=\dfrac{256}{x^3}$`,
        sols: [{ id: 'E101.a', kind: 'L3', label: r`לוג משני האגפים והצבה`, answer: r`$x=4$ או $x=32$`, steps: [
          { t: r`<b>תחום הגדרה:</b> $x>0$.`, refs: ['L3.logdomain'] },
          { t: r`הנעלם בבסיס ובמעריך — לוקחים $\log_2$ משני האגפים, והמעריך יורד קדימה: $\log_2\dfrac{16}{x}\cdot\log_2\dfrac{x^2}{8}=\log_2\dfrac{256}{x^3}$.`, refs: ['L3.takelog', 'L3.logpow'] },
          { t: r`מציבים $t=\log_2 x$: $\log_2\dfrac{16}x=4-t$, $\log_2\dfrac{x^2}8=2t-3$, $\log_2\dfrac{256}{x^3}=8-3t$.`, refs: ['L3.logsubst', 'L3.logquot', 'L3.logpow'] },
          { t: r`$(4-t)(2t-3)=8-3t \Rightarrow -2t^2+11t-12=8-3t \Rightarrow t^2-7t+10=0 \Rightarrow (t-2)(t-5)=0$.`, refs: ['L1.sumprod'] },
          { t: r`$t=2$: $x=4$. $t=5$: $x=32$. שניהם בתחום.`, refs: ['L3.logtoexp'] },
        ], math: [r`$$\log_2\tfrac{16}{x}\cdot\log_2\tfrac{x^2}{8}=\log_2\tfrac{256}{x^3}$$`, r`$$t=\log_2 x:\quad (4-t)(2t-3)=8-3t$$`, r`$$t^2-7t+10=0 \;\Rightarrow\; t=2,\ 5$$`, r`$$x=4,\qquad x=32$$`] }],
      },
      {
        id: 'E102',
        num: r`7ח`,
        prob: r`$x^{\log_4 2x}=4^{2-3\log_4 x}$`,
        sols: [{ id: 'E102.a', kind: 'L3', label: r`לוג משני האגפים והצבה`, answer: r`$x=2$ או $x=\tfrac1{256}$`, steps: [
          { t: r`<b>תחום הגדרה:</b> $x>0$.`, refs: ['L3.logdomain'] },
          { t: r`לוקחים $\log_4$ משני האגפים: $\log_4 2x\cdot\log_4 x=2-3\log_4 x$ (מימין $\log_4 4^{\,c}=c$).`, refs: ['L3.takelog', 'L3.logpow', 'L3.logdef'] },
          { t: r`מציבים $t=\log_4 x$, ו־$\log_4 2x=\log_4 2+t=\tfrac12+t$ (כי $4^{1/2}=2$): $\left(\tfrac12+t\right)t=2-3t$.`, refs: ['L3.logsubst', 'L3.logprod'] },
          { t: r`$t^2+\tfrac72t-2=0 \Rightarrow 2t^2+7t-4=0 \Rightarrow t=\dfrac{-7\pm\sqrt{49+32}}{4}=\dfrac{-7\pm9}{4}$, כלומר $t=\tfrac12$ או $t=-4$.`, refs: ['H.quad'] },
          { t: r`$t=\tfrac12$: $x=4^{1/2}=2$. $t=-4$: $x=4^{-4}=\tfrac1{256}$. שניהם חיוביים.`, refs: ['L3.logtoexp'] },
        ], math: [r`$$\log_4 2x\cdot\log_4 x=2-3\log_4 x$$`, r`$$t=\log_4 x:\quad \left(\tfrac12+t\right)t=2-3t \;\Rightarrow\; 2t^2+7t-4=0$$`, r`$$t=\tfrac12 \;\Rightarrow\; x=2,\qquad t=-4 \;\Rightarrow\; x=\tfrac1{256}$$`] }],
      },
    ],
  },
  {
    id: 'G19',
    lesson: 'L3',
    homework: 'L3',
    title: r`אי־שוויונים לוגריתמיים`,
    pdf: EXERCISES_PDF,
    page: 12,
    ex: [
      {
        id: 'E103',
        num: r`8א`,
        prob: r`$\log_5(2x-7)>\log_5(x+2)$`,
        sols: [{ id: 'E103.a', kind: 'L3', label: r`שרשרת`, graph: {
              x: [0, 14],
              marks: [
                { from: 3.5, to: Infinity, label: r`x>\tfrac72`, tone: 'a' },
                { from: 9, to: Infinity, label: r`2x-7>x+2`, tone: 'b' },
                { from: 9, to: Infinity, label: r`x>9` },
              ],
            }, answer: r`$x>9$`, steps: [
          { t: r`בסיס $5>1$, הכיוון נשמר, והארגומנט הקטן חיובי: $2x-7>x+2>0$.`, refs: ['L3.chain'] },
          { t: r`$2x-7>x+2 \Rightarrow x>9$; $x+2>0 \Rightarrow x>-2$. החיתוך: $x>9$.`, refs: ['L1.andor'] },
        ], math: [r`$$2x-7>x+2>0$$`, r`$$x>9,\quad x>-2$$`, r`$$x>9$$`] }],
      },
      {
        id: 'E104',
        num: r`8ב`,
        prob: r`$\log_7(x^2-1)>\log_7(2x+14)$`,
        sols: [{ id: 'E104.a', kind: 'L3', label: r`שרשרת`, graph: {
              x: [-10, 8],
              marks: [
                { from: -7, to: Infinity, label: r`x>-7`, tone: 'a' },
                { from: -Infinity, to: -3, label: r`x<-3`, tone: 'b' },
                { from: 5, to: Infinity, label: r`x>5`, tone: 'b' },
                { from: -7, to: -3, label: r`-7<x<-3` },
                { from: 5, to: Infinity, label: r`x>5` },
              ],
            }, answer: r`$-7<x<-3$ או $x>5$`, steps: [
          { t: r`בסיס $7>1$: $x^2-1>2x+14>0$.`, refs: ['L3.chain'] },
          { t: r`החלק הראשון: $x^2-2x-15>0 \Rightarrow (x-5)(x+3)>0 \Rightarrow x<-3$ או $x>5$.`, refs: ['L1.sumprod', 'L1.quadineq'] },
          { t: r`החלק השני: $2x+14>0 \Rightarrow x>-7$. חיתוך על ציר המספרים: $-7<x<-3$ או $x>5$.`, refs: ['L1.andor'] },
        ], math: [r`$$x^2-1>2x+14>0$$`, r`$$x^2-2x-15>0 \;\Rightarrow\; x<-3\ \text{או}\ x>5$$`, r`$$2x+14>0 \;\Rightarrow\; x>-7$$`, r`<p class="eq">$-7<x<-3$ או $x>5$</p>`] }],
      },
      {
        id: 'E105',
        num: r`8ג`,
        prob: r`$\log_3(8-x)\le 2$`,
        sols: [{ id: 'E105.a', kind: 'L3', label: r`מספר כלוג ושרשרת`, graph: {
              x: [-4, 10],
              marks: [
                { from: -Infinity, to: 8, label: r`8-x>0`, tone: 'a' },
                { from: -1, to: Infinity, label: r`8-x\le 9`, tone: 'b', closed: true },
                { from: -1, to: 8, label: r`-1\le x<8` },
              ],
            }, answer: r`$-1\le x<8$`, steps: [
          { t: r`$2=\log_3 9$, ולכן $\log_3(8-x)\le\log_3 9$.`, refs: ['L3.numaslog'] },
          { t: r`בסיס $3>1$: $0<8-x\le 9$. משמאל $x<8$, מימין $x\ge-1$.`, refs: ['L3.chain'] },
        ], math: [r`$$\log_3(8-x)\le\log_3 9$$`, r`$$0<8-x\le 9$$`, r`$$-1\le x<8$$`] }],
      },
      {
        id: 'E106',
        num: r`8ד`,
        prob: r`$\log_{0.2}(5x-5)>\log_{0.2}(x^2+4)$`,
        sols: [{ id: 'E106.a', kind: 'L3', label: r`שרשרת, בסיס בין 0 ל־1`, graph: {
              x: [-2, 5],
              marks: [
                { from: 1, to: Infinity, label: r`5x-5>0`, tone: 'a' },
                { from: -Infinity, to: Infinity, label: r`x^2-5x+9>0\ \text{תמיד}`, tone: 'b' },
                { from: 1, to: Infinity, label: r`x>1` },
              ],
            }, answer: r`$x>1$`, steps: [
          { t: r`בסיס $0<0.2<1$ — הופכים כיוון, והארגומנט הקטן חיובי: $0<5x-5<x^2+4$.`, refs: ['L3.chain', 'L3.loglt1'] },
          { t: r`משמאל: $x>1$. מימין: $x^2-5x+9>0$, $\Delta=25-36<0$ והאיבר המוביל חיובי — נכון לכל $x$.`, refs: ['L1.disc', 'L1.quadineq'] },
        ], math: [r`$$0<5x-5<x^2+4$$`, r`$$x>1,\qquad x^2-5x+9>0\ \text{תמיד}$$`, r`$$x>1$$`] }],
      },
      {
        id: 'E107',
        num: r`8ה`,
        prob: r`$\log_x(3x)>\log_x(2x+3)$`,
        sols: [{ id: 'E107.a', kind: 'L3', label: r`בסיס תלוי ב־$x$ — מקרים`, graph: {
              x: [-1, 6],
              marks: [
                { from: 0, to: 1, label: r`0<x<1:\ \text{הופך}`, tone: 'a' },
                { from: 1, to: Infinity, label: r`x>1:\ \text{נשמר}`, tone: 'b' },
                { from: 0, to: 1, label: r`0<x<1` },
                { from: 3, to: Infinity, label: r`x>3` },
                { from: -Infinity, to: 0, tone: 'out' },
                { from: 1, to: 3, tone: 'out' },
              ],
            }, answer: r`$0<x<1$ או $x>3$`, steps: [
          { t: r`<b>תחום הגדרה:</b> בסיס $0<x\ne1$; ארגומנטים $3x>0$ ו־$2x+3>0$ — מתקיימים כש־$x>0$.`, refs: ['L3.logdomain', 'L3.expvarbase'] },
          { t: r`<b>מקרה I — $x>1$:</b> הפונקציה עולה, הכיוון נשמר: $3x>2x+3 \Rightarrow x>3$. עם $x>1$: $x>3$.`, refs: ['L3.loggt1', 'L3.logineq'] },
          { t: r`<b>מקרה II — $0<x<1$:</b> הפונקציה יורדת, הופכים: $3x<2x+3 \Rightarrow x<3$. עם $0<x<1$: $0<x<1$.`, refs: ['L3.loglt1', 'L3.logineq'] },
          { t: r`מאחדים את המקרים (בסיס 1 אינו בתחום).`, refs: ['L1.andor'] },
        ], math: [r`$$0<x\ne1$$`, r`$$x>1:\quad 3x>2x+3 \;\Rightarrow\; x>3$$`, r`$$0<x<1:\quad 3x<2x+3 \;\Rightarrow\; 0<x<1$$`, r`<p class="eq">$0<x<1$ או $x>3$</p>`] },
        { id: 'E107.b', kind: 'L5', addedAfter: 'L5', label: r`כמו בשיעור 5: תחום, שני מקרים, איחוד`, graph: {
              x: [-1, 5],
              marks: [
                { from: 1, to: Infinity, label: r`x>1`, tone: 'b' },
                { from: 3, to: Infinity, label: r`3x>2x+3`, tone: 'a' },
                { from: 0, to: 1, label: r`0<x<1`, tone: 'b' },
                { from: -Infinity, to: 3, label: r`3x<2x+3`, tone: 'a' },
                { from: 0, to: 1, label: r`0<x<1` },
                { from: 3, to: Infinity, label: r`x>3` },
              ],
            }, answer: r`$0<x<1$ או $x>3$`, steps: [
          { t: r`<b>תחום הגדרה:</b> שלושה תנאים זה מעל זה על ציר המספרים: הבסיס $0<x\ne1$, והארגומנטים $3x>0$ ו־$2x+3>0$, כלומר $x>0$ ו־$x>-\tfrac32$. החלק המשותף: $0<x\ne1$.`, refs: ['L5.logvarbase', 'L3.logdomain'] },
          { t: r`<b>מקרה I, $x>1$:</b> הלוגריתם עולה, $3x>2x+3\Rightarrow x>3$. חותכים עם תנאי המקרה $x>1$: $x>3$.`, refs: ['L5.logvarbase', 'L3.loggt1'] },
          { t: r`<b>מקרה II, $0<x<1$:</b> הלוגריתם יורד, הופכים כיוון: $3x<2x+3\Rightarrow x<3$. חותכים עם $0<x<1$: כל הקטע $0<x<1$.`, refs: ['L5.logvarbase', 'L3.loglt1'] },
          { t: r`מאחדים את שני המקרים ב"או".`, refs: ['L1.andor'], why: r`המורה פתר את התרגיל הזה בכיתה בסוף שיעור 5, בדיוק בדרך הזאת.` },
        ], math: [r`$$0<x\ne1,\quad 3x>0,\quad 2x+3>0\;\Rightarrow\;0<x\ne1$$`, r`$$x>1:\quad 3x>2x+3\;\Rightarrow\;x>3$$`, r`$$0<x<1:\quad 3x<2x+3\;\Rightarrow\;x<3\;\Rightarrow\;0<x<1$$`, r`$$0<x<1\ \text{או}\ x>3$$`] }],
      },
    ],
  },
  {
    id: 'G20',
    lesson: 'L4',
    homework: 'L4',
    title: r`מעגל היחידה`,
    pdf: EXERCISES_PDF,
    page: 13,
    ex: [
      {
        id: 'E138', num: r`1`, prob: r`מהו אורך רדיוס המעגל?`, graph: UNIT_CIRCLE_FIGURE,
        sols: [{ id: 'E138.a', kind: 'L4', label: r`מעגל היחידה`, answer: r`$1$: הרדיוס הוא $OD=OA=1$`, steps: [
          { t: r`המעגל חותך את ציר $x$ בנקודה $D=(1,0)$ ואת ציר $y$ בנקודה $(0,1)$, ולכן המרחק מהמרכז $O$ לכל נקודה עליו הוא $1$: $r=OD=OA=1$.`, refs: ['L4.unitcircle'] },
        ], math: [r`$$r=OD=OA=1$$`] }],
      },
      {
        id: 'E139', num: r`2`, prob: r`איך מכונה המעגל?`, graph: UNIT_CIRCLE_FIGURE,
        sols: [{ id: 'E139.a', kind: 'L4', label: r`מעגל היחידה`, answer: r`מעגל היחידה — מעגל שמרכזו בראשית ורדיוסו $1$, משוואתו $x^2+y^2=1$`, steps: [
          { t: r`מעגל שמרכזו בראשית הצירים $O$ ורדיוסו $1$ נקרא <b>מעגל היחידה</b>. משוואתו $x^2+y^2=1$, ועליו מגדירים את הפונקציות הטריגונומטריות לכל זווית.`, refs: ['L4.unitcircle'] },
        ], math: [r`$$x^2+y^2=1$$`] }],
      },
      {
        id: 'E140', num: r`3`, prob: r`איזה קטע שווה ל־$\sin\alpha$?`, graph: UNIT_CIRCLE_FIGURE,
        sols: [{ id: 'E140.a', kind: 'L4', label: r`מול חלקי יתר`, answer: r`$\sin\alpha=AC$ — שיעור ה־$y$ של $A$`, steps: [
          { t: r`במשולש $OAC$ הזווית $C$ ישרה ($AC$ מאונך לציר $x$), היתר הוא הרדיוס $OA=1$, והניצב שמול $\alpha$ הוא $AC$: $\sin\alpha=\dfrac{AC}{OA}=\dfrac{AC}{1}=AC$.`, refs: ['L4.rightdef'] },
          { t: r`זהו בדיוק שיעור ה־$y$ של הנקודה $A=(\cos\alpha,\sin\alpha)$ על מעגל היחידה.`, refs: ['L4.unitcircle'] },
        ], math: [r`$$\sin\alpha=\frac{AC}{OA}=\frac{AC}{1}=AC$$`] }],
      },
      {
        id: 'E141', num: r`4`, prob: r`איזה קטע שווה ל־$\cos\alpha$?`, graph: UNIT_CIRCLE_FIGURE,
        sols: [{ id: 'E141.a', kind: 'L4', label: r`ליד חלקי יתר`, answer: r`$\cos\alpha=OC$ — שיעור ה־$x$ של $A$`, steps: [
          { t: r`באותו משולש $OAC$ הניצב שליד $\alpha$ הוא $OC$ והיתר $OA=1$: $\cos\alpha=\dfrac{OC}{OA}=OC$.`, refs: ['L4.rightdef'] },
          { t: r`זהו שיעור ה־$x$ של הנקודה $A=(\cos\alpha,\sin\alpha)$: $C$ היא ההיטל של $A$ על ציר $x$.`, refs: ['L4.unitcircle'] },
        ], math: [r`$$\cos\alpha=\frac{OC}{OA}=\frac{OC}{1}=OC$$`] }],
      },
      {
        id: 'E142', num: r`5`, prob: r`איזה קטע שווה ל־$\tan\alpha$?`, graph: UNIT_CIRCLE_FIGURE,
        sols: [{ id: 'E142.a', kind: 'L4', label: r`הגובה על המשיק`, answer: r`$\tan\alpha=BD$ — הגובה של נקודת החיתוך של הקרן עם המשיק $x=1$`, steps: [
          { t: r`הישר $BD$ הוא המשיק למעגל בנקודה $D=(1,0)$, ולכן הוא מאונך לציר $x$: במשולש $OBD$ הזווית $D$ ישרה, הניצב שליד $\alpha$ הוא $OD=1$ והניצב שמול $\alpha$ הוא $BD$. לכן $\tan\alpha=\dfrac{BD}{OD}=\dfrac{BD}{1}=BD$.`, refs: ['L4.rightdef', 'L4.tanperiod'] },
          { t: r`בדיקה דרך המשולש הקטן: $\tan\alpha=\dfrac{AC}{OC}=\dfrac{\sin\alpha}{\cos\alpha}$ — אותו יחס, כי המשולשים $OAC$ ו־$OBD$ דומים.`, refs: ['L4.tanratio'], why: r`הטנגנס הוא יחס, ולכן אפשר לקרוא אותו מכל משולש ישר־זווית עם הזווית $\alpha$; על המשיק $x=1$ הניצב ליד הוא $1$ והיחס הופך לאורך הקטע עצמו.` },
        ], math: [r`$$\tan\alpha=\frac{BD}{OD}=\frac{BD}{1}=BD$$`, r`$$\tan\alpha=\frac{AC}{OC}=\frac{\sin\alpha}{\cos\alpha}$$`] }],
      },
    ],
  },
  {
    id: 'G21',
    lesson: 'L4',
    homework: 'L4',
    title: r`הפוך מעלות לרדיאנים`,
    pdf: EXERCISES_PDF,
    page: 15,
    ex: [
      {
        id: 'E143', num: r`1`,
        prob: r`$15^\circ,\ 30^\circ,\ 45^\circ,\ 75^\circ,\ 150^\circ,\ 180^\circ,\ 210^\circ,\ 300^\circ,\ 450^\circ,\ 720^\circ,\ 2160^\circ,\ -40^\circ,\ -120^\circ,\ -135^\circ,\ -315^\circ$`,
        sols: [{ id: 'E143.a', kind: 'L4', label: r`כפל ב־$\tfrac{\pi}{180}$`,
          answer: r`$15^\circ=\tfrac{\pi}{12},\ 30^\circ=\tfrac{\pi}{6},\ 45^\circ=\tfrac{\pi}{4},\ 75^\circ=\tfrac{5\pi}{12},\ 150^\circ=\tfrac{5\pi}{6},\ 180^\circ=\pi,\ 210^\circ=\tfrac{7\pi}{6},\ 300^\circ=\tfrac{5\pi}{3},\ 450^\circ=\tfrac{5\pi}{2},\ 720^\circ=4\pi,\ 2160^\circ=12\pi,\ -40^\circ=-\tfrac{2\pi}{9},\ -120^\circ=-\tfrac{2\pi}{3},\ -135^\circ=-\tfrac{3\pi}{4},\ -315^\circ=-\tfrac{7\pi}{4}$`,
          steps: [
            { t: r`$180^\circ=\pi$, ולכן כופלים כל זווית ב־$\tfrac{\pi}{180}$ ומצמצמים את השבר. $15^\circ=\tfrac{15\pi}{180}=\tfrac{\pi}{12}$, $30^\circ=\tfrac{\pi}{6}$, $45^\circ=\tfrac{\pi}{4}$, $75^\circ=5\cdot15^\circ=\tfrac{5\pi}{12}$.`, refs: ['L4.radians'] },
            { t: r`נוח לכתוב זווית כמכפלה של זווית שכבר יודעים: $150^\circ=5\cdot30^\circ=\tfrac{5\pi}{6}$, $180^\circ=\pi$, $210^\circ=7\cdot30^\circ=\tfrac{7\pi}{6}$, $300^\circ=5\cdot60^\circ=\tfrac{5\pi}{3}$, $450^\circ=\tfrac{450\pi}{180}=\tfrac{5\pi}{2}$, $720^\circ=4\cdot180^\circ=4\pi$, $2160^\circ=12\cdot180^\circ=12\pi$.`, refs: ['L4.radians', 'L4.table'] },
            { t: r`זווית שלילית נשארת שלילית, הסימן לא משתנה: $-40^\circ=-\tfrac{40\pi}{180}=-\tfrac{2\pi}{9}$, $-120^\circ=-\tfrac{2\pi}{3}$, $-135^\circ=-3\cdot45^\circ=-\tfrac{3\pi}{4}$, $-315^\circ=-7\cdot45^\circ=-\tfrac{7\pi}{4}$.`, refs: ['L4.radians'] },
          ],
          math: [
            r`$$15^\circ=\frac{15\pi}{180}=\frac{\pi}{12},\quad 30^\circ=\frac{\pi}{6},\quad 45^\circ=\frac{\pi}{4},\quad 75^\circ=\frac{5\pi}{12}$$`,
            r`$$150^\circ=\frac{5\pi}{6},\quad 180^\circ=\pi,\quad 210^\circ=\frac{7\pi}{6},\quad 300^\circ=\frac{5\pi}{3}$$`,
            r`$$450^\circ=\frac{5\pi}{2},\quad 720^\circ=4\pi,\quad 2160^\circ=12\pi$$`,
            r`$$-40^\circ=-\frac{2\pi}{9},\quad -120^\circ=-\frac{2\pi}{3},\quad -135^\circ=-\frac{3\pi}{4},\quad -315^\circ=-\frac{7\pi}{4}$$`,
          ] }],
      },
    ],
  },
  {
    id: 'G22',
    lesson: 'L4',
    homework: 'L4',
    title: r`הפוך רדיאנים למעלות`,
    pdf: EXERCISES_PDF,
    page: 15,
    ex: [
      {
        id: 'E144', num: r`2`,
        prob: r`$\tfrac16\pi,\ \tfrac56\pi,\ \tfrac54\pi,\ \tfrac76\pi,\ \tfrac{13}6\pi,\ \tfrac7{12}\pi,\ \tfrac{11}4\pi,\ -\tfrac23\pi,\ -\tfrac74\pi,\ -\tfrac52\pi,\ -\tfrac{17}{12}\pi$`,
        sols: [{ id: 'E144.a', kind: 'L4', label: r`מציבים $\pi=180^\circ$`,
          answer: r`$\tfrac{\pi}{6}=30^\circ,\ \tfrac{5\pi}{6}=150^\circ,\ \tfrac{5\pi}{4}=225^\circ,\ \tfrac{7\pi}{6}=210^\circ,\ \tfrac{13\pi}{6}=390^\circ,\ \tfrac{7\pi}{12}=105^\circ,\ \tfrac{11\pi}{4}=495^\circ,\ -\tfrac{2\pi}{3}=-120^\circ,\ -\tfrac{7\pi}{4}=-315^\circ,\ -\tfrac{5\pi}{2}=-450^\circ,\ -\tfrac{17\pi}{12}=-255^\circ$`,
          steps: [
            { t: r`מציבים $\pi=180^\circ$: $\tfrac{\pi}{6}=\tfrac{180^\circ}{6}=30^\circ$, $\tfrac{5\pi}{6}=5\cdot30^\circ=150^\circ$, $\tfrac{5\pi}{4}=5\cdot45^\circ=225^\circ$, $\tfrac{7\pi}{6}=7\cdot30^\circ=210^\circ$.`, refs: ['L4.radians'] },
            { t: r`$\tfrac{13\pi}{6}=13\cdot30^\circ=390^\circ$, $\tfrac{7\pi}{12}=7\cdot15^\circ=105^\circ$, $\tfrac{11\pi}{4}=11\cdot45^\circ=495^\circ$.`, refs: ['L4.radians'], why: r`$\tfrac{\pi}{12}=15^\circ$, כי $180:12=15$. זווית גדולה מ־$360^\circ$ נשארת כפי שהיא — רק מתרגמים יחידות.` },
            { t: r`זוויות שליליות: $-\tfrac{2\pi}{3}=-2\cdot60^\circ=-120^\circ$, $-\tfrac{7\pi}{4}=-7\cdot45^\circ=-315^\circ$, $-\tfrac{5\pi}{2}=-5\cdot90^\circ=-450^\circ$, $-\tfrac{17\pi}{12}=-17\cdot15^\circ=-255^\circ$.`, refs: ['L4.radians'] },
          ],
          math: [
            r`$$\frac{\pi}{6}=30^\circ,\quad \frac{5\pi}{6}=150^\circ,\quad \frac{5\pi}{4}=225^\circ,\quad \frac{7\pi}{6}=210^\circ$$`,
            r`$$\frac{13\pi}{6}=390^\circ,\quad \frac{7\pi}{12}=105^\circ,\quad \frac{11\pi}{4}=495^\circ$$`,
            r`$$-\frac{2\pi}{3}=-120^\circ,\quad -\frac{7\pi}{4}=-315^\circ,\quad -\frac{5\pi}{2}=-450^\circ,\quad -\frac{17\pi}{12}=-255^\circ$$`,
          ] }],
      },
    ],
  },
  {
    id: 'G23',
    lesson: 'L4',
    homework: 'L4',
    title: r`הוכח`,
    pdf: EXERCISES_PDF,
    page: 15,
    ex: [
      {
        id: 'E145', num: r`3`, prob: r`$\cos315^\circ\cdot\cos300^\circ=\cos240^\circ\cdot\cos225^\circ$`,
        sols: [{ id: 'E145.a', kind: 'L4', label: r`לזווית חדה ולטבלה`, answer: r`הזהות נכונה: שני האגפים שווים $\tfrac{\sqrt2}{4}$`, steps: [
          { t: r`אגף שמאל — שתי הזוויות ברבע הרביעי, שם הקוסינוס חיובי: $315^\circ=360^\circ-45^\circ$, ולכן $\cos315^\circ=\cos45^\circ=\tfrac{\sqrt2}{2}$; $300^\circ=360^\circ-60^\circ$, ולכן $\cos300^\circ=\cos60^\circ=\tfrac12$.`, refs: ['L4.negangle', 'L4.quadsign', 'L4.table'] },
          { t: r`אגף ימין — שתי הזוויות ברבע השלישי, שם הקוסינוס שלילי: $240^\circ=180^\circ+60^\circ$, ולכן $\cos240^\circ=-\cos60^\circ=-\tfrac12$; $225^\circ=180^\circ+45^\circ$, ולכן $\cos225^\circ=-\cos45^\circ=-\tfrac{\sqrt2}{2}$.`, refs: ['L4.halfturn', 'L4.quadsign', 'L4.table'] },
          { t: r`מכפילים: שמאל $\tfrac{\sqrt2}{2}\cdot\tfrac12=\tfrac{\sqrt2}{4}$, ימין $\left(-\tfrac12\right)\cdot\left(-\tfrac{\sqrt2}{2}\right)=\tfrac{\sqrt2}{4}$. האגפים שווים.`, refs: [], why: r`מינוס כפול מינוס נותן פלוס, ולכן שתי המכפלות חיוביות ושוות.` },
        ], math: [
          r`$$\cos315^\circ=\cos(360^\circ-45^\circ)=\cos45^\circ=\frac{\sqrt2}{2},\qquad \cos300^\circ=\cos60^\circ=\frac12$$`,
          r`$$\cos240^\circ=\cos(180^\circ+60^\circ)=-\frac12,\qquad \cos225^\circ=\cos(180^\circ+45^\circ)=-\frac{\sqrt2}{2}$$`,
          r`$$\frac{\sqrt2}{2}\cdot\frac12=\frac{\sqrt2}{4}=\left(-\frac12\right)\left(-\frac{\sqrt2}{2}\right)$$`,
        ] }],
      },
      {
        id: 'E146', num: r`4`, prob: r`$5\tan30^\circ+\tfrac23\sin240^\circ+\tfrac23\cos150^\circ=\sqrt3$`,
        sols: [{ id: 'E146.a', kind: 'L4', label: r`לזווית חדה ולטבלה`, answer: r`הזהות נכונה: $\tfrac{5\sqrt3}{3}-\tfrac{\sqrt3}{3}-\tfrac{\sqrt3}{3}=\sqrt3$`, steps: [
          { t: r`מהטבלה $\tan30^\circ=\tfrac1{\sqrt3}=\tfrac{\sqrt3}{3}$, ולכן $5\tan30^\circ=\tfrac{5\sqrt3}{3}$.`, refs: ['L4.table'] },
          { t: r`$240^\circ=180^\circ+60^\circ$ ברבע השלישי, הסינוס שלילי: $\sin240^\circ=-\sin60^\circ=-\tfrac{\sqrt3}{2}$, ולכן $\tfrac23\sin240^\circ=\tfrac23\cdot\left(-\tfrac{\sqrt3}{2}\right)=-\tfrac{\sqrt3}{3}$.`, refs: ['L4.halfturn', 'L4.quadsign', 'L4.table'] },
          { t: r`$150^\circ=180^\circ-30^\circ$ ברבע השני, הקוסינוס שלילי: $\cos150^\circ=-\cos30^\circ=-\tfrac{\sqrt3}{2}$, ולכן $\tfrac23\cos150^\circ=-\tfrac{\sqrt3}{3}$.`, refs: ['L4.supp', 'L4.quadsign', 'L4.table'] },
          { t: r`מחברים: $\tfrac{5\sqrt3}{3}-\tfrac{\sqrt3}{3}-\tfrac{\sqrt3}{3}=\tfrac{3\sqrt3}{3}=\sqrt3$.`, refs: [] },
        ], math: [
          r`$$5\tan30^\circ=5\cdot\frac{\sqrt3}{3}=\frac{5\sqrt3}{3}$$`,
          r`$$\frac23\sin240^\circ=\frac23\cdot\left(-\frac{\sqrt3}{2}\right)=-\frac{\sqrt3}{3},\qquad \frac23\cos150^\circ=\frac23\cdot\left(-\frac{\sqrt3}{2}\right)=-\frac{\sqrt3}{3}$$`,
          r`$$\frac{5\sqrt3}{3}-\frac{\sqrt3}{3}-\frac{\sqrt3}{3}=\frac{3\sqrt3}{3}=\sqrt3$$`,
        ] }],
      },
    ],
  },
  {
    id: 'G24',
    lesson: 'L4',
    homework: 'L4',
    title: r`חשב את ערכי הפונקציות הטריגונומטריות האחרות, אם נתון`,
    pdf: EXERCISES_PDF,
    page: 15,
    ex: [
      {
        id: 'E147', num: r`5`, prob: r`$\sin\alpha=-\tfrac{8}{17}$, $\ 180^\circ<\alpha<270^\circ$`,
        sols: [{ id: 'E147.a', kind: 'L4', label: r`מסינוס דרך הזהות הפיתגורית`, answer: r`$\cos\alpha=-\tfrac{15}{17},\quad \tan\alpha=\tfrac{8}{15},\quad \cot\alpha=\tfrac{15}{8}$`, steps: [
          { t: r`מהזהות הפיתגורית: $\cos^2\alpha=1-\sin^2\alpha=1-\tfrac{64}{289}=\tfrac{225}{289}$, ולכן $\cos\alpha=\pm\tfrac{15}{17}$.`, refs: ['L4.pyth', 'L4.findothers'] },
          { t: r`הזווית ברבע השלישי, ושם הקוסינוס שלילי: $\cos\alpha=-\tfrac{15}{17}$.`, refs: ['L4.quadsign'] },
          { t: r`$\tan\alpha=\dfrac{\sin\alpha}{\cos\alpha}=\dfrac{-\frac{8}{17}}{-\frac{15}{17}}=\tfrac{8}{15}$ (חיובי, כמו שצריך ברבע השלישי), ו־$\cot\alpha=\dfrac1{\tan\alpha}=\tfrac{15}{8}$.`, refs: ['L4.tanratio', 'H.cotinv'] },
        ], math: [
          r`$$\cos^2\alpha=1-\left(-\frac{8}{17}\right)^2=\frac{225}{289}\;\Rightarrow\;\cos\alpha=\pm\frac{15}{17}$$`,
          r`$$180^\circ<\alpha<270^\circ\;\Rightarrow\;\cos\alpha=-\frac{15}{17}$$`,
          r`$$\tan\alpha=\frac{-\frac{8}{17}}{-\frac{15}{17}}=\frac{8}{15},\qquad \cot\alpha=\frac{15}{8}$$`,
        ] }],
      },
      {
        id: 'E148', num: r`6`, prob: r`$\tan\alpha=-3$, $\ 270^\circ<\alpha<360^\circ$`,
        sols: [{ id: 'E148.a', kind: 'L4', label: r`מטנגנס דרך $1+\tan^2$`, answer: r`$\cos\alpha=\tfrac1{\sqrt{10}}=\tfrac{\sqrt{10}}{10},\quad \sin\alpha=-\tfrac3{\sqrt{10}}=-\tfrac{3\sqrt{10}}{10},\quad \cot\alpha=-\tfrac13$`, steps: [
          { t: r`מטנגנס לקוסינוס: $1+\tan^2\alpha=\dfrac1{\cos^2\alpha}$, כלומר $1+9=10=\dfrac1{\cos^2\alpha}$, ולכן $\cos^2\alpha=\tfrac1{10}$ ו־$\cos\alpha=\pm\tfrac1{\sqrt{10}}$.`, refs: ['L4.tansq', 'L4.findothers'] },
          { t: r`הזווית ברבע הרביעי, ושם הקוסינוס חיובי: $\cos\alpha=\tfrac1{\sqrt{10}}=\tfrac{\sqrt{10}}{10}$.`, refs: ['L4.quadsign'] },
          { t: r`הסינוס מהטנגנס: $\sin\alpha=\cos\alpha\cdot\tan\alpha=\tfrac1{\sqrt{10}}\cdot(-3)=-\tfrac{3}{\sqrt{10}}=-\tfrac{3\sqrt{10}}{10}$ (שלילי ברבע הרביעי, כצפוי). $\cot\alpha=\dfrac1{\tan\alpha}=-\tfrac13$.`, refs: ['L4.findothers', 'L4.tanratio', 'H.cotinv'] },
        ], math: [
          r`$$1+(-3)^2=\frac1{\cos^2\alpha}\;\Rightarrow\;\cos^2\alpha=\frac1{10}\;\Rightarrow\;\cos\alpha=\pm\frac1{\sqrt{10}}$$`,
          r`$$270^\circ<\alpha<360^\circ\;\Rightarrow\;\cos\alpha=\frac1{\sqrt{10}}=\frac{\sqrt{10}}{10}$$`,
          r`$$\sin\alpha=\cos\alpha\tan\alpha=-\frac{3}{\sqrt{10}}=-\frac{3\sqrt{10}}{10},\qquad \cot\alpha=\frac1{-3}=-\frac13$$`,
        ] }],
      },
    ],
  },
  {
    id: 'G25',
    lesson: 'L4',
    homework: 'L4',
    title: r`הוכח את הזהויות הבאות`,
    pdf: EXERCISES_PDF,
    page: 15,
    ex: [
      {
        id: 'E149', num: r`7`, prob: r`$(1+\tan^2\alpha)\cdot(1-\sin^2\alpha)=1$`,
        sols: [{ id: 'E149.a', kind: 'L4', label: r`$1+\tan^2$ והפיתגורית`, answer: r`הזהות נכונה: $\tfrac1{\cos^2\alpha}\cdot\cos^2\alpha=1$`, steps: [
          { t: r`הגורם הראשון: $1+\tan^2\alpha=\dfrac1{\cos^2\alpha}$.`, refs: ['L4.tansq', 'H.tansq'] },
          { t: r`הגורם השני: $1-\sin^2\alpha=\cos^2\alpha$ מהזהות הפיתגורית.`, refs: ['L4.pyth'] },
          { t: r`המכפלה: $\dfrac1{\cos^2\alpha}\cdot\cos^2\alpha=1$, וזה אגף ימין.`, refs: [] },
        ], math: [r`$$(1+\tan^2\alpha)(1-\sin^2\alpha)=\frac1{\cos^2\alpha}\cdot\cos^2\alpha=1$$`] }],
      },
      {
        id: 'E150', num: r`8`, prob: r`$\cos^4\alpha-\sin^4\alpha=\cos^2\alpha-\sin^2\alpha$`,
        sols: [{ id: 'E150.a', kind: 'L4', label: r`הפרש ריבועים`, answer: r`הזהות נכונה: $(\cos^2\alpha-\sin^2\alpha)\cdot1$`, steps: [
          { t: r`אגף שמאל הוא הפרש ריבועים: $\cos^4\alpha-\sin^4\alpha=(\cos^2\alpha)^2-(\sin^2\alpha)^2=(\cos^2\alpha-\sin^2\alpha)(\cos^2\alpha+\sin^2\alpha)$.`, refs: ['H.diffsq'] },
          { t: r`הגורם השני הוא $1$ לפי הזהות הפיתגורית, ונשאר $\cos^2\alpha-\sin^2\alpha$ — אגף ימין.`, refs: ['L4.pyth'] },
        ], math: [r`$$\cos^4\alpha-\sin^4\alpha=(\cos^2\alpha-\sin^2\alpha)(\cos^2\alpha+\sin^2\alpha)$$`, r`$$=(\cos^2\alpha-\sin^2\alpha)\cdot1=\cos^2\alpha-\sin^2\alpha$$`] }],
      },
      {
        id: 'E151', num: r`9`, prob: r`$\cos^2\alpha-\cos^2\beta=\sin^2\beta-\sin^2\alpha$`,
        sols: [{ id: 'E151.a', kind: 'L4', label: r`קוסינוס בריבוע לסינוס`, answer: r`הזהות נכונה: $(1-\sin^2\alpha)-(1-\sin^2\beta)=\sin^2\beta-\sin^2\alpha$`, steps: [
          { t: r`מחליפים כל קוסינוס בריבוע לפי הזהות הפיתגורית: $\cos^2\alpha=1-\sin^2\alpha$ ו־$\cos^2\beta=1-\sin^2\beta$.`, refs: ['L4.pyth'] },
          { t: r`$(1-\sin^2\alpha)-(1-\sin^2\beta)=1-\sin^2\alpha-1+\sin^2\beta=\sin^2\beta-\sin^2\alpha$ — אגף ימין.`, refs: [] },
        ], math: [r`$$\cos^2\alpha-\cos^2\beta=(1-\sin^2\alpha)-(1-\sin^2\beta)$$`, r`$$=\sin^2\beta-\sin^2\alpha$$`] }],
      },
      {
        id: 'E152', num: r`10`, prob: r`$\dfrac{\sin\alpha}{1-\cos\alpha}=\dfrac{1+\cos\alpha}{\sin\alpha}$`,
        sols: [{ id: 'E152.a', kind: 'L4', label: r`הרחבה ב־$1+\cos\alpha$`, answer: r`הזהות נכונה: $\tfrac{\sin\alpha(1+\cos\alpha)}{\sin^2\alpha}=\tfrac{1+\cos\alpha}{\sin\alpha}$`, steps: [
          { t: r`מרחיבים את אגף שמאל ב־$1+\cos\alpha$ (מונה ומכנה): $\dfrac{\sin\alpha(1+\cos\alpha)}{(1-\cos\alpha)(1+\cos\alpha)}$.`, refs: [], why: r`המטרה לקבל במכנה הפרש ריבועים $1-\cos^2\alpha$, שהופך לסינוס בריבוע. $1+\cos\alpha\ne0$ בתחום ההגדרה של הזהות (שם $\sin\alpha\ne0$).` },
          { t: r`במכנה: $(1-\cos\alpha)(1+\cos\alpha)=1-\cos^2\alpha=\sin^2\alpha$.`, refs: ['H.diffsq', 'L4.pyth'] },
          { t: r`מצמצמים $\sin\alpha$: $\dfrac{\sin\alpha(1+\cos\alpha)}{\sin^2\alpha}=\dfrac{1+\cos\alpha}{\sin\alpha}$ — אגף ימין.`, refs: [] },
        ], math: [r`$$\frac{\sin\alpha}{1-\cos\alpha}=\frac{\sin\alpha(1+\cos\alpha)}{(1-\cos\alpha)(1+\cos\alpha)}=\frac{\sin\alpha(1+\cos\alpha)}{1-\cos^2\alpha}$$`, r`$$=\frac{\sin\alpha(1+\cos\alpha)}{\sin^2\alpha}=\frac{1+\cos\alpha}{\sin\alpha}$$`] }],
      },
      {
        id: 'E153', num: r`11`, prob: r`$\tan^2\alpha-\sin^2\alpha=\tan^2\alpha\cdot\sin^2\alpha$`,
        sols: [{ id: 'E153.a', kind: 'L4', label: r`טנגנס לסינוס וקוסינוס`, answer: r`הזהות נכונה: $\tfrac{\sin^2\alpha(1-\cos^2\alpha)}{\cos^2\alpha}=\tan^2\alpha\sin^2\alpha$`, steps: [
          { t: r`מחליפים $\tan^2\alpha=\dfrac{\sin^2\alpha}{\cos^2\alpha}$ ומביאים למכנה משותף: $\dfrac{\sin^2\alpha}{\cos^2\alpha}-\sin^2\alpha=\dfrac{\sin^2\alpha-\sin^2\alpha\cos^2\alpha}{\cos^2\alpha}$.`, refs: ['L4.tanratio'] },
          { t: r`מוציאים $\sin^2\alpha$ גורם משותף במונה: $\dfrac{\sin^2\alpha(1-\cos^2\alpha)}{\cos^2\alpha}$, ו־$1-\cos^2\alpha=\sin^2\alpha$.`, refs: ['L4.pyth'] },
          { t: r`$\dfrac{\sin^2\alpha\cdot\sin^2\alpha}{\cos^2\alpha}=\dfrac{\sin^2\alpha}{\cos^2\alpha}\cdot\sin^2\alpha=\tan^2\alpha\cdot\sin^2\alpha$ — אגף ימין.`, refs: ['L4.tanratio'] },
        ], math: [r`$$\tan^2\alpha-\sin^2\alpha=\frac{\sin^2\alpha-\sin^2\alpha\cos^2\alpha}{\cos^2\alpha}=\frac{\sin^2\alpha(1-\cos^2\alpha)}{\cos^2\alpha}$$`, r`$$=\frac{\sin^2\alpha}{\cos^2\alpha}\cdot\sin^2\alpha=\tan^2\alpha\sin^2\alpha$$`] }],
      },
      {
        id: 'E154', num: r`12`, prob: r`$\tan\alpha+\cot\alpha=\dfrac1{\sin\alpha\cos\alpha}$`,
        sols: [{ id: 'E154.a', kind: 'L4', label: r`מכנה משותף`, answer: r`הזהות נכונה: $\tfrac{\sin^2\alpha+\cos^2\alpha}{\sin\alpha\cos\alpha}=\tfrac1{\sin\alpha\cos\alpha}$`, steps: [
          { t: r`כותבים טנגנס וקוטנגנס בסינוס וקוסינוס: $\tan\alpha+\cot\alpha=\dfrac{\sin\alpha}{\cos\alpha}+\dfrac{\cos\alpha}{\sin\alpha}$.`, refs: ['L4.tanratio', 'H.tan'] },
          { t: r`מכנה משותף $\sin\alpha\cos\alpha$: $\dfrac{\sin^2\alpha+\cos^2\alpha}{\sin\alpha\cos\alpha}$.`, refs: [] },
          { t: r`המונה הוא $1$ לפי הזהות הפיתגורית, ומתקבל $\dfrac1{\sin\alpha\cos\alpha}$ — אגף ימין.`, refs: ['L4.pyth'] },
        ], math: [r`$$\tan\alpha+\cot\alpha=\frac{\sin\alpha}{\cos\alpha}+\frac{\cos\alpha}{\sin\alpha}=\frac{\sin^2\alpha+\cos^2\alpha}{\sin\alpha\cos\alpha}=\frac1{\sin\alpha\cos\alpha}$$`] }],
      },
      {
        id: 'E155', num: r`13`, prob: r`$\dfrac{\tan\alpha\cdot\cot\alpha}{\tan\alpha+\cot\alpha}=\sin\alpha\cdot\cos\alpha$`,
        sols: [{ id: 'E155.a', kind: 'L4', label: r`לפי תרגיל 12`, answer: r`הזהות נכונה: $\tfrac{1}{1/(\sin\alpha\cos\alpha)}=\sin\alpha\cos\alpha$`, steps: [
          { t: r`במונה: $\tan\alpha\cdot\cot\alpha=1$, כי הקוטנגנס הופכי לטנגנס.`, refs: ['H.cotinv', 'L4.tanratio'] },
          { t: r`במכנה: $\tan\alpha+\cot\alpha=\dfrac{\sin^2\alpha+\cos^2\alpha}{\sin\alpha\cos\alpha}=\dfrac1{\sin\alpha\cos\alpha}$ (כמו בתרגיל 12).`, refs: ['L4.tanratio', 'L4.pyth'] },
          { t: r`$1$ חלקי $\dfrac1{\sin\alpha\cos\alpha}$ הוא $\sin\alpha\cos\alpha$ — אגף ימין.`, refs: [], why: r`חלוקה בשבר היא כפל בהופכי שלו.` },
        ], math: [r`$$\frac{\tan\alpha\cot\alpha}{\tan\alpha+\cot\alpha}=\frac{1}{\frac{\sin^2\alpha+\cos^2\alpha}{\sin\alpha\cos\alpha}}=\frac{1}{\frac{1}{\sin\alpha\cos\alpha}}=\sin\alpha\cos\alpha$$`] }],
      },
    ],
  },
  {
    id: 'G26',
    lesson: 'L4',
    homework: 'L4',
    title: r`הוכיחו את הזהויות הבאות`,
    pdf: EXERCISES_PDF,
    page: 16,
    ex: [
      {
        id: 'E156', num: r`14`, prob: r`$\dfrac{\sin3\alpha}{\sin\alpha}-\dfrac{\cos3\alpha}{\cos\alpha}=2$`,
        sols: [{ id: 'E156.a', kind: 'L4', label: r`מכנה משותף ו־$\sin(3\alpha-\alpha)$`, answer: r`הזהות נכונה: $\tfrac{\sin(3\alpha-\alpha)}{\sin\alpha\cos\alpha}=\tfrac{2\sin\alpha\cos\alpha}{\sin\alpha\cos\alpha}=2$`, steps: [
          { t: r`מכנה משותף $\sin\alpha\cos\alpha$: $\dfrac{\sin3\alpha\cos\alpha-\cos3\alpha\sin\alpha}{\sin\alpha\cos\alpha}$.`, refs: [] },
          { t: r`המונה הוא בדיוק הנוסחה של סינוס ההפרש: $\sin3\alpha\cos\alpha-\cos3\alpha\sin\alpha=\sin(3\alpha-\alpha)=\sin2\alpha$.`, refs: ['H.sumangle'], why: r`$\sin(\alpha-\beta)=\sin\alpha\cos\beta-\cos\alpha\sin\beta$ עם $3\alpha$ במקום $\alpha$ ו־$\alpha$ במקום $\beta$. כך אין צורך לפתוח את $\sin3\alpha$ ו־$\cos3\alpha$.` },
          { t: r`זווית כפולה: $\sin2\alpha=2\sin\alpha\cos\alpha$, ומצמצמים עם המכנה: $\dfrac{2\sin\alpha\cos\alpha}{\sin\alpha\cos\alpha}=2$.`, refs: ['L4.double', 'H.double'] },
        ], math: [r`$$\frac{\sin3\alpha}{\sin\alpha}-\frac{\cos3\alpha}{\cos\alpha}=\frac{\sin3\alpha\cos\alpha-\cos3\alpha\sin\alpha}{\sin\alpha\cos\alpha}=\frac{\sin(3\alpha-\alpha)}{\sin\alpha\cos\alpha}$$`, r`$$=\frac{\sin2\alpha}{\sin\alpha\cos\alpha}=\frac{2\sin\alpha\cos\alpha}{\sin\alpha\cos\alpha}=2$$`] }],
      },
      {
        id: 'E157', num: r`15`, prob: r`$\dfrac{\cos(\alpha-\beta)}{\cos\alpha\sin\beta}=\tan\alpha+\cot\beta$`,
        sols: [{ id: 'E157.a', kind: 'L4', label: r`פותחים $\cos(\alpha-\beta)$`, answer: r`הזהות נכונה: $\tfrac{\cos\alpha\cos\beta+\sin\alpha\sin\beta}{\cos\alpha\sin\beta}=\cot\beta+\tan\alpha$`, steps: [
          { t: r`קוסינוס ההפרש: $\cos(\alpha-\beta)=\cos\alpha\cos\beta+\sin\alpha\sin\beta$.`, refs: ['H.cosaddsub'] },
          { t: r`מחלקים כל מחובר במכנה $\cos\alpha\sin\beta$ ומצמצמים: $\dfrac{\cos\alpha\cos\beta}{\cos\alpha\sin\beta}+\dfrac{\sin\alpha\sin\beta}{\cos\alpha\sin\beta}=\dfrac{\cos\beta}{\sin\beta}+\dfrac{\sin\alpha}{\cos\alpha}$.`, refs: [] },
          { t: r`$\dfrac{\cos\beta}{\sin\beta}=\cot\beta$ ו־$\dfrac{\sin\alpha}{\cos\alpha}=\tan\alpha$, ולכן קיבלנו $\tan\alpha+\cot\beta$ — אגף ימין.`, refs: ['L4.tanratio', 'H.tan'] },
        ], math: [r`$$\frac{\cos(\alpha-\beta)}{\cos\alpha\sin\beta}=\frac{\cos\alpha\cos\beta+\sin\alpha\sin\beta}{\cos\alpha\sin\beta}=\frac{\cos\beta}{\sin\beta}+\frac{\sin\alpha}{\cos\alpha}$$`, r`$$=\cot\beta+\tan\alpha$$`] }],
      },
    ],
  },
  {
    id: 'G27',
    lesson: 'L4',
    homework: 'L4',
    title: r`זהויות לזווית כפולה`,
    pdf: EXERCISES_PDF,
    page: 16,
    ex: [
      {
        id: 'E158', num: r`16`, prob: r`$(\sin\alpha+\cos\alpha)^2=1+\sin2\alpha$`,
        sols: [{ id: 'E158.a', kind: 'L4', label: r`פותחים ריבוע`, answer: r`הזהות נכונה: $\sin^2\alpha+2\sin\alpha\cos\alpha+\cos^2\alpha=1+\sin2\alpha$`, steps: [
          { t: r`פותחים את הריבוע: $(\sin\alpha+\cos\alpha)^2=\sin^2\alpha+2\sin\alpha\cos\alpha+\cos^2\alpha$.`, refs: ['H.sq'] },
          { t: r`$\sin^2\alpha+\cos^2\alpha=1$.`, refs: ['L4.pyth'] },
          { t: r`$2\sin\alpha\cos\alpha=\sin2\alpha$, ומתקבל $1+\sin2\alpha$ — אגף ימין.`, refs: ['L4.double', 'H.double'] },
        ], math: [r`$$(\sin\alpha+\cos\alpha)^2=\sin^2\alpha+\cos^2\alpha+2\sin\alpha\cos\alpha=1+\sin2\alpha$$`] }],
      },
      {
        id: 'E159', num: r`17`, prob: r`$\sin14\alpha=2\sin7\alpha\cos7\alpha$`,
        sols: [{ id: 'E159.a', kind: 'L4', label: r`זווית כפולה עם $7\alpha$`, answer: r`הזהות נכונה: $\sin(2\cdot7\alpha)=2\sin7\alpha\cos7\alpha$`, steps: [
          { t: r`$14\alpha=2\cdot7\alpha$, ולכן $\sin14\alpha$ הוא סינוס של זווית כפולה, כשהזווית היא $7\alpha$: $\sin(2\cdot7\alpha)=2\sin7\alpha\cos7\alpha$ — אגף ימין.`, refs: ['L4.double', 'H.double'], why: r`הנוסחה $\sin2x=2\sin x\cos x$ נכונה לכל $x$, ובפרט ל־$x=7\alpha$.` },
        ], math: [r`$$\sin14\alpha=\sin(2\cdot7\alpha)=2\sin7\alpha\cos7\alpha$$`] }],
      },
      {
        id: 'E160', num: r`18`, prob: r`$\cos^2 2\beta=4\cos^4\beta-4\cos^2\beta+1$`,
        sols: [{ id: 'E160.a', kind: 'L4', label: r`$\cos2\beta=2\cos^2\beta-1$ בריבוע`, answer: r`הזהות נכונה: $(2\cos^2\beta-1)^2=4\cos^4\beta-4\cos^2\beta+1$`, steps: [
          { t: r`אגף ימין מכיל רק $\cos\beta$, ולכן בוחרים את הצורה של הזווית הכפולה שיש בה רק קוסינוס: $\cos2\beta=2\cos^2\beta-1$.`, refs: ['H.cos2'] },
          { t: r`מעלים בריבוע: $(2\cos^2\beta-1)^2=4\cos^4\beta-4\cos^2\beta+1$ — אגף ימין.`, refs: ['H.sq'] },
        ], math: [r`$$\cos^2 2\beta=(2\cos^2\beta-1)^2=4\cos^4\beta-4\cos^2\beta+1$$`] }],
      },
    ],
  },
  {
    id: 'G28',
    lesson: 'L4',
    homework: 'L4',
    title: r`זהויות לסכום והפרש פונקציות`,
    pdf: EXERCISES_PDF,
    page: 17,
    ex: [
      {
        id: 'E161', num: r`19`, prob: r`$\dfrac{\cos\alpha-\cos3\alpha}{\sin\alpha+\sin3\alpha}=\tan\alpha$`,
        sols: [{ id: 'E161.a', kind: 'L4', label: r`סכום והפרש למכפלה`, answer: r`הזהות נכונה: $\tfrac{2\sin2\alpha\sin\alpha}{2\sin2\alpha\cos\alpha}=\tan\alpha$`, steps: [
          { t: r`המונה — הפרש קוסינוסים למכפלה: $\cos\alpha-\cos3\alpha=-2\sin\dfrac{\alpha+3\alpha}{2}\sin\dfrac{\alpha-3\alpha}{2}=-2\sin2\alpha\sin(-\alpha)=2\sin2\alpha\sin\alpha$.`, refs: ['H.sumtoprodcos', 'L4.negangle'], why: r`$\sin(-\alpha)=-\sin\alpha$, והמינוס שלפני הנוסחה מתבטל איתו.` },
          { t: r`המכנה — סכום סינוסים למכפלה: $\sin\alpha+\sin3\alpha=2\sin\dfrac{\alpha+3\alpha}{2}\cos\dfrac{\alpha-3\alpha}{2}=2\sin2\alpha\cos(-\alpha)=2\sin2\alpha\cos\alpha$.`, refs: ['H.sumtoprodsin', 'L4.negangle'] },
          { t: r`מצמצמים $2\sin2\alpha$: $\dfrac{\sin\alpha}{\cos\alpha}=\tan\alpha$ — אגף ימין.`, refs: ['L4.tanratio'] },
        ], math: [r`$$\cos\alpha-\cos3\alpha=-2\sin2\alpha\sin(-\alpha)=2\sin2\alpha\sin\alpha$$`, r`$$\sin\alpha+\sin3\alpha=2\sin2\alpha\cos(-\alpha)=2\sin2\alpha\cos\alpha$$`, r`$$\frac{2\sin2\alpha\sin\alpha}{2\sin2\alpha\cos\alpha}=\frac{\sin\alpha}{\cos\alpha}=\tan\alpha$$`] }],
      },
      {
        id: 'E162', num: r`20`, prob: r`$\dfrac{\sin\alpha+2\sin3\alpha+\sin5\alpha}{\cos\alpha+2\cos3\alpha+\cos5\alpha}=\tan3\alpha$`,
        sols: [{ id: 'E162.a', kind: 'L4', label: r`מקבצים את הקיצוניים`, answer: r`הזהות נכונה: $\tfrac{2\sin3\alpha(\cos2\alpha+1)}{2\cos3\alpha(\cos2\alpha+1)}=\tan3\alpha$`, steps: [
          { t: r`במונה מחברים את הראשון והאחרון: $\sin\alpha+\sin5\alpha=2\sin\dfrac{\alpha+5\alpha}{2}\cos\dfrac{\alpha-5\alpha}{2}=2\sin3\alpha\cos(-2\alpha)=2\sin3\alpha\cos2\alpha$.`, refs: ['H.sumtoprodsin', 'L4.negangle'], why: r`הזווית האמצעית $3\alpha$ היא ממוצע הקיצוניות $\alpha$ ו־$5\alpha$, ולכן הקיבוץ הזה מוציא $\sin3\alpha$ כגורם משותף.` },
          { t: r`המונה כולו: $2\sin3\alpha\cos2\alpha+2\sin3\alpha=2\sin3\alpha(\cos2\alpha+1)$.`, refs: [] },
          { t: r`במכנה באותה דרך: $\cos\alpha+\cos5\alpha=2\cos3\alpha\cos(-2\alpha)=2\cos3\alpha\cos2\alpha$, ועם $2\cos3\alpha$: $2\cos3\alpha(\cos2\alpha+1)$.`, refs: ['H.sumtoprodcos', 'L4.negangle'] },
          { t: r`מצמצמים $2(\cos2\alpha+1)$: $\dfrac{\sin3\alpha}{\cos3\alpha}=\tan3\alpha$ — אגף ימין.`, refs: ['L4.tanratio'] },
        ], math: [r`$$\sin\alpha+\sin5\alpha=2\sin3\alpha\cos2\alpha\;\Rightarrow\;\sin\alpha+2\sin3\alpha+\sin5\alpha=2\sin3\alpha(\cos2\alpha+1)$$`, r`$$\cos\alpha+\cos5\alpha=2\cos3\alpha\cos2\alpha\;\Rightarrow\;\cos\alpha+2\cos3\alpha+\cos5\alpha=2\cos3\alpha(\cos2\alpha+1)$$`, r`$$\frac{2\sin3\alpha(\cos2\alpha+1)}{2\cos3\alpha(\cos2\alpha+1)}=\frac{\sin3\alpha}{\cos3\alpha}=\tan3\alpha$$`] }],
      },
    ],
  },
  {
    id: 'G29',
    lesson: 'L5',
    homework: 'L5',
    title: r`משוואות טריגונומטריות`,
    pdf: EXERCISES_PDF,
    page: 17,
    ex: [
      {
        id: 'E163', num: r`1`, prob: r`$\sin x=-0.5$`,
        sols: [{ id: 'E163.a', kind: 'L5', label: r`סינוס שווה סינוס: שתי משפחות`,
          answer: r`$x=-30^\circ+360^\circ k$ או $x=210^\circ+360^\circ k$ (ברדיאנים $-\tfrac\pi6+2\pi k$ או $\tfrac{7\pi}6+2\pi k$)`,
          steps: [
            { t: r`הזווית מהטבלה: $\sin30^\circ=\tfrac12$, ועם המינוס $\sin(-30^\circ)=-\sin30^\circ=-\tfrac12$. מסמנים על מעגל היחידה את שתי הנקודות עם $y=-\tfrac12$: בזווית $-30^\circ$ וברבע השלישי.`, refs: ['L4.table', 'L4.negangle', 'L5.markcircle'] },
            { t: r`סינוס שווה סינוס, שתי משפחות: $x=-30^\circ+360^\circ k$ או $x=180^\circ-(-30^\circ)+360^\circ k=210^\circ+360^\circ k$.`, refs: ['L4.sineq', 'L4.period'] },
            { t: r`את המשפחה הראשונה אפשר לכתוב גם עם זווית חיובית, $330^\circ+360^\circ k$ ($k=1$): אותה קבוצה. ברדיאנים: $x=-\tfrac\pi6+2\pi k$ או $x=\tfrac{7\pi}6+2\pi k$.`, refs: ['L5.represent', 'L4.radians'] },
          ],
          math: [r`$$\sin(-30^\circ)=-\sin30^\circ=-\frac12$$`, r`$$x=-30^\circ+360^\circ k\ \text{או}\ x=180^\circ-(-30^\circ)+360^\circ k=210^\circ+360^\circ k$$`, r`$$x=-\frac\pi6+2\pi k\ \text{או}\ x=\frac{7\pi}6+2\pi k$$`],
          graph: circleWith([{ deg: -30, label: r`-30^\circ` }, { deg: 210, label: r`210^\circ` }], { lines: [{ y: -0.5, label: r`y=-\tfrac12` }] }),
        }],
      },
      {
        id: 'E164', num: r`2`, prob: r`$2\cos3x=\sqrt3$`,
        sols: [{ id: 'E164.a', kind: 'L5', label: r`"הזווית" היא $3x$`,
          answer: r`$x=10^\circ+120^\circ k$ או $x=-10^\circ+120^\circ k$ (ברדיאנים $\pm\tfrac\pi{18}+\tfrac{2\pi}3k$)`,
          steps: [
            { t: r`מחלקים ב־2: $\cos3x=\tfrac{\sqrt3}2$. מתייחסים ל־$3x$ כאל "הזווית" ופותרים קודם עבורה.`, refs: ['L4.lineq'] },
            { t: r`הזווית מהטבלה: $\cos30^\circ=\tfrac{\sqrt3}2$. קוסינוס שווה קוסינוס, פלוס־מינוס: $3x=30^\circ+360^\circ k$ או $3x=-30^\circ+360^\circ k$.`, refs: ['L4.table', 'L4.coseq', 'L5.markcircle'] },
            { t: r`מחלקים ב־3, גם את המחזור: $x=10^\circ+120^\circ k$ או $x=-10^\circ+120^\circ k$. ברדיאנים $x=\pm\tfrac\pi{18}+\tfrac{2\pi}3k$.`, refs: ['L4.lineq', 'L4.radians'], why: r`המחזור של $\cos3x$ הוא $360^\circ:3=120^\circ$, ולכן בכל סיבוב יש שש נקודות: $10^\circ,110^\circ,130^\circ,230^\circ,250^\circ,350^\circ$.` },
          ],
          math: [r`$$\cos3x=\frac{\sqrt3}2=\cos30^\circ$$`, r`$$3x=\pm30^\circ+360^\circ k$$`, r`$$x=\pm10^\circ+120^\circ k$$`],
          graph: circleWith([{ deg: 30, label: r`3x=30^\circ` }, { deg: -30, label: r`3x=-30^\circ` }], { points: [{ x: Math.sqrt(3) / 2, y: 0, label: r`\tfrac{\sqrt3}2`, side: 'below' }] }),
        }],
      },
      {
        id: 'E165', num: r`3`, prob: r`$\sin(3x-40^\circ)=0.3$`,
        sols: [{ id: 'E165.a', kind: 'L5', label: r`הזווית במחשבון, ואז מבודדים את $x$`,
          answer: r`$x\approx19.15^\circ+120^\circ k$ או $x\approx67.51^\circ+120^\circ k$`,
          steps: [
            { t: r`$0.3$ לא בטבלה: במחשבון (במצב מעלות) $\alpha=\sin^{-1}0.3\approx17.46^\circ$. "הזווית" היא $3x-40^\circ$.`, refs: ['L5.calcangle', 'L4.lineq'] },
            { t: r`סינוס שווה סינוס: $3x-40^\circ=17.46^\circ+360^\circ k$ או $3x-40^\circ=180^\circ-17.46^\circ+360^\circ k=162.54^\circ+360^\circ k$.`, refs: ['L4.sineq', 'L5.markcircle'] },
            { t: r`מבודדים: $3x=57.46^\circ+360^\circ k\Rightarrow x\approx19.15^\circ+120^\circ k$; $3x=202.54^\circ+360^\circ k\Rightarrow x\approx67.51^\circ+120^\circ k$.`, refs: ['L4.lineq'], why: r`מעבירים את $40^\circ$ ואז מחלקים ב־3 את כל האגף, כולל $360^\circ k$.` },
          ],
          math: [r`$$\alpha=\sin^{-1}0.3\approx17.46^\circ$$`, r`$$3x-40^\circ=17.46^\circ+360^\circ k\ \text{או}\ 3x-40^\circ=162.54^\circ+360^\circ k$$`, r`$$x\approx19.15^\circ+120^\circ k\ \text{או}\ x\approx67.51^\circ+120^\circ k$$`],
          graph: circleWith([{ deg: 17.46, label: r`3x-40^\circ=17.46^\circ` }, { deg: 162.54, label: r`162.54^\circ` }], { lines: [{ y: 0.3, label: r`y=0.3` }] }),
        }],
      },
      {
        id: 'E166', num: r`4`, prob: r`$\sin^22x=1$`,
        sols: [{ id: 'E166.a', kind: 'L5', label: r`פתרון מיוחד: $\sin2x=\pm1$, נקודות נגדיות`,
          answer: r`$x=45^\circ+90^\circ k$ (ברדיאנים $\tfrac\pi4+\tfrac\pi2k$)`,
          steps: [
            { t: r`ריבוע שווה 1: $\sin2x=1$ או $\sin2x=-1$. "הזווית" היא $2x$.`, refs: ['L5.sqeq', 'L4.lineq'] },
            { t: r`קוראים מהמעגל: $\sin2x=1$ בנקודה $(0,1)$, $2x=90^\circ+360^\circ k$; $\sin2x=-1$ בנקודה $(0,-1)$, $2x=-90^\circ+360^\circ k$.`, refs: ['L5.special'] },
            { t: r`שתי הנקודות נגדיות, מאחדים למשפחה אחת: $2x=90^\circ+180^\circ k$, ולכן $x=45^\circ+90^\circ k$. ברדיאנים $x=\tfrac\pi4+\tfrac\pi2k$.`, refs: ['L5.merge', 'L4.lineq', 'L4.radians'] },
          ],
          math: [r`$$\sin2x=\pm1$$`, r`$$2x=90^\circ+360^\circ k\ \text{או}\ 2x=-90^\circ+360^\circ k\;\Rightarrow\;2x=90^\circ+180^\circ k$$`, r`$$x=45^\circ+90^\circ k$$`],
          graph: circleWith([], { points: [{ x: 0, y: 1, label: r`2x=90^\circ`, side: 'above' }, { x: 0, y: -1, label: r`2x=-90^\circ`, side: 'below' }] }),
        }],
      },
      {
        id: 'E167', num: r`5`, prob: r`$\tan^22x=3$`,
        sols: [{ id: 'E167.a', kind: 'L5', label: r`תחום הגדרה, ואז $\tan2x=\pm\sqrt3$`,
          answer: r`$x=30^\circ+90^\circ k$ או $x=-30^\circ+90^\circ k$ (ברדיאנים $\pm\tfrac\pi6+\tfrac\pi2k$)`,
          steps: [
            { t: r`<b>תחום הגדרה:</b> $\tan2x$ דורש $\cos2x\ne0$, כלומר $2x\ne90^\circ+180^\circ k$, $x\ne45^\circ+90^\circ k$.`, refs: ['L5.tandomain'] },
            { t: r`ריבוע שווה 3: $\tan2x=\sqrt3$ או $\tan2x=-\sqrt3$. מהטבלה $\tan60^\circ=\sqrt3$, ו־$\tan(-60^\circ)=-\sqrt3$.`, refs: ['L5.sqeq', 'L4.table', 'L4.negangle'] },
            { t: r`לטנגנס משפחה אחת עם מחזור $180^\circ$: $2x=60^\circ+180^\circ k$ או $2x=-60^\circ+180^\circ k$, ומחלקים ב־2: $x=30^\circ+90^\circ k$ או $x=-30^\circ+90^\circ k$.`, refs: ['L4.taneq', 'L4.lineq'] },
            { t: r`בדיקת התחום: $30^\circ+90^\circ k$ ו־$-30^\circ+90^\circ k$ אף פעם לא שווים ל־$45^\circ+90^\circ k$, שום פתרון לא נפסל. ברדיאנים $x=\pm\tfrac\pi6+\tfrac\pi2k$.`, refs: ['L5.tandomain', 'L4.radians'] },
          ],
          math: [r`$$\cos2x\ne0\;\Rightarrow\;x\ne45^\circ+90^\circ k$$`, r`$$\tan2x=\pm\sqrt3=\tan(\pm60^\circ)$$`, r`$$2x=\pm60^\circ+180^\circ k\;\Rightarrow\;x=\pm30^\circ+90^\circ k$$`],
          graph: circleWith([{ deg: 60, label: r`2x=60^\circ` }, { deg: 240, label: r`240^\circ` }, { deg: -60, label: r`2x=-60^\circ`, tone: 'b' }, { deg: 120, label: r`120^\circ`, tone: 'b' }]),
        }],
      },
      {
        id: 'E168', num: r`6`, prob: r`$2\sin^2x-5\cos x+1=0$`,
        sols: [{ id: 'E168.a', kind: 'L5', label: r`הכול דרך קוסינוס, הצבה $t=\cos x$`,
          answer: r`$x=60^\circ+360^\circ k$ או $x=-60^\circ+360^\circ k$ (ברדיאנים $\pm\tfrac\pi3+2\pi k$)`,
          steps: [
            { t: r`הסינוס בריבוע והקוסינוס בחזקה ראשונה, ולכן עוברים לקוסינוס: $\sin^2x=1-\cos^2x$, ומקבלים $2-2\cos^2x-5\cos x+1=0$, כלומר $2\cos^2x+5\cos x-3=0$.`, refs: ['L5.onefunc', 'L4.pyth'] },
            { t: r`מציבים $t=\cos x$: $2t^2+5t-3=0$, $t_{1,2}=\dfrac{-5\pm\sqrt{25+24}}4=\dfrac{-5\pm7}4$, כלומר $t=\tfrac12$ או $t=-3$.`, refs: ['L5.subst', 'H.quad'] },
            { t: r`$\cos x=-3$ נפסל, כי $-1\le\cos x\le1$. נשאר $\cos x=\tfrac12$.`, refs: ['L5.range'] },
            { t: r`הזווית מהטבלה $60^\circ$, פלוס־מינוס: $x=\pm60^\circ+360^\circ k$. ברדיאנים $x=\pm\tfrac\pi3+2\pi k$.`, refs: ['L4.table', 'L4.coseq', 'L5.markcircle', 'L4.radians'] },
          ],
          math: [r`$$2(1-\cos^2x)-5\cos x+1=0\;\Rightarrow\;2\cos^2x+5\cos x-3=0$$`, r`$$t=\cos x:\quad2t^2+5t-3=0\;\Rightarrow\;t=\frac{-5\pm7}4=\frac12,\ -3$$`, r`$$\cos x=-3\ \text{נפסל},\qquad\cos x=\frac12\;\Rightarrow\;x=\pm60^\circ+360^\circ k$$`],
          graph: circleWith([{ deg: 60, label: r`60^\circ` }, { deg: -60, label: r`-60^\circ` }], { points: [{ x: 0.5, y: 0, label: r`\tfrac12`, side: 'below' }] }),
        }],
      },
      {
        id: 'E169', num: r`7`, prob: r`$6\sin^2x-5\cot^2x-6=0$`,
        sols: [{ id: 'E169.a', kind: 'L5', label: r`תחום, $\sin^2x-1=-\cos^2x$, ומוציאים $\cos^2x$`,
          answer: r`$x=90^\circ+180^\circ k$ (ברדיאנים $\tfrac\pi2+\pi k$)`,
          steps: [
            { t: r`<b>תחום הגדרה:</b> $\cot x=\dfrac{\cos x}{\sin x}$ דורש $\sin x\ne0$, כלומר $x\ne180^\circ k$.`, refs: ['L5.tandomain', 'L4.tanratio'] },
            { t: r`$6\sin^2x-6=6(\sin^2x-1)=-6\cos^2x$, ו־$\cot^2x=\dfrac{\cos^2x}{\sin^2x}$. המשוואה: $-6\cos^2x-5\dfrac{\cos^2x}{\sin^2x}=0$.`, refs: ['L4.pyth', 'L4.tanratio'], why: r`$1-\sin^2x=\cos^2x$, ולכן $\sin^2x-1=-\cos^2x$.` },
            { t: r`מוציאים גורם משותף: $-\cos^2x\left(6+\dfrac5{\sin^2x}\right)=0$. הסוגריים תמיד חיוביים ($6$ ועוד מספר חיובי), ולכן $\cos^2x=0$, כלומר $\cos x=0$.`, refs: ['L5.factor'] },
            { t: r`$\cos x=0$ בנקודות $(0,\pm1)$: $x=90^\circ+180^\circ k$. בתחום: שם $\sin x=\pm1\ne0$. ברדיאנים $x=\tfrac\pi2+\pi k$.`, refs: ['L5.special', 'L5.tandomain', 'L4.radians'] },
          ],
          math: [r`$$\sin x\ne0\;\Rightarrow\;x\ne180^\circ k$$`, r`$$-6\cos^2x-5\frac{\cos^2x}{\sin^2x}=0\;\Rightarrow\;-\cos^2x\left(6+\frac5{\sin^2x}\right)=0$$`, r`$$\cos x=0\;\Rightarrow\;x=90^\circ+180^\circ k$$`],
          graph: circleWith([], { points: [{ x: 0, y: 1, label: r`90^\circ`, side: 'above' }, { x: 0, y: -1, label: r`270^\circ`, side: 'below' }, { x: 1, y: 0, label: r`x\ne0^\circ`, side: 'right', tone: 'b' }, { x: -1, y: 0, label: r`x\ne180^\circ`, side: 'left', tone: 'b' }] }),
        }],
      },
      {
        id: 'E170', num: r`8`, prob: r`$2\cos^22x+10\cos2x=3$`,
        sols: [{ id: 'E170.a', kind: 'L5', label: r`הצבה $t=\cos2x$, והזווית במחשבון`,
          answer: r`$x\approx36.75^\circ+180^\circ k$ או $x\approx-36.75^\circ+180^\circ k$ (ברדיאנים $\pm0.641+\pi k$)`,
          steps: [
            { t: r`אותה פונקציה, $\cos2x$, בריבוע ובחזקה ראשונה: מציבים $t=\cos2x$ ומקבלים $2t^2+10t-3=0$.`, refs: ['L5.subst'] },
            { t: r`$t_{1,2}=\dfrac{-10\pm\sqrt{100+24}}4=\dfrac{-10\pm\sqrt{124}}4=\dfrac{-5\pm\sqrt{31}}2$, כלומר $t\approx0.284$ או $t\approx-5.284$.`, refs: ['H.quad', 'H.root'], why: r`$\sqrt{124}=\sqrt{4\cdot31}=2\sqrt{31}$, ומצמצמים ב־2.` },
            { t: r`$\cos2x=-5.284$ נפסל ($-1\le\cos2x\le1$). נשאר $\cos2x=0.284$, ו"הזווית" היא $2x$.`, refs: ['L5.range', 'L4.lineq'] },
            { t: r`$0.284$ לא בטבלה: במחשבון $\cos^{-1}0.284\approx73.51^\circ$. פלוס־מינוס: $2x=\pm73.51^\circ+360^\circ k$, ומחלקים ב־2: $x\approx\pm36.75^\circ+180^\circ k$ (ברדיאנים $\pm0.641+\pi k$).`, refs: ['L5.calcangle', 'L4.coseq', 'L4.lineq'] },
          ],
          math: [r`$$t=\cos2x:\quad2t^2+10t-3=0\;\Rightarrow\;t=\frac{-5\pm\sqrt{31}}2\approx0.284,\ -5.284$$`, r`$$\cos2x=0.284\;\Rightarrow\;2x=\pm73.51^\circ+360^\circ k$$`, r`$$x\approx\pm36.75^\circ+180^\circ k$$`],
          graph: circleWith([{ deg: 73.51, label: r`2x=73.51^\circ` }, { deg: -73.51, label: r`2x=-73.51^\circ` }], { points: [{ x: 0.284, y: 0, label: r`0.284`, side: 'below' }] }),
        }],
      },
      {
        id: 'E171', num: r`9`, prob: r`$2\sin^2x\cos x+\sin^2x-2\cos x-1=0$`,
        sols: [{ id: 'E171.a', kind: 'L5', label: r`פירוק לגורמים, כמו שהמורה פתר בשיעור`,
          answer: r`$x=90^\circ+180^\circ k$ או $x=120^\circ+360^\circ k$ או $x=240^\circ+360^\circ k$ (ברדיאנים $\tfrac\pi2+\pi k$, $\tfrac{2\pi}3+2\pi k$, $\tfrac{4\pi}3+2\pi k$)`,
          steps: [
            { t: r`ארבעה איברים: מקבצים ומוציאים גורם משותף, $\sin^2x(2\cos x+1)-(2\cos x+1)=0$, ולכן $(\sin^2x-1)(2\cos x+1)=0$.`, refs: ['L5.factor'], why: r`המורה פתר בדיוק את המשוואה הזאת בסוף שיעור 5.` },
            { t: r`<b>הגורם הראשון:</b> $\sin^2x=1$, כלומר $\sin x=\pm1$: $x=90^\circ+360^\circ k$ או $x=-90^\circ+360^\circ k$. הנקודות $(0,1)$ ו־$(0,-1)$ נגדיות, מאחדים: $x=90^\circ+180^\circ k$.`, refs: ['L5.special', 'L5.merge'] },
            { t: r`<b>הגורם השני:</b> $\cos x=-\tfrac12$. הזווית מהטבלה $60^\circ$, וברבע השני $\cos(180^\circ-60^\circ)=-\cos60^\circ=-\tfrac12$: $\alpha=120^\circ$, ולכן $x=\pm120^\circ+360^\circ k$.`, refs: ['L4.table', 'L4.supp', 'L4.coseq', 'L5.markcircle'] },
            { t: r`את $-120^\circ+360^\circ k$ כותבים עם זווית חיובית: $k=1$ נותן $240^\circ$. ברדיאנים, כמו שהמורה כתב: $x=\tfrac\pi2+\pi k$ או $x=\tfrac{2\pi}3+2\pi k$ או $x=\tfrac{4\pi}3+2\pi k$.`, refs: ['L5.represent', 'L4.radians'] },
          ],
          math: [r`$$\sin^2x(2\cos x+1)-(2\cos x+1)=0\;\Rightarrow\;(\sin^2x-1)(2\cos x+1)=0$$`, r`$$\sin^2x=1\;\Rightarrow\;\sin x=\pm1\;\Rightarrow\;x=90^\circ+180^\circ k$$`, r`$$\cos x=-\frac12\;\Rightarrow\;x=\pm120^\circ+360^\circ k$$`, r`$$x=\frac\pi2+\pi k\ \text{או}\ x=\frac{2\pi}3+2\pi k\ \text{או}\ x=\frac{4\pi}3+2\pi k$$`],
          graph: circleWith([{ deg: 120, label: r`120^\circ`, tone: 'b' }, { deg: 240, label: r`-120^\circ=240^\circ`, tone: 'b' }], { points: [{ x: 0, y: 1, label: r`90^\circ`, side: 'above' }, { x: 0, y: -1, label: r`270^\circ`, side: 'below' }, { x: -0.5, y: 0, label: r`-\tfrac12`, side: 'below' }] }),
        }],
      },
      {
        id: 'E172', num: r`10`, prob: r`$\sin6x+\sin2x=2\cos^22x$`,
        sols: [{ id: 'E172.a', kind: 'L5', label: r`סכום סינוסים למכפלה, ואז גורם משותף`,
          answer: r`$x=45^\circ+90^\circ k$ או $x=15^\circ+180^\circ k$ או $x=75^\circ+180^\circ k$ (ברדיאנים $\tfrac\pi4+\tfrac\pi2k$, $\tfrac\pi{12}+\pi k$, $\tfrac{5\pi}{12}+\pi k$)`,
          steps: [
            { t: r`אגף שמאל, סכום סינוסים למכפלה: $\sin6x+\sin2x=2\sin\dfrac{6x+2x}2\cos\dfrac{6x-2x}2=2\sin4x\cos2x$.`, refs: ['H.sumtoprodsin'] },
            { t: r`$2\sin4x\cos2x-2\cos^22x=0$, מוציאים $2\cos2x$: $2\cos2x(\sin4x-\cos2x)=0$.`, refs: ['L5.factor'] },
            { t: r`בסוגריים, זווית כפולה: $\sin4x=2\sin2x\cos2x$, ולכן $\sin4x-\cos2x=\cos2x(2\sin2x-1)$. בסך הכול $2\cos^22x(2\sin2x-1)=0$.`, refs: ['L4.double', 'L5.factor'], why: r`$4x$ הוא הזווית הכפולה של $2x$, ואז שוב יוצא $\cos2x$ כגורם משותף.` },
            { t: r`<b>$\cos2x=0$:</b> $2x=90^\circ+180^\circ k$, $x=45^\circ+90^\circ k$.`, refs: ['L5.special', 'L4.lineq'] },
            { t: r`<b>$\sin2x=\tfrac12$:</b> הזווית מהטבלה $30^\circ$: $2x=30^\circ+360^\circ k$ או $2x=150^\circ+360^\circ k$, ולכן $x=15^\circ+180^\circ k$ או $x=75^\circ+180^\circ k$. ברדיאנים: $\tfrac\pi4+\tfrac\pi2k$, $\tfrac\pi{12}+\pi k$, $\tfrac{5\pi}{12}+\pi k$.`, refs: ['L4.table', 'L4.sineq', 'L4.lineq', 'L4.radians'] },
          ],
          math: [r`$$2\sin4x\cos2x=2\cos^22x\;\Rightarrow\;2\cos2x(\sin4x-\cos2x)=0$$`, r`$$\sin4x=2\sin2x\cos2x\;\Rightarrow\;2\cos^22x(2\sin2x-1)=0$$`, r`$$\cos2x=0\;\Rightarrow\;x=45^\circ+90^\circ k$$`, r`$$\sin2x=\frac12\;\Rightarrow\;2x=30^\circ+360^\circ k\ \text{או}\ 150^\circ+360^\circ k\;\Rightarrow\;x=15^\circ+180^\circ k\ \text{או}\ x=75^\circ+180^\circ k$$`],
          graph: circleWith([{ deg: 30, label: r`2x=30^\circ`, tone: 'b' }, { deg: 150, label: r`2x=150^\circ`, tone: 'b' }], { points: [{ x: 0, y: 1, label: r`2x=90^\circ`, side: 'above' }, { x: 0, y: -1, label: r`2x=270^\circ`, side: 'below' }], lines: [{ y: 0.5, label: r`y=\tfrac12` }] }),
        }],
      },
      {
        id: 'E173', num: r`11`, prob: r`$3\sin^2x-4\sin x\cos x+5\cos^2x=2$`,
        sols: [{ id: 'E173.a', kind: 'L5', label: r`שני מקרים, חלוקה ב־$\cos^2x$, משוואה ריבועית בטנגנס`,
          answer: r`$x=45^\circ+180^\circ k$ או $x\approx71.57^\circ+180^\circ k$ (ברדיאנים $\tfrac\pi4+\pi k$, $1.249+\pi k$)`,
          steps: [
            { t: r`<b>מקרה I, $\cos x=0$:</b> אז $\sin^2x=1$, ובהצבה במשוואה $3\cdot1-0+0=3\ne2$. אין פתרונות.`, refs: ['L5.divcos', 'L4.pyth'] },
            { t: r`<b>מקרה II, $\cos x\ne0$:</b> מחלקים את שני האגפים ב־$\cos^2x$: $3\tan^2x-4\tan x+5=\dfrac2{\cos^2x}=2(1+\tan^2x)$.`, refs: ['L5.divcos', 'L4.tanratio', 'L4.tansq'], why: r`$\dfrac{\sin^2x}{\cos^2x}=\tan^2x$, $\dfrac{\sin x\cos x}{\cos^2x}=\tan x$, ובאגף ימין $\dfrac1{\cos^2x}=1+\tan^2x$.` },
            { t: r`מסדרים: $\tan^2x-4\tan x+3=0$. מציבים $t=\tan x$: $(t-1)(t-3)=0$, כלומר $\tan x=1$ או $\tan x=3$.`, refs: ['L5.subst', 'H.vieta'] },
            { t: r`$\tan x=1$: מהטבלה $45^\circ$, $x=45^\circ+180^\circ k$. $\tan x=3$ לא בטבלה: במחשבון $\tan^{-1}3\approx71.57^\circ$, $x\approx71.57^\circ+180^\circ k$. ברדיאנים $\tfrac\pi4+\pi k$ ו־$1.249+\pi k$.`, refs: ['L4.table', 'L5.calcangle', 'L4.taneq', 'L4.radians'] },
          ],
          math: [r`$$\cos x=0:\quad3\cdot1=2\ \text{שקר}$$`, r`$$\cos x\ne0:\quad3\tan^2x-4\tan x+5=2(1+\tan^2x)\;\Rightarrow\;\tan^2x-4\tan x+3=0$$`, r`$$(\tan x-1)(\tan x-3)=0\;\Rightarrow\;\tan x=1\ \text{או}\ \tan x=3$$`, r`$$x=45^\circ+180^\circ k\ \text{או}\ x\approx71.57^\circ+180^\circ k$$`],
          graph: circleWith([{ deg: 45, label: r`45^\circ`, side: 'right' }, { deg: 225, label: r`225^\circ` }, { deg: 71.57, label: r`71.57^\circ`, side: 'above', tone: 'b' }, { deg: 251.57, label: r`251.57^\circ`, side: 'below', tone: 'b' }]),
        }],
      },
      {
        id: 'E174', num: r`12`, prob: r`$\sin^2x-4\sin x\cos x+4\cos^2x=1$`,
        sols: [{ id: 'E174.a', kind: 'L5', label: r`שני מקרים, חלוקה ב־$\cos^2x$`,
          answer: r`$x=90^\circ+180^\circ k$ או $x\approx36.87^\circ+180^\circ k$ (ברדיאנים $\tfrac\pi2+\pi k$, $0.644+\pi k$)`,
          steps: [
            { t: r`<b>מקרה I, $\cos x=0$:</b> אז $\sin^2x=1$, ובהצבה $1-0+0=1$, נכון. לכן כל $x$ עם $\cos x=0$ הוא פתרון: $x=90^\circ+180^\circ k$.`, refs: ['L5.divcos', 'L5.special'], why: r`בניגוד לתרגיל 11, כאן המקרה $\cos x=0$ כן נותן פתרונות, ולכן חשוב לא לדלג עליו.` },
            { t: r`<b>מקרה II, $\cos x\ne0$:</b> מחלקים ב־$\cos^2x$: $\tan^2x-4\tan x+4=\dfrac1{\cos^2x}=1+\tan^2x$.`, refs: ['L5.divcos', 'L4.tanratio', 'L4.tansq'] },
            { t: r`$\tan^2x$ מצטמצם: $-4\tan x+3=0$, $\tan x=\tfrac34$. לא בטבלה: במחשבון $\tan^{-1}0.75\approx36.87^\circ$, $x\approx36.87^\circ+180^\circ k$.`, refs: ['L5.calcangle', 'L4.taneq'] },
            { t: r`מאחדים את שני המקרים. ברדיאנים $x=\tfrac\pi2+\pi k$ או $x\approx0.644+\pi k$.`, refs: ['L4.radians'], why: r`דרך אחרת: $1=\sin^2x+\cos^2x$ נותן $-4\sin x\cos x+3\cos^2x=0$, $\cos x(3\cos x-4\sin x)=0$, ומשם אותם שני גורמים.` },
          ],
          math: [r`$$\cos x=0:\quad1=1\ \text{נכון}\;\Rightarrow\;x=90^\circ+180^\circ k$$`, r`$$\cos x\ne0:\quad\tan^2x-4\tan x+4=1+\tan^2x\;\Rightarrow\;\tan x=\frac34$$`, r`$$x\approx36.87^\circ+180^\circ k$$`],
          graph: circleWith([{ deg: 36.87, label: r`36.87^\circ`, tone: 'b' }, { deg: 216.87, label: r`216.87^\circ`, tone: 'b' }], { points: [{ x: 0, y: 1, label: r`90^\circ`, side: 'above' }, { x: 0, y: -1, label: r`270^\circ`, side: 'below' }] }),
        }],
      },
    ],
  },
];

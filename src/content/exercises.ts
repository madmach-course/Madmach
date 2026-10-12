import type { ExerciseGroup } from './types';

const r = String.raw;
const EXERCISES_PDF = '/exercises/course exercises.pdf';

/** Exercises from "exercises/course exercises.pdf", grouped by topic and placed under the lesson that teaches it. */
export const groups: ExerciseGroup[] = [
  {
    id: 'G1',
    lesson: 'L1',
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
    ],
  },
  {
    id: 'G2',
    lesson: 'L1',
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
    ],
  },
  {
    id: 'G3',
    lesson: 'L1',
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
    ],
  },
  {
    id: 'G4',
    lesson: 'L2',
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
    id: 'G6',
    lesson: null,
    title: r`חילוק פולינומים`,
    pdf: EXERCISES_PDF,
    page: 1,
    ex: [
      {
        id: 'E13',
        num: r`2`,
        prob: r`$\dfrac{3x^4-10x^3+5x^2-7x+3}{x-3}$`,
        sols: [
          {
            id: 'E13.g',
            kind: 'generic',
            label: r`פתרון כללי — חילוק ארוך`,
            answer: r`$3x^3-x^2+2x-1$, שארית $0$`,
            steps: [
              {
                t: r`$3x^4:x=3x^3$. כופלים ומחסירים: $(3x^4-10x^3)-(3x^4-9x^3)=-x^3$, ומורידים: $-x^3+5x^2$.`,
                refs: [],
              },
              {
                t: r`$-x^3:x=-x^2$: $(-x^3+5x^2)-(-x^3+3x^2)=2x^2$, ומורידים: $2x^2-7x$.`,
                refs: [],
              },
              {
                t: r`$2x^2:x=2x$: $(2x^2-7x)-(2x^2-6x)=-x$, ומורידים: $-x+3$.`,
                refs: [],
              },
              {
                t: r`$-x:x=-1$: $(-x+3)-(-x+3)=0$, אין שארית.`,
                refs: [],
              },
              {
                t: r`בדיקה: $f(3)=243-270+45-21+3=0$, כצפוי: 3 הוא שורש.`,
                refs: [],
              },
            ],
            math: [
              r`$$(3x^4-10x^3)-(3x^4-9x^3)=-x^3$$`,
              r`$$(-x^3+5x^2)-(-x^3+3x^2)=2x^2$$`,
              r`$$(2x^2-7x)-(2x^2-6x)=-x$$`,
              r`$$(-x+3)-(-x+3)=0$$`,
              r`$$\frac{3x^4-10x^3+5x^2-7x+3}{x-3}=3x^3-x^2+2x-1$$`,
            ],
          },
        ],
      },
    ],
  },
];

import type { ExerciseGroup } from '../../../types';
import { GENERAL_PDF } from './_shared';

const r = String.raw;

/**
 * General booklet, chapter 7: irrational equations and equations of degree 3 and more, assigned at lesson 1.
 * Ids: E2000–E2999, G200–G299. Printed pages 55–57 are PDF pages 54–56; the booklet's printed answers were checked against every solution.
 */
export const higher: ExerciseGroup[] = [
  {
    id: 'G200',
    lesson: 'L1',
    homework: 'L1',
    title: r`משוואות אי־רציונליות`,
    pdf: GENERAL_PDF,
    page: 54,
    ex: [
      {
        id: 'E2000',
        num: r`1`,
        prob: r`$\sqrt{9-x}=2$`,
        sols: [
          {
            id: 'E2000.a',
            kind: 'L1',
            label: r`העלאה בריבוע`,
            answer: r`$x=5$`,
            steps: [
              {
                t: r`האגף הימני הוא $2\ge 0$, ולכן מותר להעלות בריבוע: $9-x=4$.`,
                refs: ['L1.sqrt'],
                why: r`שורש הוא תמיד אי־שלילי, וכשהאגף השני גם אי־שלילי, ריבוע לא מוסיף פתרונות מיותרים.`,
              },
              {
                t: r`$x=5$. בדיקה: $\sqrt{9-5}=\sqrt4=2$ ✓`,
                refs: [],
              },
            ],
            math: [r`$$9-x=4$$`, r`$$x=5$$`],
          },
        ],
      },
      {
        id: 'E2001',
        num: r`2`,
        prob: r`$\sqrt{3x-5}=\sqrt{x+11}$`,
        sols: [
          {
            id: 'E2001.a',
            kind: 'L1',
            label: r`השוואת הביטויים שבתוך השורשים`,
            answer: r`$x=8$`,
            steps: [
              {
                t: r`שני שורשים שווים בדיוק כשהביטויים שבתוכם שווים (ואי־שליליים): $3x-5=x+11$.`,
                refs: ['L1.sqrt'],
              },
              {
                t: r`$2x=16 \Rightarrow x=8$. בדיקה: $3\cdot 8-5=19\ge 0$, ושני האגפים הם $\sqrt{19}$ ✓`,
                refs: [],
              },
            ],
            math: [r`$$3x-5=x+11$$`, r`$$2x=16$$`, r`$$x=8$$`],
          },
        ],
      },
      {
        id: 'E2002',
        num: r`3`,
        prob: r`$\sqrt{x^2-23}=\sqrt{85-2x^2}$`,
        sols: [
          {
            id: 'E2002.a',
            kind: 'L1',
            label: r`השוואת הביטויים שבתוך השורשים`,
            answer: r`$x=6$ או $x=-6$`,
            steps: [
              {
                t: r`שורשים שווים ⟸ הביטויים שווים: $x^2-23=85-2x^2$.`,
                refs: ['L1.sqrt'],
              },
              {
                t: r`$3x^2=108 \Rightarrow x^2=36 \Rightarrow x=\pm 6$.`,
                refs: [],
              },
              {
                t: r`בדיקה (לשני הפתרונות $x^2=36$): $\sqrt{36-23}=\sqrt{13}$ ו־$\sqrt{85-72}=\sqrt{13}$ ✓`,
                refs: [],
                why: r`צריך לוודא שהביטוי בתוך השורש אי־שלילי, אחרת הפתרון לא בתחום ההגדרה.`,
              },
            ],
            math: [r`$$x^2-23=85-2x^2$$`, r`$$3x^2=108$$`, r`$$x^2=36$$`, r`$$x=\pm 6$$`],
          },
        ],
      },
      {
        id: 'E2003',
        num: r`4`,
        prob: r`$3x-2=\sqrt{6-5x}$`,
        sols: [
          {
            id: 'E2003.a',
            kind: 'L1',
            label: r`ריבוע ובדיקת סימן האגף`,
            answer: r`$x=1$`,
            steps: [
              {
                t: r`האגף השמאלי שווה לשורש, ולכן חייב להיות אי־שלילי: $3x-2\ge 0 \Rightarrow x\ge\tfrac23$.`,
                refs: ['L1.sqrt'],
                why: r`כל פתרון שבו $3x-2<0$ נפסל מראש, גם אם הוא יצא מהריבוע.`,
              },
              {
                t: r`מעלים בריבוע: $9x^2-12x+4=6-5x \Rightarrow 9x^2-7x-2=0$.`,
                refs: [],
              },
              {
                t: r`$x_{1,2}=\dfrac{7\pm\sqrt{49+72}}{18}=\dfrac{7\pm 11}{18}$, כלומר $x=1$ או $x=-\tfrac29$.`,
                refs: ['H.quad'],
              },
              {
                t: r`$x=-\tfrac29<\tfrac23$ נפסל. בדיקה ל־$x=1$: $3-2=1$ ו־$\sqrt{6-5}=1$ ✓`,
                refs: [],
              },
            ],
            math: [r`$$3x-2\ge 0 \;\Rightarrow\; x\ge\tfrac23$$`, r`$$9x^2-12x+4=6-5x$$`, r`$$9x^2-7x-2=0$$`, r`$$x=\frac{7\pm 11}{18} \;\Rightarrow\; x=1,\ x=-\tfrac29$$`, r`$$x=1$$`],
          },
        ],
      },
      {
        id: 'E2004',
        num: r`5`,
        prob: r`$\sqrt{x+4}=8-x$`,
        sols: [
          {
            id: 'E2004.a',
            kind: 'L1',
            label: r`ריבוע ובדיקת סימן האגף`,
            answer: r`$x=5$`,
            steps: [
              {
                t: r`האגף הימני שווה לשורש, ולכן $8-x\ge 0 \Rightarrow x\le 8$.`,
                refs: ['L1.sqrt'],
              },
              {
                t: r`מעלים בריבוע: $x+4=64-16x+x^2 \Rightarrow x^2-17x+60=0$.`,
                refs: [],
              },
              {
                t: r`סכום $17$ ומכפלה $60$: $(x-5)(x-12)=0$, כלומר $x=5$ או $x=12$.`,
                refs: ['L1.sumprod'],
              },
              {
                t: r`$x=12>8$ נפסל. בדיקה ל־$x=5$: $\sqrt9=3=8-5$ ✓`,
                refs: [],
              },
            ],
            math: [r`$$8-x\ge 0 \;\Rightarrow\; x\le 8$$`, r`$$x+4=(8-x)^2$$`, r`$$x^2-17x+60=0$$`, r`$$(x-5)(x-12)=0$$`, r`$$x=5$$`],
          },
        ],
      },
      {
        id: 'E2005',
        num: r`6`,
        prob: r`$2\sqrt{5x-1}=x+4$`,
        sols: [
          {
            id: 'E2005.a',
            kind: 'L1',
            graph: {
              x: [-5, 3],
              marks: [
                { from: 0.2, to: Infinity, closed: true, label: r`5x-1\ge 0`, tone: 'a' },
                { from: -4, to: Infinity, closed: true, label: r`x+4\ge 0`, tone: 'b' },
                { from: 0.2, to: Infinity, closed: true, label: r`x\ge\tfrac15` },
              ],
            },
            label: r`ריבוע ובדיקת סימן האגף`,
            answer: r`$x=2$ או $x=10$`,
            steps: [
              {
                t: r`תנאים: $5x-1\ge 0$ (בתוך השורש) ו־$x+4\ge 0$ (שווה לשורש). שניהם מתקיימים כש־$x\ge\tfrac15$.`,
                refs: ['L1.sqrt'],
              },
              {
                t: r`מעלים בריבוע: $4(5x-1)=x^2+8x+16 \Rightarrow x^2-12x+20=0$.`,
                refs: [],
              },
              {
                t: r`סכום $12$ ומכפלה $20$: $(x-2)(x-10)=0$.`,
                refs: ['L1.sumprod'],
              },
              {
                t: r`בדיקה: $x=2$: $2\sqrt9=6=2+4$ ✓; $x=10$: $2\sqrt{49}=14=10+4$ ✓`,
                refs: [],
              },
            ],
            math: [r`$$x\ge\tfrac15$$`, r`$$4(5x-1)=(x+4)^2$$`, r`$$x^2-12x+20=0$$`, r`$$(x-2)(x-10)=0$$`, r`$$x=2,\quad x=10$$`],
          },
        ],
      },
      {
        id: 'E2006',
        num: r`7`,
        prob: r`$2\sqrt{x(x-4)}=\sqrt{14x-2x^2}$`,
        sols: [
          {
            id: 'E2006.a',
            kind: 'L1',
            graph: {
              x: [-2, 9],
              marks: [
                { from: -Infinity, to: 0, closed: true, label: r`x\le 0`, tone: 'a' },
                { from: 4, to: Infinity, closed: true, label: r`x\ge 4`, tone: 'a' },
                { from: 0, to: 7, closed: true, label: r`0\le x\le 7`, tone: 'b' },
                { from: 4, to: 7, closed: true, label: r`4\le x\le 7` },
              ],
            },
            label: r`ריבוע ותחום הגדרה`,
            answer: r`$x=0$ או $x=5$`,
            steps: [
              {
                t: r`תחום הגדרה: $x(x-4)\ge 0$ וגם $14x-2x^2=2x(7-x)\ge 0$.`,
                refs: ['L1.quadineq', 'L1.andor'],
                why: r`הראשון מתקיים כש־$x\le 0$ או $x\ge 4$ (מחוץ לשורשים, איבר מוביל חיובי), השני כש־$0\le x\le 7$. החיתוך: $x=0$ או $4\le x\le 7$. בציור: הקטע המשותף, ובנוסף הנקודה הבודדת $x=0$.`,
              },
              {
                t: r`שני האגפים אי־שליליים, מעלים בריבוע: $4x(x-4)=14x-2x^2 \Rightarrow 6x^2-30x=0$.`,
                refs: ['L1.sqrt'],
              },
              {
                t: r`$6x(x-5)=0 \Rightarrow x=0$ או $x=5$. שניהם בתחום ההגדרה.`,
                refs: [],
              },
              {
                t: r`בדיקה: $x=0$: $0=0$ ✓; $x=5$: $2\sqrt5=\sqrt{20}$ ✓`,
                refs: [],
              },
            ],
            math: [r`$$x(x-4)\ge 0,\quad 2x(7-x)\ge 0$$`, r`$$4x(x-4)=14x-2x^2$$`, r`$$6x^2-30x=0$$`, r`$$6x(x-5)=0$$`, r`$$x=0,\quad x=5$$`],
          },
        ],
      },
      {
        id: 'E2007',
        num: r`8`,
        prob: r`$2x-\sqrt{9x+1}=6$`,
        sols: [
          {
            id: 'E2007.a',
            kind: 'L1',
            label: r`בידוד השורש וריבוע`,
            answer: r`$x=7$`,
            steps: [
              {
                t: r`מבודדים את השורש: $\sqrt{9x+1}=2x-6$, ולכן $2x-6\ge 0 \Rightarrow x\ge 3$.`,
                refs: ['L1.sqrt'],
                why: r`מעלים בריבוע רק אחרי שהשורש לבדו באגף אחד, אחרת הריבוע לא מעלים את השורש.`,
              },
              {
                t: r`מעלים בריבוע: $9x+1=4x^2-24x+36 \Rightarrow 4x^2-33x+35=0$.`,
                refs: [],
              },
              {
                t: r`$x_{1,2}=\dfrac{33\pm\sqrt{1089-560}}{8}=\dfrac{33\pm 23}{8}$, כלומר $x=7$ או $x=\tfrac54$.`,
                refs: ['H.quad'],
              },
              {
                t: r`$x=\tfrac54<3$ נפסל. בדיקה ל־$x=7$: $14-\sqrt{64}=14-8=6$ ✓`,
                refs: [],
              },
            ],
            math: [r`$$\sqrt{9x+1}=2x-6,\quad x\ge 3$$`, r`$$9x+1=4x^2-24x+36$$`, r`$$4x^2-33x+35=0$$`, r`$$x=\frac{33\pm 23}{8} \;\Rightarrow\; x=7,\ x=\tfrac54$$`, r`$$x=7$$`],
          },
        ],
      },
      {
        id: 'E2008',
        num: r`9`,
        prob: r`$\sqrt{5x^2+2x+4}=3x-4$`,
        sols: [
          {
            id: 'E2008.a',
            kind: 'L1',
            label: r`ריבוע ובדיקת סימן האגף`,
            answer: r`$x=6$`,
            steps: [
              {
                t: r`האגף הימני שווה לשורש: $3x-4\ge 0 \Rightarrow x\ge\tfrac43$.`,
                refs: ['L1.sqrt'],
              },
              {
                t: r`מעלים בריבוע: $5x^2+2x+4=9x^2-24x+16 \Rightarrow 4x^2-26x+12=0 \Rightarrow 2x^2-13x+6=0$.`,
                refs: [],
              },
              {
                t: r`$x_{1,2}=\dfrac{13\pm\sqrt{169-48}}{4}=\dfrac{13\pm 11}{4}$, כלומר $x=6$ או $x=\tfrac12$.`,
                refs: ['H.quad'],
              },
              {
                t: r`$x=\tfrac12<\tfrac43$ נפסל. בדיקה ל־$x=6$: $\sqrt{180+12+4}=\sqrt{196}=14=18-4$ ✓`,
                refs: [],
              },
            ],
            math: [r`$$3x-4\ge 0 \;\Rightarrow\; x\ge\tfrac43$$`, r`$$5x^2+2x+4=(3x-4)^2$$`, r`$$2x^2-13x+6=0$$`, r`$$x=\frac{13\pm 11}{4} \;\Rightarrow\; x=6,\ x=\tfrac12$$`, r`$$x=6$$`],
          },
        ],
      },
      {
        id: 'E2009',
        num: r`10`,
        prob: r`$x+5=\sqrt{3x^2+7x-10}$`,
        sols: [
          {
            id: 'E2009.a',
            kind: 'L1',
            label: r`ריבוע ובדיקת סימן האגף`,
            answer: r`$x=5$ או $x=-3.5$`,
            steps: [
              {
                t: r`האגף השמאלי שווה לשורש: $x+5\ge 0 \Rightarrow x\ge -5$.`,
                refs: ['L1.sqrt'],
              },
              {
                t: r`מעלים בריבוע: $x^2+10x+25=3x^2+7x-10 \Rightarrow 2x^2-3x-35=0$.`,
                refs: [],
              },
              {
                t: r`$x_{1,2}=\dfrac{3\pm\sqrt{9+280}}{4}=\dfrac{3\pm 17}{4}$, כלומר $x=5$ או $x=-3.5$. שניהם $\ge -5$.`,
                refs: ['H.quad'],
              },
              {
                t: r`בדיקה: $x=5$: $10=\sqrt{100}$ ✓; $x=-3.5$: $1.5=\sqrt{36.75-24.5-10}=\sqrt{2.25}$ ✓`,
                refs: [],
              },
            ],
            math: [r`$$x+5\ge 0 \;\Rightarrow\; x\ge -5$$`, r`$$(x+5)^2=3x^2+7x-10$$`, r`$$2x^2-3x-35=0$$`, r`$$x=\frac{3\pm 17}{4}$$`, r`$$x=5,\quad x=-3.5$$`],
          },
        ],
      },
      {
        id: 'E2010',
        num: r`11`,
        prob: r`$\sqrt{3x^2+9x-14}-x=2$`,
        sols: [
          {
            id: 'E2010.a',
            kind: 'L1',
            label: r`בידוד השורש וריבוע`,
            answer: r`$x=2$`,
            steps: [
              {
                t: r`מבודדים: $\sqrt{3x^2+9x-14}=x+2$, ולכן $x\ge -2$.`,
                refs: ['L1.sqrt'],
              },
              {
                t: r`מעלים בריבוע: $3x^2+9x-14=x^2+4x+4 \Rightarrow 2x^2+5x-18=0$.`,
                refs: [],
              },
              {
                t: r`$x_{1,2}=\dfrac{-5\pm\sqrt{25+144}}{4}=\dfrac{-5\pm 13}{4}$, כלומר $x=2$ או $x=-4.5$.`,
                refs: ['H.quad'],
              },
              {
                t: r`$x=-4.5<-2$ נפסל. בדיקה ל־$x=2$: $\sqrt{12+18-14}-2=4-2=2$ ✓`,
                refs: [],
              },
            ],
            math: [r`$$\sqrt{3x^2+9x-14}=x+2,\quad x\ge -2$$`, r`$$3x^2+9x-14=x^2+4x+4$$`, r`$$2x^2+5x-18=0$$`, r`$$x=\frac{-5\pm 13}{4} \;\Rightarrow\; x=2,\ x=-4.5$$`, r`$$x=2$$`],
          },
        ],
      },
      {
        id: 'E2011',
        num: r`12`,
        prob: r`$\sqrt{2x+1}=\sqrt{x-3}+2$`,
        sols: [
          {
            id: 'E2011.a',
            kind: 'L1',
            label: r`ריבוע פעמיים`,
            answer: r`$x=4$ או $x=12$`,
            steps: [
              {
                t: r`תחום הגדרה: $x-3\ge 0 \Rightarrow x\ge 3$. שני האגפים אי־שליליים, מעלים בריבוע: $2x+1=x-3+4\sqrt{x-3}+4$.`,
                refs: ['L1.sqrt', 'H.sq'],
                why: r`באגף הימני יש סכום, ולכן הריבוע שלו הוא לפי נוסחת הריבוע של סכום, והשורש נשאר באיבר האמצעי.`,
              },
              {
                t: r`מבודדים את השורש שנשאר: $x=4\sqrt{x-3}$ (ולכן $x\ge 0$, שמתקיים).`,
                refs: [],
              },
              {
                t: r`ריבוע שוב: $x^2=16(x-3) \Rightarrow x^2-16x+48=0 \Rightarrow (x-4)(x-12)=0$.`,
                refs: ['L1.sumprod'],
              },
              {
                t: r`בדיקה: $x=4$: $\sqrt9=3=\sqrt1+2$ ✓; $x=12$: $\sqrt{25}=5=\sqrt9+2$ ✓`,
                refs: [],
              },
            ],
            math: [r`$$x\ge 3$$`, r`$$2x+1=x-3+4\sqrt{x-3}+4$$`, r`$$x=4\sqrt{x-3}$$`, r`$$x^2=16x-48$$`, r`$$(x-4)(x-12)=0$$`, r`$$x=4,\quad x=12$$`],
          },
        ],
      },
      {
        id: 'E2012',
        num: r`13`,
        prob: r`$\sqrt{3x+1}-\sqrt{4x+5}+\sqrt{x-4}=0$`,
        sols: [
          {
            id: 'E2012.a',
            kind: 'L1',
            label: r`שורש אחד מול שניים`,
            answer: r`$x=5$`,
            steps: [
              {
                t: r`מסדרים כך שבכל אגף יש רק פלוסים: $\sqrt{3x+1}+\sqrt{x-4}=\sqrt{4x+5}$. תחום הגדרה: $x\ge 4$.`,
                refs: [],
                why: r`כששני האגפים סכומים של שורשים, שניהם אי־שליליים ומותר להעלות בריבוע.`,
              },
              {
                t: r`מעלים בריבוע: $3x+1+x-4+2\sqrt{(3x+1)(x-4)}=4x+5$, ומכאן $2\sqrt{(3x+1)(x-4)}=8$.`,
                refs: ['L1.sqrt', 'H.sq'],
              },
              {
                t: r`$\sqrt{(3x+1)(x-4)}=4 \Rightarrow 3x^2-11x-4=16 \Rightarrow 3x^2-11x-20=0$.`,
                refs: [],
              },
              {
                t: r`$x_{1,2}=\dfrac{11\pm\sqrt{121+240}}{6}=\dfrac{11\pm 19}{6}$: $x=5$ או $x=-\tfrac43$ (מחוץ לתחום). בדיקה ל־$x=5$: $4-5+1=0$ ✓`,
                refs: ['H.quad'],
              },
            ],
            math: [r`$$\sqrt{3x+1}+\sqrt{x-4}=\sqrt{4x+5},\quad x\ge 4$$`, r`$$4x-3+2\sqrt{(3x+1)(x-4)}=4x+5$$`, r`$$\sqrt{(3x+1)(x-4)}=4$$`, r`$$3x^2-11x-20=0$$`, r`$$x=\frac{11\pm 19}{6} \;\Rightarrow\; x=5$$`],
          },
        ],
      },
      {
        id: 'E2013',
        num: r`14`,
        prob: r`$\sqrt{2x-1}-\sqrt{x}=2$`,
        sols: [
          {
            id: 'E2013.a',
            kind: 'L1',
            label: r`ריבוע פעמיים`,
            answer: r`$x=25$`,
            steps: [
              {
                t: r`מעבירים: $\sqrt{2x-1}=\sqrt x+2$. תחום הגדרה: $x\ge\tfrac12$.`,
                refs: [],
              },
              {
                t: r`ריבוע: $2x-1=x+4\sqrt x+4 \Rightarrow x-5=4\sqrt x$, ולכן $x\ge 5$.`,
                refs: ['L1.sqrt', 'H.sq'],
              },
              {
                t: r`ריבוע שוב: $x^2-10x+25=16x \Rightarrow x^2-26x+25=0 \Rightarrow (x-1)(x-25)=0$.`,
                refs: ['L1.sumprod'],
              },
              {
                t: r`$x=1<5$ נפסל. בדיקה ל־$x=25$: $\sqrt{49}-\sqrt{25}=7-5=2$ ✓`,
                refs: [],
              },
            ],
            math: [r`$$\sqrt{2x-1}=\sqrt x+2$$`, r`$$2x-1=x+4\sqrt x+4$$`, r`$$x-5=4\sqrt x,\quad x\ge 5$$`, r`$$x^2-26x+25=0$$`, r`$$(x-1)(x-25)=0$$`, r`$$x=25$$`],
          },
        ],
      },
      {
        id: 'E2014',
        num: r`15`,
        prob: r`$\sqrt{x+4}+\sqrt{2x-9}=4$`,
        sols: [
          {
            id: 'E2014.a',
            kind: 'L1',
            label: r`בידוד שורש וריבוע פעמיים`,
            answer: r`$x=5$`,
            steps: [
              {
                t: r`תחום הגדרה: $2x-9\ge 0 \Rightarrow x\ge 4.5$. מבודדים: $\sqrt{2x-9}=4-\sqrt{x+4}$.`,
                refs: [],
              },
              {
                t: r`ריבוע: $2x-9=16-8\sqrt{x+4}+x+4 \Rightarrow 8\sqrt{x+4}=29-x$, ולכן $x\le 29$.`,
                refs: ['L1.sqrt', 'H.sq'],
              },
              {
                t: r`ריבוע שוב: $64(x+4)=841-58x+x^2 \Rightarrow x^2-122x+585=0$.`,
                refs: [],
              },
              {
                t: r`$x_{1,2}=\dfrac{122\pm\sqrt{14884-2340}}{2}=\dfrac{122\pm 112}{2}$: $x=5$ או $x=117$ (נפסל, $>29$). בדיקה ל־$x=5$: $\sqrt9+\sqrt1=4$ ✓`,
                refs: ['H.quad'],
              },
            ],
            math: [r`$$\sqrt{2x-9}=4-\sqrt{x+4},\quad x\ge 4.5$$`, r`$$2x-9=20+x-8\sqrt{x+4}$$`, r`$$8\sqrt{x+4}=29-x$$`, r`$$x^2-122x+585=0$$`, r`$$x=\frac{122\pm 112}{2} \;\Rightarrow\; x=5$$`],
          },
        ],
      },
      {
        id: 'E2015',
        num: r`16`,
        prob: r`$\sqrt{3x+1}+\sqrt{5-5x}-\sqrt{5x-1}=0$`,
        sols: [
          {
            id: 'E2015.a',
            kind: 'L1',
            graph: {
              x: [-1, 2],
              marks: [
                { from: -1 / 3, to: Infinity, closed: true, label: r`3x+1\ge 0`, tone: 'a' },
                { from: 0.2, to: Infinity, closed: true, label: r`5x-1\ge 0`, tone: 'a' },
                { from: -Infinity, to: 1, closed: true, label: r`5-5x\ge 0`, tone: 'b' },
                { from: 0.2, to: 1, closed: true, label: r`\tfrac15\le x\le 1` },
              ],
            },
            label: r`תחום הגדרה מכריע`,
            answer: r`$x=1$`,
            steps: [
              {
                t: r`תחום הגדרה: $3x+1\ge 0$, $5-5x\ge 0$, $5x-1\ge 0$, כלומר $\tfrac15\le x\le 1$.`,
                refs: ['L1.andor'],
              },
              {
                t: r`מסדרים: $\sqrt{3x+1}+\sqrt{5-5x}=\sqrt{5x-1}$ ומעלים בריבוע: $3x+1+5-5x+2\sqrt{(3x+1)(5-5x)}=5x-1$.`,
                refs: ['L1.sqrt', 'H.sq'],
              },
              {
                t: r`$2\sqrt{(3x+1)(5-5x)}=7x-7$. האגף השמאלי אי־שלילי, ולכן $7x-7\ge 0 \Rightarrow x\ge 1$. יחד עם $x\le 1$: רק $x=1$.`,
                refs: ['L1.sqrt'],
                why: r`במקום להעלות שוב בריבוע, תנאי הסימן והתחום משאירים מועמד יחיד.`,
              },
              {
                t: r`בדיקה: $\sqrt4+\sqrt0-\sqrt4=0$ ✓`,
                refs: [],
              },
            ],
            math: [r`$$\tfrac15\le x\le 1$$`, r`$$\sqrt{3x+1}+\sqrt{5-5x}=\sqrt{5x-1}$$`, r`$$6-2x+2\sqrt{(3x+1)(5-5x)}=5x-1$$`, r`$$2\sqrt{(3x+1)(5-5x)}=7x-7 \;\Rightarrow\; x\ge 1$$`, r`$$x=1$$`],
          },
        ],
      },
    ],
  },
  {
    id: 'G201',
    lesson: 'L1',
    homework: 'L1',
    title: r`משוואות ממעלה שלישית ויותר`,
    pdf: GENERAL_PDF,
    page: 55,
    ex: [
      {
        id: 'E2016',
        num: r`1`,
        prob: r`$x^3+4x^2=0$`,
        sols: [
          {
            id: 'E2016.g',
            kind: 'generic',
            label: r`הוצאת גורם משותף`,
            answer: r`$x=0$ או $x=-4$`,
            steps: [
              {
                t: r`מוציאים גורם משותף: $x^2(x+4)=0$.`,
                refs: [],
                why: r`מכפלה מתאפסת רק כשאחד הגורמים מתאפס, ולכן אסור לחלק ב־$x$ — מאבדים את הפתרון $x=0$.`,
              },
              {
                t: r`$x^2=0 \Rightarrow x=0$, או $x+4=0 \Rightarrow x=-4$.`,
                refs: [],
              },
            ],
            math: [r`$$x^2(x+4)=0$$`, r`$$x=0,\quad x=-4$$`],
          },
        ],
      },
      {
        id: 'E2017',
        num: r`2`,
        prob: r`$x^5+x^4=0$`,
        sols: [
          {
            id: 'E2017.g',
            kind: 'generic',
            label: r`הוצאת גורם משותף`,
            answer: r`$x=0$ או $x=-1$`,
            steps: [
              {
                t: r`$x^4(x+1)=0$.`,
                refs: [],
              },
              {
                t: r`$x=0$ או $x=-1$.`,
                refs: [],
              },
            ],
            math: [r`$$x^4(x+1)=0$$`, r`$$x=0,\quad x=-1$$`],
          },
        ],
      },
      {
        id: 'E2018',
        num: r`3`,
        prob: r`$-x^4+81=0$`,
        sols: [
          {
            id: 'E2018.g',
            kind: 'generic',
            label: r`הפרש ריבועים`,
            answer: r`$x=3$ או $x=-3$`,
            steps: [
              {
                t: r`$x^4=81$, כלומר $(x^2-9)(x^2+9)=0$.`,
                refs: ['H.diffsq'],
              },
              {
                t: r`$x^2+9>0$ תמיד, ולכן רק $x^2=9 \Rightarrow x=\pm 3$.`,
                refs: [],
              },
            ],
            math: [r`$$x^4-81=0$$`, r`$$(x^2-9)(x^2+9)=0$$`, r`$$x^2=9$$`, r`$$x=\pm 3$$`],
          },
        ],
      },
      {
        id: 'E2019',
        num: r`4`,
        prob: r`$8x^5+8x=0$`,
        sols: [
          {
            id: 'E2019.g',
            kind: 'generic',
            label: r`הוצאת גורם משותף`,
            answer: r`$x=0$`,
            steps: [
              {
                t: r`$8x(x^4+1)=0$.`,
                refs: [],
              },
              {
                t: r`$x^4+1\ge 1>0$ לכל $x$, ולכן הפתרון היחיד הוא $x=0$.`,
                refs: [],
              },
            ],
            math: [r`$$8x(x^4+1)=0$$`, r`$$x=0$$`],
          },
        ],
      },
      {
        id: 'E2020',
        num: r`5`,
        prob: r`$x^3-6x^2+10x=0$`,
        sols: [
          {
            id: 'E2020.a',
            kind: 'L1',
            label: r`גורם משותף + דיסקרימיננטה`,
            answer: r`$x=0$`,
            steps: [
              {
                t: r`$x(x^2-6x+10)=0$.`,
                refs: [],
              },
              {
                t: r`לגורם הריבועי: $\Delta=36-40<0$, אין לו שורשים. נשאר $x=0$.`,
                refs: ['L1.disc'],
              },
            ],
            math: [r`$$x(x^2-6x+10)=0$$`, r`$$\Delta=36-40<0$$`, r`$$x=0$$`],
          },
        ],
      },
      {
        id: 'E2021',
        num: r`6`,
        prob: r`$4x^3-12x^2+9x=0$`,
        sols: [
          {
            id: 'E2021.g',
            kind: 'generic',
            label: r`גורם משותף + ריבוע של הפרש`,
            answer: r`$x=0$ או $x=1\tfrac12$`,
            steps: [
              {
                t: r`$x(4x^2-12x+9)=0$.`,
                refs: [],
              },
              {
                t: r`$4x^2-12x+9=(2x-3)^2$, ולכן $x(2x-3)^2=0$.`,
                refs: ['H.sq'],
              },
              {
                t: r`$x=0$ או $2x-3=0 \Rightarrow x=\tfrac32$.`,
                refs: [],
              },
            ],
            math: [r`$$x(4x^2-12x+9)=0$$`, r`$$x(2x-3)^2=0$$`, r`$$x=0,\quad x=\tfrac32$$`],
          },
        ],
      },
      {
        id: 'E2022',
        num: r`7`,
        prob: r`$\dfrac{2x^3-5x^2}{2x-5}=4$`,
        sols: [
          {
            id: 'E2022.g',
            kind: 'generic',
            label: r`צמצום אחרי הוצאת גורם`,
            answer: r`$x=2$ או $x=-2$`,
            steps: [
              {
                t: r`תחום הגדרה: $2x-5\ne 0 \Rightarrow x\ne\tfrac52$.`,
                refs: [],
              },
              {
                t: r`במונה: $2x^3-5x^2=x^2(2x-5)$, ומצמצמים עם המכנה: $x^2=4$.`,
                refs: [],
                why: r`מותר לצמצם כי בתחום ההגדרה $2x-5\ne 0$.`,
              },
              {
                t: r`$x=\pm 2$, שניהם בתחום.`,
                refs: [],
              },
            ],
            math: [r`$$x\ne\tfrac52$$`, r`$$\frac{x^2(2x-5)}{2x-5}=4$$`, r`$$x^2=4$$`, r`$$x=\pm 2$$`],
          },
        ],
      },
      {
        id: 'E2023',
        num: r`8`,
        prob: r`$\dfrac{x^3+x^2}{x+1}=x+20$`,
        sols: [
          {
            id: 'E2023.a',
            kind: 'L1',
            label: r`צמצום + סכום ומכפלה`,
            answer: r`$x=5$ או $x=-4$`,
            steps: [
              {
                t: r`תחום הגדרה: $x\ne -1$. במונה $x^2(x+1)$, מצמצמים: $x^2=x+20$.`,
                refs: [],
              },
              {
                t: r`$x^2-x-20=0$: סכום $1$ ומכפלה $-20$ — $(x-5)(x+4)=0$.`,
                refs: ['L1.sumprod'],
              },
              {
                t: r`$x=5$ או $x=-4$, שניהם בתחום.`,
                refs: [],
              },
            ],
            math: [r`$$x\ne -1$$`, r`$$x^2=x+20$$`, r`$$x^2-x-20=0$$`, r`$$(x-5)(x+4)=0$$`, r`$$x=5,\quad x=-4$$`],
          },
        ],
      },
      {
        id: 'E2024',
        num: r`9`,
        prob: r`$\dfrac{x^3-4x^2}{x-4}=x+12$`,
        sols: [
          {
            id: 'E2024.a',
            kind: 'L1',
            label: r`צמצום + סכום ומכפלה`,
            answer: r`$x=-3$`,
            steps: [
              {
                t: r`תחום הגדרה: $x\ne 4$. במונה $x^2(x-4)$, מצמצמים: $x^2=x+12$.`,
                refs: [],
              },
              {
                t: r`$x^2-x-12=0 \Rightarrow (x-4)(x+3)=0$.`,
                refs: ['L1.sumprod'],
              },
              {
                t: r`$x=4$ מחוץ לתחום ההגדרה — נפסל. נשאר $x=-3$.`,
                refs: [],
                why: r`הפתרון שנפסל הוא בדיוק הערך שמאפס את המכנה; לכן כותבים את התחום לפני שמצמצמים.`,
              },
            ],
            math: [r`$$x\ne 4$$`, r`$$x^2=x+12$$`, r`$$(x-4)(x+3)=0$$`, r`$$x=-3$$`],
          },
        ],
      },
      {
        id: 'E2025',
        num: r`10`,
        prob: r`$\dfrac{3x^3-48x}{x^2-4x}=x^2+8$`,
        sols: [
          {
            id: 'E2025.a',
            kind: 'L1',
            label: r`פירוק מונה ומכנה`,
            answer: r`$x=-1$`,
            steps: [
              {
                t: r`תחום הגדרה: $x^2-4x=x(x-4)\ne 0 \Rightarrow x\ne 0,\ x\ne 4$.`,
                refs: [],
              },
              {
                t: r`מונה: $3x(x^2-16)=3x(x-4)(x+4)$. מצמצמים ב־$x(x-4)$: $3(x+4)=x^2+8$.`,
                refs: ['H.diffsq'],
              },
              {
                t: r`$x^2-3x-4=0 \Rightarrow (x-4)(x+1)=0$. $x=4$ נפסל, נשאר $x=-1$.`,
                refs: ['L1.sumprod'],
              },
            ],
            math: [r`$$x\ne 0,\quad x\ne 4$$`, r`$$\frac{3x(x-4)(x+4)}{x(x-4)}=x^2+8$$`, r`$$3x+12=x^2+8$$`, r`$$(x-4)(x+1)=0$$`, r`$$x=-1$$`],
          },
        ],
      },
      {
        id: 'E2026',
        num: r`11`,
        prob: r`$\dfrac{x^4-9x^2}{x^2-4}=2x^2$`,
        sols: [
          {
            id: 'E2026.g',
            kind: 'generic',
            label: r`כפל במכנה והוצאת גורם`,
            answer: r`$x=0$`,
            steps: [
              {
                t: r`תחום הגדרה: $x\ne\pm 2$. כופלים במכנה: $x^4-9x^2=2x^2(x^2-4)$.`,
                refs: [],
              },
              {
                t: r`$x^2(x^2-9)-2x^2(x^2-4)=0 \Rightarrow x^2\big(x^2-9-2x^2+8\big)=0 \Rightarrow x^2(-x^2-1)=0$.`,
                refs: [],
              },
              {
                t: r`$x^2+1>0$ תמיד, ולכן $x=0$ (בתחום).`,
                refs: [],
              },
            ],
            math: [r`$$x\ne\pm 2$$`, r`$$x^4-9x^2=2x^4-8x^2$$`, r`$$x^4+x^2=0$$`, r`$$x^2(x^2+1)=0$$`, r`$$x=0$$`],
          },
        ],
      },
      {
        id: 'E2027',
        num: r`12`,
        prob: r`$\dfrac{x^3-2x^2}{x-2}=4x-4$`,
        sols: [
          {
            id: 'E2027.g',
            kind: 'generic',
            label: r`צמצום ובדיקת התחום`,
            answer: r`אין פתרון`,
            steps: [
              {
                t: r`תחום הגדרה: $x\ne 2$. במונה $x^2(x-2)$, מצמצמים: $x^2=4x-4$.`,
                refs: [],
              },
              {
                t: r`$x^2-4x+4=0 \Rightarrow (x-2)^2=0 \Rightarrow x=2$.`,
                refs: ['H.sq'],
              },
              {
                t: r`אבל $x=2$ מחוץ לתחום ההגדרה, ולכן למשוואה אין פתרון.`,
                refs: [],
              },
            ],
            math: [r`$$x\ne 2$$`, r`$$x^2=4x-4$$`, r`$$(x-2)^2=0 \;\Rightarrow\; x=2$$`, r`$$x=2\notin D \;\Rightarrow\; \varnothing$$`],
          },
        ],
      },
    ],
  },
  {
    id: 'G202',
    lesson: 'L1',
    homework: 'L1',
    title: r`משוואות — הצבה, שורשים ומערכות`,
    pdf: GENERAL_PDF,
    page: 56,
    ex: [
      {
        id: 'E2028',
        num: r`1`,
        prob: r`$\dfrac{x^2+1}{x-4}-\dfrac{x^2-1}{x+3}=23$`,
        sols: [
          {
            id: 'E2028.g',
            kind: 'generic',
            label: r`כפל במכנה המשותף`,
            answer: r`$x=5$ או $x=-\tfrac{55}{16}$`,
            steps: [
              {
                t: r`תחום הגדרה: $x\ne 4,\ x\ne -3$. כופלים ב־$(x-4)(x+3)$: $(x^2+1)(x+3)-(x^2-1)(x-4)=23(x-4)(x+3)$.`,
                refs: [],
              },
              {
                t: r`פותחים: אגף שמאל $=x^3+3x^2+x+3-(x^3-4x^2-x+4)=7x^2+2x-1$; אגף ימין $=23x^2-23x-276$.`,
                refs: [],
                why: r`האיברים $x^3$ מתבטלים, ונשארת משוואה ריבועית.`,
              },
              {
                t: r`$16x^2-25x-275=0$: $x_{1,2}=\dfrac{25\pm\sqrt{625+17600}}{32}=\dfrac{25\pm 135}{32}$, כלומר $x=5$ או $x=-\tfrac{110}{32}=-\tfrac{55}{16}$. שניהם בתחום.`,
                refs: ['H.quad'],
              },
            ],
            math: [r`$$x\ne 4,\quad x\ne -3$$`, r`$$(x^2+1)(x+3)-(x^2-1)(x-4)=23(x-4)(x+3)$$`, r`$$7x^2+2x-1=23x^2-23x-276$$`, r`$$16x^2-25x-275=0$$`, r`$$x=\frac{25\pm 135}{32} \;\Rightarrow\; x=5,\ x=-\tfrac{55}{16}$$`],
          },
        ],
      },
      {
        id: 'E2029',
        num: r`2`,
        prob: r`$\dfrac{x^2+x-5}{x}+\dfrac{3x}{x^2+x-5}+4=0$`,
        sols: [
          {
            id: 'E2029.a',
            kind: 'L1',
            label: r`הצבה $t$ והופכי`,
            answer: r`$x=1$, $x=-5$, $x=-1+\sqrt6$ או $x=-1-\sqrt6$`,
            steps: [
              {
                t: r`תחום הגדרה: $x\ne 0$ ו־$x^2+x-5\ne 0$. השבר השני הוא ההופכי של הראשון, ולכן מציבים $t=\dfrac{x^2+x-5}{x}$: $t+\dfrac3t+4=0$.`,
                refs: [],
                why: r`הצבה הופכת משוואה מסורבלת למשוואה ריבועית קצרה ב־$t$.`,
              },
              {
                t: r`כופלים ב־$t$: $t^2+4t+3=0 \Rightarrow (t+1)(t+3)=0$, כלומר $t=-1$ או $t=-3$.`,
                refs: ['L1.sumprod'],
              },
              {
                t: r`$t=-1$: $x^2+x-5=-x \Rightarrow x^2+2x-5=0 \Rightarrow x=\dfrac{-2\pm\sqrt{24}}{2}=-1\pm\sqrt6$.`,
                refs: ['H.quad'],
              },
              {
                t: r`$t=-3$: $x^2+x-5=-3x \Rightarrow x^2+4x-5=0 \Rightarrow (x+5)(x-1)=0$, כלומר $x=1$ או $x=-5$. כל הפתרונות בתחום (למשל $x=1$: $t=-3$, בדיקה $-3-1+4=0$ ✓).`,
                refs: ['L1.sumprod'],
              },
            ],
            math: [r`$$t=\frac{x^2+x-5}{x}:\quad t+\frac3t+4=0$$`, r`$$t^2+4t+3=0 \;\Rightarrow\; t=-1,\ t=-3$$`, r`$$x^2+2x-5=0 \;\Rightarrow\; x=-1\pm\sqrt6$$`, r`$$x^2+4x-5=0 \;\Rightarrow\; x=1,\ x=-5$$`],
          },
        ],
      },
      {
        id: 'E2030',
        num: r`3`,
        prob: r`$\dfrac{x^2+1}{x}+\dfrac{x}{x^2+1}=2.9$`,
        sols: [
          {
            id: 'E2030.a',
            kind: 'L1',
            label: r`הצבה $t$ והופכי`,
            answer: r`$x=2$ או $x=\tfrac12$`,
            steps: [
              {
                t: r`תחום הגדרה: $x\ne 0$. מציבים $t=\dfrac{x^2+1}{x}$: $t+\dfrac1t=2.9$.`,
                refs: [],
              },
              {
                t: r`$t^2-2.9t+1=0 \Rightarrow 10t^2-29t+10=0$: $t=\dfrac{29\pm\sqrt{841-400}}{20}=\dfrac{29\pm 21}{20}$, כלומר $t=2.5$ או $t=0.4$.`,
                refs: ['H.quad'],
              },
              {
                t: r`$t=2.5$: $x^2+1=2.5x \Rightarrow 2x^2-5x+2=0 \Rightarrow x=\dfrac{5\pm 3}{4}$, כלומר $x=2$ או $x=\tfrac12$.`,
                refs: ['H.quad'],
              },
              {
                t: r`$t=0.4$: $x^2-0.4x+1=0$, $\Delta=0.16-4<0$ — אין פתרון.`,
                refs: ['L1.disc'],
              },
            ],
            math: [r`$$t=\frac{x^2+1}{x}:\quad t+\frac1t=2.9$$`, r`$$10t^2-29t+10=0 \;\Rightarrow\; t=2.5,\ t=0.4$$`, r`$$2x^2-5x+2=0 \;\Rightarrow\; x=2,\ x=\tfrac12$$`, r`$$x^2-0.4x+1=0:\ \Delta<0$$`],
          },
        ],
      },
      {
        id: 'E2031',
        num: r`4`,
        prob: r`$\dfrac{21}{x^2-4x+10}-x^2+4x=6$`,
        sols: [
          {
            id: 'E2031.a',
            kind: 'L1',
            label: r`הצבה $t=x^2-4x$`,
            answer: r`$x=1$ או $x=3$`,
            steps: [
              {
                t: r`הביטוי $x^2-4x$ חוזר פעמיים, מציבים $t=x^2-4x$: $\dfrac{21}{t+10}-t=6$. (המכנה $x^2-4x+10$ תמיד חיובי, $\Delta<0$.)`,
                refs: ['L1.disc'],
              },
              {
                t: r`כופלים ב־$t+10$: $21-t(t+10)=6(t+10) \Rightarrow t^2+16t+39=0 \Rightarrow (t+3)(t+13)=0$.`,
                refs: ['L1.sumprod'],
              },
              {
                t: r`$t=-3$: $x^2-4x+3=0 \Rightarrow (x-1)(x-3)=0$, כלומר $x=1$ או $x=3$.`,
                refs: ['L1.sumprod'],
              },
              {
                t: r`$t=-13$: $x^2-4x+13=0$, $\Delta=16-52<0$ — אין פתרון. בדיקה ל־$x=1$: $\tfrac{21}{7}-1+4=6$ ✓`,
                refs: ['L1.disc'],
              },
            ],
            math: [r`$$t=x^2-4x:\quad \frac{21}{t+10}-t=6$$`, r`$$t^2+16t+39=0 \;\Rightarrow\; t=-3,\ t=-13$$`, r`$$x^2-4x+3=0 \;\Rightarrow\; x=1,\ x=3$$`, r`$$x^2-4x+13=0:\ \Delta<0$$`],
          },
        ],
      },
      {
        id: 'E2032',
        num: r`5`,
        prob: r`$\left(\dfrac{x^2+6}{x^2-4}\right)^2=\left(\dfrac{5x}{4-x^2}\right)^2$`,
        sols: [
          {
            id: 'E2032.a',
            kind: 'L1',
            label: r`ריבועים שווים — בסיסים שווים או נגדיים`,
            answer: r`$x=3$ או $x=-3$`,
            steps: [
              {
                t: r`תחום הגדרה: $x\ne\pm 2$. $(4-x^2)^2=(x^2-4)^2$, ולכן המכנים בריבוע שווים, ונשאר $(x^2+6)^2=(5x)^2$.`,
                refs: [],
              },
              {
                t: r`ריבועים שווים ⟸ $x^2+6=5x$ או $x^2+6=-5x$.`,
                refs: [],
                why: r`$a^2=b^2$ מתקיים גם כש־$a=-b$, לא רק כש־$a=b$.`,
              },
              {
                t: r`$x^2-5x+6=0 \Rightarrow (x-2)(x-3)=0$: $x=2$ נפסל (מכנה), $x=3$ ✓. $x^2+5x+6=0 \Rightarrow (x+2)(x+3)=0$: $x=-2$ נפסל, $x=-3$ ✓.`,
                refs: ['L1.sumprod'],
              },
            ],
            math: [r`$$x\ne\pm 2$$`, r`$$(x^2+6)^2=(5x)^2$$`, r`$$x^2+6=\pm 5x$$`, r`$$x^2-5x+6=0 \;\Rightarrow\; x=3\ (x=2\ \text{נפסל})$$`, r`$$x^2+5x+6=0 \;\Rightarrow\; x=-3\ (x=-2\ \text{נפסל})$$`],
          },
        ],
      },
      {
        id: 'E2033',
        num: r`6`,
        prob: r`$\sqrt{x^3+8}+\sqrt[4]{x^3+8}=6$`,
        sols: [
          {
            id: 'E2033.a',
            kind: 'L1',
            label: r`הצבה $t=\sqrt[4]{x^3+8}$`,
            answer: r`$x=2$`,
            steps: [
              {
                t: r`מציבים $t=\sqrt[4]{x^3+8}\ge 0$; אז $\sqrt{x^3+8}=t^2$ והמשוואה היא $t^2+t-6=0$.`,
                refs: ['L1.sqrt', 'H.root'],
              },
              {
                t: r`$(t+3)(t-2)=0$: $t=-3$ נפסל (שורש אי־שלילי), $t=2$.`,
                refs: ['L1.sumprod'],
              },
              {
                t: r`$x^3+8=2^4=16 \Rightarrow x^3=8 \Rightarrow x=2$. בדיקה: $\sqrt{16}+\sqrt[4]{16}=4+2=6$ ✓`,
                refs: [],
              },
            ],
            math: [r`$$t=\sqrt[4]{x^3+8}\ge 0:\quad t^2+t-6=0$$`, r`$$(t+3)(t-2)=0 \;\Rightarrow\; t=2$$`, r`$$x^3+8=16 \;\Rightarrow\; x=2$$`],
          },
        ],
      },
      {
        id: 'E2034',
        num: r`7`,
        prob: r`$x^2-4x-6=\sqrt{2x^2-8x+12}$`,
        sols: [
          {
            id: 'E2034.a',
            kind: 'L1',
            label: r`הצבה $t=x^2-4x$ וריבוע`,
            answer: r`$x=6$ או $x=-2$`,
            steps: [
              {
                t: r`$2x^2-8x+12=2(x^2-4x)+12$, מציבים $t=x^2-4x$: $t-6=\sqrt{2t+12}$, ולכן $t\ge 6$.`,
                refs: ['L1.sqrt'],
              },
              {
                t: r`מעלים בריבוע: $t^2-12t+36=2t+12 \Rightarrow t^2-14t+24=0 \Rightarrow (t-2)(t-12)=0$. $t=2<6$ נפסל, $t=12$.`,
                refs: ['L1.sumprod'],
              },
              {
                t: r`$x^2-4x-12=0 \Rightarrow (x-6)(x+2)=0$, כלומר $x=6$ או $x=-2$. בדיקה ל־$x=6$: $36-24-6=6$ ו־$\sqrt{72-48+12}=6$ ✓`,
                refs: ['L1.sumprod'],
              },
            ],
            math: [r`$$t=x^2-4x:\quad t-6=\sqrt{2t+12},\ t\ge 6$$`, r`$$t^2-14t+24=0 \;\Rightarrow\; t=12$$`, r`$$x^2-4x-12=0$$`, r`$$x=6,\quad x=-2$$`],
          },
        ],
      },
      {
        id: 'E2035',
        num: r`8`,
        prob: r`$\begin{cases}x^3+y^3=35\\ x+y=5\end{cases}$`,
        sols: [
          {
            id: 'E2035.a',
            kind: 'L1',
            label: r`סכום חזקות שלישיות דרך סכום ומכפלה`,
            answer: r`$(2,3)$ או $(3,2)$`,
            steps: [
              {
                t: r`$x^3+y^3=(x+y)^3-3xy(x+y)$, ועם $x+y=5$: $125-15xy=35 \Rightarrow xy=6$.`,
                refs: ['H.cube'],
                why: r`פותחים $(x+y)^3$ לפי הנוסחה ומבודדים את $x^3+y^3$; כך המערכת הופכת לסכום ומכפלה.`,
              },
              {
                t: r`סכום $5$ ומכפלה $6$: $x,y$ הם שורשי $t^2-5t+6=0$, כלומר $2$ ו־$3$.`,
                refs: ['L1.sumprod'],
              },
              {
                t: r`$(x,y)=(2,3)$ או $(3,2)$. בדיקה: $8+27=35$ ✓`,
                refs: [],
              },
            ],
            math: [r`$$x^3+y^3=(x+y)^3-3xy(x+y)$$`, r`$$125-15xy=35 \;\Rightarrow\; xy=6$$`, r`$$t^2-5t+6=0 \;\Rightarrow\; t=2,3$$`, r`$$(2,3),\ (3,2)$$`],
          },
        ],
      },
      {
        id: 'E2036',
        num: r`9`,
        prob: r`$\begin{cases}\dfrac xy-\dfrac yx=\dfrac56\\[6pt] x^2-y^2=5\end{cases}$`,
        sols: [
          {
            id: 'E2036.g',
            kind: 'generic',
            label: r`מכנה משותף ושימוש במשוואה השנייה`,
            answer: r`$(3,2)$ או $(-3,-2)$`,
            steps: [
              {
                t: r`תחום הגדרה: $x,y\ne 0$. במשוואה הראשונה מכנה משותף: $\dfrac{x^2-y^2}{xy}=\dfrac56$, ולפי השנייה $x^2-y^2=5$, ולכן $\dfrac{5}{xy}=\dfrac56 \Rightarrow xy=6$.`,
                refs: [],
              },
              {
                t: r`מציבים $y=\dfrac6x$ בשנייה: $x^2-\dfrac{36}{x^2}=5 \Rightarrow x^4-5x^2-36=0 \Rightarrow (x^2-9)(x^2+4)=0$.`,
                refs: [],
              },
              {
                t: r`$x^2=9 \Rightarrow x=\pm 3$, ו־$y=\dfrac6x=\pm 2$ באותו סימן: $(3,2)$ או $(-3,-2)$.`,
                refs: [],
              },
            ],
            math: [r`$$\frac{x^2-y^2}{xy}=\frac56 \;\Rightarrow\; xy=6$$`, r`$$x^2-\frac{36}{x^2}=5$$`, r`$$x^4-5x^2-36=0 \;\Rightarrow\; x^2=9$$`, r`$$(3,2),\ (-3,-2)$$`],
          },
        ],
      },
      {
        id: 'E2037',
        num: r`10`,
        prob: r`$\begin{cases}x^2y^3=16\\ x^3y^2=2\end{cases}$`,
        sols: [
          {
            id: 'E2037.g',
            kind: 'generic',
            label: r`כפל וחילוק המשוואות`,
            answer: r`$\left(\tfrac12,\,4\right)$`,
            steps: [
              {
                t: r`כופלים את המשוואות: $x^5y^5=32 \Rightarrow (xy)^5=32 \Rightarrow xy=2$.`,
                refs: ['H.pow'],
              },
              {
                t: r`מחלקים את הראשונה בשנייה ($x,y\ne 0$): $\dfrac yx=8 \Rightarrow y=8x$.`,
                refs: ['H.pow'],
              },
              {
                t: r`$x\cdot 8x=2 \Rightarrow x^2=\tfrac14 \Rightarrow x=\pm\tfrac12$. $x=\tfrac12,\ y=4$: $\tfrac14\cdot 64=16$ ✓. $x=-\tfrac12,\ y=-4$: $x^2y^3=-16$ ✗.`,
                refs: [],
                why: r`חזקה אי־זוגית שומרת סימן, ולכן הזוג השלילי לא מקיים את המשוואה הראשונה.`,
              },
            ],
            math: [r`$$(xy)^5=32 \;\Rightarrow\; xy=2$$`, r`$$\frac yx=8 \;\Rightarrow\; y=8x$$`, r`$$8x^2=2 \;\Rightarrow\; x=\pm\tfrac12$$`, r`$$\left(\tfrac12,4\right)$$`],
          },
        ],
      },
      {
        id: 'E2038',
        num: r`11`,
        prob: r`$\begin{cases}x^2+xy+y^2=91\\ x+\sqrt{xy}+y=13\end{cases}$ &nbsp; (רמז: $t=x+y$)`,
        sols: [
          {
            id: 'E2038.a',
            kind: 'L1',
            label: r`הצבה $t=x+y$, $s=\sqrt{xy}$`,
            answer: r`$(9,1)$ או $(1,9)$`,
            steps: [
              {
                t: r`מסמנים $t=x+y$ ו־$s=\sqrt{xy}\ge 0$, כך ש־$xy=s^2$. הראשונה: $x^2+xy+y^2=(x+y)^2-xy=t^2-s^2=91$. השנייה: $t+s=13$.`,
                refs: ['H.sq', 'L1.sqrt'],
              },
              {
                t: r`$t^2-s^2=(t-s)(t+s)=91$, ועם $t+s=13$: $t-s=7$. מכאן $t=10,\ s=3$.`,
                refs: ['H.diffsq'],
              },
              {
                t: r`$x+y=10,\ xy=9$: שורשי $u^2-10u+9=0$, כלומר $1$ ו־$9$. בדיקה: $81+9+1=91$ ✓, $9+3+1=13$ ✓`,
                refs: ['L1.sumprod'],
              },
            ],
            math: [r`$$t=x+y,\ s=\sqrt{xy}:\quad t^2-s^2=91,\ t+s=13$$`, r`$$(t-s)(t+s)=91 \;\Rightarrow\; t-s=7$$`, r`$$t=10,\ s=3 \;\Rightarrow\; x+y=10,\ xy=9$$`, r`$$(9,1),\ (1,9)$$`],
          },
        ],
      },
      {
        id: 'E2039',
        num: r`12`,
        prob: r`$\begin{cases}\sqrt{\dfrac yx}-2\sqrt{\dfrac xy}=1\\[8pt] \sqrt{5x+y}+\sqrt{5x-y}=4\end{cases}$`,
        sols: [
          {
            id: 'E2039.a',
            kind: 'L1',
            label: r`הצבה $u=\sqrt{y/x}$`,
            answer: r`$(1,4)$`,
            steps: [
              {
                t: r`מציבים $u=\sqrt{\dfrac yx}>0$; אז $\sqrt{\dfrac xy}=\dfrac1u$ והראשונה היא $u-\dfrac2u=1 \Rightarrow u^2-u-2=0 \Rightarrow (u-2)(u+1)=0$.`,
                refs: ['L1.sumprod'],
              },
              {
                t: r`$u=2$ (השלילי נפסל): $\dfrac yx=4 \Rightarrow y=4x$.`,
                refs: ['L1.sqrt'],
              },
              {
                t: r`בשנייה: $\sqrt{9x}+\sqrt{x}=4 \Rightarrow 3\sqrt x+\sqrt x=4 \Rightarrow \sqrt x=1 \Rightarrow x=1,\ y=4$. בדיקה: $\sqrt4-2\sqrt{\tfrac14}=2-1=1$ ✓, $\sqrt9+\sqrt1=4$ ✓`,
                refs: ['H.root'],
              },
            ],
            math: [r`$$u=\sqrt{\tfrac yx}:\quad u-\frac2u=1 \;\Rightarrow\; u=2$$`, r`$$y=4x$$`, r`$$\sqrt{9x}+\sqrt x=4 \;\Rightarrow\; \sqrt x=1$$`, r`$$(1,4)$$`],
          },
        ],
      },
      {
        id: 'E2040',
        num: r`13`,
        prob: r`$\begin{cases}\sqrt[4]{x+y}+\sqrt[4]{x-y}=4\\ \sqrt{x+y}-\sqrt{x-y}=8\end{cases}$`,
        sols: [
          {
            id: 'E2040.g',
            kind: 'generic',
            label: r`הצבה $a=\sqrt[4]{x+y},\ b=\sqrt[4]{x-y}$`,
            answer: r`$(41,40)$`,
            steps: [
              {
                t: r`מסמנים $a=\sqrt[4]{x+y}$, $b=\sqrt[4]{x-y}$ ($a,b\ge 0$); אז $\sqrt{x+y}=a^2$, $\sqrt{x-y}=b^2$: $a+b=4,\ a^2-b^2=8$.`,
                refs: ['H.root'],
              },
              {
                t: r`$a^2-b^2=(a-b)(a+b)=8 \Rightarrow a-b=2$. עם $a+b=4$: $a=3,\ b=1$.`,
                refs: ['H.diffsq'],
              },
              {
                t: r`$x+y=3^4=81,\ x-y=1$: $x=41,\ y=40$. בדיקה: $3+1=4$ ✓, $9-1=8$ ✓`,
                refs: [],
              },
            ],
            math: [r`$$a+b=4,\quad a^2-b^2=8$$`, r`$$a-b=2 \;\Rightarrow\; a=3,\ b=1$$`, r`$$x+y=81,\quad x-y=1$$`, r`$$(41,40)$$`],
          },
        ],
      },
      {
        id: 'E2041',
        num: r`14`,
        prob: r`$\begin{cases}x-y=8a^2\\ \sqrt x+\sqrt y=4a\end{cases}$`,
        sols: [
          {
            id: 'E2041.g',
            kind: 'generic',
            label: r`הפרש ריבועים של שורשים`,
            answer: r`$x=9a^2,\ y=a^2$ (עבור $a\ge 0$)`,
            steps: [
              {
                t: r`$x-y=(\sqrt x)^2-(\sqrt y)^2=(\sqrt x-\sqrt y)(\sqrt x+\sqrt y)$, ולכן $8a^2=(\sqrt x-\sqrt y)\cdot 4a \Rightarrow \sqrt x-\sqrt y=2a$.`,
                refs: ['H.diffsq'],
                why: r`צריך $a\ne 0$ כדי לחלק; עבור $a=0$ המערכת נותנת $x=y=0$, שמתאים לאותה נוסחה.`,
              },
              {
                t: r`חיבור עם $\sqrt x+\sqrt y=4a$: $2\sqrt x=6a \Rightarrow \sqrt x=3a$, ואז $\sqrt y=a$.`,
                refs: [],
              },
              {
                t: r`$x=9a^2,\ y=a^2$. סכום שורשים אי־שלילי, ולכן דרוש $a\ge 0$. בדיקה: $9a^2-a^2=8a^2$ ✓, $3a+a=4a$ ✓`,
                refs: [],
              },
            ],
            math: [r`$$(\sqrt x-\sqrt y)(\sqrt x+\sqrt y)=8a^2$$`, r`$$\sqrt x-\sqrt y=2a$$`, r`$$\sqrt x=3a,\quad \sqrt y=a$$`, r`$$x=9a^2,\quad y=a^2$$`],
          },
        ],
      },
      {
        id: 'E2042',
        num: r`15`,
        prob: r`$\begin{cases}\sqrt{\dfrac{x+y}{2}}+\sqrt{\dfrac{x-y}{3}}=14\\[8pt] \sqrt{\dfrac{x+y}{8}}-\sqrt{\dfrac{x-y}{12}}=3\end{cases}$`,
        sols: [
          {
            id: 'E2042.g',
            kind: 'generic',
            label: r`הצבה $p,q$ לשורשים`,
            answer: r`$(124,76)$`,
            steps: [
              {
                t: r`מסמנים $p=\sqrt{\dfrac{x+y}{2}}$, $q=\sqrt{\dfrac{x-y}{3}}$. אז $\sqrt{\dfrac{x+y}{8}}=\sqrt{\dfrac{x+y}{2}\cdot\dfrac14}=\dfrac p2$ ובאותו אופן $\sqrt{\dfrac{x-y}{12}}=\dfrac q2$.`,
                refs: ['H.root'],
                why: r`המכנים 8 ו־12 הם פי 4 מ־2 ו־3, ושורש של רבע הוא חצי.`,
              },
              {
                t: r`המערכת: $p+q=14$, $\dfrac p2-\dfrac q2=3 \Rightarrow p-q=6$. מכאן $p=10,\ q=4$.`,
                refs: [],
              },
              {
                t: r`$\dfrac{x+y}{2}=100 \Rightarrow x+y=200$; $\dfrac{x-y}{3}=16 \Rightarrow x-y=48$. לכן $x=124,\ y=76$. בדיקה: $\sqrt{100}+\sqrt{16}=14$ ✓, $\sqrt{25}-\sqrt4=3$ ✓`,
                refs: [],
              },
            ],
            math: [r`$$p=\sqrt{\tfrac{x+y}{2}},\ q=\sqrt{\tfrac{x-y}{3}}:\quad p+q=14,\ p-q=6$$`, r`$$p=10,\quad q=4$$`, r`$$x+y=200,\quad x-y=48$$`, r`$$(124,76)$$`],
          },
        ],
      },
    ],
  },
];

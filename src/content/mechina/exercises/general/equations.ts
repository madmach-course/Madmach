import type { ExerciseGroup } from '../../../types';
import { GENERAL_PDF } from './_shared';

const r = String.raw;

/**
 * General booklet, chapters 4 and 6: linear equations, with parameters, quadratic, parametric and biquadratic equations,
 * all assigned at lesson 1 as review. Ids: E1000–E1999, G100–G199.
 * Review topics no lesson teaches: solutions are generic, except where lesson 1's sum-and-product factoring is the method.
 */
export const equations: ExerciseGroup[] = [
  {
    id: 'G100',
    lesson: 'L1',
    homework: 'L1',
    title: r`משוואות עם נעלם אחד`,
    pdf: GENERAL_PDF,
    page: 29,
    ex: [
      {
        id: 'E1000',
        num: r`1`,
        prob: r`$7x+40=58-2x$`,
        sols: [
          {
            id: 'E1000.g',
            kind: 'generic',
            label: r`העברת אגפים`,
            answer: r`$x=2$`,
            steps: [
              {
                t: r`מעבירים את $-2x$ שמאלה ואת $40$ ימינה: $9x=18$, ומחלקים ב־9.`,
                refs: [],
              },
            ],
            math: [r`$$7x+2x=58-40$$`, r`$$9x=18$$`, r`$$x=2$$`],
          },
        ],
      },
      {
        id: 'E1001',
        num: r`2`,
        prob: r`$x+6=46-7x$`,
        sols: [
          {
            id: 'E1001.g',
            kind: 'generic',
            label: r`העברת אגפים`,
            answer: r`$x=5$`,
            steps: [
              {
                t: r`מעבירים אגפים: $8x=40$.`,
                refs: [],
              },
            ],
            math: [r`$$x+7x=46-6$$`, r`$$8x=40$$`, r`$$x=5$$`],
          },
        ],
      },
      {
        id: 'E1002',
        num: r`3`,
        prob: r`$7(x+2)+4(x+6)=137$`,
        sols: [
          {
            id: 'E1002.g',
            kind: 'generic',
            label: r`פתיחת סוגריים`,
            answer: r`$x=9$`,
            steps: [
              {
                t: r`<b>פותחים סוגריים</b> ומכנסים איברים דומים.`,
                refs: [],
              },
              {
                t: r`$11x+38=137$, ולכן $11x=99$.`,
                refs: [],
              },
            ],
            math: [r`$$7x+14+4x+24=137$$`, r`$$11x=99$$`, r`$$x=9$$`],
          },
        ],
      },
      {
        id: 'E1003',
        num: r`4`,
        prob: r`$9x-5(x+2)=18$`,
        sols: [
          {
            id: 'E1003.g',
            kind: 'generic',
            label: r`פתיחת סוגריים`,
            answer: r`$x=7$`,
            steps: [
              {
                t: r`פותחים סוגריים — שימו לב שהמינוס כופל את כל הסוגריים: $9x-5x-10=18$.`,
                refs: [],
                why: r`המינוס שלפני הסוגריים משנה את הסימן של כל איבר בתוכם.`,
              },
            ],
            math: [r`$$9x-5x-10=18$$`, r`$$4x=28$$`, r`$$x=7$$`],
          },
        ],
      },
      {
        id: 'E1004',
        num: r`5`,
        prob: r`$4(5x-7)-3(2x-4)=12$`,
        sols: [
          {
            id: 'E1004.g',
            kind: 'generic',
            label: r`פתיחת סוגריים`,
            answer: r`$x=2$`,
            steps: [
              {
                t: r`<b>פותחים סוגריים</b> ומכנסים איברים דומים.`,
                refs: [],
              },
              {
                t: r`$14x-16=12$, ולכן $14x=28$.`,
                refs: [],
              },
            ],
            math: [r`$$20x-28-6x+12=12$$`, r`$$14x=28$$`, r`$$x=2$$`],
          },
        ],
      },
      {
        id: 'E1005',
        num: r`6`,
        prob: r`$x+5=x+12$`,
        sols: [
          {
            id: 'E1005.g',
            kind: 'generic',
            label: r`העברת אגפים`,
            answer: r`אין פתרון`,
            steps: [
              {
                t: r`מעבירים את $x$ שמאלה — הנעלם מתבטל ונשאר $5=12$, שקר. <b>אין פתרון.</b>`,
                refs: [],
                why: r`אם אחרי העברת אגפים נשאר שוויון בין שני מספרים שונים, אף $x$ לא יקיים את המשוואה.`,
              },
            ],
            math: [r`$$x-x=12-5$$`, r`$$0=7$$`, r`$$\text{אין פתרון}$$`],
          },
        ],
      },
      {
        id: 'E1006',
        num: r`7`,
        prob: r`$7(3x+4)-8(2x-7)=5x+84$`,
        sols: [
          {
            id: 'E1006.g',
            kind: 'generic',
            label: r`פתיחת סוגריים`,
            answer: r`כל $x$`,
            steps: [
              {
                t: r`<b>פותחים סוגריים</b> ומכנסים איברים דומים.`,
                refs: [],
              },
              {
                t: r`מתקבל $5x+84=5x+84$: שני האגפים זהים, ולכן <b>כל $x$</b> מקיים את המשוואה.`,
                refs: [],
                why: r`שוויון שמתקיים תמיד (זהות) נכון לכל ערך של $x$.`,
              },
            ],
            math: [r`$$21x+28-16x+56=5x+84$$`, r`$$5x+84=5x+84$$`, r`$$0=0$$`, r`$$\text{כל } x$$`],
          },
        ],
      },
      {
        id: 'E1007',
        num: r`8`,
        prob: r`$9(x+6)-(x+8)5=30-(x-4)6$`,
        sols: [
          {
            id: 'E1007.g',
            kind: 'generic',
            label: r`פתיחת סוגריים`,
            answer: r`$x=4$`,
            steps: [
              {
                t: r`<b>פותחים סוגריים</b> ומכנסים איברים דומים.`,
                refs: [],
              },
              {
                t: r`$4x+14=54-6x$, ולכן $10x=40$.`,
                refs: [],
              },
            ],
            math: [r`$$9x+54-5x-40=30-6x+24$$`, r`$$4x+14=54-6x$$`, r`$$10x=40$$`, r`$$x=4$$`],
          },
        ],
      },
      {
        id: 'E1008',
        num: r`9`,
        prob: r`$9x-(5x+3)=25$`,
        sols: [
          {
            id: 'E1008.g',
            kind: 'generic',
            label: r`פתיחת סוגריים`,
            answer: r`$x=7$`,
            steps: [
              {
                t: r`המינוס הופך את הסימנים בסוגריים: $9x-5x-3=25$.`,
                refs: [],
              },
            ],
            math: [r`$$9x-5x-3=25$$`, r`$$4x=28$$`, r`$$x=7$$`],
          },
        ],
      },
      {
        id: 'E1009',
        num: r`10`,
        prob: r`$8(x-6)+11(x+3)=19x-8$`,
        sols: [
          {
            id: 'E1009.g',
            kind: 'generic',
            label: r`פתיחת סוגריים`,
            answer: r`אין פתרון`,
            steps: [
              {
                t: r`<b>פותחים סוגריים</b> ומכנסים איברים דומים.`,
                refs: [],
              },
              {
                t: r`$19x-15=19x-8$: הנעלם מתבטל ונשאר $-15=-8$, שקר. <b>אין פתרון.</b>`,
                refs: [],
              },
            ],
            math: [r`$$8x-48+11x+33=19x-8$$`, r`$$19x-15=19x-8$$`, r`$$-15\neq-8$$`, r`$$\text{אין פתרון}$$`],
          },
        ],
      },
      {
        id: 'E1010',
        num: r`11`,
        prob: r`$\dfrac{x}{2}+\dfrac{x}{5}=14$`,
        sols: [
          {
            id: 'E1010.g',
            kind: 'generic',
            label: r`מכנה משותף`,
            answer: r`$x=20$`,
            steps: [
              {
                t: r`כופלים את כל המשוואה במכנה המשותף $10$: $5x+2x=140$.`,
                refs: [],
                why: r`הכפלה במכנה המשותף מסלקת את כל השברים בבת אחת.`,
              },
            ],
            math: [r`$$5x+2x=140$$`, r`$$7x=140$$`, r`$$x=20$$`],
          },
        ],
      },
      {
        id: 'E1011',
        num: r`12`,
        prob: r`$\dfrac{x}{10}-\dfrac{x}{15}=1$`,
        sols: [
          {
            id: 'E1011.g',
            kind: 'generic',
            label: r`מכנה משותף`,
            answer: r`$x=30$`,
            steps: [
              {
                t: r`כופלים ב־$30$: $3x-2x=30$.`,
                refs: [],
              },
            ],
            math: [r`$$3x-2x=30$$`, r`$$x=30$$`],
          },
        ],
      },
      {
        id: 'E1012',
        num: r`13`,
        prob: r`$\dfrac{x}{18}+\dfrac{x}{27}=\dfrac{x}{30}+32$`,
        sols: [
          {
            id: 'E1012.g',
            kind: 'generic',
            label: r`מכנה משותף`,
            answer: r`$x=540$`,
            steps: [
              {
                t: r`המכנה המשותף של $18,27,30$ הוא $270$. כופלים בו: $15x+10x=9x+8640$.`,
                refs: [],
                why: r`$270=2\cdot 27\cdot 5$ מתחלק בשלושת המכנים.`,
              },
              {
                t: r`$16x=8640$, ולכן $x=540$.`,
                refs: [],
              },
            ],
            math: [r`$$15x+10x=9x+8640$$`, r`$$16x=8640$$`, r`$$x=540$$`],
          },
        ],
      },
      {
        id: 'E1013',
        num: r`14`,
        prob: r`$\dfrac{5x+3}{18}-\dfrac{2x-6}{24}=1$`,
        sols: [
          {
            id: 'E1013.g',
            kind: 'generic',
            label: r`מכנה משותף`,
            answer: r`$x=3$`,
            steps: [
              {
                t: r`כופלים ב־$72$: $4(5x+3)-3(2x-6)=72$.`,
                refs: [],
              },
              {
                t: r`פותחים: $20x+12-6x+18=72$, כלומר $14x=42$.`,
                refs: [],
              },
            ],
            math: [r`$$4(5x+3)-3(2x-6)=72$$`, r`$$20x+12-6x+18=72$$`, r`$$14x=42$$`, r`$$x=3$$`],
          },
        ],
      },
      {
        id: 'E1014',
        num: r`15`,
        prob: r`$\dfrac{x}{80}=6+\dfrac{x-400}{100}$`,
        sols: [
          {
            id: 'E1014.g',
            kind: 'generic',
            label: r`מכנה משותף`,
            answer: r`$x=800$`,
            steps: [
              {
                t: r`כופלים ב־$400$: $5x=2400+4(x-400)$.`,
                refs: [],
              },
              {
                t: r`$5x=4x+800$, ולכן $x=800$.`,
                refs: [],
              },
            ],
            math: [r`$$5x=2400+4x-1600$$`, r`$$x=800$$`],
          },
        ],
      },
      {
        id: 'E1015',
        num: r`16`,
        prob: r`$\dfrac{x-7}{6}+\dfrac{7x+15}{4}=x+\dfrac{9x-31}{12}$`,
        sols: [
          {
            id: 'E1015.g',
            kind: 'generic',
            label: r`מכנה משותף`,
            answer: r`$x=-31$`,
            steps: [
              {
                t: r`כופלים ב־$12$: $2(x-7)+3(7x+15)=12x+9x-31$.`,
                refs: [],
              },
              {
                t: r`$23x+31=21x-31$, ולכן $2x=-62$.`,
                refs: [],
              },
            ],
            math: [r`$$2x-14+21x+45=12x+9x-31$$`, r`$$23x+31=21x-31$$`, r`$$2x=-62$$`, r`$$x=-31$$`],
          },
        ],
      },
      {
        id: 'E1016',
        num: r`17`,
        prob: r`$\dfrac{x-6}{3}-\dfrac{x-8}{4}+4x=\dfrac{x-6}{6}-\dfrac{x-12}{12}$`,
        sols: [
          {
            id: 'E1016.g',
            kind: 'generic',
            label: r`מכנה משותף`,
            answer: r`$x=0$`,
            steps: [
              {
                t: r`כופלים ב־$12$: $4(x-6)-3(x-8)+48x=2(x-6)-(x-12)$.`,
                refs: [],
              },
              {
                t: r`באגף שמאל $49x$, באגף ימין $x$, ולכן $48x=0$.`,
                refs: [],
              },
            ],
            math: [r`$$4x-24-3x+24+48x=2x-12-x+12$$`, r`$$49x=x$$`, r`$$x=0$$`],
          },
        ],
      },
      {
        id: 'E1017',
        num: r`18`,
        prob: r`$\dfrac{5}{12}x-\dfrac{7}{15}x=30-\dfrac{11}{20}x$`,
        sols: [
          {
            id: 'E1017.g',
            kind: 'generic',
            label: r`מכנה משותף`,
            answer: r`$x=60$`,
            steps: [
              {
                t: r`כופלים ב־$60$: $25x-28x=1800-33x$.`,
                refs: [],
              },
              {
                t: r`$30x=1800$.`,
                refs: [],
              },
            ],
            math: [r`$$25x-28x=1800-33x$$`, r`$$30x=1800$$`, r`$$x=60$$`],
          },
        ],
      },
      {
        id: 'E1018',
        num: r`19`,
        prob: r`$\dfrac{8(x+5)}{3}-\dfrac{7(x-2)}{4}=15-\dfrac{6(x+2)}{5}$`,
        sols: [
          {
            id: 'E1018.g',
            kind: 'generic',
            label: r`מכנה משותף`,
            answer: r`$x=-2$`,
            steps: [
              {
                t: r`כופלים ב־$60$: $160(x+5)-105(x-2)=900-72(x+2)$.`,
                refs: [],
              },
              {
                t: r`$55x+1010=756-72x$, ולכן $127x=-254$.`,
                refs: [],
              },
            ],
            math: [r`$$160x+800-105x+210=900-72x-144$$`, r`$$127x=-254$$`, r`$$x=-2$$`],
          },
        ],
      },
      {
        id: 'E1019',
        num: r`20`,
        prob: r`$3\left(\dfrac{x+4}{5}-\dfrac{x-5}{4}\right)-5\left(\dfrac{x-1}{3}-\dfrac{x+5}{6}\right)=11$`,
        sols: [
          {
            id: 'E1019.g',
            kind: 'generic',
            label: r`סידור בתוך הסוגריים`,
            answer: r`$x=1$`,
            steps: [
              {
                t: r`מסדרים כל סוגריים בנפרד: $\dfrac{x+4}{5}-\dfrac{x-5}{4}=\dfrac{41-x}{20}$ ו־$\dfrac{x-1}{3}-\dfrac{x+5}{6}=\dfrac{x-7}{6}$.`,
                refs: [],
              },
              {
                t: r`כופלים ב־$60$: $9(41-x)-50(x-7)=660$, כלומר $719-59x=660$.`,
                refs: [],
              },
            ],
            math: [r`$$\frac{3(41-x)}{20}-\frac{5(x-7)}{6}=11$$`, r`$$9(41-x)-50(x-7)=660$$`, r`$$59x=59$$`, r`$$x=1$$`],
          },
        ],
      },
      {
        id: 'E1020',
        num: r`21`,
        prob: r`$\dfrac{3x-5}{8}+\dfrac{17x-3}{5}=7+\dfrac{151x+8}{40}$`,
        sols: [
          {
            id: 'E1020.g',
            kind: 'generic',
            label: r`מכנה משותף`,
            answer: r`אין פתרון`,
            steps: [
              {
                t: r`כופלים ב־$40$: $5(3x-5)+8(17x-3)=280+151x+8$.`,
                refs: [],
              },
              {
                t: r`$151x-49=151x+288$ — הנעלם מתבטל ונשאר שקר. <b>אין פתרון.</b>`,
                refs: [],
              },
            ],
            math: [r`$$15x-25+136x-24=151x+288$$`, r`$$151x-49=151x+288$$`, r`$$\text{אין פתרון}$$`],
          },
        ],
      },
      {
        id: 'E1021',
        num: r`22`,
        prob: r`$3x-4[9-(x+8)]=2x-54$`,
        sols: [
          {
            id: 'E1021.g',
            kind: 'generic',
            label: r`סוגריים בתוך סוגריים`,
            answer: r`$x=-10$`,
            steps: [
              {
                t: r`קודם הסוגריים הפנימיים: $9-(x+8)=1-x$. ואז $3x-4(1-x)=2x-54$.`,
                refs: [],
                why: r`פותחים מבפנים החוצה, כדי לא לפספס סימן.`,
              },
              {
                t: r`$7x-4=2x-54$, ולכן $5x=-50$.`,
                refs: [],
              },
            ],
            math: [r`$$3x-4(1-x)=2x-54$$`, r`$$7x-4=2x-54$$`, r`$$5x=-50$$`, r`$$x=-10$$`],
          },
        ],
      },
      {
        id: 'E1022',
        num: r`23`,
        prob: r`$20-[3x-5(6-x)]=2x-10$`,
        sols: [
          {
            id: 'E1022.g',
            kind: 'generic',
            label: r`סוגריים בתוך סוגריים`,
            answer: r`$x=6$`,
            steps: [
              {
                t: r`בפנים: $3x-5(6-x)=8x-30$. ואז $20-(8x-30)=2x-10$.`,
                refs: [],
              },
              {
                t: r`$50-8x=2x-10$, ולכן $10x=60$.`,
                refs: [],
              },
            ],
            math: [r`$$20-(8x-30)=2x-10$$`, r`$$50-8x=2x-10$$`, r`$$10x=60$$`, r`$$x=6$$`],
          },
        ],
      },
    ],
  },
  {
    id: 'G101',
    lesson: 'L1',
    homework: 'L1',
    title: r`משוואות ממעלה ראשונה עם פרמטרים`,
    pdf: GENERAL_PDF,
    page: 32,
    ex: [
      {
        id: 'E1023',
        num: r`1`,
        prob: r`$mx-a=b$`,
        sols: [
          {
            id: 'E1023.g',
            kind: 'generic',
            label: r`בידוד $x$ ותנאי`,
            answer: r`$x=\dfrac{a+b}{m}$, כאשר $m\neq0$`,
            steps: [
              {
                t: r`מעבירים את $a$: $mx=a+b$. מחלקים ב־$m$ — מותר רק כש־$m\neq0$.`,
                refs: [],
                why: r`חלוקה בפרמטר דורשת תנאי: אם $m=0$ אין נעלם במשוואה (היא $0=a+b$ — תמיד או אף פעם).`,
              },
            ],
            math: [r`$$mx=a+b$$`, r`$$x=\frac{a+b}{m},\quad m\neq0$$`],
          },
        ],
      },
      {
        id: 'E1024',
        num: r`2`,
        prob: r`$2x(a+1)=2m+a$`,
        sols: [
          {
            id: 'E1024.g',
            kind: 'generic',
            label: r`בידוד $x$ ותנאי`,
            answer: r`$x=\dfrac{2m+a}{2(a+1)}$, כאשר $a\neq-1$`,
            steps: [
              {
                t: r`המקדם של $x$ הוא $2(a+1)$; מחלקים בו בתנאי $a\neq-1$.`,
                refs: [],
              },
            ],
            math: [r`$$x=\frac{2m+a}{2(a+1)},\quad a\neq-1$$`],
          },
        ],
      },
      {
        id: 'E1025',
        num: r`3`,
        prob: r`$4m-3cx+ax=3n-5ax$`,
        sols: [
          {
            id: 'E1025.g',
            kind: 'generic',
            label: r`כינוס המקדמים של $x$`,
            answer: r`$x=\dfrac{3n-4m}{3(2a-c)}$, כאשר $c\neq2a$`,
            steps: [
              {
                t: r`מעבירים את כל האיברים עם $x$ שמאלה ואת השאר ימינה: $x(6a-3c)=3n-4m$.`,
                refs: [],
              },
              {
                t: r`המקדם $6a-3c=3(2a-c)$ חייב להיות שונה מאפס.`,
                refs: [],
              },
            ],
            math: [r`$$ax+5ax-3cx=3n-4m$$`, r`$$x(6a-3c)=3n-4m$$`, r`$$x=\frac{3n-4m}{3(2a-c)},\quad c\neq2a$$`],
          },
        ],
      },
      {
        id: 'E1026',
        num: r`4`,
        prob: r`$\dfrac{ax+b}{x-5}=\dfrac{2b}{3}$`,
        sols: [
          {
            id: 'E1026.g',
            kind: 'generic',
            label: r`מכנה משותף ותחום הגדרה`,
            answer: r`$x=\dfrac{13b}{2b-3a}$, כאשר $b\neq\frac{3a}{2}$ וגם $b\neq-5a$`,
            steps: [
              {
                t: r`תחום הגדרה: $x\neq5$. כופלים ב־$3(x-5)$: $3(ax+b)=2b(x-5)$.`,
                refs: [],
              },
              {
                t: r`$x(3a-2b)=-13b$, ולכן $x=\dfrac{13b}{2b-3a}$ בתנאי $2b\neq3a$.`,
                refs: [],
              },
              {
                t: r`בודקים שהפתרון אינו $5$: $13b=5(2b-3a)$ קורה כש־$b=-5a$, ולכן דורשים $b\neq-5a$.`,
                refs: [],
                why: r`פתרון שמאפס מכנה אינו פתרון, ולכן הערך של הפרמטר שמוביל אליו נפסל.`,
              },
            ],
            math: [r`$$x\neq5$$`, r`$$3ax+3b=2bx-10b$$`, r`$$x(3a-2b)=-13b$$`, r`$$x=\frac{13b}{2b-3a},\quad b\neq\tfrac{3a}{2},\ b\neq-5a$$`],
          },
        ],
      },
      {
        id: 'E1027',
        num: r`5`,
        prob: r`$\dfrac{5x-m}{4}+\dfrac{2m-x}{3}-\dfrac{5mx}{6}=mx$`,
        sols: [
          {
            id: 'E1027.g',
            kind: 'generic',
            label: r`מכנה משותף`,
            answer: r`$x=\dfrac{5m}{22m-11}$, כאשר $m\neq\frac12$`,
            steps: [
              {
                t: r`כופלים ב־$12$: $3(5x-m)+4(2m-x)-10mx=12mx$.`,
                refs: [],
              },
              {
                t: r`$11x+5m=22mx$, ולכן $x(22m-11)=5m$; המקדם שונה מאפס כש־$m\neq\frac12$.`,
                refs: [],
              },
            ],
            math: [r`$$15x-3m+8m-4x-10mx=12mx$$`, r`$$11x+5m=22mx$$`, r`$$x=\frac{5m}{22m-11},\quad m\neq\tfrac12$$`],
          },
        ],
      },
      {
        id: 'E1028',
        num: r`6`,
        prob: r`$5ax-3(a^2-1)=ax+3$`,
        sols: [
          {
            id: 'E1028.g',
            kind: 'generic',
            label: r`כינוס המקדמים של $x$`,
            answer: r`$x=\dfrac{3a}{4}$, כאשר $a\neq0$`,
            steps: [
              {
                t: r`$5ax-ax=3a^2-3+3$, כלומר $4ax=3a^2$. מחלקים ב־$4a$ בתנאי $a\neq0$.`,
                refs: [],
                why: r`כש־$a=0$ המשוואה היא $3=3$ — כל $x$ מקיים אותה.`,
              },
            ],
            math: [r`$$4ax=3a^2$$`, r`$$x=\frac{3a}{4},\quad a\neq0$$`],
          },
        ],
      },
      {
        id: 'E1029',
        num: r`7`,
        prob: r`$5a(x-a)+x+b(x-a)=a$`,
        sols: [
          {
            id: 'E1029.g',
            kind: 'generic',
            label: r`כינוס המקדמים של $x$`,
            answer: r`$x=a$, כאשר $b\neq-5a-1$`,
            steps: [
              {
                t: r`פותחים: $x(5a+1+b)=a+5a^2+ab=a(5a+1+b)$.`,
                refs: [],
                why: r`אגף ימין מתפרק לאותו גורם בדיוק כמו המקדם של $x$.`,
              },
              {
                t: r`מחלקים ב־$5a+b+1$ (בתנאי שאינו אפס): $x=a$.`,
                refs: [],
              },
            ],
            math: [r`$$5ax-5a^2+x+bx-ab=a$$`, r`$$x(5a+b+1)=a(5a+b+1)$$`, r`$$x=a,\quad b\neq-5a-1$$`],
          },
        ],
      },
      {
        id: 'E1030',
        num: r`8`,
        prob: r`$5x-27a^2+75=3ax$`,
        sols: [
          {
            id: 'E1030.g',
            kind: 'generic',
            label: r`הפרש ריבועים`,
            answer: r`$x=-9a-15$, כאשר $a\neq\frac53$`,
            steps: [
              {
                t: r`$x(5-3a)=27a^2-75=3(3a-5)(3a+5)$.`,
                refs: ['H.diffsq'],
              },
              {
                t: r`$5-3a=-(3a-5)$, ולכן אחרי צמצום $x=-3(3a+5)$, בתנאי $a\neq\frac53$.`,
                refs: [],
              },
            ],
            math: [r`$$x(5-3a)=3(3a-5)(3a+5)$$`, r`$$x=-3(3a+5)=-9a-15,\quad a\neq\tfrac53$$`],
          },
        ],
      },
      {
        id: 'E1031',
        num: r`9`,
        prob: r`$m^2(x-1)=36x-12m+36$`,
        sols: [
          {
            id: 'E1031.g',
            kind: 'generic',
            label: r`ריבוע של הפרש`,
            answer: r`$x=\dfrac{m-6}{m+6}$, כאשר $m\neq\pm6$`,
            steps: [
              {
                t: r`$x(m^2-36)=m^2-12m+36=(m-6)^2$.`,
                refs: ['H.sq', 'H.diffsq'],
              },
              {
                t: r`$m^2-36=(m-6)(m+6)$; מצמצמים $m-6$ בתנאי $m\neq\pm6$.`,
                refs: [],
              },
            ],
            math: [r`$$x(m^2-36)=(m-6)^2$$`, r`$$x=\frac{(m-6)^2}{(m-6)(m+6)}=\frac{m-6}{m+6},\quad m\neq\pm6$$`],
          },
        ],
      },
      {
        id: 'E1032',
        num: r`10`,
        prob: r`$2-m(5+mx)=3m^2(1-mx)$`,
        sols: [
          {
            id: 'E1032.g',
            kind: 'generic',
            label: r`פירוק לגורמים`,
            answer: r`$x=\dfrac{m+2}{m^2}$, כאשר $m\neq0,\ m\neq\frac13$`,
            steps: [
              {
                t: r`פותחים ומעבירים: $3m^3x-m^2x=3m^2+5m-2$, כלומר $m^2x(3m-1)=(3m-1)(m+2)$.`,
                refs: [],
                why: r`$3m^2+5m-2=(3m-1)(m+2)$ — אותו גורם $3m-1$ בשני האגפים.`,
              },
              {
                t: r`מצמצמים $3m-1$ ומחלקים ב־$m^2$: $x=\dfrac{m+2}{m^2}$, בתנאי $m\neq0$ ו־$m\neq\frac13$.`,
                refs: [],
              },
            ],
            math: [r`$$2-5m-m^2x=3m^2-3m^3x$$`, r`$$m^2x(3m-1)=(3m-1)(m+2)$$`, r`$$x=\frac{m+2}{m^2},\quad m\neq0,\ \tfrac13$$`],
          },
        ],
      },
      {
        id: 'E1033',
        num: r`11`,
        prob: r`$ax-4(3x+1)=a^2(1-x)+5a$`,
        sols: [
          {
            id: 'E1033.g',
            kind: 'generic',
            label: r`פירוק לגורמים`,
            answer: r`$x=\dfrac{a+1}{a-3}$, כאשר $a\neq3,\ a\neq-4$`,
            steps: [
              {
                t: r`מכנסים: $x(a^2+a-12)=a^2+5a+4$.`,
                refs: [],
              },
              {
                t: r`$a^2+a-12=(a+4)(a-3)$ ו־$a^2+5a+4=(a+4)(a+1)$; מצמצמים $a+4$.`,
                refs: [],
                why: r`כדי לצמצם את $a+4$ צריך $a\neq-4$, וכדי לחלק ב־$a-3$ צריך $a\neq3$.`,
              },
            ],
            math: [r`$$ax-12x-4=a^2-a^2x+5a$$`, r`$$x(a+4)(a-3)=(a+4)(a+1)$$`, r`$$x=\frac{a+1}{a-3},\quad a\neq3,\ -4$$`],
          },
        ],
      },
      {
        id: 'E1034',
        num: r`12`,
        prob: r`$\dfrac{a}{a+2}+\dfrac{x}{a-2}=\dfrac{2a^2+3a+6}{a^2-4}$`,
        sols: [
          {
            id: 'E1034.g',
            kind: 'generic',
            label: r`מכנה משותף`,
            answer: r`$x=a+3$, כאשר $a\neq\pm2$`,
            steps: [
              {
                t: r`$a^2-4=(a+2)(a-2)$; כופלים בו (דורש $a\neq\pm2$): $a(a-2)+x(a+2)=2a^2+3a+6$.`,
                refs: ['H.diffsq'],
              },
              {
                t: r`$x(a+2)=a^2+5a+6=(a+2)(a+3)$, ולכן $x=a+3$.`,
                refs: [],
              },
            ],
            math: [r`$$a(a-2)+x(a+2)=2a^2+3a+6$$`, r`$$x(a+2)=(a+2)(a+3)$$`, r`$$x=a+3,\quad a\neq\pm2$$`],
          },
        ],
      },
      {
        id: 'E1035',
        num: r`13`,
        prob: r`$\dfrac{5x-6a}{a-b}-\dfrac{2b-3x}{a+b}=\dfrac{10a^2+3b^2}{a^2-b^2}$`,
        sols: [
          {
            id: 'E1035.g',
            kind: 'generic',
            label: r`מכנה משותף`,
            answer: r`$x=\dfrac{4a+b}{2}$, כאשר $b\neq\pm a$ וגם $b\neq-4a$`,
            steps: [
              {
                t: r`כופלים ב־$(a-b)(a+b)$: $(5x-6a)(a+b)-(2b-3x)(a-b)=10a^2+3b^2$.`,
                refs: ['H.diffsq'],
              },
              {
                t: r`אחרי פתיחה: $x(8a+2b)=16a^2+8ab+b^2=(4a+b)^2$.`,
                refs: ['H.sq'],
              },
              {
                t: r`מצמצמים $4a+b$: $x=\dfrac{4a+b}{2}$.`,
                refs: [],
              },
            ],
            math: [r`$$(5x-6a)(a+b)-(2b-3x)(a-b)=10a^2+3b^2$$`, r`$$2x(4a+b)=(4a+b)^2$$`, r`$$x=\frac{4a+b}{2},\quad b\neq\pm a,\ b\neq-4a$$`],
          },
        ],
      },
      {
        id: 'E1036',
        num: r`14`,
        prob: r`$\dfrac{3a-8}{4}+\dfrac{a^2-4a}{12}=\dfrac{ax(2a-3)}{6}-\dfrac{x(a^2-3)}{4}$`,
        sols: [
          {
            id: 'E1036.g',
            kind: 'generic',
            label: r`מכנה משותף`,
            answer: r`$x=\dfrac{a+8}{a-3}$, כאשר $a\neq3$`,
            steps: [
              {
                t: r`כופלים ב־$12$: $3(3a-8)+a^2-4a=2ax(2a-3)-3x(a^2-3)$.`,
                refs: [],
              },
              {
                t: r`אגף ימין: $x(a^2-6a+9)=x(a-3)^2$. אגף שמאל: $a^2+5a-24=(a+8)(a-3)$.`,
                refs: ['H.sq'],
              },
              {
                t: r`מצמצמים $a-3$: $x=\dfrac{a+8}{a-3}$.`,
                refs: [],
              },
            ],
            math: [r`$$a^2+5a-24=x(a-3)^2$$`, r`$$(a+8)(a-3)=x(a-3)^2$$`, r`$$x=\frac{a+8}{a-3},\quad a\neq3$$`],
          },
        ],
      },
    ],
  },
  {
    id: 'G102',
    lesson: 'L1',
    homework: 'L1',
    title: r`משוואות ריבועיות`,
    pdf: GENERAL_PDF,
    page: 42,
    ex: [
      {
        id: 'E1037',
        num: r`1`,
        prob: r`$2x^2-72=0$`,
        sols: [
          {
            id: 'E1037.g',
            kind: 'generic',
            label: r`בידוד $x^2$`,
            answer: r`$x=\pm6$`,
            steps: [
              {
                t: r`$x^2=36$, ולכן $x=\pm6$.`,
                refs: [],
                why: r`למשוואה $x^2=c$ עם $c>0$ יש שני פתרונות, חיובי ושלילי.`,
              },
            ],
            math: [r`$$x^2=36$$`, r`$$x=\pm6$$`],
          },
        ],
      },
      {
        id: 'E1038',
        num: r`2`,
        prob: r`$18x^2-50=0$`,
        sols: [
          {
            id: 'E1038.g',
            kind: 'generic',
            label: r`בידוד $x^2$`,
            answer: r`$x=\pm\dfrac53$`,
            steps: [
              {
                t: r`$x^2=\dfrac{50}{18}=\dfrac{25}{9}$.`,
                refs: [],
              },
            ],
            math: [r`$$x^2=\frac{25}{9}$$`, r`$$x=\pm\frac53$$`],
          },
        ],
      },
      {
        id: 'E1039',
        num: r`3`,
        prob: r`$2x^2+32=0$`,
        sols: [
          {
            id: 'E1039.g',
            kind: 'generic',
            label: r`בידוד $x^2$`,
            answer: r`אין פתרון`,
            steps: [
              {
                t: r`$x^2=-16$ — ריבוע אינו שלילי. <b>אין פתרון.</b>`,
                refs: [],
              },
            ],
            math: [r`$$x^2=-16$$`, r`$$\text{אין פתרון}$$`],
          },
        ],
      },
      {
        id: 'E1040',
        num: r`4`,
        prob: r`$(x-7)^2=(3x+4)(x-6)+1$`,
        sols: [
          {
            id: 'E1040.g',
            kind: 'generic',
            label: r`פתיחת סוגריים`,
            answer: r`$x=\pm6$`,
            steps: [
              {
                t: r`$x^2-14x+49=3x^2-14x-23$. האיבר $-14x$ מתבטל: $2x^2=72$.`,
                refs: ['H.sq'],
              },
            ],
            math: [r`$$x^2-14x+49=3x^2-18x+4x-24+1$$`, r`$$2x^2=72$$`, r`$$x=\pm6$$`],
          },
        ],
      },
      {
        id: 'E1041',
        num: r`5`,
        prob: r`$2x(3x-10)=0$`,
        sols: [
          {
            id: 'E1041.g',
            kind: 'generic',
            label: r`מכפלה שווה לאפס`,
            answer: r`$x=0,\ x=\dfrac{10}{3}$`,
            steps: [
              {
                t: r`מכפלה היא אפס כשאחד הגורמים אפס: $x=0$ או $3x-10=0$.`,
                refs: [],
              },
            ],
            math: [r`$$2x=0\ \text{או}\ 3x-10=0$$`, r`$$x=0,\quad x=\frac{10}{3}$$`],
          },
        ],
      },
      {
        id: 'E1042',
        num: r`6`,
        prob: r`$-4x^2-24=0$`,
        sols: [
          {
            id: 'E1042.g',
            kind: 'generic',
            label: r`בידוד $x^2$`,
            answer: r`אין פתרון`,
            steps: [
              {
                t: r`$x^2=-6$. <b>אין פתרון.</b>`,
                refs: [],
              },
            ],
            math: [r`$$x^2=-6$$`, r`$$\text{אין פתרון}$$`],
          },
        ],
      },
      {
        id: 'E1043',
        num: r`7`,
        prob: r`$(2x-6)^2-12(5x+3)=0$`,
        sols: [
          {
            id: 'E1043.g',
            kind: 'generic',
            label: r`הוצאת גורם משותף`,
            answer: r`$x=0,\ x=21$`,
            steps: [
              {
                t: r`$4x^2-24x+36-60x-36=4x^2-84x=4x(x-21)$.`,
                refs: ['H.sq'],
              },
            ],
            math: [r`$$4x^2-84x=0$$`, r`$$4x(x-21)=0$$`, r`$$x=0,\quad x=21$$`],
          },
        ],
      },
      {
        id: 'E1044',
        num: r`8`,
        prob: r`$-x^2+9x-8=0$`,
        sols: [
          {
            id: 'E1044.a',
            kind: 'L1',
            label: r`סכום ומכפלה`,
            answer: r`$x=1,\ x=8$`,
            steps: [
              {
                t: r`כופלים ב־$-1$: $x^2-9x+8=0$. סכום $9$ ומכפלה $8$: $1$ ו־$8$.`,
                refs: ['L1.sumprod'],
              },
            ],
            math: [r`$$x^2-9x+8=0$$`, r`$$(x-1)(x-8)=0$$`, r`$$x=1,\quad x=8$$`],
          },
        ],
      },
      {
        id: 'E1045',
        num: r`9`,
        prob: r`$x^2+5x-150=0$`,
        sols: [
          {
            id: 'E1045.a',
            kind: 'L1',
            label: r`סכום ומכפלה`,
            answer: r`$x=10,\ x=-15$`,
            steps: [
              {
                t: r`שני מספרים שמכפלתם $-150$ וסכומם $-5$: $-15$ ו־$10$.`,
                refs: ['L1.sumprod'],
              },
            ],
            math: [r`$$(x+15)(x-10)=0$$`, r`$$x=10,\quad x=-15$$`],
          },
        ],
      },
      {
        id: 'E1046',
        num: r`10`,
        prob: r`$4x^2-62x+30=0$`,
        sols: [
          {
            id: 'E1046.g',
            kind: 'generic',
            label: r`נוסחת השורשים`,
            answer: r`$x=15,\ x=\dfrac12$`,
            steps: [
              {
                t: r`מחלקים ב־2: $2x^2-31x+15=0$. $\Delta=961-120=841=29^2$.`,
                refs: ['H.quad'],
              },
              {
                t: r`$x=\dfrac{31\pm29}{4}$.`,
                refs: [],
              },
            ],
            math: [r`$$2x^2-31x+15=0$$`, r`$$x=\frac{31\pm\sqrt{961-120}}{4}=\frac{31\pm29}{4}$$`, r`$$x=15,\quad x=\frac12$$`],
          },
        ],
      },
      {
        id: 'E1047',
        num: r`11`,
        prob: r`$x^2+2x+5=0$`,
        sols: [
          {
            id: 'E1047.g',
            kind: 'generic',
            label: r`דיסקרימיננטה`,
            graph: { x: [-5, 3], y: [-1, 12], curves: [{ f: x => x * x + 2 * x + 5, label: 'y=x^2+2x+5', at: 1.5, side: 'above' }], points: [{ x: -1, y: 4, label: '(-1,4)', side: 'below' }] },
            answer: r`אין פתרון`,
            steps: [
              {
                t: r`$\Delta=4-20<0$. <b>אין פתרון.</b>`,
                refs: ['H.quad'],
                why: r`דיסקרימיננטה שלילית — אין שורש ממשי.`,
              },
            ],
            math: [r`$$\Delta=4-20=-16<0$$`, r`$$\text{אין פתרון}$$`],
          },
        ],
      },
      {
        id: 'E1048',
        num: r`12`,
        prob: r`$5(x^2-6x)+13=-4(x-2)$`,
        sols: [
          {
            id: 'E1048.g',
            kind: 'generic',
            label: r`נוסחת השורשים`,
            answer: r`$x=5,\ x=\dfrac15$`,
            steps: [
              {
                t: r`מסדרים: $5x^2-26x+5=0$. $\Delta=676-100=576=24^2$.`,
                refs: ['H.quad'],
              },
            ],
            math: [r`$$5x^2-30x+13+4x-8=0$$`, r`$$5x^2-26x+5=0$$`, r`$$x=\frac{26\pm24}{10}$$`, r`$$x=5,\quad x=\frac15$$`],
          },
        ],
      },
      {
        id: 'E1049',
        num: r`13`,
        prob: r`$(2x-5)^2-(10-x)^2=-3(x+7)^2$`,
        sols: [
          {
            id: 'E1049.a',
            kind: 'L1',
            label: r`פתיחת סוגריים`,
            answer: r`$x=-3,\ x=-4$`,
            steps: [
              {
                t: r`פותחים: $3x^2-75=-3x^2-42x-147$, כלומר $6x^2+42x+72=0$.`,
                refs: ['H.sq'],
              },
              {
                t: r`מחלקים ב־6: $x^2+7x+12=0$ — סכום $-7$, מכפלה $12$: $-3,-4$.`,
                refs: ['L1.sumprod'],
              },
            ],
            math: [r`$$4x^2-20x+25-100+20x-x^2=-3x^2-42x-147$$`, r`$$6x^2+42x+72=0$$`, r`$$x^2+7x+12=0$$`, r`$$x=-3,\quad x=-4$$`],
          },
        ],
      },
      {
        id: 'E1050',
        num: r`14`,
        prob: r`$\dfrac{x-2}{x+2}=\dfrac{2x-7}{x+4}$`,
        sols: [
          {
            id: 'E1050.a',
            kind: 'L1',
            label: r`כפל בהצלבה`,
            answer: r`$x=6,\ x=-1$`,
            steps: [
              {
                t: r`תחום הגדרה: $x\neq-2,-4$. כופלים בהצלבה: $(x-2)(x+4)=(2x-7)(x+2)$.`,
                refs: [],
              },
              {
                t: r`$x^2+2x-8=2x^2-3x-14$, כלומר $x^2-5x-6=0$: $(x-6)(x+1)=0$. שני הפתרונות בתחום.`,
                refs: ['L1.sumprod'],
              },
            ],
            math: [r`$$x\neq-2,-4$$`, r`$$(x-2)(x+4)=(2x-7)(x+2)$$`, r`$$x^2-5x-6=0$$`, r`$$x=6,\quad x=-1$$`],
          },
        ],
      },
      {
        id: 'E1051',
        num: r`15`,
        prob: r`$\dfrac{3}{x-4}+\dfrac{4}{x-2}=\dfrac{10}{x}$`,
        sols: [
          {
            id: 'E1051.g',
            kind: 'generic',
            label: r`מכנה משותף`,
            answer: r`$x=10,\ x=\dfrac83$`,
            steps: [
              {
                t: r`תחום הגדרה: $x\neq0,2,4$. כופלים ב־$x(x-4)(x-2)$: $3x(x-2)+4x(x-4)=10(x-4)(x-2)$.`,
                refs: [],
              },
              {
                t: r`$7x^2-22x=10x^2-60x+80$, כלומר $3x^2-38x+80=0$; $\Delta=1444-960=22^2$.`,
                refs: ['H.quad'],
              },
            ],
            math: [r`$$x\neq0,2,4$$`, r`$$3x(x-2)+4x(x-4)=10(x-4)(x-2)$$`, r`$$3x^2-38x+80=0$$`, r`$$x=\frac{38\pm22}{6}$$`, r`$$x=10,\quad x=\frac83$$`],
          },
        ],
      },
      {
        id: 'E1052',
        num: r`16`,
        prob: r`$\dfrac{600}{x}=4\tfrac23+\dfrac{600-4x}{x+15}$`,
        sols: [
          {
            id: 'E1052.g',
            kind: 'generic',
            label: r`מכנה משותף`,
            answer: r`$x=75,\ x=-180$`,
            steps: [
              {
                t: r`תחום הגדרה: $x\neq0,-15$. $4\tfrac23=\dfrac{14}{3}$; כופלים ב־$3x(x+15)$: $1800(x+15)=14x(x+15)+3x(600-4x)$.`,
                refs: [],
              },
              {
                t: r`$27000=2x^2+210x$, כלומר $x^2+105x-13500=0$; $\Delta=11025+54000=255^2$.`,
                refs: ['H.quad'],
              },
            ],
            math: [r`$$x\neq0,-15$$`, r`$$1800x+27000=14x^2+210x+1800x-12x^2$$`, r`$$x^2+105x-13500=0$$`, r`$$x=\frac{-105\pm255}{2}$$`, r`$$x=75,\quad x=-180$$`],
          },
        ],
      },
      {
        id: 'E1053',
        num: r`17`,
        prob: r`$\dfrac{9}{4x^2-1}=\dfrac{5}{2x+1}-\dfrac{2}{6x-3}+2$`,
        sols: [
          {
            id: 'E1053.g',
            kind: 'generic',
            label: r`מכנה משותף`,
            answer: r`$x=1,\ x=-\dfrac{25}{12}$`,
            steps: [
              {
                t: r`$4x^2-1=(2x-1)(2x+1)$, $6x-3=3(2x-1)$. תחום הגדרה: $x\neq\pm\frac12$. המכנה המשותף $3(2x-1)(2x+1)$.`,
                refs: ['H.diffsq'],
              },
              {
                t: r`$27=15(2x-1)-2(2x+1)+6(4x^2-1)$, ומסדרים ל־$12x^2+13x-25=0$; $\Delta=169+1200=37^2$.`,
                refs: ['H.quad'],
              },
            ],
            math: [r`$$x\neq\pm\tfrac12$$`, r`$$27=30x-15-4x-2+24x^2-6$$`, r`$$12x^2+13x-25=0$$`, r`$$x=\frac{-13\pm37}{24}$$`, r`$$x=1,\quad x=-\frac{25}{12}$$`],
          },
        ],
      },
      {
        id: 'E1054',
        num: r`18`,
        prob: r`$\dfrac{2x}{x^2-9}+\dfrac{x}{4x+12}=\dfrac{1}{x-3}$`,
        sols: [
          {
            id: 'E1054.a',
            kind: 'L1',
            label: r`מכנה משותף`,
            answer: r`$x=-4$`,
            steps: [
              {
                t: r`$x^2-9=(x-3)(x+3)$, $4x+12=4(x+3)$. תחום הגדרה: $x\neq\pm3$. כופלים ב־$4(x-3)(x+3)$.`,
                refs: ['H.diffsq'],
              },
              {
                t: r`$8x+x(x-3)=4(x+3)$, כלומר $x^2+x-12=0$: $(x+4)(x-3)=0$. $x=3$ נפסל (מאפס מכנה).`,
                refs: ['L1.sumprod'],
                why: r`פתרון שאינו בתחום ההגדרה נפסל.`,
              },
            ],
            math: [r`$$x\neq\pm3$$`, r`$$8x+x^2-3x=4x+12$$`, r`$$x^2+x-12=0$$`, r`$$x=3\ (\text{נפסל}),\quad x=-4$$`],
          },
        ],
      },
      {
        id: 'E1055',
        num: r`19`,
        prob: r`$\dfrac{4}{x^2-2x}+\dfrac{3}{x^2+3x}=\dfrac{x+8}{x^2+x-6}$`,
        sols: [
          {
            id: 'E1055.a',
            kind: 'L1',
            label: r`מכנה משותף`,
            answer: r`אין פתרון`,
            steps: [
              {
                t: r`$x^2-2x=x(x-2)$, $x^2+3x=x(x+3)$, $x^2+x-6=(x+3)(x-2)$. תחום הגדרה: $x\neq0,2,-3$.`,
                refs: [],
              },
              {
                t: r`כופלים ב־$x(x-2)(x+3)$: $4(x+3)+3(x-2)=x(x+8)$, כלומר $x^2+x-6=0$: $x=2$ או $x=-3$ — שניהם מחוץ לתחום. <b>אין פתרון.</b>`,
                refs: ['L1.sumprod'],
              },
            ],
            math: [r`$$x\neq0,2,-3$$`, r`$$4x+12+3x-6=x^2+8x$$`, r`$$x^2+x-6=0$$`, r`$$x=2,-3\ \text{נפסלים}$$`, r`$$\text{אין פתרון}$$`],
          },
        ],
      },
      {
        id: 'E1056',
        num: r`20`,
        prob: r`$1-\dfrac{25x-6}{4x-24}=\dfrac{x^2}{6-x}$`,
        sols: [
          {
            id: 'E1056.g',
            kind: 'generic',
            label: r`מכנה משותף`,
            answer: r`$x=-\dfrac34$`,
            steps: [
              {
                t: r`$4x-24=4(x-6)$ ו־$6-x=-(x-6)$. תחום הגדרה: $x\neq6$. כופלים ב־$4(x-6)$: $4(x-6)-(25x-6)=-4x^2$.`,
                refs: [],
              },
              {
                t: r`$4x^2-21x-18=0$; $\Delta=441+288=27^2$, $x=\dfrac{21\pm27}{8}$: $6$ נפסל, נשאר $-\dfrac34$.`,
                refs: ['H.quad'],
              },
            ],
            math: [r`$$x\neq6$$`, r`$$4x-24-25x+6=-4x^2$$`, r`$$4x^2-21x-18=0$$`, r`$$x=6\ (\text{נפסל}),\quad x=-\frac34$$`],
          },
        ],
      },
      {
        id: 'E1057',
        num: r`21`,
        prob: r`$\dfrac{6}{x+3}+\dfrac{3}{x}=\dfrac{20x+8}{5x^2-45}$`,
        sols: [
          {
            id: 'E1057.g',
            kind: 'generic',
            label: r`מכנה משותף`,
            answer: r`$x=5,\ x=-\dfrac{27}{25}$`,
            steps: [
              {
                t: r`$5x^2-45=5(x-3)(x+3)$. תחום הגדרה: $x\neq0,\pm3$. כופלים ב־$5x(x-3)(x+3)$: $30x(x-3)+15(x^2-9)=x(20x+8)$.`,
                refs: ['H.diffsq'],
              },
              {
                t: r`$25x^2-98x-135=0$; $\Delta=9604+13500=152^2$, $x=\dfrac{98\pm152}{50}$.`,
                refs: ['H.quad'],
              },
            ],
            math: [r`$$x\neq0,\pm3$$`, r`$$30x^2-90x+15x^2-135=20x^2+8x$$`, r`$$25x^2-98x-135=0$$`, r`$$x=5,\quad x=-\frac{27}{25}$$`],
          },
        ],
      },
    ],
  },
  {
    id: 'G103',
    lesson: 'L1',
    homework: 'L1',
    title: r`משוואות ריבועיות — שברים אלגבריים`,
    pdf: GENERAL_PDF,
    page: 43,
    ex: [
      {
        id: 'E1058',
        num: r`1`,
        prob: r`$\dfrac{5x+7}{(x+3)^2}+\dfrac{4}{9-x^2}=\dfrac{10}{2x+6}$`,
        sols: [
          {
            id: 'E1058.g',
            kind: 'generic',
            label: r`פירוק המכנים`,
            answer: r`$x=1$`,
            steps: [
              {
                t: r`$9-x^2=-(x-3)(x+3)$, $2x+6=2(x+3)$. תחום הגדרה: $x\neq\pm3$. המכנה המשותף: $2(x+3)^2(x-3)$.`,
                refs: ['H.diffsq'],
              },
              {
                t: r`$2(5x+7)(x-3)-8(x+3)=10(x+3)(x-3)$. האיבר $x^2$ מתבטל: $-24x-66=-90$.`,
                refs: [],
              },
            ],
            math: [r`$$x\neq\pm3$$`, r`$$2(5x+7)(x-3)-8(x+3)=10(x^2-9)$$`, r`$$10x^2-24x-66=10x^2-90$$`, r`$$x=1$$`],
          },
        ],
      },
      {
        id: 'E1059',
        num: r`2`,
        prob: r`$\dfrac{5-x}{x^2+4x+3}+\dfrac{3x+2}{x^2-2x-15}=\dfrac{3}{x^2-4x-5}$`,
        sols: [
          {
            id: 'E1059.a',
            kind: 'L1',
            label: r`פירוק המכנים`,
            answer: r`$x=2,\ x=-8$`,
            steps: [
              {
                t: r`$x^2+4x+3=(x+1)(x+3)$, $x^2-2x-15=(x+3)(x-5)$, $x^2-4x-5=(x+1)(x-5)$. תחום הגדרה: $x\neq-1,-3,5$.`,
                refs: ['L1.sumprod'],
              },
              {
                t: r`כופלים ב־$(x+1)(x+3)(x-5)$: $(5-x)(x-5)+(3x+2)(x+1)=3(x+3)$, כלומר $2x^2+12x-32=0$: $x^2+6x-16=(x+8)(x-2)$.`,
                refs: ['L1.sumprod'],
              },
            ],
            math: [r`$$x\neq-1,-3,5$$`, r`$$-(x-5)^2+(3x+2)(x+1)=3(x+3)$$`, r`$$x^2+6x-16=0$$`, r`$$x=2,\quad x=-8$$`],
          },
        ],
      },
      {
        id: 'E1060',
        num: r`3`,
        prob: r`$\dfrac{x}{x^2-4x-12}-\dfrac{x+14}{x^2-36}=\dfrac{3}{5x+30}$`,
        sols: [
          {
            id: 'E1060.g',
            kind: 'generic',
            label: r`פירוק המכנים`,
            answer: r`$x=-4,\ x=-8\tfrac23$`,
            steps: [
              {
                t: r`$x^2-4x-12=(x-6)(x+2)$, $x^2-36=(x-6)(x+6)$, $5x+30=5(x+6)$. תחום הגדרה: $x\neq6,-2,-6$.`,
                refs: ['L1.sumprod', 'H.diffsq'],
              },
              {
                t: r`כופלים ב־$5(x-6)(x+2)(x+6)$: $5x(x+6)-5(x+14)(x+2)=3(x-6)(x+2)$, ומסדרים ל־$3x^2+38x+104=0$; $\Delta=1444-1248=14^2$.`,
                refs: ['H.quad'],
              },
            ],
            math: [r`$$x\neq6,-2,-6$$`, r`$$5x^2+30x-5x^2-80x-140=3x^2-12x-36$$`, r`$$3x^2+38x+104=0$$`, r`$$x=\frac{-38\pm14}{6}$$`, r`$$x=-4,\quad x=-\frac{26}{3}$$`],
          },
        ],
      },
      {
        id: 'E1061',
        num: r`4`,
        prob: r`$\dfrac{8}{(x+3)^2}-\dfrac{4}{x^2-9}=\dfrac{10}{x^2-9x+18}$`,
        sols: [
          {
            id: 'E1061.a',
            kind: 'L1',
            label: r`פירוק המכנים`,
            answer: r`$x=1,\ x=-21$`,
            steps: [
              {
                t: r`$x^2-9=(x-3)(x+3)$, $x^2-9x+18=(x-3)(x-6)$. תחום הגדרה: $x\neq\pm3,6$. המכנה המשותף $(x+3)^2(x-3)(x-6)$.`,
                refs: ['H.diffsq', 'L1.sumprod'],
              },
              {
                t: r`$8(x-3)(x-6)-4(x+3)(x-6)=10(x+3)^2$, ומסדרים ל־$6x^2+120x-126=0$, כלומר $x^2+20x-21=(x+21)(x-1)$.`,
                refs: ['L1.sumprod'],
              },
            ],
            math: [r`$$x\neq\pm3,6$$`, r`$$8(x^2-9x+18)-4(x^2-3x-18)=10(x^2+6x+9)$$`, r`$$x^2+20x-21=0$$`, r`$$x=1,\quad x=-21$$`],
          },
        ],
      },
      {
        id: 'E1062',
        num: r`5`,
        prob: r`$\dfrac{9}{x^2+7x}-\dfrac{x+3}{x^2+6x-7}=0$`,
        sols: [
          {
            id: 'E1062.g',
            kind: 'generic',
            label: r`פירוק המכנים`,
            graph: { x: [-1, 7], y: [-1, 10], curves: [{ f: x => (x - 3) * (x - 3), label: 'y=(x-3)^2', at: 5.5, side: 'above' }], points: [{ x: 3, y: 0, label: '3', side: 'below' }] },
            answer: r`$x=3$`,
            steps: [
              {
                t: r`$x^2+7x=x(x+7)$, $x^2+6x-7=(x+7)(x-1)$. תחום הגדרה: $x\neq0,-7,1$.`,
                refs: ['L1.sumprod'],
              },
              {
                t: r`כופלים ב־$x(x+7)(x-1)$: $9(x-1)-x(x+3)=0$, כלומר $x^2-6x+9=(x-3)^2=0$.`,
                refs: ['H.sq'],
              },
            ],
            math: [r`$$x\neq0,-7,1$$`, r`$$9x-9-x^2-3x=0$$`, r`$$(x-3)^2=0$$`, r`$$x=3$$`],
          },
        ],
      },
      {
        id: 'E1063',
        num: r`6`,
        prob: r`$\dfrac{8}{x^2+3x}-\dfrac{2}{5x^2-15x}=\dfrac{10}{x^2+6x+9}+\dfrac{3}{9-x^2}$`,
        sols: [
          {
            id: 'E1063.a',
            kind: 'L1',
            label: r`פירוק המכנים`,
            answer: r`$x=2,\ x=-63$`,
            steps: [
              {
                t: r`$x(x+3)$, $5x(x-3)$, $(x+3)^2$, $-(x-3)(x+3)$. תחום הגדרה: $x\neq0,\pm3$. המכנה המשותף $5x(x+3)^2(x-3)$.`,
                refs: ['H.sq', 'H.diffsq'],
              },
              {
                t: r`$40(x^2-9)-2(x+3)^2=50x(x-3)-15x(x+3)$, ומסדרים ל־$3x^2+183x-378=0$, כלומר $x^2+61x-126=(x+63)(x-2)$.`,
                refs: ['L1.sumprod'],
              },
            ],
            math: [r`$$x\neq0,\pm3$$`, r`$$38x^2-12x-378=35x^2-195x$$`, r`$$x^2+61x-126=0$$`, r`$$x=2,\quad x=-63$$`],
          },
        ],
      },
      {
        id: 'E1064',
        num: r`7`,
        prob: r`$\dfrac{x}{x+1}-\dfrac{x-1}{x-4}+\dfrac{4x-1}{x^2-3x-4}=0$`,
        sols: [
          {
            id: 'E1064.a',
            kind: 'L1',
            label: r`פירוק המכנים`,
            answer: r`כל $x$ פרט ל־$x=-1,\ x=4$`,
            steps: [
              {
                t: r`$x^2-3x-4=(x-4)(x+1)$. תחום הגדרה: $x\neq-1,4$.`,
                refs: ['L1.sumprod'],
              },
              {
                t: r`כופלים ב־$(x+1)(x-4)$: $x(x-4)-(x-1)(x+1)+4x-1=0$, והכול מתבטל: $0=0$. המשוואה היא זהות — <b>כל $x$ בתחום ההגדרה</b> פותר.`,
                refs: ['H.diffsq'],
                why: r`כשהכול מתבטל, כל ערך שמותר להציב הוא פתרון; הערכים שמאפסים מכנה עדיין אסורים.`,
              },
            ],
            math: [r`$$x\neq-1,4$$`, r`$$x^2-4x-x^2+1+4x-1=0$$`, r`$$0=0$$`, r`$$x\in\mathbb{R},\ x\neq-1,4$$`],
          },
        ],
      },
      {
        id: 'E1065',
        num: r`8`,
        prob: r`$\dfrac{x}{x-3}-\dfrac{4x+3}{x^2-x-6}=-\dfrac{1}{x+2}$`,
        sols: [
          {
            id: 'E1065.a',
            kind: 'L1',
            label: r`פירוק המכנים`,
            answer: r`אין פתרון`,
            steps: [
              {
                t: r`$x^2-x-6=(x-3)(x+2)$. תחום הגדרה: $x\neq3,-2$.`,
                refs: ['L1.sumprod'],
              },
              {
                t: r`כופלים ב־$(x-3)(x+2)$: $x(x+2)-(4x+3)=-(x-3)$, כלומר $x^2-x-6=0$ — השורשים $3$ ו־$-2$ הם בדיוק הערכים האסורים. <b>אין פתרון.</b>`,
                refs: ['L1.sumprod'],
              },
            ],
            math: [r`$$x\neq3,-2$$`, r`$$x^2+2x-4x-3=-x+3$$`, r`$$x^2-x-6=0$$`, r`$$x=3,-2\ \text{נפסלים}$$`, r`$$\text{אין פתרון}$$`],
          },
        ],
      },
    ],
  },
  {
    id: 'G104',
    lesson: 'L1',
    homework: 'L1',
    title: r`משוואות ריבועיות (עמ' 45)`,
    pdf: GENERAL_PDF,
    page: 44,
    ex: [
      {
        id: 'E1066',
        num: r`1`,
        prob: r`$x^2=625$`,
        sols: [
          {
            id: 'E1066.g',
            kind: 'generic',
            label: r`שורש`,
            answer: r`$x=\pm25$`,
            steps: [
              {
                t: r`$x=\pm\sqrt{625}=\pm25$.`,
                refs: [],
              },
            ],
            math: [r`$$x=\pm25$$`],
          },
        ],
      },
      {
        id: 'E1067',
        num: r`2`,
        prob: r`$x^2-289=0$`,
        sols: [
          {
            id: 'E1067.g',
            kind: 'generic',
            label: r`שורש`,
            answer: r`$x=\pm17$`,
            steps: [
              {
                t: r`$x^2=289$.`,
                refs: [],
              },
            ],
            math: [r`$$x^2=289$$`, r`$$x=\pm17$$`],
          },
        ],
      },
      {
        id: 'E1068',
        num: r`3`,
        prob: r`$25x^2-400=0$`,
        sols: [
          {
            id: 'E1068.g',
            kind: 'generic',
            label: r`שורש`,
            answer: r`$x=\pm4$`,
            steps: [
              {
                t: r`$x^2=16$.`,
                refs: [],
              },
            ],
            math: [r`$$x^2=16$$`, r`$$x=\pm4$$`],
          },
        ],
      },
      {
        id: 'E1069',
        num: r`4`,
        prob: r`$4x^2-50=58+x^2$`,
        sols: [
          {
            id: 'E1069.g',
            kind: 'generic',
            label: r`שורש`,
            answer: r`$x=\pm6$`,
            steps: [
              {
                t: r`$3x^2=108$, כלומר $x^2=36$.`,
                refs: [],
              },
            ],
            math: [r`$$3x^2=108$$`, r`$$x^2=36$$`, r`$$x=\pm6$$`],
          },
        ],
      },
      {
        id: 'E1070',
        num: r`5`,
        prob: r`$x^2+100=89$`,
        sols: [
          {
            id: 'E1070.g',
            kind: 'generic',
            label: r`שורש`,
            answer: r`אין פתרון`,
            steps: [
              {
                t: r`$x^2=-11$. <b>אין פתרון.</b>`,
                refs: [],
              },
            ],
            math: [r`$$x^2=-11$$`, r`$$\text{אין פתרון}$$`],
          },
        ],
      },
      {
        id: 'E1071',
        num: r`6`,
        prob: r`$x^2-7x=0$`,
        sols: [
          {
            id: 'E1071.g',
            kind: 'generic',
            label: r`הוצאת גורם משותף`,
            answer: r`$x=0,\ x=7$`,
            steps: [
              {
                t: r`$x(x-7)=0$.`,
                refs: [],
              },
            ],
            math: [r`$$x(x-7)=0$$`, r`$$x=0,\quad x=7$$`],
          },
        ],
      },
      {
        id: 'E1072',
        num: r`7`,
        prob: r`$3x^2=27x$`,
        sols: [
          {
            id: 'E1072.g',
            kind: 'generic',
            label: r`הוצאת גורם משותף`,
            answer: r`$x=0,\ x=9$`,
            steps: [
              {
                t: r`מעבירים אגף ומוציאים $3x$: $3x(x-9)=0$. לא מחלקים ב־$x$ — כך לא מאבדים את $x=0$.`,
                refs: [],
                why: r`חלוקה ב־$x$ מניחה $x\neq0$ ומעלימה פתרון.`,
              },
            ],
            math: [r`$$3x^2-27x=0$$`, r`$$3x(x-9)=0$$`, r`$$x=0,\quad x=9$$`],
          },
        ],
      },
      {
        id: 'E1073',
        num: r`8`,
        prob: r`$(2x+3)^2=(x-2)^2+5$`,
        sols: [
          {
            id: 'E1073.g',
            kind: 'generic',
            label: r`פתיחת סוגריים`,
            answer: r`$x=0,\ x=-5\tfrac13$`,
            steps: [
              {
                t: r`$4x^2+12x+9=x^2-4x+9$, כלומר $3x^2+16x=0$: $x(3x+16)=0$.`,
                refs: ['H.sq'],
              },
            ],
            math: [r`$$4x^2+12x+9=x^2-4x+4+5$$`, r`$$3x^2+16x=0$$`, r`$$x=0,\quad x=-\frac{16}{3}$$`],
          },
        ],
      },
      {
        id: 'E1074',
        num: r`9`,
        prob: r`$(x-14)(x-6)=0$`,
        sols: [
          {
            id: 'E1074.g',
            kind: 'generic',
            label: r`מכפלה שווה לאפס`,
            answer: r`$x=14,\ x=6$`,
            steps: [
              {
                t: r`כל גורם בנפרד שווה לאפס.`,
                refs: [],
              },
            ],
            math: [r`$$x=14,\quad x=6$$`],
          },
        ],
      },
      {
        id: 'E1075',
        num: r`10`,
        prob: r`$(5x-2)(2x)=0$`,
        sols: [
          {
            id: 'E1075.g',
            kind: 'generic',
            label: r`מכפלה שווה לאפס`,
            answer: r`$x=\dfrac25,\ x=0$`,
            steps: [
              {
                t: r`$5x-2=0$ או $2x=0$.`,
                refs: [],
              },
            ],
            math: [r`$$x=\frac25,\quad x=0$$`],
          },
        ],
      },
      {
        id: 'E1076',
        num: r`11`,
        prob: r`$(8x+2)(x+15)=0$`,
        sols: [
          {
            id: 'E1076.g',
            kind: 'generic',
            label: r`מכפלה שווה לאפס`,
            answer: r`$x=-\dfrac14,\ x=-15$`,
            steps: [
              {
                t: r`$8x+2=0$ או $x+15=0$.`,
                refs: [],
              },
            ],
            math: [r`$$x=-\frac14,\quad x=-15$$`],
          },
        ],
      },
      {
        id: 'E1077',
        num: r`12`,
        prob: r`$x^2-2x-80=0$`,
        sols: [
          {
            id: 'E1077.a',
            kind: 'L1',
            label: r`סכום ומכפלה`,
            answer: r`$x=10,\ x=-8$`,
            steps: [
              {
                t: r`מכפלה $-80$ וסכום $2$: $10$ ו־$-8$, כלומר $(x-10)(x+8)=0$.`,
                refs: ['L1.sumprod'],
              },
              {
                t: r`בדיקה: $100-20-80=0$ ו־$64+16-80=0$. (בחוברת מודפס $8,-10$ — טעות סימן.)`,
                refs: [],
              },
            ],
            math: [r`$$(x-10)(x+8)=0$$`, r`$$x=10,\quad x=-8$$`],
          },
        ],
      },
      {
        id: 'E1078',
        num: r`13`,
        prob: r`$(x+3)^2-(x+3)=0$`,
        sols: [
          {
            id: 'E1078.g',
            kind: 'generic',
            label: r`הוצאת גורם משותף`,
            answer: r`$x=-3,\ x=-2$`,
            steps: [
              {
                t: r`מוציאים $(x+3)$: $(x+3)(x+3-1)=(x+3)(x+2)=0$.`,
                refs: [],
                why: r`לא פותחים את הריבוע — הגורם המשותף כבר גלוי.`,
              },
            ],
            math: [r`$$(x+3)(x+2)=0$$`, r`$$x=-3,\quad x=-2$$`],
          },
        ],
      },
      {
        id: 'E1079',
        num: r`14`,
        prob: r`$x^2-81=x-9$`,
        sols: [
          {
            id: 'E1079.g',
            kind: 'generic',
            label: r`הפרש ריבועים`,
            graph: { x: [-12, 12], y: [-90, 40], curves: [{ f: x => x * x - 81, label: 'y=x^2-81', at: 6, side: 'below' }, { f: x => x - 9, label: 'y=x-9', at: -5, side: 'above', tone: 'b' }], points: [{ x: 9, y: 0, label: '9', side: 'above' }, { x: -8, y: -17, label: '(-8,-17)', side: 'below' }] },
            answer: r`$x=9,\ x=-8$`,
            steps: [
              {
                t: r`$x^2-81=(x-9)(x+9)$. מעבירים אגף ומוציאים $(x-9)$: $(x-9)(x+9-1)=0$.`,
                refs: ['H.diffsq'],
                why: r`אם מחלקים ב־$x-9$ מאבדים את הפתרון $x=9$.`,
              },
              {
                t: r`$x=9$ או $x=-8$. (בחוברת מודפס רק $9$; גם $-8$ מקיים: $64-81=-17=-8-9$.)`,
                refs: [],
              },
            ],
            math: [r`$$(x-9)(x+9)-(x-9)=0$$`, r`$$(x-9)(x+8)=0$$`, r`$$x=9,\quad x=-8$$`],
          },
        ],
      },
      {
        id: 'E1080',
        num: r`15`,
        prob: r`$x^2+x-56=0$`,
        sols: [
          {
            id: 'E1080.a',
            kind: 'L1',
            label: r`סכום ומכפלה`,
            answer: r`$x=-8,\ x=7$`,
            steps: [
              {
                t: r`מכפלה $-56$ וסכום $-1$: $-8$ ו־$7$.`,
                refs: ['L1.sumprod'],
              },
            ],
            math: [r`$$(x+8)(x-7)=0$$`, r`$$x=-8,\quad x=7$$`],
          },
        ],
      },
      {
        id: 'E1081',
        num: r`16`,
        prob: r`$2x^2-9x-18=0$`,
        sols: [
          {
            id: 'E1081.g',
            kind: 'generic',
            label: r`נוסחת השורשים`,
            answer: r`$x=6,\ x=-1\tfrac12$`,
            steps: [
              {
                t: r`$\Delta=81+144=225=15^2$, $x=\dfrac{9\pm15}{4}$.`,
                refs: ['H.quad'],
              },
            ],
            math: [r`$$x=\frac{9\pm\sqrt{81+144}}{4}=\frac{9\pm15}{4}$$`, r`$$x=6,\quad x=-\frac32$$`],
          },
        ],
      },
    ],
  },
  {
    id: 'G105',
    lesson: 'L1',
    homework: 'L1',
    title: r`משוואות ריבועיות (עמ' 46)`,
    pdf: GENERAL_PDF,
    page: 45,
    ex: [
      {
        id: 'E1082',
        num: r`1`,
        prob: r`$7x^2=175$`,
        sols: [
          {
            id: 'E1082.g',
            kind: 'generic',
            label: r`שורש`,
            answer: r`$x=\pm5$`,
            steps: [
              {
                t: r`$x^2=25$.`,
                refs: [],
              },
            ],
            math: [r`$$x^2=25$$`, r`$$x=\pm5$$`],
          },
        ],
      },
      {
        id: 'E1083',
        num: r`2`,
        prob: r`$33x^2-495=0$`,
        sols: [
          {
            id: 'E1083.g',
            kind: 'generic',
            label: r`שורש`,
            answer: r`$x=\pm\sqrt{15}$`,
            steps: [
              {
                t: r`$x^2=15$.`,
                refs: [],
              },
            ],
            math: [r`$$x^2=15$$`, r`$$x=\pm\sqrt{15}$$`],
          },
        ],
      },
      {
        id: 'E1084',
        num: r`3`,
        prob: r`$25x^2+750=0$`,
        sols: [
          {
            id: 'E1084.g',
            kind: 'generic',
            label: r`שורש`,
            answer: r`אין פתרון`,
            steps: [
              {
                t: r`$x^2=-30$. <b>אין פתרון.</b>`,
                refs: [],
              },
            ],
            math: [r`$$x^2=-30$$`, r`$$\text{אין פתרון}$$`],
          },
        ],
      },
      {
        id: 'E1085',
        num: r`4`,
        prob: r`$4x^2-17=28-x^2$`,
        sols: [
          {
            id: 'E1085.g',
            kind: 'generic',
            label: r`שורש`,
            answer: r`$x=\pm3$`,
            steps: [
              {
                t: r`$5x^2=45$, כלומר $x^2=9$.`,
                refs: [],
              },
            ],
            math: [r`$$5x^2=45$$`, r`$$x=\pm3$$`],
          },
        ],
      },
      {
        id: 'E1086',
        num: r`5`,
        prob: r`$(x-5)^2+10x=89$`,
        sols: [
          {
            id: 'E1086.g',
            kind: 'generic',
            label: r`פתיחת סוגריים`,
            answer: r`$x=\pm8$`,
            steps: [
              {
                t: r`$x^2-10x+25+10x=89$ — האיבר $10x$ מתבטל: $x^2=64$.`,
                refs: ['H.sq'],
              },
              {
                t: r`$x=\pm8$. (בחוברת מודפס רק $8$; גם $-8$ מקיים: $169-80=89$.)`,
                refs: [],
              },
            ],
            math: [r`$$x^2-10x+25+10x=89$$`, r`$$x^2=64$$`, r`$$x=\pm8$$`],
          },
        ],
      },
      {
        id: 'E1087',
        num: r`6`,
        prob: r`$2x^2-3x=0$`,
        sols: [
          {
            id: 'E1087.g',
            kind: 'generic',
            label: r`הוצאת גורם משותף`,
            answer: r`$x=0,\ x=1.5$`,
            steps: [
              {
                t: r`$x(2x-3)=0$.`,
                refs: [],
              },
            ],
            math: [r`$$x(2x-3)=0$$`, r`$$x=0,\quad x=\frac32$$`],
          },
        ],
      },
      {
        id: 'E1088',
        num: r`7`,
        prob: r`$4.5x^2=27x$`,
        sols: [
          {
            id: 'E1088.g',
            kind: 'generic',
            label: r`הוצאת גורם משותף`,
            answer: r`$x=0,\ x=6$`,
            steps: [
              {
                t: r`$x(4.5x-27)=0$.`,
                refs: [],
              },
            ],
            math: [r`$$4.5x^2-27x=0$$`, r`$$x(4.5x-27)=0$$`, r`$$x=0,\quad x=6$$`],
          },
        ],
      },
      {
        id: 'E1089',
        num: r`8`,
        prob: r`$(2x-5)^2=(x-7)^2-24$`,
        sols: [
          {
            id: 'E1089.g',
            kind: 'generic',
            label: r`פתיחת סוגריים`,
            answer: r`$x=0,\ x=2$`,
            steps: [
              {
                t: r`$4x^2-20x+25=x^2-14x+25$, כלומר $3x^2-6x=0$: $3x(x-2)=0$.`,
                refs: ['H.sq'],
              },
            ],
            math: [r`$$4x^2-20x+25=x^2-14x+49-24$$`, r`$$3x^2-6x=0$$`, r`$$x=0,\quad x=2$$`],
          },
        ],
      },
      {
        id: 'E1090',
        num: r`9`,
        prob: r`$x^2+5x-24=0$`,
        sols: [
          {
            id: 'E1090.a',
            kind: 'L1',
            label: r`סכום ומכפלה`,
            answer: r`$x=-8,\ x=3$`,
            steps: [
              {
                t: r`מכפלה $-24$ וסכום $-5$: $-8$ ו־$3$.`,
                refs: ['L1.sumprod'],
              },
            ],
            math: [r`$$(x+8)(x-3)=0$$`, r`$$x=-8,\quad x=3$$`],
          },
        ],
      },
      {
        id: 'E1091',
        num: r`10`,
        prob: r`$3x^2-5x-12=0$`,
        sols: [
          {
            id: 'E1091.g',
            kind: 'generic',
            label: r`נוסחת השורשים`,
            answer: r`$x=3,\ x=-\dfrac43$`,
            steps: [
              {
                t: r`$\Delta=25+144=13^2$, $x=\dfrac{5\pm13}{6}$.`,
                refs: ['H.quad'],
              },
            ],
            math: [r`$$x=\frac{5\pm13}{6}$$`, r`$$x=3,\quad x=-\frac43$$`],
          },
        ],
      },
      {
        id: 'E1092',
        num: r`11`,
        prob: r`$6x^2+3\tfrac15x-1\tfrac12=0$`,
        sols: [
          {
            id: 'E1092.g',
            kind: 'generic',
            label: r`נוסחת השורשים`,
            answer: r`$x=\dfrac{3}{10},\ x=-\dfrac56$`,
            steps: [
              {
                t: r`כופלים ב־$10$ כדי להיפטר מהשברים: $60x^2+32x-15=0$.`,
                refs: [],
              },
              {
                t: r`$\Delta=1024+3600=68^2$, $x=\dfrac{-32\pm68}{120}$.`,
                refs: ['H.quad'],
              },
            ],
            math: [r`$$60x^2+32x-15=0$$`, r`$$x=\frac{-32\pm68}{120}$$`, r`$$x=\frac{3}{10},\quad x=-\frac56$$`],
          },
        ],
      },
      {
        id: 'E1093',
        num: r`12`,
        prob: r`$(3x-2)^2=4x^2$`,
        sols: [
          {
            id: 'E1093.g',
            kind: 'generic',
            label: r`שורש משני האגפים`,
            answer: r`$x=2,\ x=\dfrac25$`,
            steps: [
              {
                t: r`שני ריבועים שווים — הבסיסים שווים או נגדיים: $3x-2=2x$ או $3x-2=-2x$.`,
                refs: [],
                why: r`$a^2=b^2$ בדיוק כאשר $a=\pm b$.`,
              },
            ],
            math: [r`$$3x-2=\pm2x$$`, r`$$x=2,\quad x=\frac25$$`],
          },
        ],
      },
      {
        id: 'E1094',
        num: r`13`,
        prob: r`$(x+2)(x+4)=35$`,
        sols: [
          {
            id: 'E1094.a',
            kind: 'L1',
            label: r`סכום ומכפלה`,
            answer: r`$x=-9,\ x=3$`,
            steps: [
              {
                t: r`$x^2+6x-27=0$: מכפלה $-27$ וסכום $-6$: $-9$ ו־$3$.`,
                refs: ['L1.sumprod'],
              },
            ],
            math: [r`$$x^2+6x+8-35=0$$`, r`$$(x+9)(x-3)=0$$`, r`$$x=-9,\quad x=3$$`],
          },
        ],
      },
      {
        id: 'E1095',
        num: r`14`,
        prob: r`$5x-(x-3)^2=1$`,
        sols: [
          {
            id: 'E1095.a',
            kind: 'L1',
            label: r`סכום ומכפלה`,
            answer: r`$x=1,\ x=10$`,
            steps: [
              {
                t: r`$5x-x^2+6x-9-1=0$, כופלים ב־$-1$: $x^2-11x+10=0$ — $1$ ו־$10$.`,
                refs: ['H.sq', 'L1.sumprod'],
              },
            ],
            math: [r`$$x^2-11x+10=0$$`, r`$$(x-1)(x-10)=0$$`, r`$$x=1,\quad x=10$$`],
          },
        ],
      },
      {
        id: 'E1096',
        num: r`15`,
        prob: r`$(3x-8)^2-(x+3)^2=3x+1$`,
        sols: [
          {
            id: 'E1096.g',
            kind: 'generic',
            label: r`נוסחת השורשים`,
            answer: r`$x=6,\ x=\dfrac98$`,
            steps: [
              {
                t: r`$9x^2-48x+64-x^2-6x-9=3x+1$, כלומר $8x^2-57x+54=0$.`,
                refs: ['H.sq'],
              },
              {
                t: r`$\Delta=3249-1728=39^2$, $x=\dfrac{57\pm39}{16}$.`,
                refs: ['H.quad'],
              },
            ],
            math: [r`$$8x^2-57x+54=0$$`, r`$$x=\frac{57\pm39}{16}$$`, r`$$x=6,\quad x=\frac98$$`],
          },
        ],
      },
      {
        id: 'E1097',
        num: r`16`,
        prob: r`$\dfrac{19}{x}=2+\dfrac{x-2}{7}$`,
        sols: [
          {
            id: 'E1097.a',
            kind: 'L1',
            label: r`מכנה משותף`,
            answer: r`$x=7,\ x=-19$`,
            steps: [
              {
                t: r`תחום הגדרה: $x\neq0$. כופלים ב־$7x$: $133=14x+x^2-2x$, כלומר $x^2+12x-133=0$.`,
                refs: [],
              },
              {
                t: r`מכפלה $-133$ וסכום $12$: $19$ ו־$-7$, כלומר $(x+19)(x-7)=0$.`,
                refs: ['L1.sumprod'],
              },
            ],
            math: [r`$$x\neq0$$`, r`$$133=14x+x^2-2x$$`, r`$$x^2+12x-133=0$$`, r`$$x=7,\quad x=-19$$`],
          },
        ],
      },
      {
        id: 'E1098',
        num: r`17`,
        prob: r`$\dfrac{x+13}{x+4}-\dfrac{x}{x-4}+3=0$`,
        sols: [
          {
            id: 'E1098.g',
            kind: 'generic',
            label: r`מכנה משותף`,
            answer: r`$x=5,\ x=-6\tfrac23$`,
            steps: [
              {
                t: r`תחום הגדרה: $x\neq\pm4$. כופלים ב־$(x+4)(x-4)$: $(x+13)(x-4)-x(x+4)+3(x^2-16)=0$.`,
                refs: ['H.diffsq'],
              },
              {
                t: r`$3x^2+5x-100=0$; $\Delta=25+1200=35^2$, $x=\dfrac{-5\pm35}{6}$.`,
                refs: ['H.quad'],
              },
            ],
            math: [r`$$x\neq\pm4$$`, r`$$x^2+9x-52-x^2-4x+3x^2-48=0$$`, r`$$3x^2+5x-100=0$$`, r`$$x=5,\quad x=-\frac{20}{3}$$`],
          },
        ],
      },
      {
        id: 'E1099',
        num: r`18`,
        prob: r`$\dfrac{12}{x^2-2x}-\dfrac{7}{x-2}=\dfrac{8}{x}-4$`,
        sols: [
          {
            id: 'E1099.g',
            kind: 'generic',
            label: r`מכנה משותף`,
            answer: r`$x=4,\ x=\dfrac74$`,
            steps: [
              {
                t: r`$x^2-2x=x(x-2)$. תחום הגדרה: $x\neq0,2$. כופלים ב־$x(x-2)$: $12-7x=8(x-2)-4x(x-2)$.`,
                refs: [],
              },
              {
                t: r`$4x^2-23x+28=0$; $\Delta=529-448=9^2$, $x=\dfrac{23\pm9}{8}$.`,
                refs: ['H.quad'],
              },
            ],
            math: [r`$$x\neq0,2$$`, r`$$12-7x=8x-16-4x^2+8x$$`, r`$$4x^2-23x+28=0$$`, r`$$x=4,\quad x=\frac74$$`],
          },
        ],
      },
      {
        id: 'E1100',
        num: r`19`,
        prob: r`$\dfrac{x-3}{x+2}-\dfrac{1-x}{2-x}=\dfrac{x^2+16}{x^2-4}$`,
        sols: [
          {
            id: 'E1100.a',
            kind: 'L1',
            label: r`מכנה משותף`,
            answer: r`$x=-4$`,
            steps: [
              {
                t: r`$\dfrac{1-x}{2-x}=\dfrac{x-1}{x-2}$ (כופלים מונה ומכנה ב־$-1$). תחום הגדרה: $x\neq\pm2$.`,
                refs: ['H.diffsq'],
              },
              {
                t: r`כופלים ב־$(x+2)(x-2)$: $(x-3)(x-2)-(x-1)(x+2)=x^2+16$, כלומר $x^2+6x+8=(x+2)(x+4)=0$. $x=-2$ נפסל.`,
                refs: ['L1.sumprod'],
              },
            ],
            math: [r`$$x\neq\pm2$$`, r`$$x^2-5x+6-x^2-x+2=x^2+16$$`, r`$$x^2+6x+8=0$$`, r`$$x=-2\ (\text{נפסל}),\quad x=-4$$`],
          },
        ],
      },
      {
        id: 'E1101',
        num: r`20`,
        prob: r`$\dfrac{1}{x^2-1}-\dfrac{1}{2x+2}=\dfrac{1}{x^2+x}$`,
        sols: [
          {
            id: 'E1101.a',
            kind: 'L1',
            label: r`פירוק המכנים`,
            answer: r`$x=2$`,
            steps: [
              {
                t: r`$(x-1)(x+1)$, $2(x+1)$, $x(x+1)$. תחום הגדרה: $x\neq0,\pm1$. המכנה המשותף $2x(x-1)(x+1)$.`,
                refs: ['H.diffsq'],
              },
              {
                t: r`$2x-x(x-1)=2(x-1)$, כלומר $x^2-x-2=(x-2)(x+1)=0$. $x=-1$ נפסל.`,
                refs: ['L1.sumprod'],
              },
            ],
            math: [r`$$x\neq0,\pm1$$`, r`$$2x-x^2+x=2x-2$$`, r`$$x^2-x-2=0$$`, r`$$x=-1\ (\text{נפסל}),\quad x=2$$`],
          },
        ],
      },
    ],
  },
  {
    id: 'G106',
    lesson: 'L1',
    homework: 'L1',
    title: r`משוואות ריבועיות למתקדמים`,
    pdf: GENERAL_PDF,
    page: 46,
    ex: [
      {
        id: 'E1102',
        num: r`1`,
        prob: r`$x^3-9x=0$`,
        sols: [
          {
            id: 'E1102.g',
            kind: 'generic',
            label: r`גורם משותף והפרש ריבועים`,
            answer: r`$x=0,\ x=\pm3$`,
            steps: [
              {
                t: r`$x(x^2-9)=x(x-3)(x+3)=0$.`,
                refs: ['H.diffsq'],
              },
            ],
            math: [r`$$x(x-3)(x+3)=0$$`, r`$$x=0,\quad x=\pm3$$`],
          },
        ],
      },
      {
        id: 'E1103',
        num: r`2`,
        prob: r`$9x^3-x=0$`,
        sols: [
          {
            id: 'E1103.g',
            kind: 'generic',
            label: r`גורם משותף והפרש ריבועים`,
            answer: r`$x=0,\ x=\pm\dfrac13$`,
            steps: [
              {
                t: r`$x(9x^2-1)=x(3x-1)(3x+1)=0$.`,
                refs: ['H.diffsq'],
              },
            ],
            math: [r`$$x(3x-1)(3x+1)=0$$`, r`$$x=0,\quad x=\pm\frac13$$`],
          },
        ],
      },
      {
        id: 'E1104',
        num: r`3`,
        prob: r`$16x^6-x^2=0$`,
        sols: [
          {
            id: 'E1104.g',
            kind: 'generic',
            label: r`גורם משותף והפרש ריבועים`,
            answer: r`$x=0,\ x=\pm\dfrac12$`,
            steps: [
              {
                t: r`$x^2(16x^4-1)=x^2(4x^2-1)(4x^2+1)=0$. הגורם $4x^2+1$ תמיד חיובי.`,
                refs: ['H.diffsq'],
              },
            ],
            math: [r`$$x^2(4x^2-1)(4x^2+1)=0$$`, r`$$x=0,\quad x=\pm\frac12$$`],
          },
        ],
      },
      {
        id: 'E1105',
        num: r`4`,
        prob: r`$(x-1)x^2-4(x-1)=0$`,
        sols: [
          {
            id: 'E1105.g',
            kind: 'generic',
            label: r`גורם משותף`,
            answer: r`$x=1,\ x=\pm2$`,
            steps: [
              {
                t: r`$(x-1)(x^2-4)=(x-1)(x-2)(x+2)=0$.`,
                refs: ['H.diffsq'],
              },
            ],
            math: [r`$$(x-1)(x-2)(x+2)=0$$`, r`$$x=1,\quad x=\pm2$$`],
          },
        ],
      },
      {
        id: 'E1106',
        num: r`5`,
        prob: r`$(x-1)^3-(x-1)=0$`,
        sols: [
          {
            id: 'E1106.g',
            kind: 'generic',
            label: r`גורם משותף`,
            answer: r`$x=0,\ x=1,\ x=2$`,
            steps: [
              {
                t: r`$(x-1)\left[(x-1)^2-1\right]=(x-1)(x-2)x=0$.`,
                refs: ['H.diffsq'],
                why: r`$(x-1)^2-1$ הוא הפרש ריבועים: $(x-1-1)(x-1+1)$.`,
              },
            ],
            math: [r`$$(x-1)\big((x-1)^2-1\big)=0$$`, r`$$(x-1)(x-2)x=0$$`, r`$$x=0,\ 1,\ 2$$`],
          },
        ],
      },
      {
        id: 'E1107',
        num: r`6`,
        prob: r`$(x-2)^3-2(x^2-4)=0$`,
        sols: [
          {
            id: 'E1107.g',
            kind: 'generic',
            label: r`גורם משותף`,
            answer: r`$x=0,\ x=2,\ x=6$`,
            steps: [
              {
                t: r`$x^2-4=(x-2)(x+2)$; מוציאים $(x-2)$: $(x-2)\left[(x-2)^2-2(x+2)\right]=(x-2)(x^2-6x)=0$.`,
                refs: ['H.diffsq', 'H.sq'],
              },
            ],
            math: [r`$$(x-2)\big(x^2-4x+4-2x-4\big)=0$$`, r`$$(x-2)\,x(x-6)=0$$`, r`$$x=0,\ 2,\ 6$$`],
          },
        ],
      },
      {
        id: 'E1108',
        num: r`7`,
        prob: r`$x(x-1)^2-(x^3-x)=0$`,
        sols: [
          {
            id: 'E1108.g',
            kind: 'generic',
            label: r`גורם משותף`,
            answer: r`$x=0,\ x=1$`,
            steps: [
              {
                t: r`$x^3-x=x(x-1)(x+1)$; מוציאים $x(x-1)$: $x(x-1)\left[(x-1)-(x+1)\right]=-2x(x-1)=0$.`,
                refs: ['H.diffsq'],
              },
            ],
            math: [r`$$x(x-1)\big[(x-1)-(x+1)\big]=0$$`, r`$$-2x(x-1)=0$$`, r`$$x=0,\quad x=1$$`],
          },
        ],
      },
      {
        id: 'E1109',
        num: r`8`,
        prob: r`$\dfrac{x^2-1}{x-1}=0$`,
        sols: [
          {
            id: 'E1109.g',
            kind: 'generic',
            label: r`תחום הגדרה`,
            answer: r`$x=-1$`,
            steps: [
              {
                t: r`תחום הגדרה: $x\neq1$. שבר מתאפס כשהמונה אפס: $x^2=1$, ו־$x=1$ נפסל.`,
                refs: [],
                why: r`המונה מתאפס ב־$\pm1$, אבל $1$ מאפס גם את המכנה.`,
              },
            ],
            math: [r`$$x\neq1$$`, r`$$x^2-1=0$$`, r`$$x=-1$$`],
          },
        ],
      },
      {
        id: 'E1110',
        num: r`9`,
        prob: r`$81x^3-\dfrac1x=0$`,
        sols: [
          {
            id: 'E1110.g',
            kind: 'generic',
            label: r`תחום הגדרה`,
            answer: r`$x=\pm\dfrac13$`,
            steps: [
              {
                t: r`תחום הגדרה: $x\neq0$. כופלים ב־$x$: $81x^4=1$, כלומר $x^2=\dfrac19$.`,
                refs: [],
              },
            ],
            math: [r`$$x\neq0$$`, r`$$81x^4=1$$`, r`$$x^2=\frac19$$`, r`$$x=\pm\frac13$$`],
          },
        ],
      },
      {
        id: 'E1111',
        num: r`10`,
        prob: r`$(x^2-4)(x^4-16)=0$`,
        sols: [
          {
            id: 'E1111.g',
            kind: 'generic',
            label: r`מכפלה שווה לאפס`,
            answer: r`$x=\pm2$`,
            steps: [
              {
                t: r`$x^2=4$ או $x^4=16$; שניהם נותנים $x^2=4$ (כי $x^2=-4$ בלתי אפשרי).`,
                refs: ['H.diffsq'],
              },
            ],
            math: [r`$$x^2=4\ \text{או}\ x^4=16$$`, r`$$x=\pm2$$`],
          },
        ],
      },
      {
        id: 'E1112',
        num: r`11`,
        prob: r`$(2x-1)^2-49=0$`,
        sols: [
          {
            id: 'E1112.g',
            kind: 'generic',
            label: r`הפרש ריבועים`,
            answer: r`$x=4,\ x=-3$`,
            steps: [
              {
                t: r`$2x-1=\pm7$.`,
                refs: ['H.diffsq'],
              },
            ],
            math: [r`$$2x-1=\pm7$$`, r`$$x=4,\quad x=-3$$`],
          },
        ],
      },
      {
        id: 'E1113',
        num: r`12`,
        prob: r`$(4x+7)^3-25(4x+7)=0$`,
        sols: [
          {
            id: 'E1113.g',
            kind: 'generic',
            label: r`גורם משותף`,
            answer: r`$x=-\dfrac74,\ x=-\dfrac12,\ x=-3$`,
            steps: [
              {
                t: r`מוציאים $(4x+7)$: $(4x+7)\left[(4x+7)^2-25\right]=0$, ולכן $4x+7=0$ או $4x+7=\pm5$.`,
                refs: ['H.diffsq'],
              },
            ],
            math: [r`$$(4x+7)\big((4x+7)^2-25\big)=0$$`, r`$$4x+7=0,\ \pm5$$`, r`$$x=-\frac74,\ -\frac12,\ -3$$`],
          },
        ],
      },
      {
        id: 'E1114',
        num: r`13`,
        prob: r`$(x^4-4)(x+2)=0$`,
        sols: [
          {
            id: 'E1114.g',
            kind: 'generic',
            label: r`מכפלה שווה לאפס`,
            answer: r`$x=\pm\sqrt2,\ x=-2$`,
            steps: [
              {
                t: r`$x^4=4$ נותן $x^2=2$, כלומר $x=\pm\sqrt2$; או $x=-2$.`,
                refs: [],
              },
            ],
            math: [r`$$x^4=4\ \text{או}\ x=-2$$`, r`$$x=\pm\sqrt2,\quad x=-2$$`],
          },
        ],
      },
      {
        id: 'E1115',
        num: r`14`,
        prob: r`$(x^3-4x)(x^2-1)=0$`,
        sols: [
          {
            id: 'E1115.g',
            kind: 'generic',
            label: r`מכפלה שווה לאפס`,
            answer: r`$x=0,\ x=\pm2,\ x=\pm1$`,
            steps: [
              {
                t: r`$x^3-4x=x(x-2)(x+2)$, $x^2-1=(x-1)(x+1)$.`,
                refs: ['H.diffsq'],
              },
            ],
            math: [r`$$x(x-2)(x+2)(x-1)(x+1)=0$$`, r`$$x=0,\ \pm2,\ \pm1$$`],
          },
        ],
      },
      {
        id: 'E1116',
        num: r`15`,
        prob: r`$\dfrac{4x^2-25}{2x-5}+x^2=9x-7$`,
        sols: [
          {
            id: 'E1116.a',
            kind: 'L1',
            label: r`צמצום`,
            answer: r`$x=3,\ x=4$`,
            steps: [
              {
                t: r`תחום הגדרה: $x\neq\frac52$. $\dfrac{4x^2-25}{2x-5}=\dfrac{(2x-5)(2x+5)}{2x-5}=2x+5$.`,
                refs: ['H.diffsq'],
              },
              {
                t: r`$2x+5+x^2=9x-7$, כלומר $x^2-7x+12=0$: $3$ ו־$4$.`,
                refs: ['L1.sumprod'],
              },
            ],
            math: [r`$$x\neq\tfrac52$$`, r`$$2x+5+x^2=9x-7$$`, r`$$x^2-7x+12=0$$`, r`$$x=3,\quad x=4$$`],
          },
        ],
      },
      {
        id: 'E1117',
        num: r`16`,
        prob: r`$x^2+4x+\dfrac{9x^2-1}{3x+1}=\dfrac{32-2x^2}{x+4}-29$`,
        sols: [
          {
            id: 'E1117.a',
            kind: 'L1',
            label: r`צמצום`,
            answer: r`$x=-5$`,
            steps: [
              {
                t: r`תחום הגדרה: $x\neq-\frac13,-4$. מצמצמים: $\dfrac{9x^2-1}{3x+1}=3x-1$ ו־$\dfrac{32-2x^2}{x+4}=\dfrac{-2(x-4)(x+4)}{x+4}=8-2x$.`,
                refs: ['H.diffsq'],
              },
              {
                t: r`$x^2+7x-1=-2x-21$, כלומר $x^2+9x+20=(x+4)(x+5)=0$. $x=-4$ נפסל.`,
                refs: ['L1.sumprod'],
              },
            ],
            math: [r`$$x\neq-\tfrac13,-4$$`, r`$$x^2+4x+3x-1=8-2x-29$$`, r`$$x^2+9x+20=0$$`, r`$$x=-4\ (\text{נפסל}),\quad x=-5$$`],
          },
        ],
      },
      {
        id: 'E1118',
        num: r`17`,
        prob: r`$\dfrac{x^3-x^2}{x}=0$`,
        sols: [
          {
            id: 'E1118.g',
            kind: 'generic',
            label: r`תחום הגדרה`,
            answer: r`$x=1$`,
            steps: [
              {
                t: r`תחום הגדרה: $x\neq0$. המונה $x^2(x-1)=0$ נותן $0$ (נפסל) או $1$.`,
                refs: [],
              },
            ],
            math: [r`$$x\neq0$$`, r`$$x^2(x-1)=0$$`, r`$$x=1$$`],
          },
        ],
      },
      {
        id: 'E1119',
        num: r`18`,
        prob: r`$(x^3-x)(2x+1)=0$`,
        sols: [
          {
            id: 'E1119.g',
            kind: 'generic',
            label: r`מכפלה שווה לאפס`,
            answer: r`$x=0,\ x=\pm1,\ x=-\dfrac12$`,
            steps: [
              {
                t: r`$x^3-x=x(x-1)(x+1)$.`,
                refs: ['H.diffsq'],
              },
            ],
            math: [r`$$x(x-1)(x+1)(2x+1)=0$$`, r`$$x=0,\ \pm1,\ -\frac12$$`],
          },
        ],
      },
      {
        id: 'E1120',
        num: r`19`,
        prob: r`$(4-x^2)(x^2+3x)=0$`,
        sols: [
          {
            id: 'E1120.g',
            kind: 'generic',
            label: r`מכפלה שווה לאפס`,
            answer: r`$x=\pm2,\ x=0,\ x=-3$`,
            steps: [
              {
                t: r`$4-x^2=0$ נותן $\pm2$; $x(x+3)=0$ נותן $0,-3$.`,
                refs: ['H.diffsq'],
              },
            ],
            math: [r`$$(2-x)(2+x)\,x(x+3)=0$$`, r`$$x=\pm2,\ 0,\ -3$$`],
          },
        ],
      },
      {
        id: 'E1121',
        num: r`20`,
        prob: r`$\dfrac{x^2-4}{x-1}=x-2$`,
        sols: [
          {
            id: 'E1121.g',
            kind: 'generic',
            label: r`גורם משותף`,
            answer: r`$x=2$`,
            steps: [
              {
                t: r`תחום הגדרה: $x\neq1$. כופלים ב־$(x-1)$: $(x-2)(x+2)=(x-2)(x-1)$.`,
                refs: ['H.diffsq'],
              },
              {
                t: r`מעבירים אגף ומוציאים $(x-2)$: $(x-2)\left[(x+2)-(x-1)\right]=3(x-2)=0$.`,
                refs: [],
                why: r`חלוקה ב־$x-2$ הייתה מאבדת את הפתרון היחיד.`,
              },
            ],
            math: [r`$$x\neq1$$`, r`$$(x-2)(x+2)=(x-2)(x-1)$$`, r`$$3(x-2)=0$$`, r`$$x=2$$`],
          },
        ],
      },
      {
        id: 'E1122',
        num: r`21`,
        prob: r`$\dfrac{\dfrac{1}{x-3}-\dfrac{1}{x^2-9}}{\dfrac{1}{x-3}}=0$`,
        sols: [
          {
            id: 'E1122.g',
            kind: 'generic',
            label: r`שבר מורכב`,
            answer: r`$x=-2$`,
            steps: [
              {
                t: r`תחום הגדרה: $x\neq\pm3$. שבר מתאפס כשהמונה אפס: $\dfrac{1}{x-3}=\dfrac{1}{x^2-9}$, כלומר $x^2-9=x-3$.`,
                refs: [],
              },
              {
                t: r`$(x-3)(x+3)=(x-3)$ — מחלקים ב־$x-3\neq0$: $x+3=1$.`,
                refs: ['H.diffsq'],
              },
            ],
            math: [r`$$x\neq\pm3$$`, r`$$\frac{1}{x-3}=\frac{1}{x^2-9}$$`, r`$$x^2-9=x-3$$`, r`$$x+3=1$$`, r`$$x=-2$$`],
          },
        ],
      },
      {
        id: 'E1123',
        num: r`22`,
        prob: r`$\dfrac{1}{x^2-x}-\dfrac1x=\dfrac{2}{x-1}$`,
        sols: [
          {
            id: 'E1123.g',
            kind: 'generic',
            label: r`מכנה משותף`,
            answer: r`$x=\dfrac23$`,
            steps: [
              {
                t: r`$x^2-x=x(x-1)$. תחום הגדרה: $x\neq0,1$. כופלים ב־$x(x-1)$: $1-(x-1)=2x$.`,
                refs: [],
              },
            ],
            math: [r`$$x\neq0,1$$`, r`$$1-x+1=2x$$`, r`$$x=\frac23$$`],
          },
        ],
      },
      {
        id: 'E1124',
        num: r`23`,
        prob: r`$\dfrac{1}{x-4}+\dfrac{1}{x+4}=\dfrac{1}{x^2-16}+\dfrac{1}{16}$`,
        sols: [
          {
            id: 'E1124.g',
            kind: 'generic',
            label: r`מכנה משותף`,
            answer: r`$x=0,\ x=32$`,
            steps: [
              {
                t: r`תחום הגדרה: $x\neq\pm4$. כופלים ב־$16(x^2-16)$: $16(x+4)+16(x-4)=16+x^2-16$.`,
                refs: ['H.diffsq'],
              },
              {
                t: r`$32x=x^2$, כלומר $x(x-32)=0$.`,
                refs: [],
              },
            ],
            math: [r`$$x\neq\pm4$$`, r`$$32x=x^2$$`, r`$$x=0,\quad x=32$$`],
          },
        ],
      },
      {
        id: 'E1125',
        num: r`24`,
        prob: r`$\dfrac{1}{x^2-x}-\dfrac1x=\dfrac{1}{x-1}-\dfrac23$`,
        sols: [
          {
            id: 'E1125.a',
            kind: 'L1',
            label: r`מכנה משותף`,
            answer: r`$x=3$`,
            steps: [
              {
                t: r`תחום הגדרה: $x\neq0,1$. כופלים ב־$3x(x-1)$: $3-3(x-1)=3x-2x(x-1)$.`,
                refs: [],
              },
              {
                t: r`$2x^2-8x+6=0$, כלומר $x^2-4x+3=(x-1)(x-3)=0$. $x=1$ נפסל.`,
                refs: ['L1.sumprod'],
              },
            ],
            math: [r`$$x\neq0,1$$`, r`$$6-3x=5x-2x^2$$`, r`$$x^2-4x+3=0$$`, r`$$x=1\ (\text{נפסל}),\quad x=3$$`],
          },
        ],
      },
      {
        id: 'E1126',
        num: r`25`,
        prob: r`$\dfrac{2x}{x^2-1}+\dfrac{1}{x+1}=\dfrac x2-\dfrac{1}{x-1}$`,
        sols: [
          {
            id: 'E1126.g',
            kind: 'generic',
            label: r`מכנה משותף`,
            answer: r`$x=0,\ x=\pm3$`,
            steps: [
              {
                t: r`תחום הגדרה: $x\neq\pm1$. כופלים ב־$2(x-1)(x+1)$: $4x+2(x-1)=x(x^2-1)-2(x+1)$.`,
                refs: ['H.diffsq'],
              },
              {
                t: r`$6x-2=x^3-3x-2$, כלומר $x^3-9x=x(x-3)(x+3)=0$.`,
                refs: ['H.diffsq'],
              },
              {
                t: r`בדיקה ב־$x=3$: $\frac68+\frac14=1$ ו־$\frac32-\frac12=1$. (בחוברת מודפס $4\pm\sqrt{17}$, שאינו מקיים את המשוואה כפי שהיא מודפסת.)`,
                refs: [],
              },
            ],
            math: [r`$$x\neq\pm1$$`, r`$$4x+2x-2=x^3-x-2x-2$$`, r`$$x^3-9x=0$$`, r`$$x=0,\quad x=\pm3$$`],
          },
        ],
      },
      {
        id: 'E1127',
        num: r`26`,
        prob: r`$x+4\sqrt x-21=0$`,
        sols: [
          {
            id: 'E1127.a',
            kind: 'L1',
            label: r`הצבה $t=\sqrt x$`,
            answer: r`$x=9$`,
            steps: [
              {
                t: r`תחום הגדרה: $x\ge0$. מציבים $t=\sqrt x\ge0$: $t^2+4t-21=(t+7)(t-3)=0$.`,
                refs: ['L1.sumprod'],
                why: r`$x=(\sqrt x)^2$, ולכן המשוואה ריבועית ב־$\sqrt x$.`,
              },
              {
                t: r`$t=-7$ נפסל (שורש אינו שלילי); $t=3$ נותן $x=9$.`,
                refs: [],
              },
            ],
            math: [r`$$t=\sqrt x\ge0$$`, r`$$t^2+4t-21=0$$`, r`$$t=3$$`, r`$$x=9$$`],
          },
        ],
      },
      {
        id: 'E1128',
        num: r`27`,
        prob: r`$2x+8\sqrt x=10$`,
        sols: [
          {
            id: 'E1128.a',
            kind: 'L1',
            label: r`הצבה $t=\sqrt x$`,
            answer: r`$x=1$`,
            steps: [
              {
                t: r`מחלקים ב־2 ומציבים $t=\sqrt x\ge0$: $t^2+4t-5=(t+5)(t-1)=0$.`,
                refs: ['L1.sumprod'],
              },
              {
                t: r`$t=1$ (כי $t\ge0$), ולכן $x=1$.`,
                refs: [],
              },
            ],
            math: [r`$$t=\sqrt x\ge0$$`, r`$$t^2+4t-5=0$$`, r`$$t=1$$`, r`$$x=1$$`],
          },
        ],
      },
    ],
  },
  {
    id: 'G107',
    lesson: 'L1',
    homework: 'L1',
    title: r`משוואות ריבועיות פרמטריות`,
    pdf: GENERAL_PDF,
    page: 48,
    ex: [
      {
        id: 'E1129',
        num: r`1`,
        prob: r`$x^2-4mx+3m^2=0$`,
        sols: [
          {
            id: 'E1129.a',
            kind: 'L1',
            label: r`סכום ומכפלה`,
            answer: r`$x=m,\ x=3m$`,
            steps: [
              {
                t: r`מכפלה $3m^2$ וסכום $4m$: $m$ ו־$3m$.`,
                refs: ['L1.sumprod'],
                why: r`סכום ומכפלה עובדים גם עם פרמטר — מחפשים ביטויים ב־$m$.`,
              },
            ],
            math: [r`$$(x-m)(x-3m)=0$$`, r`$$x=m,\quad x=3m$$`],
          },
        ],
      },
      {
        id: 'E1130',
        num: r`2`,
        prob: r`$\dfrac{x}{x-3a}+\dfrac{a}{x+3a}+\dfrac{6a^2}{x^2-9a^2}=0$`,
        sols: [
          {
            id: 'E1130.a',
            kind: 'L1',
            label: r`מכנה משותף`,
            answer: r`$x=-a$ (כאשר $a\neq0$)`,
            steps: [
              {
                t: r`תחום הגדרה: $x\neq\pm3a$. כופלים ב־$(x-3a)(x+3a)$: $x(x+3a)+a(x-3a)+6a^2=0$.`,
                refs: ['H.diffsq'],
              },
              {
                t: r`$x^2+4ax+3a^2=(x+a)(x+3a)=0$. $x=-3a$ נפסל, נשאר $x=-a$.`,
                refs: ['L1.sumprod'],
              },
            ],
            math: [r`$$x\neq\pm3a$$`, r`$$x^2+3ax+ax-3a^2+6a^2=0$$`, r`$$(x+a)(x+3a)=0$$`, r`$$x=-a$$`],
          },
        ],
      },
      {
        id: 'E1131',
        num: r`3`,
        prob: r`$x(x-2)+a(x-2a)=a-1$`,
        sols: [
          {
            id: 'E1131.a',
            kind: 'L1',
            label: r`סכום ומכפלה`,
            answer: r`$x=1+a,\ x=1-2a$`,
            steps: [
              {
                t: r`מסדרים: $x^2+(a-2)x-(2a^2+a-1)=0$, ו־$2a^2+a-1=(2a-1)(a+1)$.`,
                refs: [],
              },
              {
                t: r`מחפשים שניים שסכומם $2-a$ ומכפלתם $-(2a-1)(a+1)$: $(1+a)$ ו־$(1-2a)$.`,
                refs: ['L1.sumprod'],
              },
            ],
            math: [r`$$x^2+(a-2)x-(2a-1)(a+1)=0$$`, r`$$(x-1-a)(x-1+2a)=0$$`, r`$$x=1+a,\quad x=1-2a$$`],
          },
        ],
      },
      {
        id: 'E1132',
        num: r`4`,
        prob: r`$\dfrac{x+2}{a}-\dfrac{2-a}{x}=2$`,
        sols: [
          {
            id: 'E1132.a',
            kind: 'L1',
            label: r`מכנה משותף`,
            answer: r`$x=a,\ x=a-2$ (כאשר $a\neq0$; עבור $a=2$ רק $x=2$)`,
            steps: [
              {
                t: r`תחום הגדרה: $a\neq0$, $x\neq0$. כופלים ב־$ax$: $x(x+2)-a(2-a)=2ax$.`,
                refs: [],
              },
              {
                t: r`$x^2+(2-2a)x+a^2-2a=0$: סכום $2a-2$ ומכפלה $a(a-2)$ — $a$ ו־$a-2$.`,
                refs: ['L1.sumprod'],
              },
              {
                t: r`$x=a-2$ נפסל כשהוא אפס, כלומר כש־$a=2$.`,
                refs: [],
              },
            ],
            math: [r`$$x\neq0$$`, r`$$x^2+2x-2a+a^2=2ax$$`, r`$$(x-a)(x-a+2)=0$$`, r`$$x=a,\quad x=a-2$$`],
          },
        ],
      },
      {
        id: 'E1133',
        num: r`5`,
        prob: r`$x^2-(a-3)x-3a=0$`,
        sols: [
          {
            id: 'E1133.a',
            kind: 'L1',
            label: r`סכום ומכפלה`,
            answer: r`$x=a,\ x=-3$`,
            steps: [
              {
                t: r`מכפלה $-3a$ וסכום $a-3$: $a$ ו־$-3$.`,
                refs: ['L1.sumprod'],
              },
            ],
            math: [r`$$(x-a)(x+3)=0$$`, r`$$x=a,\quad x=-3$$`],
          },
        ],
      },
      {
        id: 'E1134',
        num: r`6`,
        prob: r`$x^2+3x-a^2-5a-4=0$`,
        sols: [
          {
            id: 'E1134.a',
            kind: 'L1',
            label: r`סכום ומכפלה`,
            answer: r`$x=a+1,\ x=-a-4$`,
            steps: [
              {
                t: r`$a^2+5a+4=(a+1)(a+4)$. סכום $-3$ ומכפלה $-(a+1)(a+4)$: $(a+1)$ ו־$-(a+4)$.`,
                refs: ['L1.sumprod'],
              },
            ],
            math: [r`$$x^2+3x-(a+1)(a+4)=0$$`, r`$$(x-a-1)(x+a+4)=0$$`, r`$$x=a+1,\quad x=-a-4$$`],
          },
        ],
      },
      {
        id: 'E1135',
        num: r`7`,
        prob: r`$(a-2)x^2-3x-a-1=0$`,
        sols: [
          {
            id: 'E1135.g',
            kind: 'generic',
            label: r`שורש גלוי ווייטה`,
            answer: r`$x=-1,\ x=\dfrac{a+1}{a-2}$ (כאשר $a\neq2$)`,
            steps: [
              {
                t: r`מציבים $x=-1$: $(a-2)+3-a-1=0$ — פתרון לכל $a$.`,
                refs: [],
                why: r`כשסכום המקדמים עם סימן מתחלף מתאפס, $x=-1$ הוא שורש.`,
              },
              {
                t: r`מכפלת השורשים היא $\dfrac{c}{a}=\dfrac{-(a+1)}{a-2}$, ולכן השורש השני $\dfrac{a+1}{a-2}$. כש־$a=2$ המשוואה לינארית ופתרונה $-1$ בלבד.`,
                refs: ['H.vieta'],
              },
            ],
            math: [r`$$x=-1:\ (a-2)+3-a-1=0$$`, r`$$x_1x_2=-\frac{a+1}{a-2}$$`, r`$$x=-1,\quad x=\frac{a+1}{a-2},\ a\neq2$$`],
          },
        ],
      },
      {
        id: 'E1136',
        num: r`8`,
        prob: r`$\dfrac{x-1}{a}-\dfrac{2a+1}{x}=1$`,
        sols: [
          {
            id: 'E1136.a',
            kind: 'L1',
            label: r`מכנה משותף`,
            answer: r`$x=2a+1,\ x=-a$ (כאשר $a\neq0$)`,
            steps: [
              {
                t: r`תחום הגדרה: $a\neq0$, $x\neq0$. כופלים ב־$ax$: $x(x-1)-a(2a+1)=ax$, כלומר $x^2-(a+1)x-a(2a+1)=0$.`,
                refs: [],
              },
              {
                t: r`סכום $a+1$ ומכפלה $-a(2a+1)$: $(2a+1)$ ו־$-a$.`,
                refs: ['L1.sumprod'],
              },
            ],
            math: [r`$$x\neq0$$`, r`$$x^2-(a+1)x-a(2a+1)=0$$`, r`$$(x-2a-1)(x+a)=0$$`, r`$$x=2a+1,\quad x=-a$$`],
          },
        ],
      },
      {
        id: 'E1137',
        num: r`9`,
        prob: r`$\dfrac{2ax}{2x-1}-\dfrac{1}{2x+1}=\dfrac{2a}{4x^2-1}$`,
        sols: [
          {
            id: 'E1137.g',
            kind: 'generic',
            label: r`מכנה משותף`,
            answer: r`$x=\dfrac{1-2a}{2a}$ (כאשר $a\neq0,\ \frac13,\ 1$)`,
            steps: [
              {
                t: r`תחום הגדרה: $x\neq\pm\frac12$. כופלים ב־$(2x-1)(2x+1)$: $2ax(2x+1)-(2x-1)=2a$, כלומר $4ax^2+(2a-2)x+(1-2a)=0$.`,
                refs: ['H.diffsq'],
              },
              {
                t: r`$x=\frac12$ הוא שורש ($a+a-1+1-2a=0$) — אבל נפסל. השני לפי המכפלה $\dfrac{1-2a}{4a}$: $x=\dfrac{1-2a}{2a}$.`,
                refs: ['H.vieta'],
              },
              {
                t: r`גם הוא נפסל אם הוא $\pm\frac12$: $\frac{1-2a}{2a}=\frac12$ כש־$a=\frac13$, ו־$=-\frac12$ כש־$a=1$. (אם $a=0$ המשוואה $-\frac{1}{2x+1}=0$ — אין פתרון.)`,
                refs: [],
              },
            ],
            math: [r`$$x\neq\pm\tfrac12$$`, r`$$4ax^2+(2a-2)x+1-2a=0$$`, r`$$x_1=\tfrac12\ (\text{נפסל}),\quad x_1x_2=\frac{1-2a}{4a}$$`, r`$$x=\frac{1-2a}{2a},\quad a\neq0,\tfrac13,1$$`],
          },
        ],
      },
      {
        id: 'E1138',
        num: r`10`,
        prob: r`$\dfrac{2a}{a^2-x^2}+\dfrac{x}{a^2+ax}=1-\dfrac{x}{a^2-ax}$`,
        sols: [
          {
            id: 'E1138.a',
            kind: 'L1',
            label: r`מכנה משותף`,
            answer: r`$x=a-2$ (כאשר $a\neq0,\ a\neq1$)`,
            steps: [
              {
                t: r`$a^2-x^2=(a-x)(a+x)$, $a^2+ax=a(a+x)$, $a^2-ax=a(a-x)$. תחום הגדרה: $a\neq0$, $x\neq\pm a$.`,
                refs: ['H.diffsq'],
              },
              {
                t: r`כופלים ב־$a(a-x)(a+x)$: $2a^2+x(a-x)=a(a^2-x^2)-x(a+x)$, ומסדרים ל־$a(x^2+2x+2a-a^2)=0$.`,
                refs: [],
              },
              {
                t: r`$x^2+2x+2a-a^2=(x+a)(x+2-a)=0$. $x=-a$ נפסל; $x=a-2$ נפסל כשהוא $\pm a$, כלומר כש־$a=1$.`,
                refs: ['L1.sumprod'],
              },
            ],
            math: [r`$$x\neq\pm a$$`, r`$$x^2+2x+2a-a^2=0$$`, r`$$(x+a)(x-a+2)=0$$`, r`$$x=a-2,\quad a\neq0,1$$`],
          },
        ],
      },
      {
        id: 'E1139',
        num: r`11`,
        prob: r`$mx^2-3mx-kx+3k=0$`,
        sols: [
          {
            id: 'E1139.g',
            kind: 'generic',
            label: r`פירוק בקבוצות`,
            answer: r`$x=3,\ x=\dfrac km$ (כאשר $m\neq0$)`,
            steps: [
              {
                t: r`$mx(x-3)-k(x-3)=(x-3)(mx-k)=0$.`,
                refs: [],
                why: r`מקבצים שני איברים עם $m$ ושניים עם $k$ — בשניהם יוצא הגורם $x-3$.`,
              },
            ],
            math: [r`$$(x-3)(mx-k)=0$$`, r`$$x=3,\quad x=\frac km$$`],
          },
        ],
      },
      {
        id: 'E1140',
        num: r`12`,
        prob: r`$a(x-a)+b(x-b)=2(ab-x^2)$`,
        sols: [
          {
            id: 'E1140.g',
            kind: 'generic',
            label: r`ריבוע של סכום`,
            answer: r`$x=\dfrac{a+b}{2},\ x=-(a+b)$`,
            steps: [
              {
                t: r`מסדרים: $2x^2+(a+b)x-(a^2+2ab+b^2)=0$, כלומר $2x^2+(a+b)x-(a+b)^2=0$.`,
                refs: ['H.sq'],
              },
              {
                t: r`מפרקים: $(2x-(a+b))(x+(a+b))=0$.`,
                refs: [],
                why: r`מחפשים $(2x+p)(x+q)$ עם $pq=-(a+b)^2$ ו־$p+2q=a+b$.`,
              },
            ],
            math: [r`$$2x^2+(a+b)x-(a+b)^2=0$$`, r`$$(2x-a-b)(x+a+b)=0$$`, r`$$x=\frac{a+b}{2},\quad x=-(a+b)$$`],
          },
        ],
      },
      {
        id: 'E1141',
        num: r`13`,
        prob: r`$\dfrac{ax}{b}-\dfrac{b}{ax}=\dfrac ab-\dfrac ba$`,
        sols: [
          {
            id: 'E1141.g',
            kind: 'generic',
            label: r`מכנה משותף`,
            answer: r`$x=1,\ x=-\dfrac{b^2}{a^2}$ (כאשר $a,b\neq0$)`,
            steps: [
              {
                t: r`תחום הגדרה: $a,b\neq0$, $x\neq0$. כופלים ב־$abx$: $a^2x^2-b^2=a^2x-b^2x$.`,
                refs: [],
              },
              {
                t: r`$a^2x(x-1)+b^2(x-1)=(x-1)(a^2x+b^2)=0$.`,
                refs: [],
                why: r`$x=1$ מתבקש מהמבנה: אגף ימין הוא אגף שמאל עם $x=1$.`,
              },
            ],
            math: [r`$$x\neq0$$`, r`$$a^2x^2-a^2x+b^2x-b^2=0$$`, r`$$(x-1)(a^2x+b^2)=0$$`, r`$$x=1,\quad x=-\frac{b^2}{a^2}$$`],
          },
        ],
      },
      {
        id: 'E1142',
        num: r`14`,
        prob: r`$\dfrac{a+b}{x}+\dfrac{a-b}{x-2b}=2$`,
        sols: [
          {
            id: 'E1142.a',
            kind: 'L1',
            label: r`מכנה משותף`,
            answer: r`$x=b,\ x=a+b$ (כאשר $b\neq0,\ a\neq\pm b$)`,
            steps: [
              {
                t: r`תחום הגדרה: $x\neq0,2b$. כופלים ב־$x(x-2b)$: $(a+b)(x-2b)+(a-b)x=2x(x-2b)$.`,
                refs: [],
              },
              {
                t: r`$2x^2-(2a+4b)x+2ab+2b^2=0$, ומחלקים ב־2: סכום $a+2b$ ומכפלה $b(a+b)$ — $b$ ו־$a+b$.`,
                refs: ['L1.sumprod'],
              },
              {
                t: r`$x=b$ נפסל כש־$b=0$; $x=a+b$ נפסל כש־$a+b=0$ או $a+b=2b$ ($a=b$).`,
                refs: [],
              },
            ],
            math: [r`$$x\neq0,2b$$`, r`$$x^2-(a+2b)x+b(a+b)=0$$`, r`$$(x-b)(x-a-b)=0$$`, r`$$x=b,\quad x=a+b$$`],
          },
        ],
      },
      {
        id: 'E1143',
        num: r`15`,
        prob: r`$a(x^2-1)-x(2x-3)-1=0$`,
        sols: [
          {
            id: 'E1143.g',
            kind: 'generic',
            label: r`שורש גלוי ווייטה`,
            answer: r`$x=1,\ x=-\dfrac{a+1}{a-2}$ (כאשר $a\neq2$)`,
            steps: [
              {
                t: r`מסדרים: $(a-2)x^2+3x-(a+1)=0$. מציבים $x=1$: $a-2+3-a-1=0$ — שורש לכל $a$.`,
                refs: [],
                why: r`סכום המקדמים מתאפס, ולכן $x=1$ שורש.`,
              },
              {
                t: r`מכפלת השורשים $-\dfrac{a+1}{a-2}$, ולכן השורש השני $-\dfrac{a+1}{a-2}$. כש־$a=2$: $3x-3=0$, רק $x=1$.`,
                refs: ['H.vieta'],
              },
            ],
            math: [r`$$(a-2)x^2+3x-(a+1)=0$$`, r`$$x_1=1,\quad x_1x_2=-\frac{a+1}{a-2}$$`, r`$$x=1,\quad x=-\frac{a+1}{a-2}$$`],
          },
        ],
      },
      {
        id: 'E1144',
        num: r`16`,
        prob: r`$(x-2)^2-a(a+1)=x-2$`,
        sols: [
          {
            id: 'E1144.a',
            kind: 'L1',
            label: r`הצבה $t=x-2$`,
            answer: r`$x=a+3,\ x=2-a$`,
            steps: [
              {
                t: r`מציבים $t=x-2$: $t^2-t-a(a+1)=0$. סכום $1$ ומכפלה $-a(a+1)$: $(a+1)$ ו־$-a$.`,
                refs: ['L1.sumprod'],
              },
              {
                t: r`חוזרים ל־$x$: $x=t+2$.`,
                refs: [],
              },
            ],
            math: [r`$$t=x-2$$`, r`$$t^2-t-a(a+1)=0$$`, r`$$(t-a-1)(t+a)=0$$`, r`$$x=a+3,\quad x=2-a$$`],
          },
        ],
      },
      {
        id: 'E1145',
        num: r`17`,
        prob: r`$\dfrac{x-1}{a}-\dfrac{2a-1}{x}=-1$`,
        sols: [
          {
            id: 'E1145.a',
            kind: 'L1',
            label: r`מכנה משותף`,
            answer: r`$x=a,\ x=1-2a$ (כאשר $a\neq0,\ a\neq\frac12$)`,
            steps: [
              {
                t: r`תחום הגדרה: $a\neq0$, $x\neq0$. כופלים ב־$ax$: $x(x-1)-a(2a-1)=-ax$, כלומר $x^2+(a-1)x-a(2a-1)=0$.`,
                refs: [],
              },
              {
                t: r`סכום $1-a$ ומכפלה $-a(2a-1)$: $a$ ו־$1-2a$.`,
                refs: ['L1.sumprod'],
              },
              {
                t: r`$x=1-2a$ נפסל כשהוא אפס, כלומר כש־$a=\frac12$.`,
                refs: [],
              },
            ],
            math: [r`$$x\neq0$$`, r`$$x^2+(a-1)x-a(2a-1)=0$$`, r`$$(x-a)(x-1+2a)=0$$`, r`$$x=a,\quad x=1-2a$$`],
          },
        ],
      },
    ],
  },
  {
    id: 'G108',
    lesson: 'L1',
    homework: 'L1',
    title: r`משוואות ריבועיות פרמטריות (עמ' 50)`,
    pdf: GENERAL_PDF,
    page: 49,
    ex: [
      {
        id: 'E1146',
        num: r`1`,
        prob: r`$bx^2-cx+2bx-2c=0$`,
        sols: [
          {
            id: 'E1146.g',
            kind: 'generic',
            label: r`פירוק בקבוצות`,
            answer: r`$x=-2,\ x=\dfrac cb$ (כאשר $b\neq0$)`,
            steps: [
              {
                t: r`$bx(x+2)-c(x+2)=(x+2)(bx-c)=0$.`,
                refs: [],
              },
            ],
            math: [r`$$(x+2)(bx-c)=0$$`, r`$$x=-2,\quad x=\frac cb$$`],
          },
        ],
      },
      {
        id: 'E1147',
        num: r`2`,
        prob: r`$\dfrac xa+\dfrac ax=\dfrac{5x-3a}{x}$`,
        sols: [
          {
            id: 'E1147.a',
            kind: 'L1',
            label: r`מכנה משותף`,
            answer: r`$x=a,\ x=4a$ (כאשר $a\neq0$)`,
            steps: [
              {
                t: r`תחום הגדרה: $a\neq0$, $x\neq0$. כופלים ב־$ax$: $x^2+a^2=5ax-3a^2$, כלומר $x^2-5ax+4a^2=0$.`,
                refs: [],
              },
              {
                t: r`סכום $5a$ ומכפלה $4a^2$: $a$ ו־$4a$.`,
                refs: ['L1.sumprod'],
              },
            ],
            math: [r`$$x\neq0$$`, r`$$x^2-5ax+4a^2=0$$`, r`$$(x-a)(x-4a)=0$$`, r`$$x=a,\quad x=4a$$`],
          },
        ],
      },
      {
        id: 'E1148',
        num: r`3`,
        prob: r`$\dfrac{6a^2}{9x^2-a^2}=\dfrac{2a}{3x-a}-\dfrac{x}{3x+a}$`,
        sols: [
          {
            id: 'E1148.g',
            kind: 'generic',
            label: r`מכנה משותף`,
            answer: r`$x=a,\ x=1\tfrac13a$ (כאשר $a\neq0$)`,
            steps: [
              {
                t: r`תחום הגדרה: $x\neq\pm\frac a3$. כופלים ב־$(3x-a)(3x+a)$: $6a^2=2a(3x+a)-x(3x-a)$.`,
                refs: ['H.diffsq'],
              },
              {
                t: r`$3x^2-7ax+4a^2=(3x-4a)(x-a)=0$.`,
                refs: [],
                why: r`מחפשים $(3x+p)(x+q)$ עם $pq=4a^2$ ו־$p+3q=-7a$: $p=-4a$, $q=-a$.`,
              },
            ],
            math: [r`$$x\neq\pm\tfrac a3$$`, r`$$6a^2=6ax+2a^2-3x^2+ax$$`, r`$$3x^2-7ax+4a^2=0$$`, r`$$x=a,\quad x=\frac{4a}{3}$$`],
          },
        ],
      },
      {
        id: 'E1149',
        num: r`4`,
        prob: r`$x^2-4ax+4ab=b^2$`,
        sols: [
          {
            id: 'E1149.a',
            kind: 'L1',
            label: r`סכום ומכפלה`,
            answer: r`$x=b,\ x=4a-b$`,
            steps: [
              {
                t: r`$x^2-4ax+(4ab-b^2)=0$. $4ab-b^2=b(4a-b)$ וסכום $b+(4a-b)=4a$ — מתאים.`,
                refs: ['L1.sumprod'],
              },
            ],
            math: [r`$$x^2-4ax+b(4a-b)=0$$`, r`$$(x-b)(x-4a+b)=0$$`, r`$$x=b,\quad x=4a-b$$`],
          },
        ],
      },
      {
        id: 'E1150',
        num: r`5`,
        prob: r`$x^2-2mx+m^2+3x-3m=0$`,
        sols: [
          {
            id: 'E1150.g',
            kind: 'generic',
            label: r`גורם משותף`,
            answer: r`$x=m,\ x=m-3$`,
            steps: [
              {
                t: r`$x^2-2mx+m^2=(x-m)^2$ ו־$3x-3m=3(x-m)$: $(x-m)(x-m+3)=0$.`,
                refs: ['H.sq'],
              },
            ],
            math: [r`$$(x-m)^2+3(x-m)=0$$`, r`$$(x-m)(x-m+3)=0$$`, r`$$x=m,\quad x=m-3$$`],
          },
        ],
      },
      {
        id: 'E1151',
        num: r`6`,
        prob: r`$x-\dfrac1x=\dfrac ab-\dfrac ba$`,
        sols: [
          {
            id: 'E1151.g',
            kind: 'generic',
            label: r`מכנה משותף`,
            answer: r`$x=\dfrac ab,\ x=-\dfrac ba$ (כאשר $a,b\neq0$)`,
            steps: [
              {
                t: r`תחום הגדרה: $x\neq0$. אגף ימין הוא אגף שמאל עם $x=\dfrac ab$, ולכן זה שורש אחד.`,
                refs: [],
                why: r`$\frac ab-\frac1{a/b}=\frac ab-\frac ba$.`,
              },
              {
                t: r`כופלים ב־$x$: $x^2-\left(\frac ab-\frac ba\right)x-1=0$; מכפלת השורשים $-1$, ולכן השני $-\dfrac ba$.`,
                refs: ['H.vieta'],
              },
            ],
            math: [r`$$x\neq0$$`, r`$$x^2-\left(\tfrac ab-\tfrac ba\right)x-1=0$$`, r`$$\left(x-\tfrac ab\right)\left(x+\tfrac ba\right)=0$$`, r`$$x=\frac ab,\quad x=-\frac ba$$`],
          },
        ],
      },
      {
        id: 'E1152',
        num: r`7`,
        prob: r`$x^2-5x-3bx+2b^2+10b=0$`,
        sols: [
          {
            id: 'E1152.a',
            kind: 'L1',
            label: r`סכום ומכפלה`,
            answer: r`$x=2b,\ x=b+5$`,
            steps: [
              {
                t: r`$x^2-(3b+5)x+2b(b+5)=0$: סכום $3b+5$ ומכפלה $2b(b+5)$ — $2b$ ו־$b+5$.`,
                refs: ['L1.sumprod'],
              },
            ],
            math: [r`$$x^2-(3b+5)x+2b(b+5)=0$$`, r`$$(x-2b)(x-b-5)=0$$`, r`$$x=2b,\quad x=b+5$$`],
          },
        ],
      },
      {
        id: 'E1153',
        num: r`8`,
        prob: r`$(x-1)^2-a(a-3)=3(x-1)$`,
        sols: [
          {
            id: 'E1153.a',
            kind: 'L1',
            label: r`הצבה $t=x-1$`,
            answer: r`$x=a+1,\ x=4-a$`,
            steps: [
              {
                t: r`מציבים $t=x-1$: $t^2-3t-a(a-3)=0$. סכום $3$ ומכפלה $-a(a-3)$: $a$ ו־$3-a$.`,
                refs: ['L1.sumprod'],
              },
              {
                t: r`$x=t+1$.`,
                refs: [],
              },
            ],
            math: [r`$$t^2-3t-a(a-3)=0$$`, r`$$(t-a)(t+a-3)=0$$`, r`$$x=a+1,\quad x=4-a$$`],
          },
        ],
      },
      {
        id: 'E1154',
        num: r`9`,
        prob: r`$\dfrac{m}{x+3}+\dfrac{2m-3}{2x+3}=2$`,
        sols: [
          {
            id: 'E1154.g',
            kind: 'generic',
            label: r`מכנה משותף`,
            answer: r`$x=m-3,\ x=-2.25$ (כאשר $m\neq0,\ \frac32$)`,
            steps: [
              {
                t: r`תחום הגדרה: $x\neq-3,-\frac32$. כופלים ב־$(x+3)(2x+3)$: $m(2x+3)+(2m-3)(x+3)=2(x+3)(2x+3)$.`,
                refs: [],
              },
              {
                t: r`מסדרים: $4x^2+(21-4m)x+27-9m=0$. מציבים $x=m-3$: $(m-3)\left[4(m-3)+21-4m\right]+27-9m=9(m-3)+27-9m=0$ — שורש.`,
                refs: [],
              },
              {
                t: r`מכפלת השורשים $\dfrac{27-9m}{4}=\dfrac{-9(m-3)}{4}$, ולכן השני $-\dfrac94$. $x=m-3$ נפסל כש־$m=0$ או $m=\frac32$.`,
                refs: ['H.vieta'],
              },
            ],
            math: [r`$$x\neq-3,-\tfrac32$$`, r`$$4x^2+(21-4m)x+27-9m=0$$`, r`$$x_1=m-3,\quad x_1x_2=\frac{27-9m}{4}$$`, r`$$x=m-3,\quad x=-\frac94$$`],
          },
        ],
      },
      {
        id: 'E1155',
        num: r`10`,
        prob: r`$(b-x)^2+2a(b-x)+a^2=4x^2$`,
        sols: [
          {
            id: 'E1155.g',
            kind: 'generic',
            label: r`ריבוע של סכום`,
            answer: r`$x=\dfrac{a+b}{3},\ x=-(a+b)$`,
            steps: [
              {
                t: r`אגף שמאל הוא $\left((b-x)+a\right)^2$. שני ריבועים שווים: $a+b-x=\pm2x$.`,
                refs: ['H.sq'],
                why: r`$u^2+2au+a^2=(u+a)^2$ עם $u=b-x$.`,
              },
            ],
            math: [r`$$(a+b-x)^2=(2x)^2$$`, r`$$a+b-x=\pm2x$$`, r`$$x=\frac{a+b}{3},\quad x=-(a+b)$$`],
          },
        ],
      },
      {
        id: 'E1156',
        num: r`11`,
        prob: r`$\dfrac{a}{x-2}+\dfrac{a+2}{x}=2$`,
        sols: [
          {
            id: 'E1156.a',
            kind: 'L1',
            label: r`מכנה משותף`,
            answer: r`$x=1,\ x=a+2$ (כאשר $a\neq-2,\ a\neq0$)`,
            steps: [
              {
                t: r`תחום הגדרה: $x\neq0,2$. כופלים ב־$x(x-2)$: $ax+(a+2)(x-2)=2x(x-2)$.`,
                refs: [],
              },
              {
                t: r`$2x^2-(2a+6)x+2a+4=0$, מחלקים ב־2: סכום $a+3$ ומכפלה $a+2$ — $1$ ו־$a+2$.`,
                refs: ['L1.sumprod'],
              },
              {
                t: r`$x=a+2$ נפסל כשהוא $0$ או $2$.`,
                refs: [],
              },
            ],
            math: [r`$$x\neq0,2$$`, r`$$x^2-(a+3)x+(a+2)=0$$`, r`$$(x-1)(x-a-2)=0$$`, r`$$x=1,\quad x=a+2$$`],
          },
        ],
      },
      {
        id: 'E1157',
        num: r`12`,
        prob: r`$\dfrac{3a}{x+a}-\dfrac{x}{a-x}=\dfrac{2x-a}{x-a}$`,
        sols: [
          {
            id: 'E1157.g',
            kind: 'generic',
            label: r`סידור וצמצום`,
            answer: r`$x=2a$ (כאשר $a\neq0$)`,
            steps: [
              {
                t: r`תחום הגדרה: $x\neq\pm a$. $-\dfrac{x}{a-x}=\dfrac{x}{x-a}$, ומעבירים ימינה: $\dfrac{3a}{x+a}=\dfrac{2x-a-x}{x-a}=\dfrac{x-a}{x-a}=1$.`,
                refs: [],
                why: r`אחרי ההעברה המונה והמכנה באגף ימין זהים, והשבר הוא $1$ בתחום ההגדרה.`,
              },
              {
                t: r`$x+a=3a$, ולכן $x=2a$; הוא בתחום כש־$a\neq0$.`,
                refs: [],
              },
            ],
            math: [r`$$x\neq\pm a$$`, r`$$\frac{3a}{x+a}=\frac{x-a}{x-a}=1$$`, r`$$x=2a,\quad a\neq0$$`],
          },
        ],
      },
      {
        id: 'E1158',
        num: r`13`,
        prob: r`$\dfrac{2x}{x^2-v^2}+2=\dfrac{1}{x-v}-\dfrac{1}{x+v}$`,
        sols: [
          {
            id: 'E1158.g',
            kind: 'generic',
            label: r`מכנה משותף`,
            answer: r`$x=-v-1$ (כאשר $v\neq-\frac12$)`,
            steps: [
              {
                t: r`תחום הגדרה: $x\neq\pm v$. כופלים ב־$(x-v)(x+v)$: $2x+2(x^2-v^2)=(x+v)-(x-v)=2v$.`,
                refs: ['H.diffsq'],
              },
              {
                t: r`$x^2+x-v^2-v=0$: $(x-v)(x+v+1)=0$. $x=v$ נפסל; $x=-v-1$ נפסל אם הוא $v$, כלומר כש־$v=-\frac12$.`,
                refs: [],
                why: r`$x^2-v^2=(x-v)(x+v)$ ו־$x-v$ — גורם משותף $x-v$.`,
              },
            ],
            math: [r`$$x\neq\pm v$$`, r`$$x^2+x-v^2-v=0$$`, r`$$(x-v)(x+v+1)=0$$`, r`$$x=-v-1$$`],
          },
        ],
      },
      {
        id: 'E1159',
        num: r`14`,
        prob: r`$\dfrac{2a+8-x}{a+2}=\dfrac8x$`,
        sols: [
          {
            id: 'E1159.a',
            kind: 'L1',
            label: r`כפל בהצלבה`,
            answer: r`$x=4,\ x=2a+4$ (כאשר $a\neq-2$)`,
            steps: [
              {
                t: r`תחום הגדרה: $a\neq-2$, $x\neq0$. כפל בהצלבה: $x(2a+8-x)=8(a+2)$, כלומר $x^2-(2a+8)x+8(a+2)=0$.`,
                refs: [],
              },
              {
                t: r`סכום $2a+8$ ומכפלה $8(a+2)$: $4$ ו־$2a+4$.`,
                refs: ['L1.sumprod'],
              },
            ],
            math: [r`$$x\neq0$$`, r`$$x^2-(2a+8)x+8(a+2)=0$$`, r`$$(x-4)(x-2a-4)=0$$`, r`$$x=4,\quad x=2a+4$$`],
          },
        ],
      },
      {
        id: 'E1160',
        num: r`15`,
        prob: r`$\dfrac{3(x+1)}{p}-\dfrac{p-1}{x}=2$`,
        sols: [
          {
            id: 'E1160.g',
            kind: 'generic',
            label: r`מכנה משותף`,
            answer: r`$x=p-1,\ x=-\dfrac p3$ (כאשר $p\neq0,\ p\neq1$)`,
            steps: [
              {
                t: r`תחום הגדרה: $p\neq0$, $x\neq0$. כופלים ב־$px$: $3x(x+1)-p(p-1)=2px$, כלומר $3x^2+(3-2p)x-p(p-1)=0$.`,
                refs: [],
              },
              {
                t: r`מציבים $x=p-1$: $(p-1)\left[3(p-1)+3-2p-p\right]=0$ — שורש. המכפלה $-\dfrac{p(p-1)}{3}$ נותנת את השני: $-\dfrac p3$.`,
                refs: ['H.vieta'],
              },
              {
                t: r`$x=p-1$ נפסל כש־$p=1$.`,
                refs: [],
              },
            ],
            math: [r`$$x\neq0$$`, r`$$3x^2+(3-2p)x-p(p-1)=0$$`, r`$$(x-p+1)(3x+p)=0$$`, r`$$x=p-1,\quad x=-\frac p3$$`],
          },
        ],
      },
      {
        id: 'E1161',
        num: r`16`,
        prob: r`$(x-2t)^2=20t^2-(3x-8t)^2$`,
        sols: [
          {
            id: 'E1161.g',
            kind: 'generic',
            label: r`נוסחת השורשים`,
            answer: r`$x=4t,\ x=1.2t$`,
            steps: [
              {
                t: r`פותחים: $x^2-4tx+4t^2=20t^2-9x^2+48tx-64t^2$, כלומר $10x^2-52tx+48t^2=0$, ומחלקים ב־2.`,
                refs: ['H.sq'],
              },
              {
                t: r`$5x^2-26tx+24t^2=0$: $\Delta=676t^2-480t^2=(14t)^2$, $x=\dfrac{26t\pm14t}{10}$.`,
                refs: ['H.quad'],
              },
            ],
            math: [r`$$5x^2-26tx+24t^2=0$$`, r`$$x=\frac{26t\pm14t}{10}$$`, r`$$x=4t,\quad x=\frac{6t}{5}$$`],
          },
        ],
      },
      {
        id: 'E1162',
        num: r`17`,
        prob: r`$\dfrac{x}{m-x}-\dfrac{m^2}{4(m^2-x^2)}=\dfrac{2x}{m+x}$`,
        sols: [
          {
            id: 'E1162.g',
            kind: 'generic',
            label: r`מכנה משותף`,
            answer: r`$x=\dfrac m2,\ x=-\dfrac m6$ (כאשר $m\neq0$)`,
            steps: [
              {
                t: r`תחום הגדרה: $x\neq\pm m$. כופלים ב־$4(m-x)(m+x)$: $4x(m+x)-m^2=8x(m-x)$.`,
                refs: ['H.diffsq'],
              },
              {
                t: r`$12x^2-4mx-m^2=0$: $\Delta=16m^2+48m^2=(8m)^2$, $x=\dfrac{4m\pm8m}{24}$.`,
                refs: ['H.quad'],
              },
            ],
            math: [r`$$x\neq\pm m$$`, r`$$12x^2-4mx-m^2=0$$`, r`$$x=\frac{4m\pm8m}{24}$$`, r`$$x=\frac m2,\quad x=-\frac m6$$`],
          },
        ],
      },
      {
        id: 'E1163',
        num: r`18`,
        prob: r`$\dfrac{2(a-x)}{1-x}=5-\dfrac{2(1-x)}{a-x}$`,
        sols: [
          {
            id: 'E1163.g',
            kind: 'generic',
            label: r`הצבה`,
            answer: r`$x=2-a,\ x=2a-1$ (כאשר $a\neq1$)`,
            steps: [
              {
                t: r`תחום הגדרה: $x\neq1,a$. מציבים $u=\dfrac{a-x}{1-x}$: $2u=5-\dfrac2u$, כלומר $2u^2-5u+2=(2u-1)(u-2)=0$.`,
                refs: [],
                why: r`השבר השני הוא ההופכי של הראשון, ולכן הצבה אחת הופכת את המשוואה לריבועית.`,
              },
              {
                t: r`$u=2$: $a-x=2-2x$, $x=2-a$. $u=\frac12$: $2a-2x=1-x$, $x=2a-1$.`,
                refs: [],
              },
            ],
            math: [r`$$u=\frac{a-x}{1-x}$$`, r`$$2u^2-5u+2=0$$`, r`$$u=2,\ \tfrac12$$`, r`$$x=2-a,\quad x=2a-1$$`],
          },
        ],
      },
      {
        id: 'E1164',
        num: r`19`,
        prob: r`$3x-m=2-\dfrac{m}{3x-1}$`,
        sols: [
          {
            id: 'E1164.g',
            kind: 'generic',
            label: r`נוסחת השורשים`,
            answer: r`$x=\dfrac23,\ x=\dfrac{m+1}{3}$`,
            steps: [
              {
                t: r`תחום הגדרה: $x\neq\frac13$. כופלים ב־$(3x-1)$: $(3x-m)(3x-1)=2(3x-1)-m$, ומסדרים ל־$9x^2-(9+3m)x+2m+2=0$.`,
                refs: [],
              },
              {
                t: r`$\Delta=(9+3m)^2-36(2m+2)=9(m-1)^2$, $x=\dfrac{9+3m\pm3(m-1)}{18}$.`,
                refs: ['H.quad'],
              },
            ],
            math: [r`$$x\neq\tfrac13$$`, r`$$9x^2-(9+3m)x+2m+2=0$$`, r`$$x=\frac{9+3m\pm3(m-1)}{18}$$`, r`$$x=\frac23,\quad x=\frac{m+1}{3}$$`],
          },
        ],
      },
      {
        id: 'E1165',
        num: r`20`,
        prob: r`$\dfrac{x}{x+k}+\dfrac{1}{x-k}=\dfrac{2x}{x^2-k^2}$`,
        sols: [
          {
            id: 'E1165.a',
            kind: 'L1',
            label: r`מכנה משותף`,
            answer: r`$x=1$ (כאשר $k\neq\pm1$)`,
            steps: [
              {
                t: r`תחום הגדרה: $x\neq\pm k$. כופלים ב־$(x+k)(x-k)$: $x(x-k)+(x+k)=2x$.`,
                refs: ['H.diffsq'],
              },
              {
                t: r`$x^2-(k+1)x+k=(x-1)(x-k)=0$. $x=k$ נפסל; $x=1$ נפסל כש־$k=\pm1$.`,
                refs: ['L1.sumprod'],
              },
            ],
            math: [r`$$x\neq\pm k$$`, r`$$x^2-(k+1)x+k=0$$`, r`$$(x-1)(x-k)=0$$`, r`$$x=1$$`],
          },
        ],
      },
    ],
  },
  {
    id: 'G109',
    lesson: 'L1',
    homework: 'L1',
    title: r`משוואות דו־ריבועיות`,
    pdf: GENERAL_PDF,
    page: 50,
    ex: [
      {
        id: 'E1166',
        num: r`1`,
        prob: r`$x^4-13x^2+36=0$`,
        sols: [
          {
            id: 'E1166.a',
            kind: 'L1',
            label: r`הצבה $t=x^2$`,
            answer: r`$x=\pm2,\ x=\pm3$`,
            steps: [
              {
                t: r`מציבים $t=x^2\ge0$ ומקבלים משוואה ריבועית ב־$t$. $t^2-13t+36=0$: $4$ ו־$9$.`,
                refs: ['L1.sumprod'],
                why: r`$x^4=(x^2)^2$, ולכן המשוואה ריבועית ב־$x^2$.`,
              },
              {
                t: r`$x^2=4$ או $x^2=9$.`,
                refs: [],
              },
            ],
            math: [r`$$t=x^2$$`, r`$$t^2-13t+36=0$$`, r`$$t=4,\ 9$$`, r`$$x=\pm2,\quad x=\pm3$$`],
          },
        ],
      },
      {
        id: 'E1167',
        num: r`2`,
        prob: r`$x^4-8x^2+16=0$`,
        sols: [
          {
            id: 'E1167.g',
            kind: 'generic',
            label: r`הצבה $t=x^2$`,
            answer: r`$x=\pm2$`,
            steps: [
              {
                t: r`מציבים $t=x^2\ge0$ ומקבלים משוואה ריבועית ב־$t$. $t^2-8t+16=(t-4)^2=0$.`,
                refs: ['H.sq'],
              },
            ],
            math: [r`$$(t-4)^2=0$$`, r`$$x^2=4$$`, r`$$x=\pm2$$`],
          },
        ],
      },
      {
        id: 'E1168',
        num: r`3`,
        prob: r`$x^4-7x^2-18=0$`,
        sols: [
          {
            id: 'E1168.a',
            kind: 'L1',
            label: r`הצבה $t=x^2$`,
            answer: r`$x=\pm3$`,
            steps: [
              {
                t: r`מציבים $t=x^2\ge0$ ומקבלים משוואה ריבועית ב־$t$. $t^2-7t-18=(t-9)(t+2)=0$.`,
                refs: ['L1.sumprod'],
              },
              {
                t: r`$t=-2$ נפסל (ריבוע אינו שלילי); $x^2=9$.`,
                refs: [],
              },
            ],
            math: [r`$$(t-9)(t+2)=0$$`, r`$$x^2=9$$`, r`$$x=\pm3$$`],
          },
        ],
      },
      {
        id: 'E1169',
        num: r`4`,
        prob: r`$3x^4-8x^2+5=0$`,
        sols: [
          {
            id: 'E1169.g',
            kind: 'generic',
            label: r`הצבה $t=x^2$`,
            answer: r`$x=\pm1,\ x=\pm\sqrt{\tfrac53}$`,
            steps: [
              {
                t: r`מציבים $t=x^2\ge0$ ומקבלים משוואה ריבועית ב־$t$. $3t^2-8t+5=(3t-5)(t-1)=0$.`,
                refs: [],
              },
              {
                t: r`$x^2=1$ או $x^2=\frac53$.`,
                refs: [],
              },
            ],
            math: [r`$$(3t-5)(t-1)=0$$`, r`$$x^2=1,\ \tfrac53$$`, r`$$x=\pm1,\quad x=\pm\sqrt{\tfrac53}$$`],
          },
        ],
      },
      {
        id: 'E1170',
        num: r`5`,
        prob: r`$2x^4-5x^2=28-x^4$`,
        sols: [
          {
            id: 'E1170.g',
            kind: 'generic',
            label: r`הצבה $t=x^2$`,
            answer: r`$x=\pm2$`,
            steps: [
              {
                t: r`מסדרים: $3x^4-5x^2-28=0$. מציבים $t=x^2\ge0$ ומקבלים משוואה ריבועית ב־$t$. $\Delta=25+336=19^2$, $t=\dfrac{5\pm19}{6}$: $4$ או $-\frac73$ (נפסל).`,
                refs: ['H.quad'],
              },
            ],
            math: [r`$$3t^2-5t-28=0$$`, r`$$t=4$$`, r`$$x=\pm2$$`],
          },
        ],
      },
      {
        id: 'E1171',
        num: r`6`,
        prob: r`$x^4+9x^2+8=0$`,
        sols: [
          {
            id: 'E1171.a',
            kind: 'L1',
            label: r`הצבה $t=x^2$`,
            answer: r`אין פתרון`,
            steps: [
              {
                t: r`מציבים $t=x^2\ge0$ ומקבלים משוואה ריבועית ב־$t$. $t^2+9t+8=(t+1)(t+8)=0$ — שני הערכים שליליים. <b>אין פתרון.</b>`,
                refs: ['L1.sumprod'],
                why: r`כל איבר באגף שמאל חיובי או אפס, ולכן הסכום לעולם לא $0$.`,
              },
            ],
            math: [r`$$(t+1)(t+8)=0$$`, r`$$t<0$$`, r`$$\text{אין פתרון}$$`],
          },
        ],
      },
      {
        id: 'E1172',
        num: r`7`,
        prob: r`$3x^4+8x^2-315=0$`,
        sols: [
          {
            id: 'E1172.g',
            kind: 'generic',
            label: r`הצבה $t=x^2$`,
            answer: r`$x=\pm3$`,
            steps: [
              {
                t: r`מציבים $t=x^2\ge0$ ומקבלים משוואה ריבועית ב־$t$. $3t^2+8t-315=0$: $\Delta=64+3780=62^2$, $t=\dfrac{-8\pm62}{6}$: $9$ או $-\frac{35}{3}$ (נפסל).`,
                refs: ['H.quad'],
              },
            ],
            math: [r`$$3t^2+8t-315=0$$`, r`$$t=9$$`, r`$$x=\pm3$$`],
          },
        ],
      },
      {
        id: 'E1173',
        num: r`8`,
        prob: r`$x^2(x^2-9)+5=x^2-4$`,
        sols: [
          {
            id: 'E1173.a',
            kind: 'L1',
            label: r`הצבה $t=x^2$`,
            answer: r`$x=\pm1,\ x=\pm3$`,
            steps: [
              {
                t: r`$t(t-9)+5=t-4$, כלומר $t^2-10t+9=(t-1)(t-9)=0$.`,
                refs: ['L1.sumprod'],
              },
            ],
            math: [r`$$t^2-10t+9=0$$`, r`$$t=1,\ 9$$`, r`$$x=\pm1,\quad x=\pm3$$`],
          },
        ],
      },
      {
        id: 'E1174',
        num: r`9`,
        prob: r`$\dfrac{x^2+2}{x^2-2}=2x^2-5$`,
        sols: [
          {
            id: 'E1174.a',
            kind: 'L1',
            label: r`הצבה $t=x^2$`,
            answer: r`$x=\pm1,\ x=\pm2$`,
            steps: [
              {
                t: r`תחום הגדרה: $x^2\neq2$. עם $t=x^2$: $t+2=(2t-5)(t-2)$, כלומר $2t^2-10t+8=0$, $t^2-5t+4=(t-1)(t-4)=0$.`,
                refs: ['L1.sumprod'],
              },
            ],
            math: [r`$$t+2=2t^2-9t+10$$`, r`$$t^2-5t+4=0$$`, r`$$t=1,\ 4$$`, r`$$x=\pm1,\quad x=\pm2$$`],
          },
        ],
      },
      {
        id: 'E1175',
        num: r`10`,
        prob: r`$x^6-9x^3+8=0$`,
        sols: [
          {
            id: 'E1175.a',
            kind: 'L1',
            label: r`הצבה $u=x^3$`,
            answer: r`$x=1,\ x=2$`,
            steps: [
              {
                t: r`מציבים $u=x^3$: $u^2-9u+8=(u-1)(u-8)=0$.`,
                refs: ['L1.sumprod'],
                why: r`$x^6=(x^3)^2$. לחזקה שלישית מותר כל סימן, ולכל $u$ יש $x$ אחד.`,
              },
              {
                t: r`$x^3=1$ או $x^3=8$.`,
                refs: [],
              },
            ],
            math: [r`$$u=x^3$$`, r`$$u^2-9u+8=0$$`, r`$$x^3=1,\ 8$$`, r`$$x=1,\quad x=2$$`],
          },
        ],
      },
      {
        id: 'E1176',
        num: r`11`,
        prob: r`$x^6-19x^3-216=0$`,
        sols: [
          {
            id: 'E1176.g',
            kind: 'generic',
            label: r`הצבה $u=x^3$`,
            answer: r`$x=3,\ x=-2$`,
            steps: [
              {
                t: r`$u^2-19u-216=0$: $\Delta=361+864=35^2$, $u=\dfrac{19\pm35}{2}$: $27$ או $-8$.`,
                refs: ['H.quad'],
              },
              {
                t: r`$x^3=27$ או $x^3=-8$.`,
                refs: [],
              },
            ],
            math: [r`$$u^2-19u-216=0$$`, r`$$u=27,\ -8$$`, r`$$x=3,\quad x=-2$$`],
          },
        ],
      },
      {
        id: 'E1177',
        num: r`12`,
        prob: r`$\dfrac{4}{x^2-1}-\dfrac{2x^2-3}{x^4-1}=1$`,
        sols: [
          {
            id: 'E1177.a',
            kind: 'L1',
            label: r`הצבה $t=x^2$`,
            answer: r`$x=\pm2$`,
            steps: [
              {
                t: r`תחום הגדרה: $x\neq\pm1$. $x^4-1=(x^2-1)(x^2+1)$; עם $t=x^2$ כופלים ב־$(t-1)(t+1)$: $4(t+1)-(2t-3)=t^2-1$.`,
                refs: ['H.diffsq'],
              },
              {
                t: r`$t^2-2t-8=(t-4)(t+2)=0$; $t=-2$ נפסל, $x^2=4$.`,
                refs: ['L1.sumprod'],
              },
            ],
            math: [r`$$4t+4-2t+3=t^2-1$$`, r`$$t^2-2t-8=0$$`, r`$$t=4$$`, r`$$x=\pm2$$`],
          },
        ],
      },
      {
        id: 'E1178',
        num: r`13`,
        prob: r`$(x^2-5x)^2-2(x^2-5x)-24=0$`,
        sols: [
          {
            id: 'E1178.a',
            kind: 'L1',
            label: r`הצבה $u=x^2-5x$`,
            answer: r`$x=6,\ x=-1,\ x=1,\ x=4$`,
            steps: [
              {
                t: r`מציבים $u=x^2-5x$: $u^2-2u-24=(u-6)(u+4)=0$.`,
                refs: ['L1.sumprod'],
              },
              {
                t: r`$u=6$: $x^2-5x-6=(x-6)(x+1)$. $u=-4$: $x^2-5x+4=(x-1)(x-4)$.`,
                refs: ['L1.sumprod'],
              },
            ],
            math: [r`$$u=x^2-5x$$`, r`$$(u-6)(u+4)=0$$`, r`$$x^2-5x-6=0\ \text{או}\ x^2-5x+4=0$$`, r`$$x=6,\ -1,\ 1,\ 4$$`],
          },
        ],
      },
      {
        id: 'E1179',
        num: r`14`,
        prob: r`$(2x^2-7x)^2+2x^2-7x=20$`,
        sols: [
          {
            id: 'E1179.a',
            kind: 'L1',
            label: r`הצבה $u=2x^2-7x$`,
            answer: r`$x=4,\ x=-\dfrac12,\ x=2.5,\ x=1$`,
            steps: [
              {
                t: r`מציבים $u=2x^2-7x$: $u^2+u-20=(u+5)(u-4)=0$.`,
                refs: ['L1.sumprod'],
              },
              {
                t: r`$u=4$: $2x^2-7x-4=0$, $\Delta=81$, $x=\dfrac{7\pm9}{4}$: $4,-\frac12$. $u=-5$: $2x^2-7x+5=0$, $\Delta=9$, $x=\dfrac{7\pm3}{4}$: $\frac52,1$.`,
                refs: ['H.quad'],
              },
            ],
            math: [r`$$u=2x^2-7x$$`, r`$$(u+5)(u-4)=0$$`, r`$$2x^2-7x-4=0\ \text{או}\ 2x^2-7x+5=0$$`, r`$$x=4,\ -\tfrac12,\ \tfrac52,\ 1$$`],
          },
        ],
      },
    ],
  },
];

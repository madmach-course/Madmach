import type { ExerciseGroup } from '../../../types';
import { GENERAL_PDF } from './_shared';

const r = String.raw;

/**
 * General booklet, chapter 8: inequalities (PDF pages 57–61, assigned at lesson 1) and inequalities with absolute value
 * and roots (PDF pages 62–63, assigned at lesson 2). Ids: E3000–E3999, G300–G399.
 */
export const inequalities: ExerciseGroup[] = [
  {
    id: 'G300',
    lesson: 'L1',
    homework: 'L1',
    title: r`איחוד וחיתוך של תחומים`,
    pdf: GENERAL_PDF,
    page: 57,
    ex: [
      {
        id: 'E3000',
        num: r`1`,
        prob: r`<p>נתונים התחומים $A=\{x\in\mathbb R\mid -5\le x\le 5\}$, $B=\{x\in\mathbb R\mid 3<x<20\}$, $C=\{x\in\mathbb R\mid 10\le x\le 25\}$.</p><p>מצאו ורשמו: $A\cap B$</p>`,
        sols: [
          {
            id: 'E3000.a',
            kind: 'L1',
            label: r`חיתוך תחומים`,
            graph: { x: [-7, 27], marks: [{ from: -5, to: 5, closed: true, label: r`A`, tone: 'a' }, { from: 3, to: 20, label: r`B`, tone: 'b' }, { from: 3, to: 5, label: r`3<x\le 5` }] },
            answer: r`$\{x\in\mathbb R\mid 3<x\le 5\}$`,
            steps: [
              { t: r`חיתוך ($\cap$) הוא "וגם": המספרים שנמצאים גם ב־$A$ וגם ב־$B$.`, refs: ['L1.andor'] },
              { t: r`על הציר: $A$ הוא הקטע $[-5,5]$ ו־$B$ הוא $(3,20)$. החלק המשותף מתחיל ב־3 (לא כולל, כי $B$ פתוח שם) ונגמר ב־5 (כולל, כי $A$ סגור שם).`, refs: [], why: r`קצה נכלל בחיתוך רק אם הוא נכלל בשני התחומים.` },
            ],
            math: [r`$$A=[-5,5],\quad B=(3,20)$$`, r`$$A\cap B=(3,5]$$`, r`$$3<x\le 5$$`],
          },
        ],
      },
      {
        id: 'E3001',
        num: r`2`,
        prob: r`<p>אותם תחומים $A,B,C$. מצאו ורשמו: $C\cap B$</p>`,
        sols: [
          {
            id: 'E3001.a',
            kind: 'L1',
            label: r`חיתוך תחומים`,
            graph: { x: [-7, 27], marks: [{ from: 10, to: 25, closed: true, label: r`C`, tone: 'a' }, { from: 3, to: 20, label: r`B`, tone: 'b' }, { from: 10, to: 20, label: r`10\le x<20` }] },
            answer: r`$\{x\in\mathbb R\mid 10\le x<20\}$`,
            steps: [
              { t: r`חיתוך: המשותף ל־$C=[10,25]$ ול־$B=(3,20)$.`, refs: ['L1.andor'] },
              { t: r`המשותף מתחיל ב־10 (כולל, $C$ סגור שם) ונגמר ב־20 (לא כולל, $B$ פתוח שם).`, refs: [] },
            ],
            math: [r`$$C=[10,25],\quad B=(3,20)$$`, r`$$C\cap B=[10,20)$$`, r`$$10\le x<20$$`],
          },
        ],
      },
      {
        id: 'E3002',
        num: r`3`,
        prob: r`<p>אותם תחומים $A,B,C$. מצאו ורשמו: $A\cup C$</p>`,
        sols: [
          {
            id: 'E3002.a',
            kind: 'L1',
            label: r`איחוד תחומים`,
            graph: { x: [-7, 27], marks: [{ from: -5, to: 5, closed: true, label: r`A`, tone: 'a' }, { from: 10, to: 25, closed: true, label: r`C`, tone: 'b' }, { from: -5, to: 5, closed: true, label: r`-5\le x\le 5` }, { from: 10, to: 25, closed: true, label: r`10\le x\le 25` }] },
            answer: r`$\{x\in\mathbb R\mid -5\le x\le 5 \text{ או } 10\le x\le 25\}$`,
            steps: [
              { t: r`איחוד ($\cup$) הוא "או": כל מספר שנמצא ב־$A$ או ב־$C$.`, refs: ['L1.andor'] },
              { t: r`$A=[-5,5]$ ו־$C=[10,25]$ לא נוגעים זה בזה (בין 5 ל־10 יש רווח), ולכן האיחוד נשאר שני קטעים נפרדים.`, refs: [], why: r`איחוד של שני קטעים מתמזג לקטע אחד רק כשהם חופפים או נוגעים.` },
            ],
            math: [r`$$A=[-5,5],\quad C=[10,25]$$`, r`$$A\cup C=[-5,5]\cup[10,25]$$`],
          },
        ],
      },
      {
        id: 'E3003',
        num: r`4`,
        prob: r`<p>אותם תחומים $A,B,C$. מצאו ורשמו: $A\cup B\cup C$</p>`,
        sols: [
          {
            id: 'E3003.a',
            kind: 'L1',
            label: r`איחוד תחומים`,
            graph: { x: [-7, 27], marks: [{ from: -5, to: 5, closed: true, label: r`A`, tone: 'a' }, { from: 3, to: 20, label: r`B`, tone: 'b' }, { from: 10, to: 25, closed: true, label: r`C`, tone: 'a' }, { from: -5, to: 25, closed: true, label: r`-5\le x\le 25` }] },
            answer: r`$\{x\in\mathbb R\mid -5\le x\le 25\}$`,
            steps: [
              { t: r`איחוד של שלושה תחומים: כל מספר שנמצא לפחות באחד מהם.`, refs: ['L1.andor'] },
              { t: r`$A=[-5,5]$ ו־$B=(3,20)$ חופפים (בין 3 ל־5), ולכן $A\cup B=[-5,20)$. $C=[10,25]$ חופף לזה (בין 10 ל־20), ולכן הכול מתמזג לקטע אחד $[-5,25]$.`, refs: [], why: r`$B$ מכסה את הרווח שבין $A$ ל־$C$ (למשל $x=7$ נמצא ב־$B$), ולכן אין "חור" באמצע.` },
              { t: r`הקצה $-5$ נכלל (מ־$A$) והקצה $25$ נכלל (מ־$C$).`, refs: [] },
            ],
            math: [r`$$A\cup B=[-5,5]\cup(3,20)=[-5,20)$$`, r`$$[-5,20)\cup[10,25]=[-5,25]$$`, r`$$-5\le x\le 25$$`],
          },
        ],
      },
      {
        id: 'E3004',
        num: r`5`,
        prob: r`<p>אותם תחומים $A,B,C$. מצאו ורשמו: $C\cap A$</p>`,
        sols: [
          {
            id: 'E3004.a',
            kind: 'L1',
            label: r`חיתוך תחומים`,
            graph: { x: [-7, 27], marks: [{ from: -5, to: 5, label: r`A`, tone: 'a', closed: true }, { from: 10, to: 25, label: r`C`, tone: 'b', closed: true }] },
            answer: r`$\varnothing$ (אין מספרים כאלה)`,
            steps: [
              { t: r`חיתוך: המשותף ל־$C=[10,25]$ ול־$A=[-5,5]$.`, refs: ['L1.andor'] },
              { t: r`$A$ נגמר ב־5 ו־$C$ מתחיל ב־10, ולכן אין להם אף מספר משותף: החיתוך ריק.`, refs: [] },
            ],
            math: [r`$$A=[-5,5],\quad C=[10,25]$$`, r`$$C\cap A=\varnothing$$`],
          },
        ],
      },
      {
        id: 'E3005',
        num: r`6`,
        prob: r`<p>אותם תחומים $A,B,C$. מצאו ורשמו: $A\cap B\cap C$</p>`,
        sols: [
          {
            id: 'E3005.a',
            kind: 'L1',
            label: r`חיתוך תחומים`,
            graph: { x: [-7, 27], marks: [{ from: -5, to: 5, label: r`A`, tone: 'a', closed: true }, { from: 3, to: 20, label: r`B`, tone: 'b' }, { from: 10, to: 25, label: r`C`, tone: 'a', closed: true }] },
            answer: r`$\varnothing$`,
            steps: [
              { t: r`חיתוך של שלושה: מספר שנמצא בשלושתם יחד.`, refs: ['L1.andor'] },
              { t: r`כבר $A\cap C=\varnothing$ (תרגיל 5), ולכן בוודאי אין מספר שנמצא גם ב־$B$.`, refs: [] },
            ],
            math: [r`$$A\cap C=\varnothing \;\Rightarrow\; A\cap B\cap C=\varnothing$$`],
          },
        ],
      },
      {
        id: 'E3006',
        num: r`7`,
        prob: r`<p>אותם תחומים $A,B,C$. מצאו ורשמו: $C\cap(B\cup A)$</p>`,
        sols: [
          {
            id: 'E3006.a',
            kind: 'L1',
            label: r`קודם הסוגריים`,
            graph: { x: [-7, 27], marks: [{ from: -5, to: 20, label: r`B\cup A`, tone: 'a' }, { from: 10, to: 25, label: r`C`, tone: 'b', closed: true }, { from: 10, to: 20, label: r`10\le x<20` }] },
            answer: r`$\{x\in\mathbb R\mid 10\le x<20\}$`,
            steps: [
              { t: r`קודם מה שבסוגריים: $B\cup A=(3,20)\cup[-5,5]=[-5,20)$.`, refs: ['L1.andor'] },
              { t: r`עכשיו חיתוך עם $C=[10,25]$: המשותף הוא מ־10 (כולל) עד 20 (לא כולל).`, refs: ['L1.andor'] },
            ],
            math: [r`$$B\cup A=[-5,20)$$`, r`$$C\cap[-5,20)=[10,20)$$`, r`$$10\le x<20$$`],
          },
        ],
      },
      {
        id: 'E3007',
        num: r`8`,
        prob: r`<p>אותם תחומים $A,B,C$. מצאו ורשמו: $(A\cup B\cup C)\cap(B\cap A)$</p>`,
        sols: [
          {
            id: 'E3007.a',
            kind: 'L1',
            label: r`קודם הסוגריים`,
            graph: { x: [-7, 27], marks: [{ from: -5, to: 25, label: r`A\cup B\cup C`, tone: 'a', closed: true }, { from: 3, to: 5, label: r`B\cap A`, tone: 'b' }, { from: 3, to: 5, label: r`3<x\le 5` }] },
            answer: r`$\{x\in\mathbb R\mid 3<x\le 5\}$`,
            steps: [
              { t: r`הסוגריים: $A\cup B\cup C=[-5,25]$ (תרגיל 4) ו־$B\cap A=(3,5]$ (תרגיל 1).`, refs: ['L1.andor'] },
              { t: r`$(3,5]$ כולו נמצא בתוך $[-5,25]$, ולכן החיתוך הוא פשוט $(3,5]$.`, refs: [], why: r`חיתוך של תחום עם תחום שמכיל אותו הוא התחום הקטן.` },
            ],
            math: [r`$$A\cup B\cup C=[-5,25],\quad B\cap A=(3,5]$$`, r`$$[-5,25]\cap(3,5]=(3,5]$$`, r`$$3<x\le 5$$`],
          },
        ],
      },
      {
        id: 'E3008',
        num: r`9`,
        prob: r`<p>אותם תחומים $A,B,C$. מצאו ורשמו: $(A\cap B)\cup(B\cap C)$</p>`,
        sols: [
          {
            id: 'E3008.a',
            kind: 'L1',
            label: r`קודם הסוגריים`,
            graph: { x: [-7, 27], marks: [{ from: 3, to: 5, label: r`A\cap B`, tone: 'a' }, { from: 10, to: 20, label: r`B\cap C`, tone: 'b' }, { from: 3, to: 5, label: r`3<x\le 5` }, { from: 10, to: 20, label: r`10\le x<20` }] },
            answer: r`$\{x\in\mathbb R\mid 3<x\le 5 \text{ או } 10\le x<20\}$`,
            steps: [
              { t: r`הסוגריים: $A\cap B=(3,5]$ (תרגיל 1) ו־$B\cap C=[10,20)$ (תרגיל 2).`, refs: ['L1.andor'] },
              { t: r`איחוד ("או") של שני קטעים שלא נוגעים: רושמים את שניהם.`, refs: ['L1.andor'] },
            ],
            math: [r`$$A\cap B=(3,5],\quad B\cap C=[10,20)$$`, r`$$(3,5]\cup[10,20)$$`],
          },
        ],
      },
    ],
  },
  {
    id: 'G301',
    lesson: 'L1',
    homework: 'L1',
    title: r`אי־שוויונים ממעלה ראשונה`,
    pdf: GENERAL_PDF,
    page: 57,
    ex: [
      {
        id: 'E3009',
        num: r`1`,
        prob: r`$7x-5<3x+11$`,
        sols: [
          {
            id: 'E3009.a', kind: 'L1', label: r`העברת אגפים`, graph: { x: [-2, 10], marks: [{ from: -Infinity, to: 4, label: r`x<4` }] }, answer: r`$x<4$`,
            steps: [
              { t: r`מעבירים את ה־$x$ לאגף אחד ואת המספרים לשני: $4x<16$.`, refs: [] },
              { t: r`מחלקים ב־4. המחלק חיובי, ולכן הכיוון נשמר: $x<4$.`, refs: ['L1.neg'] },
            ],
            math: [r`$$7x-3x<11+5$$`, r`$$4x<16$$`, r`$$x<4$$`],
          },
        ],
      },
      {
        id: 'E3010',
        num: r`2`,
        prob: r`$16x-26<14-4x$`,
        sols: [
          {
            id: 'E3010.a', kind: 'L1', label: r`העברת אגפים`, graph: { x: [-4, 8], marks: [{ from: -Infinity, to: 2, label: r`x<2` }] }, answer: r`$x<2$`,
            steps: [
              { t: r`$16x+4x<14+26$, כלומר $20x<40$.`, refs: [] },
              { t: r`חילוק ב־20 (חיובי) שומר על הכיוון: $x<2$.`, refs: ['L1.neg'] },
            ],
            math: [r`$$20x<40$$`, r`$$x<2$$`],
          },
        ],
      },
      {
        id: 'E3011',
        num: r`3`,
        prob: r`$-6x<30$`,
        sols: [
          {
            id: 'E3011.a', kind: 'L1', label: r`חילוק בשלילי`, graph: { x: [-11, 1], marks: [{ from: -5, to: Infinity, label: r`x>-5` }] }, answer: r`$x>-5$`,
            steps: [
              { t: r`מחלקים ב־$-6$. המחלק שלילי, ולכן <b>הופכים</b> את כיוון אי־השוויון: $x>-5$.`, refs: ['L1.neg'], why: r`בדיקה: $x=0$ מקיים $0<30$ ✓, ו־$x=-10$ נותן $60<30$ ✗.` },
            ],
            math: [r`$$-6x<30 \;/{:}(-6)$$`, r`$$x>-5$$`],
          },
        ],
      },
      {
        id: 'E3012',
        num: r`4`,
        prob: r`$5x-15-2(x-10)<3x$`,
        sols: [
          {
            id: 'E3012.a', kind: 'L1', label: r`פתיחת סוגריים`, answer: r`אין פתרון`,
            steps: [
              { t: r`פותחים סוגריים: $5x-15-2x+20<3x$, כלומר $3x+5<3x$.`, refs: [] },
              { t: r`ה־$x$ מצטמצם ונשאר $5<0$ — שקר. אף $x$ לא מקיים את אי־השוויון.`, refs: [], why: r`כשהנעלם נעלם ונשאר משפט מספרי שקרי, אין פתרון; אם היה נשאר משפט נכון, כל $x$ היה פתרון.` },
            ],
            math: [r`$$5x-15-2x+20<3x$$`, r`$$3x+5<3x$$`, r`$$5<0 \text{ — שקר}$$`],
          },
        ],
      },
      {
        id: 'E3013',
        num: r`5`,
        prob: r`$4(2x-10)+3(5-x)\ge 0$`,
        sols: [
          {
            id: 'E3013.a', kind: 'L1', label: r`פתיחת סוגריים`, graph: { x: [-1, 11], marks: [{ from: 5, to: Infinity, label: r`x\ge 5`, closed: true }] }, answer: r`$x\ge 5$`,
            steps: [
              { t: r`$8x-40+15-3x\ge 0$, כלומר $5x-25\ge 0$.`, refs: [] },
              { t: r`$5x\ge 25$, חילוק ב־5: $x\ge 5$.`, refs: ['L1.neg'] },
            ],
            math: [r`$$8x-40+15-3x\ge 0$$`, r`$$5x\ge 25$$`, r`$$x\ge 5$$`],
          },
        ],
      },
      {
        id: 'E3014',
        num: r`6`,
        prob: r`$x-5\ge\tfrac14(4x+6)$`,
        sols: [
          {
            id: 'E3014.a', kind: 'L1', label: r`פתיחת סוגריים`, answer: r`אין פתרון`,
            steps: [
              { t: r`$\tfrac14(4x+6)=x+1.5$, ולכן $x-5\ge x+1.5$.`, refs: [] },
              { t: r`ה־$x$ מצטמצם: $-5\ge 1.5$ — שקר. אין פתרון.`, refs: [] },
            ],
            math: [r`$$x-5\ge x+1.5$$`, r`$$-5\ge 1.5 \text{ — שקר}$$`],
          },
        ],
      },
      {
        id: 'E3015',
        num: r`7`,
        prob: r`$\tfrac14(x-8)\le\tfrac12(2x-16)$`,
        sols: [
          {
            id: 'E3015.a', kind: 'L1', label: r`כפל במכנה המשותף`, graph: { x: [2, 14], marks: [{ from: 8, to: Infinity, label: r`x\ge 8`, closed: true }] }, answer: r`$x\ge 8$`,
            steps: [
              { t: r`כופלים ב־4 (חיובי): $x-8\le 2(2x-16)=4x-32$.`, refs: ['L1.neg'] },
              { t: r`$-3x\le -24$. חילוק ב־$-3$ הופך את הכיוון: $x\ge 8$.`, refs: ['L1.neg'] },
            ],
            math: [r`$$x-8\le 4x-32$$`, r`$$-3x\le -24$$`, r`$$x\ge 8$$`],
          },
        ],
      },
      {
        id: 'E3016',
        num: r`8`,
        prob: r`$10\left(\tfrac x2-3\right)<12-2x$`,
        sols: [
          {
            id: 'E3016.a', kind: 'L1', label: r`פתיחת סוגריים`, graph: { x: [0, 12], marks: [{ from: -Infinity, to: 6, label: r`x<6` }] }, answer: r`$x<6$`,
            steps: [
              { t: r`$5x-30<12-2x$, ומכאן $7x<42$.`, refs: [] },
              { t: r`חילוק ב־7: $x<6$.`, refs: ['L1.neg'] },
            ],
            math: [r`$$5x-30<12-2x$$`, r`$$7x<42$$`, r`$$x<6$$`],
          },
        ],
      },
      {
        id: 'E3017',
        num: r`9`,
        prob: r`$6\left(\tfrac x3+1\right)-3\ge 2x$`,
        sols: [
          {
            id: 'E3017.a', kind: 'L1', label: r`פתיחת סוגריים`, graph: { x: [-5, 5], marks: [{ from: -Infinity, to: Infinity, label: r`x\in\mathbb R` }] }, answer: r`כל $x$`,
            steps: [
              { t: r`$2x+6-3\ge 2x$, כלומר $2x+3\ge 2x$.`, refs: [] },
              { t: r`ה־$x$ מצטמצם: $3\ge 0$ — נכון תמיד. כל מספר הוא פתרון.`, refs: [] },
            ],
            math: [r`$$2x+3\ge 2x$$`, r`$$3\ge 0 \text{ — נכון תמיד}$$`, r`$$x\in\mathbb R$$`],
          },
        ],
      },
      {
        id: 'E3018',
        num: r`10`,
        prob: r`$\big[(4x-12):4+7-x\big]>0$`,
        sols: [
          {
            id: 'E3018.a', kind: 'L1', label: r`פישוט`, graph: { x: [-5, 5], marks: [{ from: -Infinity, to: Infinity, label: r`x\in\mathbb R` }] }, answer: r`כל $x$`,
            steps: [
              { t: r`$(4x-12):4=x-3$, ולכן בסוגריים: $x-3+7-x=4$.`, refs: [] },
              { t: r`נשאר $4>0$ — נכון תמיד. כל $x$ הוא פתרון.`, refs: [] },
            ],
            math: [r`$$x-3+7-x>0$$`, r`$$4>0 \text{ — נכון תמיד}$$`, r`$$x\in\mathbb R$$`],
          },
        ],
      },
      {
        id: 'E3019',
        num: r`11`,
        prob: r`$\dfrac{x-5}{3}-2x+10>\dfrac{x-5}{2}$`,
        sols: [
          {
            id: 'E3019.a', kind: 'L1', label: r`כפל במכנה המשותף`, graph: { x: [-1, 11], marks: [{ from: -Infinity, to: 5, label: r`x<5` }] }, answer: r`$x<5$`,
            steps: [
              { t: r`כופלים ב־6 (חיובי, הכיוון נשמר): $2(x-5)-12x+60>3(x-5)$.`, refs: ['L1.neg'] },
              { t: r`$2x-10-12x+60>3x-15$, כלומר $-10x+50>3x-15$, ומכאן $65>13x$.`, refs: [] },
              { t: r`$x<5$.`, refs: [] },
            ],
            math: [r`$$2(x-5)-12x+60>3(x-5)$$`, r`$$-10x+50>3x-15$$`, r`$$13x<65$$`, r`$$x<5$$`],
          },
        ],
      },
      {
        id: 'E3020',
        num: r`12`,
        prob: r`$\dfrac{6-x}{3}+12-x\le\dfrac{4-x}{4}$`,
        sols: [
          {
            id: 'E3020.a', kind: 'L1', label: r`כפל במכנה המשותף`, graph: { x: [6, 18], marks: [{ from: 12, to: Infinity, label: r`x\ge 12`, closed: true }] }, answer: r`$x\ge 12$`,
            steps: [
              { t: r`כופלים ב־12: $4(6-x)+144-12x\le 3(4-x)$.`, refs: ['L1.neg'] },
              { t: r`$24-4x+144-12x\le 12-3x$, כלומר $168-16x\le 12-3x$, ומכאן $156\le 13x$.`, refs: [] },
              { t: r`$x\ge 12$.`, refs: [] },
            ],
            math: [r`$$4(6-x)+144-12x\le 3(4-x)$$`, r`$$168-16x\le 12-3x$$`, r`$$13x\ge 156$$`, r`$$x\ge 12$$`],
          },
        ],
      },
      {
        id: 'E3021',
        num: r`13`,
        prob: r`$\dfrac{3x-8}{5}<11-\dfrac{9-x}{3}$`,
        sols: [
          {
            id: 'E3021.a', kind: 'L1', label: r`כפל במכנה המשותף`, graph: { x: [30, 42], marks: [{ from: -Infinity, to: 36, label: r`x<36` }] }, answer: r`$x<36$`,
            steps: [
              { t: r`כופלים ב־15: $3(3x-8)<165-5(9-x)$.`, refs: ['L1.neg'] },
              { t: r`$9x-24<165-45+5x$, כלומר $9x-24<120+5x$, ומכאן $4x<144$.`, refs: [] },
              { t: r`$x<36$.`, refs: [] },
            ],
            math: [r`$$3(3x-8)<165-5(9-x)$$`, r`$$9x-24<120+5x$$`, r`$$4x<144$$`, r`$$x<36$$`],
          },
        ],
      },
      {
        id: 'E3022',
        num: r`14`,
        prob: r`$\dfrac{x-20}{5}-\dfrac{5-x}{3}>5+\dfrac{40-2x}{4}$`,
        sols: [
          {
            id: 'E3022.a', kind: 'L1', label: r`כפל במכנה המשותף`, graph: { x: [14, 26], marks: [{ from: 20, to: Infinity, label: r`x>20` }] }, answer: r`$x>20$`,
            steps: [
              { t: r`המכנה המשותף של 5, 3, 4 הוא 60. כופלים: $12(x-20)-20(5-x)>300+15(40-2x)$.`, refs: ['L1.neg'] },
              { t: r`$12x-240-100+20x>300+600-30x$, כלומר $32x-340>900-30x$.`, refs: [] },
              { t: r`$62x>1240$, ומכאן $x>20$.`, refs: [] },
            ],
            math: [r`$$12(x-20)-20(5-x)>300+15(40-2x)$$`, r`$$32x-340>900-30x$$`, r`$$62x>1240$$`, r`$$x>20$$`],
          },
        ],
      },
      {
        id: 'E3023',
        num: r`15`,
        prob: r`$\dfrac{7-x}{10}+\dfrac{1-3x}{5}+\dfrac{x+4}{3}<7$`,
        sols: [
          {
            id: 'E3023.a', kind: 'L1', label: r`כפל במכנה המשותף`, graph: { x: [-19, -7], marks: [{ from: -13, to: Infinity, label: r`x>-13` }] }, answer: r`$x>-13$`,
            steps: [
              { t: r`המכנה המשותף הוא 30: $3(7-x)+6(1-3x)+10(x+4)<210$.`, refs: ['L1.neg'] },
              { t: r`$21-3x+6-18x+10x+40<210$, כלומר $67-11x<210$, ומכאן $-11x<143$.`, refs: [] },
              { t: r`חילוק ב־$-11$ הופך את הכיוון: $x>-13$.`, refs: ['L1.neg'] },
            ],
            math: [r`$$3(7-x)+6(1-3x)+10(x+4)<210$$`, r`$$67-11x<210$$`, r`$$-11x<143$$`, r`$$x>-13$$`],
          },
        ],
      },
      {
        id: 'E3024',
        num: r`16`,
        prob: r`$\left(\dfrac{2x-10}{3}-\dfrac{2x+2}{6}\right):2\le 11-x$`,
        sols: [
          {
            id: 'E3024.a', kind: 'L1', label: r`פישוט הסוגריים`, graph: { x: [5, 17], marks: [{ from: -Infinity, to: 11, label: r`x\le 11`, closed: true }] }, answer: r`$x\le 11$`,
            steps: [
              { t: r`בסוגריים, מכנה משותף 6: $\dfrac{4x-20-2x-2}{6}=\dfrac{2x-22}{6}=\dfrac{x-11}{3}$.`, refs: [] },
              { t: r`חילוק ב־2: $\dfrac{x-11}{6}\le 11-x$. כופלים ב־6: $x-11\le 66-6x$.`, refs: ['L1.neg'] },
              { t: r`$7x\le 77$, ומכאן $x\le 11$.`, refs: [] },
            ],
            math: [r`$$\frac{x-11}{3}:2=\frac{x-11}{6}$$`, r`$$x-11\le 66-6x$$`, r`$$7x\le 77$$`, r`$$x\le 11$$`],
          },
        ],
      },
      {
        id: 'E3025',
        num: r`17`,
        prob: r`$(x-2)^2-(x+2)^2-20<-4$`,
        sols: [
          {
            id: 'E3025.a', kind: 'L1', label: r`נוסחאות כפל מקוצר`, graph: { x: [-8, 4], marks: [{ from: -2, to: Infinity, label: r`x>-2` }] }, answer: r`$x>-2$`,
            steps: [
              { t: r`$(x-2)^2-(x+2)^2=(x^2-4x+4)-(x^2+4x+4)=-8x$.`, refs: ['H.sq'], why: r`אפשר גם כהפרש ריבועים: $(x-2-x-2)(x-2+x+2)=(-4)(2x)=-8x$.` },
              { t: r`$-8x-20<-4$, כלומר $-8x<16$. חילוק ב־$-8$ הופך: $x>-2$.`, refs: ['L1.neg'] },
            ],
            math: [r`$$-8x-20<-4$$`, r`$$-8x<16$$`, r`$$x>-2$$`],
          },
        ],
      },
      {
        id: 'E3026',
        num: r`18`,
        prob: r`$x^2+(x-2)^2<2(2-x)^2+4$`,
        sols: [
          {
            id: 'E3026.a', kind: 'L1', label: r`נוסחאות כפל מקוצר`, graph: { x: [-4, 8], marks: [{ from: -Infinity, to: 2, label: r`x<2` }] }, answer: r`$x<2$`,
            steps: [
              { t: r`$(2-x)^2=(x-2)^2$, ולכן אגף ימין הוא $2(x-2)^2+4$. מעבירים: $x^2+(x-2)^2-2(x-2)^2<4$, כלומר $x^2-(x-2)^2<4$.`, refs: ['H.sq'] },
              { t: r`$x^2-(x^2-4x+4)=4x-4$, ולכן $4x-4<4$, כלומר $x<2$.`, refs: [] },
            ],
            math: [r`$$x^2-(x-2)^2<4$$`, r`$$4x-4<4$$`, r`$$x<2$$`],
          },
        ],
      },
    ],
  },
  {
    id: 'G302',
    lesson: 'L1',
    homework: 'L1',
    title: r`אי־שוויונים ממעלה שנייה ויותר`,
    pdf: GENERAL_PDF,
    page: 58,
    ex: [
      {
        id: 'E3027', num: r`1`, prob: r`$x^2>25$`,
        sols: [{
          id: 'E3027.a', kind: 'L1', label: r`שורשים + איבר מוביל`, graph: { x: [-8, 8], y: [-30, 30], curves: [{ f: x => x * x - 25, label: r`y=x^2-25`, at: 7, side: 'above' }], marks: [{ from: -Infinity, to: -5, label: r`x<-5` }, { from: 5, to: Infinity, label: r`x>5` }] }, answer: r`$x<-5$ או $x>5$`,
          steps: [
            { t: r`$x^2-25>0$. נקודות האפס: $x=\pm 5$.`, refs: ['H.diffsq'] },
            { t: r`האיבר המוביל $x^2$ חיובי, הפרבולה פתוחה כלפי מעלה, ולכן היא חיובית <b>מחוץ</b> לשורשים.`, refs: ['L1.quadineq'], why: r`בדיקה: $x=0$ נותן $0>25$ ✗, ו־$x=6$ נותן $36>25$ ✓.` },
          ],
          math: [r`$$x^2-25>0$$`, r`$$(x-5)(x+5)>0$$`, r`$$x<-5\ \text{או}\ x>5$$`],
        }],
      },
      {
        id: 'E3028', num: r`2`, prob: r`$2(2x^2-6)+12>196$`,
        sols: [{
          id: 'E3028.a', kind: 'L1', label: r`שורשים + איבר מוביל`, graph: { x: [-10, 10], y: [-55, 55], curves: [{ f: x => x * x - 49, label: r`y=x^2-49`, at: 9, side: 'above' }], marks: [{ from: -Infinity, to: -7, label: r`x<-7` }, { from: 7, to: Infinity, label: r`x>7` }] }, answer: r`$x<-7$ או $x>7$`,
          steps: [
            { t: r`$4x^2-12+12>196$, כלומר $4x^2>196$, ומכאן $x^2>49$.`, refs: [] },
            { t: r`$x^2-49>0$: שורשים $\pm 7$, איבר מוביל חיובי — חיובי מחוץ לשורשים.`, refs: ['L1.quadineq'] },
          ],
          math: [r`$$4x^2>196$$`, r`$$x^2-49>0$$`, r`$$x<-7\ \text{או}\ x>7$$`],
        }],
      },
      {
        id: 'E3029', num: r`3`, prob: r`$(x-3)^2\ge 13-6x$`,
        sols: [{
          id: 'E3029.a', kind: 'L1', label: r`שורשים + איבר מוביל`, graph: { x: [-4, 4], y: [-5, 8], curves: [{ f: x => x * x - 4, label: r`y=x^2-4`, at: 3, side: 'above' }], marks: [{ from: -Infinity, to: -2, label: r`x\le -2`, closed: true }, { from: 2, to: Infinity, label: r`x\ge 2`, closed: true }] }, answer: r`$x\le -2$ או $x\ge 2$`,
          steps: [
            { t: r`$x^2-6x+9\ge 13-6x$. ה־$-6x$ מצטמצם: $x^2\ge 4$.`, refs: ['H.sq'] },
            { t: r`$x^2-4\ge 0$: שורשים $\pm 2$, פרבולה פתוחה למעלה — אי־שלילית מחוץ לשורשים, כולל הקצוות ($\ge$).`, refs: ['L1.quadineq'] },
          ],
          math: [r`$$x^2-6x+9\ge 13-6x$$`, r`$$x^2-4\ge 0$$`, r`$$x\le -2\ \text{או}\ x\ge 2$$`],
        }],
      },
      {
        id: 'E3030', num: r`4`, prob: r`$(x+1)(x-3)\le 0$`,
        sols: [{
          id: 'E3030.a', kind: 'L1', label: r`שורשים + איבר מוביל`, graph: { x: [-3, 5], y: [-5, 8], curves: [{ f: x => (x + 1) * (x - 3), label: r`y=(x+1)(x-3)`, at: 4, side: 'above' }], marks: [{ from: -1, to: 3, label: r`-1\le x\le 3`, closed: true }] }, answer: r`$-1\le x\le 3$`,
          steps: [
            { t: r`לא פותחים סוגריים: השורשים הם $-1$ ו־$3$, והאיבר המוביל $x\cdot x=x^2$ חיובי.`, refs: ['L1.quadineq'] },
            { t: r`פרבולה פתוחה למעלה שלילית <b>בין</b> השורשים; $\le$ כולל את הקצוות.`, refs: ['L1.quadineq'] },
          ],
          math: [r`$$x_1=-1,\quad x_2=3,\quad a>0$$`, r`$$-1\le x\le 3$$`],
        }],
      },
      {
        id: 'E3031', num: r`5`, prob: r`$x^2-6x-7\ge 0$`,
        sols: [{
          id: 'E3031.a', kind: 'L1', label: r`סכום ומכפלה`, graph: { x: [-3, 9], y: [-18, 12], curves: [{ f: x => x * x - 6 * x - 7, label: r`y=x^2-6x-7`, at: 8, side: 'above' }], marks: [{ from: -Infinity, to: -1, label: r`x\le -1`, closed: true }, { from: 7, to: Infinity, label: r`x\ge 7`, closed: true }] }, answer: r`$x\le -1$ או $x\ge 7$`,
          steps: [
            { t: r`שני מספרים שסכומם 6 ומכפלתם $-7$: $7$ ו־$-1$. לכן $(x-7)(x+1)\ge 0$.`, refs: ['L1.sumprod', 'H.vieta'] },
            { t: r`איבר מוביל חיובי — אי־שלילי מחוץ לשורשים, כולל הקצוות.`, refs: ['L1.quadineq'] },
          ],
          math: [r`$$(x-7)(x+1)\ge 0$$`, r`$$x\le -1\ \text{או}\ x\ge 7$$`],
        }],
      },
      {
        id: 'E3032', num: r`6`, prob: r`$4x^2-14x+12\ge 0$`,
        sols: [{
          id: 'E3032.a', kind: 'L1', label: r`נוסחת השורשים`, graph: { x: [0, 3.5], y: [-1, 3], curves: [{ f: x => 2 * x * x - 7 * x + 6, label: r`y=2x^2-7x+6`, at: 2.8, side: 'above' }], marks: [{ from: -Infinity, to: 1.5, label: r`x\le 1.5`, closed: true }, { from: 2, to: Infinity, label: r`x\ge 2`, closed: true }] }, answer: r`$x\le 1.5$ או $x\ge 2$`,
          steps: [
            { t: r`מחלקים ב־2: $2x^2-7x+6\ge 0$. נוסחת השורשים: $x_{1,2}=\dfrac{7\pm\sqrt{49-48}}{4}=\dfrac{7\pm 1}{4}$, כלומר $2$ ו־$1.5$.`, refs: ['H.quad'] },
            { t: r`איבר מוביל חיובי — אי־שלילי מחוץ לשורשים, כולל הקצוות.`, refs: ['L1.quadineq'] },
          ],
          math: [r`$$2x^2-7x+6\ge 0$$`, r`$$x_{1,2}=\frac{7\pm 1}{4}=2,\ 1.5$$`, r`$$x\le 1.5\ \text{או}\ x\ge 2$$`],
        }],
      },
      {
        id: 'E3033', num: r`7`, prob: r`$x^2+7\le 6x$`,
        sols: [{
          id: 'E3033.a', kind: 'L1', label: r`נוסחת השורשים`, graph: { x: [-1, 7], y: [-3, 9], curves: [{ f: x => x * x - 6 * x + 7, label: r`y=x^2-6x+7`, at: 6, side: 'above' }], marks: [{ from: 1.586, to: 4.414, label: r`3-\sqrt2\le x\le 3+\sqrt2`, closed: true }] }, answer: r`$3-\sqrt2\le x\le 3+\sqrt2$`,
          steps: [
            { t: r`מעבירים: $x^2-6x+7\le 0$. שורשים: $x_{1,2}=\dfrac{6\pm\sqrt{36-28}}{2}=\dfrac{6\pm 2\sqrt2}{2}=3\pm\sqrt2$.`, refs: ['H.quad'] },
            { t: r`איבר מוביל חיובי — אי־חיובי בין השורשים, כולל הקצוות.`, refs: ['L1.quadineq'] },
          ],
          math: [r`$$x^2-6x+7\le 0$$`, r`$$x_{1,2}=\frac{6\pm\sqrt8}{2}=3\pm\sqrt2$$`, r`$$3-\sqrt2\le x\le 3+\sqrt2$$`],
        }],
      },
      {
        id: 'E3034', num: r`8`, prob: r`$4x^2+20x\le 0$`,
        sols: [{
          id: 'E3034.a', kind: 'L1', label: r`הוצאת גורם משותף`, graph: { x: [-7, 2], y: [-28, 40], curves: [{ f: x => 4 * x * x + 20 * x, label: r`y=4x^2+20x`, at: 1.5, side: 'above' }], marks: [{ from: -5, to: 0, label: r`-5\le x\le 0`, closed: true }] }, answer: r`$-5\le x\le 0$`,
          steps: [
            { t: r`$4x(x+5)\le 0$: שורשים $0$ ו־$-5$, איבר מוביל $4x^2$ חיובי.`, refs: ['L1.quadineq'] },
            { t: r`אי־חיובי בין השורשים, כולל הקצוות.`, refs: ['L1.quadineq'] },
          ],
          math: [r`$$4x(x+5)\le 0$$`, r`$$-5\le x\le 0$$`],
        }],
      },
      {
        id: 'E3035', num: r`9`, prob: r`$-x^2+4x>0$`,
        sols: [{
          id: 'E3035.a', kind: 'L1', label: r`הוצאת גורם משותף`, graph: { x: [-2, 6], y: [-8, 6], curves: [{ f: x => -x * x + 4 * x, label: r`y=-x^2+4x`, at: 5, side: 'below' }], marks: [{ from: 0, to: 4, label: r`0<x<4` }] }, answer: r`$0<x<4$`,
          steps: [
            { t: r`$x(4-x)>0$: שורשים $0$ ו־$4$. האיבר המוביל $-x^2$ שלילי, הפרבולה פתוחה למטה, ולכן היא חיובית <b>בין</b> השורשים.`, refs: ['L1.quadineq'], why: r`אפשר גם לכפול ב־$-1$ ולהפוך: $x^2-4x<0$, שלילי בין השורשים — אותה תשובה.` },
          ],
          math: [r`$$x(4-x)>0,\quad a<0$$`, r`$$0<x<4$$`],
        }],
      },
      {
        id: 'E3036', num: r`10`, prob: r`$(3x+5)^2-5(2x+5)>0$`,
        sols: [{
          id: 'E3036.a', kind: 'L1', label: r`פתיחה וגורם משותף`, graph: { x: [-4, 2], y: [-14, 35], curves: [{ f: x => 9 * x * x + 20 * x, label: r`y=9x^2+20x`, at: 1, side: 'above' }], marks: [{ from: -Infinity, to: -2.222, label: r`x<-\tfrac{20}{9}` }, { from: 0, to: Infinity, label: r`x>0` }] }, answer: r`$x<-\tfrac{20}{9}$ או $x>0$`,
          steps: [
            { t: r`$9x^2+30x+25-10x-25>0$, כלומר $9x^2+20x>0$, ומכאן $x(9x+20)>0$.`, refs: ['H.sq'] },
            { t: r`שורשים $0$ ו־$-\tfrac{20}{9}$, איבר מוביל חיובי — חיובי מחוץ לשורשים.`, refs: ['L1.quadineq'] },
          ],
          math: [r`$$9x^2+20x>0$$`, r`$$x(9x+20)>0$$`, r`$$x<-\tfrac{20}{9}\ \text{או}\ x>0$$`],
        }],
      },
      {
        id: 'E3037', num: r`11`, prob: r`$2(5x+6)^2\le 8(x-3)^2$`,
        sols: [{
          id: 'E3037.a', kind: 'L1', label: r`פתיחה וגורם משותף`, graph: { x: [-6, 2], y: [-5, 8], curves: [{ f: x => x * (x + 4), label: r`y=x(x+4)`, at: 1.4, side: 'above' }], marks: [{ from: -4, to: 0, label: r`-4\le x\le 0`, closed: true }] }, answer: r`$-4\le x\le 0$`,
          steps: [
            { t: r`$50x^2+120x+72\le 8x^2-48x+72$. מעבירים: $42x^2+168x\le 0$, כלומר $42x(x+4)\le 0$.`, refs: ['H.sq'] },
            { t: r`שורשים $0$ ו־$-4$, איבר מוביל חיובי — אי־חיובי בין השורשים, כולל הקצוות.`, refs: ['L1.quadineq'] },
          ],
          math: [r`$$50x^2+120x+72\le 8x^2-48x+72$$`, r`$$42x(x+4)\le 0$$`, r`$$-4\le x\le 0$$`],
        }],
      },
      {
        id: 'E3038', num: r`12`, prob: r`$4x^2+4x+48\ge 0$`,
        sols: [{
          id: 'E3038.a', kind: 'L1', label: r`דיסקרימיננטה שלילית`, graph: { x: [-5, 4], y: [-2, 25], curves: [{ f: x => x * x + x + 12, label: r`y=x^2+x+12`, at: 3, side: 'above' }], marks: [{ from: -Infinity, to: Infinity, label: r`x\in\mathbb R` }] }, answer: r`כל $x$`,
          steps: [
            { t: r`מחלקים ב־4: $x^2+x+12\ge 0$. $\Delta=1-48<0$ — אין שורשים.`, refs: ['L1.disc'] },
            { t: r`פרבולה בלי שורשים ועם איבר מוביל חיובי נמצאת כולה מעל הציר, ולכן אי־השוויון מתקיים לכל $x$.`, refs: ['L1.quadineq'] },
          ],
          math: [r`$$x^2+x+12\ge 0$$`, r`$$\Delta=1-48<0,\quad a>0$$`, r`$$x\in\mathbb R$$`],
        }],
      },
      {
        id: 'E3039', num: r`13`, prob: r`$x^2-8x+16\le 0$`,
        sols: [{
          id: 'E3039.a', kind: 'L1', label: r`ריבוע שלם`, graph: { x: [1, 7], y: [-2, 6], curves: [{ f: x => (x - 4) * (x - 4), label: r`y=(x-4)^2`, at: 6, side: 'above' }], points: [{ x: 4, y: 0, label: r`x=4`, side: 'below' }] }, answer: r`$x=4$`,
          steps: [
            { t: r`$x^2-8x+16=(x-4)^2$. ריבוע הוא תמיד $\ge 0$, ולכן $(x-4)^2\le 0$ רק כשהוא שווה אפס.`, refs: ['H.sq'] },
            { t: r`$x-4=0$, כלומר $x=4$.`, refs: [] },
          ],
          math: [r`$$(x-4)^2\le 0$$`, r`$$x=4$$`],
        }],
      },
      {
        id: 'E3040', num: r`14`, prob: r`$x^2-5x+6\ge 0$`,
        sols: [{
          id: 'E3040.a', kind: 'L1', label: r`סכום ומכפלה`, graph: { x: [0, 5], y: [-1, 4], curves: [{ f: x => (x - 2) * (x - 3), label: r`y=(x-2)(x-3)`, at: 4.5, side: 'above' }], marks: [{ from: -Infinity, to: 2, label: r`x\le 2`, closed: true }, { from: 3, to: Infinity, label: r`x\ge 3`, closed: true }] }, answer: r`$x\le 2$ או $x\ge 3$`,
          steps: [
            { t: r`סכום 5 ומכפלה 6: $2$ ו־$3$. לכן $(x-2)(x-3)\ge 0$.`, refs: ['L1.sumprod'] },
            { t: r`איבר מוביל חיובי — אי־שלילי מחוץ לשורשים, כולל הקצוות.`, refs: ['L1.quadineq'] },
          ],
          math: [r`$$(x-2)(x-3)\ge 0$$`, r`$$x\le 2\ \text{או}\ x\ge 3$$`],
        }],
      },
      {
        id: 'E3041', num: r`15`, prob: r`$-x^2+5x>9$`,
        sols: [{
          id: 'E3041.a', kind: 'L1', label: r`דיסקרימיננטה שלילית`, graph: { x: [-2, 7], y: [-2, 12], curves: [{ f: x => x * x - 5 * x + 9, label: r`y=x^2-5x+9`, at: 5.5, side: 'above' }] }, answer: r`אין פתרון`,
          steps: [
            { t: r`מעבירים וכופלים ב־$-1$ (הכיוון מתהפך): $x^2-5x+9<0$.`, refs: ['L1.neg'] },
            { t: r`$\Delta=25-36<0$ ואיבר מוביל חיובי: הפרבולה כולה מעל הציר, אף פעם לא שלילית. אין פתרון.`, refs: ['L1.disc', 'L1.quadineq'] },
          ],
          math: [r`$$x^2-5x+9<0$$`, r`$$\Delta=25-36<0,\quad a>0$$`, r`$$\text{אין פתרון}$$`],
        }],
      },
      {
        id: 'E3042', num: r`16`, prob: r`$x^2-3x+10<0$`,
        sols: [{
          id: 'E3042.a', kind: 'L1', label: r`דיסקרימיננטה שלילית`, graph: { x: [-3, 6], y: [-2, 20], curves: [{ f: x => x * x - 3 * x + 10, label: r`y=x^2-3x+10`, at: 4.8, side: 'above' }] }, answer: r`אין פתרון`,
          steps: [
            { t: r`$\Delta=9-40<0$ ואיבר מוביל חיובי: הביטוי חיובי לכל $x$, ולכן אף פעם לא קטן מאפס.`, refs: ['L1.disc', 'L1.quadineq'] },
          ],
          math: [r`$$\Delta=9-40<0,\quad a>0$$`, r`$$\text{אין פתרון}$$`],
        }],
      },
      {
        id: 'E3043', num: r`17`, prob: r`$x^2-12x+36\ge 0$`,
        sols: [{
          id: 'E3043.a', kind: 'L1', label: r`ריבוע שלם`, graph: { x: [2, 10], y: [-2, 10], curves: [{ f: x => (x - 6) * (x - 6), label: r`y=(x-6)^2`, at: 9, side: 'above' }], marks: [{ from: -Infinity, to: Infinity, label: r`x\in\mathbb R` }] }, answer: r`כל $x$`,
          steps: [
            { t: r`$x^2-12x+36=(x-6)^2\ge 0$ תמיד, כי ריבוע אינו שלילי. כל $x$ הוא פתרון.`, refs: ['H.sq'] },
          ],
          math: [r`$$(x-6)^2\ge 0$$`, r`$$x\in\mathbb R$$`],
        }],
      },
      {
        id: 'E3044', num: r`18`, prob: r`$-x^2+13x+30<0$`,
        sols: [{
          id: 'E3044.a', kind: 'L1', label: r`סכום ומכפלה`, graph: { x: [-5, 18], y: [-40, 80], curves: [{ f: x => -x * x + 13 * x + 30, label: r`y=-x^2+13x+30`, at: 17, side: 'below' }], marks: [{ from: -Infinity, to: -2, label: r`x<-2` }, { from: 15, to: Infinity, label: r`x>15` }] }, answer: r`$x<-2$ או $x>15$`,
          steps: [
            { t: r`כופלים ב־$-1$ והופכים: $x^2-13x-30>0$. סכום 13 ומכפלה $-30$: $15$ ו־$-2$, כלומר $(x-15)(x+2)>0$.`, refs: ['L1.neg', 'L1.sumprod'] },
            { t: r`איבר מוביל חיובי — חיובי מחוץ לשורשים.`, refs: ['L1.quadineq'] },
          ],
          math: [r`$$x^2-13x-30>0$$`, r`$$(x-15)(x+2)>0$$`, r`$$x<-2\ \text{או}\ x>15$$`],
        }],
      },
      {
        id: 'E3045', num: r`19`, prob: r`$x^2-6x+10>0$`,
        sols: [{
          id: 'E3045.a', kind: 'L1', label: r`דיסקרימיננטה שלילית`, graph: { x: [-1, 7], y: [-2, 12], curves: [{ f: x => x * x - 6 * x + 10, label: r`y=x^2-6x+10`, at: 6, side: 'above' }], marks: [{ from: -Infinity, to: Infinity, label: r`x\in\mathbb R` }] }, answer: r`כל $x$`,
          steps: [
            { t: r`$\Delta=36-40<0$ ואיבר מוביל חיובי: הפרבולה כולה מעל הציר. מתקיים לכל $x$.`, refs: ['L1.disc', 'L1.quadineq'] },
          ],
          math: [r`$$\Delta=36-40<0,\quad a>0$$`, r`$$x\in\mathbb R$$`],
        }],
      },
      {
        id: 'E3046', num: r`20`, prob: r`$x^3>x$`,
        sols: [{
          id: 'E3046.a', kind: 'L1', label: r`שיטת הסימנים`, graph: { x: [-2, 2], y: [-3, 3], curves: [{ f: x => x * x * x - x, label: r`y=x^3-x`, at: 1.5, side: 'above' }], marks: [{ from: -1, to: 0, label: r`-1<x<0` }, { from: 1, to: Infinity, label: r`x>1` }] }, answer: r`$-1<x<0$ או $x>1$`,
          steps: [
            { t: r`לא מחלקים ב־$x$ (לא יודעים את סימנו). מעבירים ומפרקים: $x^3-x=x(x^2-1)=x(x-1)(x+1)>0$.`, refs: ['H.diffsq'], why: r`חילוק ב־$x$ היה מאבד את הפתרונות השליליים: עבור $x<0$ החילוק הופך את הכיוון.` },
            { t: r`שורשים $-1,0,1$. מימין ל־1 הסימן הוא סימן האיבר המוביל (חיובי), ובכל שורש הוא מתחלף: $+$ ב־$(1,\infty)$, $-$ ב־$(0,1)$, $+$ ב־$(-1,0)$, $-$ ב־$(-\infty,-1)$.`, refs: ['L1.signs'] },
            { t: r`רוצים חיובי: $-1<x<0$ או $x>1$.`, refs: [] },
          ],
          math: [r`$$x(x-1)(x+1)>0$$`, r`$$x_{1,2,3}=-1,0,1$$`, r`$$-1<x<0\ \text{או}\ x>1$$`],
        }],
      },
      {
        id: 'E3047', num: r`21`, prob: r`$x^3-9x\le 0$`,
        sols: [{
          id: 'E3047.a', kind: 'L1', label: r`שיטת הסימנים`, graph: { x: [-4.5, 4.5], y: [-15, 15], curves: [{ f: x => x * x * x - 9 * x, label: r`y=x^3-9x`, at: 3.5, side: 'above' }], marks: [{ from: -Infinity, to: -3, label: r`x\le -3`, closed: true }, { from: 0, to: 3, label: r`0\le x\le 3`, closed: true }] }, answer: r`$x\le -3$ או $0\le x\le 3$`,
          steps: [
            { t: r`$x(x^2-9)=x(x-3)(x+3)\le 0$. שורשים $-3,0,3$.`, refs: ['H.diffsq'] },
            { t: r`מימין ל־3 חיובי, ומתחלף בכל שורש: $-$ ב־$(0,3)$, $+$ ב־$(-3,0)$, $-$ ב־$(-\infty,-3)$.`, refs: ['L1.signs'] },
            { t: r`רוצים $\le 0$: התחומים השליליים עם השורשים.`, refs: [] },
          ],
          math: [r`$$x(x-3)(x+3)\le 0$$`, r`$$x\le -3\ \text{או}\ 0\le x\le 3$$`],
        }],
      },
      {
        id: 'E3048', num: r`22`, prob: r`$x^3-5x^2\ge 0$`,
        sols: [{
          id: 'E3048.a', kind: 'L1', label: r`ריבוי זוגי`, graph: { x: [-2, 6], y: [-25, 30], curves: [{ f: x => x * x * (x - 5), label: r`y=x^2(x-5)`, at: 5.6, side: 'above' }], points: [{ x: 0, y: 0, label: r`x=0`, side: 'above' }], marks: [{ from: 5, to: Infinity, label: r`x\ge 5`, closed: true }] }, answer: r`$x=0$ או $x\ge 5$`,
          steps: [
            { t: r`$x^2(x-5)\ge 0$. השורש $0$ הוא מריבוי 2 (זוגי), ולכן הסימן לא מתחלף בו; השורש $5$ פשוט.`, refs: ['L1.mult'] },
            { t: r`מימין ל־5 חיובי, שלילי ב־$(0,5)$, ונשאר שלילי גם ב־$(-\infty,0)$. רוצים $\ge 0$: $x\ge 5$, ובנוסף $x=0$ שבו הביטוי מתאפס.`, refs: ['L1.signs'], why: r`בדיקה: $x=-1$ נותן $-1-5<0$ ✗, ו־$x=0$ נותן $0\ge 0$ ✓.` },
          ],
          math: [r`$$x^2(x-5)\ge 0$$`, r`$$x=0\ \text{או}\ x\ge 5$$`],
        }],
      },
      {
        id: 'E3049', num: r`23`, prob: r`$x^4-8x<0$`,
        sols: [{
          id: 'E3049.a', kind: 'L1', label: r`שיטת הסימנים`, graph: { x: [-1.5, 2.5], y: [-10, 15], curves: [{ f: x => x * x * x * x - 8 * x, label: r`y=x^4-8x`, at: 2.3, side: 'above' }], marks: [{ from: 0, to: 2, label: r`0<x<2` }] }, answer: r`$0<x<2$`,
          steps: [
            { t: r`$x(x^3-8)=x(x-2)(x^2+2x+4)<0$.`, refs: ['H.cubes'] },
            { t: r`הגורם $x^2+2x+4$ חיובי תמיד ($\Delta=4-16<0$), ולכן אפשר להתעלם ממנו: $x(x-2)<0$.`, refs: ['L1.disc'], why: r`כפל בגורם חיובי לא משנה את סימן המכפלה.` },
            { t: r`שורשים $0$ ו־$2$, איבר מוביל חיובי — שלילי בין השורשים.`, refs: ['L1.quadineq'] },
          ],
          math: [r`$$x(x-2)(x^2+2x+4)<0$$`, r`$$x^2+2x+4>0 \;\Rightarrow\; x(x-2)<0$$`, r`$$0<x<2$$`],
        }],
      },
      {
        id: 'E3050', num: r`24`, prob: r`$(x+2)(x-1)(x-4)(x-6)(x-10)>0$`,
        sols: [{
          id: 'E3050.a', kind: 'L1', label: r`שיטת הסימנים`, graph: { x: [-4, 12], marks: [{ from: -2, to: 1, label: r`-2<x<1` }, { from: 4, to: 6, label: r`4<x<6` }, { from: 10, to: Infinity, label: r`x>10` }] }, answer: r`$-2<x<1$ או $4<x<6$ או $x>10$`,
          steps: [
            { t: r`שורשים: $-2,1,4,6,10$, כולם פשוטים. האיבר המוביל $x^5$ חיובי.`, refs: ['L1.signs'] },
            { t: r`מימין ל־10: $+$. משם שמאלה הסימן מתחלף בכל שורש: $(6,10)$ $-$, $(4,6)$ $+$, $(1,4)$ $-$, $(-2,1)$ $+$, $(-\infty,-2)$ $-$.`, refs: ['L1.signs'] },
            { t: r`רוצים חיובי: שלושת התחומים עם $+$.`, refs: [] },
          ],
          math: [r`$$x=-2,1,4,6,10$$`, r`$$-2<x<1\ \text{או}\ 4<x<6\ \text{או}\ x>10$$`],
        }],
      },
      {
        id: 'E3051', num: r`25`, prob: r`$(x+1)(x-2)^2(x-3)(x-7)>0$`,
        sols: [{
          id: 'E3051.a', kind: 'L1', label: r`ריבוי זוגי`, graph: { x: [-3, 9], marks: [{ from: -1, to: 2, label: r`-1<x<2` }, { from: 2, to: 3, label: r`2<x<3` }, { from: 7, to: Infinity, label: r`x>7` }] }, answer: r`$-1<x<2$ או $2<x<3$ או $x>7$`,
          steps: [
            { t: r`שורשים: $-1,3,7$ פשוטים, ו־$2$ מריבוי 2 — בו הסימן לא מתחלף.`, refs: ['L1.mult'] },
            { t: r`מימין ל־7: $+$. $(3,7)$ $-$, $(2,3)$ $+$, $(-1,2)$ $+$ (ב־2 אין החלפה), $(-\infty,-1)$ $-$.`, refs: ['L1.signs'] },
            { t: r`רוצים חיובי ממש, ולכן $x=2$ עצמו (שבו הביטוי אפס) לא נכלל.`, refs: [] },
          ],
          math: [r`$$x=-1,\ 2\,(\times 2),\ 3,\ 7$$`, r`$$-1<x<2\ \text{או}\ 2<x<3\ \text{או}\ x>7$$`],
        }],
      },
      {
        id: 'E3052', num: r`26`, prob: r`$-12<x^2-7x<-10$`,
        sols: [{
          id: 'E3052.a', kind: 'L1', label: r`שני אי־שוויונים "וגם"`, graph: { x: [0, 7], marks: [{ from: -Infinity, to: 3, label: r`x<3`, tone: 'a' }, { from: 4, to: Infinity, label: r`x>4`, tone: 'a' }, { from: 2, to: 5, label: r`2<x<5`, tone: 'b' }, { from: 2, to: 3, label: r`2<x<3` }, { from: 4, to: 5, label: r`4<x<5` }] }, answer: r`$2<x<3$ או $4<x<5$`,
          steps: [
            { t: r`אי־שוויון כפול הוא "וגם" של שניים: $x^2-7x>-12$ וגם $x^2-7x<-10$.`, refs: ['L1.andor'] },
            { t: r`הראשון: $x^2-7x+12>0$, $(x-3)(x-4)>0$, כלומר $x<3$ או $x>4$.`, refs: ['L1.sumprod', 'L1.quadineq'] },
            { t: r`השני: $x^2-7x+10<0$, $(x-2)(x-5)<0$, כלומר $2<x<5$.`, refs: ['L1.sumprod', 'L1.quadineq'] },
            { t: r`חיתוך: מתוך $(2,5)$ מורידים את $[3,4]$.`, refs: ['L1.andor'] },
          ],
          math: [r`$$x^2-7x+12>0 \;\Rightarrow\; x<3\ \text{או}\ x>4$$`, r`$$x^2-7x+10<0 \;\Rightarrow\; 2<x<5$$`, r`$$2<x<3\ \text{או}\ 4<x<5$$`],
        }],
      },
      {
        id: 'E3053', num: r`27`, prob: r`$x^2-13x\le 30<x^2-7x$`,
        sols: [{
          id: 'E3053.a', kind: 'L1', label: r`שני אי־שוויונים "וגם"`, graph: { x: [-5, 17], marks: [{ from: -2, to: 15, label: r`-2\le x\le 15`, tone: 'a', closed: true }, { from: -Infinity, to: -3, label: r`x<-3`, tone: 'b' }, { from: 10, to: Infinity, label: r`x>10`, tone: 'b' }, { from: 10, to: 15, label: r`10<x\le 15` }] }, answer: r`$10<x\le 15$`,
          steps: [
            { t: r`"וגם": $x^2-13x-30\le 0$ וגם $x^2-7x-30>0$.`, refs: ['L1.andor'] },
            { t: r`הראשון: $(x-15)(x+2)\le 0$, כלומר $-2\le x\le 15$.`, refs: ['L1.sumprod', 'L1.quadineq'] },
            { t: r`השני: $(x-10)(x+3)>0$, כלומר $x<-3$ או $x>10$.`, refs: ['L1.sumprod', 'L1.quadineq'] },
            { t: r`חיתוך: $10<x\le 15$.`, refs: ['L1.andor'] },
          ],
          math: [r`$$(x-15)(x+2)\le 0 \;\Rightarrow\; -2\le x\le 15$$`, r`$$(x-10)(x+3)>0 \;\Rightarrow\; x<-3\ \text{או}\ x>10$$`, r`$$10<x\le 15$$`],
        }],
      },
      {
        id: 'E3054', num: r`28`, prob: r`$2x^2-5x\le x^2\le 8x-12$`,
        sols: [{
          id: 'E3054.a', kind: 'L1', label: r`שני אי־שוויונים "וגם"`, graph: { x: [-1, 7], marks: [{ from: 0, to: 5, label: r`0\le x\le 5`, tone: 'a', closed: true }, { from: 2, to: 6, label: r`2\le x\le 6`, tone: 'b', closed: true }, { from: 2, to: 5, label: r`2\le x\le 5`, closed: true }] }, answer: r`$2\le x\le 5$`,
          steps: [
            { t: r`"וגם": $x^2-5x\le 0$ וגם $x^2-8x+12\le 0$.`, refs: ['L1.andor'] },
            { t: r`הראשון: $x(x-5)\le 0$, כלומר $0\le x\le 5$. השני: $(x-2)(x-6)\le 0$, כלומר $2\le x\le 6$.`, refs: ['L1.sumprod', 'L1.quadineq'] },
            { t: r`חיתוך: $2\le x\le 5$.`, refs: ['L1.andor'] },
          ],
          math: [r`$$x(x-5)\le 0 \;\Rightarrow\; 0\le x\le 5$$`, r`$$(x-2)(x-6)\le 0 \;\Rightarrow\; 2\le x\le 6$$`, r`$$2\le x\le 5$$`],
        }],
      },
      {
        id: 'E3055', num: r`29`, prob: r`$2x^2-5x+2\le 0$ או $x^2-9x+37>0$`,
        sols: [{
          id: 'E3055.a', kind: 'L1', label: r`איחוד`, graph: { x: [-2, 6], marks: [{ from: 0.5, to: 2, label: r`\tfrac12\le x\le 2`, tone: 'a', closed: true }, { from: -Infinity, to: Infinity, label: r`x\in\mathbb R`, tone: 'b' }, { from: -Infinity, to: Infinity, label: r`x\in\mathbb R` }] }, answer: r`כל $x$`,
          steps: [
            { t: r`השני: $\Delta=81-148<0$ ואיבר מוביל חיובי, ולכן $x^2-9x+37>0$ לכל $x$.`, refs: ['L1.disc', 'L1.quadineq'] },
            { t: r`"או" עם תנאי שמתקיים תמיד — האיחוד הוא כל $x$, בלי קשר לראשון.`, refs: ['L1.andor'], why: r`לשם השלמות, הראשון נותן $\tfrac12\le x\le 2$, אבל זה כבר בתוך "כל $x$".` },
          ],
          math: [r`$$x^2-9x+37>0:\ \Delta<0,\ a>0 \;\Rightarrow\; x\in\mathbb R$$`, r`$$x\in\mathbb R$$`],
        }],
      },
      {
        id: 'E3056', num: r`30`, prob: r`$x^2-8x-20\le 0$ או $x^2-6x<0$`,
        sols: [{
          id: 'E3056.a', kind: 'L1', label: r`איחוד`, graph: { x: [-4, 12], marks: [{ from: -2, to: 10, label: r`-2\le x\le 10`, tone: 'a', closed: true }, { from: 0, to: 6, label: r`0<x<6`, tone: 'b' }, { from: -2, to: 10, label: r`-2\le x\le 10`, closed: true }] }, answer: r`$-2\le x\le 10$`,
          steps: [
            { t: r`הראשון: $(x-10)(x+2)\le 0$, כלומר $-2\le x\le 10$. השני: $x(x-6)<0$, כלומר $0<x<6$.`, refs: ['L1.sumprod', 'L1.quadineq'] },
            { t: r`"או" — איחוד. $(0,6)$ נמצא כולו בתוך $[-2,10]$, ולכן האיחוד הוא $[-2,10]$.`, refs: ['L1.andor'] },
          ],
          math: [r`$$-2\le x\le 10\ \ \cup\ \ 0<x<6$$`, r`$$-2\le x\le 10$$`],
        }],
      },
      {
        id: 'E3057', num: r`31`, prob: r`$3x^2-10x+3>0$ או $x^2+2x+7<0$`,
        sols: [{
          id: 'E3057.a', kind: 'L1', label: r`איחוד`, graph: { x: [-2, 5], marks: [{ from: -Infinity, to: 0.333, label: r`x<\tfrac13` }, { from: 3, to: Infinity, label: r`x>3` }] }, answer: r`$x<\tfrac13$ או $x>3$`,
          steps: [
            { t: r`הראשון: $x_{1,2}=\dfrac{10\pm\sqrt{100-36}}{6}=\dfrac{10\pm 8}{6}$, כלומר $3$ ו־$\tfrac13$. איבר מוביל חיובי: $x<\tfrac13$ או $x>3$.`, refs: ['H.quad', 'L1.quadineq'] },
            { t: r`השני: $\Delta=4-28<0$ ואיבר מוביל חיובי — אף פעם לא שלילי, אין לו פתרון.`, refs: ['L1.disc'] },
            { t: r`האיחוד הוא רק פתרון הראשון.`, refs: ['L1.andor'] },
          ],
          math: [r`$$3x^2-10x+3>0 \;\Rightarrow\; x<\tfrac13\ \text{או}\ x>3$$`, r`$$x^2+2x+7<0:\ \text{אין פתרון}$$`, r`$$x<\tfrac13\ \text{או}\ x>3$$`],
        }],
      },
      {
        id: 'E3058', num: r`32`, prob: r`$3x^2+x+3>0$ או $5x^2+17x+76<0$`,
        sols: [{
          id: 'E3058.a', kind: 'L1', label: r`איחוד`, graph: { x: [-3, 3], marks: [{ from: -Infinity, to: Infinity, label: r`x\in\mathbb R` }] }, answer: r`כל $x$`,
          steps: [
            { t: r`הראשון: $\Delta=1-36<0$ ואיבר מוביל חיובי, ולכן מתקיים לכל $x$.`, refs: ['L1.disc', 'L1.quadineq'] },
            { t: r`"או" עם תנאי שתמיד נכון: כל $x$.`, refs: ['L1.andor'] },
          ],
          math: [r`$$3x^2+x+3>0:\ \Delta<0,\ a>0 \;\Rightarrow\; x\in\mathbb R$$`, r`$$x\in\mathbb R$$`],
        }],
      },
    ],
  },
  {
    id: 'G303',
    lesson: 'L1',
    homework: 'L1',
    title: r`אי־שוויונים של מנה`,
    pdf: GENERAL_PDF,
    page: 60,
    ex: [
      {
        id: 'E3059', num: r`1`, prob: r`$\dfrac{x+4}{x-1}>0$`,
        sols: [{
          id: 'E3059.a', kind: 'L1', label: r`כפל בריבוע המכנה`, graph: { x: [-7, 4], marks: [{ from: -Infinity, to: -4, label: r`x<-4` }, { from: 1, to: Infinity, label: r`x>1` }] }, answer: r`$x<-4$ או $x>1$`,
          steps: [
            { t: r`לא כופלים במכנה (לא יודעים את סימנו). כופלים ב־$(x-1)^2$ החיובי: $(x+4)(x-1)>0$, עם $x\ne 1$.`, refs: ['L1.rational'], why: r`$\dfrac{x+4}{x-1}\cdot(x-1)^2=(x+4)(x-1)$, והכיוון נשמר כי כפלנו בחיובי.` },
            { t: r`שורשים $-4$ ו־$1$, איבר מוביל חיובי — חיובי מחוץ לשורשים.`, refs: ['L1.quadineq'] },
          ],
          math: [r`$$(x+4)(x-1)>0,\quad x\ne 1$$`, r`$$x<-4\ \text{או}\ x>1$$`],
        }],
      },
      {
        id: 'E3060', num: r`2`, prob: r`$\dfrac{2x-1}{x+3}\ge 0$`,
        sols: [{
          id: 'E3060.a', kind: 'L1', label: r`כפל בריבוע המכנה`, graph: { x: [-6, 4], marks: [{ from: -Infinity, to: -3, label: r`x<-3` }, { from: 0.5, to: Infinity, label: r`x\ge\tfrac12`, closed: true }] }, answer: r`$x<-3$ או $x\ge\tfrac12$`,
          steps: [
            { t: r`תחום הגדרה: $x\ne -3$. כופלים ב־$(x+3)^2$: $(2x-1)(x+3)\ge 0$.`, refs: ['L1.rational'] },
            { t: r`שורשים $-3$ ו־$\tfrac12$, איבר מוביל חיובי — אי־שלילי מחוץ לשורשים. הקצה $\tfrac12$ נכלל (המונה מתאפס), אבל $-3$ לא (מכנה אפס).`, refs: ['L1.quadineq'], why: r`$\ge$ מרשה שוויון לאפס, וזה קורה רק כשהמונה אפס; מכנה אפס אסור תמיד.` },
          ],
          math: [r`$$x\ne -3$$`, r`$$(2x-1)(x+3)\ge 0$$`, r`$$x<-3\ \text{או}\ x\ge\tfrac12$$`],
        }],
      },
      {
        id: 'E3061', num: r`3`, prob: r`$\dfrac{1}{x-2}\le 3$`,
        sols: [{
          id: 'E3061.a', kind: 'L1', label: r`העברה לאגף אחד`, graph: { x: [-2, 6], marks: [{ from: -Infinity, to: 2, label: r`x<2` }, { from: 2.333, to: Infinity, label: r`x\ge 2\tfrac13`, closed: true }] }, answer: r`$x<2$ או $x\ge 2\tfrac13$`,
          steps: [
            { t: r`מעבירים לאגף אחד ומביאים למכנה משותף: $\dfrac{1}{x-2}-3=\dfrac{1-3(x-2)}{x-2}=\dfrac{7-3x}{x-2}\le 0$.`, refs: ['L1.rational'] },
            { t: r`כופלים ב־$(x-2)^2$: $(7-3x)(x-2)\le 0$, $x\ne 2$. שורשים $2$ ו־$\tfrac73$, איבר מוביל $-3x^2$ שלילי — אי־חיובי <b>מחוץ</b> לשורשים.`, refs: ['L1.quadineq'] },
            { t: r`$\tfrac73$ נכלל (מונה אפס), $2$ לא (מכנה אפס).`, refs: [] },
          ],
          math: [r`$$\frac{7-3x}{x-2}\le 0$$`, r`$$(7-3x)(x-2)\le 0,\quad x\ne 2$$`, r`$$x<2\ \text{או}\ x\ge\tfrac73$$`],
        }],
      },
      {
        id: 'E3062', num: r`4`, prob: r`$-\dfrac{1}{2(x-3)}<0$`,
        sols: [{
          id: 'E3062.a', kind: 'L1', label: r`סימן המכנה`, graph: { x: [-1, 7], marks: [{ from: 3, to: Infinity, label: r`x>3` }] }, answer: r`$x>3$`,
          steps: [
            { t: r`כופלים ב־$-1$ והופכים: $\dfrac{1}{2(x-3)}>0$. המונה חיובי, ולכן השבר חיובי בדיוק כשהמכנה חיובי.`, refs: ['L1.neg'] },
            { t: r`$2(x-3)>0$, כלומר $x>3$.`, refs: [] },
          ],
          math: [r`$$\frac{1}{2(x-3)}>0$$`, r`$$x-3>0$$`, r`$$x>3$$`],
        }],
      },
      {
        id: 'E3063', num: r`5`, prob: r`$\dfrac{x+2}{x+1}>3$`,
        sols: [{
          id: 'E3063.a', kind: 'L1', label: r`העברה לאגף אחד`, graph: { x: [-3, 1], marks: [{ from: -1, to: -0.5, label: r`-1<x<-\tfrac12` }] }, answer: r`$-1<x<-\tfrac12$`,
          steps: [
            { t: r`$\dfrac{x+2}{x+1}-3=\dfrac{x+2-3(x+1)}{x+1}=\dfrac{-2x-1}{x+1}>0$.`, refs: ['L1.rational'] },
            { t: r`כופלים ב־$(x+1)^2$: $(-2x-1)(x+1)>0$, כלומר $(2x+1)(x+1)<0$. שורשים $-1$ ו־$-\tfrac12$, איבר מוביל חיובי — שלילי בין השורשים.`, refs: ['L1.neg', 'L1.quadineq'] },
          ],
          math: [r`$$\frac{-2x-1}{x+1}>0$$`, r`$$(2x+1)(x+1)<0$$`, r`$$-1<x<-\tfrac12$$`],
        }],
      },
      {
        id: 'E3064', num: r`6`, prob: r`$\dfrac{x-2}{x+3}\ge 1$`,
        sols: [{
          id: 'E3064.a', kind: 'L1', label: r`העברה לאגף אחד`, graph: { x: [-8, 2], marks: [{ from: -Infinity, to: -3, label: r`x<-3` }] }, answer: r`$x<-3$`,
          steps: [
            { t: r`$\dfrac{x-2}{x+3}-1=\dfrac{x-2-x-3}{x+3}=\dfrac{-5}{x+3}\ge 0$.`, refs: ['L1.rational'] },
            { t: r`המונה שלילי קבוע, ולכן השבר אי־שלילי רק כשהמכנה שלילי: $x+3<0$. (שוויון לאפס בלתי אפשרי, כי המונה $-5$.)`, refs: [] },
          ],
          math: [r`$$\frac{-5}{x+3}\ge 0$$`, r`$$x+3<0$$`, r`$$x<-3$$`],
        }],
      },
      {
        id: 'E3065', num: r`7`, prob: r`$\dfrac{1}{x^2-5x+6}\ge 0$`,
        sols: [{
          id: 'E3065.a', kind: 'L1', label: r`סימן המכנה`, graph: { x: [-1, 6], marks: [{ from: -Infinity, to: 2, label: r`x<2` }, { from: 3, to: Infinity, label: r`x>3` }] }, answer: r`$x<2$ או $x>3$`,
          steps: [
            { t: r`המונה $1$ חיובי, ולכן השבר אי־שלילי בדיוק כשהמכנה חיובי (אפס אסור): $x^2-5x+6>0$.`, refs: [] },
            { t: r`סכום 5 ומכפלה 6: $(x-2)(x-3)>0$ — חיובי מחוץ לשורשים.`, refs: ['L1.sumprod', 'L1.quadineq'] },
          ],
          math: [r`$$x^2-5x+6>0$$`, r`$$(x-2)(x-3)>0$$`, r`$$x<2\ \text{או}\ x>3$$`],
        }],
      },
      {
        id: 'E3066', num: r`8`, prob: r`$\dfrac{x-5}{x^2-5x+6}>0$`,
        sols: [{
          id: 'E3066.a', kind: 'L1', label: r`שיטת הסימנים`, graph: { x: [0, 8], marks: [{ from: 2, to: 3, label: r`2<x<3` }, { from: 5, to: Infinity, label: r`x>5` }] }, answer: r`$2<x<3$ או $x>5$`,
          steps: [
            { t: r`המכנה: $(x-2)(x-3)$. כופלים בריבועו: $(x-5)(x-2)(x-3)>0$, $x\ne 2,3$.`, refs: ['L1.rational', 'L1.sumprod'] },
            { t: r`שורשים $2,3,5$. מימין ל־5 $+$, $(3,5)$ $-$, $(2,3)$ $+$, $(-\infty,2)$ $-$.`, refs: ['L1.signs'] },
          ],
          math: [r`$$(x-5)(x-2)(x-3)>0$$`, r`$$2<x<3\ \text{או}\ x>5$$`],
        }],
      },
      {
        id: 'E3067', num: r`9`, prob: r`$\dfrac{x^2-16}{x^2+2x+1}>0$`,
        sols: [{
          id: 'E3067.a', kind: 'L1', label: r`מכנה שהוא ריבוע`, graph: { x: [-7, 7], marks: [{ from: -Infinity, to: -4, label: r`x<-4` }, { from: 4, to: Infinity, label: r`x>4` }] }, answer: r`$x<-4$ או $x>4$`,
          steps: [
            { t: r`המכנה $x^2+2x+1=(x+1)^2$ חיובי לכל $x\ne -1$, ולכן סימן השבר הוא סימן המונה: $x^2-16>0$.`, refs: ['H.sq', 'L1.mult'] },
            { t: r`שורשים $\pm 4$, איבר מוביל חיובי — חיובי מחוץ לשורשים. $x=-1$ ממילא לא בתחום הזה.`, refs: ['L1.quadineq'] },
          ],
          math: [r`$$(x+1)^2>0\ (x\ne -1) \;\Rightarrow\; x^2-16>0$$`, r`$$x<-4\ \text{או}\ x>4$$`],
        }],
      },
      {
        id: 'E3068', num: r`10`, prob: r`$\dfrac{x^2+3}{x^2-6x+5}>0$`,
        sols: [{
          id: 'E3068.a', kind: 'L1', label: r`מונה חיובי תמיד`, graph: { x: [-2, 8], marks: [{ from: -Infinity, to: 1, label: r`x<1` }, { from: 5, to: Infinity, label: r`x>5` }] }, answer: r`$x<1$ או $x>5$`,
          steps: [
            { t: r`המונה $x^2+3>0$ תמיד, ולכן השבר חיובי בדיוק כשהמכנה חיובי: $x^2-6x+5>0$.`, refs: [] },
            { t: r`$(x-1)(x-5)>0$ — חיובי מחוץ לשורשים.`, refs: ['L1.sumprod', 'L1.quadineq'] },
          ],
          math: [r`$$x^2-6x+5>0$$`, r`$$(x-1)(x-5)>0$$`, r`$$x<1\ \text{או}\ x>5$$`],
        }],
      },
      {
        id: 'E3069', num: r`11`, prob: r`$-\dfrac{x^2+7x-6}{x^2-3x+7}>0$`,
        sols: [{
          id: 'E3069.a', kind: 'L1', label: r`מכנה חיובי תמיד`, graph: { x: [-10, 3], marks: [{ from: -7.772, to: 0.772, label: r`\tfrac{-7-\sqrt{73}}{2}<x<\tfrac{-7+\sqrt{73}}{2}` }] }, answer: r`$\dfrac{-7-\sqrt{73}}{2}<x<\dfrac{-7+\sqrt{73}}{2}$ (בקירוב $-7.77<x<0.77$)`,
          steps: [
            { t: r`המכנה: $\Delta=9-28<0$ ואיבר מוביל חיובי, ולכן הוא חיובי תמיד. נשאר $-(x^2+7x-6)>0$, כלומר $x^2+7x-6<0$.`, refs: ['L1.disc', 'L1.neg'] },
            { t: r`שורשים: $x_{1,2}=\dfrac{-7\pm\sqrt{49+24}}{2}=\dfrac{-7\pm\sqrt{73}}{2}$, בקירוב $-7.77$ ו־$0.77$. איבר מוביל חיובי — שלילי בין השורשים.`, refs: ['H.quad', 'L1.quadineq'] },
          ],
          math: [r`$$x^2-3x+7>0\ \forall x \;\Rightarrow\; x^2+7x-6<0$$`, r`$$x_{1,2}=\frac{-7\pm\sqrt{73}}{2}$$`, r`$$\frac{-7-\sqrt{73}}{2}<x<\frac{-7+\sqrt{73}}{2}$$`],
        }],
      },
      {
        id: 'E3070', num: r`12`, prob: r`$\dfrac{8-2x}{x^2+7x+15}>0$`,
        sols: [{
          id: 'E3070.a', kind: 'L1', label: r`מכנה חיובי תמיד`, graph: { x: [-2, 8], marks: [{ from: -Infinity, to: 4, label: r`x<4` }] }, answer: r`$x<4$`,
          steps: [
            { t: r`המכנה: $\Delta=49-60<0$ ואיבר מוביל חיובי — חיובי תמיד. לכן סימן השבר הוא סימן המונה: $8-2x>0$.`, refs: ['L1.disc'] },
            { t: r`$x<4$.`, refs: [] },
          ],
          math: [r`$$x^2+7x+15>0\ \forall x \;\Rightarrow\; 8-2x>0$$`, r`$$x<4$$`],
        }],
      },
    ],
  },
  {
    id: 'G304',
    lesson: 'L1',
    homework: 'L1',
    title: r`אי־שוויונים שברים (משתנה במכנה)`,
    pdf: GENERAL_PDF,
    page: 61,
    ex: [
      {
        id: 'E3071', num: r`1`, prob: r`$0\le\dfrac{2x^2+x-1}{x^2-x-2}$`,
        sols: [{
          id: 'E3071.a', kind: 'L1', label: r`פירוק וריבוי זוגי`, graph: { x: [-3, 4], marks: [{ from: -Infinity, to: 0.5, label: r`x\le\tfrac12,\ x\ne -1`, closed: true }, { from: 2, to: Infinity, label: r`x>2` }] }, answer: r`$x\le\tfrac12$ או $x>2$, ו־$x\ne -1$`,
          steps: [
            { t: r`מפרקים: מונה $2x^2+x-1=(2x-1)(x+1)$, מכנה $x^2-x-2=(x-2)(x+1)$. תחום הגדרה: $x\ne 2,-1$.`, refs: ['H.quad', 'L1.sumprod'] },
            { t: r`כופלים בריבוע המכנה: $(2x-1)(x+1)\cdot(x-2)(x+1)\ge 0$, כלומר $(2x-1)(x-2)(x+1)^2\ge 0$.`, refs: ['L1.rational'] },
            { t: r`$(x+1)^2$ מריבוי זוגי — לא מחליף סימן, ולכן $(2x-1)(x-2)\ge 0$: $x\le\tfrac12$ או $x\ge 2$. מוציאים את $2$ ו־$-1$ (מכנה אפס).`, refs: ['L1.mult', 'L1.quadineq'] },
          ],
          math: [r`$$\frac{(2x-1)(x+1)}{(x-2)(x+1)}\ge 0,\quad x\ne 2,-1$$`, r`$$(2x-1)(x-2)(x+1)^2\ge 0$$`, r`$$x\le\tfrac12\ \text{או}\ x>2,\quad x\ne -1$$`],
        }],
      },
      {
        id: 'E3072', num: r`2`, prob: r`$\dfrac{-2x^2+3x+9}{2x^2+7x-4}\le 0$`,
        sols: [{
          id: 'E3072.a', kind: 'L1', label: r`שיטת הסימנים`, graph: { x: [-6, 5], marks: [{ from: -Infinity, to: -4, label: r`x<-4` }, { from: -1.5, to: 0.5, label: r`-1\tfrac12\le x<\tfrac12` }, { from: 3, to: Infinity, label: r`x\ge 3`, closed: true }] }, answer: r`$x<-4$ או $-1\tfrac12\le x<\tfrac12$ או $x\ge 3$`,
          steps: [
            { t: r`מונה: $-2x^2+3x+9=-(2x+3)(x-3)$. מכנה: $2x^2+7x-4=(2x-1)(x+4)$. תחום הגדרה: $x\ne\tfrac12,-4$.`, refs: ['H.quad'] },
            { t: r`כופלים ב־$-1$ (הכיוון מתהפך) ובריבוע המכנה: $(2x+3)(x-3)(2x-1)(x+4)\ge 0$.`, refs: ['L1.neg', 'L1.rational'] },
            { t: r`שורשים $-4,-\tfrac32,\tfrac12,3$. מימין ל־3 $+$, ומתחלף: $(\tfrac12,3)$ $-$, $(-\tfrac32,\tfrac12)$ $+$, $(-4,-\tfrac32)$ $-$, $(-\infty,-4)$ $+$. קצוות: $-\tfrac32$ ו־$3$ נכללים (מונה אפס), $-4$ ו־$\tfrac12$ לא.`, refs: ['L1.signs'] },
          ],
          math: [r`$$\frac{-(2x+3)(x-3)}{(2x-1)(x+4)}\le 0$$`, r`$$(2x+3)(x-3)(2x-1)(x+4)\ge 0,\quad x\ne\tfrac12,-4$$`, r`$$x<-4\ \text{או}\ -\tfrac32\le x<\tfrac12\ \text{או}\ x\ge 3$$`],
        }],
      },
      {
        id: 'E3073', num: r`3`, prob: r`$x<\dfrac{3}{x-2}$`,
        sols: [{
          id: 'E3073.a', kind: 'L1', label: r`העברה לאגף אחד`, graph: { x: [-3, 5], marks: [{ from: -Infinity, to: -1, label: r`x<-1` }, { from: 2, to: 3, label: r`2<x<3` }] }, answer: r`$x<-1$ או $2<x<3$`,
          steps: [
            { t: r`לא כופלים ב־$x-2$. מעבירים: $x-\dfrac{3}{x-2}=\dfrac{x(x-2)-3}{x-2}=\dfrac{x^2-2x-3}{x-2}<0$.`, refs: ['L1.rational'] },
            { t: r`$x^2-2x-3=(x-3)(x+1)$. כופלים בריבוע המכנה: $(x-3)(x+1)(x-2)<0$.`, refs: ['L1.sumprod', 'L1.rational'] },
            { t: r`שורשים $-1,2,3$: מימין ל־3 $+$, $(2,3)$ $-$, $(-1,2)$ $+$, $(-\infty,-1)$ $-$.`, refs: ['L1.signs'] },
          ],
          math: [r`$$\frac{x^2-2x-3}{x-2}<0$$`, r`$$(x-3)(x+1)(x-2)<0$$`, r`$$x<-1\ \text{או}\ 2<x<3$$`],
        }],
      },
      {
        id: 'E3074', num: r`4`, prob: r`$\dfrac{1}{x+1}\le\dfrac{2}{x}$`,
        sols: [{
          id: 'E3074.a', kind: 'L1', label: r`העברה לאגף אחד`, graph: { x: [-4, 3], marks: [{ from: -2, to: -1, label: r`-2\le x<-1` }, { from: 0, to: Infinity, label: r`x>0` }] }, answer: r`$-2\le x<-1$ או $x>0$`,
          steps: [
            { t: r`תחום הגדרה: $x\ne 0,-1$. מעבירים: $\dfrac{1}{x+1}-\dfrac{2}{x}=\dfrac{x-2(x+1)}{x(x+1)}=\dfrac{-x-2}{x(x+1)}\le 0$.`, refs: ['L1.rational'] },
            { t: r`כופלים ב־$-1$: $\dfrac{x+2}{x(x+1)}\ge 0$, ובריבוע המכנה: $(x+2)\,x\,(x+1)\ge 0$.`, refs: ['L1.neg', 'L1.rational'] },
            { t: r`שורשים $-2,-1,0$: מימין ל־0 $+$, $(-1,0)$ $-$, $(-2,-1)$ $+$, $(-\infty,-2)$ $-$. $-2$ נכלל (מונה אפס), $-1$ ו־$0$ לא.`, refs: ['L1.signs'] },
          ],
          math: [r`$$\frac{-x-2}{x(x+1)}\le 0$$`, r`$$(x+2)\,x\,(x+1)\ge 0,\quad x\ne 0,-1$$`, r`$$-2\le x<-1\ \text{או}\ x>0$$`],
        }],
      },
      {
        id: 'E3075', num: r`5`, prob: r`$\dfrac{2}{x-1}<\dfrac{1}{x+2}$`,
        sols: [{
          id: 'E3075.a', kind: 'L1', label: r`העברה לאגף אחד`, graph: { x: [-7, 3], marks: [{ from: -Infinity, to: -5, label: r`x<-5` }, { from: -2, to: 1, label: r`-2<x<1` }] }, answer: r`$x<-5$ או $-2<x<1$`,
          steps: [
            { t: r`תחום הגדרה: $x\ne 1,-2$. מעבירים: $\dfrac{2(x+2)-(x-1)}{(x-1)(x+2)}=\dfrac{x+5}{(x-1)(x+2)}<0$.`, refs: ['L1.rational'] },
            { t: r`כופלים בריבוע המכנה: $(x+5)(x-1)(x+2)<0$. שורשים $-5,-2,1$: מימין ל־1 $+$, $(-2,1)$ $-$, $(-5,-2)$ $+$, $(-\infty,-5)$ $-$.`, refs: ['L1.rational', 'L1.signs'] },
          ],
          math: [r`$$\frac{x+5}{(x-1)(x+2)}<0$$`, r`$$(x+5)(x-1)(x+2)<0$$`, r`$$x<-5\ \text{או}\ -2<x<1$$`],
        }],
      },
      {
        id: 'E3076', num: r`6`, prob: r`$\dfrac{2}{x^2-1}\le\dfrac{1}{x+1}$`,
        sols: [{
          id: 'E3076.a', kind: 'L1', label: r`העברה לאגף אחד`, graph: { x: [-3, 5], marks: [{ from: -1, to: 1, label: r`-1<x<1` }, { from: 3, to: Infinity, label: r`x\ge 3`, closed: true }] }, answer: r`$-1<x<1$ או $x\ge 3$`,
          steps: [
            { t: r`$x^2-1=(x-1)(x+1)$, תחום הגדרה $x\ne\pm 1$. מעבירים: $\dfrac{2-(x-1)}{(x-1)(x+1)}=\dfrac{3-x}{(x-1)(x+1)}\le 0$.`, refs: ['H.diffsq', 'L1.rational'] },
            { t: r`כופלים ב־$-1$ ובריבוע המכנה: $(x-3)(x-1)(x+1)\ge 0$. שורשים $-1,1,3$: מימין ל־3 $+$, $(1,3)$ $-$, $(-1,1)$ $+$, $(-\infty,-1)$ $-$. $3$ נכלל, $\pm 1$ לא.`, refs: ['L1.neg', 'L1.signs'] },
          ],
          math: [r`$$\frac{3-x}{(x-1)(x+1)}\le 0$$`, r`$$(x-3)(x-1)(x+1)\ge 0,\quad x\ne\pm 1$$`, r`$$-1<x<1\ \text{או}\ x\ge 3$$`],
        }],
      },
      {
        id: 'E3077', num: r`7`, prob: r`$\dfrac{6}{x}+\dfrac{5}{x+3}<4$`,
        sols: [{
          id: 'E3077.a', kind: 'L1', label: r`העברה לאגף אחד`, graph: { x: [-5, 4], marks: [{ from: -Infinity, to: -3, label: r`x<-3` }, { from: -2.25, to: 0, label: r`-2\tfrac14<x<0` }, { from: 2, to: Infinity, label: r`x>2` }] }, answer: r`$x<-3$ או $-2\tfrac14<x<0$ או $x>2$`,
          steps: [
            { t: r`תחום הגדרה: $x\ne 0,-3$. מעבירים הכול לאגף אחד עם מכנה משותף $x(x+3)$: $\dfrac{6(x+3)+5x-4x(x+3)}{x(x+3)}=\dfrac{-4x^2-x+18}{x(x+3)}<0$.`, refs: ['L1.rational'] },
            { t: r`כופלים ב־$-1$: $\dfrac{4x^2+x-18}{x(x+3)}>0$. שורשי המונה: $x_{1,2}=\dfrac{-1\pm\sqrt{1+288}}{8}=\dfrac{-1\pm 17}{8}$, כלומר $2$ ו־$-\tfrac94$.`, refs: ['L1.neg', 'H.quad'] },
            { t: r`כופלים בריבוע המכנה: $(x-2)(x+\tfrac94)\,x\,(x+3)>0$. שורשים $-3,-\tfrac94,0,2$: מימין ל־2 $+$, $(0,2)$ $-$, $(-\tfrac94,0)$ $+$, $(-3,-\tfrac94)$ $-$, $(-\infty,-3)$ $+$.`, refs: ['L1.rational', 'L1.signs'] },
          ],
          math: [r`$$\frac{-4x^2-x+18}{x(x+3)}<0$$`, r`$$(x-2)(4x+9)\,x\,(x+3)>0$$`, r`$$x<-3\ \text{או}\ -\tfrac94<x<0\ \text{או}\ x>2$$`],
        }],
      },
      {
        id: 'E3078', num: r`8`, prob: r`$\dfrac{2}{3x-3}-\dfrac{1}{x^2-x}<\dfrac{1}{3x}$`,
        sols: [{
          id: 'E3078.a', kind: 'L1', label: r`מכנה משותף`, graph: { x: [-2, 4], marks: [{ from: -Infinity, to: 0, label: r`x<0` }, { from: 1, to: 2, label: r`1<x<2` }] }, answer: r`$x<0$ או $1<x<2$`,
          steps: [
            { t: r`מפרקים מכנים: $3x-3=3(x-1)$, $x^2-x=x(x-1)$. תחום הגדרה $x\ne 0,1$. המכנה המשותף: $3x(x-1)$.`, refs: [] },
            { t: r`$\dfrac{2x-3-(x-1)}{3x(x-1)}=\dfrac{x-2}{3x(x-1)}<0$.`, refs: ['L1.rational'] },
            { t: r`כופלים בריבוע המכנה: $(x-2)\,x\,(x-1)<0$. שורשים $0,1,2$: מימין ל־2 $+$, $(1,2)$ $-$, $(0,1)$ $+$, $(-\infty,0)$ $-$.`, refs: ['L1.signs'] },
          ],
          math: [r`$$\frac{2x-3-(x-1)}{3x(x-1)}<0$$`, r`$$(x-2)\,x\,(x-1)<0$$`, r`$$x<0\ \text{או}\ 1<x<2$$`],
        }],
      },
      {
        id: 'E3079', num: r`9`, prob: r`$\dfrac{2}{x+5}+\dfrac{12}{x^2-25}<\dfrac{1}{x-5}$`,
        sols: [{
          id: 'E3079.a', kind: 'L1', label: r`מכנה משותף`, graph: { x: [-8, 8], marks: [{ from: -Infinity, to: -5, label: r`x<-5` }, { from: 3, to: 5, label: r`3<x<5` }] }, answer: r`$x<-5$ או $3<x<5$`,
          steps: [
            { t: r`$x^2-25=(x-5)(x+5)$, תחום הגדרה $x\ne\pm 5$. מכנה משותף $(x-5)(x+5)$: $\dfrac{2(x-5)+12-(x+5)}{(x-5)(x+5)}=\dfrac{x-3}{(x-5)(x+5)}<0$.`, refs: ['H.diffsq', 'L1.rational'] },
            { t: r`כופלים בריבוע המכנה: $(x-3)(x-5)(x+5)<0$. שורשים $-5,3,5$: מימין ל־5 $+$, $(3,5)$ $-$, $(-5,3)$ $+$, $(-\infty,-5)$ $-$.`, refs: ['L1.signs'] },
          ],
          math: [r`$$\frac{x-3}{(x-5)(x+5)}<0$$`, r`$$(x-3)(x-5)(x+5)<0$$`, r`$$x<-5\ \text{או}\ 3<x<5$$`],
        }],
      },
      {
        id: 'E3080', num: r`10`, prob: r`$\dfrac{2}{x^2-9}\le\dfrac{x}{x+3}+\dfrac{1}{x-3}$`,
        sols: [{
          id: 'E3080.a', kind: 'L1', label: r`מכנה משותף וריבוי זוגי`, graph: { x: [-6, 6], marks: [{ from: -Infinity, to: -3, label: r`x<-3` }, { from: 3, to: Infinity, label: r`x>3` }, { from: 0.9, to: 1.1, label: r`x=1`, closed: true }] }, answer: r`$x<-3$ או $x=1$ או $x>3$`,
          steps: [
            { t: r`$x^2-9=(x-3)(x+3)$, תחום הגדרה $x\ne\pm 3$. מעבירים עם מכנה משותף: $\dfrac{2-x(x-3)-(x+3)}{(x-3)(x+3)}=\dfrac{-x^2+2x-1}{(x-3)(x+3)}\le 0$.`, refs: ['H.diffsq', 'L1.rational'] },
            { t: r`המונה: $-(x^2-2x+1)=-(x-1)^2$. כופלים ב־$-1$: $\dfrac{(x-1)^2}{(x-3)(x+3)}\ge 0$.`, refs: ['H.sq', 'L1.neg'] },
            { t: r`ב־$x=1$ הביטוי אפס — מתאים ל־$\ge$. אחרת $(x-1)^2>0$ ונשאר $(x-3)(x+3)>0$: $x<-3$ או $x>3$.`, refs: ['L1.mult', 'L1.quadineq'], why: r`שורש מריבוי זוגי לא מחליף סימן, אבל כן מאפס את הביטוי — וזה נכלל ב־$\ge 0$.` },
          ],
          math: [r`$$\frac{-(x-1)^2}{(x-3)(x+3)}\le 0$$`, r`$$\frac{(x-1)^2}{(x-3)(x+3)}\ge 0$$`, r`$$x<-3\ \text{או}\ x=1\ \text{או}\ x>3$$`],
        }],
      },
      {
        id: 'E3081', num: r`11`, prob: r`$1<\dfrac{2}{2-x}+\dfrac{x-6}{12-3x^2}$`,
        sols: [{
          id: 'E3081.a', kind: 'L1', label: r`מכנה משותף`, graph: { x: [-5, 4], marks: [{ from: -3, to: -2, label: r`-3<x<-2` }, { from: 0.667, to: 2, label: r`\tfrac23<x<2` }] }, answer: r`$-3<x<-2$ או $\tfrac23<x<2$`,
          steps: [
            { t: r`$12-3x^2=3(2-x)(2+x)$, תחום הגדרה $x\ne\pm 2$. מעבירים את ה־1 ומביאים למכנה משותף $3(2-x)(2+x)$: $\dfrac{6(2+x)+(x-6)-3(2-x)(2+x)}{3(2-x)(2+x)}>0$.`, refs: ['H.diffsq', 'L1.rational'] },
            { t: r`המונה: $12+6x+x-6-12+3x^2=3x^2+7x-6=(3x-2)(x+3)$. המכנה $3(2-x)(2+x)=-3(x-2)(x+2)$, ולכן $\dfrac{(3x-2)(x+3)}{(x-2)(x+2)}<0$.`, refs: ['H.quad', 'L1.neg'] },
            { t: r`כופלים בריבוע המכנה: $(3x-2)(x+3)(x-2)(x+2)<0$. שורשים $-3,-2,\tfrac23,2$: מימין ל־2 $+$, $(\tfrac23,2)$ $-$, $(-2,\tfrac23)$ $+$, $(-3,-2)$ $-$, $(-\infty,-3)$ $+$.`, refs: ['L1.signs'] },
          ],
          math: [r`$$\frac{3x^2+7x-6}{3(2-x)(2+x)}>0$$`, r`$$(3x-2)(x+3)(x-2)(x+2)<0$$`, r`$$-3<x<-2\ \text{או}\ \tfrac23<x<2$$`],
        }],
      },
      {
        id: 'E3082', num: r`12`, prob: r`$\dfrac{2x}{x^2-25}\le\dfrac{1}{x+5}+\dfrac{x}{3x-15}$`,
        sols: [{
          id: 'E3082.a', kind: 'L1', label: r`מכנה משותף`, graph: { x: [-8, 8], marks: [{ from: -Infinity, to: 3, label: r`x\le 3,\ x\ne -5`, closed: true }, { from: 5, to: Infinity, label: r`x>5` }] }, answer: r`$x\le 3$ או $x>5$, ו־$x\ne -5$`,
          steps: [
            { t: r`$x^2-25=(x-5)(x+5)$, $3x-15=3(x-5)$. תחום הגדרה $x\ne\pm 5$. מכנה משותף $3(x-5)(x+5)$: $\dfrac{6x-3(x-5)-x(x+5)}{3(x-5)(x+5)}=\dfrac{-x^2-2x+15}{3(x-5)(x+5)}\le 0$.`, refs: ['H.diffsq', 'L1.rational'] },
            { t: r`המונה: $-(x^2+2x-15)=-(x+5)(x-3)$. כופלים ב־$-1$: $\dfrac{(x+5)(x-3)}{3(x-5)(x+5)}\ge 0$.`, refs: ['L1.sumprod', 'L1.neg'] },
            { t: r`כופלים בריבוע המכנה: $(x+5)^2(x-3)(x-5)\ge 0$. $(x+5)^2$ מריבוי זוגי, ולכן $(x-3)(x-5)\ge 0$: $x\le 3$ או $x\ge 5$. מוציאים $5$ ו־$-5$ (מכנה אפס).`, refs: ['L1.mult', 'L1.quadineq'] },
          ],
          math: [r`$$\frac{-(x+5)(x-3)}{3(x-5)(x+5)}\le 0$$`, r`$$(x+5)^2(x-3)(x-5)\ge 0,\quad x\ne\pm 5$$`, r`$$x\le 3\ \text{או}\ x>5,\quad x\ne -5$$`],
        }],
      },
    ],
  },
  {
    id: 'G305',
    lesson: 'L2',
    homework: 'L2',
    title: r`אי־שוויונים עם ערך מוחלט`,
    pdf: GENERAL_PDF,
    page: 62,
    ex: [
      {
        id: 'E3083', num: r`1`, prob: r`$|2x-1|>1$`,
        sols: [{
          id: 'E3083.a', kind: 'L2', label: r`ערך מוחלט גדול — מחוץ`, graph: { x: [-3, 4], marks: [{ from: -Infinity, to: 0, label: r`x<0` }, { from: 1, to: Infinity, label: r`x>1` }] }, answer: r`$x<0$ או $x>1$`,
          steps: [
            { t: r`גדול ממספר — מחוץ: $2x-1>1$ או $2x-1<-1$.`, refs: ['L2.absmore'] },
            { t: r`$2x>2 \Rightarrow x>1$, או $2x<0 \Rightarrow x<0$.`, refs: [] },
          ],
          math: [r`$$2x-1>1\ \text{או}\ 2x-1<-1$$`, r`$$x>1\ \text{או}\ x<0$$`],
        }],
      },
      {
        id: 'E3084', num: r`2`, prob: r`$|x-4|<6$`,
        sols: [{
          id: 'E3084.a', kind: 'L2', label: r`ערך מוחלט קטן — בין`, graph: { x: [-4, 12], marks: [{ from: -2, to: 10, label: r`-2<x<10` }] }, answer: r`$-2<x<10$`,
          steps: [
            { t: r`קטן ממספר — בין: $-6<x-4<6$.`, refs: ['L2.absless'] },
            { t: r`מוסיפים 4 לכל החלקים: $-2<x<10$.`, refs: [] },
          ],
          math: [r`$$-6<x-4<6$$`, r`$$-2<x<10$$`],
        }],
      },
      {
        id: 'E3085', num: r`3`, prob: r`$|x-3|>0$`,
        sols: [{
          id: 'E3085.a', kind: 'L2', label: r`לפי ההגדרה`, graph: { x: [-1, 7], marks: [{ from: -Infinity, to: 3, label: r`x<3` }, { from: 3, to: Infinity, label: r`x>3` }] }, answer: r`$x\ne 3$`,
          steps: [
            { t: r`ערך מוחלט הוא תמיד $\ge 0$, והוא שווה אפס רק כשהביטוי בפנים אפס. לכן $|x-3|>0$ לכל $x$ חוץ מ־$x=3$.`, refs: ['L2.absdef'] },
          ],
          math: [r`$$|x-3|=0 \iff x=3$$`, r`$$x\ne 3$$`],
        }],
      },
      {
        id: 'E3086', num: r`4`, prob: r`$|3x+1|>10$`,
        sols: [{
          id: 'E3086.a', kind: 'L2', label: r`ערך מוחלט גדול — מחוץ`, graph: { x: [-7, 6], marks: [{ from: -Infinity, to: -3.667, label: r`x<-\tfrac{11}{3}` }, { from: 3, to: Infinity, label: r`x>3` }] }, answer: r`$x<-\tfrac{11}{3}$ או $x>3$`,
          steps: [
            { t: r`$3x+1>10$ או $3x+1<-10$.`, refs: ['L2.absmore'] },
            { t: r`$3x>9 \Rightarrow x>3$, או $3x<-11 \Rightarrow x<-\tfrac{11}{3}$.`, refs: [] },
          ],
          math: [r`$$3x+1>10\ \text{או}\ 3x+1<-10$$`, r`$$x>3\ \text{או}\ x<-\tfrac{11}{3}$$`],
        }],
      },
      {
        id: 'E3087', num: r`5`, prob: r`$|4x-3|>21$`,
        sols: [{
          id: 'E3087.a', kind: 'L2', label: r`ערך מוחלט גדול — מחוץ`, graph: { x: [-8, 10], marks: [{ from: -Infinity, to: -4.5, label: r`x<-4.5` }, { from: 6, to: Infinity, label: r`x>6` }] }, answer: r`$x<-4.5$ או $x>6$`,
          steps: [
            { t: r`$4x-3>21$ או $4x-3<-21$.`, refs: ['L2.absmore'] },
            { t: r`$4x>24 \Rightarrow x>6$, או $4x<-18 \Rightarrow x<-4.5$.`, refs: [] },
          ],
          math: [r`$$4x-3>21\ \text{או}\ 4x-3<-21$$`, r`$$x>6\ \text{או}\ x<-4.5$$`],
        }],
      },
      {
        id: 'E3088', num: r`6`, prob: r`$|2x-1|\ge 2$`,
        sols: [{
          id: 'E3088.a', kind: 'L2', label: r`ערך מוחלט גדול — מחוץ`, graph: { x: [-3, 4], marks: [{ from: -Infinity, to: -0.5, label: r`x\le -0.5`, closed: true }, { from: 1.5, to: Infinity, label: r`x\ge 1.5`, closed: true }] }, answer: r`$x\le -0.5$ או $x\ge 1.5$`,
          steps: [
            { t: r`$2x-1\ge 2$ או $2x-1\le -2$; עם $\ge$ הקצוות נכללים.`, refs: ['L2.absmore'] },
            { t: r`$x\ge 1.5$ או $x\le -0.5$.`, refs: [] },
          ],
          math: [r`$$2x-1\ge 2\ \text{או}\ 2x-1\le -2$$`, r`$$x\ge 1.5\ \text{או}\ x\le -0.5$$`],
        }],
      },
      {
        id: 'E3089', num: r`7`, prob: r`$|3x-5|<0$`,
        sols: [{
          id: 'E3089.a', kind: 'L2', label: r`לפי ההגדרה`, answer: r`אין פתרון`,
          steps: [
            { t: r`ערך מוחלט הוא תמיד $\ge 0$, ולכן הוא אף פעם לא קטן מאפס. אין פתרון.`, refs: ['L2.absdef'] },
          ],
          math: [r`$$|3x-5|\ge 0\ \forall x$$`, r`$$\text{אין פתרון}$$`],
        }],
      },
      {
        id: 'E3090', num: r`8`, prob: r`$|5x-6|\ge 4$`,
        sols: [{
          id: 'E3090.a', kind: 'L2', label: r`ערך מוחלט גדול — מחוץ`, graph: { x: [-2, 5], marks: [{ from: -Infinity, to: 0.4, label: r`x\le 0.4`, closed: true }, { from: 2, to: Infinity, label: r`x\ge 2`, closed: true }] }, answer: r`$x\le 0.4$ או $x\ge 2$`,
          steps: [
            { t: r`$5x-6\ge 4$ או $5x-6\le -4$.`, refs: ['L2.absmore'] },
            { t: r`$5x\ge 10 \Rightarrow x\ge 2$, או $5x\le 2 \Rightarrow x\le 0.4$.`, refs: [] },
          ],
          math: [r`$$5x-6\ge 4\ \text{או}\ 5x-6\le -4$$`, r`$$x\ge 2\ \text{או}\ x\le 0.4$$`],
        }],
      },
      {
        id: 'E3091', num: r`9`, prob: r`$|3x+1|\ge 10$`,
        sols: [{
          id: 'E3091.a', kind: 'L2', label: r`ערך מוחלט גדול — מחוץ`, graph: { x: [-7, 6], marks: [{ from: -Infinity, to: -3.667, label: r`x\le -3\tfrac23`, closed: true }, { from: 3, to: Infinity, label: r`x\ge 3`, closed: true }] }, answer: r`$x\le -3\tfrac23$ או $x\ge 3$`,
          steps: [
            { t: r`$3x+1\ge 10$ או $3x+1\le -10$.`, refs: ['L2.absmore'] },
            { t: r`$x\ge 3$ או $x\le -\tfrac{11}{3}=-3\tfrac23$.`, refs: [] },
          ],
          math: [r`$$3x+1\ge 10\ \text{או}\ 3x+1\le -10$$`, r`$$x\ge 3\ \text{או}\ x\le -\tfrac{11}{3}$$`],
        }],
      },
      {
        id: 'E3092', num: r`10`, prob: r`$|x-5|\ge 7$`,
        sols: [{
          id: 'E3092.a', kind: 'L2', label: r`ערך מוחלט גדול — מחוץ`, graph: { x: [-5, 15], marks: [{ from: -Infinity, to: -2, label: r`x\le -2`, closed: true }, { from: 12, to: Infinity, label: r`x\ge 12`, closed: true }] }, answer: r`$x\le -2$ או $x\ge 12$`,
          steps: [
            { t: r`$x-5\ge 7$ או $x-5\le -7$, כלומר $x\ge 12$ או $x\le -2$.`, refs: ['L2.absmore'] },
          ],
          math: [r`$$x-5\ge 7\ \text{או}\ x-5\le -7$$`, r`$$x\ge 12\ \text{או}\ x\le -2$$`],
        }],
      },
      {
        id: 'E3093', num: r`11`, prob: r`$|3x-6|>12-x$`,
        sols: [{
          id: 'E3093.a', kind: 'L2', label: r`ערך מוחלט גדול — מחוץ`, graph: { x: [-6, 8], marks: [{ from: -Infinity, to: -3, label: r`x<-3` }, { from: 4.5, to: Infinity, label: r`x>4.5` }] }, answer: r`$x<-3$ או $x>4.5$`,
          steps: [
            { t: r`אותו כלל גם כשבאגף ימין יש ביטוי: $3x-6>12-x$ או $3x-6<-(12-x)$.`, refs: ['L2.absmore'], why: r`אם $12-x$ שלילי, אי־השוויון נכון תמיד — וגם זה יוצא מהפירוק, כי אז כל $x$ מקיים אחד משני התנאים.` },
            { t: r`הראשון: $4x>18 \Rightarrow x>4.5$. השני: $3x-6<x-12 \Rightarrow 2x<-6 \Rightarrow x<-3$.`, refs: [] },
          ],
          math: [r`$$3x-6>12-x\ \text{או}\ 3x-6<x-12$$`, r`$$x>4.5\ \text{או}\ x<-3$$`],
        }],
      },
      {
        id: 'E3094', num: r`12`, prob: r`$15<|10-2x|<20$`,
        sols: [{
          id: 'E3094.a', kind: 'L2', label: r`שני תנאים "וגם"`, graph: { x: [-8, 18], marks: [{ from: -Infinity, to: -2.5, label: r`x<-2.5`, tone: 'a' }, { from: 12.5, to: Infinity, label: r`x>12.5`, tone: 'a' }, { from: -5, to: 15, label: r`-5<x<15`, tone: 'b' }, { from: -5, to: -2.5, label: r`-5<x<-2.5` }, { from: 12.5, to: 15, label: r`12.5<x<15` }] }, answer: r`$-5<x<-2.5$ או $12.5<x<15$`,
          steps: [
            { t: r`"וגם": $|10-2x|>15$ וגם $|10-2x|<20$.`, refs: ['L1.andor'] },
            { t: r`גדול — מחוץ: $10-2x>15 \Rightarrow x<-2.5$, או $10-2x<-15 \Rightarrow x>12.5$.`, refs: ['L2.absmore', 'L1.neg'] },
            { t: r`קטן — בין: $-20<10-2x<20 \Rightarrow -30<-2x<10 \Rightarrow -5<x<15$ (חילוק בשלילי הופך).`, refs: ['L2.absless', 'L1.neg'] },
            { t: r`חיתוך: $-5<x<-2.5$ או $12.5<x<15$.`, refs: ['L1.andor'] },
          ],
          math: [r`$$|10-2x|>15 \;\Rightarrow\; x<-2.5\ \text{או}\ x>12.5$$`, r`$$|10-2x|<20 \;\Rightarrow\; -5<x<15$$`, r`$$-5<x<-2.5\ \text{או}\ 12.5<x<15$$`],
        }],
      },
      {
        id: 'E3095', num: r`13`, prob: r`$2\le|x-5|\le 6$`,
        sols: [{
          id: 'E3095.a', kind: 'L2', label: r`שני תנאים "וגם"`, graph: { x: [-3, 13], marks: [{ from: -Infinity, to: 3, label: r`x\le 3`, tone: 'a', closed: true }, { from: 7, to: Infinity, label: r`x\ge 7`, tone: 'a', closed: true }, { from: -1, to: 11, label: r`-1\le x\le 11`, tone: 'b', closed: true }, { from: -1, to: 3, label: r`-1\le x\le 3`, closed: true }, { from: 7, to: 11, label: r`7\le x\le 11`, closed: true }] }, answer: r`$-1\le x\le 3$ או $7\le x\le 11$`,
          steps: [
            { t: r`$|x-5|\ge 2$: $x\ge 7$ או $x\le 3$.`, refs: ['L2.absmore'] },
            { t: r`$|x-5|\le 6$: $-1\le x\le 11$.`, refs: ['L2.absless'] },
            { t: r`חיתוך: $-1\le x\le 3$ או $7\le x\le 11$.`, refs: ['L1.andor'] },
          ],
          math: [r`$$|x-5|\ge 2 \;\Rightarrow\; x\le 3\ \text{או}\ x\ge 7$$`, r`$$|x-5|\le 6 \;\Rightarrow\; -1\le x\le 11$$`, r`$$-1\le x\le 3\ \text{או}\ 7\le x\le 11$$`],
        }],
      },
      {
        id: 'E3096', num: r`14`, prob: r`$0\le|x-2|\le 2.25$`,
        sols: [{
          id: 'E3096.a', kind: 'L2', label: r`ערך מוחלט קטן — בין`, graph: { x: [-2, 6], marks: [{ from: -0.25, to: 4.25, label: r`-0.25\le x\le 4.25`, closed: true }] }, answer: r`$-0.25\le x\le 4.25$`,
          steps: [
            { t: r`$0\le|x-2|$ נכון תמיד, ולכן נשאר רק $|x-2|\le 2.25$.`, refs: ['L2.absdef'] },
            { t: r`בין: $-2.25\le x-2\le 2.25$, כלומר $-0.25\le x\le 4.25$.`, refs: ['L2.absless'] },
          ],
          math: [r`$$-2.25\le x-2\le 2.25$$`, r`$$-0.25\le x\le 4.25$$`],
        }],
      },
      {
        id: 'E3097', num: r`15`, prob: r`$2<|x-2|<3$`,
        sols: [{
          id: 'E3097.a', kind: 'L2', label: r`שני תנאים "וגם"`, graph: { x: [-3, 7], marks: [{ from: -Infinity, to: 0, label: r`x<0`, tone: 'a' }, { from: 4, to: Infinity, label: r`x>4`, tone: 'a' }, { from: -1, to: 5, label: r`-1<x<5`, tone: 'b' }, { from: -1, to: 0, label: r`-1<x<0` }, { from: 4, to: 5, label: r`4<x<5` }] }, answer: r`$-1<x<0$ או $4<x<5$`,
          steps: [
            { t: r`$|x-2|>2$: $x>4$ או $x<0$.`, refs: ['L2.absmore'] },
            { t: r`$|x-2|<3$: $-1<x<5$.`, refs: ['L2.absless'] },
            { t: r`חיתוך: $-1<x<0$ או $4<x<5$.`, refs: ['L1.andor'] },
          ],
          math: [r`$$|x-2|>2 \;\Rightarrow\; x<0\ \text{או}\ x>4$$`, r`$$|x-2|<3 \;\Rightarrow\; -1<x<5$$`, r`$$-1<x<0\ \text{או}\ 4<x<5$$`],
        }],
      },
      {
        id: 'E3098', num: r`16`, prob: r`$12<|3x-6|\le 21$`,
        sols: [{
          id: 'E3098.a', kind: 'L2', label: r`שני תנאים "וגם"`, graph: { x: [-7, 11], marks: [{ from: -Infinity, to: -2, label: r`x<-2`, tone: 'a' }, { from: 6, to: Infinity, label: r`x>6`, tone: 'a' }, { from: -5, to: 9, label: r`-5\le x\le 9`, tone: 'b', closed: true }, { from: -5, to: -2, label: r`-5\le x<-2` }, { from: 6, to: 9, label: r`6<x\le 9` }] }, answer: r`$-5\le x<-2$ או $6<x\le 9$`,
          steps: [
            { t: r`$|3x-6|>12$: $3x-6>12 \Rightarrow x>6$, או $3x-6<-12 \Rightarrow x<-2$.`, refs: ['L2.absmore'] },
            { t: r`$|3x-6|\le 21$: $-21\le 3x-6\le 21 \Rightarrow -15\le 3x\le 27 \Rightarrow -5\le x\le 9$.`, refs: ['L2.absless'] },
            { t: r`חיתוך: $-5\le x<-2$ או $6<x\le 9$.`, refs: ['L1.andor'] },
          ],
          math: [r`$$|3x-6|>12 \;\Rightarrow\; x<-2\ \text{או}\ x>6$$`, r`$$|3x-6|\le 21 \;\Rightarrow\; -5\le x\le 9$$`, r`$$-5\le x<-2\ \text{או}\ 6<x\le 9$$`],
        }],
      },
      {
        id: 'E3099', num: r`17`, prob: r`$15<|12x-10|\le 20$`,
        sols: [{
          id: 'E3099.a', kind: 'L2', label: r`שני תנאים "וגם"`, graph: { x: [-2, 4], marks: [{ from: -Infinity, to: -0.4167, label: r`x<-\tfrac5{12}`, tone: 'a' }, { from: 2.0833, to: Infinity, label: r`x>2\tfrac1{12}`, tone: 'a' }, { from: -0.8333, to: 2.5, label: r`-\tfrac56\le x\le 2.5`, tone: 'b', closed: true }, { from: -0.8333, to: -0.4167, label: r`-\tfrac56\le x<-\tfrac5{12}` }, { from: 2.0833, to: 2.5, label: r`2\tfrac1{12}<x\le 2.5` }] }, answer: r`$-\tfrac56\le x<-\tfrac5{12}$ או $2\tfrac1{12}<x\le 2.5$`,
          steps: [
            { t: r`$|12x-10|>15$: $12x-10>15 \Rightarrow x>\tfrac{25}{12}=2\tfrac1{12}$, או $12x-10<-15 \Rightarrow x<-\tfrac5{12}$.`, refs: ['L2.absmore'] },
            { t: r`$|12x-10|\le 20$: $-20\le 12x-10\le 20 \Rightarrow -10\le 12x\le 30 \Rightarrow -\tfrac56\le x\le 2.5$.`, refs: ['L2.absless'] },
            { t: r`חיתוך: $-\tfrac56\le x<-\tfrac5{12}$ או $2\tfrac1{12}<x\le 2.5$.`, refs: ['L1.andor'] },
          ],
          math: [r`$$|12x-10|>15 \;\Rightarrow\; x<-\tfrac5{12}\ \text{או}\ x>\tfrac{25}{12}$$`, r`$$|12x-10|\le 20 \;\Rightarrow\; -\tfrac56\le x\le\tfrac52$$`, r`$$-\tfrac56\le x<-\tfrac5{12}\ \text{או}\ \tfrac{25}{12}<x\le\tfrac52$$`],
        }],
      },
      {
        id: 'E3100', num: r`18`, prob: r`$\left\lvert\dfrac{2x-1}{x+3}\right\rvert<1$`,
        sols: [{
          id: 'E3100.a', kind: 'L2', label: r`מנה בתוך ערך מוחלט`, graph: { x: [-5, 6], marks: [{ from: -3, to: 4, label: r`-3<x<4`, tone: 'a' }, { from: -Infinity, to: -3, label: r`x<-3`, tone: 'b' }, { from: -0.667, to: Infinity, label: r`x>-\tfrac23`, tone: 'b' }, { from: -0.667, to: 4, label: r`-\tfrac23<x<4` }] }, answer: r`$-\tfrac23<x<4$`,
          steps: [
            { t: r`תחום הגדרה: $x\ne -3$. קטן — בין: $-1<\dfrac{2x-1}{x+3}<1$, שני אי־שוויונים רציונליים.`, refs: ['L2.absquot', 'L2.absless'] },
            { t: r`ימני: $\dfrac{2x-1}{x+3}-1=\dfrac{x-4}{x+3}<0$, כלומר $(x-4)(x+3)<0$: $-3<x<4$.`, refs: ['L1.rational', 'L1.quadineq'] },
            { t: r`שמאלי: $\dfrac{2x-1}{x+3}+1=\dfrac{3x+2}{x+3}>0$, כלומר $(3x+2)(x+3)>0$: $x<-3$ או $x>-\tfrac23$.`, refs: ['L1.rational', 'L1.quadineq'] },
            { t: r`חיתוך: $-\tfrac23<x<4$.`, refs: ['L1.andor'] },
          ],
          math: [r`$$\frac{x-4}{x+3}<0 \;\Rightarrow\; -3<x<4$$`, r`$$\frac{3x+2}{x+3}>0 \;\Rightarrow\; x<-3\ \text{או}\ x>-\tfrac23$$`, r`$$-\tfrac23<x<4$$`],
        }],
      },
      {
        id: 'E3101', num: r`19`, prob: r`$\left\lvert\dfrac{5x-3}{3x-4}\right\rvert>1$`,
        sols: [{
          id: 'E3101.a', kind: 'L2', label: r`מנה בתוך ערך מוחלט`, graph: { x: [-2, 4], marks: [{ from: -Infinity, to: -0.5, label: r`x<-\tfrac12`, tone: 'a' }, { from: 1.333, to: Infinity, label: r`x>\tfrac43`, tone: 'a' }, { from: 0.875, to: 1.333, label: r`\tfrac78<x<\tfrac43`, tone: 'b' }, { from: -Infinity, to: -0.5, label: r`x<-\tfrac12` }, { from: 0.875, to: Infinity, label: r`x>\tfrac78,\ x\ne\tfrac43` }] }, answer: r`$x<-\tfrac12$ או $x>\tfrac78$, ו־$x\ne\tfrac43$`,
          steps: [
            { t: r`תחום הגדרה: $x\ne\tfrac43$. גדול — מחוץ: $\dfrac{5x-3}{3x-4}>1$ או $\dfrac{5x-3}{3x-4}<-1$.`, refs: ['L2.absquot', 'L2.absmore'] },
            { t: r`ראשון: $\dfrac{5x-3}{3x-4}-1=\dfrac{2x+1}{3x-4}>0$, כלומר $(2x+1)(3x-4)>0$: $x<-\tfrac12$ או $x>\tfrac43$.`, refs: ['L1.rational', 'L1.quadineq'] },
            { t: r`שני: $\dfrac{5x-3}{3x-4}+1=\dfrac{8x-7}{3x-4}<0$, כלומר $(8x-7)(3x-4)<0$: $\tfrac78<x<\tfrac43$.`, refs: ['L1.rational', 'L1.quadineq'] },
            { t: r`איחוד: $x<-\tfrac12$ או $x>\tfrac78$, חוץ מ־$x=\tfrac43$ שאינו בתחום ההגדרה.`, refs: ['L1.andor'] },
          ],
          math: [r`$$\frac{2x+1}{3x-4}>0 \;\Rightarrow\; x<-\tfrac12\ \text{או}\ x>\tfrac43$$`, r`$$\frac{8x-7}{3x-4}<0 \;\Rightarrow\; \tfrac78<x<\tfrac43$$`, r`$$x<-\tfrac12\ \text{או}\ x>\tfrac78,\quad x\ne\tfrac43$$`],
        }],
      },
      {
        id: 'E3102', num: r`20`, prob: r`$5<\left\lvert\dfrac{x+10}{x-10}\right\rvert<6$`,
        sols: [{
          id: 'E3102.a', kind: 'L2', label: r`מנה בתוך ערך מוחלט`, graph: { x: [5, 17], marks: [{ from: 6.667, to: 10, label: r`6\tfrac23<x<10`, tone: 'a' }, { from: 10, to: 15, label: r`10<x<15`, tone: 'a' }, { from: -Infinity, to: 7.143, label: r`x<7\tfrac17`, tone: 'b' }, { from: 14, to: Infinity, label: r`x>14`, tone: 'b' }, { from: 6.667, to: 7.143, label: r`6\tfrac23<x<7\tfrac17` }, { from: 14, to: 15, label: r`14<x<15` }] }, answer: r`$6\tfrac23<x<7\tfrac17$ או $14<x<15$`,
          steps: [
            { t: r`תחום הגדרה: $x\ne 10$. "וגם": $\left\lvert\dfrac{x+10}{x-10}\right\rvert>5$ וגם $\left\lvert\dfrac{x+10}{x-10}\right\rvert<6$.`, refs: ['L1.andor', 'L2.absquot'] },
            { t: r`<b>גדול מ־5 — מחוץ:</b> $\dfrac{x+10}{x-10}>5 \Rightarrow \dfrac{60-4x}{x-10}>0 \Rightarrow 10<x<15$; או $\dfrac{x+10}{x-10}<-5 \Rightarrow \dfrac{6x-40}{x-10}<0 \Rightarrow \tfrac{20}{3}<x<10$.`, refs: ['L2.absmore', 'L1.rational', 'L1.quadineq'] },
            { t: r`<b>קטן מ־6 — בין:</b> $\dfrac{x+10}{x-10}<6 \Rightarrow \dfrac{70-5x}{x-10}<0 \Rightarrow x<10$ או $x>14$; וגם $\dfrac{x+10}{x-10}>-6 \Rightarrow \dfrac{7x-50}{x-10}>0 \Rightarrow x<\tfrac{50}{7}$ או $x>10$. יחד: $x<\tfrac{50}{7}$ או $x>14$.`, refs: ['L2.absless', 'L1.rational', 'L1.quadineq'] },
            { t: r`חיתוך של השניים: $\tfrac{20}{3}<x<\tfrac{50}{7}$ או $14<x<15$.`, refs: ['L1.andor'] },
          ],
          math: [r`$$\left\lvert\tfrac{x+10}{x-10}\right\rvert>5 \;\Rightarrow\; \tfrac{20}{3}<x<10\ \text{או}\ 10<x<15$$`, r`$$\left\lvert\tfrac{x+10}{x-10}\right\rvert<6 \;\Rightarrow\; x<\tfrac{50}{7}\ \text{או}\ x>14$$`, r`$$6\tfrac23<x<7\tfrac17\ \text{או}\ 14<x<15$$`],
        }],
      },
      {
        id: 'E3103', num: r`21`, prob: r`$|x|+|x-2|<4$`,
        sols: [{
          id: 'E3103.a', kind: 'L2', label: r`חלוקה לתחומים`, graph: { x: [-3, 5], marks: [{ from: -1, to: 3, label: r`-1<x<3` }] }, answer: r`$-1<x<3$`,
          steps: [
            { t: r`נקודות האפס: $0$ ו־$2$. שלושה תחומים.`, refs: ['L2.absregions'] },
            { t: r`<b>$x<0$:</b> $-x-(x-2)<4 \Rightarrow -2x<2 \Rightarrow x>-1$. עם התחום: $-1<x<0$.`, refs: ['L2.absdef', 'L1.neg'] },
            { t: r`<b>$0\le x<2$:</b> $x-(x-2)=2<4$ נכון תמיד. כל התחום: $0\le x<2$.`, refs: ['L2.absdef'] },
            { t: r`<b>$x\ge 2$:</b> $x+x-2<4 \Rightarrow x<3$. עם התחום: $2\le x<3$. איחוד: $-1<x<3$.`, refs: ['L2.absdef', 'L1.andor'] },
          ],
          math: [r`$$x<0:\ -2x+2<4 \;\Rightarrow\; -1<x<0$$`, r`$$0\le x<2:\ 2<4\ ✓$$`, r`$$x\ge 2:\ 2x-2<4 \;\Rightarrow\; 2\le x<3$$`, r`$$-1<x<3$$`],
        }],
      },
      {
        id: 'E3104', num: r`22`, prob: r`$|x-1|+|x+3|\ge 10$`,
        sols: [{
          id: 'E3104.a', kind: 'L2', label: r`חלוקה לתחומים`, graph: { x: [-9, 7], marks: [{ from: -Infinity, to: -6, label: r`x\le -6`, closed: true }, { from: 4, to: Infinity, label: r`x\ge 4`, closed: true }] }, answer: r`$x\le -6$ או $x\ge 4$`,
          steps: [
            { t: r`נקודות האפס: $1$ ו־$-3$.`, refs: ['L2.absregions'] },
            { t: r`<b>$x<-3$:</b> $-(x-1)-(x+3)=-2x-2\ge 10 \Rightarrow x\le -6$.`, refs: ['L2.absdef', 'L1.neg'] },
            { t: r`<b>$-3\le x<1$:</b> $-(x-1)+(x+3)=4\ge 10$ — שקר, אין פתרון כאן.`, refs: ['L2.absdef'] },
            { t: r`<b>$x\ge 1$:</b> $x-1+x+3=2x+2\ge 10 \Rightarrow x\ge 4$.`, refs: ['L2.absdef'] },
          ],
          math: [r`$$x<-3:\ -2x-2\ge 10 \;\Rightarrow\; x\le -6$$`, r`$$-3\le x<1:\ 4\ge 10\ ✗$$`, r`$$x\ge 1:\ 2x+2\ge 10 \;\Rightarrow\; x\ge 4$$`, r`$$x\le -6\ \text{או}\ x\ge 4$$`],
        }],
      },
      {
        id: 'E3105', num: r`23`, prob: r`$|x|+|x-2|+|x-4|<5$`,
        sols: [{
          id: 'E3105.a', kind: 'L2', label: r`חלוקה לתחומים`, graph: { x: [-1, 6], marks: [{ from: 1, to: 3, label: r`1<x<3` }] }, answer: r`$1<x<3$`,
          steps: [
            { t: r`נקודות האפס: $0,2,4$ — ארבעה תחומים.`, refs: ['L2.absregions'] },
            { t: r`<b>$x<0$:</b> $-x-(x-2)-(x-4)=-3x+6<5 \Rightarrow x>\tfrac13$ — סותר את התחום.`, refs: ['L2.absdef', 'L1.neg'] },
            { t: r`<b>$0\le x<2$:</b> $x-(x-2)-(x-4)=6-x<5 \Rightarrow x>1$. עם התחום: $1<x<2$.`, refs: ['L2.absdef'] },
            { t: r`<b>$2\le x<4$:</b> $x+(x-2)-(x-4)=x+2<5 \Rightarrow x<3$. עם התחום: $2\le x<3$.`, refs: ['L2.absdef'] },
            { t: r`<b>$x\ge 4$:</b> $3x-6<5 \Rightarrow x<\tfrac{11}{3}$ — סותר. איחוד: $1<x<3$.`, refs: ['L2.absdef', 'L1.andor'] },
          ],
          math: [r`$$x<0:\ -3x+6<5 \;\Rightarrow\; x>\tfrac13\ ✗$$`, r`$$0\le x<2:\ 6-x<5 \;\Rightarrow\; 1<x<2$$`, r`$$2\le x<4:\ x+2<5 \;\Rightarrow\; 2\le x<3$$`, r`$$x\ge 4:\ 3x-6<5 \;\Rightarrow\; x<\tfrac{11}{3}\ ✗$$`, r`$$1<x<3$$`],
        }],
      },
      {
        id: 'E3106', num: r`24`, prob: r`$|2x-10|+|x-2|\ge 8+|x+4|$`,
        sols: [{
          id: 'E3106.a', kind: 'L2', label: r`חלוקה לתחומים`, graph: { x: [-7, 15], marks: [{ from: -Infinity, to: 0, label: r`x\le 0`, closed: true }, { from: 12, to: Infinity, label: r`x\ge 12`, closed: true }] }, answer: r`$x\le 0$ או $x\ge 12$`,
          steps: [
            { t: r`נקודות האפס: $5$, $2$, $-4$ — ארבעה תחומים.`, refs: ['L2.absregions'] },
            { t: r`<b>$x<-4$:</b> $-(2x-10)-(x-2)\ge 8-(x+4) \Rightarrow -3x+12\ge 4-x \Rightarrow -2x\ge -8 \Rightarrow x\le 4$. כל התחום: $x<-4$.`, refs: ['L2.absdef', 'L1.neg'] },
            { t: r`<b>$-4\le x<2$:</b> $-3x+12\ge 8+x+4 \Rightarrow -4x\ge 0 \Rightarrow x\le 0$. עם התחום: $-4\le x\le 0$.`, refs: ['L2.absdef', 'L1.neg'] },
            { t: r`<b>$2\le x<5$:</b> $-(2x-10)+(x-2)=-x+8\ge 12+x \Rightarrow x\le -2$ — סותר.`, refs: ['L2.absdef'] },
            { t: r`<b>$x\ge 5$:</b> $2x-10+x-2\ge 12+x \Rightarrow 2x\ge 24 \Rightarrow x\ge 12$. איחוד: $x\le 0$ או $x\ge 12$.`, refs: ['L2.absdef', 'L1.andor'] },
          ],
          math: [r`$$x<-4:\ -3x+12\ge 4-x \;\Rightarrow\; x\le 4\ ✓$$`, r`$$-4\le x<2:\ -3x+12\ge x+12 \;\Rightarrow\; x\le 0$$`, r`$$2\le x<5:\ -x+8\ge x+12 \;\Rightarrow\; x\le -2\ ✗$$`, r`$$x\ge 5:\ 3x-12\ge x+12 \;\Rightarrow\; x\ge 12$$`, r`$$x\le 0\ \text{או}\ x\ge 12$$`],
        }],
      },
    ],
  },
  {
    id: 'G306',
    lesson: 'L2',
    homework: 'L2',
    title: r`אי־שוויונים עם שורשים`,
    pdf: GENERAL_PDF,
    page: 63,
    ex: [
      {
        id: 'E3107', num: r`1`, prob: r`$\sqrt{x-3}<2$`,
        sols: [{
          id: 'E3107.a', kind: 'L2', label: r`תחום הגדרה + ריבוע`, graph: { x: [0, 10], marks: [{ from: 3, to: Infinity, label: r`x\ge 3`, tone: 'a', closed: true }, { from: -Infinity, to: 7, label: r`x<7`, tone: 'b' }, { from: 3, to: 7, label: r`3\le x<7` }] }, answer: r`$3\le x<7$`,
          steps: [
            { t: r`<b>תחום הגדרה:</b> $x-3\ge 0 \Rightarrow x\ge 3$.`, refs: ['L2.domain'] },
            { t: r`שני האגפים אי־שליליים, מעלים בריבוע: $x-3<4 \Rightarrow x<7$.`, refs: ['L2.square'] },
            { t: r`חיתוך עם תחום ההגדרה: $3\le x<7$.`, refs: ['L1.andor'] },
          ],
          math: [r`$$x\ge 3$$`, r`$$x-3<4 \;\Rightarrow\; x<7$$`, r`$$3\le x<7$$`],
        }],
      },
      {
        id: 'E3108', num: r`2`, prob: r`$\sqrt{x^2-6x+18}<x$`,
        sols: [{
          id: 'E3108.a', kind: 'L2', label: r`אגף ימין חייב להיות חיובי`, graph: { x: [-2, 8], marks: [{ from: 0, to: Infinity, label: r`x>0`, tone: 'a' }, { from: 3, to: Infinity, label: r`x>3`, tone: 'b' }, { from: 3, to: Infinity, label: r`x>3` }] }, answer: r`$x>3$`,
          steps: [
            { t: r`<b>תחום הגדרה:</b> $x^2-6x+18=(x-3)^2+9>0$ תמיד, כל $x$.`, refs: ['L2.domain', 'H.sq'] },
            { t: r`השורש אי־שלילי, ולכן אגף ימין חייב להיות גדול ממנו ממש: $x>0$. רק אז מותר להעלות בריבוע.`, refs: ['L2.square', 'L1.sqrt'], why: r`אם $x\le 0$, אין מספר אי־שלילי שקטן ממנו — אין פתרון שם.` },
            { t: r`ריבוע: $x^2-6x+18<x^2 \Rightarrow -6x<-18 \Rightarrow x>3$. חיתוך עם $x>0$: $x>3$.`, refs: ['L1.neg', 'L1.andor'] },
          ],
          math: [r`$$x>0$$`, r`$$x^2-6x+18<x^2 \;\Rightarrow\; x>3$$`, r`$$x>3$$`],
        }],
      },
      {
        id: 'E3109', num: r`3`, prob: r`$\sqrt{x^2-8x}<3$`,
        sols: [{
          id: 'E3109.a', kind: 'L2', label: r`תחום הגדרה + ריבוע`, graph: { x: [-3, 11], marks: [{ from: -Infinity, to: 0, label: r`x\le 0`, tone: 'a', closed: true }, { from: 8, to: Infinity, label: r`x\ge 8`, tone: 'a', closed: true }, { from: -1, to: 9, label: r`-1<x<9`, tone: 'b' }, { from: -1, to: 0, label: r`-1<x\le 0` }, { from: 8, to: 9, label: r`8\le x<9` }] }, answer: r`$-1<x\le 0$ או $8\le x<9$`,
          steps: [
            { t: r`<b>תחום הגדרה:</b> $x^2-8x\ge 0 \Rightarrow x(x-8)\ge 0 \Rightarrow x\le 0$ או $x\ge 8$.`, refs: ['L2.domain', 'L1.quadineq'] },
            { t: r`שני האגפים אי־שליליים, ריבוע: $x^2-8x<9 \Rightarrow x^2-8x-9<0 \Rightarrow (x-9)(x+1)<0 \Rightarrow -1<x<9$.`, refs: ['L2.square', 'L1.sumprod', 'L1.quadineq'] },
            { t: r`חיתוך עם תחום ההגדרה: $-1<x\le 0$ או $8\le x<9$.`, refs: ['L1.andor'] },
          ],
          math: [r`$$x(x-8)\ge 0 \;\Rightarrow\; x\le 0\ \text{או}\ x\ge 8$$`, r`$$x^2-8x<9 \;\Rightarrow\; -1<x<9$$`, r`$$-1<x\le 0\ \text{או}\ 8\le x<9$$`],
        }],
      },
      {
        id: 'E3110', num: r`4`, prob: r`$\sqrt{x-1}<\sqrt{7-x}$`,
        sols: [{
          id: 'E3110.a', kind: 'L2', label: r`תחום הגדרה + ריבוע`, graph: { x: [-1, 9], marks: [{ from: 1, to: 7, label: r`1\le x\le 7`, tone: 'a', closed: true }, { from: -Infinity, to: 4, label: r`x<4`, tone: 'b' }, { from: 1, to: 4, label: r`1\le x<4` }] }, answer: r`$1\le x<4$`,
          steps: [
            { t: r`<b>תחום הגדרה:</b> $x-1\ge 0$ וגם $7-x\ge 0$, כלומר $1\le x\le 7$.`, refs: ['L2.domain', 'L1.andor'] },
            { t: r`שני השורשים אי־שליליים, ריבוע: $x-1<7-x \Rightarrow 2x<8 \Rightarrow x<4$.`, refs: ['L2.square'] },
            { t: r`חיתוך: $1\le x<4$.`, refs: ['L1.andor'] },
          ],
          math: [r`$$1\le x\le 7$$`, r`$$x-1<7-x \;\Rightarrow\; x<4$$`, r`$$1\le x<4$$`],
        }],
      },
      {
        id: 'E3111', num: r`5`, prob: r`$\sqrt{x-5}+1\ge\sqrt{x-2}$`,
        sols: [{
          id: 'E3111.a', kind: 'L2', label: r`תחום הגדרה + ריבוע`, graph: { x: [3, 11], marks: [{ from: 5, to: Infinity, label: r`x\ge 5`, tone: 'a', closed: true }, { from: 6, to: Infinity, label: r`x\ge 6`, tone: 'b', closed: true }, { from: 6, to: Infinity, label: r`x\ge 6`, closed: true }] }, answer: r`$x\ge 6$`,
          steps: [
            { t: r`<b>תחום הגדרה:</b> $x\ge 5$ וגם $x\ge 2$, כלומר $x\ge 5$.`, refs: ['L2.domain', 'L1.andor'] },
            { t: r`שני האגפים אי־שליליים, ריבוע: $x-5+2\sqrt{x-5}+1\ge x-2 \Rightarrow 2\sqrt{x-5}\ge 2 \Rightarrow \sqrt{x-5}\ge 1$.`, refs: ['L2.square', 'H.sq'] },
            { t: r`שוב ריבוע (שני האגפים אי־שליליים): $x-5\ge 1 \Rightarrow x\ge 6$. זה בתוך תחום ההגדרה.`, refs: ['L2.square'] },
          ],
          math: [r`$$x\ge 5$$`, r`$$x-4+2\sqrt{x-5}\ge x-2 \;\Rightarrow\; \sqrt{x-5}\ge 1$$`, r`$$x-5\ge 1 \;\Rightarrow\; x\ge 6$$`],
        }],
      },
      {
        id: 'E3112', num: r`6`, prob: r`$\sqrt{1-2x}+2\ge\sqrt{9-2x}$`,
        sols: [{
          id: 'E3112.a', kind: 'L2', label: r`תחום הגדרה + ריבוע`, graph: { x: [-4, 2], marks: [{ from: -Infinity, to: 0.5, label: r`x\le\tfrac12`, tone: 'a', closed: true }, { from: -Infinity, to: 0, label: r`x\le 0`, tone: 'b', closed: true }, { from: -Infinity, to: 0, label: r`x\le 0`, closed: true }] }, answer: r`$x\le 0$`,
          steps: [
            { t: r`<b>תחום הגדרה:</b> $1-2x\ge 0 \Rightarrow x\le\tfrac12$, וגם $9-2x\ge 0 \Rightarrow x\le 4.5$. יחד: $x\le\tfrac12$.`, refs: ['L2.domain', 'L1.neg', 'L1.andor'] },
            { t: r`ריבוע (שני האגפים אי־שליליים): $1-2x+4\sqrt{1-2x}+4\ge 9-2x \Rightarrow 4\sqrt{1-2x}\ge 4 \Rightarrow \sqrt{1-2x}\ge 1$.`, refs: ['L2.square', 'H.sq'] },
            { t: r`שוב ריבוע: $1-2x\ge 1 \Rightarrow -2x\ge 0 \Rightarrow x\le 0$. בתוך תחום ההגדרה.`, refs: ['L2.square', 'L1.neg'] },
          ],
          math: [r`$$x\le\tfrac12$$`, r`$$5-2x+4\sqrt{1-2x}\ge 9-2x \;\Rightarrow\; \sqrt{1-2x}\ge 1$$`, r`$$1-2x\ge 1 \;\Rightarrow\; x\le 0$$`],
        }],
      },
      {
        id: 'E3113', num: r`7`, prob: r`$\sqrt{2x-8}\ge\sqrt{10-x}$`,
        sols: [{
          id: 'E3113.a', kind: 'L2', label: r`תחום הגדרה + ריבוע`, graph: { x: [2, 12], marks: [{ from: 4, to: 10, label: r`4\le x\le 10`, tone: 'a', closed: true }, { from: 6, to: Infinity, label: r`x\ge 6`, tone: 'b', closed: true }, { from: 6, to: 10, label: r`6\le x\le 10`, closed: true }] }, answer: r`$6\le x\le 10$`,
          steps: [
            { t: r`<b>תחום הגדרה:</b> $2x-8\ge 0 \Rightarrow x\ge 4$, וגם $10-x\ge 0 \Rightarrow x\le 10$.`, refs: ['L2.domain', 'L1.andor'] },
            { t: r`ריבוע: $2x-8\ge 10-x \Rightarrow 3x\ge 18 \Rightarrow x\ge 6$.`, refs: ['L2.square'] },
            { t: r`חיתוך: $6\le x\le 10$.`, refs: ['L1.andor'] },
          ],
          math: [r`$$4\le x\le 10$$`, r`$$2x-8\ge 10-x \;\Rightarrow\; x\ge 6$$`, r`$$6\le x\le 10$$`],
        }],
      },
      {
        id: 'E3114', num: r`8`, prob: r`$\sqrt{x^2-2x+10}>x-4$`,
        sols: [{
          id: 'E3114.a', kind: 'L2', label: r`חלוקה למקרים לפי סימן`, graph: { x: [-2, 8], marks: [{ from: -Infinity, to: 4, label: r`x<4`, tone: 'a' }, { from: 4, to: Infinity, label: r`x\ge 4`, tone: 'b', closed: true }, { from: -Infinity, to: Infinity, label: r`x\in\mathbb R` }] }, answer: r`כל $x$`,
          steps: [
            { t: r`<b>תחום הגדרה:</b> $x^2-2x+10=(x-1)^2+9>0$ תמיד.`, refs: ['L2.domain', 'H.sq'] },
            { t: r`<b>אגף ימין שלילי</b> ($x<4$): שורש אי־שלילי תמיד גדול ממספר שלילי — כל $x<4$ פתרון.`, refs: ['L2.cases', 'L1.sqrt'] },
            { t: r`<b>אגף ימין אי־שלילי</b> ($x\ge 4$): ריבוע: $x^2-2x+10>x^2-8x+16 \Rightarrow 6x>6 \Rightarrow x>1$. כל $x\ge 4$ מקיים זאת.`, refs: ['L2.cases', 'L2.square', 'H.sq'] },
            { t: r`איחוד: כל $x$.`, refs: ['L1.andor'] },
          ],
          math: [r`$$x<4:\ \sqrt{\ }\ge 0>x-4\ ✓$$`, r`$$x\ge 4:\ x^2-2x+10>x^2-8x+16 \;\Rightarrow\; x>1\ ✓$$`, r`$$x\in\mathbb R$$`],
        }],
      },
      {
        id: 'E3115', num: r`9`, prob: r`$\sqrt{x+3}+\sqrt{x}>3$`,
        sols: [{
          id: 'E3115.a', kind: 'L2', label: r`ריבוע פעמיים`, graph: { x: [-2, 6], marks: [{ from: 0, to: Infinity, label: r`x\ge 0`, tone: 'a', closed: true }, { from: 1, to: Infinity, label: r`x>1`, tone: 'b' }, { from: 1, to: Infinity, label: r`x>1` }] }, answer: r`$x>1$`,
          steps: [
            { t: r`<b>תחום הגדרה:</b> $x\ge 0$ (ואז גם $x+3\ge 0$).`, refs: ['L2.domain'] },
            { t: r`שני האגפים חיוביים, ריבוע: $x+3+2\sqrt{x(x+3)}+x>9 \Rightarrow 2\sqrt{x^2+3x}>6-2x \Rightarrow \sqrt{x^2+3x}>3-x$.`, refs: ['L2.square', 'H.sq'] },
            { t: r`<b>$x>3$:</b> אגף ימין שלילי, מתקיים תמיד. <b>$0\le x\le 3$:</b> ריבוע: $x^2+3x>9-6x+x^2 \Rightarrow 9x>9 \Rightarrow x>1$, כלומר $1<x\le 3$.`, refs: ['L2.cases', 'L2.square'] },
            { t: r`איחוד: $x>1$.`, refs: ['L1.andor'], why: r`בדיקה: $x=1$ נותן $2+1=3$, לא גדול מ־3 ✗; $x=2$ נותן $\sqrt5+\sqrt2\approx 3.65>3$ ✓.` },
          ],
          math: [r`$$x\ge 0$$`, r`$$2x+3+2\sqrt{x^2+3x}>9 \;\Rightarrow\; \sqrt{x^2+3x}>3-x$$`, r`$$x>3\ ✓;\quad 0\le x\le 3:\ 9x>9 \;\Rightarrow\; x>1$$`, r`$$x>1$$`],
        }],
      },
    ],
  },
];

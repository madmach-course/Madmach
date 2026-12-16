import type { ExerciseGroup, Solution } from '../../types';
import { CH2, r, st, sol, ex, setTable } from './_shared';

/*
 * The practice of lecture 6, as in-lesson exercises (no `homework`). There are no slides for lecture 6 (see lessons/L6.ts): these
 * are the two exercises worked in class in the student's notes, both also in the booklet: the intervals exercise of printed page 95
 * (PDF 10) and "הוכח או הפרך" A\(B∪C)=(A\B)∩(A\C), the booklet's example on printed 98–99 (PDF 13–14), solved in class in all three
 * ways. Ids: lecture N owns E(20000+100N)+ / G(2000+10N)+, so lecture 6 is E20600–E20699, G2060–G2069.
 */

const named = (s: Solution, label: string): Solution => ({ ...s, label });
const ABC = ['A', 'B', 'C'];

export const lecture6: ExerciseGroup[] = [
  {
    id: 'G2060', lesson: 'L6', title: 'הרצאה 6: פעולות על קטעים', pdf: CH2, page: 10,
    ex: [
      ex('E20600', '1', r`<p>נתון $A=(-7,3]$, $B=[1,5)$ (ו־$U=\mathbb R$). חשבו את $A\cup B$, $A\cap B$, $A\setminus B$, $B\setminus A$, $A\Delta B$, $\overline{A}$, $\overline{B}$.</p>`, {
        ...sol('E20600', 'L6', r`$A\cup B=(-7,5)$, $A\cap B=[1,3]$, $A\setminus B=(-7,1)$, $B\setminus A=(3,5)$, $A\Delta B=(-7,1)\cup(3,5)$, $\overline{A}=(-\infty,-7]\cup(3,\infty)$, $\overline{B}=(-\infty,1)\cup[5,\infty)$`, [
          st(r`משרטטים את $A$ ואת $B$ זה מעל זה: $A$ מ־$-7$ (פתוח) עד $3$ (סגור), $B$ מ־$1$ (סגור) עד $5$ (פתוח).`, ['L6.intervals', 'L6.interval-ops']),
          st(r`$A\cup B$: מכוסה מ־$-7$ עד $5$. $-7\notin A$, $-7\notin B$, ולכן פתוח; $5\notin B$, $5\notin A$, ולכן פתוח: $(-7,5)$.`, ['L6.ops', 'L6.interval-ops']),
          st(r`$A\cap B$: החפיפה, מ־$1$ עד $3$. $1\in A$ ו־$1\in B$; $3\in A$ ו־$3\in B$. שני הקצוות סגורים: $[1,3]$.`, ['L6.ops', 'L6.interval-ops']),
          st(r`$A\setminus B$: החלק של $A$ שמתחת לו אין $B$, מ־$-7$ עד $1$. $1\in B$, ולכן $1$ יוצא: $(-7,1)$. &nbsp; $B\setminus A$: מ־$3$ עד $5$; $3\in A$, ולכן $3$ יוצא: $(3,5)$.`, ['L6.ops', 'L6.interval-ops'], r`הקצה הסגור של $B$ ב־$1$ הופך לקצה פתוח של $A\setminus B$, והקצה הסגור של $A$ ב־$3$ הופך לקצה פתוח של $B\setminus A$.`),
          st(r`$A\Delta B=(A\setminus B)\cup(B\setminus A)=(-7,1)\cup(3,5)$.`, ['L6.ops', 'H.set-8-1']),
          st(r`$\overline{A}=\mathbb R\setminus A$: כל מה שמשמאל ל־$-7$, כולל $-7$ (שאינו ב־$A$), וכל מה שמימין ל־$3$, בלי $3$: $(-\infty,-7]\cup(3,\infty)$. באותו אופן $\overline{B}=(-\infty,1)\cup[5,\infty)$.`, ['L6.complement', 'L6.interval-ops']),
        ], [
          r`$A=(-7,3],\ B=[1,5)$`,
          r`$A\cup B=(-7,5)$`, r`$A\cap B=[1,3]$`, r`$A\setminus B=(-7,1)$`, r`$B\setminus A=(3,5)$`,
          r`$A\Delta B=(-7,1)\cup(3,5)$`, r`$\overline{A}=(-\infty,-7]\cup(3,\infty)$`, r`$\overline{B}=(-\infty,1)\cup[5,\infty)$`,
        ]),
        graph: { x: [-9, 7], marks: [
          { from: -7, to: 3, label: r`A=(-7,3]`, tone: 'a', closed: 'to' },
          { from: 1, to: 5, label: r`B=[1,5)`, tone: 'b', closed: 'from' },
          { from: 1, to: 3, label: r`A\cap B`, tone: 'in', closed: true },
        ] },
      }),
    ],
  },
  {
    id: 'G2061', lesson: 'L6', title: 'הרצאה 6: הוכח או הפרך זהות', pdf: CH2, page: 13,
    ex: [
      ex('E20601', '2', r`<p>הוכיחו או הפריכו: לכל $A$, $B$, $C$ החלקיות לקבוצה אוניברסלית $U$,</p>$$A\setminus(B\cup C)=(A\setminus B)\cap(A\setminus C)$$<p>(בשיעור נפתר בשלוש דרכים: טבלת שייכות, חוקי תורת הקבוצות, ולפי ההגדרה איבר איבר.)</p>`,
        named(sol('E20601', 'L6', r`נכון`, [
          st(r`בונים טבלת שייכות ל־$A$, $B$, $C$ (8 שורות), עם עמודות עזר לכל ביטוי:${setTable(ABC, [[r`B\cup C`, e => e.B || e.C], [r`A\setminus(B\cup C)`, e => e.A && !(e.B || e.C)], [r`A\setminus B`, e => e.A && !e.B], [r`A\setminus C`, e => e.A && !e.C], [r`(A\setminus B)\cap(A\setminus C)`, e => e.A && !e.B && e.A && !e.C]])}`, ['L6.member-table', 'L6.ops']),
          st(r`העמודה של $A\setminus(B\cup C)$ והעמודה של $(A\setminus B)\cap(A\setminus C)$ זהות: 1 רק בשורה $A=1,B=0,C=0$. לכן הקבוצות שוות לכל $A,B,C$.`, ['L6.member-table'], r`הטבלה עוברת על כל סוגי האיברים האפשריים, ולכן היא הוכחה (בניגוד לציור Venn).`),
        ], [r`\text{עמודה }A\setminus(B\cup C):\ 0,0,0,1,0,0,0,0`, r`\text{עמודה }(A\setminus B)\cap(A\setminus C):\ 0,0,0,1,0,0,0,0`, r`\text{זהות}\Rightarrow A\setminus(B\cup C)=(A\setminus B)\cap(A\setminus C)`].map(m => `$${m}$`), 'a'), r`בטבלת שייכות`),
        named(sol('E20601', 'L6', r`נכון`, [
          st(r`צד שמאל: $A\setminus(B\cup C)\overset{6.3}{=}A\cap\overline{B\cup C}\overset{7.1}{=}A\cap(\overline{B}\cap\overline{C})=A\cap\overline{B}\cap\overline{C}$.`, ['L6.laws', 'H.set-6-3', 'H.set-7-1', 'H.set-2-2'], r`הסוגריים יורדים לפי חוק הקיבוץ בחיתוך (2.2).`),
          st(r`צד ימין: $(A\setminus B)\cap(A\setminus C)\overset{6.3}{=}(A\cap\overline{B})\cap(A\cap\overline{C})\overset{2.2}{=}A\cap A\cap\overline{B}\cap\overline{C}\overset{2.1}{=}A\cap\overline{B}\cap\overline{C}$.`, ['L6.laws', 'H.set-6-3', 'H.set-2-2', 'H.set-2-1'], r`2.2 מרשה לסדר מחדש ולהוריד סוגריים בחיתוך; $A\cap A=A$ הוא 2.1.`),
          st(r`שני הצדדים שווים ל־$A\cap\overline{B}\cap\overline{C}$, ולכן הם שווים.`, ['L6.laws']),
        ], [
          r`$A\setminus(B\cup C)\overset{6.3}{=}A\cap\overline{B\cup C}\overset{7.1}{=}A\cap\overline{B}\cap\overline{C}$`,
          r`$(A\setminus B)\cap(A\setminus C)\overset{6.3}{=}(A\cap\overline{B})\cap(A\cap\overline{C})\overset{2.2}{=}A\cap A\cap\overline{B}\cap\overline{C}\overset{2.1}{=}A\cap\overline{B}\cap\overline{C}$`,
          r`$\Rightarrow A\setminus(B\cup C)=(A\setminus B)\cap(A\setminus C)$`,
        ], 'b'), r`בחוקי תורת הקבוצות`),
        named(sol('E20601', 'L6', r`נכון`, [
          st(r`צריך להוכיח $\forall x:x\in A\setminus(B\cup C)\leftrightarrow x\in(A\setminus B)\cap(A\setminus C)$. יהי $x\in U$ כלשהו.`, ['L6.elementwise']),
          st(r`$x\in A\setminus(B\cup C)\Leftrightarrow x\in A\land x\notin B\cup C\Leftrightarrow x\in A\land\neg(x\in B\lor x\in C)$ (הגדרת $\setminus$, סימון $\notin$, הגדרת $\cup$).`, ['L6.ops', 'L6.elementwise']),
          st(r`$\overset{D.M}{\Leftrightarrow}x\in A\land x\notin B\land x\notin C$.`, ['H.dm']),
          st(r`$\Leftrightarrow(x\in A\land x\notin B)\land(x\in A\land x\notin C)$: מכפילים את $x\in A$ ($p\equiv p\land p$) ומסדרים בחילוף ובקיבוץ.`, ['H.idempotent', 'H.commut', 'H.assoc'], r`אותו $x\in A$ צריך להופיע בשני הסוגריים, אחד לכל הפרש, ולכן כותבים אותו פעמיים.`),
          st(r`$\Leftrightarrow x\in A\setminus B\land x\in A\setminus C\Leftrightarrow x\in(A\setminus B)\cap(A\setminus C)$ (הגדרת $\setminus$, הגדרת $\cap$). $\square$`, ['L6.ops']),
        ], [
          r`$x\in A\setminus(B\cup C)\Leftrightarrow x\in A\land\neg(x\in B\lor x\in C)$`,
          r`$\overset{D.M}{\Leftrightarrow}x\in A\land x\notin B\land x\notin C$`,
          r`$\Leftrightarrow(x\in A\land x\notin B)\land(x\in A\land x\notin C)$`,
          r`$\Leftrightarrow x\in A\setminus B\land x\in A\setminus C\Leftrightarrow x\in(A\setminus B)\cap(A\setminus C)$`,
        ], 'c'), r`לפי ההגדרה, איבר איבר`),
      ),
    ],
  },
];

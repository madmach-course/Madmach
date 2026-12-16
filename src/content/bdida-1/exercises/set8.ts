import type { ExerciseGroup, Graph, Solution } from '../../types';
import { CH2, r, st, sol, ex, setTable } from './_shared';

/*
 * Booklet chapter 2, "מבוא לתורת הקבוצות – תרגיל בית מס' 8" (printed 115, PDF 30), assigned at lesson 6: "בשאלות 1, 2, 3, 5 יש
 * לענות על הסעיפים האי־זוגיים בלבד". Question 1's parts are I–III (א–ד only define the sets): I and III. Question 2: א, ג.
 * Question 3: א, ג, ה. Question 5: א, ג. The course's posted solution to set 8 is on Moodle and not in the repo yet: answers are ours,
 * checked by membership tables. Ids: E7000–E7999, G700–G799.
 */

const named = (s: Solution, label: string): Solution => ({ ...s, label });
const ABC = ['A', 'B', 'C'];

const Q1 = r`<p>נתונות 4 קבוצות:</p><p>א. קבוצה אוניברסלית: $U:=\{1,3,5,7,\dots,21\}$ &nbsp; ב. $A:=\{x:2x+7=13\}$ &nbsp; ג. $B:=\{x:x<15\}$ &nbsp; ד. $C:=\{x:x\le18\land3\mid x\}$ (תזכורת: $3\mid x$ אם"ם $\exists k\in\mathbb Z:x=3k$).</p><p>רשמו <u>במפורש</u> את איברי כל אחת מהקבוצות הבאות:</p>`;
const Q2 = r`<p>נתונות 2 קבוצות: $A$, $B$. חשבו את $A\cup B$, $A\cap B$, $A\setminus B$, $A\Delta B$, $\overline{A}$, $\overline{B}$, כאשר:</p>`;
const Q3 = r`<p>הוכיחו/הפריכו את הטענה הבאה, בהתאם למגבלה הרשומה לידה (אם ישנה):</p>`;
const Q5 = r`<p>הוכיחו, <u>שלא באמצעות טבלת אמת</u>, כי:</p>`;

/** The first steps of question 1: the four sets written out. */
const listSets = [
  st(r`$U$ הם המספרים האי־זוגיים מ־$1$ עד $21$: $U=\{1,3,5,7,9,11,13,15,17,19,21\}$. כל קבוצה שמוגדרת בתנאי מכילה רק איברים של $U$.`, ['L6.complement']),
  st(r`$A$: $2x+7=13\Leftrightarrow x=3$, ו־$3\in U$, ולכן $A=\{3\}$. &nbsp; $B$: איברי $U$ הקטנים מ־$15$, $B=\{1,3,5,7,9,11,13\}$. &nbsp; $C$: איברי $U$ שהם לכל היותר $18$ ומתחלקים ב־$3$, $C=\{3,9,15\}$.`, ['L6.complement'], r`$6$, $12$ ו־$18$ מתחלקים ב־$3$, אבל הם זוגיים ולכן אינם ב־$U$.`),
];
const listMath = [r`$U=\{1,3,5,\dots,21\}$`, r`$A=\{3\},\ B=\{1,3,5,7,9,11,13\},\ C=\{3,9,15\}$`];

/** Two intervals on stacked lines, the drawing question 2 is read from. */
const two = (x: [number, number], a: Graph['marks'], ): Graph => ({ x, marks: a });

export const set8: ExerciseGroup[] = [
  {
    id: 'G700', lesson: 'L6', homework: 'L6', title: 'תרגיל בית 8, שאלה 1: רישום מפורש של קבוצות', pdf: CH2, page: 30,
    ex: [
      ex('E7000', '1 (I)', r`${Q1}<p>I &nbsp; $\overline{A}$, $\overline{B}$, $\overline{C}$</p>`, sol('E7000', 'L6', r`$\overline{A}=\{1,5,7,9,11,13,15,17,19,21\}$, $\overline{B}=\{15,17,19,21\}$, $\overline{C}=\{1,5,7,11,13,17,19,21\}$`, [
        ...listSets,
        st(r`המשלים הוא $U$ פחות הקבוצה: מ־$U$ מוחקים את $3$ ל־$\overline{A}$, את $1,\dots,13$ ל־$\overline{B}$, ואת $3,9,15$ ל־$\overline{C}$.`, ['L6.complement', 'H.set-6-1']),
      ], [...listMath, r`$\overline{A}=U\setminus A=\{1,5,7,9,11,13,15,17,19,21\}$`, r`$\overline{B}=U\setminus B=\{15,17,19,21\}$`, r`$\overline{C}=U\setminus C=\{1,5,7,11,13,17,19,21\}$`])),
      ex('E7001', '1 (III)', r`${Q1}<p>III &nbsp; $\overline{A\Delta B}\cap C$</p>`, sol('E7001', 'L6', r`$\overline{A\Delta B}\cap C=\{3,15\}$`, [
        ...listSets,
        st(r`$A\Delta B=(A\setminus B)\cup(B\setminus A)$. כאן $A=\{3\}\subseteq B$, ולכן $A\setminus B=\varnothing$ ו־$A\Delta B=B\setminus A=\{1,5,7,9,11,13\}$.`, ['L6.ops', 'H.set-8-1']),
        st(r`המשלים ב־$U$: $\overline{A\Delta B}=\{3,15,17,19,21\}$.`, ['L6.complement']),
        st(r`חותכים עם $C=\{3,9,15\}$: $3$ ו־$15$ בשתיהן; $9$ ב־$A\Delta B$, ולכן לא במשלים. התוצאה $\{3,15\}$.`, ['L6.ops'], r`המשלים כאן הוא רק על $A\Delta B$ (הקו העליון לא נמשך מעל $C$), ולכן קודם משלימים ורק אחר כך חותכים.`),
      ], [...listMath, r`$A\Delta B=(A\setminus B)\cup(B\setminus A)=\varnothing\cup\{1,5,7,9,11,13\}$`, r`$\overline{A\Delta B}=\{3,15,17,19,21\}$`, r`$\overline{A\Delta B}\cap C=\{3,15,17,19,21\}\cap\{3,9,15\}=\{3,15\}$`])),
    ],
  },
  {
    id: 'G701', lesson: 'L6', homework: 'L6', title: 'תרגיל בית 8, שאלה 2: פעולות על קטעים', pdf: CH2, page: 30,
    ex: [
      ex('E7002', '2א', r`${Q2}<p>א. $A:=[-2,5)$, $B:=(0,6]$</p>`, {
        ...sol('E7002', 'L6', r`$A\cup B=[-2,6]$, $A\cap B=(0,5)$, $A\setminus B=[-2,0]$, $A\Delta B=[-2,0]\cup[5,6]$, $\overline{A}=(-\infty,-2)\cup[5,\infty)$, $\overline{B}=(-\infty,0]\cup(6,\infty)$`, [
          st(r`משרטטים: $A$ מ־$-2$ (סגור) עד $5$ (פתוח), $B$ מ־$0$ (פתוח) עד $6$ (סגור).`, ['L6.intervals', 'L6.interval-ops']),
          st(r`$A\cup B=[-2,6]$: $-2\in A$ ו־$6\in B$, שני הקצוות סגורים. &nbsp; $A\cap B=(0,5)$: $0\notin B$ ו־$5\notin A$, שניהם פתוחים.`, ['L6.ops', 'L6.interval-ops']),
          st(r`$A\setminus B$: החלק של $A$ שאין מעליו $B$, מ־$-2$ עד $0$. $0\in A$ ו־$0\notin B$, ולכן $0$ נשאר: $[-2,0]$.`, ['L6.ops', 'L6.interval-ops'], r`הקצה הפתוח של $B$ ב־$0$ הופך לקצה סגור של $A\setminus B$.`),
          st(r`$B\setminus A=[5,6]$ ($5\notin A$, $6\in B$), ולכן $A\Delta B=(A\setminus B)\cup(B\setminus A)=[-2,0]\cup[5,6]$.`, ['L6.ops', 'H.set-8-1']),
          st(r`$\overline{A}=\mathbb R\setminus[-2,5)=(-\infty,-2)\cup[5,\infty)$ ו־$\overline{B}=\mathbb R\setminus(0,6]=(-\infty,0]\cup(6,\infty)$: כל קצה מתהפך.`, ['L6.complement', 'L6.interval-ops']),
        ], [r`$A=[-2,5),\ B=(0,6]$`, r`$A\cup B=[-2,6]$`, r`$A\cap B=(0,5)$`, r`$A\setminus B=[-2,0]$`, r`$A\Delta B=[-2,0]\cup[5,6]$`, r`$\overline{A}=(-\infty,-2)\cup[5,\infty)$`, r`$\overline{B}=(-\infty,0]\cup(6,\infty)$`]),
        graph: two([-4, 8], [
          { from: -2, to: 5, label: r`A=[-2,5)`, tone: 'a', closed: 'from' },
          { from: 0, to: 6, label: r`B=(0,6]`, tone: 'b', closed: 'to' },
          { from: 0, to: 5, label: r`A\cap B`, tone: 'in' },
        ]),
      }),
      ex('E7003', '2ג', r`${Q2}<p>ג. $A:=[-7,7]$, $B:=(-3,3)$</p>`, {
        ...sol('E7003', 'L6', r`$A\cup B=[-7,7]$, $A\cap B=(-3,3)$, $A\setminus B=[-7,-3]\cup[3,7]$, $A\Delta B=[-7,-3]\cup[3,7]$, $\overline{A}=(-\infty,-7)\cup(7,\infty)$, $\overline{B}=(-\infty,-3]\cup[3,\infty)$`, [
          st(r`משרטטים: $B=(-3,3)$ יושב כולו בתוך $A=[-7,7]$, כלומר $B\subseteq A$.`, ['L6.intervals', 'L6.interval-ops']),
          st(r`לכן $A\cup B=A=[-7,7]$ ו־$A\cap B=B=(-3,3)$.`, ['L6.ops', 'H.set-1-4', 'H.set-2-4'], r`1.4 ו־2.4: אם $B\subseteq A$ אז $A\cup B=A$ ו־$A\cap B=B$ (בחילוף).`),
          st(r`$A\setminus B$: מ־$A$ מוציאים את $(-3,3)$; $-3$ ו־$3$ לא ב־$B$, ולכן נשארים: $[-7,-3]\cup[3,7]$.`, ['L6.ops', 'L6.interval-ops']),
          st(r`$B\setminus A=\varnothing$ (כי $B\subseteq A$), ולכן $A\Delta B=A\setminus B=[-7,-3]\cup[3,7]$.`, ['L6.ops', 'H.set-8-1', 'H.set-6-4', 'H.set-1-1']),
          st(r`$\overline{A}=(-\infty,-7)\cup(7,\infty)$ ו־$\overline{B}=(-\infty,-3]\cup[3,\infty)$.`, ['L6.complement', 'L6.interval-ops']),
        ], [r`$A=[-7,7],\ B=(-3,3)\subseteq A$`, r`$A\cup B=[-7,7]$`, r`$A\cap B=(-3,3)$`, r`$A\setminus B=[-7,-3]\cup[3,7]$`, r`$A\Delta B=(A\setminus B)\cup\varnothing=[-7,-3]\cup[3,7]$`, r`$\overline{A}=(-\infty,-7)\cup(7,\infty)$`, r`$\overline{B}=(-\infty,-3]\cup[3,\infty)$`]),
        graph: two([-9, 9], [
          { from: -7, to: 7, label: r`A=[-7,7]`, tone: 'a', closed: true },
          { from: -3, to: 3, label: r`B=(-3,3)`, tone: 'b' },
        ]),
      }),
    ],
  },
  {
    id: 'G702', lesson: 'L6', homework: 'L6', title: 'תרגיל בית 8, שאלה 3: הוכחה או הפרכה של טענות', pdf: CH2, page: 30,
    ex: [
      ex('E7004', '3א', r`${Q3}<p>א. $\forall A,B,C:(A\cup B)\cap C\subseteq A\setminus B\to(A\setminus C)\cap B=\varnothing$ &nbsp; (באמצעות טבלת אמת)</p>`, sol('E7004', 'L6', r`לא נכונה: $A=B=\{1\}$, $C=\varnothing$.`, [
        st(r`הטענה היא $p\to q$ עם $p$: "$(A\cup B)\cap C\subseteq A\setminus B$" ו־$q$: "$(A\setminus C)\cap B=\varnothing$". בונים טבלה מעורבת:${setTable(ABC, [
          [r`(A\cup B)\cap C`, e => (e.A || e.B) && e.C],
          [r`A\setminus B`, e => e.A && !e.B],
          [r`p`, e => !((e.A || e.B) && e.C) || (e.A && !e.B), 'tf'],
          [r`(A\setminus C)\cap B`, e => e.A && !e.C && e.B],
          [r`q`, e => !(e.A && !e.C && e.B), 'tf'],
          [r`p\to q`, e => !(!((e.A || e.B) && e.C) || (e.A && !e.B)) || !(e.A && !e.C && e.B), 'tf'],
        ])}`, ['L6.mixed-table', 'L6.ops']),
        st(r`בשורה $A=1$, $B=1$, $C=0$: $(A\cup B)\cap C$ הוא 0, ולכן ההכלה $p$ היא $T$; אבל $(A\setminus C)\cap B$ הוא 1, ולכן $q$ היא $F$. $p\to q$ הוא $F$.`, ['L6.mixed-table']),
        st(r`מהשורה בונים דוגמה נגדית: $U=\{1\}$, $A=B=\{1\}$, $C=\varnothing$. אז $(A\cup B)\cap C=\varnothing\subseteq A\setminus B=\varnothing$, אבל $(A\setminus C)\cap B=\{1\}\cap\{1\}=\{1\}\ne\varnothing$.`, ['L6.row-counterexample']),
      ], [r`\text{שורה }A=1,B=1,C=0:\ p\equiv T,\ q\equiv F\Rightarrow p\to q\equiv F`, r`A=B=\{1\},\ C=\varnothing:\ (A\cup B)\cap C=\varnothing\subseteq A\setminus B`, r`(A\setminus C)\cap B=\{1\}\ne\varnothing\Rightarrow\text{הטענה לא נכונה}`].map(m => `$${m}$`))),
      ex('E7005', '3ג', r`${Q3}<p>ג. $\forall A,B,C:A\setminus B=A\setminus C\leftrightarrow B=C$ &nbsp; (באמצעות וללא טבלת אמת)</p>`,
        named(sol('E7005', 'L6', r`לא נכונה: $A=\varnothing$, $B=\{1\}$, $C=\varnothing$ (הכיוון $\Leftarrow$ נכון, הכיוון $\Rightarrow$ לא).`, [
          st(r`$p$: "$A\setminus B=A\setminus C$", $q$: "$B=C$". טבלה מעורבת:${setTable(ABC, [
            [r`A\setminus B`, e => e.A && !e.B],
            [r`A\setminus C`, e => e.A && !e.C],
            [r`p`, e => (e.A && !e.B) === (e.A && !e.C), 'tf'],
            [r`q`, e => e.B === e.C, 'tf'],
            [r`p\leftrightarrow q`, e => ((e.A && !e.B) === (e.A && !e.C)) === (e.B === e.C), 'tf'],
          ])}`, ['L6.mixed-table', 'L6.ops']),
          st(r`העמודות $p$ ו־$q$ שונות בשורות $A=0,B=1,C=0$ ו־$A=0,B=0,C=1$: שם $p$ היא $T$ ו־$q$ היא $F$. לכן הטענה לא נכונה.`, ['L6.mixed-table'], r`כש־$A$ ריקה אין מה להוריד ממנה: $A\setminus B=A\setminus C=\varnothing$ בלי קשר ל־$B$ ול־$C$.`),
          st(r`דוגמה נגדית מהשורה הראשונה: $U=\{1\}$, $A=\varnothing$, $B=\{1\}$, $C=\varnothing$: $A\setminus B=\varnothing=A\setminus C$, אבל $B\ne C$.`, ['L6.row-counterexample']),
        ], [r`\text{שורה }A=0,B=1,C=0:\ p\equiv T,\ q\equiv F`, r`A=\varnothing,\ B=\{1\},\ C=\varnothing:\ A\setminus B=\varnothing=A\setminus C,\ B\ne C`, r`\Rightarrow\text{הטענה לא נכונה}`].map(m => `$${m}$`), 'a'), r`באמצעות טבלת אמת`),
        named(sol('E7005', 'L6', r`לא נכונה: $A=\varnothing$, $B=\{1\}$, $C=\{2\}$ (הכיוון $\Leftarrow$ נכון, הכיוון $\Rightarrow$ לא).`, [
          st(r`בודקים כל כיוון לחוד. $\Leftarrow$: נתון $B=C$; מציבים $C:=B$ ומקבלים $A\setminus B=A\setminus C$. הכיוון הזה נכון.`, ['L6.two-directions']),
          st(r`$\Rightarrow$: מנסים להפריך בקבוצות קטנות. כש־$A=\varnothing$, $A\setminus B=\varnothing=A\setminus C$ תמיד (6.2), אז בוחרים $B\ne C$: $B=\{1\}$, $C=\{2\}$.`, ['L6.row-counterexample', 'H.set-6-2']),
          st(r`$A\setminus B=\varnothing=A\setminus C$ אבל $B\ne C$: הנחה נכונה ומסקנה שגויה, ולכן $\leftrightarrow$ לא נכון.`, ['L6.two-directions']),
        ], [r`$\Leftarrow$: $B=C\Rightarrow A\setminus B=A\setminus C$ (הצבה)`, r`$\Rightarrow$: $A=\varnothing,\ B=\{1\},\ C=\{2\}$`, r`$A\setminus B=\varnothing\setminus\{1\}=\varnothing=\varnothing\setminus\{2\}=A\setminus C$`, r`$B\ne C\Rightarrow$ הטענה לא נכונה`], 'b'), r`ללא טבלת אמת`),
      ),
      ex('E7006', '3ה', r`${Q3}<p>ה. $\forall A,B,C,D:A\subseteq B\land C\subseteq D\to A\cap C\subseteq B\cap D$</p>`, sol('E7006', 'L6', r`נכונה`, [
        st(r`תהיינה $A,B,C,D$ קבוצות כלשהן החלקיות ל־$U$. נתון: $A\subseteq B$ ו־$C\subseteq D$. צ"ל: $A\cap C\subseteq B\cap D$, כלומר $\forall x:x\in A\cap C\to x\in B\cap D$. יהי $x\in U$ כלשהו.`, ['L6.two-directions', 'L5.subset']),
        st(r`$x\in A\cap C\Rightarrow x\in A\land x\in C$ (הגדרת $\cap$).`, ['L6.ops', 'L6.elementwise']),
        st(r`$A\subseteq B$ פירושו $x\in A\to x\in B$, ו־$C\subseteq D$ פירושו $x\in C\to x\in D$; לכן $x\in B\land x\in D$.`, ['L5.subset', 'H.ui', 'H.mp'], r`מורידים את ה־$\forall$ מהגדרת ההכלה (U.I) ומפעילים M.P על כל חלק.`),
        st(r`$x\in B\land x\in D\Rightarrow x\in B\cap D$ (הגדרת $\cap$). $\square$`, ['L6.ops']),
      ], [r`$x\in A\cap C\overset{\cap}{\Rightarrow}x\in A\land x\in C$`, r`$\overset{A\subseteq B,\ C\subseteq D}{\Rightarrow}x\in B\land x\in D$`, r`$\overset{\cap}{\Rightarrow}x\in B\cap D$`])),
    ],
  },
  {
    id: 'G703', lesson: 'L6', homework: 'L6', title: 'תרגיל בית 8, שאלה 5: הוכחת זהויות בלי טבלה', pdf: CH2, page: 30,
    ex: [
      ex('E7007', '5א', r`${Q5}<p>א. $A\setminus(B\cap C)=(A\setminus B)\cup(A\setminus C)$</p>`,
        named(sol('E7007', 'L6', r`הוכחה: שני הצדדים שווים ל־$(A\cap\overline{B})\cup(A\cap\overline{C})$.`, [
          st(r`$A\setminus(B\cap C)\overset{6.3}{=}A\cap\overline{B\cap C}$: הופכים את ההפרש לחיתוך עם משלים.`, ['L6.laws', 'H.set-6-3']),
          st(r`$\overset{7.2}{=}A\cap(\overline{B}\cup\overline{C})$: דה־מורגן מכניס את המשלים פנימה.`, ['H.set-7-2']),
          st(r`$\overset{2.2,\ 3.1}{=}(A\cap\overline{B})\cup(A\cap\overline{C})$: פילוג החיתוך על האיחוד.`, ['H.set-2-2', 'H.set-3-1'], r`3.1 כתוב $(A\cup B)\cap C=(A\cap C)\cup(B\cap C)$, עם החיתוך מימין. בחילוף (2.2) מעבירים את $A$ לצד הנכון ואחר כך בחזרה.`),
          st(r`$\overset{6.3}{=}(A\setminus B)\cup(A\setminus C)$. $\square$`, ['H.set-6-3']),
        ], [r`$A\setminus(B\cap C)\overset{6.3}{=}A\cap\overline{B\cap C}\overset{7.2}{=}A\cap(\overline{B}\cup\overline{C})$`, r`$\overset{2.2,\,3.1}{=}(A\cap\overline{B})\cup(A\cap\overline{C})\overset{6.3}{=}(A\setminus B)\cup(A\setminus C)$`], 'a'), r`בחוקי תורת הקבוצות`),
        named(sol('E7007', 'L6', r`הוכחה איבר איבר: $x\in A\setminus(B\cap C)\Leftrightarrow x\in(A\setminus B)\cup(A\setminus C)$ לכל $x\in U$.`, [
          st(r`צ"ל $\forall x:x\in A\setminus(B\cap C)\leftrightarrow x\in(A\setminus B)\cup(A\setminus C)$. יהי $x\in U$ כלשהו.`, ['L6.elementwise']),
          st(r`$x\in A\setminus(B\cap C)\Leftrightarrow x\in A\land\neg(x\in B\land x\in C)$ (הגדרת $\setminus$ והגדרת $\cap$).`, ['L6.ops']),
          st(r`$\overset{D.M}{\Leftrightarrow}x\in A\land(x\notin B\lor x\notin C)$.`, ['H.dm']),
          st(r`$\overset{\text{פילוג}}{\Leftrightarrow}(x\in A\land x\notin B)\lor(x\in A\land x\notin C)$.`, ['H.distrib']),
          st(r`$\Leftrightarrow x\in A\setminus B\lor x\in A\setminus C\Leftrightarrow x\in(A\setminus B)\cup(A\setminus C)$ (הגדרת $\setminus$ והגדרת $\cup$). $\square$`, ['L6.ops']),
        ], [r`$x\in A\setminus(B\cap C)\Leftrightarrow x\in A\land\neg(x\in B\land x\in C)$`, r`$\overset{D.M}{\Leftrightarrow}x\in A\land(x\notin B\lor x\notin C)$`, r`$\Leftrightarrow(x\in A\land x\notin B)\lor(x\in A\land x\notin C)$`, r`$\Leftrightarrow x\in(A\setminus B)\cup(A\setminus C)$`], 'b'), r`לפי ההגדרה, איבר איבר`),
      ),
      ex('E7008', '5ג', r`${Q5}<p>ג. $\overline{B\cap\overline{A}}\cap(A\cup B)=A$</p>`, sol('E7008', 'L6', r`הוכחה: צד שמאל מצטמצם ל־$A$.`, [
        st(r`$\overline{B\cap\overline{A}}\overset{7.2}{=}\overline{B}\cup\overline{\overline{A}}\overset{5.1}{=}\overline{B}\cup A$: דה־מורגן, ואז משלים כפול.`, ['L6.laws', 'H.set-7-2', 'H.set-5-1']),
        st(r`לכן צד שמאל הוא $(\overline{B}\cup A)\cap(B\cup A)$ (בחילוף 1.2 ב־$A\cup B$).`, ['H.set-1-2']),
        st(r`$(\overline{B}\cup A)\cap(B\cup A)\overset{3.2}{=}(\overline{B}\cap B)\cup A$: פילוג האיחוד על החיתוך, "מוציאים את $A$ החוצה".`, ['H.set-3-2'], r`3.2 הוא $(X\cap Y)\cup C=(X\cup C)\cap(Y\cup C)$; כאן הוא נקרא מימין לשמאל עם $X=\overline{B}$, $Y=B$, $C=A$.`),
        st(r`$\overline{B}\cap B\overset{2.2,\ 5.2}{=}\varnothing$, ולכן $\varnothing\cup A\overset{1.2,\ 1.1}{=}A$. $\square$`, ['H.set-2-2', 'H.set-5-2', 'H.set-1-2', 'H.set-1-1']),
      ], [r`$\overline{B\cap\overline{A}}\cap(A\cup B)\overset{7.2,\,5.1}{=}(\overline{B}\cup A)\cap(A\cup B)\overset{1.2}{=}(\overline{B}\cup A)\cap(B\cup A)$`, r`$\overset{3.2}{=}(\overline{B}\cap B)\cup A\overset{5.2}{=}\varnothing\cup A\overset{1.1}{=}A$`])),
    ],
  },
];

import type { Exercise, ExerciseGroup, RefId } from '../../types';
import { CH2, r, st, sol, ex } from './_shared';

/*
 * Booklet chapter 2, "מבוא לתורת הקבוצות – תרגיל בית מס' 7" (printed 106, PDF 21), the odd parts of questions 1 and 2, assigned
 * at lesson 5. Every answer agrees with "פתרונות נבחרים לתרגיל בית מספר 7". Ids: E6000–E6999, G600–G699.
 */

const Q1 = r`<p>קבעו את ערך האמת של הפסוק:</p>`;
const Q2 = r`<p>תהיינה $A$, $B$, $C$ קבוצות <u>סופיות</u> כלשהן (החלקיות לקבוצה אוניברסלית $U$ נתונה). קבעו אם הטיעון תקף או לא; אם אינו תקף, הראו זאת באמצעות דוגמה נגדית.</p>`;

/** A question-1 part: the statement, its truth value, and the one-line reason with the techniques it uses. */
const tv = (id: string, num: string, tex: string, value: 'T' | 'F', why: string, refs: RefId[], whyMore?: string): Exercise =>
  ex(id, num, r`${Q1}<p>$${tex}$</p>`, sol(id, 'L5', `$${value}$`, [st(why, refs, whyMore)], [`$${tex}$`, `${why.replace(/<[^>]*>/g, '')}`, `$\\Rightarrow ${value}$`]));

export const set7: ExerciseGroup[] = [
  {
    id: 'G600', lesson: 'L5', homework: 'L5', title: 'תרגיל בית 7, שאלה 1: ערכי אמת של פסוקים על קבוצות', pdf: CH2, page: 21,
    ex: [
      tv('E6000', '1א', r`\{1,2,1\}=\{1,2\}`, 'T', r`בקבוצה אין משמעות לחזרות: שתיהן מכילות בדיוק את $1$ ואת $2$.`, ['L5.set-equal']),
      tv('E6001', '1ג', r`1=\{1\}`, 'F', r`$1$ הוא מספר ו־$\{1\}$ היא קבוצה שאיברה $1$: אלה עצמים שונים.`, ['L5.member-vs-subset']),
      tv('E6002', '1ה', r`1\in\{\{1\},\{2\}\}`, 'F', r`האיברים של הקבוצה הם הקבוצות $\{1\}$ ו־$\{2\}$; המספר $1$ אינו אחד מהם.`, ['L5.member-vs-subset'], r`מסתכלים רק על "המעטפת" החיצונית: מה שמופיע ברשימה בין הפסיקים.`),
      tv('E6003', '1ז', r`1\subseteq\{1\}`, 'F', r`$\subseteq$ הוא יחס בין שתי קבוצות, ו־$1$ אינו קבוצה. (הנכון: $1\in\{1\}$, או $\{1\}\subseteq\{1\}$.)`, ['L5.member-vs-subset', 'L5.subset']),
      tv('E6004', '1ט', r`\{1\}\subset\{\{1\},\{2\}\}`, 'F', r`$\{1\}\subseteq B$ אם"ם $1\in B$, ו־$1\notin\{\{1\},\{2\}\}$ (סעיף ה'). לכן אפילו לא $\subseteq$.`, ['L5.member-vs-subset', 'L5.subset']),
      tv('E6005', '1יא', r`\mathbb R\subseteq\mathbb Q`, 'F', r`$\sqrt2\in\mathbb R$ אבל $\sqrt2\notin\mathbb Q$: איבר של $\mathbb R$ שאינו ב־$\mathbb Q$.`, ['L5.subset', 'L4.counterexample']),
      tv('E6006', '1יג', r`\{1,2,3\}\subset\mathbb N`, 'T', r`$1,2,3\in\mathbb N$, ויש טבעי שאינו בקבוצה (למשל $4$): הכלה ממש.`, ['L5.subset']),
      tv('E6007', '1טו', r`\{5,7,9\}\subset\{5,5,7,5,9,9\}`, 'F', r`בלי חזרות, $\{5,5,7,5,9,9\}=\{5,7,9\}$: הקבוצות שוות, וקבוצה אינה מוכלת ממש בעצמה.`, ['L5.set-equal', 'L5.subset']),
      tv('E6008', '1יז', r`\varnothing=\{\varnothing\}`, 'F', r`$|\varnothing|=0$ ואילו $|\{\varnothing\}|=1$: ל־$\{\varnothing\}$ יש איבר (הקבוצה הריקה).`, ['L5.member-vs-subset', 'L5.set-equal']),
      tv('E6009', '1יט', r`\varnothing\subset\varnothing`, 'F', r`$A\subset A$ לעולם אינו נכון: צריך איבר ב־$\varnothing$ שאינו ב־$\varnothing$, ואין כזה. (נכון: $\varnothing\subseteq\varnothing$.)`, ['L5.subset']),
      tv('E6010', '1כא', r`\varnothing\subseteq\{4,5,6\}`, 'T', r`$\varnothing\subseteq A$ לכל קבוצה $A$: $x\in\varnothing\to x\in A$ הוא $F\to\dots\equiv T$.`, ['L5.subset']),
      tv('E6011', '1כג', r`\varnothing\in\{4,5,6\}`, 'F', r`האיברים הם $4,5,6$; $\varnothing$ אינו אחד מהם (הוא <b>מוכל</b> בה, לא <b>שייך</b> לה).`, ['L5.member-vs-subset']),
      tv('E6012', '1כה', r`\varnothing\subset\{\varnothing,\{1\}\}`, 'T', r`$\varnothing\subseteq$ כל קבוצה, והקבוצה אינה ריקה, ולכן $\varnothing\ne$ אותה: הכלה ממש.`, ['L5.subset']),
      tv('E6013', '1כז', r`\{1\}\subseteq\{\varnothing,1\}`, 'T', r`$\{1\}\subseteq B$ אם"ם $1\in B$, ו־$1$ הוא איבר של $\{\varnothing,1\}$.`, ['L5.member-vs-subset']),
      tv('E6014', '1כט', r`\{\varnothing\}\subseteq\{\varnothing,\{\varnothing\}\}`, 'T', r`$\{\varnothing\}\subseteq B$ אם"ם $\varnothing\in B$, ו־$\varnothing$ הוא איבר של $\{\varnothing,\{\varnothing\}\}$.`, ['L5.member-vs-subset']),
      tv('E6015', '1לא', r`\{\{1\},\varnothing\}\subseteq\{1,\{\varnothing\}\}`, 'F', r`צריך $\{1\}\in\{1,\{\varnothing\}\}$, אבל איברי הקבוצה הם $1$ ו־$\{\varnothing\}$ בלבד.`, ['L5.member-vs-subset', 'L5.subset'], r`מספיק איבר אחד של אגף שמאל שאינו באגף ימין. (גם $\varnothing$ אינו איבר שם: $\{\varnothing\}\ne\varnothing$.)`),
    ],
  },
  {
    id: 'G601', lesson: 'L5', homework: 'L5', title: 'תרגיל בית 7, שאלה 2: טיעונים על קבוצות', pdf: CH2, page: 21,
    ex: [
      ex('E6016', '2א', r`${Q2}<p>$A\subseteq B\Rightarrow A\subset B$</p>`, sol('E6016', 'L5', r`לא תקף: $A=B=\{1\}$.`, [
        st(r`מפריכים בקבוצה ששווה לעצמה: $A=B=\{1\}$. אז $A\subseteq B$, אבל $A\not\subset B$ (אין איבר ב־$B$ שאינו ב־$A$).`, ['L5.small-sets', 'L5.subset']),
      ], [r`$A=B=\{1\}$: $A\subseteq B\equiv T$, $A\subset B\equiv F$`, r`$T\to F\Rightarrow$ אינו תקף`])),
      ex('E6017', '2ג', r`${Q2}<p>$|A|=|B|\Rightarrow A=B$</p>`, sol('E6017', 'L5', r`לא תקף: $A=\{1\}$, $B=\{2\}$.`, [
        st(r`שתי קבוצות שוות עוצמה אינן בהכרח שוות: $|\{1\}|=|\{2\}|=1$, אבל $\{1\}\ne\{2\}$.`, ['L5.small-sets', 'L5.set-equal']),
      ], [r`$A=\{1\},\ B=\{2\}$: $|A|=|B|=1$, $A\ne B$`, r`אינו תקף`])),
      ex('E6018', '2ה', r`${Q2}<p>$A=B\Rightarrow A\subseteq B$</p>`, sol('E6018', 'L5', r`תקף`, [
        st(r`$A=B$ פירושו $\forall x(x\in A\leftrightarrow x\in B)$, כלומר $\forall x(x\in A\to x\in B)\land\forall x(x\in B\to x\in A)$.`, ['L5.set-equal', 'H.biimpl', 'H.all-and']),
        st(r`ב־Simplification נשאר $\forall x(x\in A\to x\in B)$, שהוא $A\subseteq B$.`, ['H.simp', 'L5.subset']),
      ], [r`$A=B\equiv\forall x(x\in A\to x\in B)\land\forall x(x\in B\to x\in A)$`, r`$\overset{Simp.}{\Rightarrow}\forall x(x\in A\to x\in B)\equiv A\subseteq B$`])),
      ex('E6019', '2ז', r`${Q2}<p>$A\subset B\Rightarrow A\ne B$</p>`, sol('E6019', 'L5', r`תקף`, [
        st(r`לפי הטענה מההרצאה $A\subset B\Leftrightarrow A\subseteq B\land A\ne B$, ומזה ב־Simplification $A\ne B$.`, ['L5.subset', 'H.simp']),
      ], [r`$A\subset B\equiv A\subseteq B\land A\ne B\overset{Simp.}{\Rightarrow}A\ne B$`])),
      ex('E6020', '2ט', r`${Q2}<p>$A\subseteq B\Rightarrow\forall y\in B:y\in A$</p>`, sol('E6020', 'L5', r`לא תקף: $A=\{1\}$, $B=\{1,2\}$.`, [
        st(r`המסקנה אומרת $B\subseteq A$, הכיוון ההפוך. $A=\{1\}\subseteq B=\{1,2\}$, אבל $y=2\in B$ ו־$2\notin A$.`, ['L5.small-sets', 'L5.subset', 'L4.counterexample']),
      ], [r`$A=\{1\},\ B=\{1,2\}$: $A\subseteq B$`, r`$y=2\in B,\ 2\notin A\Rightarrow$ אינו תקף`])),
      ex('E6021', '2יא', r`${Q2}<p>$c\in C\Rightarrow\{c\}\subseteq C$</p>`, sol('E6021', 'L5', r`תקף`, [
        st(r`האיבר היחיד של $\{c\}$ הוא $c$, ו־$c\in C$, ולכן כל איבר של $\{c\}$ נמצא ב־$C$ (הלמה $\{a\}\subseteq A\Leftrightarrow a\in A$).`, ['L5.member-vs-subset', 'L5.subset']),
      ], [r`$x\in\{c\}\Rightarrow x=c\Rightarrow x\in C$`, r`$\Rightarrow\{c\}\subseteq C$`])),
      ex('E6022', '2יג', r`${Q2}<p>$A\subset B\Rightarrow B\not\subset A$</p>`, sol('E6022', 'L5', r`תקף`, [
        st(r`$A\subset B$ נותן איבר $x\in B$ עם $x\notin A$ (Simplification מההגדרה).`, ['L5.subset', 'H.simp']),
        st(r`אותו $x$ מראה ש־$B\not\subseteq A$, ובפרט $B\not\subset A$.`, ['L5.subset', 'L4.counterexample']),
      ], [r`$A\subset B\Rightarrow\exists x:x\in B\land x\notin A$`, r`$\Rightarrow B\not\subseteq A\Rightarrow B\not\subset A$`])),
      ex('E6023', '2טו', r`${Q2}<p>$A\subset B\Rightarrow\{A\}\subseteq\{B\}$</p>`, sol('E6023', 'L5', r`לא תקף: $A=\{1\}$, $B=\{1,2\}$.`, [
        st(r`$\{A\}\subseteq\{B\}$ אם"ם $A\in\{B\}$ אם"ם $A=B$, ואילו $A\subset B$ מחייב $A\ne B$. לכן המסקנה תמיד נופלת.`, ['L5.member-vs-subset', 'L5.subset']),
        st(r`דוגמה נגדית: $A=\{1\}\subset B=\{1,2\}$, אבל $\{\{1\}\}\not\subseteq\{\{1,2\}\}$.`, ['L5.small-sets']),
      ], [r`$A=\{1\},\ B=\{1,2\}$: $A\subset B$`, r`$\{\{1\}\}\subseteq\{\{1,2\}\}\iff\{1\}=\{1,2\}$: $F$`, r`אינו תקף`])),
    ],
  },
];

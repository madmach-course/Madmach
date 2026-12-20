import type { ExerciseGroup } from '../../types';
import { r, st, sol, ex } from './_shared';

/*
 * The practice of Gilad's slides "הרצאה מס 7" that was not assigned, as in-lesson exercises (no `homework`):
 * - slide 4, "תרגיל חזרה" 1 (also proved in the booklet, printed 113);
 * - slides 5–6, set 8 question 3 (printed 115) solved in class: its even parts ב, ד, ו are here; ה is lesson 6 homework and stays
 *   in set8.ts (E7006);
 * - slide 6 item 5, "תרגיל מבחינה"; slide 7, the booklet's tutorial 8 (printed 112) parts ג–ד; slide 8, a past-exam proof;
 * - slide 13's "למה לא =?" (why $P(A)\cup P(B)\subseteq P(A\cup B)$ is not an equality), slide 16's MC, and slide 17's "(תרגיל)":
 *   the two definitions of an ordered pair as a set.
 * The MC answer is not on the slide: ours, checked option by option. Slide 17's exercises are left to the student on the slide:
 * the solutions are ours, in $U$ whose elements are not sets, as the booklet's ordered-pair page has it. Ids: lecture N owns
 * E(20000+100N)+ / G(2000+10N)+, so lecture 7 is E20700–E20799, G2070–G2079.
 */

const SLIDES = '/data/bdida-1/lessons/lesson 7/הרצאה מס 7.pdf';
const Q3 = r`<p>(תרגיל בית 8, שאלה 3, עמ' 115) הוכיחו/הפריכו את הטענה הבאה, בהתאם למגבלה הרשומה לידה:</p>`;
const PAIR = r`<p>ניתן להגדיר זוג סדור $(a,b)$ כקבוצה. הראו שההגדרה הבאה מקיימת את תכונת הזוג הסדור, $\forall a,b,c,d\in U:(a,b)=(c,d)\leftrightarrow a=c\land b=d$ (כאן $U$ היא קבוצה שאיבריה אינם קבוצות, כמו $\mathbb N$):</p>`;

export const lecture7: ExerciseGroup[] = [
  {
    id: 'G2070', lesson: 'L7', title: 'הרצאה 7: תרגיל חזרה, חיתוך והפרש סימטרי', pdf: SLIDES, page: 4,
    ex: [
      ex('E20700', '1', r`<p>(תרגיל חזרה) הוכיחו את השוויון: $A\cap(B\Delta C)=(A\cap B)\Delta(A\cap C)$.</p>`, sol('E20700', 'L7', r`נכון: שני הצדדים שווים ל־$[A\cap(B\setminus C)]\cup[A\cap(C\setminus B)]$.`, [
        st(r`מתחילים מצד ימין ופותחים את ה־$\Delta$ לפי 8.1: $(A\cap B)\Delta(A\cap C)=[(A\cap B)\setminus(A\cap C)]\cup[(A\cap C)\setminus(A\cap B)]$.`, ['L7.delta-open', 'H.set-8-1']),
        st(r`$\overset{6.3}{=}[(A\cap B)\cap\overline{A\cap C}]\cup[(A\cap C)\cap\overline{A\cap B}]\overset{7.2}{=}[(A\cap B)\cap(\overline{A}\cup\overline{C})]\cup[(A\cap C)\cap(\overline{A}\cup\overline{B})]$.`, ['H.set-6-3', 'H.set-7-2']),
        st(r`פילוג (3.1): $=[(A\cap B\cap\overline{A})\cup(A\cap B\cap\overline{C})]\cup[(A\cap C\cap\overline{A})\cup(A\cap C\cap\overline{B})]$.`, ['H.set-3-1', 'H.set-2-2']),
        st(r`$A\cap\overline{A}=\varnothing$ (5.2), ולכן $A\cap B\cap\overline{A}=A\cap C\cap\overline{A}=\varnothing$ (2.1), ונשאר $[A\cap B\cap\overline{C}]\cup[A\cap C\cap\overline{B}]$ (1.1).`, ['H.set-5-2', 'H.set-2-1', 'H.set-1-1'], r`בחילוף ובקיבוץ (2.2) מקרבים את $A$ ל־$\overline{A}$.`),
        st(r`$\overset{6.3}{=}[A\cap(B\setminus C)]\cup[A\cap(C\setminus B)]\overset{3.1}{=}A\cap[(B\setminus C)\cup(C\setminus B)]\overset{8.1}{=}A\cap(B\Delta C)$. $\square$`, ['H.set-6-3', 'H.set-3-1', 'H.set-8-1']),
      ], [
        r`$(A\cap B)\Delta(A\cap C)\overset{8.1}{=}[(A\cap B)\setminus(A\cap C)]\cup[(A\cap C)\setminus(A\cap B)]$`,
        r`$\overset{6.3,\,7.2}{=}[(A\cap B)\cap(\overline{A}\cup\overline{C})]\cup[(A\cap C)\cap(\overline{A}\cup\overline{B})]$`,
        r`$\overset{3.1}{=}[(A\cap B\cap\overline{A})\cup(A\cap B\cap\overline{C})]\cup[(A\cap C\cap\overline{A})\cup(A\cap C\cap\overline{B})]$`,
        r`$\overset{5.2}{=}[\varnothing\cup(A\cap B\cap\overline{C})]\cup[\varnothing\cup(A\cap C\cap\overline{B})]$`,
        r`$=[A\cap(B\setminus C)]\cup[A\cap(C\setminus B)]=A\cap[(B\setminus C)\cup(C\setminus B)]=A\cap(B\Delta C)$`,
      ])),
    ],
  },
  {
    id: 'G2071', lesson: 'L7', title: 'הרצאה 7: תרגיל בית 8 שאלה 3, הסעיפים הזוגיים', pdf: SLIDES, page: 5,
    ex: [
      ex('E20701', '3ב', r`${Q3}<p>ב. $\forall A,B,C:A\cap B=A\cap C\leftrightarrow B=C$ &nbsp; (ללא טבלת אמת)</p>`, sol('E20701', 'L7', r`לא נכון: $A=\{1\}$, $B=\{2\}$, $C=\{3\}$ (הכיוון $\Leftarrow$ נכון, הכיוון $\Rightarrow$ לא).`, [
        st(r`ראשית מנסים להפריך, בקבוצות קטנות. $\Leftarrow$ נכון תמיד (נתון $B=C$, מציבים), ולכן מחפשים קבוצות שבהן $A\cap B=A\cap C$ ו־$B\ne C$.`, ['L7.contradiction', 'L5.small-sets', 'L6.two-directions']),
        st(r`כש־$A$ זרה גם ל־$B$ וגם ל־$C$, שני החיתוכים ריקים. בוחרים $A=\{1\}$, $B=\{2\}$, $C=\{3\}$.`, ['L5.small-sets']),
        st(r`$A\cap B=\varnothing=A\cap C$, אבל $B\ne C$: הצד השמאלי $T$ והימני $F$, ולכן $\leftrightarrow$ הופרך.`, ['L6.ops']),
      ], [r`$A=\{1\},\ B=\{2\},\ C=\{3\}$`, r`$A\cap B=\varnothing=A\cap C$`, r`$B\ne C\Rightarrow$ הטענה לא נכונה`])),
      ex('E20702', '3ד', r`${Q3}<p>ד. $\forall A,B:A=B\leftrightarrow\overline{A}=\overline{B}$ &nbsp; (ללא טבלת אמת)</p>`, sol('E20702', 'L7', r`נכון`, [
        st(r`תהיינה $A$, $B$ קבוצות כלשהן. כאן האינטואיציה אומרת שהטענה נכונה, ולכן מוכיחים כל כיוון לחוד.`, ['L6.two-directions']),
        st(r`$\Rightarrow$: נתון $A=B$; מציבים $B:=A$ ומקבלים $\overline{A}=\overline{B}$.`, ['L6.two-directions']),
        st(r`$\Leftarrow$: נתון $\overline{A}=\overline{B}$. נניח בשלילה ש־$A\ne B$: קיים $x$ שנמצא באחת מהן ולא בשנייה, נאמר $x\in A\land x\notin B$.`, ['L7.contradiction'], r`המקרה $x\in B\land x\notin A$ זהה, בהחלפת התפקידים של $A$ ו־$B$.`),
        st(r`אז $x\notin\overline{A}$ ו־$x\in\overline{B}$, כלומר $\overline{A}\ne\overline{B}$, בסתירה לנתון. לכן $A=B$. $\square$`, ['L6.complement', 'L7.contradiction'], r`דרך אחרת: משלימים את שני הצדדים של $\overline{A}=\overline{B}$, ולפי משלים כפול (5.1) $A=\overline{\overline{A}}=\overline{\overline{B}}=B$.`),
      ], [r`$\Rightarrow$: $A=B\Rightarrow\overline{A}=\overline{B}$ (הצבה)`, r`$\Leftarrow$: נניח $A\ne B\Rightarrow\exists x:x\in A\land x\notin B$`, r`$\Rightarrow\exists x:x\notin\overline{A}\land x\in\overline{B}\Rightarrow\overline{A}\ne\overline{B}$: סתירה לנתון`])),
      ex('E20703', '3ו', r`${Q3}<p>ו. $\forall A,B,C:A\Delta(B\cap C)=(A\Delta B)\cap(A\Delta C)$</p>`, sol('E20703', 'L7', r`לא נכון: $A=B=\{1\}$, $C=\varnothing$.`, [
        st(r`ראשית מנסים להפריך. הרעיון: לבנות דוגמה נגדית שיוצרת חוסר שוויון בין שני אגפי המשוואה. כש־$A=B$, $A\Delta B=\varnothing$ ולכן צד ימין ריק; כש־$C=\varnothing$, $B\cap C=\varnothing$ וצד שמאל הוא $A$.`, ['L7.contradiction', 'L5.small-sets']),
        st(r`$A=B=\{1\}$, $C=\varnothing$: צד שמאל $A\Delta(B\cap C)=\{1\}\Delta\varnothing=\{1\}$ (8.3).`, ['H.set-8-3', 'H.set-2-1']),
        st(r`צד ימין: $A\Delta B=\{1\}\Delta\{1\}=\varnothing$ (8.3), ולכן $(A\Delta B)\cap(A\Delta C)=\varnothing$ (2.1). $\{1\}\ne\varnothing$: הופרך.`, ['H.set-8-3', 'H.set-2-1']),
      ], [r`$A=B=\{1\},\ C=\varnothing$`, r`$A\Delta(B\cap C)=\{1\}\Delta\varnothing=\{1\}$`, r`$(A\Delta B)\cap(A\Delta C)=\varnothing\cap\{1\}=\varnothing\ne\{1\}$`])),
    ],
  },
  {
    id: 'G2072', lesson: 'L7', title: 'הרצאה 7: תרגיל מבחינה, חיתוך דרך הפרשים', pdf: SLIDES, page: 6,
    ex: [
      ex('E20704', '5', r`<p>(תרגיל מבחינה) הוכיחו כי $A\cap B=(A\cup B)\setminus\big((A\setminus B)\cup(B\setminus A)\big)$.</p>`, sol('E20704', 'L7', r`נכון: צד ימין מצטמצם ל־$B\cap A$.`, [
        st(r`מתחילים מצד ימין ומפטרים את ה־$\setminus$ החיצוני (6.3): $(A\cup B)\cap\overline{(A\setminus B)\cup(B\setminus A)}$.`, ['L6.laws', 'H.set-6-3']),
        st(r`דה־מורגן (7.1): $=(A\cup B)\cap\big(\overline{A\setminus B}\cap\overline{B\setminus A}\big)$, ושוב 6.3 עם 7.2 ו־5.1: $\overline{A\setminus B}=\overline{A\cap\overline{B}}=\overline{A}\cup B$ ו־$\overline{B\setminus A}=\overline{B}\cup A$.`, ['H.set-7-1', 'H.set-6-3', 'H.set-7-2', 'H.set-5-1']),
        st(r`קיבוץ: $=\big((A\cup B)\cap(\overline{A}\cup B)\big)\cap(\overline{B}\cup A)$, ובפילוג (3.2) $(A\cup B)\cap(\overline{A}\cup B)=(A\cap\overline{A})\cup B=\varnothing\cup B=B$.`, ['H.set-2-2', 'H.set-3-2', 'H.set-5-2', 'H.set-1-1'], r`3.2 נקרא מימין לשמאל: שני סוגריים עם אותו "$\cup B$" הופכים ל־$(\dots\cap\dots)\cup B$.`),
        st(r`$B\cap(\overline{B}\cup A)\overset{3.1}{=}(B\cap\overline{B})\cup(B\cap A)=\varnothing\cup(B\cap A)=B\cap A=A\cap B$. $\square$`, ['H.set-3-1', 'H.set-5-2', 'H.set-1-1', 'H.set-2-2']),
      ], [
        r`$(A\cup B)\setminus((A\setminus B)\cup(B\setminus A))\overset{6.3}{=}(A\cup B)\cap\overline{(A\setminus B)\cup(B\setminus A)}$`,
        r`$\overset{7.1}{=}(A\cup B)\cap(\overline{A\setminus B}\cap\overline{B\setminus A})=(A\cup B)\cap((\overline{A}\cup B)\cap(\overline{B}\cup A))$`,
        r`$=((A\cap\overline{A})\cup B)\cap(\overline{B}\cup A)=B\cap(\overline{B}\cup A)$`,
        r`$=(B\cap\overline{B})\cup(B\cap A)=\varnothing\cup(B\cap A)=A\cap B$`,
      ])),
    ],
  },
  {
    id: 'G2073', lesson: 'L7', title: 'הרצאה 7: הפרש של הפרש (חוברת עמ\' 112)', pdf: SLIDES, page: 7,
    ex: [
      ex('E20705', '6', r`<p>(חוברת עמ' 112, סעיף ג) הוכיחו כי $\forall A,B,C:(A\setminus B)\setminus C\subseteq A\setminus(B\setminus C)$.</p>`, sol('E20705', 'L7', r`נכון`, [
        st(r`תהיינה $A,B,C$ קבוצות כלשהן. כותבים כל צד בחיתוכים ומשלימים: $(A\setminus B)\setminus C\overset{6.3}{=}A\cap\overline{B}\cap\overline{C}$, ו־$A\setminus(B\setminus C)\overset{6.3}{=}A\cap\overline{B\cap\overline{C}}\overset{7.2,\ 5.1}{=}A\cap(\overline{B}\cup C)$.`, ['L6.laws', 'H.set-6-3', 'H.set-7-2', 'H.set-5-1']),
        st(r`לכן מספיק להוכיח $A\cap\overline{B}\cap\overline{C}\subseteq A\cap(\overline{B}\cup C)$. יהי $x\in U$ כלשהו.`, ['L6.elementwise', 'L5.subset']),
        st(r`$x\in A\cap\overline{B}\cap\overline{C}\Rightarrow x\in A\land x\in\overline{B}$ (הגדרת $\cap$, Simplification).`, ['L6.ops', 'H.simp']),
        st(r`$\Rightarrow x\in A\land(x\in\overline{B}\lor x\in C)$ (Addition) $\Rightarrow x\in A\land x\in\overline{B}\cup C\Rightarrow x\in A\cap(\overline{B}\cup C)$. $\square$`, ['H.add', 'L6.ops']),
      ], [r`$(A\setminus B)\setminus C=A\cap\overline{B}\cap\overline{C},\quad A\setminus(B\setminus C)=A\cap(\overline{B}\cup C)$`, r`$x\in A\cap\overline{B}\cap\overline{C}\overset{Simp.}{\Longrightarrow}x\in A\land x\in\overline{B}$`, r`$\overset{Add.}{\Longrightarrow}x\in A\land x\in\overline{B}\cup C\Rightarrow x\in A\cap(\overline{B}\cup C)$`])),
      ex('E20706', '7', r`<p>(חוברת עמ' 112, סעיף ד) הוכיחו כי $\forall A,B,C:(A\setminus B)\setminus C=A\setminus(B\setminus C)\to A\cap C=\varnothing$.</p>`, sol('E20706', 'L7', r`נכון`, [
        st(r`תהיינה $A,B,C$ קבוצות כלשהן. כמו בתרגיל הקודם, הנתון הוא $A\cap\overline{B}\cap\overline{C}=A\cap(\overline{B}\cup C)$. צ"ל: $A\cap C=\varnothing$.`, ['L6.laws', 'H.set-6-3', 'H.set-7-2', 'H.set-5-1']),
        st(r`נניח בשלילה ש־$A\cap C\ne\varnothing$: קיים $x$ עם $x\in A\land x\in C$.`, ['L7.contradiction']),
        st(r`$x\in C$, ולכן $x\notin\overline{C}$ ו־$x\notin A\cap\overline{B}\cap\overline{C}$.`, ['L6.complement', 'L6.ops']),
        st(r`מצד שני $x\in C\Rightarrow x\in\overline{B}\cup C$ (Addition), ועם $x\in A$: $x\in A\cap(\overline{B}\cup C)$.`, ['H.add', 'L6.ops']),
        st(r`מצאנו $x$ ששייך לקבוצה אחת ולא שייך לשנייה, בסתירה לנתון שהן שוות. ההנחה בשלילה הופרכה, ולכן $A\cap C=\varnothing$. $\square$`, ['L7.contradiction']),
      ], [r`נתון: $A\cap\overline{B}\cap\overline{C}=A\cap(\overline{B}\cup C)$`, r`נניח $A\cap C\ne\varnothing\Rightarrow\exists x:x\in A\land x\in C$`, r`$x\in C\Rightarrow x\notin A\cap\overline{B}\cap\overline{C}$, ו־$x\in C\overset{Add.}{\Longrightarrow}x\in\overline{B}\cup C\Rightarrow x\in A\cap(\overline{B}\cup C)$`, r`סתירה לשוויון $\Rightarrow A\cap C=\varnothing$`])),
    ],
  },
  {
    id: 'G2074', lesson: 'L7', title: 'הרצאה 7: שאלה מבחינות, שוויון דרך הפרשים', pdf: SLIDES, page: 8,
    ex: [
      ex('E20707', 'בחינות 1', r`<p>(שאלה מבחינות) הוכיחו כי $\forall A,B:(A\cap\overline{B})\cup(B\cap\overline{A})=\varnothing\Leftrightarrow A=B$.</p>`, sol('E20707', 'L7', r`נכון`, [
        st(r`תהיינה $A$, $B$ קבוצות כלשהן. מוכיחים כל כיוון לחוד.`, ['L6.two-directions']),
        st(r`$\Leftarrow$: נתון $A=B$; מציבים $B:=A$: $(A\cap\overline{A})\cup(A\cap\overline{A})=\varnothing\cup\varnothing=\varnothing$ (5.2, 1.1).`, ['L6.two-directions', 'H.set-5-2', 'H.set-1-1']),
        st(r`$\Rightarrow$: נתון $(A\cap\overline{B})\cup(B\cap\overline{A})=\varnothing$. נניח בשלילה ש־$A\ne B$: קיים $x$ עם $x\in A\land x\notin B$, או עם $x\in B\land x\notin A$.`, ['L7.contradiction']),
        st(r`במקרה הראשון $x\in A\land x\in\overline{B}$, כלומר $x\in A\cap\overline{B}$, ולכן $x\in(A\cap\overline{B})\cup(B\cap\overline{A})$ (Addition). במקרה השני באותו אופן $x\in B\cap\overline{A}$.`, ['L6.ops', 'H.add']),
        st(r`בשני המקרים יש איבר באיחוד, בסתירה לכך שהוא ריק. ההנחה בשלילה לא אפשרית, ולכן $A=B$. $\square$`, ['L7.contradiction']),
      ], [r`$\Leftarrow$: $A=B\Rightarrow(A\cap\overline{A})\cup(A\cap\overline{A})=\varnothing$`, r`$\Rightarrow$: נניח $A\ne B\Rightarrow\exists x:(x\in A\land x\notin B)\lor(x\in B\land x\notin A)$`, r`$\Rightarrow x\in A\cap\overline{B}\lor x\in B\cap\overline{A}\Rightarrow x\in(A\cap\overline{B})\cup(B\cap\overline{A})$`, r`סתירה ל־$(A\cap\overline{B})\cup(B\cap\overline{A})=\varnothing$`])),
    ],
  },
  {
    id: 'G2075', lesson: 'L7', title: 'הרצאה 7: למה לא שוויון', pdf: SLIDES, page: 13,
    ex: [
      ex('E20708', 'ד', r`<p>תכונה ד' של קבוצת החזקה היא $P(A)\cup P(B)\subseteq P(A\cup B)$. למה לא $=$? הראו שהשוויון $P(A)\cup P(B)=P(A\cup B)$ לא נכון לכל $A$, $B$.</p>`, sol('E20708', 'L7', r`$A=\{1\}$, $B=\{2\}$: $\{1,2\}\in P(A\cup B)$ אבל $\{1,2\}\notin P(A)\cup P(B)$.`, [
        st(r`תת־קבוצה של $A\cup B$ יכולה לקחת איברים <b>משתיהן</b>, ואז היא לא מוכלת באף אחת מהן לבד. מחפשים כזו בקבוצות קטנות: $A=\{1\}$, $B=\{2\}$.`, ['L7.power-ops', 'L5.small-sets']),
        st(r`$A\cup B=\{1,2\}$, ולכן $\{1,2\}\in P(A\cup B)$.`, ['L7.power-set']),
        st(r`$P(A)=\{\varnothing,\{1\}\}$, $P(B)=\{\varnothing,\{2\}\}$, ו־$P(A)\cup P(B)=\{\varnothing,\{1\},\{2\}\}$: $\{1,2\}$ לא שם. לכן $P(A)\cup P(B)\ne P(A\cup B)$.`, ['L7.power-set', 'L6.ops'], r`ספירה נותנת את אותו דבר: $|P(A\cup B)|=2^2=4$, ו־$|P(A)\cup P(B)|=3$.`),
      ], [r`$A=\{1\},\ B=\{2\}$`, r`$P(A\cup B)=\{\varnothing,\{1\},\{2\},\{1,2\}\}$`, r`$P(A)\cup P(B)=\{\varnothing,\{1\},\{2\}\}$`, r`$\{1,2\}\in P(A\cup B)\setminus(P(A)\cup P(B))$`])),
    ],
  },
  {
    id: 'G2076', lesson: 'L7', title: 'הרצאה 7: קבוצת החזקה, שאלה אמריקאית', pdf: SLIDES, page: 16,
    ex: [
      ex('E20709', 'אמריקאית', r`<p>(שאלה אמריקאית) $A=\{1,\{1\}\}$. מה בהכרח נכון?</p><p>א. $\{\varnothing\}\in P(A)$</p><p>ב. $A=\{1,\{1\}\}\subseteq P(A)$</p><p>ג. $\{\varnothing,\{1\}\}\in P(A)$</p><p>ד. $P(A)\setminus A=\{\varnothing,\{\{1\}\},\{1,\{1\}\}\}$</p>`, sol('E20709', 'L7', r`ד`, [
        st(r`רושמים את $P(A)$ במפורש: ל־$A$ שני איברים, $1$ ו־$\{1\}$, ולכן $2^2=4$ תת־קבוצות: $P(A)=\{\varnothing,\{1\},\{\{1\}\},\{1,\{1\}\}\}$.`, ['L7.list-power', 'L7.power-count']),
        st(r`א': $\{\varnothing\}\in P(A)\Leftrightarrow\{\varnothing\}\subseteq A\Leftrightarrow\varnothing\in A$. $\varnothing$ אינו איבר של $A$, ולכן לא נכון.`, ['L7.power-set', 'L5.member-vs-subset'], r`$\varnothing\in P(A)$ תמיד, אבל $\{\varnothing\}$ היא קבוצה אחרת: הקבוצה שאיברה $\varnothing$.`),
        st(r`ב': $A\subseteq P(A)$ דורש $1\in P(A)$. איברי $P(A)$ הם קבוצות, ו־$1$ איננו קבוצה. לא נכון.`, ['L7.power-set', 'L5.subset']),
        st(r`ג': $\{\varnothing,\{1\}\}\in P(A)\Leftrightarrow\{\varnothing,\{1\}\}\subseteq A$, ו־$\varnothing\notin A$. לא נכון.`, ['L7.power-set']),
        st(r`ד': מ־$P(A)$ מוציאים את איברי $A$: $\{1\}\in A$ יוצא, ו־$1$ ממילא לא ב־$P(A)$. נשארים $\{\varnothing,\{\{1\}\},\{1,\{1\}\}\}$: נכון.`, ['L7.list-power', 'L6.ops']),
      ], [r`$P(A)=\{\varnothing,\{1\},\{\{1\}\},\{1,\{1\}\}\}$`, r`א: $\varnothing\notin A\Rightarrow\{\varnothing\}\notin P(A)$`, r`ב: $1\notin P(A)\Rightarrow A\not\subseteq P(A)$`, r`ג: $\varnothing\notin A\Rightarrow\{\varnothing,\{1\}\}\notin P(A)$`, r`ד: $P(A)\setminus A=\{\varnothing,\{\{1\}\},\{1,\{1\}\}\}$ ✓`])),
    ],
  },
  {
    id: 'G2077', lesson: 'L7', title: 'הרצאה 7: זוג סדור כקבוצה', pdf: SLIDES, page: 17,
    ex: [
      ex('E20710', 'הערה א', r`${PAIR}<p>א. $(a,b):=\{a,\{a,b\}\}$</p>`, sol('E20710', 'L7', r`מקיימת: $\{a,\{a,b\}\}=\{c,\{c,d\}\}\Rightarrow a=c\land b=d$ (והכיוון ההפוך בהצבה).`, [
        st(r`$\Leftarrow$: אם $a=c$ ו־$b=d$, מציבים ומקבלים $\{a,\{a,b\}\}=\{c,\{c,d\}\}$. נשאר $\Rightarrow$: נתון $\{a,\{a,b\}\}=\{c,\{c,d\}\}$ עם $a,b,c,d\in U$.`, ['L6.two-directions', 'L7.pair']),
        st(r`$a\in\{c,\{c,d\}\}$, ולכן $a=c$ או $a=\{c,d\}$. $a\in U$ אינו קבוצה, ולכן $a\ne\{c,d\}$, ומכאן $a=c$.`, ['L5.set-equal'], r`בלי ההנחה ש־$a$ אינו קבוצה צריך לפסול את $a=\{c,d\}$ ו־$c=\{a,b\}$ יחד, כלומר $a\in c\in a$; את זה פוסלת אקסיומת היסוד של תורת הקבוצות, שאינה בחומר.`),
        st(r`גם $\{a,b\}\in\{c,\{c,d\}\}=\{a,\{a,d\}\}$, ו־$\{a,b\}$ היא קבוצה ו־$a$ לא, ולכן $\{a,b\}=\{a,d\}$.`, ['L5.set-equal']),
        st(r`אם $b=a$ אז $\{a\}=\{a,d\}$, ולכן $d=a=b$. אחרת $b\in\{a,d\}$ ו־$b\ne a$, ולכן $b=d$. בשני המקרים $a=c\land b=d$. $\square$`, ['L5.set-equal']),
      ], [r`$\{a,\{a,b\}\}=\{c,\{c,d\}\}\Rightarrow a\in\{c,\{c,d\}\}\Rightarrow a=c$ ($a$ אינו קבוצה)`, r`$\{a,b\}\in\{a,\{a,d\}\}\Rightarrow\{a,b\}=\{a,d\}$`, r`$b=a\Rightarrow d=a=b$; $b\ne a\Rightarrow b=d$`])),
      ex('E20711', 'הערה ב', r`${PAIR}<p>ב. $(a,b):=\{\{a\},\{a,b\}\}$</p>`, sol('E20711', 'L7', r`מקיימת: $\{\{a\},\{a,b\}\}=\{\{c\},\{c,d\}\}\Rightarrow a=c\land b=d$ (והכיוון ההפוך בהצבה).`, [
        st(r`$\Leftarrow$ בהצבה. $\Rightarrow$: נתון $\{\{a\},\{a,b\}\}=\{\{c\},\{c,d\}\}$. מבחינים בין שני מקרים.`, ['L6.two-directions', 'L7.pair']),
        st(r`מקרה 1, $a=b$: צד שמאל הוא $\{\{a\}\}$, קבוצה בת איבר אחד. לכן $\{c\}=\{a\}$ ו־$\{c,d\}=\{a\}$, כלומר $c=a$ ו־$d=a=b$.`, ['L5.set-equal']),
        st(r`מקרה 2, $a\ne b$: $\{a,b\}$ בת שני איברים. $\{a\}$ שייכת לצד ימין: $\{a\}=\{c\}$ או $\{a\}=\{c,d\}$; בשני המקרים $c=a$.`, ['L5.set-equal'], r`אם $\{a\}=\{c,d\}$ אז $c=d=a$, וגם אז $c=a$.`),
        st(r`אם $c=d$ צד ימין היה $\{\{a\}\}$, בן איבר אחד, בעוד שצד שמאל בן שניים ($\{a\}\ne\{a,b\}$). לכן $c\ne d$, ו־$\{a,b\}=\{c,d\}=\{a,d\}$. $b\ne a$ ו־$b\in\{a,d\}$, ולכן $b=d$. $\square$`, ['L5.set-equal']),
      ], [r`$a=b$: $\{\{a\}\}=\{\{c\},\{c,d\}\}\Rightarrow c=d=a$`, r`$a\ne b$: $\{a\}\in\{\{c\},\{c,d\}\}\Rightarrow c=a$`, r`$c\ne d$ (מספר איברים) $\Rightarrow\{a,b\}=\{a,d\}\Rightarrow b=d$`])),
    ],
  },
];

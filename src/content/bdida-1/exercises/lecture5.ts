import type { ExerciseGroup } from '../../types';
import { r, st, sol, ex } from './_shared';

/*
 * The practice of Gilad's slides "הרצאה מס 5" that was not assigned, as in-lesson exercises (no `homework`): the past-exam MC of
 * slide 12, and the even parts (ב, ד, ו) of booklet printed page 106 question 2 that slides 20–21 solve in class (the odd parts
 * are set 7 homework). Slides 10–11 and 13–14 work homework (set 5 questions 8 and 10): those stay in set5.ts. The MC answer is
 * not on the slide: ours, checked part by part. Ids: lecture N owns E(20000+100N)+ / G(2000+10N)+, so lecture 5 is E20500–E20599,
 * G2050–G2059.
 */

const SLIDES = '/data/bdida-1/lessons/lesson 5/הרצאה מס 5.pdf';

const Q2 = r`<p>תהיינה $A$, $B$, $C$ קבוצות <u>סופיות</u> כלשהן (החלקיות לקבוצה אוניברסלית $U$ נתונה). קבעו אם הטיעון תקף או לא; אם אינו תקף, הראו זאת באמצעות דוגמה נגדית.</p>`;
const CEX = r`$D_x:=\mathbb Z$, $P(x):=x<0$, $Q(x):=x\ge0$`;

export const lecture5: ExerciseGroup[] = [
  {
    id: 'G2050', lesson: 'L5', title: 'הרצאה 5: הוכחה או הפרכה, שאלה מבחינות', pdf: SLIDES, page: 12,
    ex: [
      ex('E20500', '1', r`<p>(שאלה מבחינות) איזו מהטענות הבאות בהכרח נכונה?</p><p>א. $\forall x:[P(x)\oplus Q(x)]\Rightarrow\forall x:P(x)\oplus\forall x:Q(x)$</p><p>ב. $\exists x:[P(x)\land Q(x)]\Rightarrow\exists x:P(x)\land\exists x:Q(x)$</p><p>ג. $\exists x:[P(x)\oplus Q(x)]\Rightarrow\exists x:P(x)\oplus\exists x:Q(x)$</p><p>ד. $\exists x:P(x)\land\exists x:Q(x)\Rightarrow\exists x:(P(x)\land Q(x))$</p>`, sol('E20500', 'L5', r`ב`, [
        st(r`ברירת המחדל: מנסים להפריך כל אפשרות באותה בנייה, ${CEX}. בכל $x$ בדיוק אחד מ־$P(x)$, $Q(x)$ נכון, ולכן $P(x)\oplus Q(x)$ אמת לכל $x$.`, ['L5.disprove-first', 'L1.connectives']),
        st(r`א': ההנחה $\forall x(P\oplus Q)$ היא $T$. המסקנה: $\forall x:x<0$ ו־$\forall x:x\ge0$ שניהם $F$, ו־$F\oplus F\equiv F$. $T\to F$: הופרכה.`, ['L4.counterexample']),
        st(r`ג': ההנחה $\exists x(P\oplus Q)$ היא $T$ (למשל $x=0$). המסקנה: $\exists x:x<0$ ו־$\exists x:x\ge0$ שניהם $T$, ו־$T\oplus T\equiv F$. הופרכה.`, ['L4.counterexample']),
        st(r`ד': ההנחה $T$ (יש שלילי ויש אי־שלילי), והמסקנה "יש מספר שגם שלילי וגם אי־שלילי" $F$. הופרכה.`, ['L4.counterexample']),
        st(r`ב' אי אפשר להפריך, ולכן מוכיחים: E.I נותן $x_1$ מסוים עם $P(x_1)\land Q(x_1)$; ב־Simplification כל אחד לחוד, ומכל אחד E.G.`, ['L5.ei-eg', 'H.ei', 'H.simp', 'H.eg'], r`"בהכרח נכונה" פירושו תקפה לכל תחום ולכל פרדיקטים: דוגמה נגדית אחת פוסלת אפשרות, ואת הנותרת צריך להוכיח, לא רק לבדוק על הבנייה.`),
      ], [CEX, r`א: $T\to F\oplus F\equiv T\to F$: הופרכה`, r`ג: $T\to T\oplus T\equiv T\to F$: הופרכה`, r`ד: $T\land T\to F$: הופרכה`, r`ב: $\exists x(P(x)\land Q(x))\overset{E.I}{\Rightarrow}P(x_1)\land Q(x_1)\overset{E.G}{\Rightarrow}\exists x:P(x)\land\exists x:Q(x)$`, r`התשובה: ב`])),
    ],
  },
  {
    id: 'G2051', lesson: 'L5', title: 'הרצאה 5: טיעונים על קבוצות (הסעיפים הזוגיים)', pdf: SLIDES, page: 20,
    ex: [
      ex('E20501', '2ב', r`${Q2}<p>$A\subset B\Rightarrow A\subseteq B$</p>`, sol('E20501', 'L5', r`תקף`, [
        st(r`לפי ההגדרה $A\subset B\leftrightarrow(\forall x:x\in A\to x\in B)\land(\exists x:x\in B\land x\notin A)$.`, ['L5.subset']),
        st(r`ב־Simplification נשאר החלק הראשון, $\forall x:x\in A\to x\in B$, שהוא בדיוק $A\subseteq B$.`, ['H.simp', 'L5.subset'], r`בשקף: "הוכחנו באמצעות simplification".`),
      ], [r`$A\subset B\equiv(\forall x:x\in A\to x\in B)\land(\exists x:x\in B\land x\notin A)$`, r`$\overset{Simp.}{\Rightarrow}\forall x:x\in A\to x\in B\equiv A\subseteq B$`])),
      ex('E20502', '2ד', r`${Q2}<p>$A=B\Rightarrow|A|=|B|$</p>`, sol('E20502', 'L5', r`תקף`, [
        st(r`$A=B$ פירושו שיש להן בדיוק אותם איברים, ו־$|A|$ סופר את האיברים (השונים). אותם איברים, ולכן אותו מספר איברים.`, ['L5.set-equal'], r`בשקף: "אם שתי קבוצות הן שוות אז ודאי הגודל שלהן שווה". הכיוון ההפוך, סעיף ג', אינו תקף.`),
      ], [r`$A=B\Rightarrow$ אותם איברים $\Rightarrow|A|=|B|$`])),
      ex('E20503', '2ו', r`${Q2}<p>$A\subseteq B\Rightarrow A=B$</p>`, sol('E20503', 'L5', r`לא תקף: $A=\{1\}$, $B=\{1,2\}$.`, [
        st(r`מנסים להפריך בקבוצות קטנות: הכלה ממש, $A=\{1\}\subseteq B=\{1,2\}$.`, ['L5.small-sets', 'L5.subset']),
        st(r`$2\in B$ ו־$2\notin A$, ולכן $A\ne B$: ההנחה $T$ והמסקנה $F$.`, ['L5.set-equal', 'L4.counterexample'], r`בשקף הדוגמה היא $\mathbb N\subseteq\mathbb Z$ ו־$\mathbb N\ne\mathbb Z$. היא מראה את הרעיון, אבל השאלה בחוברת מדברת על קבוצות <b>סופיות</b>, ולכן במבחן עדיפה דוגמה סופית.`),
      ], [r`$A=\{1\},\ B=\{1,2\}$: $A\subseteq B\equiv T$`, r`$2\in B,\ 2\notin A\Rightarrow A=B\equiv F$`, r`$T\to F\Rightarrow$ אינו תקף`])),
    ],
  },
];

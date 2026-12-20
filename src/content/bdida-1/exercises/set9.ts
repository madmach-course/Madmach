import type { ExerciseGroup } from '../../types';
import { CH2, r, st, sol, ex } from './_shared';

/*
 * Booklet chapter 2, "מבוא לתורת הקבוצות – תרגיל בית מס' 9" (printed 126, PDF 41), assigned at lesson 7: "שאלות: 1, 2, 3, 6, 7",
 * every part of each. Questions 4–5 (ordered pairs as sets) were not assigned. Question 2's hint cites "עמוד 127" for
 * $P(A)\subseteq P(B)\leftrightarrow A\subseteq B$; the claim is tutorial 9 question 4 on printed 123 (PDF 38), stated there without
 * a proof, so L7.s8 proves it. Slides 24–25 of lecture 7 solve 6ב, 7א and 7ה in class: they stay here as homework, and L7.s14 keeps
 * only the method. The course's posted solution to set 9 is not in the repo: answers are ours, checked by brute force over the
 * subsets of $\{1,2,3\}$ (identities) and by computing each counterexample. Ids: E8000–E8999, G800–G899.
 */

const Q1 = r`<p>בכל אחד מהסעיפים הבאים, תנו דוגמה לקבוצה $A$ המקיימת את התנאי בו:</p>`;
const Q3 = r`<p>הוכיחו/הפריכו כי:</p>`;
const Q6 = r`<p>הוכיחו כי:</p>`;
const Q7 = r`<p>הוכיחו/הפריכו כי:</p>`;

/** The first step of every product proof: what has to be shown, and the pair it is shown on. */
const pairIntro = (claim: string) => st(r`צ"ל: $\forall (x,y):(x,y)\in ${claim}$. כל איבר של מכפלה קרטזית הוא זוג סדור, ולכן מספיק לעבור על זוגות. יהי $(x,y)$ זוג כלשהו.`, ['L7.product-proof', 'L7.product']);

export const set9: ExerciseGroup[] = [
  {
    id: 'G800', lesson: 'L7', homework: 'L7', title: 'תרגיל בית 9, שאלה 1: קבוצה שחלק מאיבריה הם תת־קבוצות שלה', pdf: CH2, page: 41,
    ex: [
      ex('E8000', '1א', r`${Q1}<p>א. $|A\cap P(A)|=1$</p>`, sol('E8000', 'L7', r`למשל $A=\{\varnothing\}$: $A\cap P(A)=\{\varnothing\}$.`, [
        st(r`$A\cap P(A)$ הם האיברים של $A$ שהם גם תת־קבוצות של $A$. מחפשים קבוצה שבדיוק אחד מאיבריה הוא תת־קבוצה שלה.`, ['L7.power-set', 'L6.ops'], r`$X\in A\cap P(A)\Leftrightarrow X\in A\land X\subseteq A$: האיבר צריך להיות קבוצה, ולהיות מוכל ב־$A$.`),
        st(r`$\varnothing$ מוכלת בכל קבוצה, ולכן אם $\varnothing\in A$ אז $\varnothing\in A\cap P(A)$. ניקח $A=\{\varnothing\}$: איברה היחיד הוא $\varnothing$.`, ['L7.power-set', 'L5.subset']),
        st(r`$P(A)=\{\varnothing,\{\varnothing\}\}$, ולכן $A\cap P(A)=\{\varnothing\}\cap\{\varnothing,\{\varnothing\}\}=\{\varnothing\}$, ו־$|A\cap P(A)|=1$.`, ['L7.power-set', 'L6.ops']),
      ], [r`$A=\{\varnothing\}$`, r`$P(A)=\{\varnothing,\{\varnothing\}\}$`, r`$A\cap P(A)=\{\varnothing\}\Rightarrow|A\cap P(A)|=1$`])),
      ex('E8001', '1ב', r`${Q1}<p>ב. $|A\cap P(A)|=2$</p>`, sol('E8001', 'L7', r`למשל $A=\{\varnothing,\{\varnothing\}\}$: $A\cap P(A)=A$, עם 2 איברים.`, [
        st(r`מוסיפים לדוגמה של א' איבר שגם הוא תת־קבוצה: $\{\varnothing\}\subseteq A$ כש־$\varnothing\in A$. ניקח $A=\{\varnothing,\{\varnothing\}\}$.`, ['L7.power-set', 'L5.member-vs-subset'], r`$\{\varnothing\}\subseteq A\Leftrightarrow\varnothing\in A$: קבוצה בת איבר אחד מוכלת ב־$A$ אם"ם האיבר שלה ב־$A$.`),
        st(r`$P(A)=\{\varnothing,\{\varnothing\},\{\{\varnothing\}\},\{\varnothing,\{\varnothing\}\}\}$. שני איברי $A$, $\varnothing$ ו־$\{\varnothing\}$, נמצאים בה.`, ['L7.power-set']),
        st(r`לכן $A\cap P(A)=\{\varnothing,\{\varnothing\}\}$ ו־$|A\cap P(A)|=2$.`, ['L6.ops']),
      ], [r`$A=\{\varnothing,\{\varnothing\}\}$`, r`$P(A)=\{\varnothing,\{\varnothing\},\{\{\varnothing\}\},A\}$`, r`$A\cap P(A)=\{\varnothing,\{\varnothing\}\}\Rightarrow|A\cap P(A)|=2$`])),
      ex('E8002', '1ג', r`${Q1}<p>ג. $|A\cap P(A)|=3$</p>`, sol('E8002', 'L7', r`למשל $A=\{\varnothing,\{\varnothing\},\{\{\varnothing\}\}\}$: $A\cap P(A)=A$, עם 3 איברים.`, [
        st(r`ממשיכים באותו כיוון: מוסיפים את $\{\{\varnothing\}\}$, שמוכלת ב־$A$ כי $\{\varnothing\}\in A$. ניקח $A=\{\varnothing,\{\varnothing\},\{\{\varnothing\}\}\}$.`, ['L7.power-set', 'L5.member-vs-subset']),
        st(r`כל איבר של $A$ הוא תת־קבוצה שלה: $\varnothing\subseteq A$ תמיד; $\{\varnothing\}\subseteq A$ כי $\varnothing\in A$; $\{\{\varnothing\}\}\subseteq A$ כי $\{\varnothing\}\in A$. לכן שלושתם ב־$P(A)$.`, ['L7.power-set', 'L5.subset']),
        st(r`$A\cap P(A)=A$, ו־$|A\cap P(A)|=|A|=3$.`, ['L6.ops']),
      ], [r`$A=\{\varnothing,\{\varnothing\},\{\{\varnothing\}\}\}$`, r`$\varnothing\subseteq A,\ \{\varnothing\}\subseteq A,\ \{\{\varnothing\}\}\subseteq A$`, r`$A\cap P(A)=A\Rightarrow|A\cap P(A)|=3$`])),
    ],
  },
  {
    id: 'G801', lesson: 'L7', homework: 'L7', title: 'תרגיל בית 9, שאלה 2: קבוצת החזקה של איחוד', pdf: CH2, page: 41,
    ex: [
      ex('E8003', '2', r`<p>הוכיחו כי: $\forall A,B:P(A\cup B)=P(A)\cup P(B)\leftrightarrow A\subseteq B\lor B\subseteq A$.</p><p>(רמז: השתמשו בטענה $\forall A,B:P(A)\subseteq P(B)\leftrightarrow A\subseteq B$ שבעמוד 127, אשר הוכחה בתרגול.)</p>`, sol('E8003', 'L7', r`הוכחה בשני כיוונים: $\Leftarrow$ בהצבה ובטענת הרמז, $\Rightarrow$ בדרך השלילה עם הקבוצה $\{a,b\}$.`, [
        st(r`תהיינה $A$, $B$ קבוצות כלשהן. מוכיחים כל כיוון לחוד.`, ['L6.two-directions']),
        st(r`$\Leftarrow$: נתון $A\subseteq B\lor B\subseteq A$. נניח $A\subseteq B$ (המקרה השני סימטרי). אז $A\cup B=B$ (1.4), ולפי טענת הרמז $P(A)\subseteq P(B)$, ולכן $P(A)\cup P(B)=P(B)$ (1.4).`, ['L7.power-mono', 'H.set-1-4']),
        st(r`מכאן $P(A\cup B)=P(B)=P(A)\cup P(B)$. אם $B\subseteq A$ מחליפים את התפקידים ומקבלים את אותו שוויון.`, ['L7.power-mono', 'H.set-1-2']),
        st(r`$\Rightarrow$: נתון $P(A\cup B)=P(A)\cup P(B)$. נניח בשלילה ש־$A\not\subseteq B$ וגם $B\not\subseteq A$: קיים $a\in A$ עם $a\notin B$, וקיים $b\in B$ עם $b\notin A$.`, ['L7.contradiction', 'L5.subset'], r`שלילת $A\subseteq B\lor B\subseteq A$ היא (דה־מורגן) $A\not\subseteq B\land B\not\subseteq A$, ו־$A\not\subseteq B$ פירושו שיש איבר ב־$A$ שאינו ב־$B$.`),
        st(r`$\{a,b\}\subseteq A\cup B$, ולכן $\{a,b\}\in P(A\cup B)=P(A)\cup P(B)$: $\{a,b\}\in P(A)$ או $\{a,b\}\in P(B)$, כלומר $\{a,b\}\subseteq A$ או $\{a,b\}\subseteq B$.`, ['L7.power-set', 'L6.ops']),
        st(r`אבל $\{a,b\}\subseteq A$ נותן $b\in A$, ו־$\{a,b\}\subseteq B$ נותן $a\in B$: שתי האפשרויות סותרות את בחירת $a$ ו־$b$. ההנחה בשלילה הופרכה, ולכן $A\subseteq B\lor B\subseteq A$. $\square$`, ['L7.contradiction']),
      ], [
        r`$\Leftarrow$: $A\subseteq B\Rightarrow A\cup B=B\ \land\ P(A)\subseteq P(B)\Rightarrow P(A)\cup P(B)=P(B)=P(A\cup B)$`,
        r`$\Rightarrow$: נניח $\exists a\in A\setminus B,\ \exists b\in B\setminus A$`,
        r`$\{a,b\}\subseteq A\cup B\Rightarrow\{a,b\}\in P(A\cup B)=P(A)\cup P(B)$`,
        r`$\Rightarrow\{a,b\}\subseteq A\lor\{a,b\}\subseteq B\Rightarrow b\in A\lor a\in B$: סתירה`,
      ])),
    ],
  },
  {
    id: 'G802', lesson: 'L7', homework: 'L7', title: 'תרגיל בית 9, שאלה 3: הוכחה או הפרכה עם קבוצת חזקה', pdf: CH2, page: 41,
    ex: [
      ex('E8004', '3א', r`${Q3}<p>א. $\forall A,B:P(A)\in P(B)\to A\in B$</p>`, sol('E8004', 'L7', r`נכון`, [
        st(r`תהיינה $A$, $B$ קבוצות כלשהן. נתון: $P(A)\in P(B)$. צ"ל: $A\in B$.`, ['L6.two-directions']),
        st(r`לפי הגדרת קבוצת החזקה, $P(A)\in P(B)\Leftrightarrow P(A)\subseteq B$: כל איבר של $P(A)$ הוא איבר של $B$.`, ['L7.power-set']),
        st(r`לפי תכונה א', $A\in P(A)$. לכן $A\in B$. $\square$`, ['L7.power-set', 'L5.subset'], r`מ־$P(A)\subseteq B$ ו־$A\in P(A)$ מקבלים $A\in B$, לפי הגדרת ההכלה (U.I ו־M.P).`),
      ], [r`$P(A)\in P(B)\overset{\text{הגדרה}}{\Longleftrightarrow}P(A)\subseteq B$`, r`$A\in P(A)\ \land\ P(A)\subseteq B\Rightarrow A\in B$`])),
      ex('E8005', '3ב', r`${Q3}<p>ב. $\forall A,B:A\in B\to P(A)\in P(B)$</p>`, sol('E8005', 'L7', r`לא נכון: $A=\{1\}$, $B=\{\{1\}\}$.`, [
        st(r`$P(A)\in P(B)$ פירושו $P(A)\subseteq B$: כל תת־קבוצה של $A$, כולל $\varnothing$, צריכה להיות איבר של $B$. מנסים להפריך עם $B$ שיש בה את $A$ בלבד.`, ['L7.power-set', 'L5.small-sets']),
        st(r`$A=\{1\}$, $B=\{\{1\}\}$: $A\in B$ (ההנחה נכונה).`, ['L5.member-vs-subset']),
        st(r`$P(A)=\{\varnothing,\{1\}\}$, ו־$\varnothing\notin B$, ולכן $P(A)\not\subseteq B$, כלומר $P(A)\notin P(B)$ (המסקנה שגויה).`, ['L7.power-set'], r`$P(B)=\{\varnothing,\{\{1\}\}\}$, ו־$\{\varnothing,\{1\}\}$ אינה אחד משני האיברים האלה. בתרגול (שקף 16) הפריכו עם $B=\{\{1\},2\}$: אותה סיבה, $\varnothing\notin B$, ו־$P(B)=\{\varnothing,\{\{1\}\},\{2\},B\}$ בלי $P(A)$. כל זוג עם $A\in B$ ו־$\varnothing\notin B$ מפריך, כי $\varnothing\in P(A)$ תמיד.`),
      ], [r`$A=\{1\},\ B=\{\{1\}\}:\ A\in B$`, r`$P(A)=\{\varnothing,\{1\}\},\ P(B)=\{\varnothing,\{\{1\}\}\}$`, r`$P(A)\notin P(B)\Rightarrow$ הטענה לא נכונה`])),
      ex('E8006', '3ג', r`${Q3}<p>ג. $\forall A,B:P(A\Delta B)\ne P(A)\Delta P(B)$</p>`, sol('E8006', 'L7', r`נכון: $\varnothing$ נמצאת תמיד בצד שמאל ואף פעם לא בצד ימין.`, [
        st(r`תהיינה $A$, $B$ קבוצות כלשהן. כדי להראות שקבוצות שונות מספיק למצוא איבר שנמצא באחת ולא בשנייה.`, ['L7.power-ops', 'L5.set-equal']),
        st(r`לפי תכונה א', $\varnothing\in P(A\Delta B)$.`, ['L7.power-set']),
        st(r`גם $\varnothing\in P(A)$ וגם $\varnothing\in P(B)$, ולכן $\varnothing$ אינה באחת בדיוק מהן: $\varnothing\notin P(A)\Delta P(B)$.`, ['L7.power-set', 'L6.ops'], r`$X\in P(A)\Delta P(B)\Leftrightarrow X\in P(A)\oplus X\in P(B)$, ו־$T\oplus T\equiv F$.`),
        st(r`מצאנו איבר בצד שמאל שאינו בצד ימין, ולכן $P(A\Delta B)\ne P(A)\Delta P(B)$ לכל $A$, $B$. $\square$`, ['L7.power-ops']),
      ], [r`$\varnothing\in P(A\Delta B)$`, r`$\varnothing\in P(A)\land\varnothing\in P(B)\Rightarrow\varnothing\notin P(A)\Delta P(B)$`, r`$\Rightarrow P(A\Delta B)\ne P(A)\Delta P(B)$`])),
    ],
  },
  {
    id: 'G803', lesson: 'L7', homework: 'L7', title: 'תרגיל בית 9, שאלה 6: זהויות של מכפלה קרטזית', pdf: CH2, page: 41,
    ex: [
      ex('E8007', '6א', r`${Q6}<p>א. $\forall A,B,C:A\times(B\cap C)=(A\times B)\cap(A\times C)$</p>`, sol('E8007', 'L7', r`נכון`, [
        pairIntro(r`A\times(B\cap C)\leftrightarrow(x,y)\in(A\times B)\cap(A\times C)`),
        st(r`$(x,y)\in A\times(B\cap C)\Leftrightarrow x\in A\land y\in B\cap C\Leftrightarrow x\in A\land(y\in B\land y\in C)$ (הגדרת $\times$, הגדרת $\cap$).`, ['L7.product', 'L6.ops']),
        st(r`$\Leftrightarrow(x\in A\land y\in B)\land(x\in A\land y\in C)$: מכפילים את $x\in A$ ($p\equiv p\land p$) ומסדרים בחילוף ובקיבוץ.`, ['H.idempotent', 'H.commut', 'H.assoc']),
        st(r`$\Leftrightarrow(x,y)\in A\times B\land(x,y)\in A\times C\Leftrightarrow(x,y)\in(A\times B)\cap(A\times C)$ (הגדרת $\times$, הגדרת $\cap$). $\square$`, ['L7.product', 'L6.ops']),
      ], [r`$(x,y)\in A\times(B\cap C)\Leftrightarrow x\in A\land y\in B\land y\in C$`, r`$\Leftrightarrow(x\in A\land y\in B)\land(x\in A\land y\in C)$`, r`$\Leftrightarrow(x,y)\in A\times B\land(x,y)\in A\times C\Leftrightarrow(x,y)\in(A\times B)\cap(A\times C)$`])),
      ex('E8008', '6ב', r`${Q6}<p>ב. $\forall A,B,C:A\times(B\setminus C)=(A\times B)\setminus(A\times C)$</p>`, sol('E8008', 'L7', r`נכון`, [
        pairIntro(r`(A\times B)\setminus(A\times C)\leftrightarrow(x,y)\in A\times(B\setminus C)`),
        st(r`$(x,y)\in(A\times B)\setminus(A\times C)\Leftrightarrow(x,y)\in A\times B\land(x,y)\notin A\times C\Leftrightarrow(x\in A\land y\in B)\land(x\notin A\lor y\notin C)$.`, ['L7.product', 'L6.ops', 'H.dm'], r`$(x,y)\notin A\times C$ הוא $\neg(x\in A\land y\in C)$, ובדה־מורגן $x\notin A\lor y\notin C$.`),
        st(r`$\Leftrightarrow y\in B\land\big((x\in A\land x\notin A)\lor(x\in A\land y\notin C)\big)$: פילוג של $x\in A$ על ה־$\lor$.`, ['H.distrib', 'H.commut', 'H.assoc']),
        st(r`$x\in A\land x\notin A\equiv F$, ו־$F\lor q\equiv q$: $\Leftrightarrow y\in B\land(x\in A\land y\notin C)$.`, ['H.contra', 'H.identity']),
        st(r`$\Leftrightarrow x\in A\land(y\in B\land y\notin C)\Leftrightarrow x\in A\land y\in B\setminus C\Leftrightarrow(x,y)\in A\times(B\setminus C)$. $\square$`, ['L6.ops', 'L7.product']),
      ], [
        r`$(x,y)\in(A\times B)\setminus(A\times C)\Leftrightarrow(x\in A\land y\in B)\land(x\notin A\lor y\notin C)$`,
        r`$\Leftrightarrow y\in B\land\big((x\in A\land x\notin A)\lor(x\in A\land y\notin C)\big)$`,
        r`$\Leftrightarrow y\in B\land(F\lor(x\in A\land y\notin C))\Leftrightarrow x\in A\land(y\in B\land y\notin C)$`,
        r`$\Leftrightarrow x\in A\land y\in B\setminus C\Leftrightarrow(x,y)\in A\times(B\setminus C)$`,
      ])),
      ex('E8009', '6ג', r`${Q6}<p>ג. $\forall A,B,C:C=A\cup B\to A\times B\subseteq C\times C$</p>`, sol('E8009', 'L7', r`נכון`, [
        st(r`תהיינה $A,B,C$ קבוצות כלשהן. נתון: $C=A\cup B$. צ"ל: $\forall(x,y):(x,y)\in A\times B\to(x,y)\in C\times C$. יהי $(x,y)$ זוג כלשהו.`, ['L7.product-proof', 'L5.subset']),
        st(r`$(x,y)\in A\times B\Rightarrow x\in A\land y\in B$ (הגדרת $\times$).`, ['L7.product']),
        st(r`$x\in A\Rightarrow x\in A\cup B$ ו־$y\in B\Rightarrow y\in A\cup B$ (Addition והגדרת $\cup$). מהנתון $A\cup B=C$: $x\in C\land y\in C$.`, ['H.add', 'L6.ops', 'H.set-1-3']),
        st(r`$\Rightarrow(x,y)\in C\times C$ (הגדרת $\times$). $\square$`, ['L7.product']),
      ], [r`$(x,y)\in A\times B\Rightarrow x\in A\land y\in B$`, r`$\overset{Add.}{\Longrightarrow}x\in A\cup B\land y\in A\cup B\overset{C=A\cup B}{\Longrightarrow}x\in C\land y\in C$`, r`$\Rightarrow(x,y)\in C\times C$`])),
      ex('E8010', '6ד', r`${Q6}<p>ד. $\forall A,B:(A\times B)\cap(B\times A)=(A\cap B)\times(A\cap B)$</p>`, sol('E8010', 'L7', r`נכון`, [
        pairIntro(r`(A\times B)\cap(B\times A)\leftrightarrow(x,y)\in(A\cap B)\times(A\cap B)`),
        st(r`$(x,y)\in(A\times B)\cap(B\times A)\Leftrightarrow(x\in A\land y\in B)\land(x\in B\land y\in A)$ (הגדרת $\cap$ והגדרת $\times$ פעמיים).`, ['L6.ops', 'L7.product']),
        st(r`$\Leftrightarrow(x\in A\land x\in B)\land(y\in A\land y\in B)$: חילוף וקיבוץ של ה־$\land$.`, ['H.commut', 'H.assoc']),
        st(r`$\Leftrightarrow x\in A\cap B\land y\in A\cap B\Leftrightarrow(x,y)\in(A\cap B)\times(A\cap B)$. $\square$`, ['L6.ops', 'L7.product']),
      ], [r`$(x,y)\in(A\times B)\cap(B\times A)\Leftrightarrow x\in A\land y\in B\land x\in B\land y\in A$`, r`$\Leftrightarrow(x\in A\land x\in B)\land(y\in A\land y\in B)$`, r`$\Leftrightarrow x\in A\cap B\land y\in A\cap B\Leftrightarrow(x,y)\in(A\cap B)\times(A\cap B)$`])),
    ],
  },
  {
    id: 'G804', lesson: 'L7', homework: 'L7', title: 'תרגיל בית 9, שאלה 7: הוכחה או הפרכה עם מכפלה קרטזית', pdf: CH2, page: 41,
    ex: [
      ex('E8011', '7א', r`${Q7}<p>א. $\forall A,B,C:A\cup(B\times C)=(A\cup B)\times(A\cup C)$</p>`, sol('E8011', 'L7', r`לא נכון: $A=\{1\}$, $B=C=\varnothing$.`, [
        st(r`צד ימין הוא מכפלה, ולכן כל איבריו זוגות; בצד שמאל איברי $A$ לא חייבים להיות זוגות. מנסים להפריך: $B=C=\varnothing$ מבטל את $B\times C$, ו־$A=\{1\}$.`, ['L7.product-proof', 'L5.small-sets']),
        st(r`צד שמאל: $B\times C=\varnothing\times\varnothing=\varnothing$, ולכן $A\cup(B\times C)=\{1\}\cup\varnothing=\{1\}$.`, ['L7.product-props', 'H.set-1-1']),
        st(r`צד ימין: $A\cup B=A\cup C=\{1\}$, ולכן $(A\cup B)\times(A\cup C)=\{1\}\times\{1\}=\{(1,1)\}$.`, ['L7.product']),
        st(r`$\{1\}\ne\{(1,1)\}$: $1$ הוא מספר ו־$(1,1)$ הוא זוג סדור. הטענה הופרכה.`, ['L7.pair', 'L5.set-equal']),
      ], [r`$A=\{1\},\ B=C=\varnothing$`, r`$A\cup(B\times C)=\{1\}\cup\varnothing=\{1\}$`, r`$(A\cup B)\times(A\cup C)=\{1\}\times\{1\}=\{(1,1)\}$`, r`$\{1\}\ne\{(1,1)\}$`])),
      ex('E8012', '7ב', r`${Q7}<p>ב. $\forall A,B,C:A\cap(B\times C)=(A\cap B)\times(A\cap C)$</p>`, sol('E8012', 'L7', r`לא נכון: $A=B=C=\{1\}$.`, [
        st(r`גם כאן צד ימין מכיל רק זוגות. בוחרים $A$ שאין בה זוגות בכלל, כך ש־$A\cap(B\times C)=\varnothing$, וצד ימין לא ריק: $A=B=C=\{1\}$.`, ['L7.product-proof', 'L5.small-sets']),
        st(r`צד שמאל: $B\times C=\{(1,1)\}$, ו־$1\ne(1,1)$, ולכן $A\cap(B\times C)=\{1\}\cap\{(1,1)\}=\varnothing$.`, ['L7.product', 'L6.ops']),
        st(r`צד ימין: $A\cap B=A\cap C=\{1\}$, ולכן $(A\cap B)\times(A\cap C)=\{(1,1)\}\ne\varnothing$. הטענה הופרכה.`, ['L7.product']),
      ], [r`$A=B=C=\{1\}$`, r`$A\cap(B\times C)=\{1\}\cap\{(1,1)\}=\varnothing$`, r`$(A\cap B)\times(A\cap C)=\{1\}\times\{1\}=\{(1,1)\}\ne\varnothing$`])),
      ex('E8013', '7ג', r`${Q7}<p>ג. $\forall A,B,C:A\setminus(B\times C)=(A\setminus B)\times(A\setminus C)$</p>`, sol('E8013', 'L7', r`לא נכון: $A=\{1\}$, $B=C=\varnothing$.`, [
        st(r`אותה בנייה כמו ב־א': $B=C=\varnothing$ מבטל את המכפלה בצד שמאל, ו־$A=\{1\}$.`, ['L7.product-proof', 'L5.small-sets']),
        st(r`צד שמאל: $A\setminus(\varnothing\times\varnothing)=\{1\}\setminus\varnothing=\{1\}$.`, ['L7.product-props', 'H.set-6-1']),
        st(r`צד ימין: $A\setminus B=A\setminus C=\{1\}$, ולכן $(A\setminus B)\times(A\setminus C)=\{(1,1)\}$. $\{1\}\ne\{(1,1)\}$: הטענה הופרכה.`, ['L7.product', 'L7.pair']),
      ], [r`$A=\{1\},\ B=C=\varnothing$`, r`$A\setminus(B\times C)=\{1\}\setminus\varnothing=\{1\}$`, r`$(A\setminus B)\times(A\setminus C)=\{1\}\times\{1\}=\{(1,1)\}\ne\{1\}$`])),
      ex('E8014', '7ד', r`${Q7}<p>ד. $\forall A,B,C:A\Delta(B\times C)=(A\Delta B)\times(A\Delta C)$</p>`, sol('E8014', 'L7', r`לא נכון: $A=\{1\}$, $B=C=\varnothing$.`, [
        st(r`שוב $B=C=\varnothing$ ו־$A=\{1\}$.`, ['L7.product-proof', 'L5.small-sets']),
        st(r`צד שמאל: $A\Delta(\varnothing\times\varnothing)=\{1\}\Delta\varnothing=\{1\}$ (8.3).`, ['L7.product-props', 'H.set-8-3']),
        st(r`צד ימין: $A\Delta B=A\Delta C=\{1\}\Delta\varnothing=\{1\}$, ולכן $(A\Delta B)\times(A\Delta C)=\{(1,1)\}$. $\{1\}\ne\{(1,1)\}$: הטענה הופרכה.`, ['H.set-8-3', 'L7.product', 'L7.pair']),
      ], [r`$A=\{1\},\ B=C=\varnothing$`, r`$A\Delta(B\times C)=\{1\}\Delta\varnothing\overset{8.3}{=}\{1\}$`, r`$(A\Delta B)\times(A\Delta C)=\{1\}\times\{1\}=\{(1,1)\}\ne\{1\}$`])),
      ex('E8015', '7ה', r`${Q7}<p>ה. $\forall A,B:P(A\times B)=P(A)\times P(B)$</p>`, sol('E8015', 'L7', r`לא נכון: $A=\{1\}$, $B=\{2\}$.`, [
        st(r`מנסים להפריך בקבוצות של איבר אחד: $A=\{1\}$, $B=\{2\}$.`, ['L7.product-proof', 'L5.small-sets']),
        st(r`$A\times B=\{(1,2)\}$, ולכן $P(A\times B)=\{\varnothing,\{(1,2)\}\}$: 2 איברים.`, ['L7.product', 'L7.power-set']),
        st(r`$P(A)=\{\varnothing,\{1\}\}$, $P(B)=\{\varnothing,\{2\}\}$, ולכן $P(A)\times P(B)=\{(\varnothing,\varnothing),(\varnothing,\{2\}),(\{1\},\varnothing),(\{1\},\{2\})\}$: 4 איברים.`, ['L7.power-set', 'L7.product', 'L7.product-count'], r`בלי לרשום: $|P(A)\times P(B)|=|P(A)|\cdot|P(B)|=2\cdot2=4$ (עקרון המכפלה), ו־$|P(A\times B)|=2^{|A\times B|}=2^1=2$.`),
        st(r`מספר האיברים שונה, ולכן הקבוצות שונות. הטענה הופרכה.`, ['L7.power-count', 'L5.set-equal']),
      ], [r`$A=\{1\},\ B=\{2\}$`, r`$P(A\times B)=P(\{(1,2)\})=\{\varnothing,\{(1,2)\}\}$`, r`$P(A)\times P(B)=\{\varnothing,\{1\}\}\times\{\varnothing,\{2\}\}=\{(\varnothing,\varnothing),(\varnothing,\{2\}),(\{1\},\varnothing),(\{1\},\{2\})\}$`, r`$2\ne4\Rightarrow P(A\times B)\ne P(A)\times P(B)$`])),
    ],
  },
];

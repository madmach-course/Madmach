import type { Graph, Lesson } from '../../types';
import { book2, venn } from '../exercises/_shared';

const r = String.raw;

/*
 * Lecture 7 (2026-12-18), "קבוצת חזקה, זוגות סדורים, מכפלה קרטזית ויחסים". Built from Gilad's slides "הרצאה מס 7" (29 slides,
 * exported to PDF: every `page` is a slide). Slides 2–8 review lecture 6 with set 8 and the booklet's tutorial 8: their practice is
 * in `exercises/lecture7.ts` (in-lesson), except set 8 question 3ה, which is lesson 6 homework (E7006). Slides 24–25 work homework
 * (set 9 6ב, 7א, 7ה), so s14 keeps only the method, shown on the booklet's unassigned tutorial 7ג and 8א. Not in the slides: the
 * claim $P(A)\subseteq P(B)\leftrightarrow A\subseteq B$ (s8), which set 9 question 2 needs (its hint cites it); the proofs of the
 * product's properties ג–ד (s12) are from the booklet (printed 124–125), the slides only state them. The homework is set 9
 * (printed 126).
 * Ronit's tutorial slides "תרגול 6-7" (17 slides, exported next to the lecture's) repeat lecture 6 and slides 2–16 here: the same
 * set 8 question 3 parts, printed 112, the exam proofs, set 9 questions 1א–ב and 3, and slide 16's MC, with the same answers. Their
 * one addition, set 8 question 5ב (tutorial slide 9), is s2's worked example; s9 notes their ↔ form of the theorem.
 */

/** Grid points of a finite relation or product, on a plane with both axes from 0 to `n`. */
const grid = (pairs: [number, number][], n: number): Graph => ({
  x: [0, n], y: [0, n],
  points: pairs.map(([x, y]) => ({ x, y, label: `(${x},${y})`, side: 'right' as const, tone: 'in' as const })),
});
const AB = ['A', 'B'];
const A3: [number, number][] = [1, 2, 3].flatMap(a => [1, 2, 3].map(b => [a, b] as [number, number]));

export const L7: Lesson = {
  id: 'L7',
  n: 7,
  date: '2026-12-18',
  title: r`קבוצת חזקה, זוגות סדורים, מכפלה קרטזית ויחסים`,
  teacher: r`מר גלעד קוגן`,
  subtitle: r`הרצאה 7: חזרה על הוכחה והפרכה בתורת הקבוצות; איחוד וחיתוך של אוסף קבוצות; קבוצת החזקה ומספר איבריה; זוג סדור; מכפלה קרטזית ועקרון המכפלה; יחסים בינאריים`,
  pdf: '/data/bdida-1/lessons/lesson 7/הרצאה מס 7.pdf',
  sections: [
    {
      id: 'L7.s1',
      page: 2,
      title: r`חזרה: $A\cup B=A\cap B\leftrightarrow A=B$, עוד שתי הוכחות`,
      takeaway: r`
        <div class="stmt"><div class="k">הטענה (משיעור 6)</div><p>$\forall A,B:A\cup B=A\cap B\leftrightarrow A=B$. בשיעור 6 היא הוכחה בטבלה מעורבת; כאן עוד שתי הוכחות.</p></div>
        <div class="stmt"><div class="k">הכלה מול איחוד וחיתוך</div><ul><li>$X\subseteq Y\cap Z\Leftrightarrow X\subseteq Y\land X\subseteq Z$</li><li>$X\cup Y\subseteq Z\Leftrightarrow X\subseteq Z\land Y\subseteq Z$</li><li>$X=Y\Leftrightarrow X\subseteq Y\land Y\subseteq X$, ותמיד $A\cap B\subseteq A\cup B$ ו־$C\subseteq C$.</li></ul></div>
        <div class="stmt"><div class="k">שלוש דרכים לאותה טענה</div><p>טבלה (שיעור 6); איבר איבר, כל כיוון לחוד (הוכחה ב'); שרשרת $\Leftrightarrow$ של הכלות בעזרת הכללים שלמעלה (הוכחה ג').</p></div>
      `,
      body: r`
        <h4>הוכחה ב' (שקף 2): איבר איבר</h4>
        <p>תהיינה $A$, $B$ קבוצות כלשהן (החלקיות לקבוצה אוניברסלית $U$). מספיק להראות $A\cup B=A\cap B\Leftrightarrow A=B$. הכיוון $\Leftarrow$ בהצבה. ל־$\Rightarrow$: נתון $A\cup B=A\cap B$, וצ"ל $\forall x:x\in A\leftrightarrow x\in B\equiv\forall x:(x\in A\to x\in B)\land(x\in B\to x\in A)$. יהי $x\in U$ כלשהו:</p>
        $$x\in A\overset{Add.}{\Longrightarrow}x\in A\lor x\in B\overset{\cup}{\Longrightarrow}x\in A\cup B\overset{A\cup B=A\cap B}{\Longrightarrow}x\in A\cap B\overset{\cap}{\Longrightarrow}x\in A\land x\in B\overset{Simp.}{\Longrightarrow}x\in B$$
        $$x\in B\overset{Add.}{\Longrightarrow}x\in B\lor x\in A\overset{\cup}{\Longrightarrow}x\in B\cup A\overset{\text{חילוף}}{\Longrightarrow}x\in A\cup B\overset{A\cup B=A\cap B}{\Longrightarrow}x\in A\cap B\Longrightarrow x\in A\land x\in B\overset{Simp.}{\Longrightarrow}x\in A\ \square$$
        <h4>הוכחה ג' (שקף 3): שרשרת של הכלות</h4>
        $$\begin{aligned}A\cup B=A\cap B&\overset{=}{\Longleftrightarrow}(A\cup B\subseteq A\cap B)\land(A\cap B\subseteq A\cup B)\Longleftrightarrow(A\cup B\subseteq A\cap B)\land T\\&\Longleftrightarrow(A\cup B\subseteq A)\land(A\cup B\subseteq B)\Longleftrightarrow(A\subseteq A\land B\subseteq A)\land(A\subseteq B\land B\subseteq B)\\&\Longleftrightarrow(T\land B\subseteq A)\land(A\subseteq B\land T)\Longleftrightarrow B\subseteq A\land A\subseteq B\overset{=}{\Longleftrightarrow}A=B\end{aligned}$$
        <p>כל מעבר הוא אחד מהכללים שבכרטיס: $A\cap B\subseteq A\cup B$ נותן $T$; הכלה בחיתוך מתפרקת לשתי הכלות; הכלה של איחוד מתפרקת לשתי הכלות; $C\subseteq C$ נותן $T$.</p>
      `,
      book: book2(100),
    },
    {
      id: 'L7.s2',
      page: 4,
      title: r`תרגיל חזרה: הוכחה בחוקים כשיש $\Delta$`,
      takeaway: r`
        <div class="stmt"><div class="k">הדרך</div><p>פותחים כל $\Delta$ לפי 8.1 להפרשים, $X\Delta Y=(X\setminus Y)\cup(Y\setminus X)$; כל הפרש לחיתוך עם משלים (6.3); משלים של חיתוך בדה־מורגן (7.2); פותחים סוגריים בפילוג (3.1); ומוחקים כל חיתוך שיש בו $X\cap\overline{X}=\varnothing$ (5.2). בסוף מקפלים בחזרה (6.3, 3.1, 8.1) עד שמגיעים לצד השני.</p></div>
      `,
      body: r`
        <h4>דוגמה (תרגיל בית 8, שאלה 5ב; נפתרה בתרגול, שקף 9): $(A\Delta B)\cap A=A\setminus B$</h4>
        $$\begin{aligned}(A\Delta B)\cap A&\overset{8.1}{=}[(A\setminus B)\cup(B\setminus A)]\cap A\overset{6.3}{=}[(A\cap\overline{B})\cup(B\cap\overline{A})]\cap A\\&\overset{3.1}{=}(A\cap\overline{B}\cap A)\cup(B\cap\overline{A}\cap A)\overset{2.1,\,5.2}{=}(A\cap\overline{B})\cup\varnothing\overset{1.1}{=}A\cap\overline{B}\overset{6.3}{=}A\setminus B\end{aligned}$$
        <p>בשקף 4 מוכיחים כך שוויון שבו חיתוך נפגש עם הפרש סימטרי: נסו אותו למטה.</p>
      `,
      book: book2(113),
      practice: ['E20700'],
    },
    {
      id: 'L7.s3',
      page: 5,
      title: r`חזרה על תרגיל בית 8, שאלה 3: קודם להפריך, אחר כך להוכיח`,
      takeaway: r`
        <div class="stmt"><div class="k">ברירת המחדל: להפריך</div><p>לטענה על קבוצות מנסים קודם דוגמה נגדית בקבוצות קטנות: $\varnothing$, $\{1\}$, $\{2\}$, $\{3\}$. הרעיון: לבנות קבוצות שיוצרות חוסר שוויון בין שני האגפים. בטענת $\leftrightarrow$ בודקים כל כיוון לחוד. רק אחרי כמה ניסיונות הפרכה שלא הצליחו מוכיחים: איבר איבר ("טכניקת שייכות האיבר", שיעור 6) או בדרך השלילה.</p></div>
        <div class="stmt"><div class="k">הוכחה בדרך השלילה</div><p>כדי להוכיח $X=Y$ (או $X\subseteq Y$, או $X=\varnothing$) מניחים שלא, ומתרגמים את השלילה לאיבר:</p><ul><li>$X\ne Y\Leftrightarrow\exists x:(x\in X\land x\notin Y)\lor(x\in Y\land x\notin X)$</li><li>$X\not\subseteq Y\Leftrightarrow\exists x:x\in X\land x\notin Y$</li><li>$X\ne\varnothing\Leftrightarrow\exists x:x\in X$</li></ul><p>ואז מראים שהאיבר הזה סותר את הנתון.</p></div>
      `,
      body: r`
        <h4>דוגמת הפרכה (לא מהשקפים): $\forall A,B,C:A\cup B=A\cup C\leftrightarrow B=C$</h4>
        <p>$\Leftarrow$ נכון בהצבה. ל־$\Rightarrow$ מחפשים $B\ne C$ שה־$A$ "מסתירה" את ההבדל ביניהן: $A=\{1\}$, $B=\{1\}$, $C=\varnothing$. אז $A\cup B=\{1\}=A\cup C$, אבל $B\ne C$, והטענה הופרכה.</p>
        <h4>דוגמת הוכחה בשלילה (לא מהשקפים): $\forall A,B:A\subseteq B\to\overline{B}\subseteq\overline{A}$</h4>
        <p>נתון $A\subseteq B$. נניח בשלילה ש־$\overline{B}\not\subseteq\overline{A}$: קיים $x\in\overline{B}$ עם $x\notin\overline{A}$, כלומר $x\notin B$ ו־$x\in A$. אבל $x\in A$ ו־$A\subseteq B$ נותנים $x\in B$: סתירה. לכן $\overline{B}\subseteq\overline{A}$.</p>
        <p>בשקפים 5–6 עוברים כך על סעיפים ב', ד', ה', ו' של שאלה 3 בעמ' 115. ה' היה בשיעורי הבית של שיעור 6, והשאר נפתרו בשיעור: נסו את כולם למטה.</p>
      `,
      book: book2(115),
      practice: ['E20701', 'E20702', 'E7006', 'E20703'],
    },
    {
      id: 'L7.s4',
      page: 6,
      title: r`תרגיל מבחינה: חיתוך דרך הפרשים`,
      takeaway: r`
        <div class="stmt"><div class="k">הפרש מאיחוד, בחוקים</div><p>$X\setminus(Y\cup Z)$: קודם 6.3 ($X\cap\overline{Y\cup Z}$), ואז דה־מורגן 7.1 ($X\cap\overline{Y}\cap\overline{Z}$). משלים של הפרש: $\overline{Y\setminus Z}=\overline{Y\cap\overline{Z}}=\overline{Y}\cup Z$ (6.3, 7.2, 5.1).</p></div>
        <div class="stmt"><div class="k">"מוציאים גורם משותף"</div><p>שני סוגריים עם אותו איבר באיחוד מתקפלים לפי 3.2 מימין לשמאל: $(X\cup C)\cap(Y\cup C)=(X\cap Y)\cup C$. כש־$Y=\overline{X}$ נשאר $\varnothing\cup C=C$.</p></div>
      `,
      body: r`
        <h4>דוגמה (לא מהשקפים): $A\cup(\overline{A}\cap B)=A\cup B$</h4>
        $$A\cup(\overline{A}\cap B)\overset{3.2}{=}(A\cup\overline{A})\cap(A\cup B)\overset{5.2}{=}U\cap(A\cup B)=A\cup B$$
        <p>(החיתוך עם $U$ לא משנה דבר, כי כל הקבוצות חלקיות ל־$U$.) תרגיל מבחינה בשקף 6 בונה את החיתוך $A\cap B$ מאיחוד והפרשים: נסו אותו למטה.</p>
      `,
      practice: ['E20704'],
    },
    {
      id: 'L7.s5',
      page: 7,
      title: r`הפרש של הפרש (חוברת עמ' 112)`,
      takeaway: r`
        <div class="stmt"><div class="k">"מספיק להוכיח"</div><p>לפני הוכחה איבר איבר כותבים כל צד בחיתוכים ומשלימים, ואז השרשרת קצרה: $(A\setminus B)\setminus C=A\cap\overline{B}\cap\overline{C}$ ו־$A\setminus(B\setminus C)=A\cap(\overline{B}\cup C)$. ההפרש <b>אינו</b> קיבוצי: שני הביטויים שונים.</p></div>
        <div class="stmt"><div class="k">מנתון של שוויון למסקנה</div><p>כשהנתון הוא $X=Y$ והמסקנה על קבוצה אחרת, מניחים בשלילה את ההפך של המסקנה, ומוצאים איבר ששייך לאחד הצדדים ולא לשני: זו סתירה לנתון $X=Y$.</p></div>
      `,
      body: r`
        <h4>דוגמה (לא מהשקפים): $A\setminus B\subseteq A\setminus(B\cap C)$</h4>
        <p>מספיק להוכיח $A\cap\overline{B}\subseteq A\cap(\overline{B}\cup\overline{C})$ (6.3, 7.2). יהי $x\in U$ כלשהו:</p>
        $$x\in A\cap\overline{B}\Rightarrow x\in A\land x\in\overline{B}\overset{Add.}{\Longrightarrow}x\in A\land(x\in\overline{B}\lor x\in\overline{C})\Rightarrow x\in A\cap(\overline{B}\cup\overline{C})$$
        <p>בשקף 7 עובדים כך את סעיפים ג–ד מעמ' 112: נסו אותם למטה.</p>
      `,
      book: book2(112),
      practice: ['E20705', 'E20706'],
    },
    {
      id: 'L7.s6',
      page: 8,
      title: r`הוכחות מבחינות: טענת $\Leftrightarrow$ עם $\varnothing$`,
      takeaway: r`
        <div class="stmt"><div class="k">הדרך</div><p>כל כיוון לחוד. $\Leftarrow$ (נתון שוויון): מציבים ומצמצמים בחוקים. $\Rightarrow$ (נתון שקבוצה ריקה): מניחים בשלילה את ההפך, מוצאים איבר, ומראים שהוא נמצא בקבוצה ה"ריקה". בשלילת $A=B$ יש <b>שני</b> מקרים: $x\in A\setminus B$ או $x\in B\setminus A$.</p></div>
      `,
      body: r`
        <h4>דוגמה (לא מהשקפים): $A\setminus B=\varnothing\Rightarrow A\subseteq B$</h4>
        <p>נניח בשלילה ש־$A\not\subseteq B$: קיים $x\in A$ עם $x\notin B$, ולכן $x\in A\setminus B$, כלומר $A\setminus B\ne\varnothing$, בסתירה לנתון.</p>
        <p>שקף 8 הוא שאלה מבחינות מאותו סוג: נסו אותה למטה.</p>
      `,
      practice: ['E20707'],
    },
    {
      id: 'L7.s7',
      page: 9,
      title: r`הרחבת ההגדרות: איחוד וחיתוך של אוסף קבוצות`,
      takeaway: r`
        <div class="stmt"><div class="k">אוסף סופי של קבוצות</div><p>תהיינה $A_1,A_2,\dots,A_n$ ($n\in\mathbb N$) קבוצות החלקיות ל־$U$. מסמנים $\{A_i\}_{i=1}^n:=\{A_1,A_2,\dots,A_n\}$.</p></div>
        <div class="stmt"><div class="k">איחוד: "קיים $i$"</div><p>$\bigcup_{i=1}^nA_i:=A_1\cup A_2\cup\dots\cup A_n=\{a:\exists1\le i\le n:a\in A_i\}$, כלומר $a\in\bigcup_{i=1}^nA_i\leftrightarrow\exists1\le i\le n:a\in A_i$.</p></div>
        <div class="stmt"><div class="k">חיתוך: "לכל $i$"</div><p>$\bigcap_{i=1}^nA_i:=A_1\cap A_2\cap\dots\cap A_n=\{a:\forall1\le i\le n:a\in A_i\}$, כלומר $a\in\bigcap_{i=1}^nA_i\leftrightarrow\forall1\le i\le n:a\in A_i$.</p></div>
        <div class="stmt"><div class="k">אוסף אינסופי וסוגריים</div><p>אותן הגדרות עם $n\in\mathbb N$ (למשל $\bigcap_{n\in\mathbb N}A_n$). אין סדר קדימות בין פעולות על קבוצות: $\bigcap A_n\cup B$ אפשר לקרוא כ־$\left(\bigcap A_n\right)\cup B$ או כ־$\bigcap(A_n\cup B)$, ולכן כותבים סוגריים.</p></div>
      `,
      body: r`
        <h4>דוגמה (שקף 10): $A_n:=\left[\frac1n,1\right]$ לכל $n\in\mathbb N$, ו־$B:=\left(\frac12,\frac32\right)$</h4>
        <p>הקטעים $A_n$ גדלים שמאלה: $A_1=[1,1]=\{1\}$, $A_2=[\tfrac12,1]$, $A_3=[\tfrac13,1]$, …, וכולם מכילים את $1$.</p>
        <graph/>
        <p><b>קריאה ראשונה, $\left(\bigcap A_n\right)\cup B$:</b> $1$ בכל $A_n$, וכל $x\ne1$ אינו ב־$A_1=\{1\}$, ולכן $\bigcap_{n\in\mathbb N}A_n=\{1\}$. אז $\{1\}\cup\left(\frac12,\frac32\right)=\left(\frac12,\frac32\right)$.</p>
        <p><b>קריאה שנייה, $\bigcap(A_n\cup B)$:</b> $A_1\cup B=\{1\}\cup\left(\frac12,\frac32\right)=\left(\frac12,\frac32\right)$, ולכל $n\ge2$, $A_n\cup B=\left[\frac1n,\frac32\right)$. החיתוך של כולם הוא הקטן שבהם:</p>
        $$\left(\tfrac12,\tfrac32\right)\cap\left[\tfrac12,\tfrac32\right)\cap\left[\tfrac13,\tfrac32\right)\cap\dots=\left(\tfrac12,\tfrac32\right)$$
        <p>כאן שתי הקריאות נותנות אותה תוצאה, אבל זה מקרה: בלי סוגריים הביטוי לא מוגדר היטב.</p>
      `,
      graphs: [
        { x: [-0.25, 1.75], marks: [
          { from: 1 / 2, to: 1, label: r`A_2=[\tfrac12,1]`, tone: 'a', closed: true },
          { from: 1 / 3, to: 1, label: r`A_3=[\tfrac13,1]`, tone: 'a', closed: true },
          { from: 1 / 4, to: 1, label: r`A_4=[\tfrac14,1]`, tone: 'a', closed: true },
          { from: 1 / 2, to: 3 / 2, label: r`B=(\tfrac12,\tfrac32)`, tone: 'b' },
        ] },
      ],
      book: book2(108),
    },
    {
      id: 'L7.s8',
      page: 11,
      title: r`קבוצת החזקה ותכונותיה`,
      takeaway: r`
        <div class="stmt"><div class="k">הגדרה</div><p>תהי $A$ קבוצה כלשהי (החלקית ל־$U$). <b>קבוצת החזקה</b> של $A$, $P(A)$, היא הקבוצה שאיבריה הם <b>כל תת־הקבוצות של $A$</b>: $P(A):=\{B:B\subseteq A\}$, כלומר $\forall B:B\in P(A)\leftrightarrow B\subseteq A$.</p><p>איברי קבוצת החזקה הם <b>קבוצות</b>.</p></div>
        <div class="stmt"><div class="k">תכונות (לכל $A$, $B$)</div><ul><li>א. $\varnothing\in P(A)\land A\in P(A)$</li><li>ב. $P(A)\ne\varnothing$</li><li>ג. $P(A\cap B)=P(A)\cap P(B)$</li><li>ד. $P(A)\cup P(B)\subseteq P(A\cup B)$, ולא תמיד $=$</li><li>ה. $P(A\setminus B)\ne P(A)\setminus P(B)$, תמיד</li></ul></div>
        <div class="stmt"><div class="k">טענה (לא בשקפים)</div><p>$\forall A,B:P(A)\subseteq P(B)\leftrightarrow A\subseteq B$. החוברת מפנה אליה ברמז לשאלה 2 בתרגיל בית 9; ההוכחה למטה.</p></div>
      `,
      body: r`
        <h4>דוגמאות (שקף 11)</h4>
        <p>$P(\{a,b\})=\{\varnothing,\{a\},\{b\},\{a,b\}\}$, &nbsp; $P(\{a\})=\{\varnothing,\{a\}\}$, &nbsp; $P(\varnothing)=\{\varnothing\}$,</p>
        <p>$P(\{a,b,c\})=\{\varnothing,\{a\},\{b\},\{c\},\{a,b\},\{a,c\},\{b,c\},\{a,b,c\}\}$.</p>
        <p>שימו לב: $P(\varnothing)=\{\varnothing\}$ איננה ריקה, יש בה איבר אחד.</p>
        <h4>הוכחת א' וב'</h4>
        <p>א': $\varnothing\subseteq A\land A\subseteq A$, ולפי ההגדרה $\varnothing\in P(A)\land A\in P(A)$. &nbsp; ב': לפי א', $\varnothing\in P(A)$, ולכן $P(A)\ne\varnothing$.</p>
        <h4>הוכחת ג': $P(A\cap B)=P(A)\cap P(B)$</h4>
        <p>צ"ל $\forall C:C\in P(A\cap B)\leftrightarrow C\in P(A)\cap P(B)$. תהי $C$ קבוצה כלשהי:</p>
        $$C\in P(A)\cap P(B)\overset{\cap}{\Longleftrightarrow}C\in P(A)\land C\in P(B)\overset{P}{\Longleftrightarrow}C\subseteq A\land C\subseteq B\Longleftrightarrow C\subseteq A\cap B\overset{P}{\Longleftrightarrow}C\in P(A\cap B)$$
        ${venn(AB, e => e.A && e.B, r`$C$ בתוך החיתוך`)}
        <h4>הוכחת ד': $P(A)\cup P(B)\subseteq P(A\cup B)$</h4>
        $$C\in P(A)\cup P(B)\overset{\cup}{\Longrightarrow}C\in P(A)\lor C\in P(B)\overset{P}{\Longrightarrow}C\subseteq A\lor C\subseteq B\Longrightarrow C\subseteq A\cup B\overset{P}{\Longrightarrow}C\in P(A\cup B)$$
        ${venn(AB, e => e.A || e.B, r`$C$ בתוך האיחוד`)}
        <p>החץ כאן הוא רק $\Rightarrow$: קבוצה שמוכלת ב־$A\cup B$ יכולה לקחת איברים משתיהן. השקף שואל "למה לא $=$?": נסו למטה.</p>
        <h4>הוכחת ה': $P(A\setminus B)\ne P(A)\setminus P(B)$</h4>
        <p>מספיק להראות (לכל $A$, $B$) איבר שנמצא באגף שמאל ולא באגף ימין. לפי א', $\varnothing\in P(A\setminus B)$; אבל $\varnothing\in P(A)\land\varnothing\in P(B)$, ולכן $\varnothing\notin P(A)\setminus P(B)$.</p>
        <h4>הוכחת הטענה $P(A)\subseteq P(B)\leftrightarrow A\subseteq B$ (לא מהשקפים)</h4>
        <p>$\Leftarrow$: נתון $A\subseteq B$. תהי $C\in P(A)$, כלומר $C\subseteq A$. לכל $x$: $x\in C\to x\in A$ ו־$x\in A\to x\in B$, וב־H.S $x\in C\to x\in B$. לכן $C\subseteq B$, כלומר $C\in P(B)$.</p>
        <p>$\Rightarrow$: נתון $P(A)\subseteq P(B)$. לפי א', $A\in P(A)$, ולכן $A\in P(B)$, כלומר $A\subseteq B$. $\square$</p>
      `,
      book: book2(117),
      practice: ['E20708', 'E8000', 'E8001', 'E8002', 'E8003', 'E8004', 'E8005', 'E8006'],
    },
    {
      id: 'L7.s9',
      page: 14,
      title: r`משפט: לקבוצה בת $n$ איברים יש $2^n$ תת־קבוצות`,
      takeaway: r`
        <div class="stmt"><div class="k">משפט</div><p>אם $A$ קבוצה סופית בת $n$ איברים ($n\in\mathbb N\cup\{0\}$), אז בקבוצת החזקה שלה $2^n$ איברים: $\forall n\in\mathbb N\cup\{0\}:|A|=n\to|P(A)|=2^{|A|}=2^n$.</p><p>בתרגול (שקף 14) המשפט נכתב עם $\leftrightarrow$: $|A|=n\leftrightarrow|P(A)|=2^n$. גם הכיוון ההפוך נכון לקבוצה סופית: אם $|A|=m$ אז $|P(A)|=2^m$, ו־$2^m=2^n$ רק כש־$m=n$.</p></div>
        <div class="stmt"><div class="k">הרעיון</div><p>כל תת־קבוצה היא סדרה בינארית באורך $n$: 1 במקום ה־$i$ אם $a_i$ בתת־הקבוצה, אחרת 0. בכל מקום 2 אפשרויות, ולכן $2\cdot2\cdots2=2^n$.</p></div>
      `,
      body: r`
        <h4>הדוגמה שפותחת את המשפט (שקף 14): $A=\{a,b,c,d\}$</h4>
        <p>מסמנים ב־0 או 1 אם האיבר המתאים נמצא בתת־הקבוצה של $A$. למשל, $\{b,d\}$ היא $0101$ ו־$\{a,c,d\}$ היא $1011$. כמה אפשרויות כאלו קיימות? בכל אחד מ־4 המקומות 0 או 1: $2^4=16$.</p>
        <h4>הוכחה (שקף 15)</h4>
        <p>אם $A=\varnothing$, אז $P(A)=\{\varnothing\}$, ו־$|P(A)|=1=2^0=2^{|A|}$.</p>
        <p>תהי $A\ne\varnothing$ עם $|A|=n$ ($n\in\mathbb N$). מתאימים אינדקסים לאיברי $A$: $A:=\{a_1,a_2,\dots,a_n\}$. לכל תת־קבוצה $B\subseteq A$ מתאימים סדרה בינארית $x_1x_2\dots x_n$: $x_i:=1$ אם $a_i\in B$, ו־$x_i:=0$ אם $a_i\notin B$. למשל, לתת־הקבוצות $\{a_1\}$, $\varnothing$, $A$ מתאימות $1000\dots0$, $000\dots0$, $111\dots1$.</p>
        <p>ההתאמה היא חד־חד ערכית ועל: לכל תת־קבוצה סדרה אחת ויחידה, ולכל סדרה תת־קבוצה אחת ויחידה. לכן מספר תת־הקבוצות של $A$ הוא מספר הסדרות הבינאריות באורך $n$, שהוא לפי עקרון המכפלה $2\cdot2\cdots2=2^n$. $\square$</p>
      `,
      book: book2(118),
    },
    {
      id: 'L7.s10',
      page: 16,
      title: r`קבוצת החזקה: שאלה אמריקאית`,
      takeaway: r`
        <div class="stmt"><div class="k">הדרך</div><p>רושמים את $P(A)$ במפורש ($2^{|A|}$ איברים), ובודקים כל אפשרות לפי ההגדרה:</p><ul><li>$X\in P(A)\Leftrightarrow X\subseteq A$: כל איבר של $X$ הוא איבר של $A$.</li><li>$Y\subseteq P(A)$: כל איבר של $Y$ הוא <b>קבוצה</b> שמוכלת ב־$A$; מספר (שאינו קבוצה) לעולם אינו ב־$P(A)$.</li><li>$\varnothing\in P(A)$ תמיד, אבל $\{\varnothing\}\in P(A)$ רק אם $\varnothing\in A$.</li></ul></div>
      `,
      body: r`
        <h4>דוגמה (לא מהשקפים): $A=\{\varnothing,1\}$</h4>
        <p>$P(A)=\{\varnothing,\{\varnothing\},\{1\},\{\varnothing,1\}\}$. כאן $\{\varnothing\}\in P(A)$, כי $\varnothing\in A$; $A\subseteq P(A)$ לא נכון, כי $1\notin P(A)$; ו־$P(A)\cap A=\{\varnothing\}$.</p>
        <p>בשקף 16 שאלה אמריקאית עם $A=\{1,\{1\}\}$: נסו אותה למטה.</p>
      `,
      practice: ['E20709'],
    },
    {
      id: 'L7.s11',
      page: 17,
      title: r`זוג סדור`,
      takeaway: r`
        <div class="stmt"><div class="k">הגדרה</div><p><b>זוג סדור</b> הוא קבוצה בת שני איברים, המסומנת $(a,b)$, המקיימת את <b>תכונת הזוג הסדור</b>: $\forall a,b,c,d\in U:(a,b)=(c,d)\leftrightarrow a=c\land b=d$.</p></div>
        <div class="stmt"><div class="k">רכיבים וסדר</div><p>$a$ הוא <b>הרכיב הראשון</b> ו־$b$ <b>הרכיב השני</b>. הסדר משנה: $\forall a,b\in U:(a,b)=(b,a)\leftrightarrow a=b$. בקבוצה אין סדר: $\{a,b\}=\{b,a\}$ תמיד.</p></div>
        <div class="stmt"><div class="k">הערה</div><p>אפשר להגדיר זוג סדור כקבוצה בשני אופנים: א. $(a,b):=\{a,\{a,b\}\}$; ב. $(a,b):=\{\{a\},\{a,b\}\}$. שתיהן מקיימות את תכונת הזוג הסדור (תרגיל).</p></div>
      `,
      body: r`
        <h4>דוגמה: רכיבי נקודה במישור הממשי</h4>
        <p>לכל נקודה במישור שני רכיבים, $x$ ו־$y$. הנקודה $(2,3)$ היא בעלת הרכיבים $x=2$, $y=3$, והנקודה $(3,2)$ בעלת הרכיבים $x=3$, $y=2$: אלו שתי נקודות שונות, כי $(2,3)\ne(3,2)$.</p>
        <graph/>
        <p>השקף משאיר את שתי ההגדרות של ההערה כתרגיל: נסו אותן למטה.</p>
      `,
      graphs: [
        { x: [0, 4], y: [0, 4], points: [
          { x: 2, y: 3, label: r`(2,3)`, side: 'above', tone: 'a' },
          { x: 3, y: 2, label: r`(3,2)`, side: 'right', tone: 'b' },
        ] },
      ],
      book: book2(119),
      practice: ['E20710', 'E20711'],
    },
    {
      id: 'L7.s12',
      page: 18,
      title: r`מכפלה קרטזית ועקרון המכפלה`,
      takeaway: r`
        <div class="stmt"><div class="k">הגדרה</div><p>תהיינה $A$ ו־$B$ קבוצות כלשהן. <b>המכפלה הקרטזית של $A$ ב־$B$</b> היא $A\times B:=\{(a,b):a\in A\land b\in B\}$: כל הזוגות הסדורים שהרכיב הראשון שלהם מ־$A$ והשני מ־$B$. כלומר $(x,y)\in A\times B\Leftrightarrow x\in A\land y\in B$.</p><p>הייצוג הגיאומטרי של $\mathbb R\times\mathbb R=\{(x,y):x\in\mathbb R\land y\in\mathbb R\}$ הוא המישור הממשי.</p></div>
        <div class="stmt"><div class="k">תכונות</div><ul><li>א. המכפלה הקרטזית <b>אינה</b> פעולה חילופית.</li><li>ב. המכפלה הקרטזית <b>אינה</b> פעולה קיבוצית.</li><li>ג. $\forall A,B:A=\varnothing\lor B=\varnothing\leftrightarrow A\times B=\varnothing$</li><li>ד. $\forall A,B:A=\varnothing\lor B=\varnothing\lor A=B\leftrightarrow A\times B=B\times A$</li></ul></div>
        <div class="stmt"><div class="k">ה. עקרון המכפלה</div><p>אם $A$ ו־$B$ קבוצות <b>סופיות</b>, אז $|A\times B|=|A|\cdot|B|$.</p></div>
        <div class="stmt"><div class="k">סוגריים</div><p>לא נוהג סדר קדימות בין פעולות על קבוצות, לרבות מכפלה קרטזית: מקפידים על סוגריים.</p></div>
      `,
      body: r`
        <h4>דוגמאות (שקף 18)</h4>
        <p>$\{1,2\}\times\{2,3,4\}=\{(1,2),(1,3),(1,4),(2,2),(2,3),(2,4)\}$</p>
        <graph/>
        <p>$\{2,3,4\}\times\{1,2\}=\{(2,1),(3,1),(4,1),(2,2),(3,2),(4,2)\}$</p>
        <graph/>
        <p>$\{1,2\}\times\{1,2\}=\{(1,1),(1,2),(2,1),(2,2)\}$, &nbsp; $\varnothing\times\{1,2\}=\varnothing$, &nbsp; $\varnothing\times\varnothing=\varnothing$ (אין רכיב ראשון לבחור).</p>
        <h4>הוכחת א' (שקף 20)</h4>
        <p>$A:=\{1,2\}$, $B:=\{2,3,4\}$: לפי הדוגמאות $(1,2)\in A\times B$ ו־$(1,2)\notin B\times A$, ולכן $A\times B\ne B\times A$. בשני הציורים למעלה רואים שהמכפלה ההפוכה היא שיקוף של הראשונה סביב האלכסון.</p>
        <h4>הוכחת ב' (שקף 20)</h4>
        <p>$A:=\{1\}$, $B:=\{2\}$, $C:=\{3\}$:</p>
        $$(A\times B)\times C=\{(1,2)\}\times\{3\}=\{((1,2),3)\},\qquad A\times(B\times C)=\{1\}\times\{(2,3)\}=\{(1,(2,3))\}$$
        <p>הרכיב הראשון של הזוג משמאל הוא $(1,2)$ ומימין $1$, ולכן $(A\times B)\times C\ne A\times(B\times C)$.</p>
        <h4>הוכחת ג' (מהחוברת, עמ' 124)</h4>
        <p>$\Rightarrow$: אם $A=\varnothing$ אז $A\times B=\varnothing\times B=\varnothing$, וכך גם כש־$B=\varnothing$. &nbsp; $\Leftarrow$ בשלילה: אם $A\ne\varnothing$ וגם $B\ne\varnothing$, קיימים $a\in A$ ו־$b\in B$, ואז $(a,b)\in A\times B$, כלומר $A\times B\ne\varnothing$.</p>
        <h4>הוכחת ד' (מהחוברת, עמ' 125)</h4>
        <p>$\Rightarrow$: בכל אחד משלושת המקרים שני האגפים שווים ($\varnothing=\varnothing$, או $A\times A=A\times A$). &nbsp; $\Leftarrow$: נתון $A\times B=B\times A$. אם אחת הקבוצות ריקה, סיימנו. אחרת, לכל $a\in A$ ו־$b\in B$: $(a,b)\in A\times B=B\times A$, ולכן $a\in B$ ו־$b\in A$. מכאן $A\subseteq B$ ו־$B\subseteq A$, כלומר $A=B$.</p>
        <h4>הוכחת ה': עקרון המכפלה (שקף 21)</h4>
        <p>מקרה 1, $A=\varnothing$ או $B=\varnothing$ (נניח $A=\varnothing$): $A\times B=\varnothing$, ולכן $|A\times B|=0=0\cdot|B|=|A|\cdot|B|$.</p>
        <p>מקרה 2, $A\ne\varnothing$ ו־$B\ne\varnothing$: $A:=\{a_1,\dots,a_m\}$, $B:=\{b_1,\dots,b_n\}$. איברי $A\times B$ הם $(a_1,b_1),\dots,(a_1,b_n),(a_2,b_1),\dots,(a_m,b_n)$: $m$ שורות של $n$ זוגות, כלומר $m\cdot n=|A|\cdot|B|$ איברים. $\square$</p>
        <h4>דוגמה: דלתות וחלונות (שקף 21)</h4>
        <p>בחדר 4 דלתות ו־8 חלונות. נכנסים דרך דלת ויוצאים דרך חלון: בכמה דרכים? $D:=\{d_1,\dots,d_4\}$, $W:=\{w_1,\dots,w_8\}$. כל דרך היא זוג $(d,w)$, כלומר איבר של $D\times W$, ולפי עקרון המכפלה יש $|D\times W|=|D|\cdot|W|=4\cdot8=32$ דרכים.</p>
      `,
      graphs: [
        grid([[1, 2], [1, 3], [1, 4], [2, 2], [2, 3], [2, 4]], 5),
        grid([[2, 1], [3, 1], [4, 1], [2, 2], [3, 2], [4, 2]], 5),
      ],
      book: book2(120),
    },
    {
      id: 'L7.s13',
      page: 22,
      title: r`הרחבה: $n$־יה סדורה ומכפלה של $n$ קבוצות`,
      takeaway: r`
        <div class="stmt"><div class="k">$n$־יה סדורה</div><p>כמו זוג סדור, אפשר להגדיר "קבוצה סדורה" בת $n$ איברים ($2<n\in\mathbb N$): <b>שלשה סדורה</b> $(a,b,c)$, <b>רביעיה סדורה</b> $(a,b,c,d)$, ובאופן כללי <b>$n$־יה סדורה</b> $(a_1,a_2,\dots,a_n)$.</p></div>
        <div class="stmt"><div class="k">מכפלה של $n$ קבוצות</div><p>$\displaystyle\mathop{\times}_{i=1}^nA_i:=A_1\times A_2\times\dots\times A_n=\{(a_1,a_2,\dots,a_n):a_1\in A_1\land a_2\in A_2\land\dots\land a_n\in A_n\}$</p></div>
        <div class="stmt"><div class="k">עקרון המכפלה המורחב</div><p>אם $A_1,\dots,A_n$ קבוצות <b>סופיות</b>: $|A_1\times A_2\times\dots\times A_n|=|A_1|\cdot|A_2|\cdots|A_n|$.</p></div>
      `,
      body: r`
        <h4>דוגמאות (שקפים 22–23)</h4>
        <p>$\{1\}\times\{2\}\times\{3\}=\{(1,2,3)\}$.</p>
        <p>$\{a,b\}\times\{b,c,d\}\times\{e\}=\{(a,b,e),(a,c,e),(a,d,e),(b,b,e),(b,c,e),(b,d,e)\}$, ו־$|\{a,b\}\times\{b,c,d\}\times\{e\}|=2\cdot3\cdot1=6$.</p>
        <p>$\{0,1\}^8:=\{0,1\}\times\{0,1\}\times\dots\times\{0,1\}$ (8 פעמים) היא אוסף כל הסדרות הבינאריות באורך 8, הערכים האפשריים של בית (byte) בזיכרון המחשב: $|\{0,1\}^8|=|\{0,1\}|^8=2^8=256$.</p>
        <p>$\mathbb R^3:=\mathbb R\times\mathbb R\times\mathbb R=\{(x,y,z):x,y,z\in\mathbb R\}$: הייצוג הגיאומטרי שלה הוא המרחב הממשי.</p>
      `,
      book: book2(122),
    },
    {
      id: 'L7.s14',
      page: 24,
      title: r`מכפלה קרטזית: הוכחה והפרכה (עמ' 126, תרגילים 6–7)`,
      takeaway: r`
        <div class="stmt"><div class="k">להוכיח שוויון של מכפלות</div><p>כל איבר של מכפלה הוא זוג, ולכן עוברים על זוגות: "יהי $(x,y)$ זוג כלשהו". פותחים לפי הגדרת $\times$ ($(x,y)\in A\times B\Leftrightarrow x\in A\land y\in B$) ולפי הגדרות $\cup,\cap,\setminus$, מסדרים בחוקי הלוגיקה (פילוג, דה־מורגן, $p\land\neg p\equiv F$), ומקפלים חזרה לצד השני.</p></div>
        <div class="stmt"><div class="k">להפריך</div><ul><li>קבוצות קטנות: $\{1\}$, $\{2\}$, ו־$\varnothing$, שמבטלת כל מכפלה שהיא גורם בה ($X\times\varnothing=\varnothing$).</li><li>צד שהוא מכפלה מכיל רק זוגות. אם בצד השני יכול להופיע מספר ($1$ מתוך $A=\{1\}$), זה ההבדל.</li><li>אפשר להשוות מספר איברים: $|X\times Y|=|X|\cdot|Y|$, $|P(X)|=2^{|X|}$.</li></ul></div>
      `,
      body: r`
        <h4>דוגמת הוכחה (לא מהשקפים; החוברת עמ' 125): $A\times(B\cup C)=(A\times B)\cup(A\times C)$</h4>
        <p>יהי $(x,y)$ זוג כלשהו:</p>
        $$\begin{aligned}(x,y)\in A\times(B\cup C)&\overset{\times}{\Longleftrightarrow}x\in A\land y\in B\cup C\overset{\cup}{\Longleftrightarrow}x\in A\land(y\in B\lor y\in C)\\&\overset{\text{פילוג}}{\Longleftrightarrow}(x\in A\land y\in B)\lor(x\in A\land y\in C)\overset{\times}{\Longleftrightarrow}(x,y)\in A\times B\lor(x,y)\in A\times C\overset{\cup}{\Longleftrightarrow}(x,y)\in(A\times B)\cup(A\times C)\end{aligned}$$
        <h4>דוגמת הפרכה (לא מהשקפים; החוברת עמ' 125): $(A\times A)\setminus(B\times C)=(A\setminus B)\times(A\setminus C)$</h4>
        <p>$C=\varnothing$ מבטל את $B\times C$, ו־$A=B$ מבטל את $A\setminus B$: $A=B=\{1\}$, $C=\varnothing$. צד שמאל $\{(1,1)\}\setminus\varnothing=\{(1,1)\}$, צד ימין $\varnothing\times\{1\}=\varnothing$. שונים, והטענה הופרכה.</p>
        <p>בשקפים 24–25 עובדים כך על תרגילים 6ב, 7א ו־7ה מעמ' 126, מתוך שיעורי הבית: נסו את כל תרגילים 6–7 למטה.</p>
      `,
      book: book2(126),
      practice: ['E8007', 'E8008', 'E8009', 'E8010', 'E8011', 'E8012', 'E8013', 'E8014', 'E8015'],
    },
    {
      id: 'L7.s15',
      page: 26,
      title: r`יחסים בינאריים`,
      takeaway: r`
        <div class="stmt"><div class="k">הגדרה</div><p>תהיינה $A$, $B$ קבוצות כלשהן. $R$ הוא <b>יחס בינארי מקבוצה $A$ לקבוצה $B$</b> אם"ם $R\subseteq A\times B$.</p><p>תהי $A$ קבוצה כלשהי. $R$ הוא <b>יחס בינארי מעל קבוצה $A$</b> אם"ם $R$ הוא יחס מ־$A$ לעצמה, כלומר $R\subseteq A\times A$.</p></div>
        <div class="stmt"><div class="k">יחסים מיוחדים</div><ul><li><b>היחס הריק</b>: $\varnothing$ ($\varnothing\subseteq A\times B$).</li><li><b>היחס המלא</b>: $A\times B$ ($A\times B\subseteq A\times B$).</li><li>כש־$A=B$: <b>יחס הזהות</b> מעל $A$, $Id_A=I_A:=\{(a,a):a\in A\}$ ($I_A\subseteq A\times A$).</li></ul></div>
      `,
      body: r`
        <h4>דוגמאות (שקף 27): $A=\{1,2,3\}$, $B=\{4,5\}$</h4>
        <p>$S_1=\{(1,4),(2,4),(3,5)\}$ ו־$R_1=\{(1,4),(2,5)\}$ חלקיות ל־$A\times B$: יחסים מ־$A$ ל־$B$. $S_2=\{(4,1),(4,2),(5,3)\}$ ו־$R_2=\{(4,1),(5,2)\}$ חלקיות ל־$B\times A$: יחסים מ־$B$ ל־$A$. $T=\{(1,4),(2,3),(3,5)\}$ אינו יחס מ־$A$ ל־$B$, כי $(2,3)\notin A\times B$ ($3\notin B$).</p>
        <p>גם $\varnothing$ ו־$A\times B$ הם יחסים מ־$A$ ל־$B$, ו־$B\times A$ הוא יחס מ־$B$ ל־$A$.</p>
        <h4>יחסים מעל $A=\{1,2,3\}$ (שקף 28)</h4>
        <p>$R=\{(1,1),(2,1),(3,2)\}$ הוא יחס מעל $A$: כל זוג בו מ־$A\times A$.</p>
        <p>היחס $\le$ מעל $A$: $S=\{(a,b)\in A\times A:a\le b\}=\{(1,1),(1,2),(1,3),(2,2),(2,3),(3,3)\}$.</p>
        <graph/>
        <p>היחס $<$ מעל $A$: $U=\{(a,b)\in A\times A:a<b\}=\{(1,2),(1,3),(2,3)\}$: אותו דבר בלי האלכסון.</p>
        <graph/>
        <p>$\varnothing$ הוא יחס מעל $A$, וכך גם $A\times A=\{(1,1),(1,2),(1,3),(2,1),(2,2),(2,3),(3,1),(3,2),(3,3)\}$.</p>
        <h4>היחס המלא ויחס הזהות (שקף 29)</h4>
        <p>$A\times A$ (תשעת הזוגות) הוא היחס המלא מעל $A$, ו־$B\times B=\{(4,4),(4,5),(5,4),(5,5)\}$ הוא היחס המלא מעל $B$. $I_A=\{(1,1),(2,2),(3,3)\}$ הוא יחס הזהות מעל $A$: האלכסון.</p>
        <graph/>
        <p>$I_B=\{(4,4),(5,5)\}$ הוא יחס הזהות מעל $B$.</p>
      `,
      graphs: [
        grid(A3.filter(([a, b]) => a <= b), 4),
        grid(A3.filter(([a, b]) => a < b), 4),
        grid(A3.filter(([a, b]) => a === b), 4),
      ],
    },
  ],
  techniques: [
    { id: 'L7.subset-algebra', section: 'L7.s1', title: r`הכלה מול איחוד וחיתוך`, rule: r`$X\subseteq Y\cap Z\Leftrightarrow X\subseteq Y\land X\subseteq Z$; $X\cup Y\subseteq Z\Leftrightarrow X\subseteq Z\land Y\subseteq Z$; $X=Y\Leftrightarrow X\subseteq Y\land Y\subseteq X$.` },
    { id: 'L7.delta-open', section: 'L7.s2', title: r`$\Delta$ בהוכחה בחוקים`, rule: r`פותחים $\Delta$ לפי 8.1 להפרשים, הפרש לחיתוך עם משלים (6.3), דה־מורגן (7.2), פילוג (3.1), ומוחקים $X\cap\overline{X}=\varnothing$ (5.2). בסוף מקפלים בחזרה.` },
    { id: 'L7.contradiction', section: 'L7.s3', title: r`קודם להפריך, אחר כך בשלילה`, rule: r`מנסים דוגמה נגדית בקבוצות קטנות. כשלא מצליחים, מוכיחים בשלילה: $X\ne Y$ נותן $x$ באחת ולא בשנייה, $X\ne\varnothing$ נותן $x\in X$; ומראים שה־$x$ סותר את הנתון.` },
    { id: 'L7.big-ops', section: 'L7.s7', title: r`איחוד וחיתוך של אוסף`, rule: r`$a\in\bigcup_iA_i\Leftrightarrow\exists i:a\in A_i$; $a\in\bigcap_iA_i\Leftrightarrow\forall i:a\in A_i$. בלי סדר קדימות: סוגריים.` },
    { id: 'L7.power-set', section: 'L7.s8', title: r`קבוצת החזקה: $\in P(A)$ הוא $\subseteq A$`, rule: r`$B\in P(A)\Leftrightarrow B\subseteq A$. איברי $P(A)$ הם קבוצות; תמיד $\varnothing\in P(A)$ ו־$A\in P(A)$.` },
    { id: 'L7.power-ops', section: 'L7.s8', title: r`קבוצת החזקה ופעולות`, rule: r`$P(A\cap B)=P(A)\cap P(B)$; $P(A)\cup P(B)\subseteq P(A\cup B)$ ולא תמיד $=$; $P(A\setminus B)\ne P(A)\setminus P(B)$ תמיד, כי $\varnothing$ בשמאל ולא בימין.` },
    { id: 'L7.power-mono', section: 'L7.s8', title: r`$P(A)\subseteq P(B)\Leftrightarrow A\subseteq B$`, rule: r`הכלה של קבוצות חזקה שקולה להכלה של הקבוצות (לא בשקפים; הרמז לשאלה 2 בתרגיל בית 9).` },
    { id: 'L7.power-count', section: 'L7.s9', title: r`$|P(A)|=2^n$`, rule: r`לקבוצה סופית בת $n$ איברים יש $2^n$ תת־קבוצות: סדרה בינארית באורך $n$ לכל אחת.` },
    { id: 'L7.list-power', section: 'L7.s10', title: r`רושמים את $P(A)$ במפורש`, rule: r`בשאלה על $P(A)$ של קבוצה קטנה רושמים את כל $2^{|A|}$ תת־הקבוצות ובודקים: $\in P(A)$ פירושו $\subseteq A$; $\subseteq P(A)$ פירושו שכל איבר הוא תת־קבוצה של $A$.` },
    { id: 'L7.pair', section: 'L7.s11', title: r`זוג סדור`, rule: r`$(a,b)=(c,d)\Leftrightarrow a=c\land b=d$. הסדר משנה: $(a,b)=(b,a)$ רק כש־$a=b$; זוג הוא לא מספר ולא $\{a,b\}$.` },
    { id: 'L7.product', section: 'L7.s12', title: r`הגדרת המכפלה הקרטזית`, rule: r`$(x,y)\in A\times B\Leftrightarrow x\in A\land y\in B$. כל איבר של $A\times B$ הוא זוג סדור.` },
    { id: 'L7.product-props', section: 'L7.s12', title: r`תכונות המכפלה`, rule: r`לא חילופית ולא קיבוצית. $A\times B=\varnothing\Leftrightarrow A=\varnothing\lor B=\varnothing$; $A\times B=B\times A\Leftrightarrow A=\varnothing\lor B=\varnothing\lor A=B$.` },
    { id: 'L7.product-count', section: 'L7.s12', title: r`עקרון המכפלה`, rule: r`לקבוצות סופיות $|A\times B|=|A|\cdot|B|$, ובאופן כללי $|A_1\times\dots\times A_n|=|A_1|\cdots|A_n|$.` },
    { id: 'L7.tuples', section: 'L7.s13', title: r`$n$־יה סדורה ומכפלה של $n$ קבוצות`, rule: r`$A_1\times\dots\times A_n=\{(a_1,\dots,a_n):a_i\in A_i\text{ לכל }i\}$; $\{0,1\}^n$ היא הסדרות הבינאריות באורך $n$.` },
    { id: 'L7.product-proof', section: 'L7.s14', title: r`הוכחה והפרכה עם מכפלות`, rule: r`הוכחה: "יהי $(x,y)$", פותחים את $\times$ לשני תנאים, לוגיקה, מקפלים. הפרכה: $\{1\}$, $\{2\}$ ו־$\varnothing$ (מבטלת מכפלה); מכפלה מכילה רק זוגות; או השוואת מספר איברים.` },
    { id: 'L7.relation', section: 'L7.s15', title: r`יחס בינארי`, rule: r`יחס מ־$A$ ל־$B$: $R\subseteq A\times B$; מעל $A$: $R\subseteq A\times A$. הריק $\varnothing$, המלא $A\times B$, הזהות $I_A=\{(a,a):a\in A\}$.` },
  ],
};

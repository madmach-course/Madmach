import type { Lesson } from '../../types';
import { book1b, book2 } from '../exercises/_shared';

const r = String.raw;

/*
 * Gilad Kogan's slides "הרצאה מס 5" (21 slides; the last is a PowerPoint template). Slides 2–8 repeat lecture 4 (the booklet
 * photos of nesting, the rules table and negation): one review section each. Slides 10–11 and 13–14 work set 5 questions 8 and
 * 10, and slides 20–21 set 7 question 2, all homework of this lecture: the sections give the method, the exercises hold the
 * solutions.
 */
export const L5: Lesson = {
  id: 'L5',
  n: 5,
  date: '2026-12-04',
  title: r`המשך תחשיב הפרדיקטים: הוכחה והפרכה; מבוא לתורת הקבוצות`,
  teacher: r`מר גלעד קוגן`,
  subtitle: r`הרצאה 5: קינון כמתים בתחום סופי; הוכחה והפרכה של טענות בתחשיב הפרדיקטים; תקפות בכללי ההיסק; קבוצה, שוויון, הכלה ושייכות`,
  pdf: '/data/bdida-1/lessons/lesson 5/הרצאה מס 5.pdf',
  sections: [
    {
      id: 'L5.s1',
      page: 2,
      title: r`חזרה: קינון כמתים, כללי ההיסק והכנסת שלילה`,
      body: r`<p>השיעור פותח בחזרה על הרצאה 4: קינון כמתים וקינון לולאות (עמ' 46–47 בחוברת), טבלת כללי ההיסק והזהויות של תחשיב הפרדיקטים (עמ' 50), הדוגמאות לכללים 6–7 ולדה־מורגן (עמ' 51), והכנסת שלילה פנימה עם השאלה האמריקאית (התשובה <b>ד</b>). ראו את הסעיפים של הרצאה 4.</p>`,
      book: book1b(50),
    },
    {
      id: 'L5.s2',
      page: 9,
      title: r`קינון כמתים בתחום סופי`,
      body: r`<p>נתון $D_x=\{1,2,3,4,5\}$. נפתח את הפסוק $(\forall x:x\ne3\to P(x))\lor\exists x:\neg P(x)$: $\forall$ הוא "וגם" על כל האיברים ו־$\exists$ הוא "או":</p>$$\begin{aligned}&[1\ne3\to P(1)]\land[2\ne3\to P(2)]\land[3\ne3\to P(3)]\land[4\ne3\to P(4)]\land[5\ne3\to P(5)]\\&\quad\lor\neg P(1)\lor\neg P(2)\lor\neg P(3)\lor\neg P(4)\lor\neg P(5)\\\equiv\ &P(1)\land P(2)\land T\land P(4)\land P(5)\lor\neg[P(1)\land P(2)\land P(3)\land P(4)\land P(5)]\end{aligned}$$<p>($3\ne3$ שקרי, ולכן $F\to P(3)\equiv T$.) נסמן $A\equiv P(1)\land P(2)\land P(4)\land P(5)$ ונקבל:</p>$$A\lor\neg(A\land P(3))\equiv A\lor\neg A\lor\neg P(3)\equiv T$$<p>(זו שאלה 3א בתרגיל הבית מס' 4.)</p>`,
      book: book1b(42),
    },
    {
      id: 'L5.s3',
      page: 10,
      title: r`הוכחה או הפרכה: ברירת המחדל היא להפריך`,
      body: r`<p>כשצריך להוכיח או להפריך טענה בתחשיב הפרדיקטים ($\Rightarrow$ או $\equiv$), <b>ברירת המחדל היא לנסות להפריך</b>: בונים תחום ופרדיקטים שבהם צד שמאל $T$ וצד ימין $F$ ($T\to F\equiv F$).</p><p>הבנייה של השקף, שעובדת שוב ושוב: $D_x:=\mathbb Z$, $P(x):=x<0$, $Q(x):=x\ge0$. כל מספר הוא שלילי או אי־שלילי, ואף מספר אינו שניהם, ולכן $\forall x(P\lor Q)$ אמת, $\forall x:P$ ו־$\forall x:Q$ שקריים, $\exists x:P$ ו־$\exists x:Q$ אמיתיים ו־$\exists x(P\land Q)$ שקרי.</p><ul><li>א. $\forall x(P(x)\lor Q(x))\Rightarrow\forall x:P(x)\lor\forall x:Q(x)$: $T\to F$, הופרך.</li><li>ד. $\exists x:P(x)\land\exists x:Q(x)\Rightarrow\exists x(P(x)\land Q(x))$: $T\to F$, הופרך.</li></ul><p>כשניסיון ההפרכה לא מצליח, מנסים <b>להוכיח</b> בכללי ההיסק (עמ' 50). ג. $\exists x(P(x)\land Q(x))\Rightarrow\exists x:P(x)\land\exists x:Q(x)$:</p>$$\exists x(P(x)\land Q(x))\overset{E.I}{\Rightarrow}P(x_1)\land Q(x_1)\overset{E.G}{\Rightarrow}\exists x:P(x)\land\exists x:Q(x)$$<p>ה. $\forall x(P(x)\to Q(x))\equiv\forall x:P(x)\to\forall x:Q(x)$: באותה בנייה צד שמאל הוא $\forall x(\neg P(x)\lor Q(x))$, כלומר $\forall x:x\ge0$, שהוא $F$, וצד ימין $F\to F\equiv T$. הערכים שונים, והשקילות הופרכה. (תרגיל 8 עמ' 62, בשיעורי הבית.)</p>`,
      book: book1b(50),
    },
    {
      id: 'L5.s4',
      page: 12,
      title: r`שאלה מבחינות: איזו טענה בהכרח נכונה`,
      body: r`<ul><li>א. $\forall x:[P(x)\oplus Q(x)]\Rightarrow\forall x:P(x)\oplus\forall x:Q(x)$</li><li>ב. $\exists x:[P(x)\land Q(x)]\Rightarrow\exists x:P(x)\land\exists x:Q(x)$</li><li>ג. $\exists x:[P(x)\oplus Q(x)]\Rightarrow\exists x:P(x)\oplus\exists x:Q(x)$</li><li>ד. $\exists x:P(x)\land\exists x:Q(x)\Rightarrow\exists x:(P(x)\land Q(x))$</li></ul><p>(הפתרון לא בשקף.) ב' הוכחה לעיל ב־E.I ו־E.G. את השאר מפריכים באותה בנייה, $D_x=\mathbb Z$, $P:x<0$, $Q:x\ge0$: בכל $x$ בדיוק אחד מהם נכון, ולכן $\forall x(P\oplus Q)$ ו־$\exists x(P\oplus Q)$ אמיתיים. אבל $\forall x:P\oplus\forall x:Q\equiv F\oplus F\equiv F$ (א' נופל) ו־$\exists x:P\oplus\exists x:Q\equiv T\oplus T\equiv F$ (ג' נופל). ד' הופרך לעיל. התשובה: <b>ב</b>.</p>`,
    },
    {
      id: 'L5.s5',
      page: 13,
      title: r`הוכחת תקפות בכללי ההיסק (תרגיל 10 עמ' 62)`,
      body: r`<p>הדרך: מכניסים שלילות פנימה (דה־מורגן לכמתים), מבטלים גרירות, ומאחדים את כל ההנחות תחת $\forall$ אחד בעזרת <b>כלל 6</b>, $\forall x:P\land\forall x:Q\equiv\forall x(P\land Q)$. מעכשיו עובדים בתוך ה־$\forall$ כמו בתחשיב הפסוקים: רזולוציה, ובסוף חוזרים לגרירה.</p><p><b>סעיף ב</b> (כלל 6, דה־מורגן, גרירה ורזולוציה):</p>$$\begin{aligned}&[\forall x:P\to S]\land[\neg\exists x:Q\land R]\land[\forall x:\neg R\to\neg S]\\\equiv\ &[\forall x:\neg P\lor S]\land[\forall x:\neg Q\lor\neg R]\land[\forall x:R\lor\neg S]\\\equiv\ &\forall x:(\neg P\lor S)\land(\neg Q\lor\neg R)\land(R\lor\neg S)\\\Rightarrow\ &\forall x:(\neg P\lor R)\land(\neg Q\lor\neg R)\Rightarrow\forall x:\neg P\lor\neg Q\equiv\forall x:P\to\neg Q\end{aligned}$$<p>(רזולוציה על $S$, ואחריה על $R$.)</p><p><b>סעיף ג</b>:</p>$$\begin{aligned}&[\forall x:P\lor Q]\land[\forall x:\neg P\land Q\to R]\equiv\forall x:(P\lor Q)\land(P\lor\neg Q\lor R)\\\Rightarrow\ &\forall x:P\lor R\equiv\forall x:\neg R\to P\end{aligned}$$<p>(רזולוציה על $Q$, ו־$P\lor P\equiv P$.)</p>`,
      book: book1b(50),
    },
    {
      id: 'L5.s6',
      page: 15,
      title: r`תורת הקבוצות: קבוצה, איבר ואופני הגדרה`,
      body: r`<ol><li><b>קבוצה</b> היא אוסף של איברים <b>נטול סדר</b>, שכל אחד מהם מופיע בו פעם אחת בלבד (מופע נוסף אינו נספר).</li><li>קבוצה מתוארת על ידי רשימה של איבריה, או על ידי תכונה מאפיינת שקובעת אילו הם איבריה: $\{1,2,3\}$, $\mathbb N$, $B=\{n\in\mathbb N:2<n<5\}$.</li><li>קבוצות מסומנות באותיות גדולות ($A,B,C$) ואיברים בקטנות ($a,b,c$). שייכות: $a\in A$; אי־שייכות: $b\notin A$.</li><li>שני אופני הגדרה: <b>רשימה</b> בסוגריים מסולסלים $\{1,2,3,7\}$, או <b>רישום מהצורה</b> $\{n\in\mathbb N:2<n<5\}$, שבו הנקודתיים פירושן "כך ש" (כמו בפרדיקטים).</li></ol>`,
      book: book2(86),
    },
    {
      id: 'L5.s7',
      page: 16,
      title: r`שוויון קבוצות, הקבוצה הריקה ועוצמה`,
      body: r`<ul><li><b>שוויון</b>: שתי קבוצות שוות אם"ם הן מכילות את אותם איברים. בתחשיב הפרדיקטים: $A=B$ אם"ם $\forall x:x\in A\leftrightarrow x\in B$.</li><li>בקבוצה <b>אין משמעות לסדר או לחזרות</b>: $\{1,2,3\}=\{2,3,1\}=\{2,2,3,3,1\}$.</li><li><b>הקבוצה הריקה</b> היא קבוצה נטולת איברים: $\{\}=\varnothing$.</li><li>$|A|$ הוא מספר האיברים (העוצמה): $A=\{1,2,3\}=\{2,2,3,1\}$, ולכן $|A|=3$.</li></ul>`,
      book: book2(87),
    },
    {
      id: 'L5.s8',
      page: 17,
      title: r`הכלה $\subseteq$ והכלה ממש $\subset$`,
      body: r`<p><b>א.</b> $A$ <b>קבוצה חלקית</b> (תת־קבוצה) של $B$, $A$ מוכלת ב־$B$, אם"ם כל איבר של $A$ הוא גם איבר של $B$:</p>$$A\subseteq B\leftrightarrow\forall x:x\in A\to x\in B$$<p>לדוגמה $\{1,2\}\subseteq\{1,2,3\}$, $\mathbb N\subseteq\mathbb N$, $\mathbb N\subseteq\mathbb Z$.</p><p><b>ב.</b> $A$ <b>מוכלת ממש</b> ב־$B$ אם"ם כל איבר של $A$ הוא גם איבר של $B$, <b>וגם קיים איבר ב־$B$ שאינו ב־$A$</b>:</p>$$A\subset B\leftrightarrow(\forall x:x\in A\to x\in B)\land(\exists x:x\in B\land x\notin A)$$<p>לדוגמה $\{1,2\}\subset\{1,2,3\}$, $\mathbb N\not\subset\mathbb N$, $\mathbb N\subset\mathbb Z$.</p>`,
      book: book2(87),
    },
    {
      id: 'L5.s9',
      page: 18,
      title: r`שייכות לעומת הכלה`,
      body: r`<ul><li><b>שייכות</b> מתייחסת להימצאות של <b>איבר</b> בתוך <b>קבוצה</b>: $A=\{1,2,3\}$, ולכן $1,2,3\in A$.</li><li><b>הכלה</b> מתייחסת לקשר בין שתי <b>קבוצות</b>: כל איבר באחת נמצא גם בשנייה. $A=\{1,2,3\}$, $B=\{2,1,3,6\}$, ולכן $A\subseteq B$.</li><li>קבוצה יכולה להיות <b>איבר</b> של קבוצה אחרת: $A=\{1,2,3\}$, $B=\{\{2,1,3\},6\}$, ולכן $A\in B$ (אבל $A\not\subseteq B$, כי $1\notin B$).</li><li>קבוצה יכולה להיות גם מוכלת וגם שייכת: $B=\{\{2,1,3\},1,2,3,6\}$, ולכן $A\in B\land A\subseteq B$.</li></ul><p>מהחוברת (למה, עמ' 88): $\{a\}\subseteq A\Leftrightarrow a\in A$. וגם: $\varnothing\ne\{\varnothing\}$, כי $|\varnothing|=0$ ו־$|\{\varnothing\}|=1$.</p>`,
      book: book2(88),
    },
    {
      id: 'L5.s10',
      page: 19,
      title: r`טענה: $A\subseteq A$, $\varnothing\subseteq A$, ו־$\subset$ הוא $\subseteq$ ועוד $\ne$`,
      body: r`<p>תהיינה $A$ ו־$B$ שתי קבוצות כלשהן. מתקיים:</p><p><b>א.</b> $A\subseteq A$. הוכחה: $A\subseteq A\leftrightarrow\forall x:x\in A\to x\in A$, ו־$p\to p\equiv\neg p\lor p\equiv T$.</p><p><b>ב.</b> $\varnothing\subseteq A$. הוכחה: $\varnothing\subseteq A\leftrightarrow\forall x:x\in\varnothing\to x\in A$, ו־$x\in\varnothing$ תמיד $F$, ו־$F\to p\equiv T$.</p><p><b>ג.</b> $A\subset B\leftrightarrow A\subseteq B\land A\ne B$. הוכחה:</p>$$\begin{aligned}A\subseteq B\land A\ne B&\Leftrightarrow(\forall x:x\in A\to x\in B)\land((\exists x:x\in B\land x\notin A)\lor(\exists x:x\in A\land x\notin B))\\&\Leftrightarrow(\forall x:x\in A\to x\in B)\land((\exists x:x\in B\land x\notin A)\lor F)\\&\Leftrightarrow(\forall x:x\in A\to x\in B)\land(\exists x:x\in B\land x\notin A)\Leftrightarrow A\subset B\end{aligned}$$<p>($A\ne B$ פירושו שיש איבר באחת שאינו בשנייה; האפשרות "ב־$A$ ולא ב־$B$" שקרית כי $A\subseteq B$.)</p>`,
      book: book2(88),
    },
    {
      id: 'L5.s11',
      page: 20,
      title: r`תרגול: טיעונים על קבוצות (עמ' 106 תרגיל 2)`,
      body: r`<p>לכל טיעון: נכון, או דוגמה נגדית בקבוצות קטנות.</p><ul><li>א. $A\subseteq B\Rightarrow A\subset B$: הפרכנו באמצעות קבוצה ששווה לעצמה.</li><li>ב. $A\subset B\Rightarrow A\subseteq B$: הוכחנו באמצעות simplification.</li><li>ג. $|A|=|B|\Rightarrow A=B$: לא נכון. שתי קבוצות שוות עוצמה אינן בהכרח שוות, למשל $A=\{1\}$, $B=\{2\}$.</li><li>ד. $A=B\Rightarrow|A|=|B|$: נכון, אם שתי קבוצות שוות ודאי שהגודל שלהן שווה.</li><li>ה. $A=B\Rightarrow A\subseteq B$: נכון, כי ברגע שהקבוצות שוות כל איבר ב־$A$ שייך גם ל־$B$.</li><li>ו. $A\subseteq B\Rightarrow A=B$: לא בהכרח נכון, לדוגמה $\mathbb N\subseteq\mathbb Z$ אבל $\mathbb N\ne\mathbb Z$.</li><li>ז. $A\subset B\Rightarrow A\ne B$: נכון, בשל simplification (בעזרת סעיף ג' של הטענה).</li><li>טו. $A\subset B\Rightarrow\{A\}\subseteq\{B\}$: לא נכון, לדוגמה $A=\{1\}$, $B=\{1,2\}$: $\{\{1\}\}\not\subseteq\{\{1,2\}\}$.</li></ul><p>(הסעיפים האי־זוגיים הם שיעורי הבית, עם הפתרונות שלהם בתרגילים.)</p>`,
      book: book2(106),
    },
  ],
  techniques: [
    { id: 'L5.disprove-first', section: 'L5.s3', title: r`ברירת המחדל: להפריך`, rule: r`לטענה $\Rightarrow$ או $\equiv$ בתחשיב הפרדיקטים בונים קודם דוגמה נגדית: $D_x=\mathbb Z$, $P:x<0$, $Q:x\ge0$ (בכל $x$ בדיוק אחד נכון), ובודקים אם צד שמאל $T$ וצד ימין $F$.` },
    { id: 'L5.ei-eg', section: 'L5.s3', title: r`הוכחה ב־E.I ו־E.G`, rule: r`כשההפרכה לא מצליחה מוכיחים: מ־$\exists$ בהנחה לוקחים איבר מסוים $x_1$ (E.I), מסיקים עליו, ומחזירים $\exists$ (E.G). לטענת $\forall$: איבר שרירותי (U.I), ובסוף U.G.` },
    { id: 'L5.under-forall', section: 'L5.s5', title: r`עבודה בתוך $\forall$ אחד`, rule: r`מכניסים שלילות פנימה, מבטלים גרירות, ומאחדים את ההנחות ב־$\forall x$ אחד (כלל 6). בתוכו מפעילים רזולוציה וזהויות כמו בתחשיב הפסוקים, ובסוף חוזרים לגרירה.` },
    { id: 'L5.set-equal', section: 'L5.s7', title: r`שוויון קבוצות`, rule: r`$A=B$ אם"ם יש להן בדיוק אותם איברים. סדר וחזרות לא משנים: $\{1,2,1\}=\{1,2\}$. $|A|$ סופר איברים שונים.` },
    { id: 'L5.subset', section: 'L5.s8', title: r`$\subseteq$ ו־$\subset$`, rule: r`$A\subseteq B$: כל איבר של $A$ הוא איבר של $B$. $A\subset B$: גם קיים איבר ב־$B$ שאינו ב־$A$, כלומר $A\subseteq B\land A\ne B$. תמיד $A\subseteq A$ ו־$\varnothing\subseteq A$, אבל $A\not\subset A$.` },
    { id: 'L5.member-vs-subset', section: 'L5.s9', title: r`$\in$ מול $\subseteq$`, rule: r`$x\in A$: $x$ הוא אחד מהאיברים ברשימה של $A$ (מעטפת אחת). $B\subseteq A$: <b>כל אחד</b> מהאיברים של $B$ נמצא ברשימה של $A$. $\{a\}\subseteq A\Leftrightarrow a\in A$; ו־$\varnothing\ne\{\varnothing\}$.` },
    { id: 'L5.small-sets', section: 'L5.s11', title: r`דוגמה נגדית בקבוצות קטנות`, rule: r`טיעון על קבוצות מפריכים בקבוצות קטנות: $A=B=\{1\}$ (שוות), $\{1\}$ ו־$\{2\}$ (שוות עוצמה ושונות), $\{1\}\subset\{1,2\}$ (הכלה ממש). טיעון שנובע מההגדרות מוכיחים בהגדרה ובכללי ההיסק.` },
  ],
};

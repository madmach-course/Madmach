import type { Lesson } from '../../types';
import { book1b, book2 } from '../exercises/_shared';

const r = String.raw;

/*
 * Gilad Kogan's slides "הרצאה מס 5" (21 slides; the last is a PowerPoint template). Slides 2–8 repeat lecture 4 (the booklet
 * photos of nesting, the rules table and negation): one review section. Slides 10–11 and 13–14 work set 5 questions 8 and 10
 * (homework): the sections keep the method, shown on an example nobody assigned, and list the exercises in `practice`. The
 * past-exam MC (slide 12) and the even parts of booklet 106 question 2 (slides 20–21) are in `exercises/lecture5.ts`, the odd
 * parts are set 7 homework; s4 and s11 keep only the method. Set 5 questions 4–7 are homework of this lecture on lecture 4's
 * tools: s1–s2 practise them.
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
      body: r`<p>השיעור פותח בחזרה על הרצאה 4: קינון כמתים וקינון לולאות (עמ' 46–47 בחוברת), טבלת כללי ההיסק והזהויות של תחשיב הפרדיקטים (עמ' 50), הדוגמאות לכללים 6–7 ולדה־מורגן (עמ' 51), והכנסת שלילה פנימה עם השאלה האמריקאית. ראו את הסעיפים של הרצאה 4.</p><p>שאלות 4–7 בתרגיל הבית מס' 5 ניתנו בשיעור הזה, אבל הכלים שלהן מהרצאה 4: הכנסת שלילה, הצרנה עם כמתים מקוננים ודוגמה נגדית. נסו אותן למטה.</p>`,
      book: book1b(50),
      practice: ['E4007', 'E4008', 'E4009', 'E4010'],
    },
    {
      id: 'L5.s2',
      page: 9,
      title: r`קינון כמתים בתחום סופי`,
      body: r`<p>נתון $D_x=\{1,2,3,4,5\}$. נפתח את הפסוק $(\forall x:x\ne3\to P(x))\lor\exists x:\neg P(x)$: $\forall$ הוא "וגם" על כל האיברים ו־$\exists$ הוא "או":</p>$$\begin{aligned}&[1\ne3\to P(1)]\land[2\ne3\to P(2)]\land[3\ne3\to P(3)]\land[4\ne3\to P(4)]\land[5\ne3\to P(5)]\\&\quad\lor\neg P(1)\lor\neg P(2)\lor\neg P(3)\lor\neg P(4)\lor\neg P(5)\\\equiv\ &P(1)\land P(2)\land T\land P(4)\land P(5)\lor\neg[P(1)\land P(2)\land P(3)\land P(4)\land P(5)]\end{aligned}$$<p>($3\ne3$ שקרי, ולכן $F\to P(3)\equiv T$.) נסמן $A\equiv P(1)\land P(2)\land P(4)\land P(5)$ ונקבל:</p>$$A\lor\neg(A\land P(3))\equiv A\lor\neg A\lor\neg P(3)\equiv T$$<p>(זו שאלה 3א בתרגיל הבית מס' 4.)</p>`,
      book: book1b(42),
      practice: ['E4011'],
    },
    {
      id: 'L5.s3',
      page: 10,
      title: r`הוכחה או הפרכה: ברירת המחדל היא להפריך`,
      body: r`<p>כשצריך להוכיח או להפריך טענה בתחשיב הפרדיקטים ($\Rightarrow$ או $\equiv$), <b>ברירת המחדל היא לנסות להפריך</b>: בונים תחום ופרדיקטים שבהם צד שמאל $T$ וצד ימין $F$ ($T\to F\equiv F$). בשקילות ($\equiv$) מספיק ששני הצדדים יקבלו ערכים שונים.</p><p>הבנייה של השקף, שעובדת שוב ושוב: $D_x:=\mathbb Z$, $P(x):=x<0$, $Q(x):=x\ge0$. כל מספר הוא שלילי או אי־שלילי, ואף מספר אינו שניהם, ולכן $\forall x(P\lor Q)$ אמת, $\forall x:P$ ו־$\forall x:Q$ שקריים, $\exists x:P$ ו־$\exists x:Q$ אמיתיים ו־$\exists x(P\land Q)$ שקרי.</p><p><b>דוגמה</b> (לא מהשקפים): $\exists x:P(x)\Rightarrow\forall x:P(x)$. באותה בנייה $\exists x:x<0$ הוא $T$ ($x=-1$) ו־$\forall x:x<0$ הוא $F$ ($x=0$): $T\to F$, הופרך.</p><p>כשניסיון ההפרכה לא מצליח, מנסים <b>להוכיח</b> בכללי ההיסק (עמ' 50): מורידים כמת (U.I או E.I), עובדים על האיבר, ומחזירים כמת (U.G או E.G). <b>דוגמה</b>: $\forall x:P(x)\Rightarrow\exists x:P(x)$ (כלל 5):</p>$$\forall x:P(x)\overset{U.I}{\Rightarrow}P(x_1)\overset{E.G}{\Rightarrow}\exists x:P(x)$$<p>שקפים 10–11 עובדים כך את תרגיל 8 בעמ' 62 (סעיפים א, ג, ד, ה), שהוא בשיעורי הבית: נסו אותו למטה.</p>`,
      book: book1b(50),
      practice: ['E4012', 'E4013', 'E4014', 'E4015', 'E4016', 'E4017'],
    },
    {
      id: 'L5.s4',
      page: 12,
      title: r`שאלה מבחינות: איזו טענה בהכרח נכונה`,
      body: r`<p>שאלה אמריקאית מבחינות (שקף 12): ארבע טענות בתחשיב הפרדיקטים, ובוחרים את זו ש<b>בהכרח</b> נכונה, כלומר תקפה לכל תחום ולכל פרדיקטים. נסו אותה למטה.</p><p>הדרך: מנסים להפריך כל אפשרות בבנייה שלמעלה. כאן מועיל לזכור שבה, בכל $x$, <b>בדיוק אחד</b> מ־$P(x)$, $Q(x)$ נכון, ולכן $P(x)\oplus Q(x)$ אמת לכל $x$. דוגמה נגדית אחת פוסלת אפשרות; את האפשרות שאי אפשר להפריך מוכיחים בכללי ההיסק. (הפתרון לא בשקף.)</p>`,
      practice: ['E20500'],
    },
    {
      id: 'L5.s5',
      page: 13,
      title: r`הוכחת תקפות בכללי ההיסק (תרגיל 10 עמ' 62)`,
      body: r`<p>הדרך: מכניסים שלילות פנימה (דה־מורגן לכמתים), מבטלים גרירות, ומאחדים את כל ההנחות תחת $\forall$ אחד בעזרת <b>כלל 6</b>, $\forall x:P\land\forall x:Q\equiv\forall x(P\land Q)$. מעכשיו עובדים בתוך ה־$\forall$ כמו בתחשיב הפסוקים: רזולוציה, ובסוף חוזרים לגרירה.</p><p><b>דוגמה</b> (לא מהשקפים): $\forall x(P(x)\to Q(x))\land\forall x:P(x)\Rightarrow\forall x:Q(x)$.</p>$$\begin{aligned}&[\forall x:P\to Q]\land[\forall x:P]\equiv[\forall x:\neg P\lor Q]\land[\forall x:P]\\\equiv\ &\forall x:(\neg P\lor Q)\land P\\\Rightarrow\ &\forall x:Q\end{aligned}$$<p>(גרירה, כלל 6, ורזולוציה על $P$.)</p><p>שקפים 13–14 עובדים כך את סעיפים ב' ו־ג' של תרגיל 10 בעמ' 62, שהוא בשיעורי הבית: נסו אותו למטה.</p>`,
      book: book1b(50),
      practice: ['E4018', 'E4019', 'E4020'],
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
      practice: ['E6000'],
    },
    {
      id: 'L5.s8',
      page: 17,
      title: r`הכלה $\subseteq$ והכלה ממש $\subset$`,
      body: r`<p><b>א.</b> $A$ <b>קבוצה חלקית</b> (תת־קבוצה) של $B$, $A$ מוכלת ב־$B$, אם"ם כל איבר של $A$ הוא גם איבר של $B$:</p>$$A\subseteq B\leftrightarrow\forall x:x\in A\to x\in B$$<p>לדוגמה $\{1,2\}\subseteq\{1,2,3\}$, $\mathbb N\subseteq\mathbb N$, $\mathbb N\subseteq\mathbb Z$.</p><p><b>ב.</b> $A$ <b>מוכלת ממש</b> ב־$B$ אם"ם כל איבר של $A$ הוא גם איבר של $B$, <b>וגם קיים איבר ב־$B$ שאינו ב־$A$</b>:</p>$$A\subset B\leftrightarrow(\forall x:x\in A\to x\in B)\land(\exists x:x\in B\land x\notin A)$$<p>לדוגמה $\{1,2\}\subset\{1,2,3\}$, $\mathbb N\not\subset\mathbb N$, $\mathbb N\subset\mathbb Z$.</p>`,
      book: book2(87),
      practice: ['E6005', 'E6006', 'E6007', 'E6009'],
    },
    {
      id: 'L5.s9',
      page: 18,
      title: r`שייכות לעומת הכלה`,
      body: r`<ul><li><b>שייכות</b> מתייחסת להימצאות של <b>איבר</b> בתוך <b>קבוצה</b>: $A=\{1,2,3\}$, ולכן $1,2,3\in A$.</li><li><b>הכלה</b> מתייחסת לקשר בין שתי <b>קבוצות</b>: כל איבר באחת נמצא גם בשנייה. $A=\{1,2,3\}$, $B=\{2,1,3,6\}$, ולכן $A\subseteq B$.</li><li>קבוצה יכולה להיות <b>איבר</b> של קבוצה אחרת: $A=\{1,2,3\}$, $B=\{\{2,1,3\},6\}$, ולכן $A\in B$ (אבל $A\not\subseteq B$, כי $1\notin B$).</li><li>קבוצה יכולה להיות גם מוכלת וגם שייכת: $B=\{\{2,1,3\},1,2,3,6\}$, ולכן $A\in B\land A\subseteq B$.</li></ul><p>מהחוברת (למה, עמ' 88): $\{a\}\subseteq A\Leftrightarrow a\in A$. וגם: $\varnothing\ne\{\varnothing\}$, כי $|\varnothing|=0$ ו־$|\{\varnothing\}|=1$.</p>`,
      book: book2(88),
      practice: ['E6001', 'E6002', 'E6003', 'E6004', 'E6008', 'E6011', 'E6013', 'E6014', 'E6015'],
    },
    {
      id: 'L5.s10',
      page: 19,
      title: r`טענה: $A\subseteq A$, $\varnothing\subseteq A$, ו־$\subset$ הוא $\subseteq$ ועוד $\ne$`,
      body: r`<p>תהיינה $A$ ו־$B$ שתי קבוצות כלשהן. מתקיים:</p><p><b>א.</b> $A\subseteq A$. הוכחה: $A\subseteq A\leftrightarrow\forall x:x\in A\to x\in A$, ו־$p\to p\equiv\neg p\lor p\equiv T$.</p><p><b>ב.</b> $\varnothing\subseteq A$. הוכחה: $\varnothing\subseteq A\leftrightarrow\forall x:x\in\varnothing\to x\in A$, ו־$x\in\varnothing$ תמיד $F$, ו־$F\to p\equiv T$.</p><p><b>ג.</b> $A\subset B\leftrightarrow A\subseteq B\land A\ne B$. הוכחה:</p>$$\begin{aligned}A\subseteq B\land A\ne B&\Leftrightarrow(\forall x:x\in A\to x\in B)\land((\exists x:x\in B\land x\notin A)\lor(\exists x:x\in A\land x\notin B))\\&\Leftrightarrow(\forall x:x\in A\to x\in B)\land((\exists x:x\in B\land x\notin A)\lor F)\\&\Leftrightarrow(\forall x:x\in A\to x\in B)\land(\exists x:x\in B\land x\notin A)\Leftrightarrow A\subset B\end{aligned}$$<p>($A\ne B$ פירושו שיש איבר באחת שאינו בשנייה; האפשרות "ב־$A$ ולא ב־$B$" שקרית כי $A\subseteq B$.)</p>`,
      book: book2(88),
      practice: ['E6010', 'E6012'],
    },
    {
      id: 'L5.s11',
      page: 20,
      title: r`תרגול: טיעונים על קבוצות (עמ' 106 תרגיל 2)`,
      body: r`<p>שקפים 20–21 הם תרגול: תרגיל 2 בעמ' 106 (סעיפים א–ז ו־טו), "תקף או לא; אם לא, דוגמה נגדית". הסעיפים האי־זוגיים הם שיעורי הבית, והזוגיים (ב, ד, ו) נפתרו בשיעור. נסו את כולם למטה.</p><p>הדרך, כמו בתחשיב הפרדיקטים: ברירת המחדל היא להפריך, והפעם בקבוצות קטנות ומפורשות, כמו $\{1\}$ או $\{1,2\}$. כשההפרכה לא מצליחה מוכיחים מההגדרות: כותבים את $=$, $\subseteq$ או $\subset$ כפסוק בתחשיב הפרדיקטים (הסעיפים הקודמים), ולרוב מספיק Simplification או הטענה שלמעלה.</p>`,
      book: book2(106),
      practice: ['E6016', 'E20501', 'E6017', 'E20502', 'E6018', 'E20503', 'E6019', 'E6020', 'E6021', 'E6022', 'E6023'],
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

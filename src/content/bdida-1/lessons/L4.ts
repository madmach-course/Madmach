import type { Lesson } from '../../types';
import { book1b } from '../exercises/_shared';

const r = String.raw;

/*
 * Gilad Kogan's slides "הרצאה מס 4" (29 slides). Slides 3–20 are photos of booklet chapter 1b, printed pages 38–51 (PDF 2–15):
 * the sections below follow them and link each page. Slide 22 writes "∀x∈Z: 2|x → …" for "every odd number", where 2∤x is
 * meant: corrected here. Exercise 1 (slide 21) is the in-text exercise of printed page 55; exercise 2 (slide 22) is set 4 question 4 א and ג (the homework is its ב and ד).
 * The practice of slides 21–29 is in `exercises/lecture4.ts` (in-lesson exercises, not homework): sections s13–s16 keep the method
 * and list those exercises in `practice`, so the answers stay hidden until asked for.
 */
export const L4: Lesson = {
  id: 'L4',
  n: 4,
  date: '2026-11-27',
  title: r`תחשיב הפרדיקטים: פרדיקטים, כמתים, הצרנות ושלילה`,
  teacher: r`מר גלעד קוגן`,
  subtitle: r`הרצאה 4: פרדיקט ותחום; הכמתים $\forall$ ו־$\exists$; הצרנה ארוכה וקצרה; משתנים קשורים וחופשיים; קינון כמתים; כללי ההיסק והזהויות; הכנסת שלילה פנימה`,
  pdf: '/data/bdida-1/lessons/lesson 4/הרצאה מס 4.pdf',
  sections: [
    {
      id: 'L4.s1',
      page: 2,
      title: r`למה תחשיב הפרדיקטים`,
      body: r`<p>בלוגיקה הפסוקית אי אפשר להצרין ולקבוע ביעילות את ערך האמת של כל פסוק ואת התקפות של כל טיעון מתמטי. <b>תחשיב הפרדיקטים (היחסים)</b> הוא הרחבה של הלוגיקה הפסוקית, שמאפשרת להתמודד עם מגוון רחב של פסוקים, למשל:</p><ol><li>אין סוסים שמדברים עברית.</li><li>כל האנשים חכמים.</li><li>קיימים אנשים עם עיניים סגולות.</li></ol><p>באופן כללי: משפטים עם המילים "קיים" ו"לכל".</p>`,
    },
    {
      id: 'L4.s2',
      page: 3,
      title: r`פרדיקט, תחום ומספר משתנים`,
      body: r`<p><b>פרדיקט (יחס)</b>: תכונה המוגדרת על אפס, אחד או יותר משתנים ($x,y,z,\dots$), שמקבלים את ערכיהם מתוך קבוצות מוגדרות מראש, ה<b>תחומים</b> ($D_x,D_y,\dots$). כל השמה של ערכים מהתחומים הופכת את הפרדיקט לפסוק: פרדיקט הוא "תבנית פסוקית".</p><p>לפי מספר המשתנים: <b>אונארי</b> (משתנה אחד), <b>בינארי</b> (שניים), <b>טרנארי</b> (שלושה), $n$־ארי. קבוצות המספרים: $\mathbb N=\{1,2,3,\dots\}$, $\mathbb Z$, $\mathbb Q=\{\frac mn: m\in\mathbb Z,\ n\in\mathbb N\}$, $\mathbb R$.</p><ul><li>$x>-1$ אונארי. עם $D_x=\mathbb Z$: $12>-1$, $0>-1$, $-6>-1$ פסוקים, אבל $\frac12>-1$ לא, כי $\frac12\notin D_x$.</li><li>$x=y-4$ בינארי ("ההפרש הוא $-4$"). עם $D_x=\mathbb Z$, $D_y=\mathbb N$: $-1=3-4$ פסוק, אבל $6=-2-4$ לא, כי $-2\notin D_y$.</li><li>$x\le y\cdot z$ טרנארי; "$2>1$" הוא פרדיקט עם 0 משתנים, כלומר פסוק.</li></ul>`,
      book: book1b(38),
    },
    {
      id: 'L4.s3',
      page: 5,
      title: r`סימון פרדיקטים ופרדיקט מורכב`,
      body: r`<p>מסמנים פרדיקטים באותיות גדולות עם המשתנים בסוגריים: $P(x)$, $Q(x,y)$, $R(x,y,z)$; במדעי המחשב גם בשמות: $\text{Integer}(x)$, $\text{Love}(x,y)$. אומרים ש־$P(x)$ <b>מוגדר מעל</b> התחום $D_x$.</p><p>פרדיקט בינארי נכתב <b>prefix</b> ($\text{Love}(x,y)$), <b>infix</b> ($x\ \text{Love}\ y$, $x<y$) או postfix.</p><p><b>פרדיקט מורכב</b> מכיל קשר לוגי אחד או יותר. עם $P(x):x>1$, $Q(x):2\mid x$ ו־$D_x=\mathbb Z$: $P(2)\land Q(2)$ אמת ו־$P(2)\to\neg Q(2)$ שקר.</p><p><b>קבוצת האמת</b> של פרדיקט (לא בשקפים, ותרגיל בית 4 שואל עליה): כל ערכי התחום שהופכים אותו לפסוק אמת, $T_P=\{x\in D_x:P(x)\}$. מוצאים אותה כמו פתרון של אי־שוויון, ושומרים רק ערכים מהתחום. למשל $P(x):x^2<4$: מעל $\mathbb Z$ קבוצת האמת היא $T_P=\{-1,0,1\}$, ומעל $\mathbb R$ היא הקטע $(-2,2)$. $P(a)$ אמת בדיוק כש־$a\in T_P$: מעל $\mathbb Z$, $P(1)$ אמת ו־$P(2)$ שקר.</p>`,
      book: book1b(39),
      practice: ['E3000', 'E3001', 'E3002', 'E3007'],
    },
    {
      id: 'L4.s4',
      page: 7,
      title: r`הכמתים $\forall$ ו־$\exists$`,
      body: r`<p>דרך נוספת להפוך פרדיקט לפסוק היא <b>כמתים</b> ("לכל", "קיים", "חלק", "רוב"…). נתמקד בשניים:</p><ul><li><b>הכמת האוניברסלי</b> $\forall$: כל ערך בתחום הופך את הפרדיקט לפסוק אמת. $\forall x:P(x)$ או $\forall x(P(x))$. <b>כדי להפריך</b> אותו מספיק להציג $x$ בתחום שעבורו $\neg P(x)$: <b>דוגמה נגדית</b>.</li><li><b>כמת הקיום</b> $\exists$: לפחות ערך אחד בתחום הופך אותו לפסוק אמת. <b>כדי להוכיח</b> אותו מספיק להציג $x$ בתחום שעבורו $P(x)$: <b>דוגמה</b>.</li></ul><p>"לכל $x$" פירושו "לכל $x$ מהתחום $D_x$". הנקודתיים פירושן "מתקיים / כך ש".</p><p>ובלשון קבוצת האמת: $\forall x:P(x)$ אמת אם"ם $T_P=D_x$, ו־$\exists x:P(x)$ אמת אם"ם $T_P\ne\varnothing$.</p>`,
      book: book1b(40),
    },
    {
      id: 'L4.s5',
      page: 9,
      title: r`דוגמאות, שקילות לוגית והערות`,
      body: r`<ul><li>$P(x):x^2>0$, $D_x=\mathbb R$: $\forall x:P(x)$ שקר, דוגמה נגדית $x=0$.</li><li>$P(x):x^2\le4$, $D_x=\mathbb Z$: $\exists x:P(x)$ אמת, למשל $x=2$.</li></ul><p><b>שקילות לוגית</b> בתחשיב הפרדיקטים: לשני הפסוקים אותו ערך אמת בכל השמה של הפרדיקטים ושל התחומים. למשל $\forall x:(P(x)\land Q(x))\equiv(\forall x:P(x))\land(\forall x:Q(x))$. טבלת אמת כבר אינה כלי הוכחה יעיל כאן.</p><p><b>הערות</b>: א. לכמתים קדימות גבוהה מכל קשר לוגי, ולכן $\forall x:P(x)\land\forall x:Q(x)$ בלי סוגריים. ב. מניחים שתחום לעולם אינו ריק (אילו היה ריק, $\forall x:P(x)$ היה $T$ בלי קשר ל־$P$).</p>`,
      book: book1b(41),
      practice: ['E3003', 'E3004', 'E3005', 'E3006'],
    },
    {
      id: 'L4.s6',
      page: 11,
      title: r`צורה ארוכה וקצרה, תלות בתחום ותחום סופי`,
      body: r`<p>בפסוקים מתמטיים, אם לא צוין אחרת, התחום הוא $\mathbb R$.</p><p><b>צורה קצרה וארוכה</b>: $\forall x\in\mathbb N:x>0$ היא הצורה הקצרה של $\forall x(x\in\mathbb N\to x>0)$. ובקיום: $\exists x<0:x^2>0$ היא הקצרה של $\exists x(x<0\land x^2>0)$.</p><p><b>הכלל</b>: עם $\forall$ התנאי נכנס עם <b>גרירה</b> $\to$, ועם $\exists$ עם <b>וגם</b> $\land$.</p><p>ערך האמת תלוי בתחום: $\exists x:x<0$ הוא $T$ מעל $\mathbb Z$ ו־$F$ מעל $\mathbb N$.</p><p><b>תחום סופי</b> $D_x=\{x_1,\dots,x_n\}$: $\forall x:P(x)\equiv P(x_1)\land\dots\land P(x_n)$ ו־$\exists x:P(x)\equiv P(x_1)\lor\dots\lor P(x_n)$. למשל $P(x)$: "$x$ ראשוני" מעל $\{1,2,3,5\}$: $\forall$ שקר (1 אינו ראשוני), $\exists$ אמת (2 ראשוני).</p>`,
      book: book1b(42),
    },
    {
      id: 'L4.s7',
      page: 12,
      title: r`משתנים קשורים וחופשיים`,
      body: r`<p>כל הופעה של משתנה היא <b>מופע</b>. מופע שכמת מופעל עליו <b>קשור</b>; מופע שאינו קשור ולא הושם לו ערך <b>חופשי</b>. קטע הפרדיקט שהכמת קושר הוא <b>טווח הכמת</b>.</p><p><b>בפסוק אסור שיהיו מופעים חופשיים.</b></p><ul><li>$\forall x:x\cdot y=1$: $x$ קשור, $y$ חופשי, ולכן זה <b>אינו פסוק</b> (פרדיקט במשתנה $y$).</li><li>$\forall x:(P(x)\to Q(x))\lor\exists x:R(x)$: הכל קשור, וזה פסוק. הטווחים לא חופפים, ולכן אפשר לכתוב גם $\exists y:R(y)$ בחלק השני.</li></ul>`,
      book: book1b(43),
    },
    {
      id: 'L4.s8',
      page: 13,
      title: r`הצרנת פסוקים בעלי כמת אחד`,
      body: r`<p>"מסרבלים" קודם את המשפט לצורה קרובה ללוגיקה, ואז מזהים את הפרדיקטים.</p><p><b>1.</b> "כל העורבים שחורים" ← "לכל $x$, אם $x$ עורב אז $x$ שחור". $C$ קבוצת העורבים, $B$ קבוצת השחורים, $D_x$ כל העופות:</p>$$\text{ארוכה: }\forall x(x\in C\to x\in B)\qquad\text{קצרה: }\forall x\in C:x\in B$$<p><b>2.</b> "יש סוסים שמדברים עברית" ← "קיים $x$ כך ש־$x$ סוס וגם $x$ מדבר עברית":</p>$$\text{ארוכה: }\exists x(x\in A\land x\in B)\qquad\text{קצרה: }\exists x\in A:x\in B$$<p><b>3.</b> "קיים מספר רציונלי שגדול מריבועו": $\exists x(x\in\mathbb Q\land x>x^2)$, או בקצרה $\exists x\in\mathbb Q:x>x^2$.</p><p>בצורה הקצרה מצמידים לכמת רק סימונים מקובלים ($x\in C$, $x<0$), לא פרדיקט שהגדרנו בעצמנו ($\forall C(x):B(x)$ אינה תקינה).</p>`,
      book: book1b(44),
      practice: ['E3008', 'E3009'],
    },
    {
      id: 'L4.s9',
      page: 15,
      title: r`קינון כמתים וקינון לולאות`,
      body: r`<p>שני כמתים <b>מקוננים</b> אם אחד בטווח של השני: $\forall x\exists y:x+y=0$ (מעל $\mathbb R$) הוא $\forall x:(\exists y:x+y=0)$. עוד דוגמאות: $\forall x\forall y:x+y=y+x$ (חילופיות), $\forall x\exists y:x\cdot y=1$ מעל $\mathbb R\setminus\{0\}$ (הפכי).</p><p>כשהתחומים סופיים, קינון כמתים הוא כמו <b>קינון לולאות</b>:</p><ul><li>$\forall x\forall y$: רצים על כל ה־$x$ ולכל אחד על כל ה־$y$; הצבה אחת שנותנת $F$ מספיקה ל־$F$.</li><li>$\forall x\exists y$: לכל $x$ מחפשים $y$ שנותן $T$; אם עבור $x$ כלשהו אין, $F$.</li><li>$\exists x\forall y$: מחפשים $x$ אחד שעובד עם כל ה־$y$.</li><li>$\exists x\exists y$: מספיק זוג אחד.</li></ul><p>למשל עם $D_x=D_y=\{a,b\}$: $\forall x\exists y:P(x,y)\equiv(P(a,a)\lor P(a,b))\land(P(b,a)\lor P(b,b))$.</p>`,
      book: book1b(46),
      practice: ['E4006'],
    },
    {
      id: 'L4.s10',
      page: 17,
      title: r`הצרנה ותרגום של פסוקים עם יותר מכמת אחד`,
      body: r`<ul><li>"לכל רציונלי קיים רציונלי הגדול ממנו": $\forall x(x\in\mathbb Q\to\exists y(y\in\mathbb Q\land y>x))$; בקצרה $\forall x\in\mathbb Q\ \exists y\in\mathbb Q:y>x$.</li><li>"מכפלת שני אי־זוגיים היא אי־זוגית" ($O$ האי־זוגיים): $\forall x\forall y(x\in O\land y\in O\to x\cdot y\in O)$; בקצרה $\forall x\in O\ \forall y\in O:x\cdot y\in O$.</li><li>"קיים טבעי קטן ביותר": $\exists x(x\in\mathbb N\land\forall y(y\in\mathbb N\to x\le y))$; בקצרה $\exists x\in\mathbb N\ \forall y\in\mathbb N:x\le y$.</li><li>"כל גבר אוהב אישה כלשהי": $\forall x\in M\ \exists y\in W:\text{Love}(x,y)$, ו"קיימת אישה שכל הגברים אוהבים": $\exists y\in W\ \forall x\in M:\text{Love}(x,y)$. סדר הכמתים משנה את המשמעות.</li></ul><p><b>יחידות</b>: "לכל $x\in A$ קיים $y\in B$ <b>יחיד</b> עם $f(x)=y$" הוא $\forall x\in A\ \exists y\in B:(f(x)=y\land\forall z\in B:(f(x)=z\to z=y))$, ובקיצור $\forall x\in A\ \exists!y\in B:f(x)=y$.</p>`,
      book: book1b(48),
      practice: ['E3010', 'E3011', 'E3012', 'E4000', 'E4001', 'E4003'],
    },
    {
      id: 'L4.s11',
      page: 19,
      title: r`כללי היסק וזהויות בתחשיב הפרדיקטים`,
      body: r`<table class="rules"><tr><td>1.</td><td>U.I<div class="full">Universal Instantiation</div></td><td><div>$\forall x:P(x)\Rightarrow P(x_1)$, לכל $x_1$ שרירותי</div><div class="say">מה שנכון לכל איבר בתחום, נכון לכל איבר שנבחר. מורידים את ה־$\forall$ ומציבים איבר.</div><div class="say"><b>דוגמה:</b> "כל אדם הוא בן תמותה", ולכן "דנה היא בת תמותה". או: $\forall x\in\mathbb R:x^2\ge0$, ולכן $3^2\ge0$.</div></td></tr><tr><td>2.</td><td>U.G<div class="full">Universal Generalization</div></td><td><div>אם $P(x_1)$ לכל $x_1$ שרירותי, אז $\forall x:P(x)$</div><div class="say">אם הוכחנו את הטענה על איבר <b>שרירותי</b>, שלא הנחנו עליו כלום חוץ מזה שהוא בתחום, היא נכונה לכולם. זה הכלל ההפוך ל־U.I: מחזירים את ה־$\forall$.</div><div class="say"><b>דוגמה:</b> "יהי $n$ שלם כלשהו. $n^2+n=n(n+1)$ היא מכפלה של שני שלמים עוקבים, ולכן זוגית"; ולכן $\forall n\in\mathbb Z:2\mid n^2+n$. בדיקה על $n=3$ בלבד <b>אינה</b> הוכחה: 3 אינו שרירותי.</div></td></tr><tr><td>3.</td><td>E.I<div class="full">Existential Instantiation</div></td><td><div>$\exists x:P(x)\Rightarrow P(x_1)$, עבור $x_1$ מסוים</div><div class="say">אם קיים איבר עם התכונה, נותנים לו שם, $x_1$, וממשיכים לעבוד איתו. הוא איבר <b>מסוים</b>: לא יודעים עליו שום דבר חוץ מ־$P(x_1)$, ואסור להכליל ממנו ל־$\forall$.</div><div class="say"><b>דוגמה:</b> "קיים סטודנט שקיבל 100 במבחן": נקרא לו $x_1$, ו־$x_1$ קיבל 100. מזה לא נובע ש"כולם קיבלו 100".</div></td></tr><tr><td>4.</td><td>E.G<div class="full">Existential Generalization</div></td><td><div>אם $P(x_1)$ עבור $x_1$ מסוים, אז $\exists x:P(x)$</div><div class="say">מספיקה דוגמה אחת כדי להוכיח "קיים". זה הכלל ההפוך ל־E.I: מחזירים את ה־$\exists$.</div><div class="say"><b>דוגמה:</b> $2$ הוא זוגי וגם ראשוני, ולכן "קיים מספר זוגי שהוא ראשוני".</div></td></tr><tr><td>5.</td><td></td><td><div>$\forall x:P(x)\Rightarrow\exists x:P(x)$</div><div class="say">אם התכונה נכונה לכולם, היא נכונה לפחות לאחד, כי התחום לעולם אינו ריק. ההפך לא נכון.</div><div class="say"><b>דוגמה:</b> "כל התלמידים עברו", ולכן "יש תלמיד שעבר". אבל מ"יש מספר זוגי" לא נובע "כל המספרים זוגיים".</div></td></tr><tr><td>6.</td><td></td><td><div>$\forall x(P(x)\land Q(x))\equiv\forall x:P(x)\land\forall x:Q(x)$</div><div class="say">$\forall$ מתפלג על "וגם": "כולם גם $P$ וגם $Q$" זה "כולם $P$, וגם כולם $Q$". על "או" הוא <b>לא</b> מתפלג.</div><div class="say"><b>דוגמה:</b> "כל שלם הוא זוגי או אי־זוגי" אמת, אבל "כל השלמים זוגיים, או כל השלמים אי־זוגיים" שקר.</div></td></tr><tr><td>7.</td><td></td><td><div>$\exists x(P(x)\lor Q(x))\equiv\exists x:P(x)\lor\exists x:Q(x)$</div><div class="say">$\exists$ מתפלג על "או". על "וגם" הוא <b>לא</b> מתפלג.</div><div class="say"><b>דוגמה:</b> "קיים שלם שלילי וקיים שלם חיובי" אמת, אבל "קיים שלם שהוא גם שלילי וגם חיובי" שקר.</div></td></tr><tr><td>8.</td><td>D.M<div class="full">De Morgan</div></td><td><div>$\neg\forall x:P(x)\equiv\exists x:\neg P(x)$ וגם $\neg\exists x:P(x)\equiv\forall x:\neg P(x)$</div><div class="say">השלילה נכנסת פנימה והכמת מתחלף: $\forall$ הופך ל־$\exists$, ו־$\exists$ ל־$\forall$.</div><div class="say"><b>דוגמה:</b> "לא כל הסטודנטים עברו" פירושו "יש סטודנט שלא עבר". "לא קיים ממשי שריבועו שלילי" פירושו "לכל ממשי, ריבועו אינו שלילי".</div></td></tr><tr><td>9.</td><td></td><td><div>$\forall x\forall y\equiv\forall y\forall x$</div><div class="say">שני כמתי $\forall$ צמודים אפשר להחליף בסדר.</div><div class="say"><b>דוגמה:</b> "לכל $x$ ולכל $y$: $x+y=y+x$" זה אותו פסוק כמו "לכל $y$ ולכל $x$".</div></td></tr><tr><td>10.</td><td></td><td><div>$\exists x\exists y\equiv\exists y\exists x$</div><div class="say">גם שני כמתי $\exists$ צמודים אפשר להחליף. אבל כמתים <b>שונים</b> אסור להחליף.</div><div class="say"><b>דוגמה:</b> מעל $\mathbb N$: $\forall x\exists y:y>x$ ("לכל טבעי יש טבעי גדול ממנו") אמת, אבל $\exists y\forall x:y>x$ ("יש טבעי שגדול מכולם") שקר.</div></td></tr><tr><td>11.</td><td>U.M.P<div class="full">Universal Modus Ponens</div></td><td><div>$\forall x(P(x)\to Q(x))\land P(x_1)\Rightarrow Q(x_1)$</div><div class="say">כלל כללי, ואיבר שמקיים את התנאי שלו: האיבר מקיים גם את המסקנה. זה U.I ואחריו Modus Ponens.</div><div class="say"><b>דוגמה:</b> "כל שלם שמתחלק ב־4 הוא זוגי", ו־12 מתחלק ב־4, ולכן 12 זוגי.</div></td></tr><tr><td>12.</td><td>U.M.T<div class="full">Universal Modus Tollens</div></td><td><div>$\forall x(P(x)\to Q(x))\land\neg Q(x_1)\Rightarrow\neg P(x_1)$</div><div class="say">כלל כללי, ואיבר שלא מקיים את המסקנה: הוא גם לא מקיים את התנאי. זה U.I ואחריו Modus Tollens.</div><div class="say"><b>דוגמה:</b> "כל שלם שמתחלק ב־4 הוא זוגי", ו־7 אינו זוגי, ולכן 7 אינו מתחלק ב־4.</div></td></tr></table><p><b>איפה זה בתרגילים.</b> כללים 1–4 הם השלבים של כל הוכחה בתחשיב הפרדיקטים: מורידים כמת (U.I או E.I), עובדים על האיבר $x_1$ בכללים של תחשיב הפסוקים, ומחזירים כמת (U.G או E.G). כללים 6–7 והאזהרות שלהם הם הבסיס של שאלות "הוכיחו או הפריכו": הכיוונים שאינם תקפים מפריכים בדוגמה נגדית. כלל 8 הוא הכלי של "הכניסו שלילה פנימה", וכללים 9–10 אומרים מתי מותר להחליף סדר כמתים.</p>`,
      book: book1b(50),
    },
    {
      id: 'L4.s12',
      page: 20,
      title: r`שלילת פסוקים בדה־מורגן לכמתים`,
      body: r`<p>"לכל רציונלי יש הופכי": $\forall x\in\mathbb Q\ \exists y\in\mathbb Q:x\cdot y=1$. שלילה: כל $\forall$ הופך ל־$\exists$ ולהפך, והשלילה נכנסת עד הפרדיקט:</p>$$\neg(\forall x\in\mathbb Q\ \exists y\in\mathbb Q:x\cdot y=1)\equiv\exists x\in\mathbb Q\ \forall y\in\mathbb Q:x\cdot y\ne1$$<p>בצורה הארוכה: $\neg\forall x(x\in\mathbb Q\to\exists y(y\in\mathbb Q\land xy=1))\equiv\exists x(x\in\mathbb Q\land\forall y(y\notin\mathbb Q\lor xy\ne1))$: ה־$\to$ הופך ל־$\land$ (כי $\neg(p\to q)\equiv p\land\neg q$) וה־$\land$ ל־$\lor$. <b>בצורה הקצרה התנאי על התחום ($x\in\mathbb Q$) לא נשלל</b>.</p>`,
      book: book1b(51),
      practice: ['E4004', 'E4005'],
    },
    {
      id: 'L4.s13',
      page: 21,
      title: r`הצרנות: תרגילים 1–4`,
      body: r`<p>שקפים 21–23 הם תרגול: ארבעה תרגילי הצרנה, נסו אותם למטה. <b>תרגיל 1</b> הוא שאלה 3 בעמ' 55 בחוברת, <b>תרגיל 2</b> הוא שאלה 4 א' ו־ג' של תרגיל בית 4 (בשיעורי הבית: ב' ו־ד'), ו<b>תרגילים 3–4</b> משאלות מבחינות.</p><p>שני דברים מהשקפים: הצרנה ארוכה ($\forall x:x\in P\to x\in\mathbb N$) היא זו ש"בדרך כלל נשתמש בה". ו"ראשוני" אינו סימון מקובל, ולכן כשצריך אותו מצרינים את ההגדרה: $p\ge2$ ו־$\forall n\in\mathbb N(n\mid p\to n=1\lor n=p)$.</p>`,
      book: book1b(55),
      practice: ['E20400', 'E20401', 'E20402', 'E20403', 'E20404', 'E20405', 'E20406'],
    },
    {
      id: 'L4.s14',
      page: 24,
      title: r`הצרנות: שאלות אמריקאיות`,
      body: r`<p>שתי שאלות אמריקאיות מבחינות (תרגילים 5–6): ארבע הצרנות, ובוחרים את הנכונה. הדרך: עוברים על כל אפשרות ושואלים מה היא <b>אומרת</b>, ולא מה היא מתכוונת לומר:</p><ul><li>הכמת הנכון? "כל" הוא $\forall$, "קיים" הוא $\exists$.</li><li>בצורה הארוכה: $\forall$ עם $\to$, $\exists$ עם $\land$.</li><li>כל התנאים שבמשפט נמצאים? "בדיוק 2" הוא "לפחות 2" וגם "לכל היותר 2".</li></ul>`,
      practice: ['E20407', 'E20408', 'E4002'],
    },
    {
      id: 'L4.s15',
      page: 26,
      title: r`הכנסת שלילה פנימה`,
      body: r`<p>בנושא זה משתמשים בעיקר בחוקי דה־מורגן לכמתים (עמ' 50 בחוברת):</p>$$\begin{array}{l}\neg\forall x:P(x)\equiv\exists x:\neg P(x)\qquad\neg\exists x:P(x)\equiv\forall x:\neg P(x)\\\neg\forall x\forall y:P\equiv\exists x\exists y:\neg P\qquad\neg\exists x\exists y:P\equiv\forall x\forall y:\neg P\\\neg\forall x\exists y:P\equiv\exists x\forall y:\neg P\qquad\neg\exists x\forall y:P\equiv\forall x\exists y:\neg P\end{array}$$<p>שקפים 27–28 הם תרגול, "בטאו ללא שלילה": נסו אותם למטה. הסדר: מעבירים את השלילה דרך הכמתים ($\forall\leftrightarrow\exists$), כותבים גרירה כ"או" ($a\to b\equiv\neg a\lor b$), ממשיכים בדה־מורגן עד הפרדיקטים, ושוללים אי־שוויונות ($\neg(x>1)\equiv x\le1$). השלילה של xor היא $\leftrightarrow$.</p>`,
      book: book1b(50),
      practice: ['E20409', 'E20410'],
    },
    {
      id: 'L4.s16',
      page: 29,
      title: r`הכנסת שלילה: שאלה אמריקאית`,
      body: r`<p>שאלה אמריקאית מבחינה (שקף 29): ארבעה נוסחים, ובוחרים את השקול לוגית לשלילה של פסוק. מכניסים את השלילה פנימה בעצמנו, צעד אחר צעד, ורק אז משווים לאפשרויות. שימו לב במיוחד לשלילה של "וגם" בתוך סוגריים: היא "או".</p><p>שקילות לוגית בודקים לפי הכללים, לא בהצבת מספרים. ההרצאה הבאה פתחה בפתרון השאלה.</p>`,
      book: book1b(50),
      practice: ['E20411'],
    },
  ],
  techniques: [
    { id: 'L4.predicate', section: 'L4.s2', title: r`פרדיקט הופך לפסוק`, rule: r`פרדיקט אינו פסוק עד שכל משתנה בו מקבל ערך מהתחום או נקשר בכמת. ערך שאינו בתחום אינו נותן פסוק חוקי.` },
    { id: 'L4.tp', section: 'L4.s3', title: r`קבוצת אמת`, rule: r`$T_P=\{x\in D_x:P(x)\}$: פותרים את התנאי ושומרים רק ערכים מהתחום. $P(a)$ אמת אם"ם $a\in T_P$.` },
    { id: 'L4.counterexample', section: 'L4.s4', title: r`דוגמה נגדית ל־$\forall$, דוגמה ל־$\exists$`, rule: r`$\forall x:P(x)$ מפריכים באיבר אחד בתחום שבו $P$ שקרי; $\exists x:P(x)$ מוכיחים באיבר אחד שבו $P$ אמיתי. להוכיח $\forall$ צריך טיעון לכל איבר.` },
    { id: 'L4.long-short', section: 'L4.s6', title: r`$\forall$ עם $\to$, $\exists$ עם $\land$`, rule: r`בצורה הארוכה: "כל ה־$A$ הם $B$" הוא $\forall x(x\in A\to x\in B)$, "יש $A$ שהוא $B$" הוא $\exists x(x\in A\land x\in B)$. בקצרה: $\forall x\in A:x\in B$, $\exists x\in A:x\in B$.` },
    { id: 'L4.truth-set', section: 'L4.s6', title: r`תחום סופי ותלות בתחום`, rule: r`מעל תחום סופי $\forall$ הוא "וגם" ו־$\exists$ הוא "או" על כל האיברים. ערך האמת תלוי בתחום: בודקים אותו על איברי התחום בלבד.` },
    { id: 'L4.free-bound', section: 'L4.s7', title: r`אין משתנים חופשיים בפסוק`, rule: r`בודקים שכל מופע של משתנה נמצא בטווח של כמת או הושם לו ערך; משתנה חופשי אחד הופך את הביטוי לפרדיקט ולא לפסוק.` },
    { id: 'L4.nesting', section: 'L4.s9', title: r`קינון: סדר הכמתים`, rule: r`$\forall x\exists y$: ה־$y$ יכול להיות תלוי ב־$x$. $\exists x\forall y$: אותו $x$ לכל ה־$y$. כמתים שונים אסור להחליף; כמתים זהים מותר.` },
    { id: 'L4.translate', section: 'L4.s10', title: r`תרגום לשפה טבעית`, rule: r`קוראים משמאל לימין: כל כמת עם התחום שלו ("לכל מספר רציונלי", "קיים טבעי"), ואז הפרדיקט. מנסחים מחדש למשפט טבעי בלי משתנים.` },
    { id: 'L4.negate', section: 'L4.s12', title: r`הכנסת שלילה פנימה`, rule: r`כל $\forall$ הופך ל־$\exists$ ולהפך, תנאי התחום בצורה הקצרה נשאר, והשלילה נכנסת לפרדיקט: $\neg(a\to b)\equiv a\land\neg b$, דה־מורגן, $\neg(a\oplus b)\equiv a\leftrightarrow b$, $\neg(x<y)\equiv x\ge y$.` },
  ],
};

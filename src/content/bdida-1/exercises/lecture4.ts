import type { ExerciseGroup } from '../../types';
import { r, st, sol, ex } from './_shared';

/*
 * The practice at the end of Gilad's slides "הרצאה מס 4" (slides 21–29), as in-lesson exercises: they were done in class, not
 * assigned, so the groups carry no `homework`. The sections L4.s13–s16 list them in `practice`. Exercise 1 is the in-text exercise
 * of booklet printed page 55 (question 3); exercise 2 is set 4 question 4 א and ג (the homework is its ב and ד); exercises 3–6 and
 * the negation MC are past exam questions. The slides give the formalizations and negations; the MC answers are ours.
 * Ids: lecture N owns E(20000+100N)+ / G(2000+10N)+, so lecture 4 is E20400–E20499, G2040–G2049.
 */

const SLIDES = '/data/bdida-1/lessons/lesson 4/הרצאה מס 4.pdf';

const Q1 = r`<p>הצרינו את הפסוק בשתי צורות ההצרנה המקובלות, הארוכה והקצרה ($D_x:=\mathbb R$):</p>`;
const Q2 = r`<p>הצרינו את הפסוק בשתי צורות ההצרנה המקובלות:</p>`;
const MC = r`<p>מה מייצג את ההצרנה הנכונה של הפסוק:</p>`;
const NEG = r`<p>בטאו את הפסוק הבא ללא שלילה (השלילה נכנסת עד הפרדיקטים):</p>`;

export const lecture4: ExerciseGroup[] = [
  {
    id: 'G2040', lesson: 'L4', title: 'הרצאה 4: הצרנות 1–4', pdf: SLIDES, page: 21,
    ex: [
      ex('E20400', '1א', r`${Q1}<p>כל מספר ראשוני הוא מספר טבעי.</p>`, sol('E20400', 'L4', r`$P$ קבוצת הראשוניים. ארוכה: $\forall x(x\in P\to x\in\mathbb N)$; קצרה: $\forall x\in P:x\in\mathbb N$.`, [
        st(r`"מסרבלים": "לכל $x$, אם $x$ ראשוני אז $x$ טבעי". מסמנים ב־$P$ את קבוצת הראשוניים.`, ['L1.formalize']),
        st(r`"כל" הוא $\forall$, והתנאי נכנס עם גרירה: $\forall x(x\in P\to x\in\mathbb N)$. בקצרה מצמידים את התנאי לכמת: $\forall x\in P:x\in\mathbb N$.`, ['L4.long-short'], r`בשקף: "הצרנה ארוכה (בד"כ נשתמש בה)".`),
      ], [r`ארוכה: $\forall x(x\in P\to x\in\mathbb N)$`, r`קצרה: $\forall x\in P:x\in\mathbb N$`])),
      ex('E20401', '1ב', r`${Q1}<p>כל מספר שלם המתחלק ב־3 וב־2 מתחלק גם ב־6.</p>`, sol('E20401', 'L4', r`ארוכה: $\forall x\big((x\in\mathbb Z\land2\mid x\land3\mid x)\to6\mid x\big)$; קצרה: $\forall x\in\mathbb Z:(2\mid x\land3\mid x)\to6\mid x$.`, [
        st(r`"לכל $x$, אם $x$ שלם ו־$2\mid x$ ו־$3\mid x$, אז $6\mid x$": $\forall$ עם גרירה, ושני תנאי החלוקה מחוברים ב"וגם".`, ['L4.long-short']),
        st(r`בצורה הקצרה רק $x\in\mathbb Z$ עובר לכמת; תנאי החלוקה נשארים בתוך הגרירה: $\forall x\in\mathbb Z:(2\mid x\land3\mid x)\to6\mid x$ (כך בשקף).`, ['L4.long-short']),
      ], [r`ארוכה: $\forall x\big((x\in\mathbb Z\land2\mid x\land3\mid x)\to6\mid x\big)$`, r`קצרה: $\forall x\in\mathbb Z:(2\mid x\land3\mid x)\to6\mid x$`])),
      ex('E20402', '1ג', r`${Q1}<p>לא קיים מספר רציונלי שריבועו 5.</p>`, sol('E20402', 'L4', r`ארוכה: $\neg\exists x(x\in\mathbb Q\land x^2=5)$; קצרה: $\neg\exists x\in\mathbb Q:x^2=5$.`, [
        st(r`"לא קיים" הוא שלילה של $\exists$, ואת "קיים רציונלי שריבועו 5" מצרינים כרגיל.`, ['L1.formalize']),
        st(r`עם $\exists$ התנאי נכנס ב"וגם": $\neg\exists x(x\in\mathbb Q\land x^2=5)$, ובקצרה $\neg\exists x\in\mathbb Q:x^2=5$.`, ['L4.long-short']),
      ], [r`ארוכה: $\neg\exists x(x\in\mathbb Q\land x^2=5)$`, r`קצרה: $\neg\exists x\in\mathbb Q:x^2=5$`])),
      ex('E20403', '2א', r`${Q2}<p>כל מספר אי־זוגי הוא חיובי או שלילי.</p><p>(חוברת עמ' 56, תרגיל בית 4 שאלה 4א.)</p>`, sol('E20403', 'L4', r`$D_x=\mathbb Z$. ארוכה: $\forall x\in\mathbb Z:2\nmid x\to(x>0)\lor(x<0)$; קצרה, עם $O$ קבוצת האי־זוגיים: $\forall x\in O:(x>0)\lor(x<0)$.`, [
        st(r`"לכל שלם $x$, אם $x$ אי־זוגי אז $x>0$ או $x<0$". אי־זוגי פירושו $2\nmid x$.`, ['L1.formalize'], r`בשקף נכתב $2\mid x$; זה "זוגי", ואי־זוגי הוא $2\nmid x$.`),
        st(r`$\forall$ עם גרירה: $\forall x\in\mathbb Z:2\nmid x\to(x>0)\lor(x<0)$. בקצרה מצמידים לכמת את "אי־זוגי": $\forall x\in O:(x>0)\lor(x<0)$.`, ['L4.long-short'], r`"או" קודם ל"גרירה", ולכן $2\nmid x\to(x>0)\lor(x<0)$ הוא $2\nmid x\to\big((x>0)\lor(x<0)\big)$.`),
      ], [r`ארוכה: $\forall x\in\mathbb Z:2\nmid x\to(x>0)\lor(x<0)$`, r`קצרה: $\forall x\in O:(x>0)\lor(x<0)$`])),
      ex('E20404', '2ב', r`${Q2}<p>לא קיים מספר טבעי שריבועו שווה לעצמו.</p><p>(חוברת עמ' 56, תרגיל בית 4 שאלה 4ג.)</p>`, sol('E20404', 'L4', r`ארוכה: $\neg\exists x(x\in\mathbb N\land x^2=x)$; קצרה: $\neg\exists x\in\mathbb N:x^2=x$.`, [
        st(r`"לא קיים" הוא $\neg\exists$; עם $\exists$ התנאי נכנס ב"וגם": $\neg\exists x(x\in\mathbb N\land x^2=x)$.`, ['L4.long-short']),
        st(r`בקצרה: $\neg\exists x\in\mathbb N:x^2=x$.`, ['L4.long-short'], r`השאלה מבקשת רק הצרנה. הפסוק עצמו שקרי: $x=1$ טבעי ו־$1^2=1$.`),
      ], [r`ארוכה: $\neg\exists x(x\in\mathbb N\land x^2=x)$`, r`קצרה: $\neg\exists x\in\mathbb N:x^2=x$`])),
      ex('E20405', '3', r`<p>(שאלה מבחינה) הצרינו את הפסוק: "קיים מספר ממשי שקטן יותר מכל המספרים הממשיים החיוביים".</p>`, sol('E20405', 'L4', r`$\exists m\in\mathbb R\ \forall x\in\mathbb R(x>0\to m<x)$`, [
        st(r`"קיים מספר ממשי" הוא הכמת החיצוני: $\exists m\in\mathbb R$. הוא אחד, וצריך לעבוד מול כל החיוביים, ולכן ה־$\forall$ בא אחריו.`, ['L4.nesting']),
        st(r`"מכל הממשיים החיוביים": $\forall x\in\mathbb R$, והתנאי "חיובי" נכנס עם גרירה: $x>0\to m<x$.`, ['L4.long-short']),
      ], [r`$\exists m\in\mathbb R\ \forall x\in\mathbb R(x>0\to m<x)$`])),
      ex('E20406', '4', r`<p>(שאלה מבחינה) הצרינו: "לכל 2 מספרים ממשיים קיים מספר ראשוני הגדול משניהם".</p>`, sol('E20406', 'L4', r`$\forall x,y\in\mathbb R\ \exists p\in\mathbb N:\big(p\ge2\land\forall n\in\mathbb N(n\mid p\to n=1\lor n=p)\land p>x\land p>y\big)$`, [
        st(r`"לכל 2 ממשיים" ואחריו "קיים ראשוני": $\forall x,y\in\mathbb R\ \exists p\in\mathbb N$. ה־$p$ יכול להיות תלוי ב־$x,y$.`, ['L4.nesting']),
        st(r`"ראשוני" אינו סימון מקובל, ולכן מצרינים את ההגדרה: $p\ge2\land\forall n\in\mathbb N(n\mid p\to n=1\lor n=p)$.`, ['L4.long-short'], r`בשקף: "שימו לב כי ההגדרה של מספר ראשוני היא…". הטבעיים היחידים שמחלקים את $p$ הם 1 ו־$p$.`),
        st(r`ועם $\exists$ כל התנאים מחוברים ב"וגם", כולל "גדול משניהם": $p>x\land p>y$.`, ['L4.long-short']),
      ], [r`$\forall x,y\in\mathbb R\ \exists p\in\mathbb N:\big(p\ge2\land\forall n\in\mathbb N(n\mid p\to n=1\lor n=p)\land p>x\land p>y\big)$`])),
    ],
  },
  {
    id: 'G2041', lesson: 'L4', title: 'הרצאה 4: הצרנה אמריקאית', pdf: SLIDES, page: 24,
    ex: [
      ex('E20407', '5', r`${MC}<p>"קיים מספר טבעי $n$ המתחלק <b>בדיוק</b> ב־2 טבעיים $m,k$ השונים ממנו".</p><p>א. $\exists n\in\mathbb N(\exists k,m\in\mathbb N(k\ne m\land k\ne n\land n\ne m))$</p><p>ב. $\exists n\in\mathbb N(\exists k,m\in\mathbb N(k\ne m\land k\ne n\land n\ne m)\land k\mid n\land m\mid n)$</p><p>ג. $\exists n\in\mathbb N(\exists k,m\in\mathbb N(k\ne m\land k\ne n\land n\ne m)\land k\mid n\land m\mid n\land{}$<br>$\quad\forall s\in\mathbb N(s\mid n\to s=k\lor s=m))$</p><p>ד. $\exists n\in\mathbb N(\exists k,m\in\mathbb N(k\ne m\land k\ne n\land n\ne m)\land\forall s\in\mathbb N(s\mid n\to s=k\lor s=m))$</p>`, sol('E20407', 'L4', r`ג`, [
        st(r`עוברים על כל אפשרות ושואלים מה היא אומרת. א' אומרת רק שיש $k,m$ שונים זה מזה ומ־$n$: לא שהם מחלקים את $n$.`, ['L1.formalize']),
        st(r`ב' מוסיפה $k\mid n\land m\mid n$: עכשיו "מתחלק ב־2 לפחות", אבל לא "בדיוק".`, ['L1.formalize']),
        st(r`ד' מוסיפה "כל מחלק הוא $k$ או $m$" (לכל היותר), אבל בלי $k\mid n\land m\mid n$: לא אומרת ששניהם מחלקים.`, ['L4.long-short']),
        st(r`ג' אומרת את שניהם: $k$ ו־$m$ מחלקים, וכל מחלק $s$ הוא אחד מהם. זה ה"בדיוק".`, ['L4.long-short'], r`הערה שלנו: גם $s=n$ מחלק את $n$, ו־$n\ne k,m$, ולכן ג' כפי שנכתבה שקרית תמיד. בדיוק צריך $\forall s\in\mathbb N(s\mid n\land s\ne n\to s=k\lor s=m)$. ג' היא התשובה המכוונת.`),
      ], [r`א: אין $k\mid n\land m\mid n$`, r`ב: "לפחות 2"`, r`ד: "לכל היותר", בלי שהם מחלקים`, r`ג: "לפחות" וגם "לכל היותר" $\Rightarrow$ "בדיוק"`])),
      ex('E20408', '6', r`${MC}<p>"בין כל 2 מספרים ממשיים שונים קיים מספר ממשי".</p><p>א. $\exists x,y\big((x\in\mathbb R\land y\in\mathbb R\land x\ne y)\to\exists z(z\in\mathbb R\land((x<z<y)\lor(y<z<x)))\big)$</p><p>ב. $\forall x,y\big((x\in\mathbb R\land y\in\mathbb R\land x\ne y)\to\exists z(z\in\mathbb R\land((x<z<y)\lor(y<z<x)))\big)$</p><p>ג. $\forall x,y\big((x\in\mathbb R\land y\in\mathbb R\land x\ne y)\land\exists z(z\in\mathbb R\land((x<z<y)\lor(y<z<x)))\big)$</p><p>ד. $\exists x,y\big((x\in\mathbb R\land y\in\mathbb R\land x\ne y)\land\exists z(z\in\mathbb R\land((x<z<y)\lor(y<z<x)))\big)$</p>`, sol('E20408', 'L4', r`ב`, [
        st(r`"בין <b>כל</b> 2 ממשיים" הוא $\forall$: א' ו־ד' מתחילות ב־$\exists$ ונפסלות.`, ['L1.formalize']),
        st(r`בצורה הארוכה $\forall$ בא עם $\to$: ג' מחברת את התנאי ב־$\land$, כלומר טוענת שכל שני עצמים הם ממשיים שונים, וזה שקר. נשארת ב'.`, ['L4.long-short']),
        st(r`ובתוך ב', "קיים ממשי" הוא $\exists z$ עם $\land$, ו"בין" הוא $x<z<y$ או $y<z<x$, כי לא ידוע מי מהשניים גדול.`, ['L4.long-short']),
      ], [r`"כל" $\Rightarrow\forall$: נפסלות א, ד`, r`$\forall$ עם $\to$: נפסלת ג`, r`התשובה: ב`])),
    ],
  },
  {
    id: 'G2042', lesson: 'L4', title: 'הרצאה 4: שלילה 1–2', pdf: SLIDES, page: 27,
    ex: [
      ex('E20409', '1', r`${NEG}$$\neg\Big(\forall x\in\mathbb R\ \exists q_1\in\mathbb Q\ \forall q_2\in\mathbb Q\Big(q_1<x<q_2\to\tfrac{q_2}{q_1}>1\lor\tfrac{q_2}{q_1}<-1\Big)\Big)$$`, sol('E20409', 'L4', r`$\exists x\in\mathbb R\ \forall q_1\in\mathbb Q\ \exists q_2\in\mathbb Q\Big((q_1<x<q_2)\land\Big[\tfrac{q_2}{q_1}\le1\land\tfrac{q_2}{q_1}\ge-1\Big]\Big)$`, [
        st(r`הכמתים: $\neg\forall\exists\forall\equiv\exists\forall\exists\neg$. תנאי התחום ($\in\mathbb R$, $\in\mathbb Q$) לא נשללים.`, ['L4.negate', 'H.qdm']),
        st(r`כותבים את הגרירה כ"או": $a\to b\equiv\neg a\lor b$, ואז שוללים: $\neg(\neg a\lor b)\equiv a\land\neg b$.`, ['H.impl', 'H.dm']),
        st(r`$\neg\big(\frac{q_2}{q_1}>1\lor\frac{q_2}{q_1}<-1\big)\equiv\frac{q_2}{q_1}\le1\land\frac{q_2}{q_1}\ge-1$ (דה־מורגן, ושלילת אי־שוויון).`, ['H.dm', 'L4.negate']),
      ], [r`$\equiv\exists x\in\mathbb R\ \forall q_1\in\mathbb Q\ \exists q_2\in\mathbb Q:\neg\Big(\neg(q_1<x<q_2)\lor\tfrac{q_2}{q_1}>1\lor\tfrac{q_2}{q_1}<-1\Big)$`, r`$\equiv\exists x\in\mathbb R\ \forall q_1\in\mathbb Q\ \exists q_2\in\mathbb Q:(q_1<x<q_2)\land\neg\Big[\tfrac{q_2}{q_1}>1\lor\tfrac{q_2}{q_1}<-1\Big]$`, r`$\equiv\exists x\in\mathbb R\ \forall q_1\in\mathbb Q\ \exists q_2\in\mathbb Q:(q_1<x<q_2)\land\Big[\tfrac{q_2}{q_1}\le1\land\tfrac{q_2}{q_1}\ge-1\Big]$`])),
      ex('E20410', '2', r`${NEG}$$\neg\forall x\exists y:F(x)\land P(x)\to\big(\exists z:M(x,y,z)\oplus N(x,y,z)\big)$$`, sol('E20410', 'L4', r`$\exists x\forall y:\big[(F(x)\land P(x))\land\big(\forall z:M(x,y,z)\leftrightarrow N(x,y,z)\big)\big]$`, [
        st(r`הכמתים: $\neg\forall x\exists y\equiv\exists x\forall y\neg$, והגרירה נכתבת כ"או": $\neg[\neg(F(x)\land P(x))\lor(\exists z:M\oplus N)]$.`, ['L4.negate', 'H.qdm', 'H.impl']),
        st(r`דה־מורגן: $(F(x)\land P(x))\land\neg(\exists z:M\oplus N)$.`, ['H.dm', 'H.double-neg']),
        st(r`$\neg\exists z\equiv\forall z\neg$, ו־$\neg(M\oplus N)\equiv M\leftrightarrow N$.`, ['H.qdm', 'L4.negate'], r`$\oplus$ אמת כשהערכים שונים, ולכן שלילתו אמת כשהם שווים: זה $\leftrightarrow$.`),
      ], [r`$\equiv\exists x\forall y:\neg[\neg(F(x)\land P(x))\lor(\exists z:M\oplus N)]$`, r`$\equiv\exists x\forall y:[(F(x)\land P(x))\land\neg(\exists z:M\oplus N)]$`, r`$\equiv\exists x\forall y:[(F(x)\land P(x))\land(\forall z:\neg(M\oplus N))]$`, r`$\equiv\exists x\forall y:[(F(x)\land P(x))\land(\forall z:M(x,y,z)\leftrightarrow N(x,y,z))]$`])),
    ],
  },
  {
    id: 'G2043', lesson: 'L4', title: 'הרצאה 4: שלילה אמריקאית', pdf: SLIDES, page: 29,
    ex: [
      ex('E20411', '1', r`<p>מהו הנוסח השקול לוגית לפסוק</p>$$\neg\Big(\forall x\forall y:\big(((x\le0\land y\ge0)\oplus(xy\ge0))\land(\exists z:x\le z<y)\big)\Big)$$<p>א. $\exists x\exists y:(((x\le0\land y\ge0)\lor(xy\ge0))\lor(\forall z:((x>z)\lor(z\ge y))))$</p><p>ב. $\exists x\exists y:(((x\le0\land y\ge0)\land(xy\ge0))\lor(\forall z:((x>z)\lor(z\ge y))))$</p><p>ג. $\exists x\exists y:(((x>0\land y<0)\leftrightarrow(xy<0))\lor(\forall z:((x>z)\lor(z\ge y))))$</p><p>ד. $\exists x\exists y:(((x\le0\land y\ge0)\leftrightarrow(xy\ge0))\lor(\forall z:((x>z)\lor(z\ge y))))$</p>`, sol('E20411', 'L4', r`ד`, [
        st(r`הכמתים: $\neg\forall x\forall y\equiv\exists x\exists y\neg$. השלילה של "וגם" היא "או" של השלילות.`, ['H.qdm', 'H.dm']),
        st(r`$\neg(a\oplus b)\equiv a\leftrightarrow b$: $(x\le0\land y\ge0)\leftrightarrow(xy\ge0)$.`, ['L4.negate']),
        st(r`$\neg\exists z:(x\le z<y)\equiv\forall z:\neg(x\le z\land z<y)\equiv\forall z:(x>z\lor z\ge y)$.`, ['H.qdm', 'H.dm', 'L4.negate']),
        st(r`זו ד'. א' ו־ב' שמו $\lor$ ו־$\land$ במקום $\leftrightarrow$. ג' נראית דומה, אבל $\neg(x\le0\land y\ge0)$ הוא $x>0\lor y<0$, לא $x>0\land y<0$.`, ['H.dm'], r`שקילות לוגית בודקים לפי הכללים, כשכל אטום ($x\le0$, $xy\ge0$, …) הוא תנאי כלשהו. הצבת מספרים לא מכריעה כאן: מעל $\mathbb R$ ב' במקרה מסכימה עם ד' לכל $x,y$, אבל רק בגלל חשבון של סימנים, לא לפי כללי השלילה.`),
      ], [r`$\equiv\exists x\exists y:\neg((x\le0\land y\ge0)\oplus(xy\ge0))\lor\neg(\exists z:x\le z<y)$`, r`$\equiv\exists x\exists y:((x\le0\land y\ge0)\leftrightarrow(xy\ge0))\lor(\forall z:(x>z)\lor(z\ge y))$`, r`התשובה: ד`])),
    ],
  },
];

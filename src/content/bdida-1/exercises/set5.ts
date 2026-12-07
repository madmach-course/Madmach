import type { ExerciseGroup } from '../../types';
import { CH1B, r, st, sol, ex } from './_shared';

/*
 * Booklet chapter 1b, "תחשיב הפרדיקטים - תרגיל בית מס' 5" (printed 61–62, PDF 25–26). Lesson 4 assigned the odd parts of 1, 2, 3
 * (א, ג, ה; א, ג, ה; א); lesson 5 the odd parts of 4, 6, 7 (א, ג; א; א) and all of 5, 8, 10. Questions 1–7 need lesson 4's
 * tools; 8 and 10 lesson 5's (disprove first, E.I/E.G, rule 6). Answers agree with "פתרון - גליון מס 5". Ids: E4000–E4999,
 * G400–G499.
 */

const Q1 = r`<p>הצרינו את הפסוק בלפחות אחת מצורות ההצרנה המקובלות:</p>`;
const Q2 = r`<p>תרגמו את הפסוק לשפה טבעית (עברית) וקבעו את ערך האמת שלו (כל אימת ואפשר):</p>`;
const Q4 = r`<p>הציגו נוסח שקול לפסוק <u>ללא שימוש מפורש</u> בקשר השלילה:</p>`;
const Q8 = r`<p>יהיו $P(x)$, $Q(x)$ פרדיקטים כלשהם מעל תחום $D_x\ne\varnothing$. הוכיחו או הפריכו:</p>`;
const Q10 = r`<p>הוכיחו את תקפות הטיעון:</p>`;
// The counterexample of lecture 5: every integer is in exactly one of P, Q.
const CEX = r`$D_x:=\mathbb Z$, $P(x):=x<0$, $Q(x):=x\ge0$`;

export const set5: ExerciseGroup[] = [
  {
    id: 'G400', lesson: 'L4', homework: 'L4', title: 'תרגיל בית 5, שאלה 1: הצרנה', pdf: CH1B, page: 25,
    ex: [
      ex('E4000', '1א', r`${Q1}<p>סכום מספר רציונלי ומספר אי־רציונלי הוא מספר אי־רציונלי.</p>`, sol('E4000', 'L4', r`ארוכה: $\forall x\forall y(x\in\mathbb Q\land y\notin\mathbb Q\to x+y\notin\mathbb Q)$; קצרה, עם $I$ קבוצת האי־רציונליים: $\forall x\in\mathbb Q\ \forall y\in I:x+y\in I$.`, [
        st(r`"מסרבלים": "לכל $x$ ולכל $y$, אם $x$ רציונלי ו־$y$ אי־רציונלי, אז $x+y$ אי־רציונלי". התחום $\mathbb R$.`, ['L4.long-short']),
        st(r`שני $\forall$ עם גרירה בצורה הארוכה; בקצרה התנאים עוברים לכמתים.`, ['L4.long-short']),
      ], [r`$\forall x\forall y(x\in\mathbb Q\land y\notin\mathbb Q\to x+y\notin\mathbb Q)$`, r`$\forall x\in\mathbb Q\ \forall y\in I:x+y\in I$`])),
      ex('E4001', '1ג', r`${Q1}<p>לכל פולינום ממעלה אי־זוגית קיים מאפס.</p>`, sol('E4001', 'L4', r`$\forall p\in P_{\mathbb R}:2\nmid\deg(p)\to\exists x\in\mathbb R:p(x)=0$, כש־$P_{\mathbb R}$ קבוצת הפולינומים מעל $\mathbb R$.`, [
        st(r`"לכל פולינום, אם מעלתו אי־זוגית, אז קיים $x$ ממשי שבו הוא מתאפס".`, ['L4.long-short']),
        st(r`$\forall$ על הפולינומים עם גרירה, ובתוכה $\exists$ על הממשיים: כמתים מקוננים.`, ['L4.nesting']),
      ], [r`$\forall p\in P_{\mathbb R}:\big(2\nmid\deg(p)\to\exists x\in\mathbb R:p(x)=0\big)$`])),
      ex('E4002', '1ה', r`${Q1}<p>קיימת מדפסת בחדר המחוברת בדיוק לשני מחשבים בחדר.</p>`, sol('E4002', 'L4', r`$\exists p\in P\ \exists c_1,c_2\in C:c_1\ne c_2\land\text{Con}(p,c_1)\land\text{Con}(p,c_2)\land\forall c\in C(\text{Con}(p,c)\to c=c_1\lor c=c_2)$`, [
        st(r`$C$ המחשבים בחדר, $P$ המדפסות בחדר, $\text{Con}(p,c)$: המדפסת $p$ מחוברת למחשב $c$.`, ['L1.formalize']),
        st(r`"לפחות שניים": שני מחשבים <b>שונים</b> שהיא מחוברת לשניהם.`, ['L4.long-short']),
        st(r`"לכל היותר שניים": כל מחשב שהיא מחוברת אליו הוא אחד מהשניים. יחד: בדיוק שניים.`, ['L4.nesting'], r`כמו ביחידות ($\exists!$) בחוברת: "וכל מי שמקיים גם הוא אחד מאלה".`),
      ], [r`$\exists p\in P\ \exists c_1,c_2\in C:c_1\ne c_2\land\text{Con}(p,c_1)\land\text{Con}(p,c_2)$`, r`$\quad\land\ \forall c\in C\big(\text{Con}(p,c)\to c=c_1\lor c=c_2\big)$`])),
    ],
  },
  {
    id: 'G401', lesson: 'L4', homework: 'L4', title: 'תרגיל בית 5, שאלה 2: תרגום וערך אמת', pdf: CH1B, page: 25,
    ex: [
      ex('E4003', '2א', r`${Q2}<p>$(D_x=D_y=\mathbb Q)\quad\exists x\left(x\ne0\land\forall y\left(y\ne0\to y=\frac1x\right)\right)$</p>`, sol('E4003', 'L4', r`"קיים מספר רציונלי שונה מאפס שהוא ההופכי של כל רציונלי שונה מאפס". שקר.`, [
        st(r`קוראים משמאל לימין: "קיים $x\ne0$ כך שכל $y\ne0$ שווה ל־$\frac1x$".`, ['L4.translate']),
        st(r`לכל $x$: $y=1$ ו־$y=2$ שניהם שונים מ־0 ולא שניהם שווים ל־$\frac1x$, ולכן אף $x$ אינו מתאים.`, ['L4.nesting', 'L4.counterexample'], r`$\exists x\forall y$: אותו $x$ צריך לעבוד עם כל ה־$y$.`),
      ], [r`לכל $x\ne0$: $y=1,\ y=2$ לא שניהם $=\frac1x$`, r`$F$`])),
      ex('E4004', '2ג', r`${Q2}<p>$\neg\forall x(x\in\mathbb N\to\exists y(y\in\mathbb N\land y<x))$</p>`, sol('E4004', 'L4', r`"קיים מספר טבעי קטן ביותר". אמת ($x=1$).`, [
        st(r`מכניסים את השלילה: $\exists x(x\in\mathbb N\land\forall y(y\notin\mathbb N\lor y\ge x))$, כלומר $\exists x\in\mathbb N\ \forall y\in\mathbb N:y\ge x$.`, ['L4.negate', 'H.qdm']),
        st(r`"קיים טבעי שכל טבעי גדול ממנו או שווה לו": $x=1$.`, ['L4.translate', 'L4.counterexample']),
      ], [r`$\equiv\exists x\in\mathbb N\ \forall y\in\mathbb N:y\ge x$`, r`$x=1$: $T$`])),
      ex('E4005', '2ה', r`${Q2}<p>$\forall w\neg\forall a\exists f(P(w,f)\land Q(f,a))$, כאשר $D_w$ קבוצת הנשים בתבל, $D_a$ קבוצת חברות התעופה, $D_f$ קבוצת הטיסות, $P(w,f)$: $w$ עלתה על $f$, $Q(f,a)$: $f$ היא ב־$a$.</p>`, sol('E4005', 'L4', r`"לא קיימת אישה שעלתה על טיסה של כל חברות התעופה בעולם". ערך האמת אינו ניתן לקביעה מתמטית (הוא עובדה על העולם).`, [
        st(r`$\forall w\neg\Phi\equiv\neg\exists w\Phi$: $\neg\exists w\forall a\exists f(P(w,f)\land Q(f,a))$.`, ['L4.negate', 'H.qdm']),
        st(r`$\exists w\forall a\exists f$: "קיימת אישה שלכל חברת תעופה יש טיסה שלה שהאישה עלתה עליה"; והשלילה: אין אישה כזו.`, ['L4.translate', 'L4.nesting']),
      ], [r`$\equiv\neg\exists w\forall a\exists f:P(w,f)\land Q(f,a)$`, r`"אין אישה שטסה בכל חברות התעופה"`])),
    ],
  },
  {
    id: 'G402', lesson: 'L4', homework: 'L4', title: 'תרגיל בית 5, שאלה 3: כמתים בתחום סופי', pdf: CH1B, page: 25,
    ex: [
      ex('E4006', '3א', r`<p>יהי $P(x,y)$ פרדיקט (בינארי), כאשר $D_x:=\{1,2,3\}$, $D_y:=\{4,5,6,7\}$. הציגו באמצעות הקשרים $\land$, $\lor$ בלבד: $\exists x\exists y:P(x,y)$.</p>`, sol('E4006', 'L4', r`"או" של כל 12 הזוגות: $P(1,4)\lor P(1,5)\lor\dots\lor P(3,7)$`, [
        st(r`בתחום סופי $\exists$ הוא "או" על כל האיברים. קודם על $y$: $\exists y:P(x,y)\equiv P(x,4)\lor P(x,5)\lor P(x,6)\lor P(x,7)$.`, ['L4.truth-set', 'L4.nesting']),
        st(r`ואז על $x\in\{1,2,3\}$; "או" של "או" הוא "או" אחד גדול.`, ['L4.truth-set', 'H.assoc']),
      ], [r`$\exists x:(P(x,4)\lor P(x,5)\lor P(x,6)\lor P(x,7))$`, r`$\equiv P(1,4)\lor P(1,5)\lor P(1,6)\lor P(1,7)\lor P(2,4)\lor P(2,5)\lor P(2,6)\lor P(2,7)$`, r`$\quad\lor P(3,4)\lor P(3,5)\lor P(3,6)\lor P(3,7)$`])),
    ],
  },
  {
    id: 'G403', lesson: 'L4', homework: 'L5', title: 'תרגיל בית 5, שאלה 4: הכנסת שלילה', pdf: CH1B, page: 25,
    ex: [
      ex('E4007', '4א', r`${Q4}<p>$\neg\forall x\exists y\forall z(x+y=z\to x\le y<z)$</p>`, sol('E4007', 'L4', r`$\exists x\forall y\exists z(x+y=z\land(x>y\lor y\ge z))$`, [
        st(r`$\neg\forall\exists\forall\equiv\exists\forall\exists\neg$.`, ['L4.negate', 'H.qdm']),
        st(r`$\neg(a\to b)\equiv a\land\neg b$, ו־$\neg(x\le y\land y<z)\equiv x>y\lor y\ge z$ (דה־מורגן).`, ['L4.negate', 'H.impl', 'H.dm']),
      ], [r`$\equiv\exists x\forall y\exists z:\neg(x+y=z\to x\le y<z)$`, r`$\equiv\exists x\forall y\exists z:x+y=z\land\neg(x\le y\land y<z)$`, r`$\equiv\exists x\forall y\exists z:x+y=z\land(x>y\lor y\ge z)$`])),
      ex('E4008', '4ג', r`${Q4}<p>$\neg\exists x\in\mathbb Q\ \forall y\in\mathbb Q\Big(\big((y^2<2)\to(x>y)\big)\land\big(\forall\varepsilon>0\ \exists z\in\mathbb Q:(z^2<2)\land(z>x-\varepsilon)\big)\Big)$</p>`, sol('E4008', 'L4', r`$\forall x\in\mathbb Q\ \exists y\in\mathbb Q\Big(\big((y^2<2)\land(x\le y)\big)\lor\big(\exists\varepsilon>0\ \forall z\in\mathbb Q:(z^2\ge2)\lor(z\le x-\varepsilon)\big)\Big)$`, [
        st(r`כמתים: $\neg\exists x\forall y\equiv\forall x\exists y\neg$; תנאי התחום ($\in\mathbb Q$, $\varepsilon>0$) נשארים.`, ['L4.negate', 'H.qdm']),
        st(r`שלילת "וגם" היא "או" של השלילות. $\neg(a\to b)\equiv a\land\neg b$: $(y^2<2)\land(x\le y)$.`, ['H.dm', 'H.impl']),
        st(r`$\neg\forall\varepsilon>0\ \exists z\equiv\exists\varepsilon>0\ \forall z\neg$, ו־$\neg(z^2<2\land z>x-\varepsilon)\equiv z^2\ge2\lor z\le x-\varepsilon$.`, ['L4.negate', 'H.qdm', 'H.dm']),
      ], [r`$\equiv\forall x\in\mathbb Q\ \exists y\in\mathbb Q:\neg\big((y^2<2)\to(x>y)\big)\lor\neg\big(\forall\varepsilon>0\ \exists z\in\mathbb Q:\dots\big)$`, r`$\equiv\forall x\in\mathbb Q\ \exists y\in\mathbb Q:\big((y^2<2)\land(x\le y)\big)\lor\big(\exists\varepsilon>0\ \forall z\in\mathbb Q:\neg(z^2<2\land z>x-\varepsilon)\big)$`, r`$\equiv\forall x\in\mathbb Q\ \exists y\in\mathbb Q:\big((y^2<2)\land(x\le y)\big)\lor\big(\exists\varepsilon>0\ \forall z\in\mathbb Q:(z^2\ge2)\lor(z\le x-\varepsilon)\big)$`])),
    ],
  },
  {
    id: 'G404', lesson: 'L4', homework: 'L5', title: 'תרגיל בית 5, שאלה 5: לכל היותר שני מחלקים', pdf: CH1B, page: 25,
    ex: [
      ex('E4009', '5', r`<p>הצרינו את הפסוק: "קיים מספר טבעי, אשר יש לו לכל היותר שני מחלקים טבעיים". ניתן להשתמש <u>רק</u> בכמתים $\forall$, $\exists$, בפרדיקטים $\in$, $=$, $\ne$, $\mid$ (מחלק את), בקשרים לוגיים ובסימון הקבוצה $\mathbb N$.</p>`, sol('E4009', 'L4', r`$\exists x\in\mathbb N:\big(\exists y\in\mathbb N:y\mid x\land\forall z\in\mathbb N(z\mid x\to z=y)\big)\lor\big(\exists y,z\in\mathbb N:y\ne z\land y\mid x\land z\mid x\land\forall w\in\mathbb N(w\mid x\to w=y\lor w=z)\big)$`, [
        st(r`לכל טבעי יש לפחות מחלק אחד (1), ולכן "לכל היותר שניים" הוא "בדיוק אחד או בדיוק שניים".`, ['L4.long-short']),
        st(r`"בדיוק אחד": קיים $y$ שמחלק, וכל מחלק שווה לו.`, ['L4.nesting']),
        st(r`"בדיוק שניים": קיימים $y\ne z$ שמחלקים, וכל מחלק הוא אחד מהם. (הפסוק אמת, למשל $x=1$ או $x=2$.)`, ['L4.nesting']),
      ], [r`$\exists x\in\mathbb N:\big(\exists y\in\mathbb N:y\mid x\land\forall z\in\mathbb N(z\mid x\to z=y)\big)$`, r`$\quad\lor\big(\exists y,z\in\mathbb N:y\ne z\land y\mid x\land z\mid x\land\forall w\in\mathbb N(w\mid x\to w=y\lor w=z)\big)$`])),
    ],
  },
  {
    id: 'G405', lesson: 'L4', homework: 'L5', title: 'תרגיל בית 5, שאלה 6: פרדיקטים שעושים פסוק לשקר', pdf: CH1B, page: 26,
    ex: [
      ex('E4010', '6א', r`<p>מצאו פרדיקט $P$ ותחום $D_x=D_y$, עבורם הפסוק $\forall x\forall y(P(x,y)\to P(y,x))$ הוא פסוק שקר.</p>`, sol('E4010', 'L4', r`$P(x,y):=x<y$, $D_x=D_y=\mathbb N$: עבור $x=1,\ y=2$ מתקבל $T\to F$.`, [
        st(r`צריך זוג אחד שבו $P(x,y)$ אמת ו־$P(y,x)$ שקר: יחס לא סימטרי.`, ['L4.counterexample']),
        st(r`$x<y$: $1<2$ אמת, $2<1$ שקר.`, ['L1.connectives']),
      ], [r`$P(x,y):=x<y$, $D=\mathbb N$`, r`$x=1,y=2$: $1<2\to2<1\equiv T\to F\equiv F$`])),
    ],
  },
  {
    id: 'G406', lesson: 'L4', homework: 'L5', title: 'תרגיל בית 5, שאלה 7: קבוצת אמת של פרדיקט עם כמת', pdf: CH1B, page: 26,
    ex: [
      ex('E4011', '7א', r`<p>נתון הפרדיקט (הבינארי) $P(x,y):=3x+y\le15$, כאשר $D_x:=\{1,2,3,4\}$, $D_y:=\{5,6,7,8\}$. מהי קבוצת האמת $T_P$ של הפרדיקט (האונארי) $\forall x:P(x,y)$?</p>`, sol('E4011', 'L4', r`$T_P=\varnothing$`, [
        st(r`$\forall x$ מעל תחום סופי הוא "וגם": $P(1,y)\land P(2,y)\land P(3,y)\land P(4,y)$.`, ['L4.truth-set']),
        st(r`כלומר $y\le12\land y\le9\land y\le6\land y\le3$, כלומר $y\le3$.`),
        st(r`אף $y\in\{5,6,7,8\}$ אינו $\le3$, ולכן קבוצת האמת ריקה.`, ['L4.truth-set']),
      ], [r`$\forall x:P(x,y)\equiv(3+y\le15)\land(6+y\le15)\land(9+y\le15)\land(12+y\le15)\equiv y\le3$`, r`$D_y=\{5,6,7,8\}\Rightarrow T_P=\varnothing$`])),
    ],
  },
  {
    id: 'G407', lesson: 'L5', homework: 'L5', title: 'תרגיל בית 5, שאלה 8: הוכיחו או הפריכו', pdf: CH1B, page: 26,
    ex: [
      ex('E4012', '8א', r`${Q8}<p>$\forall x(P(x)\lor Q(x))\Rightarrow\forall x:P(x)\lor\forall x:Q(x)$</p>`, sol('E4012', 'L5', r`לא תקף. ${CEX}: ההנחה $T$ והמסקנה $F$.`, [
        st(r`ברירת המחדל: מנסים להפריך. ${CEX}.`, ['L5.disprove-first']),
        st(r`ההנחה $\forall x(x<0\lor x\ge0)$: $T$. המסקנה $\forall x:x<0\lor\forall x:x\ge0\equiv F\lor F\equiv F$.`, ['L4.counterexample']),
      ], [CEX, r`$\forall x(x<0\lor x\ge0)\equiv T$`, r`$\forall x:x<0\lor\forall x:x\ge0\equiv F\lor F\equiv F$`, r`$T\to F\Rightarrow$ אינו תקף`])),
      ex('E4013', '8ב', r`${Q8}<p>$\forall x:P(x)\lor\forall x:Q(x)\Rightarrow\forall x(P(x)\lor Q(x))$</p>`, sol('E4013', 'L5', r`תקף`, [
        st(r`ההפרכה לא מצליחה (זה הכיוון ההפוך של סעיף א'), ולכן מוכיחים. נניח שההנחה $T$, ונבחין בין שני מקרים.`, ['L5.disprove-first', 'L5.ei-eg']),
        st(r`אם $\forall x:P(x)$: יהי $x_1$ שרירותי; $P(x_1)$ (U.I), ולכן $P(x_1)\lor Q(x_1)$ (Addition), ומ־U.G $\forall x(P(x)\lor Q(x))$.`, ['H.ui', 'H.add', 'H.ug']),
        st(r`אחרת $\forall x:Q(x)$, ובאותו אופן $Q(x_1)\Rightarrow P(x_1)\lor Q(x_1)$ ומ־U.G המסקנה.`, ['H.ui', 'H.add', 'H.ug']),
      ], [r`מקרה 1: $\forall x:P(x)\overset{U.I}{\Rightarrow}P(x_1)\overset{Add.}{\Rightarrow}P(x_1)\lor Q(x_1)\overset{U.G}{\Rightarrow}\forall x(P(x)\lor Q(x))$`, r`מקרה 2: $\forall x:Q(x)\overset{U.I}{\Rightarrow}Q(x_1)\overset{Add.}{\Rightarrow}P(x_1)\lor Q(x_1)\overset{U.G}{\Rightarrow}\forall x(P(x)\lor Q(x))$`])),
      ex('E4014', '8ג', r`${Q8}<p>$\exists x(P(x)\land Q(x))\Rightarrow\exists x:P(x)\land\exists x:Q(x)$</p>`, sol('E4014', 'L5', r`תקף`, [
        st(r`כאן ניסיון ההפרכה לא מצליח, ולכן מוכיחים בכללי ההיסק (עמ' 50).`, ['L5.disprove-first']),
        st(r`E.I: יש $x_1$ מסוים עם $P(x_1)\land Q(x_1)$. מכל אחד מהם E.G: $\exists x:P(x)$ ו־$\exists x:Q(x)$.`, ['L5.ei-eg', 'H.ei', 'H.simp', 'H.eg']),
      ], [r`$\exists x(P(x)\land Q(x))\overset{E.I}{\Rightarrow}P(x_1)\land Q(x_1)\overset{E.G}{\Rightarrow}\exists x:P(x)\land\exists x:Q(x)$`])),
      ex('E4015', '8ד', r`${Q8}<p>$\exists x:P(x)\land\exists x:Q(x)\Rightarrow\exists x(P(x)\land Q(x))$</p>`, sol('E4015', 'L5', r`לא תקף. ${CEX}: ההנחה $T$ והמסקנה $F$.`, [
        st(r`מנסים להפריך באותה בנייה: ${CEX}.`, ['L5.disprove-first']),
        st(r`ההנחה: יש שלילי ($-1$) ויש אי־שלילי ($0$): $T$. המסקנה: מספר שגם שלילי וגם אי־שלילי: $F$.`, ['L4.counterexample']),
      ], [CEX, r`$\exists x:x<0\land\exists x:x\ge0\equiv T\land T\equiv T$`, r`$\exists x(x<0\land x\ge0)\equiv F$`, r`$T\to F\Rightarrow$ אינו תקף`])),
      ex('E4016', '8ה', r`${Q8}<p>$\forall x(P(x)\to Q(x))\equiv\forall x:P(x)\to\forall x:Q(x)$</p>`, sol('E4016', 'L5', r`לא נכון. ${CEX}: אגף שמאל $F$ ואגף ימין $T$.`, [
        st(r`מנסים להפריך: ${CEX}.`, ['L5.disprove-first']),
        st(r`אגף שמאל: $\forall x(\neg P(x)\lor Q(x))\equiv\forall x(x\ge0\lor x\ge0)\equiv\forall x:x\ge0$, שהוא $F$ ($x=-1$).`, ['H.impl', 'L4.counterexample']),
        st(r`אגף ימין: $\forall x:x<0\to\forall x:x\ge0\equiv F\to F\equiv T$. הערכים שונים, ולכן לא שקולים.`, ['L1.connectives']),
      ], [CEX, r`$\forall x(x<0\to x\ge0)\equiv\forall x:x\ge0\equiv F$`, r`$\forall x:x<0\to\forall x:x\ge0\equiv F\to F\equiv T$`, r`$F\ne T\Rightarrow$ אינם שקולים`])),
      ex('E4017', '8ו', r`${Q8}<p>$\forall x:P(x)\leftrightarrow\forall x:Q(x)\equiv(\exists x:\neg P(x)\lor\forall x:Q(x))\land(\forall x:P(x)\lor\exists x:\neg Q(x))$</p>`, sol('E4017', 'L5', r`נכון`, [
        st(r`נסמן $a:=\forall x:P(x)$, $b:=\forall x:Q(x)$. בדה־מורגן לכמתים $\neg a\equiv\exists x:\neg P(x)$ ו־$\neg b\equiv\exists x:\neg Q(x)$.`, ['L4.negate', 'H.qdm'], r`הסימון מחזיר את השאלה לתחשיב הפסוקים.`),
        st(r`$a\leftrightarrow b\equiv(a\to b)\land(b\to a)\equiv(\neg a\lor b)\land(a\lor\neg b)$, וזה בדיוק אגף ימין.`, ['H.biimpl', 'H.impl', 'H.commut']),
      ], [r`$a:=\forall x:P(x),\ b:=\forall x:Q(x)$`, r`$a\leftrightarrow b\equiv(\neg a\lor b)\land(\neg b\lor a)\equiv(\neg a\lor b)\land(a\lor\neg b)$`, r`$\equiv(\exists x:\neg P(x)\lor\forall x:Q(x))\land(\forall x:P(x)\lor\exists x:\neg Q(x))$`])),
    ],
  },
  {
    id: 'G408', lesson: 'L5', homework: 'L5', title: 'תרגיל בית 5, שאלה 10: תקפות בכללי ההיסק', pdf: CH1B, page: 26,
    ex: [
      ex('E4018', '10א', r`${Q10}<p>$\forall x(P(x)\to Q(x))\land\forall x(Q(x)\to R(x))\Rightarrow\forall x(P(x)\to R(x))$</p>`, sol('E4018', 'L5', r`תקף`, [
        st(r`U.I לאיבר שרירותי $x_1$: $(P(x_1)\to Q(x_1))\land(Q(x_1)\to R(x_1))$.`, ['L5.ei-eg', 'H.ui']),
        st(r`H.S: $P(x_1)\to R(x_1)$, ובגלל השרירותיות U.G: $\forall x(P(x)\to R(x))$.`, ['H.hs', 'H.ug']),
      ], [r`$\overset{U.I}{\Rightarrow}(P(x_1)\to Q(x_1))\land(Q(x_1)\to R(x_1))$`, r`$\overset{H.S}{\Rightarrow}P(x_1)\to R(x_1)\overset{U.G}{\Rightarrow}\forall x(P(x)\to R(x))$`])),
      ex('E4019', '10ב', r`${Q10}<p>$\forall x(P(x)\to S(x))\land\neg\exists x(Q(x)\land R(x))\land\forall x(\neg R(x)\to\neg S(x))\Rightarrow\forall x(P(x)\to\neg Q(x))$</p>`, sol('E4019', 'L5', r`תקף`, [
        st(r`דה־מורגן לכמתים ולפסוקים: $\neg\exists x(Q\land R)\equiv\forall x(\neg Q\lor\neg R)$; ובגרירה: $\forall x(\neg P\lor S)$, $\forall x(R\lor\neg S)$.`, ['L4.negate', 'H.qdm', 'H.dm', 'H.impl']),
        st(r`כלל 6: מאחדים ל־$\forall x:(\neg P\lor S)\land(\neg Q\lor\neg R)\land(R\lor\neg S)$.`, ['L5.under-forall', 'H.all-and']),
        st(r`רזולוציה על $S$: $(\neg P\lor R)\land(\neg Q\lor\neg R)$; ועל $R$: $\neg P\lor\neg Q\equiv P\to\neg Q$.`, ['L3.resolution', 'H.res', 'H.impl']),
      ], [r`$\equiv[\forall x:\neg P\lor S]\land[\forall x:\neg Q\lor\neg R]\land[\forall x:R\lor\neg S]$`, r`$\equiv\forall x:(\neg P\lor S)\land(\neg Q\lor\neg R)\land(R\lor\neg S)$`, r`$\Rightarrow\forall x:(\neg P\lor R)\land(\neg Q\lor\neg R)\Rightarrow\forall x:\neg P\lor\neg Q\equiv\forall x:P\to\neg Q$`])),
      ex('E4020', '10ג', r`${Q10}<p>$\forall x(P(x)\lor Q(x))\land\forall x(\neg P(x)\land Q(x)\to R(x))\Rightarrow\forall x(\neg R(x)\to P(x))$</p>`, sol('E4020', 'L5', r`תקף`, [
        st(r`כלל 6: $\forall x:(P\lor Q)\land(\neg P\land Q\to R)$.`, ['L5.under-forall', 'H.all-and']),
        st(r`גרירה ודה־מורגן: $\neg P\land Q\to R\equiv P\lor\neg Q\lor R$.`, ['H.impl', 'H.dm']),
        st(r`רזולוציה על $Q$: $(P\lor Q)\land(P\lor R\lor\neg Q)\Rightarrow P\lor P\lor R\equiv P\lor R\equiv\neg R\to P$.`, ['L3.resolution', 'H.res', 'H.idempotent', 'H.impl']),
      ], [r`$\equiv\forall x:(P\lor Q)\land(\neg P\land Q\to R)\equiv\forall x:(P\lor Q)\land(P\lor\neg Q\lor R)$`, r`$\Rightarrow\forall x:P\lor R\equiv\forall x:\neg R\to P$`])),
    ],
  },
];

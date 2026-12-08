import type { ExerciseGroup } from '../../types';
import { CH1B, r, st, sol, ex } from './_shared';

/*
 * Booklet chapter 1b, "תחשיב הפרדיקטים - תרגיל בית מס' 4" (printed 56, PDF 20), the parts lesson 4 assigned: 1, 2ב, 4 (ב, ד),
 * 5 (א, ב, ג). Answers agree with "פתרון - גליון מס 4". Ids: E3000–E3999, G300–G399.
 */

const Q1 = r`<p>נגדיר פרדיקט (אונארי) $P(x):=x^3<x$ מעל $\mathbb Q$. קבעו את ערך האמת של הפסוק:</p>`;
const Q4 = r`<p>הצרינו את הפסוק בשתי צורות ההצרנה המקובלות:</p>`;
const Q5 = r`<p>תרגמו את הפסוק לשפה טבעית (עברית) וקבעו את ערך האמת שלו:</p>`;

export const set4: ExerciseGroup[] = [
  {
    id: 'G300', lesson: 'L4', homework: 'L4', title: 'תרגיל בית 4, שאלה 1: ערכי אמת וקבוצת אמת', pdf: CH1B, page: 20,
    ex: [
      ex('E3000', '1א', r`<p>נגדיר פרדיקט (אונארי) $P(x):=x^3<x$ מעל $\mathbb Q$. רשמו את <b>קבוצת האמת של הפרדיקט</b> ($T_P$), וקבעו את ערך האמת של $P(0)$.</p>`, sol('E3000', 'L4', r`$T_P=\{x\in\mathbb Q:x<-1\lor0<x<1\}$; $P(0)$ הוא $F$.`, [
        st(r`$x^3<x\iff x^3-x<0\iff x(x-1)(x+1)<0$.`, ['L4.tp']),
        st(r`שלושת השורשים $-1,0,1$; המכפלה שלילית משמאל ל־$-1$ ובין $0$ ל־$1$ (הסימן מתחלף בכל שורש, וחיובי מימין ל־1).`, [], r`בודקים נקודה בכל קטע: $x=-2$: $(-2)(-3)(-1)<0$; $x=\frac12$: $\frac12\cdot(-\frac12)\cdot\frac32<0$; $x=-\frac12$ ו־$x=2$ נותנים חיובי.`),
        st(r`$0\notin T_P$ (כי $0<0$ שקרי), ולכן $P(0)\equiv F$.`, ['L4.predicate', 'L4.tp']),
      ], [r`$x^3<x\iff x(x-1)(x+1)<0\iff x<-1\lor0<x<1$`, r`$T_P=\{x\in\mathbb Q:x<-1\lor0<x<1\}$`, r`$0\notin T_P\Rightarrow\neg P(0)$`])),
      ex('E3001', '1ב', r`${Q1}<p>$P\left(\frac12\right)$</p>`, sol('E3001', 'L4', r`$T$`, [
        st(r`$\left(\frac12\right)^3=\frac18<\frac12$, כלומר $\frac12\in T_P$ (סעיף א').`, ['L4.predicate', 'L4.tp']),
      ], [r`$\frac18<\frac12\Rightarrow P(\frac12)\equiv T$`])),
      ex('E3002', '1ג', r`${Q1}<p>$P\left(-\frac32\right)$</p>`, sol('E3002', 'L4', r`$T$`, [
        st(r`$\left(-\frac32\right)^3=-\frac{27}8=-3.375<-1.5$, כלומר $-\frac32\in T_P$ (הוא קטן מ־$-1$; סעיף א').`, ['L4.predicate', 'L4.tp']),
      ], [r`$-\frac{27}8<-\frac32\Rightarrow P(-\frac32)\equiv T$`])),
      ex('E3003', '1ד', r`${Q1}<p>$\forall x:P(x)$</p>`, sol('E3003', 'L4', r`$F$`, [
        st(r`מספיקה דוגמה נגדית אחת בתחום: $x=0$, ו־$P(0)\equiv F$ (סעיף א'). כלומר $T_P\ne\mathbb Q$.`, ['L4.counterexample']),
      ], [r`$P(0)\equiv F\Rightarrow\forall x:P(x)\equiv F$`])),
      ex('E3004', '1ה', r`${Q1}<p>$\exists x:P(x)$</p>`, sol('E3004', 'L4', r`$T$`, [
        st(r`מספיקה דוגמה אחת: $x=\frac12$ (סעיף ב').`, ['L4.counterexample']),
      ], [r`$P(\frac12)\equiv T\Rightarrow\exists x:P(x)\equiv T$`])),
      ex('E3005', '1ו', r`${Q1}<p>$\forall x:\neg P(x)$</p>`, sol('E3005', 'L4', r`$F$`, [
        st(r`$\forall x:\neg P(x)$ אומר "לכל $x$, $P(x)$ שקרי". דוגמה נגדית אחת מפריכה: $x=\frac12$, ו־$P(\frac12)\equiv T$ (סעיף ב'), כלומר $\neg P(\frac12)\equiv F$.`, ['L4.counterexample'], r`בהמשך השיעור (שלילת כמתים, דה־מורגן) רואים את זה גם כך: $\forall x:\neg P(x)\equiv\neg\exists x:P(x)$, ולפי סעיף ה' זה $\neg T\equiv F$. כך פותר הפתרון הרשמי.`),
      ], [r`$x=\frac12$: $\neg P(\frac12)\equiv F\Rightarrow\forall x:\neg P(x)\equiv F$`])),
      ex('E3006', '1ז', r`${Q1}<p>$\exists x:\neg P(x)$</p>`, sol('E3006', 'L4', r`$T$`, [
        st(r`$\exists x:\neg P(x)$ אומר "יש $x$ שעבורו $P(x)$ שקרי". דוגמה אחת מספיקה: $x=0$, ו־$P(0)\equiv F$ (סעיף א'), כלומר $\neg P(0)\equiv T$.`, ['L4.counterexample'], r`בהמשך השיעור (שלילת כמתים, דה־מורגן) רואים את זה גם כך: $\exists x:\neg P(x)\equiv\neg\forall x:P(x)$, ולפי סעיף ד' זה $\neg F\equiv T$. כך פותר הפתרון הרשמי.`),
      ], [r`$x=0$: $\neg P(0)\equiv T\Rightarrow\exists x:\neg P(x)\equiv T$`])),
    ],
  },
  {
    id: 'G301', lesson: 'L4', homework: 'L4', title: 'תרגיל בית 4, שאלה 2: קבוצת אמת', pdf: CH1B, page: 20,
    ex: [
      ex('E3007', '2ב', r`<p>רשמו את <b>קבוצת האמת של הפרדיקט</b>: $Q(x):=\frac{x-5}{2}\in\mathbb N$, $D_x:=\mathbb N$.</p>`, sol('E3007', 'L4', r`$T_Q=\{x\in\mathbb N:x>5\land2\nmid x\}=\{7,9,11,\dots\}$`, [
        st(r`$\frac{x-5}2$ טבעי פירושו חיובי ושלם.`, ['L4.tp']),
        st(r`חיובי: $x>5$. (ב־$x=5$ מתקבל $0\notin\mathbb N$.)`, [], r`בקורס $\mathbb N=\{1,2,3,\dots\}$, בלי 0.`),
        st(r`שלם: $x-5$ זוגי, כלומר $x$ אי־זוגי.`),
      ], [r`$\frac{x-5}2\in\mathbb N\iff x-5>0\land2\mid x-5$`, r`$\iff x>5\land2\nmid x$`, r`$T_Q=\{7,9,11,\dots\}$`])),
    ],
  },
  {
    id: 'G302', lesson: 'L4', homework: 'L4', title: 'תרגיל בית 4, שאלה 4: הצרנה ארוכה וקצרה', pdf: CH1B, page: 20,
    ex: [
      ex('E3008', '4ב', r`${Q4}<p>קיים מספר ראשוני זוגי.</p>`, sol('E3008', 'L4', r`$P$ קבוצת הראשוניים, $D_x=\mathbb N$. ארוכה: $\exists x(x\in P\land2\mid x)$; קצרה: $\exists x\in P:2\mid x$.`, [
        st(r`"קיים … כך ש": $\exists$, ו"ראשוני" הוא תנאי התחום.`, ['L4.long-short']),
        st(r`עם $\exists$ התנאי נכנס ב"וגם": $\exists x(x\in P\land2\mid x)$, ובקצרה $\exists x\in P:2\mid x$. (הפסוק אמת: $x=2$.)`, ['L4.long-short']),
      ], [r`$P$: קבוצת הראשוניים, $D_x=\mathbb N$`, r`ארוכה: $\exists x(x\in P\land2\mid x)$`, r`קצרה: $\exists x\in P:2\mid x$`])),
      ex('E3009', '4ד', r`${Q4}<p>לא כל ריבוע של מספר ממשי הוא חיובי.</p>`, sol('E3009', 'L4', r`ארוכה: $\neg\forall x(x\in\mathbb R\to x^2>0)$; קצרה: $\neg\forall x\in\mathbb R:x^2>0$.`, [
        st(r`"לא כל" היא שלילה של $\forall$.`, ['L1.formalize', 'L4.long-short']),
        st(r`עם $\forall$ התנאי נכנס בגרירה: $\neg\forall x(x\in\mathbb R\to x^2>0)$; בקצרה $\neg\forall x\in\mathbb R:x^2>0$. (הפסוק אמת: $x=0$ הוא דוגמה נגדית ל־$\forall x\in\mathbb R:x^2>0$.)`, ['L4.long-short', 'L4.counterexample'], r`כשהתחום הוא $\mathbb R$ ממילא, אפשר להסתפק ב־$\neg\forall x:x^2>0$ (כך בפתרון הרשמי). בהמשך השיעור (הכנסת שלילה) זה נכתב גם $\exists x\in\mathbb R:x^2\le0$.`),
      ], [r`ארוכה: $\neg\forall x(x\in\mathbb R\to x^2>0)$`, r`קצרה: $\neg\forall x\in\mathbb R:x^2>0$`])),
    ],
  },
  {
    id: 'G303', lesson: 'L4', homework: 'L4', title: 'תרגיל בית 4, שאלה 5: תרגום וערך אמת', pdf: CH1B, page: 20,
    ex: [
      ex('E3010', '5א', r`${Q5}<p>$(D_x:=\mathbb R)\quad\forall x(|x|=0\leftrightarrow x=0)$</p>`, sol('E3010', 'L4', r`"ערכו המוחלט של מספר ממשי הוא 0 אם"ם הוא 0". פסוק אמת.`, [
        st(r`$\forall x$ עם התחום $\mathbb R$: "לכל מספר ממשי"; $\leftrightarrow$: "אם ורק אם".`, ['L4.translate']),
        st(r`אם $x=0$ אז $|x|=0$; ואם $x\ne0$ אז $|x|>0$. לכן לכל $x$ שני הצדדים שווים בערכם.`, ['L1.connectives']),
      ], [r`לכל $x\in\mathbb R$: $|x|=0\iff x=0$`, r`$T$`])),
      ex('E3011', '5ב', r`${Q5}<p>$(D_x:=\mathbb Q)\quad\forall x(x>\sqrt2\lor x<\sqrt2)$</p>`, sol('E3011', 'L4', r`"כל מספר רציונלי גדול מ־$\sqrt2$ או קטן מ־$\sqrt2$", כלומר שונה מ־$\sqrt2$. פסוק אמת.`, [
        st(r`"לכל מספר רציונלי, הוא גדול מ־$\sqrt2$ או קטן ממנו": כלומר אינו שווה ל־$\sqrt2$.`, ['L4.translate']),
        st(r`$\sqrt2$ אי־רציונלי, ולכן אף רציונלי אינו שווה לו: הפסוק אמת. ערך האמת תלוי בתחום (השוו לסעיף ג').`, ['L4.truth-set']),
      ], [r`$x\in\mathbb Q\Rightarrow x\ne\sqrt2$ (כי $\sqrt2\notin\mathbb Q$)`, r`$T$`])),
      ex('E3012', '5ג', r`${Q5}<p>$(D_x:=\mathbb R)\quad\forall x(x>\sqrt2\lor x<\sqrt2)$</p>`, sol('E3012', 'L4', r`"כל מספר ממשי שונה מ־$\sqrt2$". פסוק שקר.`, [
        st(r`אותו פסוק, אבל מעל $\mathbb R$: "כל מספר ממשי גדול או קטן מ־$\sqrt2$".`, ['L4.translate']),
        st(r`דוגמה נגדית: $x=\sqrt2\in\mathbb R$, שאינו גדול ואינו קטן מ־$\sqrt2$.`, ['L4.counterexample', 'L4.truth-set']),
      ], [r`$x=\sqrt2$: $\sqrt2>\sqrt2\lor\sqrt2<\sqrt2\equiv F\lor F\equiv F$`, r`$F$`])),
    ],
  },
];

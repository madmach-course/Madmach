import type { ExerciseGroup } from '../../types';
import { CH1A, r, st, sol, ex } from './_shared';

/*
 * Booklet chapter 1a, "תחשיב הפסוקים - תרגיל בית מס' 2" (printed = PDF 27–28). Lesson 2 assigned 1, 2, 3, 5; lesson 3 assigned
 * 9, 10, 11, 12. Questions 1–3 need only lesson 1's identities; 5 needs lesson 2's normal forms; 9–12 lesson 3's complete sets
 * (with lesson 2's nand/nor). Every answer was checked by truth table and agrees with "פתרונות נבחרים לתרגיל בית מספר 2".
 * Ids: E1000–E1999, G100–G199.
 */

const Q1 = r`<p>הוכיחו את הזהות הלוגית, <u>שלא באמצעות טבלת אמת</u>:</p>`;
const Q2 = r`<p>קבעו והוכיחו, <u>שלא באמצעות טבלת אמת</u>, אם הפסוק הוא <b>טאוטולוגיה</b>, <b>סתירה</b> או לא זה ולא זה:</p>`;
const Q3 = r`<p>הוכיחו או הפריכו, <u>שלא באמצעות טבלת אמת</u>:</p>`;
const T5 = r`$$\begin{array}{ccc|c}P_1&P_2&P_3&P\\\hline T&T&T&T\\T&T&F&T\\T&F&T&T\\T&F&F&F\\F&T&T&T\\F&T&F&F\\F&F&T&F\\F&F&F&F\end{array}$$`;
const Q5 = r`<p>נתונה טבלת האמת של פסוק $P$ המורכב מ־3 ליטרלים $P_1,P_2,P_3$:</p>${T5}`;
const Q12 = (c: string) => r`<p>בטאו את הקשר ${c} פעם אחת באמצעות הקשר $\uparrow$ (nand) <u>בלבד</u>, ופעם אחת באמצעות הקשר $\downarrow$ (nor) <u>בלבד</u>.</p>`;

export const set2: ExerciseGroup[] = [
  {
    id: 'G100', lesson: 'L1', homework: 'L2', title: 'תרגיל בית 2, שאלה 1: זהויות בלי טבלת אמת', pdf: CH1A, page: 27,
    ex: [
      ex('E1000', '1א', r`${Q1}<p>$p\land(\neg p\lor q)\equiv\neg(\neg p\lor\neg q)$</p>`, sol('E1000', 'L1', r`שני האגפים שקולים ל־$p\land q$.`, [
        st(r`אגף שמאל, בפילוג: $(p\land\neg p)\lor(p\land q)$, ו־$p\land\neg p\equiv F$ נבלע: $p\land q$.`, ['L1.identities', 'H.distrib', 'H.contra', 'H.identity']),
        st(r`אגף ימין, בדה־מורגן ושלילה כפולה: $\neg(\neg p\lor\neg q)\equiv p\land q$.`, ['H.dm', 'H.double-neg']),
      ], [r`$p\land(\neg p\lor q)\equiv(p\land\neg p)\lor(p\land q)\equiv F\lor(p\land q)\equiv p\land q$`, r`$\neg(\neg p\lor\neg q)\equiv\neg\neg p\land\neg\neg q\equiv p\land q$`])),
      ex('E1001', '1ב', r`${Q1}<p>$p\to(p\to q)\equiv p\to q$</p>`, sol('E1001', 'L1', r`שני האגפים שקולים ל־$\neg p\lor q$.`, [
        st(r`מבטלים את שתי הגרירות: $\neg p\lor(\neg p\lor q)$.`, ['L1.identities', 'H.impl']),
        st(r`קיבוץ וכפילות: $(\neg p\lor\neg p)\lor q\equiv\neg p\lor q\equiv p\to q$.`, ['H.assoc', 'H.idempotent', 'H.impl']),
      ], [r`$p\to(p\to q)\equiv\neg p\lor(\neg p\lor q)\equiv(\neg p\lor\neg p)\lor q\equiv\neg p\lor q\equiv p\to q$`])),
      ex('E1002', '1ג', r`${Q1}<p>$p\to(p\to((p\lor\neg q)\to(p\land q)))\equiv p\to q$</p>`, sol('E1002', 'L1', r`הביטוי הפנימי $(p\lor\neg q)\to(p\land q)$ שקול ל־$q$, ולכן כל אגף שמאל הוא $p\to(p\to q)\equiv p\to q$ (סעיף ב').`, [
        st(r`לפי סעיף ב' מספיק להראות ש־$(p\lor\neg q)\to(p\land q)\equiv q$: אז אגף שמאל הוא $p\to(p\to q)$.`, ['L1.identities'], r`מזהים בתוך הביטוי את המבנה של הסעיף הקודם, ומפשטים רק את החלק השונה.`),
        st(r`גרירה ודה־מורגן: $\neg(p\lor\neg q)\lor(p\land q)\equiv(\neg p\land q)\lor(p\land q)$.`, ['H.impl', 'H.dm', 'H.double-neg']),
        st(r`פילוג החוצה של $q$: $q\land(\neg p\lor p)\equiv q\land T\equiv q$.`, ['H.distrib', 'H.taut', 'H.identity']),
      ], [r`$(p\lor\neg q)\to(p\land q)\equiv\neg(p\lor\neg q)\lor(p\land q)\equiv(\neg p\land q)\lor(p\land q)$`, r`$\equiv q\land(\neg p\lor p)\equiv q\land T\equiv q$`, r`$p\to(p\to q)\equiv p\to q$ (סעיף ב')`])),
      ex('E1003', '1ד', r`${Q1}<p>$(p\leftrightarrow q)\land((p\oplus q)\lor r)\equiv(\neg p\lor q)\land(p\lor\neg q)\land r$</p>`, sol('E1003', 'L1', r`שני האגפים שקולים ל־$(p\leftrightarrow q)\land r$.`, [
        st(r`xor הוא שלילת הגרירה הדו־כיוונית: $p\oplus q\equiv\neg(p\leftrightarrow q)$. נסמן $A=p\leftrightarrow q$: אגף שמאל הוא $A\land(\neg A\lor r)$.`, ['L1.identities'], r`הסימון $A$ מראה שזה בדיוק המבנה של סעיף א'.`),
        st(r`כמו בסעיף א': $A\land(\neg A\lor r)\equiv(A\land\neg A)\lor(A\land r)\equiv A\land r$.`, ['H.distrib', 'H.contra', 'H.identity']),
        st(r`$A\equiv(p\to q)\land(q\to p)\equiv(\neg p\lor q)\land(\neg q\lor p)$, ומכאן אגף ימין.`, ['H.biimpl', 'H.impl', 'H.commut']),
      ], [r`$p\oplus q\equiv\neg(p\leftrightarrow q)$`, r`$(p\leftrightarrow q)\land(\neg(p\leftrightarrow q)\lor r)\equiv(p\leftrightarrow q)\land r$`, r`$\equiv(p\to q)\land(q\to p)\land r\equiv(\neg p\lor q)\land(p\lor\neg q)\land r$`])),
    ],
  },
  {
    id: 'G101', lesson: 'L1', homework: 'L2', title: 'תרגיל בית 2, שאלה 2: טאוטולוגיה, סתירה או לא זה ולא זה', pdf: CH1A, page: 27,
    ex: [
      ex('E1004', '2א', r`${Q2}<p>$p\to p$</p>`, sol('E1004', 'L1', r`טאוטולוגיה`, [
        st(r`$p\to p\equiv\neg p\lor p\equiv T$.`, ['L1.identities', 'H.impl', 'H.taut']),
      ], [r`$p\to p\equiv\neg p\lor p\equiv T$`])),
      ex('E1005', '2ב', r`${Q2}<p>$p\to(p\to q)\to q$</p>`, sol('E1005', 'L1', r`לא טאוטולוגיה ולא סתירה: הפסוק שקול ל־$p\lor q$.`, [
        st(r`גרירות מאותה דרגה נקראות משמאל לימין: $(p\to(p\to q))\to q$, ולפי שאלה 1ב $p\to(p\to q)\equiv p\to q$.`, ['L1.precedence']),
        st(r`$(p\to q)\to q\equiv\neg(\neg p\lor q)\lor q\equiv(p\land\neg q)\lor q$.`, ['H.impl', 'H.dm']),
        st(r`פילוג: $(p\lor q)\land(\neg q\lor q)\equiv(p\lor q)\land T\equiv p\lor q$, שהוא $T$ כש־$p=T$ ו־$F$ כש־$p=q=F$.`, ['H.distrib', 'H.taut']),
      ], [r`$(p\to(p\to q))\to q\equiv(p\to q)\to q$`, r`$\equiv\neg(\neg p\lor q)\lor q\equiv(p\land\neg q)\lor q\equiv(p\lor q)\land(\neg q\lor q)\equiv p\lor q$`, r`$p=q=F$: $F$; $p=T$: $T$`])),
      ex('E1006', '2ג', r`${Q2}<p>$p\to((p\to q)\to q)$</p>`, sol('E1006', 'L1', r`טאוטולוגיה`, [
        st(r`$(p\to q)\to q\equiv p\lor q$ (כמו בסעיף ב').`, ['L1.identities', 'H.impl', 'H.dm', 'H.distrib']),
        st(r`$p\to(p\lor q)\equiv\neg p\lor p\lor q\equiv T\lor q\equiv T$.`, ['H.impl', 'H.taut', 'H.domination']),
      ], [r`$(p\to q)\to q\equiv p\lor q$`, r`$p\to(p\lor q)\equiv\neg p\lor p\lor q\equiv T\lor q\equiv T$`])),
      ex('E1007', '2ד', r`${Q2}<p>$(p\to p)\to(q\land\neg q)$</p>`, sol('E1007', 'L1', r`סתירה`, [
        st(r`$p\to p\equiv T$ (סעיף א') ו־$q\land\neg q\equiv F$, ולכן $T\to F\equiv F$.`, ['L1.identities', 'H.contra', 'L1.connectives']),
      ], [r`$(p\to p)\to(q\land\neg q)\equiv T\to F\equiv F$`])),
      ex('E1008', '2ה', r`${Q2}<p>$\neg(p\land q)\leftrightarrow\neg p\lor\neg q$</p>`, sol('E1008', 'L1', r`טאוטולוגיה`, [
        st(r`לפי הקדימויות $\lor$ קודם: $\neg(p\land q)\leftrightarrow(\neg p\lor\neg q)$.`, ['L1.precedence']),
        st(r`$a\leftrightarrow b$ הוא טאוטולוגיה אם"ם $a\equiv b$, ו־$\neg(p\land q)\equiv\neg p\lor\neg q$ הוא כלל דה־מורגן.`, ['H.dm'], r`$\leftrightarrow$ אמת כשהערכים שווים; אם שני הצדדים שקולים, הערכים שווים בכל שורה.`),
      ], [r`$\neg(p\land q)\equiv\neg p\lor\neg q$ (D.M)`, r`$\Rightarrow\neg(p\land q)\leftrightarrow(\neg p\lor\neg q)\equiv T$`])),
      ex('E1009', '2ו', r`${Q2}<p>$p\to q\leftrightarrow\neg p\lor q$</p>`, sol('E1009', 'L1', r`טאוטולוגיה`, [
        st(r`לפי הקדימויות: $(p\to q)\leftrightarrow(\neg p\lor q)$.`, ['L1.precedence']),
        st(r`$p\to q\equiv\neg p\lor q$ (כלל הגרירה), ולכן ה־$\leftrightarrow$ ביניהם הוא $T$ בכל שורה.`, ['H.impl']),
      ], [r`$p\to q\equiv\neg p\lor q\Rightarrow(p\to q)\leftrightarrow(\neg p\lor q)\equiv T$`])),
      ex('E1010', '2ז', r`${Q2}<p>$(p\to q)\land(\neg q\to\neg p)$</p>`, sol('E1010', 'L1', r`לא טאוטולוגיה ולא סתירה: הפסוק שקול ל־$p\to q$.`, [
        st(r`$\neg q\to\neg p\equiv q\lor\neg p\equiv p\to q$ (הגרירה הנגדית).`, ['H.impl', 'H.double-neg', 'H.commut']),
        st(r`לכן הפסוק הוא $(p\to q)\land(p\to q)\equiv p\to q$: $F$ עבור $p=T,q=F$ ו־$T$ אחרת.`, ['H.idempotent']),
      ], [r`$\neg q\to\neg p\equiv\neg\neg q\lor\neg p\equiv\neg p\lor q\equiv p\to q$`, r`$(p\to q)\land(p\to q)\equiv p\to q$`, r`$p=T,q=F$: $F$; $p=F$: $T$`])),
      ex('E1011', '2ח', r`${Q2}<p>$(p\lor q)\land(\neg p\lor r)\to(q\lor r)$</p>`, sol('E1011', 'L1', r`טאוטולוגיה`, [
        st(r`מבטלים את הגרירה ומכניסים שלילה: $\neg(p\lor q)\lor\neg(\neg p\lor r)\lor q\lor r\equiv(\neg p\land\neg q)\lor(p\land\neg r)\lor q\lor r$.`, ['L1.identities', 'H.impl', 'H.dm']),
        st(r`מקבצים כל ליטרל ליד השלילה שלו: $[q\lor(\neg p\land\neg q)]\lor[r\lor(p\land\neg r)]$, ומפלגים: $(q\lor\neg p)\land T$ ו־$(r\lor p)\land T$.`, ['H.commut', 'H.assoc', 'H.distrib', 'H.taut'], r`זה הרעיון של הרצאה 1 (שקף 20): לפלג כך ש־$a\lor\neg a\equiv T$ ייעלם.`),
        st(r`נשאר $q\lor\neg p\lor r\lor p\equiv T$.`, ['H.taut', 'H.domination']),
      ], [r`$\equiv(\neg p\land\neg q)\lor(p\land\neg r)\lor q\lor r$`, r`$\equiv[(q\lor\neg p)\land(q\lor\neg q)]\lor[(r\lor p)\land(r\lor\neg r)]$`, r`$\equiv(q\lor\neg p)\lor(r\lor p)\equiv(\neg p\lor p)\lor q\lor r\equiv T$`])),
    ],
  },
  {
    id: 'G102', lesson: 'L1', homework: 'L2', title: 'תרגיל בית 2, שאלה 3: הוכיחו או הפריכו', pdf: CH1A, page: 27,
    ex: [
      ex('E1012', '3א', r`${Q3}<p>$p\to q\lor r\equiv(p\to q)\lor(p\to r)$</p>`, sol('E1012', 'L1', r`נכון`, [
        st(r`אגף ימין: $(\neg p\lor q)\lor(\neg p\lor r)\equiv(\neg p\lor\neg p)\lor(q\lor r)\equiv\neg p\lor(q\lor r)$.`, ['L1.identities', 'H.impl', 'H.assoc', 'H.idempotent']),
        st(r`וזה $p\to(q\lor r)$, שהוא אגף שמאל לפי הקדימויות.`, ['L1.precedence', 'H.impl']),
      ], [r`$(p\to q)\lor(p\to r)\equiv\neg p\lor q\lor\neg p\lor r\equiv\neg p\lor(q\lor r)\equiv p\to q\lor r$`])),
      ex('E1013', '3ב', r`${Q3}<p>$p\to q\land r\equiv(p\to q)\land(p\to r)$</p>`, sol('E1013', 'L1', r`נכון`, [
        st(r`אגף ימין: $(\neg p\lor q)\land(\neg p\lor r)\equiv\neg p\lor(q\land r)$ בפילוג.`, ['L1.identities', 'H.impl', 'H.distrib']),
        st(r`וזה $p\to(q\land r)$, אגף שמאל.`, ['L1.precedence', 'H.impl']),
      ], [r`$(p\to q)\land(p\to r)\equiv(\neg p\lor q)\land(\neg p\lor r)\equiv\neg p\lor(q\land r)\equiv p\to q\land r$`])),
      ex('E1014', '3ג', r`${Q3}<p>$p\oplus q\to r\equiv(p\oplus q)\to(p\oplus r)$</p>`, sol('E1014', 'L1', r`לא נכון: עבור $p=q=r=T$ אגף שמאל $F$ ואגף ימין $T$.`, [
        st(r`לפי הקדימויות $\to$ קודם ל־$\oplus$: אגף שמאל הוא $p\oplus(q\to r)$.`, ['L1.precedence'], r`זו המלכודת: הסוגריים באגף ימין שונים מאלה שהקדימויות נותנות לאגף שמאל.`),
        st(r`כדי להפריך שקילות מספיקה השמה אחת שבה הערכים שונים. $p=q=r=T$: $T\oplus(T\to T)\equiv T\oplus T\equiv F$, ואילו $(T\oplus T)\to(T\oplus T)\equiv F\to F\equiv T$.`, ['L1.connectives']),
      ], [r`$p\oplus q\to r\equiv p\oplus(q\to r)$`, r`$p=q=r=T$: $T\oplus T\equiv F$`, r`$(T\oplus T)\to(T\oplus T)\equiv F\to F\equiv T$`, r`$F\ne T\Rightarrow$ אינם שקולים`])),
    ],
  },
  {
    id: 'G103', lesson: 'L2', homework: 'L2', title: 'תרגיל בית 2, שאלה 5: מטבלה ל־DNF ו־CNF', pdf: CH1A, page: 27,
    ex: [
      ex('E1015', '5א', r`${Q5}<p>מצאו את צורת ה־DNF וה־CNF של $P$.</p>`, sol('E1015', 'L2', r`$\text{DNF: }(P_1\land P_2\land P_3)\lor(P_1\land P_2\land\neg P_3)\lor(P_1\land\neg P_2\land P_3)\lor(\neg P_1\land P_2\land P_3)$; $\text{CNF: }(\neg P_1\lor P_2\lor P_3)\land(P_1\lor\neg P_2\lor P_3)\land(P_1\lor P_2\lor\neg P_3)\land(P_1\lor P_2\lor P_3)$`, [
        st(r`DNF: שורות ה־$T$ הן 1, 2, 3, 5. לכל אחת פסוקית "וגם" שבה כל ליטרל $T$ בשורה ($F$ נכתב בשלילה).`, ['L2.dnf-cnf']),
        st(r`CNF: שורות ה־$F$ הן 4, 6, 7, 8. לכל אחת פסוקית "או" שבה כל ליטרל $F$ בשורה ($T$ נכתב בשלילה). למשל שורה 4, $TFF$: $\neg P_1\lor P_2\lor P_3$.`, ['L2.dnf-cnf']),
        st(r`בדיקה: 4 פסוקיות בכל צורה, $4+4=2^3$.`, ['L2.count-rows']),
      ], [r`$T$: שורות 1, 2, 3, 5; $F$: שורות 4, 6, 7, 8`, r`$\text{DNF}=(P_1\land P_2\land P_3)\lor(P_1\land P_2\land\neg P_3)\lor(P_1\land\neg P_2\land P_3)\lor(\neg P_1\land P_2\land P_3)$`, r`$\text{CNF}=(\neg P_1\lor P_2\lor P_3)\land(P_1\lor\neg P_2\lor P_3)\land(P_1\lor P_2\lor\neg P_3)\land(P_1\lor P_2\lor P_3)$`])),
      ex('E1016', '5ב', r`${Q5}<p>טבלת אמת זו מתארת, למעשה, <b>קשר טרנארי</b> (קשר הפועל על 3 פסוקים). תארו במילים את הגדרתו: מה הוא "מבצע"? מתי הוא מניב $T$ ומתי $F$?</p>`, sol('E1016', 'L2', r`זה קשר ה<b>רוב</b>: $T$ כשלפחות שניים משלושת הפסוקים $T$, ו־$F$ כשלפחות שניים $F$.`, [
        st(r`שורות ה־$T$ ($TTT$, $TTF$, $TFT$, $FTT$) הן בדיוק השורות עם שני $T$ או יותר; בשורות ה־$F$ יש לכל היותר $T$ אחד.`, ['L1.truth-table']),
        st(r`כלומר הקשר מחזיר את הערך שמופיע הכי הרבה פעמים בשורה.`),
      ], [r`$P=T\iff$ לפחות שניים מ־$P_1,P_2,P_3$ הם $T$`, r`$P\equiv(P_1\land P_2)\lor(P_1\land P_3)\lor(P_2\land P_3)$`])),
    ],
  },
  {
    id: 'G104', lesson: 'L3', homework: 'L3', title: 'תרגיל בית 2, שאלה 9: קבוצות שלמות', pdf: CH1A, page: 28,
    ex: [
      ex('E1017', '9א', r`<p>בהתבסס על המשפט שהוכח בהרצאה, ש־$\{\neg,\lor,\land\}$ היא <b>קבוצה שלמה של קשרים לוגיים</b>, הוכיחו כי $\{\neg,\land\}$ קבוצה שלמה.</p>`, sol('E1017', 'L3', r`$p\lor q\equiv\neg(\neg p\land\neg q)$, ולכן $\{\neg,\land\}$ שלמה.`, [
        st(r`$\{\neg,\lor,\land\}$ שלמה, ולכן מספיק לבטא את $\lor$ בעזרת $\neg$ ו־$\land$ בלבד.`, ['L3.complete-set']),
        st(r`שלילה כפולה ודה־מורגן: $p\lor q\equiv\neg\neg(p\lor q)\equiv\neg(\neg p\land\neg q)$.`, ['H.double-neg', 'H.dm']),
      ], [r`$p\lor q\equiv\neg(\neg(p\lor q))\equiv\neg(\neg p\land\neg q)$`, r`$\Rightarrow\{\neg,\land\}$ שלמה`])),
      ex('E1018', '9ב', r`<p>בהתבסס על המשפט ש־$\{\neg,\lor,\land\}$ היא קבוצה שלמה, הוכיחו כי $\{\neg,\to\}$ קבוצה שלמה.</p>`, sol('E1018', 'L3', r`$p\lor q\equiv\neg p\to q$, ו־$\{\neg,\lor\}$ שלמה, ולכן $\{\neg,\to\}$ שלמה.`, [
        st(r`$\{\neg,\lor\}$ שלמה (הוכח בהרצאה בדה־מורגן), ולכן מספיק לבטא את $\lor$ בעזרת $\neg$ ו־$\to$.`, ['L3.complete-set']),
        st(r`כלל הגרירה מימין לשמאל: $p\lor q\equiv\neg(\neg p)\lor q\equiv\neg p\to q$.`, ['H.double-neg', 'H.impl']),
      ], [r`$p\lor q\equiv\neg(\neg p)\lor q\equiv\neg p\to q$`, r`$\Rightarrow\{\neg,\to\}$ שלמה`])),
    ],
  },
  {
    id: 'G105', lesson: 'L3', homework: 'L3', title: 'תרגיל בית 2, שאלה 10: nor לבדו שלם', pdf: CH1A, page: 28,
    ex: [
      ex('E1019', '10', r`<p>הוכיחו כי הקבוצה $\{\downarrow\}$ היא <b>קבוצה שלמה של קשרים לוגיים</b>.</p>`, sol('E1019', 'L3', r`$\neg p\equiv p\downarrow p$ ו־$p\lor q\equiv(p\downarrow q)\downarrow(p\downarrow q)$, ולכן $\{\downarrow\}$ שלמה.`, [
        st(r`$\{\neg,\lor\}$ שלמה, ולכן מספיק לבטא את $\neg$ ואת $\lor$ בעזרת $\downarrow$ בלבד.`, ['L3.complete-set']),
        st(r`$p\downarrow p\equiv\neg(p\lor p)\equiv\neg p$.`, ['L2.sheffer', 'H.idempotent']),
        st(r`$p\lor q\equiv\neg\neg(p\lor q)\equiv\neg(p\downarrow q)\equiv(p\downarrow q)\downarrow(p\downarrow q)$, כשהשלילה האחרונה היא $a\downarrow a$ עם $a=p\downarrow q$.`, ['L2.sheffer', 'H.double-neg']),
      ], [r`$\neg p\equiv\neg(p\lor p)\equiv p\downarrow p$`, r`$p\lor q\equiv\neg(\neg(p\lor q))\equiv\neg(p\downarrow q)\equiv(p\downarrow q)\downarrow(p\downarrow q)$`, r`$\Rightarrow\{\downarrow\}$ שלמה`])),
    ],
  },
  {
    id: 'G106', lesson: 'L3', homework: 'L3', title: 'תרגיל בית 2, שאלה 11: ביטוי בקשרים נתונים', pdf: CH1A, page: 28,
    ex: [
      ex('E1020', '11א', r`<p>בטאו את הפסוק $p\land q\to q\land r$ באמצעות הקשרים $\neg$, $\lor$ <u>בלבד</u>.</p>`, sol('E1020', 'L3', r`$\neg p\lor\neg q\lor r$ (או, בלי פישוט, $\neg p\lor\neg q\lor\neg(\neg q\lor\neg r)$)`, [
        st(r`לפי הקדימויות: $(p\land q)\to(q\land r)\equiv\neg(p\land q)\lor(q\land r)$.`, ['L1.precedence', 'H.impl']),
        st(r`דה־מורגן על שני ה"וגם": $(\neg p\lor\neg q)\lor\neg(\neg q\lor\neg r)$, כבר רק ב־$\neg,\lor$.`, ['H.dm', 'H.double-neg'], r`$a\land b\equiv\neg(\neg a\lor\neg b)$ מחליף כל "וגם".`),
        st(r`ואפשר לפשט: $\neg q\lor(q\land r)\equiv(\neg q\lor q)\land(\neg q\lor r)\equiv\neg q\lor r$, ולכן $\neg p\lor\neg q\lor r$.`, ['H.distrib', 'H.taut']),
      ], [r`$(p\land q)\to(q\land r)\equiv\neg(p\land q)\lor(q\land r)$`, r`$\equiv\neg p\lor\neg q\lor\neg(\neg q\lor\neg r)$`, r`$\equiv\neg p\lor\neg q\lor r$`])),
      ex('E1021', '11ב', r`<p>בטאו את הפסוק $p\to\neg q\to r$ באמצעות הקשרים $\neg$, $\land$ <u>בלבד</u>.</p>`, sol('E1021', 'L3', r`$\neg(\neg(p\land q)\land\neg r)$`, [
        st(r`גרירות מאותה דרגה משמאל לימין: $(p\to\neg q)\to r$.`, ['L1.precedence']),
        st(r`$a\to b\equiv\neg(a\land\neg b)$: $p\to\neg q\equiv\neg(p\land q)$.`, ['H.impl', 'H.dm', 'H.double-neg'], r`$a\to b\equiv\neg a\lor b\equiv\neg(a\land\neg b)$ בדה־מורגן.`),
        st(r`ושוב: $\neg(p\land q)\to r\equiv\neg(\neg(p\land q)\land\neg r)$.`, ['H.impl', 'H.dm']),
      ], [r`$p\to\neg q\to r\equiv(p\to\neg q)\to r$`, r`$p\to\neg q\equiv\neg(p\land\neg\neg q)\equiv\neg(p\land q)$`, r`$\neg(p\land q)\to r\equiv\neg(\neg(p\land q)\land\neg r)$`])),
    ],
  },
  {
    id: 'G107', lesson: 'L3', homework: 'L3', title: 'תרגיל בית 2, שאלה 12: כל קשר ב־nand וב־nor', pdf: CH1A, page: 28,
    ex: [
      ex('E1022', '12א', Q12(r`$\land$`), sol('E1022', 'L3', r`$p\land q\equiv(p\uparrow q)\uparrow(p\uparrow q)\equiv(p\downarrow p)\downarrow(q\downarrow q)$`, [
        st(r`nand: $p\land q\equiv\neg(p\uparrow q)$, והשלילה היא $a\uparrow a$.`, ['L2.sheffer', 'H.double-neg']),
        st(r`nor: בדה־מורגן $p\land q\equiv\neg(\neg p\lor\neg q)\equiv(\neg p)\downarrow(\neg q)$, ו־$\neg p\equiv p\downarrow p$.`, ['L2.sheffer', 'H.dm']),
      ], [r`$p\land q\equiv\neg\neg(p\land q)\equiv\neg(p\uparrow q)\equiv(p\uparrow q)\uparrow(p\uparrow q)$`, r`$p\land q\equiv\neg(\neg p\lor\neg q)\equiv(\neg p)\downarrow(\neg q)\equiv(p\downarrow p)\downarrow(q\downarrow q)$`])),
      ex('E1023', '12ב', Q12(r`$\lor$`), sol('E1023', 'L3', r`$p\lor q\equiv(p\uparrow p)\uparrow(q\uparrow q)\equiv(p\downarrow q)\downarrow(p\downarrow q)$`, [
        st(r`nand: בדה־מורגן $p\lor q\equiv\neg(\neg p\land\neg q)\equiv(\neg p)\uparrow(\neg q)$, ו־$\neg p\equiv p\uparrow p$.`, ['L2.sheffer', 'H.dm']),
        st(r`nor: $p\lor q\equiv\neg(p\downarrow q)\equiv(p\downarrow q)\downarrow(p\downarrow q)$.`, ['L2.sheffer', 'H.double-neg']),
      ], [r`$p\lor q\equiv\neg(\neg p\land\neg q)\equiv(\neg p)\uparrow(\neg q)\equiv(p\uparrow p)\uparrow(q\uparrow q)$`, r`$p\lor q\equiv\neg(p\downarrow q)\equiv(p\downarrow q)\downarrow(p\downarrow q)$`])),
      ex('E1024', '12ג', Q12(r`$\to$`), sol('E1024', 'L3', r`$p\to q\equiv p\uparrow(q\uparrow q)\equiv((p\downarrow p)\downarrow q)\downarrow((p\downarrow p)\downarrow q)$`, [
        st(r`nand: $p\to q\equiv\neg(p\land\neg q)\equiv p\uparrow\neg q\equiv p\uparrow(q\uparrow q)$.`, ['L2.sheffer', 'H.impl', 'H.dm']),
        st(r`nor: $p\to q\equiv\neg p\lor q\equiv\neg((\neg p)\downarrow q)$, וכל שלילה היא $a\downarrow a$.`, ['L2.sheffer', 'H.impl', 'H.double-neg']),
      ], [r`$p\to q\equiv\neg(p\land\neg q)\equiv p\uparrow(\neg q)\equiv p\uparrow(q\uparrow q)$`, r`$p\to q\equiv\neg p\lor q\equiv\neg((\neg p)\downarrow q)\equiv((p\downarrow p)\downarrow q)\downarrow((p\downarrow p)\downarrow q)$`])),
      ex('E1025', '12ד', Q12(r`$\leftrightarrow$`), sol('E1025', 'L3', r`$p\leftrightarrow q\equiv(p\uparrow q)\uparrow((p\uparrow p)\uparrow(q\uparrow q))\equiv((p\downarrow p)\downarrow q)\downarrow(p\downarrow(q\downarrow q))$`, [
        st(r`nand: $p\leftrightarrow q\equiv(p\land q)\lor(\neg p\land\neg q)$ (ה־DNF), ו־$a\lor b\equiv\neg a\uparrow\neg b$. כאן $\neg(p\land q)\equiv p\uparrow q$ ו־$\neg(\neg p\land\neg q)\equiv p\lor q\equiv(p\uparrow p)\uparrow(q\uparrow q)$ (סעיף ב').`, ['L2.sheffer', 'H.dm', 'L2.dnf-cnf'], r`בוחרים את הצורה הנורמלית שמתאימה לקשר: DNF ("או" בחוץ) ל־nand, CNF ("וגם" בחוץ) ל־nor.`),
        st(r`nor: $p\leftrightarrow q\equiv(\neg p\lor q)\land(p\lor\neg q)$ (ה־CNF), ו־$a\land b\equiv\neg a\downarrow\neg b$. כאן $\neg(\neg p\lor q)\equiv(p\downarrow p)\downarrow q$ ו־$\neg(p\lor\neg q)\equiv p\downarrow(q\downarrow q)$.`, ['L2.sheffer', 'H.biimpl', 'H.impl']),
      ], [r`$p\leftrightarrow q\equiv(p\land q)\lor(\neg p\land\neg q)\equiv\neg(p\land q)\uparrow\neg(\neg p\land\neg q)$`, r`$\equiv(p\uparrow q)\uparrow((p\uparrow p)\uparrow(q\uparrow q))$`, r`$p\leftrightarrow q\equiv(\neg p\lor q)\land(p\lor\neg q)\equiv\neg(\neg p\lor q)\downarrow\neg(p\lor\neg q)$`, r`$\equiv((p\downarrow p)\downarrow q)\downarrow(p\downarrow(q\downarrow q))$`])),
    ],
  },
];


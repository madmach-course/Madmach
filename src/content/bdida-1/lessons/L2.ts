import type { Lesson } from '../../types';
import { book1a, truthTable, imp, iff, nand, nor } from '../exercises/_shared';

const r = String.raw;

/*
 * Gilad Kogan's slides "הרצאה מס 2" (25 slides). Slides 21–24 (complete sets of connectives, exercises 10 and 12 of page 28) are
 * taught again as slides 2–6 of lecture 3, and the student's lecture table puts that topic in lecture 3: they are in L3, not
 * here. Exercise 5 of page 27, worked on slides 5–6, is also set 2 question 5 of the homework.
 */
export const L2: Lesson = {
  id: 'L2',
  n: 2,
  date: '2026-11-13',
  title: r`צורות נורמליות CNF ו־DNF, הקשרים של שפר ושאלות מבחינות`,
  teacher: r`מר גלעד קוגן`,
  subtitle: r`הרצאה 2: אטום, נגטום וליטרל; צורה נורמלית שלמה; מעבר מטבלת אמת ל־DNF ול־CNF; nand ו־nor; שאלות אמריקאיות`,
  pdf: '/data/bdida-1/lessons/lesson 2/הרצאה מס 2.pdf',
  sections: [
    {
      id: 'L2.s1',
      page: 2,
      title: r`אטום, נגטום, ליטרל, DNF ו־CNF`,
      body: r`<p>יהיו $p,q,r$ פסוקים אטומיים.</p><ol><li><b>אטום</b>: פסוק אטומי ($p,q,r$).</li><li><b>נגטום</b>: שלילת פסוק אטומי ($\neg p,\neg q,\neg r$).</li><li><b>ליטרל</b>: אטום או נגטום.</li><li><b>DNF</b>: פסוקית "וגם" בודדת, או "או" של פסוקיות "וגם". <b>ה"או" בחוץ, ה"וגם" בפנים</b>: $(p\land q)\lor(\neg p\land\neg q)$.</li><li><b>CNF</b>: פסוקית "או" בודדת, או "וגם" של פסוקיות "או". <b>ה"וגם" בחוץ, ה"או" בפנים</b>: $(p\lor q)\land(\neg p\lor q)$.</li></ol><p>שתי הצורות הן שתי דרכים שונות לייצג את אותו פסוק (הן לא משלימות זו את זו).</p>`,
      book: book1a(19),
    },
    {
      id: 'L2.s2',
      page: 3,
      title: r`צורה נורמלית שלמה והמשפט`,
      body: r`<p><b>צורה נורמלית שלמה</b>: DNF או CNF שבה <b>כל פסוקית מכילה את כל הליטרלים</b> שבפסוק (כל אטום או השלילה שלו, לא שניהם).</p><ul><li>$(p\land q\land r)\lor(\neg p\land\neg q)$ אינה שלמה (חסר $r$ בפסוקית השנייה).</li><li>$(p\land q\land r)\lor(\neg p\land\neg q\land r)$ שלמה.</li></ul><p><b>משפט</b>: כל פסוק שאינו טאוטולוגיה ואינו סתירה ניתן לכתיבה בצורה נורמלית CNF ו־DNF. הרעיון: בונים טבלת אמת, ומהטבלה כותבים את הפסוק.</p>`,
      book: book1a(20),
    },
    {
      id: 'L2.s3',
      page: 4,
      title: r`מעבר מטבלת אמת לצורות הנורמליות השלמות`,
      body: r`<p><b>ל־DNF:</b></p><ol><li>לוקחים רק את שורות ה־$T$.</li><li>בונים פסוקית "וגם" לכל שורה כזו, כך שערך כל ליטרל בה הוא $T$ (אטום שהוא $T$ נכתב כמו שהוא, אטום שהוא $F$ נכתב בשלילה).</li><li>בין כל שתי פסוקיות שמים "או".</li></ol><p><b>ל־CNF:</b></p><ol><li>לוקחים רק את שורות ה־$F$.</li><li>בונים פסוקית "או" לכל שורה כזו, כך שערך כל ליטרל בה הוא $F$ (אטום שהוא $T$ נכתב בשלילה).</li><li>בין כל שתי פסוקיות שמים "וגם".</li></ol><p>מכאן: מספר פסוקיות ה־DNF הוא מספר שורות ה־$T$, ומספר פסוקיות ה־CNF הוא מספר שורות ה־$F$, ויחד הם $2^n$.</p>`,
      book: book1a(20),
    },
    {
      id: 'L2.s4',
      page: 5,
      title: r`דוגמה: תרגיל 5 עמ' 27`,
      body: r`<p>הטבלה הנתונה של $P$ על $p_1,p_2,p_3$: שורות 1–3 ו־5 הן $T$ (ה־DNF), ושורות 4, 6–8 הן $F$ (ה־CNF).</p>$$\begin{array}{ccc|c}p_1&p_2&p_3&P\\\hline T&T&T&T\\T&T&F&T\\T&F&T&T\\T&F&F&F\\F&T&T&T\\F&T&F&F\\F&F&T&F\\F&F&F&F\end{array}$$$$\text{CNF:}\ (\neg p_1\lor p_2\lor p_3)\land(p_1\lor\neg p_2\lor p_3)\land(p_1\lor p_2\lor\neg p_3)\land(p_1\lor p_2\lor p_3)$$$$\text{DNF:}\ (p_1\land p_2\land p_3)\lor(p_1\land p_2\land\neg p_3)\lor(p_1\land\neg p_2\land p_3)\lor(\neg p_1\land p_2\land p_3)$$<p>זו שאלה 5 בתרגיל הבית מס' 2.</p>`,
      book: book1a(27),
    },
    {
      id: 'L2.s5',
      page: 7,
      title: r`תרגיל 6 עמ' 28: השלמה לצורה שלמה`,
      body: r`<p>$P\equiv a\land b$, כש־$P$ מורכב מ־$a,b,c$. משלימים את $c$ בעזרת $T\equiv c\lor\neg c$:</p>$$P=a\land b=a\land b\land T=a\land b\land(c\lor\neg c)=(a\land b\land c)\lor(a\land b\land\neg c)$$<p>זה ה־DNF של $P$: שתי שורות $T$ מתוך 8, ולכן ל־CNF יהיו 6 פסוקיות. בטבלה $P=T$ רק ב־$TTT$ ו־$TTF$, ומשש שורות ה־$F$:</p>$$P=(\neg a\lor b\lor\neg c)\land(\neg a\lor b\lor c)\land(a\lor\neg b\lor\neg c)\land(a\lor\neg b\lor c)\land(a\lor b\lor\neg c)\land(a\lor b\lor c)$$`,
      book: book1a(28),
    },
    {
      id: 'L2.s6',
      page: 9,
      title: r`תרגיל 7 עמ' 28: $p\leftrightarrow q$`,
      body: r`<p>בזהויות מקבלים ישר את ה־CNF:</p>$$A\equiv p\leftrightarrow q\equiv(p\to q)\land(q\to p)\equiv(\neg p\lor q)\land(\neg q\lor p)$$<p>ואת ה־DNF קוראים מהטבלה (שורות $TT$ ו־$FF$):</p>${truthTable(['p', 'q'], [['A', e => iff(e.p, e.q)]])}$$A\equiv(p\land q)\lor(\neg p\land\neg q)$$`,
      book: book1a(21),
    },
    {
      id: 'L2.s7',
      page: 10,
      title: r`הקשרים של שפר: nand $\uparrow$ ו־nor $\downarrow$`,
      body: r`$$p\uparrow q\equiv\neg(p\land q)\ \ (\text{not and}),\qquad p\downarrow q\equiv\neg(p\lor q)\ \ (\text{not or})$$${truthTable(['p', 'q'], [[r`p\uparrow q`, e => nand(e.p, e.q)], [r`p\downarrow q`, e => nor(e.p, e.q)]])}<p>$\uparrow$ שקרי רק כששניהם $T$; $\downarrow$ אמיתי רק כששניהם $F$.</p>`,
      book: book1a(22),
    },
    {
      id: 'L2.s8',
      page: 11,
      title: r`שאלה מבחינות 1`,
      body: r`<p>$A=(p\downarrow r)\to(q\downarrow r)$, $B=p\land\neg q\land r$. איזו טענה בהכרח נכונה? א. ה־CNF של $A$ הוא $(p\lor\neg q\lor r)$; ב. ה־CNF של $A$ הוא $(p\lor\neg q\lor r)\land(\neg p\lor q\lor r)$; ג. $A\lor B$ טאוטולוגיה; ד. $A\land B$ סתירה.</p>${truthTable(['p', 'q', 'r'], [[r`p\downarrow r`, e => nor(e.p, e.r)], [r`q\downarrow r`, e => nor(e.q, e.r)], ['A', e => imp(nor(e.p, e.r), nor(e.q, e.r))]])}<p>$A$ שקרי רק בשורה $p=F,q=T,r=F$, ולכן ה־CNF הוא פסוקית אחת: $(p\lor\neg q\lor r)$. סעיף <b>א</b> נכון, וב' לא (רק שורה אחת מייצגת את ה־CNF).</p><p>ג': עבור $p=r=F,\ q=T$ גם $A$ וגם $B$ שקריים, ולכן $A\lor B$ אינו טאוטולוגיה. ד': עבור $p=r=T,\ q=F$ שניהם אמיתיים, ולכן $A\land B$ אינו סתירה.</p>`,
    },
    {
      id: 'L2.s9',
      page: 14,
      title: r`שאלה מבחינות 2: לפתוח את הביטוי ולפסול`,
      body: r`<p>$A=(q\to(p\lor r))\to((p\to\neg q)\to(\neg(p\to q)\land r))$. א. $A$ סתירה; ב. ה־DNF של $A$ הוא $(p\land\neg q\land r)\lor(p\land q\land\neg r)\lor(p\land q\land r)$; ג. ל־CNF יש שלוש פסוקיות; ד. $p\land q\to A$ טאוטולוגיה.</p><p>פותחים תוך ביטול גרירות והפעלת דה־מורגן:</p>$$\begin{aligned}A&\equiv(\neg q\lor p\lor r)\to\big((\neg p\lor\neg q)\to(\neg(\neg p\lor q)\land r)\big)\\&\equiv(\neg q\lor p\lor r)\to\big(\neg(\neg p\lor\neg q)\lor(p\land\neg q\land r)\big)\\&\equiv(\neg q\lor p\lor r)\to\big((p\land q)\lor(p\land\neg q\land r)\big)\\&\equiv\neg(\neg q\lor p\lor r)\lor(p\land q)\lor(p\land\neg q\land r)\\&\equiv(\neg p\land q\land\neg r)\lor(p\land q)\lor(p\land\neg q\land r)\\&\equiv(\neg p\land q\land\neg r)\lor(p\land q\land r)\lor(p\land q\land\neg r)\lor(p\land\neg q\land r)\end{aligned}$$<p>יש 4 פסוקיות DNF, ולכן $A$ אינה סתירה, ב' לא נכון, ול־CNF יש $8-4=4$ פסוקיות (ג' לא נכון). ד': $p\land q$ אמיתי רק בשורות $TTT,TTF$, ובשתיהן $A=T$, ולכן $p\land q\to A$ טאוטולוגיה. התשובה: <b>ד</b>.</p>`,
    },
    {
      id: 'L2.s10',
      page: 18,
      title: r`שאלה מבחינות 3: באלימינציה`,
      body: r`<p>$A=(p\downarrow r)\uparrow(q\downarrow r)$. א. ה־CNF של $A$ הוא $(p\lor q\lor r)\land(p\lor q\lor\neg r)$; ב. ל־DNF של $A$ יש 6 פסוקיות; ג. $((p\land\neg q)\lor r)\to A$ טאוטולוגיה; ד. $A\to((p\land\neg q)\lor r)$ טאוטולוגיה.</p>${truthTable(['p', 'q', 'r'], [[r`B=p\downarrow r`, e => nor(e.p, e.r)], [r`C=q\downarrow r`, e => nor(e.q, e.r)], [r`B\uparrow C`, e => nand(nor(e.p, e.r), nor(e.q, e.r))]])}<p>$A$ שקרי רק בשורה האחרונה, ולכן $A\equiv p\lor q\lor r$. א' לא נכון (יש רק שורת $F$ אחת), ב' לא נכון (יש 7 שורות DNF). ג' נכון:</p>$$\begin{aligned}((p\land\neg q)\lor r)\to p\lor q\lor r&\equiv\neg((p\land\neg q)\lor r)\lor p\lor q\lor r\equiv(\neg(p\land\neg q)\land\neg r)\lor(p\lor q\lor r)\\&\equiv((\neg p\lor q)\land\neg r)\lor(p\lor q\lor r)\equiv[(\neg p\lor q)\lor(p\lor q\lor r)]\land[\neg r\lor(p\lor q\lor r)]\equiv T\end{aligned}$$<p>ד' אינו טאוטולוגיה: עבור $q=T,\ p=r=F$ מקבלים $T\to F$. התשובה: <b>ג</b>.</p>`,
    },
  ],
  techniques: [
    { id: 'L2.dnf-cnf', section: 'L2.s3', title: r`מטבלת אמת ל־DNF/CNF`, rule: r`DNF: פסוקית "וגם" לכל שורת $T$ (ליטרל שערכו $T$ בשורה), מחוברות ב"או". CNF: פסוקית "או" לכל שורת $F$ (ליטרל שערכו $F$ בשורה), מחוברות ב"וגם".` },
    { id: 'L2.count-rows', section: 'L2.s3', title: r`ספירת פסוקיות`, rule: r`פסוקיות DNF = שורות $T$, פסוקיות CNF = שורות $F$, ויחד $2^n$. בצורה שלמה כל פסוקית מכילה את כל האטומים.` },
    { id: 'L2.complete-form', section: 'L2.s5', title: r`השלמת אטום חסר`, rule: r`לפסוקית "וגם" שחסר בה $c$: $a\land b\equiv a\land b\land(c\lor\neg c)\equiv(a\land b\land c)\lor(a\land b\land\neg c)$. לפסוקית "או": $a\lor b\equiv(a\lor b\lor c)\land(a\lor b\lor\neg c)$.` },
    { id: 'L2.sheffer', section: 'L2.s7', title: r`nand ו־nor`, rule: r`$p\uparrow q\equiv\neg(p\land q)$, $p\downarrow q\equiv\neg(p\lor q)$; בפרט $p\uparrow p\equiv\neg p\equiv p\downarrow p$.` },
    { id: 'L2.counter-row', section: 'L2.s8', title: r`הצבה אחת מפריכה`, rule: r`כדי להראות שפסוק אינו טאוטולוגיה מספיקה השמה אחת שנותנת $F$ (ואינו סתירה: השמה שנותנת $T$). בשאלה אמריקאית פוסלים כך תשובות.` },
  ],
};

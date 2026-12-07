import type { Lesson } from '../../types';
import { book1a, truthTable, imp, iff, xor } from '../exercises/_shared';

const r = String.raw;

/*
 * Gilad Kogan's slides "הרצאה מס 1" (21 slides; the last is a PowerPoint template). The slides are the authority on what was
 * taught; each section links the booklet page (chapter 1a) that teaches the same thing. The truth tables are computed.
 */
export const L1: Lesson = {
  id: 'L1',
  n: 1,
  date: '2026-11-06',
  title: r`מבוא ללוגיקה: פסוקים, קשרים לוגיים, טבלאות אמת וזהויות`,
  teacher: r`מר גלעד קוגן`,
  subtitle: r`הרצאה 1: מושגי יסוד, ששת הקשרים, שקילות, טאוטולוגיה וסתירה, הזהויות היסודיות וסדר הקדימויות`,
  pdf: '/data/bdida-1/lessons/lesson 1/הרצאה מס 1.pdf',
  sections: [
    {
      id: 'L1.s1',
      page: 2,
      title: r`פסוק, קשר לוגי, פסוק אטומי ומורכב`,
      body: r`<p><b>פסוק</b> הוא משפט חיווי שהוא אמיתי או שקרי (נכון או לא נכון, לא שניהם).</p><ul><li>"אני אוהב פיצה": פסוק.</li><li>"מה שלומך?": לא פסוק (שאלה). "לך לישון!": לא פסוק (ציווי).</li><li>"אם תכין שיעורים תצליח בבחינה": פסוק.</li></ul><p><b>קשר לוגי</b>: מילת חיבור או קישור בעלת משמעות לוגית: וגם, או, לא, אם…אז, אם ורק אם.</p><p><b>פסוק אטומי</b> הוא פסוק בלי קשרים לוגיים ("אני אוהב פיצה"). <b>פסוק מורכב</b> מכיל קשר לוגי אחד או יותר: "אני אוהב פיצה וסושי" (וגם), "אם תכין שיעורים תצליח בבחינה" (גרירה), "היום יום שני או יום שלישי" (או).</p>`,
      book: book1a(1),
    },
    {
      id: 'L1.s2',
      page: 4,
      title: r`קבוע לוגי, משתנה לוגי, השמה וערך אמת`,
      body: r`<ul><li><b>קבוע לוגי</b>: אחד מהערכים אמת ($T$) או שקר ($F$).</li><li><b>משתנה לוגי</b>: משתנה שמייצג פסוק, בדרך כלל $p,q,r,s,t$.</li><li><b>השמה</b>: הצבה שקובעת לכל פסוק קבוע לוגי, למשל $p=T,\ q=F$.</li><li><b>ערך האמת</b> של פסוק בהשמה הוא הקבוע שמתקבל. למשל ערך האמת של "$q$ או $p$" כש־$p=T,\ q=F$ הוא $T$.</li></ul>`,
      book: book1a(2),
    },
    {
      id: 'L1.s3',
      page: 5,
      title: r`טבלת אמת וקשר השלילה $\neg$`,
      body: r`<p><b>טבלת אמת</b> מתארת את ערך האמת של פסוק בכל ההשמות האפשריות.</p><p><b>שלילה</b> ("לא", למשל "אני לא ישן בצהרי יום שני") היא קשר <b>אונארי</b>: פועל על פסוק אחד.</p>${truthTable(['p'], [[r`\neg p`, e => !e.p]])}`,
      book: book1a(3),
    },
    {
      id: 'L1.s4',
      page: 6,
      title: r`"וגם" $\land$ ו"או" $\lor$`,
      body: r`<p>שניהם קשרים <b>בינאריים</b> (בין שני פסוקים). "מחר אכין תרגיל וגם הרצאה" נכון רק כששניהם נכונים; "אני אוהב סושי או פיצה" שקרי רק כששניהם שקריים.</p>${truthTable(['p', 'q'], [[r`p\land q`, e => e.p && e.q], [r`p\lor q`, e => e.p || e.q]])}`,
      book: book1a(3),
    },
    {
      id: 'L1.s5',
      page: 8,
      title: r`xor $\oplus$`,
      body: r`<p>"אני אוהב סושי או פיצה <b>אבל לא את שניהם</b>". $p\oplus q$ אמת רק כששני הפסוקים מקבלים ערכים <b>שונים</b>. בטבלה רואים שהוא שקול ל־$(\neg p\land q)\lor(\neg q\land p)$:</p>${truthTable(['p', 'q'], [[r`p\oplus q`, e => xor(e.p, e.q)], [r`\neg p\land q`, e => !e.p && e.q], [r`\neg q\land p`, e => !e.q && e.p], [r`(\neg p\land q)\lor(\neg q\land p)`, e => (!e.p && e.q) || (!e.q && e.p)]])}`,
      book: book1a(4),
    },
    {
      id: 'L1.s6',
      page: 9,
      title: r`גרירה $\to$`,
      body: r`<p>"אם נפתור תרגילים, אז נצליח בבחינה". המקרה <b>היחיד</b> שבו $p\to q$ שקרי הוא כשהתנאי $T$ והתוצאה $F$. לכן $p\to q\equiv\neg p\lor q$:</p>${truthTable(['p', 'q'], [[r`p\to q`, e => imp(e.p, e.q)], [r`\neg p`, e => !e.p], [r`\neg p\lor q`, e => !e.p || e.q]])}`,
      book: book1a(4),
    },
    {
      id: 'L1.s7',
      page: 10,
      title: r`גרירה דו־כיוונית $\leftrightarrow$`,
      body: r`<p>"אם מספר חיובי אז הוא גדול מ־0, ואם הוא גדול מ־0 אז הוא חיובי". $p\leftrightarrow q$ אמת רק כששני הפסוקים מקבלים ערכים <b>זהים</b>, והוא שקול ל־$(p\to q)\land(q\to p)$. הגרירה הדו־כיוונית היא ה־not של ה־xor, ולהפך.</p>${truthTable(['p', 'q'], [[r`p\leftrightarrow q`, e => iff(e.p, e.q)], [r`p\to q`, e => imp(e.p, e.q)], [r`q\to p`, e => imp(e.q, e.p)], [r`(p\to q)\land(q\to p)`, e => imp(e.p, e.q) && imp(e.q, e.p)]])}`,
      book: book1a(4),
    },
    {
      id: 'L1.s8',
      page: 11,
      title: r`שקילות, טאוטולוגיה, סתירה וגודל הטבלה`,
      body: r`<ul><li>$p$ ו־$q$ <b>שקולים</b> (לוגית/טאוטולוגית), $p\equiv q$, אם"ם בכל השמה יש להם אותו ערך, כלומר אותה טבלת אמת.</li><li>$p$ <b>טאוטולוגיה</b> אם"ם בכל השמה ערכו $T$ ("היום יום שני או היום לא יום שני").</li><li>$p$ <b>סתירה</b> אם"ם בכל השמה ערכו $F$ ("היום יום שני וגם היום לא יום שני").</li><li>בטבלת אמת של $n$ פסוקים אטומיים יש $2^n$ שורות. מעל 3 פסוקים הטבלה כבר לא יעילה, ולכן כדאי להוכיח בעזרת זהויות.</li></ul>`,
      book: book1a(8),
    },
    {
      id: 'L1.s9',
      page: 12,
      title: r`הזהויות (השקילויות) הלוגיות היסודיות`,
      body: r`$$\begin{array}{ll}1.\ \text{טאוטולוגיה בסיסית}& p\lor\neg p\equiv T\\2.\ \text{סתירה בסיסית}& p\land\neg p\equiv F\\3.\ \text{כלל הזהות}& p\land T\equiv p\equiv p\lor F\\4.\ \text{כלל השליטה}& p\lor T\equiv T,\ \ p\land F\equiv F\\5.\ \text{כלל הכפילות}& p\lor p\equiv p,\ \ p\land p\equiv p\\6.\ \text{שלילה כפולה}& \neg(\neg p)\equiv p\\7.\ \text{חילופיות}& p\lor q\equiv q\lor p,\ \ p\land q\equiv q\land p\\8.\ \text{קיבוץ}& (p\lor q)\lor r\equiv p\lor(q\lor r),\ \ (p\land q)\land r\equiv p\land(q\land r)\\9.\ \text{פילוג}& p\lor(q\land r)\equiv(p\lor q)\land(p\lor r)\\ & p\land(q\lor r)\equiv(p\land q)\lor(p\land r)\\10.\ \text{כלל הבליעה}& p\lor(p\land q)\equiv p\equiv p\land(p\lor q)\\11.\ \text{דה־מורגן}& \neg(p\lor q)\equiv\neg p\land\neg q,\ \ \neg(p\land q)\equiv\neg p\lor\neg q\end{array}$$<p>ואליהן נוסף כלל הגרירה $p\to q\equiv\neg p\lor q$ (מהטבלה של הגרירה).</p>`,
      book: book1a(9),
    },
    {
      id: 'L1.s10',
      page: 14,
      title: r`הוכחת הפילוג, הבליעה ודה־מורגן בטבלת אמת`,
      body: r`<p>מוכיחים שקילות בטבלת אמת: בונים עמודה לכל תת־פסוק, ומראים ששתי העמודות של האגפים זהות.</p><p><b>חוק הפילוג</b> $p\lor(q\land r)\equiv(p\lor q)\land(p\lor r)$:</p>${truthTable(['p', 'q', 'r'], [[r`p\lor q`, e => e.p || e.q], [r`p\lor r`, e => e.p || e.r], [r`(p\lor q)\land(p\lor r)`, e => (e.p || e.q) && (e.p || e.r)], [r`q\land r`, e => e.q && e.r], [r`p\lor(q\land r)`, e => e.p || (e.q && e.r)]])}<p><b>חוק הבליעה</b>:</p>${truthTable(['p', 'q'], [[r`p\lor q`, e => e.p || e.q], [r`(p\lor q)\land p`, e => (e.p || e.q) && e.p], [r`p\land q`, e => e.p && e.q], [r`(p\land q)\lor p`, e => (e.p && e.q) || e.p]])}<p>שתי העמודות האחרונות זהות לעמודה של $p$. <b>דה־מורגן</b>:</p>${truthTable(['p', 'q'], [[r`p\lor q`, e => e.p || e.q], [r`\neg(p\lor q)`, e => !(e.p || e.q)], [r`\neg p`, e => !e.p], [r`\neg q`, e => !e.q], [r`\neg p\land\neg q`, e => !e.p && !e.q]])}`,
      book: book1a(16),
    },
    {
      id: 'L1.s11',
      page: 17,
      title: r`סדר קדימויות של קשרים לוגיים`,
      body: r`<ol><li>סוגריים</li><li>שלילה $\neg$</li><li>וגם $\land$</li><li>או $\lor$</li><li>גרירה $\to$</li><li>גרירה דו־כיוונית $\leftrightarrow$ (שקילות), xor $\oplus$</li></ol><p>לדוגמה, הפסוק $p\lor q\leftrightarrow r\land\neg p\to q$ מחושב כך:</p>$$(p\lor q)\leftrightarrow\big((r\land(\neg p))\to q\big)$$<p>(בחוברת: קשרים מאותה דרגה נקראים משמאל לימין, והשלילה מימין לשמאל.)</p>`,
      book: book1a(10),
    },
    {
      id: 'L1.s12',
      page: 18,
      title: r`הוכחת שקילות בעזרת זהויות (ולא טבלת אמת)`,
      body: r`<p>מבטלים גרירות ($a\to b\equiv\neg a\lor b$), מכניסים שלילות פנימה בדה־מורגן, ומפשטים עד ששני האגפים זהים.</p><p><b>1.</b> $p\to q\equiv(p\land\neg q)\to\neg p$:</p>$$\begin{aligned}\neg p\lor q&\equiv\neg(p\land\neg q)\lor\neg p\\&\equiv\neg p\lor q\lor\neg p\\&\equiv\neg p\lor q\end{aligned}$$<p>בחוקי גרירה, דה־מורגן וכפילות.</p><p><b>2.</b> $\neg(p\oplus q)\equiv p\leftrightarrow q$:</p>$$\begin{aligned}\neg\big((\neg p\land q)\lor(\neg q\land p)\big)&\equiv(\neg p\lor q)\land(p\lor\neg q)\\\neg(\neg p\land q)\land\neg(\neg q\land p)&\equiv(\neg p\lor q)\land(p\lor\neg q)\\(p\lor\neg q)\land(q\lor\neg p)&\equiv(\neg p\lor q)\land(p\lor\neg q)\end{aligned}$$<p>בחוקי גרירה, דה־מורגן וחילוף.</p>`,
      book: book1a(16),
    },
    {
      id: 'L1.s13',
      page: 20,
      title: r`הוכחה בזהויות שפסוק הוא טאוטולוגיה`,
      body: r`<p><b>4.</b> הוכיחו ש־$[(p\to q)\land(q\to r)]\to(p\to r)$ טאוטולוגיה:</p>$$\begin{aligned}&\equiv\neg[(\neg p\lor q)\land(\neg q\lor r)]\lor(\neg p\lor r)\\&\equiv\neg(\neg p\lor q)\lor\neg(\neg q\lor r)\lor(\neg p\lor r)\\&\equiv(p\land\neg q)\lor(q\land\neg r)\lor\neg p\lor r\\&\equiv[(p\land\neg q)\lor\neg p]\lor[(q\land\neg r)\lor r]\\&\equiv[(p\lor\neg p)\land(\neg q\lor\neg p)]\lor[(q\lor r)\land(\neg r\lor r)]\\&\equiv(\neg q\lor\neg p)\lor(q\lor r)\equiv(\neg q\lor q)\lor\neg p\lor r\equiv T\lor\neg p\lor r\equiv T\end{aligned}$$<p>הרעיון: מקבצים כל אטום ליד השלילה שלו, מפלגים, ו־$a\lor\neg a\equiv T$ "בולע" את כל השאר (כלל השליטה).</p>`,
      book: book1a(18),
    },
  ],
  techniques: [
    { id: 'L1.statement', section: 'L1.s1', title: r`פסוק = משפט חיווי עם ערך אמת`, rule: r`שאלה, ציווי, או משפט עם משתנה שערכו לא ידוע ($x+1>1$) אינם פסוקים. פסוק מורכב אם יש בו קשר לוגי, גם מרומז ("אי־זוגי" = שלילה, "אבל" = וגם).` },
    { id: 'L1.formalize', section: 'L1.s1', title: r`הצרנה`, rule: r`מסמנים כל פסוק אטומי באות, ומחליפים כל מילת קישור בקשר שלה: לא $\neg$, וגם/אבל $\land$, או $\lor$, או…אבל לא שניהם $\oplus$, אם…אז $\to$, אם ורק אם $\leftrightarrow$.` },
    { id: 'L1.connectives', section: 'L1.s6', title: r`מתי כל קשר שקרי/אמיתי`, rule: r`$\land$ אמת רק כששניהם $T$; $\lor$ שקר רק כששניהם $F$; $\to$ שקר <b>רק</b> ב־$T\to F$; $\leftrightarrow$ אמת כשהערכים שווים; $\oplus$ אמת כשהם שונים.` },
    { id: 'L1.truth-table', section: 'L1.s10', title: r`טבלת אמת`, rule: r`$2^n$ שורות, עמודה לכל תת־פסוק מבפנים החוצה. שקילות: שתי העמודות זהות. טאוטולוגיה: עמודה של $T$ בלבד.` },
    { id: 'L1.precedence', section: 'L1.s11', title: r`סדר קדימויות`, rule: r`סוגריים, $\neg$, $\land$, $\lor$, $\to$, ואחרונים $\leftrightarrow$ ו־$\oplus$. מוסיפים סוגריים מהקשר החזק לחלש.` },
    { id: 'L1.identities', section: 'L1.s12', title: r`שקילות בזהויות`, rule: r`מבטלים גרירות ($a\to b\equiv\neg a\lor b$), מכניסים שלילה פנימה בדה־מורגן, ומפשטים (כפילות, בליעה, $a\lor\neg a\equiv T$) עד ששני האגפים זהים.` },
  ],
};

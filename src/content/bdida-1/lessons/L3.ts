import type { Lesson } from '../../types';
import { book1a } from '../exercises/_shared';

const r = String.raw;

/*
 * Gilad Kogan's slides "הרצאה מס 3" (22 slides). Slides 2–6 repeat the end of lecture 2 (complete sets of connectives); their
 * exercises 1 and 2 are questions 10 and 12 of set 2, assigned with this lecture. On slides 5–6 (and lecture 2, slides 23–24)
 * "p↓p ≡ ¬(p∨p) ≡ p" and "p↑p ≡ ¬(p∧p) ≡ p" end in p where ¬p is meant: corrected here.
 */
export const L3: Lesson = {
  id: 'L3',
  n: 3,
  date: '2026-11-20',
  title: r`קבוצות קשרים שלמות, תקפות טיעונים וכללי היסק`,
  teacher: r`מר גלעד קוגן`,
  subtitle: r`הרצאה 3: קבוצה שלמה של קשרים; טיעון, תקפות וגרירה טאוטולוגית; הוכחה בשלילה; שבעת כללי ההיסק ורזולוציה; תרגילי חזרה מבחינות`,
  pdf: '/data/bdida-1/lessons/lesson 3/הרצאה מס 3.pdf',
  sections: [
    {
      id: 'L3.s1',
      page: 2,
      title: r`קבוצת קשרים שלמה; $\{\neg,\lor,\land\}$ שלמה`,
      body: r`<p>קבוצת קשרים לוגיים נקראת <b>שלמה</b> אם"ם לכל פסוק $p$ אפשר לכתוב פסוק שקול לוגית <b>רק</b> באמצעות הקשרים שבקבוצה.</p><p><b>משפט</b>: $\{\neg,\lor,\land\}$ שלמה. <b>הוכחה</b>: כל פסוק שאינו טאוטולוגיה ואינו סתירה ניתן לכתיבה ב־DNF או CNF, כלומר רק בקשרים $\neg,\lor,\land$. כל טאוטולוגיה מיוצגת על ידי $p\lor\neg p\equiv T$ וכל סתירה על ידי $p\land\neg p\equiv F$.</p>`,
      book: book1a(22),
    },
    {
      id: 'L3.s2',
      page: 3,
      title: r`$\{\neg,\land\}$ ו־$\{\neg,\lor\}$ שלמות`,
      body: r`<p><b>טענה</b>: $\{\neg,\land\}$ ו־$\{\neg,\lor\}$ שלמות. <b>הוכחה</b>: מספיק להראות ש־$\lor$ מבוטא באמצעות $\{\neg,\land\}$, בדה־מורגן:</p>$$p\lor q\equiv\neg(\neg p\land\neg q)$$<p>כלומר "או" מבוטא באמצעות "וגם" ו"שלילה" (ובאותו אופן $p\land q\equiv\neg(\neg p\lor\neg q)$).</p><p><b>השיטה</b>: כדי להוכיח שקבוצה שלמה, מבטאים בעזרתה את הקשרים של קבוצה שכבר ידוע שהיא שלמה.</p>`,
      book: book1a(22),
    },
    {
      id: 'L3.s3',
      page: 5,
      title: r`תרגיל 1: $\{\downarrow\}$ שלמה`,
      body: r`<p>$p\downarrow q\equiv\neg(p\lor q)$, ולכן $p\downarrow p\equiv\neg(p\lor p)\equiv\neg p$. כיוון ש־$\{\neg,\lor\}$ שלמה, מספיק לבטא את $\neg$ ואת $\lor$ באמצעות $\downarrow$:</p>$$\neg p\equiv\neg(p\lor p)\equiv p\downarrow p$$$$p\lor q\equiv\neg(\neg(p\lor q))\equiv\neg(p\downarrow q)\equiv(p\downarrow q)\downarrow(p\downarrow q)$$<p>הקשר $\downarrow$ מבטא את "או" ואת "שלילה", ולכן $\{\downarrow\}$ קבוצה שלמה. (זו שאלה 10 בתרגיל הבית מס' 2.)</p>`,
      book: book1a(23),
    },
    {
      id: 'L3.s4',
      page: 6,
      title: r`תרגיל 2: וגם, או וגרירה באמצעות nand`,
      body: r`<p>$p\uparrow q\equiv\neg(p\land q)$ ו־$p\uparrow p\equiv\neg(p\land p)\equiv\neg p$.</p>$$\begin{aligned}\text{א. }p\land q&\equiv\neg(\neg(p\land q))\equiv\neg(p\uparrow q)\equiv\neg((p\uparrow q)\land(p\uparrow q))\equiv(p\uparrow q)\uparrow(p\uparrow q)\\\text{ב. }p\lor q&\equiv\neg(\neg(p\lor q))\equiv\neg(\neg p\land\neg q)\equiv(\neg p)\uparrow(\neg q)\equiv(p\uparrow p)\uparrow(q\uparrow q)\\\text{ג. }p\to q&\equiv\neg p\lor q\equiv\neg p\lor\neg(\neg q)\equiv\neg(p\land\neg q)\equiv p\uparrow\neg q\equiv p\uparrow(q\uparrow q)\end{aligned}$$<p>(שאלה 12 בתרגיל הבית מס' 2, חלק ה־nand.)</p>`,
      book: book1a(23),
    },
    {
      id: 'L3.s5',
      page: 7,
      title: r`טיעון: הנחות ומסקנה`,
      body: r`<p><b>טיעון</b>: סדרה של טענות, שכולן פרט לאחרונה נקראות <b>הנחות</b>, והאחרונה <b>מסקנה</b>.</p><p>"נכין שיעורי בית" ($p$, הנחה), "נקשיב להרצאה" ($q$, הנחה), "נצליח בבחינה" ($r$, מסקנה). "הכנו שיעורים והקשבנו להרצאה, לכן הצלחנו בבחינה":</p>$$p\land q\Rightarrow r$$`,
      book: book1a(29),
    },
    {
      id: 'L3.s6',
      page: 8,
      title: r`תקפות, גרירה טאוטולוגית והמשפט`,
      body: r`<ul><li><b>טיעון תקף</b>: המסקנה נובעת מצירוף ההנחות. לא ייתכן שצירוף ההנחות $T$ בעוד המסקנה $F$.</li><li><b>גרירה טאוטולוגית (לוגית)</b>: $p$ גורר טאוטולוגית את $q$ אם"ם בכל השמה שבה $p$ הוא $T$ גם $q$ הוא $T$.</li><li>טיעון תקף אם"ם צירוף ההנחות גורר טאוטולוגית את המסקנה.</li></ul><p><b>משפט</b>: $p\Rightarrow q$ אם"ם $p\to q\equiv T$. באותה מידה $p\land r\land s\land t\Rightarrow q$ אם"ם $p\land r\land s\land t\to q\equiv T$.</p><p><b>להבדיל</b>: $\to$ הוא קשר לוגי, ו־$p\to q$ הוא פסוק שערכו $T$ או $F$ בכל השמה, גם כש־$p=F$. $\Rightarrow$ מייצג תכונה של טיעון, תקפות, ולכן ב־$p\Rightarrow q$ רלוונטיות רק השמות שבהן $p=T$.</p>`,
      book: book1a(30),
    },
    {
      id: 'L3.s7',
      page: 9,
      title: r`דוגמה: בודקים תקפות בזהויות`,
      body: r`<p>האם $(p\to q)\land\neg p\Rightarrow\neg q$? לפי המשפט בודקים אם $[(p\to q)\land\neg p]\to\neg q\equiv T$:</p>$$\begin{aligned}\neg[(p\to q)\land\neg p]\lor\neg q&\equiv\neg(p\to q)\lor p\lor\neg q\\&\equiv\neg(\neg p\lor q)\lor p\lor\neg q\equiv(p\land\neg q)\lor p\lor\neg q\end{aligned}$$<p>עבור $p=F,\ q=T$ לא מתקבל $T$, כלומר זו לא טאוטולוגיה, ולכן הטיעון <b>אינו תקף</b>.</p>`,
      book: book1a(31),
    },
    {
      id: 'L3.s8',
      page: 10,
      title: r`שקילות טאוטולוגית`,
      body: r`<p>$p,q$ <b>שקולים טאוטולוגית</b>, $p\Leftrightarrow q$, אם"ם $p$ גורר טאוטולוגית את $q$ ו־$q$ גורר טאוטולוגית את $p$: $p\Leftrightarrow q$ אם"ם $p\Rightarrow q$ וגם $p\Leftarrow q$.</p><p><b>מסקנה</b>: $p\Leftrightarrow q$ אם"ם $p\equiv q$.</p>`,
      book: book1a(31),
    },
    {
      id: 'L3.s9',
      page: 11,
      title: r`דרך א להוכחת תקפות: הוכחה בשלילה`,
      body: r`<p>מניחים שהמסקנה <b>שקרית</b> וכל ההנחות <b>אמיתיות</b>. אם מצב כזה אפשרי, הטיעון אינו תקף; אחרת (הגענו לסתירה) הוא תקף.</p><p><b>א.</b> $p\to q\Rightarrow p$: נניח $p=F$; אז הטיעון הוא $F\to q\Rightarrow F$, וזה כמובן ייתכן ($F\to q$ אמת). לכן <b>אינו תקף</b>.</p><p><b>ב.</b> $(p\to q)\land(\neg p\to r)\land(r\to s)\Rightarrow q\lor s$: נניח $q\equiv s\equiv F$. מתקבל $(p\to F)\land(\neg p\to r)\land(r\to F)\Rightarrow F$. כדי שכל ההנחות יהיו $T$ צריך $r\equiv F$, ואז $\neg p\to F$ ו־$p\to F$ מחייבים שגם $p$ וגם $\neg p$ יהיו $F$: סתירה. לכן הטיעון <b>תקף</b>.</p>`,
      book: book1a(35),
    },
    {
      id: 'L3.s10',
      page: 12,
      title: r`הוכחה בשלילה: תרגיל נוסף`,
      body: r`<p>הוכיחו ש־$(p\oplus q)\land(q\leftrightarrow r)\land r\Rightarrow\neg p$ תקף.</p><p>נניח בשלילה $\neg p\equiv F$, כלומר $p\equiv T$: $(T\oplus q)\land(q\leftrightarrow r)\land r\Rightarrow F$. כדי שההנחות יהיו אמת צריך $r\equiv T$: $(T\oplus q)\land(q\leftrightarrow T)\land T$.</p><ul><li>אם $q\equiv T$: $T\oplus T\equiv F$, וההנחה הראשונה שקרית.</li><li>אם $q\equiv F$: $F\leftrightarrow T\equiv F$, וההנחה האמצעית שקרית.</li></ul><p>בשני המקרים אי אפשר שכל ההנחות $T$ והמסקנה $F$, ולכן הטיעון <b>תקף</b>.</p>`,
      book: book1a(35),
    },
    {
      id: 'L3.s11',
      page: 13,
      title: r`דרך ב: שבעת כללי ההיסק`,
      body: r`<p><b>כלל היסק</b> הוא טיעון תקף יסודי. שבעת הכללים המרכזיים:</p>$$\begin{array}{lll}1.&\text{Modus ponens (M.P)}&(p\to q)\land p\Rightarrow q\\2.&\text{Modus tollens (M.T)}&(p\to q)\land\neg q\Rightarrow\neg p\\3.&\text{H.S}&(p\to q)\land(q\to r)\Rightarrow(p\to r)\\4.&\text{D.S}&(p\lor q)\land\neg p\Rightarrow q\\5.&\text{Addition}&p\Rightarrow(p\lor q)\\6.&\text{Simplification}&p\land q\Rightarrow p\\7.&\text{רזולוציה}&(p\lor q)\land(\neg p\lor r)\Rightarrow q\lor r\end{array}$$<p>(בשקף רזולוציה כתובה $(p\lor q)\land(\neg p\lor q)\Rightarrow q$, המקרה $r=q$.)</p>`,
      book: book1a(32),
    },
    {
      id: 'L3.s12',
      page: 14,
      title: r`רזולוציה`,
      body: r`<p>הוכיחו בעזרת רזולוציה ש־$(p\to q)\land(\neg p\to r)\land(r\to s)\Rightarrow q\lor s$.</p><p>הרעיון: מביאים את הביטוי לצורת CNF ("וגם" בחוץ, "או" בפנים), ואז בכל שני סוגריים "נפטרים" מליטרל ומהשלילה שלו. כאן קודם מ־$p$ ואחר כך מ־$r$:</p>$$(\neg p\lor q)\land(p\lor r)\land(\neg r\lor s)\Rightarrow(q\lor r)\land(\neg r\lor s)\Rightarrow q\lor s$$`,
      book: book1a(33),
    },
    {
      id: 'L3.s13',
      page: 15,
      title: r`שאלות מבחינה בכללי היסק`,
      body: r`<p><b>1.</b> $((p\lor q)\to r)\land(r\to(s\lor t))\land(t\to s)\land\neg s\land\neg t\Rightarrow\neg q$:</p>$$\begin{aligned}&\Rightarrow((p\lor q)\to(s\lor t))\land(t\to s)\land\neg(s\lor t)\\&\Rightarrow\neg(p\lor q)\land(t\to s)\equiv\neg p\land\neg q\land(t\to s)\Rightarrow\neg q\end{aligned}$$<p>בשורה הראשונה H.S, בשנייה M.T, ובהמשך דה־מורגן ו־simplification.</p><p><b>2.</b> $q\land\neg s\land(\neg(p\lor q)\lor r)\land(\neg r\lor s\lor t)\Rightarrow t$:</p>$$\begin{aligned}&\Rightarrow q\land(\neg(p\lor q)\lor r)\land(\neg r\lor t)\Rightarrow q\land(\neg(p\lor q)\lor t)\\&\equiv(q\land\neg(p\lor q))\lor(q\land t)\equiv(q\land\neg p\land\neg q)\lor(q\land t)\equiv F\lor(q\land t)\equiv q\land t\Rightarrow t\end{aligned}$$<p>בשורה הראשונה D.S (עם $\neg s$), אחר כך רזולוציה על $r$, ובהמשך פילוג, דה־מורגן ו־simplification.</p>`,
      book: book1a(32),
    },
    {
      id: 'L3.s14',
      page: 17,
      title: r`חזרה 1: $a\to(b\to c)\Rightarrow b\to(a\to c)$`,
      body: r`<p>כללי ההיסק לא יעזרו כאן, ולכן הולכים על הוכחה בשלילה. הדרך היחידה שהטיעון לא יהיה תקף היא שהמסקנה $F$:</p>$$b\to(a\to c)\equiv F\ \Longrightarrow\ b=T,\ a=T,\ c=F$$<p>ובמצב כזה ההנחה היא $a\to(b\to c)\equiv T\to(T\to F)\equiv T\to F\equiv F$. כלומר לא ייתכנו הנחה $T$ ומסקנה $F$, והטיעון תמיד תקף.</p>`,
      book: book1a(35),
    },
    {
      id: 'L3.s15',
      page: 18,
      title: r`חזרה 2: מ־DNF חלקי ל־CNF`,
      body: r`<p>נתון שה־DNF של $A$ מכיל את $\neg p\land q\land\neg r$ ואת $\neg p\land\neg q\land r$. איזו פסוקית <b>אינה</b> מופיעה בהכרח ב־CNF של $A$? א. $\neg p\lor q\lor\neg r$; ב. $\neg p\lor\neg q\lor r$; ג. $p\lor q\lor\neg r$; ד. $p\lor\neg q\lor\neg r$.</p><p>פסוקיות ה־DNF הן השורות $FTF$ (השישית) ו־$FFT$ (השביעית) בטבלה, ושם $A=T$. פסוקית CNF מייצגת שורה שבה $A=F$, והיא השורה שבה כל הליטרלים שלה $F$. ג' ($p\lor q\lor\neg r$) מייצגת את השורה $p=F,q=F,r=T$, השביעית, שבה $A$ כבר $T$ בגלל ה־DNF, ולכן אינה יכולה להיות ב־CNF. א' מייצגת את השורה השלישית, ב' את השנייה וד' את החמישית: כולן יכולות. התשובה: <b>ג</b>.</p>`,
    },
    {
      id: 'L3.s16',
      page: 20,
      title: r`חזרה 3 ו־4: איזה ביטוי טאוטולוגיה / טיעון תקף`,
      body: r`<p><b>3.</b> איזה מהביטויים טאוטולוגיה? כל אחד נופל בהצבה אחת:</p><ul><li>א. $(p\leftrightarrow r)\to[(p\leftrightarrow q)\land(q\leftrightarrow r)]$: לא נכון עבור $p=F,q=T,r=F$.</li><li>ב. $(p\land(q\lor r))\land[(p\oplus r)\land(p\to r)]$: לא נכון עבור $p=F$.</li><li>ג. $(p\downarrow r)\to[(p\downarrow q)\land(q\downarrow r)]$: לא נכון עבור $p=F,q=T,r=F$.</li></ul><p>ולכן התשובה <b>ד</b>, אף תשובה אינה נכונה.</p><p><b>4.</b> איזה מהטיעונים תקף? א. $(p\uparrow q)\land(q\uparrow r)\Rightarrow(p\uparrow r)$; ב. $p\land(q\lor r)\land(q\oplus r)\Rightarrow r$; ג. $(p\leftrightarrow q)\land(q\leftrightarrow r)\Rightarrow(p\leftrightarrow r)$; ד. $(p\oplus q)\land(q\oplus r)\Rightarrow(p\oplus r)$.</p><p>(הפתרון לא בשקף; בדקנו כל אחד בהוכחה בשלילה.) א' נופל ב־$p=r=T,q=F$; ב' ב־$p=q=T,r=F$; ד': אם $p\ne q$ ו־$q\ne r$ אז $p=r$, ולכן $p\oplus r=F$ (למשל $p=r=T,q=F$). ג' תקף: אם $p=q$ ו־$q=r$ אז $p=r$. התשובה: <b>ג</b>.</p>`,
    },
  ],
  techniques: [
    { id: 'L3.complete-set', section: 'L3.s2', title: r`הוכחת קבוצה שלמה`, rule: r`מבטאים בעזרת הקבוצה החדשה את הקשרים של קבוצה שכבר ידוע שהיא שלמה ($\{\neg,\lor\}$ או $\{\neg,\land\}$). למשל $\neg p\equiv p\downarrow p$, ו"או" כשלילה של nor.` },
    { id: 'L3.valid-iff-taut', section: 'L3.s6', title: r`תקף אם"ם הגרירה טאוטולוגיה`, rule: r`$H_1\land\dots\land H_k\Rightarrow C$ אם"ם $H_1\land\dots\land H_k\to C\equiv T$. בטבלת אמת בודקים רק את השורות שבהן כל ההנחות $T$: בכולן המסקנה $T$.` },
    { id: 'L3.assume-false', section: 'L3.s9', title: r`הוכחה בשלילה`, rule: r`מניחים מסקנה $F$ וכל ההנחות $T$, ומציבים את מה שנכפה. הצבה שמסתדרת היא דוגמה נגדית (לא תקף); סתירה בכל המקרים מוכיחה תקפות.` },
    { id: 'L3.rules', section: 'L3.s11', title: r`כללי היסק`, rule: r`מתחילים מצירוף ההנחות ומפעילים שלב אחר שלב M.P, M.T, H.S, D.S, Addition, Simplification ורזולוציה (ובדרך זהויות), עד שמגיעים למסקנה.` },
    { id: 'L3.resolution', section: 'L3.s12', title: r`רזולוציה`, rule: r`מביאים את ההנחות ל־CNF, ומשתי פסוקיות שיש באחת ליטרל ובשנייה שלילתו מסיקים את ה"או" של השאריות: $(a\lor q)\land(\neg a\lor r)\Rightarrow q\lor r$.` },
  ],
};

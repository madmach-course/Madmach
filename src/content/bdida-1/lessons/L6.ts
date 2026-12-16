import type { Lesson } from '../../types';
import { CH2, setTable, venn } from '../exercises/_shared';

const r = String.raw;

/*
 * Lecture 6 (2026-12-11), "פעולות והוכחות בתורת הקבוצות". Gilad did not upload slides "הרצאה מס 6", so the lesson follows a
 * student's handwritten notes of the lecture (not in the repo) and the booklet pages they track almost word for word: chapter 2,
 * printed 91–99. `pdf` is the booklet and every `page` is its PDF page. The notes stop at the first proof (printed 98); s9 is
 * printed 100–102, which set 8 question 3 needs ("↔" and "→" between statements about sets), marked as from the booklet. The notes'
 * own practice (the interval exercise, printed 95, and "הוכח או הפרך" A\(B∪C), printed 98) is in `exercises/lecture6.ts`; the
 * homework is set 8 (printed 115). The laws (s7) are explained in words and pictures, not proved: the student asked for that.
 */

const AB = ['A', 'B'];
const ABC = ['A', 'B', 'C'];
const row = (...figs: string[]) => `<div>${figs.join('')}</div>`;

export const L6: Lesson = {
  id: 'L6',
  n: 6,
  date: '2026-12-11',
  title: r`פעולות והוכחות בתורת הקבוצות`,
  teacher: r`מר גלעד קוגן`,
  subtitle: r`הרצאה 6: איחוד, חיתוך, הפרש והפרש סימטרי; טבלת שייכות; משלים; קטעים על הישר; חוקי תורת הקבוצות; הוכחת זהויות וטענות. (אין שקפים: לפי מחברת השיעור והחוברת, פרק 2 עמ' 91–102)`,
  pdf: CH2,
  sections: [
    {
      id: 'L6.s1',
      page: 6,
      title: r`ארבע הפעולות: איחוד, חיתוך, הפרש, הפרש סימטרי`,
      takeaway: r`
        <div class="stmt"><div class="k">איחוד</div><p>$A\cup B=\{x\mid x\in A\lor x\in B\}$: מה שנמצא <b>באחת לפחות</b>.</p></div>
        <div class="stmt"><div class="k">חיתוך</div><p>$A\cap B=\{x\mid x\in A\land x\in B\}$: מה שנמצא <b>בשתיהן</b>. כש־$A\cap B=\varnothing$ הקבוצות נקראות <b>זרות</b>.</p></div>
        <div class="stmt"><div class="k">הפרש</div><p>$A\setminus B=\{x\mid x\in A\land x\notin B\}$: מה שב־$A$ <b>ואינו</b> ב־$B$ ("$A$ פחות $B$"). הסדר משנה: $A\setminus B\ne B\setminus A$ בדרך כלל.</p></div>
        <div class="stmt"><div class="k">הפרש סימטרי</div><p>$A\Delta B=\{x\mid x\in A\oplus x\in B\}$: מה שנמצא <b>באחת בדיוק</b>. ומתקיים $A\Delta B=(A\cup B)\setminus(A\cap B)=(A\setminus B)\cup(B\setminus A)$.</p></div>
        <div class="stmt"><div class="k">הקשר ללוגיקה</div><p>כל פעולה היא קשר לוגי על "$x\in A$" ו־"$x\in B$": $\cup$ הוא $\lor$, $\cap$ הוא $\land$, $\setminus$ הוא "וגם לא", $\Delta$ הוא $\oplus$.</p></div>
      `,
      body: r`
        <h4>הפעולות בדיאגרמות Venn</h4>
        <p>בכל דיאגרמה המסגרת היא הקבוצה האוניברסלית $U$, והעיגולים הם $A$ ו־$B$. האזור הצבוע הוא תוצאת הפעולה.</p>
        ${row(venn(AB, e => e.A || e.B, r`$A\cup B$`), venn(AB, e => e.A && e.B, r`$A\cap B$`), venn(AB, e => e.A && !e.B, r`$A\setminus B$`), venn(AB, e => e.A !== e.B, r`$A\Delta B$`))}
        <h4>דוגמאות (מהמחברת)</h4>
        <p>$\{1,2,3\}\cup\{3,4,5\}=\{1,2,3,4,5\}$, &nbsp; $\{1,2,3\}\cap\{3,4,5\}=\{3\}$, &nbsp; $\{1,2,3\}\setminus\{3,4,5\}=\{1,2\}$, &nbsp; $\{1,2,3\}\Delta\{3,4,5\}=\{1,2,4,5\}$.</p>
        <p>עם הקבוצה הריקה: $\varnothing\setminus\{1\}=\varnothing$, &nbsp; $\varnothing\cup\{1\}=\{1\}$, &nbsp; $\varnothing\cap\{1\}=\varnothing$, &nbsp; $\{1\}\setminus\varnothing=\{1\}$, &nbsp; $\{1\}\Delta\varnothing=\{1\}$.</p>
        <h4>למה $A\Delta B=(A\cup B)\setminus(A\cap B)=(A\setminus B)\cup(B\setminus A)$</h4>
        <p>"באחת בדיוק" אפשר לומר בשתי דרכים: "באחת לפחות, אבל לא בשתיהן" (מהאיחוד מורידים את האמצע), או "ב־$A$ ולא ב־$B$, או ב־$B$ ולא ב־$A$" (שני ה"ירחים" בדיאגרמה).</p>
        ${row(venn(AB, e => e.A && !e.B, r`$A\setminus B$`), venn(AB, e => e.B && !e.A, r`$B\setminus A$`), venn(AB, e => e.A !== e.B, r`$(A\setminus B)\cup(B\setminus A)$`))}
        <h4>זרות</h4>
        <p>$\{1,2\}$ ו־$\{3,4\}$ זרות, כי $\{1,2\}\cap\{3,4\}=\varnothing$.</p>
      `,
    },
    {
      id: 'L6.s2',
      page: 7,
      title: r`טבלת שייכות`,
      takeaway: r`
        <div class="stmt"><div class="k">טבלת שייכות ("טבלת אמת" של קבוצות)</div><p>לכל איבר $x\in U$ מסמנים <b>1</b> אם $x$ שייך לקבוצה ו־<b>0</b> אם לא. כל שורה היא "סוג" של איבר: עם 2 קבוצות יש 4 סוגים, עם 3 קבוצות 8.</p></div>
        <div class="stmt"><div class="k">עמודות הפעולות</div><p>$A\cup B$ מקבל 1 כשיש 1 באחת לפחות ($\lor$), $A\cap B$ כשיש 1 בשתיהן ($\land$), $A\setminus B$ כש־$A$ הוא 1 ו־$B$ הוא 0, $A\Delta B$ כשבדיוק אחת היא 1 ($\oplus$).</p></div>
        <div class="stmt"><div class="k">ציור הוא לא הוכחה</div><p>דיאגרמת Venn היא רק עזרה כדי לראות. טבלת שייכות, לעומתה, בודקת את כל סוגי האיברים ולכן <b>היא</b> הוכחה (סעיף 8).</p></div>
      `,
      body: r`
        <h4>הטבלה של ארבע הפעולות</h4>
        ${setTable(AB, [[r`A\cup B`, e => e.A || e.B], [r`A\cap B`, e => e.A && e.B], [r`A\setminus B`, e => e.A && !e.B], [r`A\Delta B`, e => e.A !== e.B]])}
        <h4>כל שורה היא אזור בדיאגרמה</h4>
        <p>השורה $1\,1$ היא האמצע (בשתיהן), $1\,0$ היא "רק ב־$A$", $0\,1$ היא "רק ב־$B$", ו־$0\,0$ היא מחוץ לשני העיגולים:</p>
        ${row(venn(AB, e => e.A && e.B, '1 1'), venn(AB, e => e.A && !e.B, '1 0'), venn(AB, e => !e.A && e.B, '0 1'), venn(AB, e => !e.A && !e.B, '0 0'))}
      `,
    },
    {
      id: 'L6.s3',
      page: 8,
      title: r`טבלת אמת מעורבת: הכלה בין קבוצות`,
      takeaway: r`
        <div class="stmt"><div class="k">טבלה מעורבת</div><p>בטבלה אחת יש עמודות של <b>קבוצות</b> (1/0: האיבר שייך או לא) ועמודות של <b>פסוקים</b> (T/F), כמו $A\subseteq B$.</p></div>
        <div class="stmt"><div class="k">$A\subseteq B$ בשורה</div><p>זכרו: $A\subseteq B\Leftrightarrow\forall x:x\in A\to x\in B$. לכן בכל שורה ההכלה היא הגרירה $x\in A\to x\in B$: היא $F$ רק בשורה שבה $A$ הוא 1 ו־$B$ הוא 0.</p></div>
        <div class="stmt"><div class="k">איך משתמשים</div><p>כדי לבדוק הכלה $X\subseteq Y$ בין שני ביטויים: בונים את עמודות $X$ ו־$Y$ ומחפשים שורה עם 1 תחת $X$ ו־0 תחת $Y$. אין כזו: ההכלה נכונה תמיד.</p></div>
      `,
      body: r`
        <h4>הטבלה (מהמחברת ומהחוברת)</h4>
        ${setTable(AB, [[r`A\subseteq B`, e => !e.A || e.B, 'tf']])}
        <p>השורה היחידה שבה ההכלה נשברת היא איבר שנמצא ב־$A$ ולא ב־$B$: אם יש איבר כזה, $A\not\subseteq B$.</p>
        <h4>בציור</h4>
        <p>$A\subseteq B$ פירושו שהאזור "רק ב־$A$" ריק, ואז $A$ יושבת כולה בתוך $B$:</p>
        ${row(venn(AB, e => e.A && !e.B, r`$A\not\subseteq B$: יש כאן איבר`), venn(AB, e => e.A, r`$A\subseteq B$`, true))}
      `,
    },
    {
      id: 'L6.s4',
      page: 8,
      title: r`הקבוצה האוניברסלית והמשלים`,
      takeaway: r`
        <div class="stmt"><div class="k">הקבוצה האוניברסלית $U$</div><p>כשכל הקבוצות בדיון חלקיות לקבוצה נתונה אחת, היא נקראת <b>הקבוצה האוניברסלית</b> ומסמנים אותה $U$. היא נקבעת לפי ההקשר.</p></div>
        <div class="stmt"><div class="k">המשלים</div><p>תהי $A\subseteq U$. <b>המשלים של $A$</b> (ביחס ל־$U$) הוא אוסף כל איברי $U$ שאינם ב־$A$:</p><p>$$A^c=\overline{A}=\{x\mid x\notin A\}=\{x\mid x\in U\land x\notin A\}=U\setminus A$$</p><p>בטבלה: $\overline{A}$ הוא 1 בדיוק כש־$A$ הוא 0.</p></div>
        <div class="stmt"><div class="k">המשלים תלוי ב־$U$</div><p>אותה $A$ עם $U$ אחרת נותנת משלים אחר. לכן כותבים את המשלים <b>מתוך</b> $U$.</p></div>
        <div class="stmt"><div class="k">אין סדר קדימות</div><p>בין פעולות על קבוצות לא נהוג להגדיר סדר קדימות: מקפידים על סוגריים.</p></div>
      `,
      body: r`
        <h4>בציור ובטבלה</h4>
        ${row(venn(['A'], e => !e.A, r`$\overline{A}$`))}
        ${setTable(['A'], [[r`\overline{A}`, e => !e.A]])}
        <h4>דוגמאות (מהחוברת)</h4>
        <p>$U=\{1,2,3,4,5\}$, $A=\{2,5\}$: $\overline{A}=\{1,3,4\}$.</p>
        <p>$U=\mathbb N$, $A=\{2n:n\in\mathbb N\}=\{2,4,6,\dots\}$: $\overline{A}=\{2n-1:n\in\mathbb N\}=\{1,3,5,\dots\}$.</p>
        <p>$U=\mathbb Z$, $A=\mathbb N$: $\overline{A}=\{z\in\mathbb Z:z\le0\}$.</p>
        <p>$U=\{1,2,3,4,5\}$, $A=U$: $\overline{A}=\varnothing$.</p>
        <h4>כשקבוצה מוגדרת בתנאי</h4>
        <p>כשנתונה $U$, תנאי כמו $\{x:x<15\}$ מדבר רק על איברי $U$: עוברים על $U$ ובוחרים את מי שמקיים את התנאי. כך פותרים את שאלה 1 בתרגיל הבית 8 למטה.</p>
      `,
      practice: ['E7000', 'E7001'],
    },
    {
      id: 'L6.s5',
      page: 9,
      title: r`קטעים וקרניים על הישר הממשי`,
      takeaway: r`
        <div class="stmt"><div class="k">קטעים סופיים</div><p>כאן $U=\mathbb R$ ו־$a<b$.</p><ol><li>קטע פתוח: $(a,b)=\{x\in\mathbb R:a<x<b\}$</li><li>קטע סגור: $[a,b]=\{x\in\mathbb R:a\le x\le b\}$</li><li>קטע חצי פתוח חצי סגור: $(a,b]=\{x\in\mathbb R:a<x\le b\}$</li><li>קטע חצי סגור חצי פתוח: $[a,b)=\{x\in\mathbb R:a\le x<b\}$</li></ol></div>
        <div class="stmt"><div class="k">קרניים</div><ol start="5"><li>קרן פתוחה מימין: $(-\infty,a)=\{x\in\mathbb R:x<a\}$</li><li>קרן סגורה מימין: $(-\infty,a]=\{x\in\mathbb R:x\le a\}$</li><li>קרן פתוחה משמאל: $(a,\infty)=\{x\in\mathbb R:x>a\}$</li><li>קרן סגורה משמאל: $[a,\infty)=\{x\in\mathbb R:x\ge a\}$</li></ol></div>
        <div class="stmt"><div class="k">סוגריים</div><p>סוגר מרובע $[\ ]$: הקצה <b>שייך</b> (עיגול מלא). סוגר עגול $(\ )$: הקצה <b>לא שייך</b> (עיגול ריק). ליד $\pm\infty$ תמיד סוגר עגול.</p></div>
      `,
      body: r`
        <h4>ארבעת הקטעים, עם $a=1$, $b=4$</h4>
        <graph/>
        <h4>ארבע הקרניים, עם $a=1$</h4>
        <graph/>
      `,
      graphs: [
        { x: [-1, 6], marks: [
          { from: 1, to: 4, label: r`(1,4)`, tone: 'a' },
          { from: 1, to: 4, label: r`[1,4]`, tone: 'b', closed: true },
          { from: 1, to: 4, label: r`(1,4]`, tone: 'a', closed: 'to' },
          { from: 1, to: 4, label: r`[1,4)`, tone: 'b', closed: 'from' },
        ] },
        { x: [-3, 5], marks: [
          { from: -Infinity, to: 1, label: r`(-\infty,1)`, tone: 'a' },
          { from: -Infinity, to: 1, label: r`(-\infty,1]`, tone: 'b', closed: 'to' },
          { from: 1, to: Infinity, label: r`(1,\infty)`, tone: 'a' },
          { from: 1, to: Infinity, label: r`[1,\infty)`, tone: 'b', closed: 'from' },
        ] },
      ],
    },
    {
      id: 'L6.s6',
      page: 10,
      title: r`פעולות על קטעים`,
      takeaway: r`
        <div class="stmt"><div class="k">הדרך</div><p>משרטטים את $A$ ואת $B$ על שני ישרים זה מעל זה, וקוראים מהציור:</p><ul><li>$A\cup B$: איפה שיש קו באחד לפחות.</li><li>$A\cap B$: איפה שיש קו בשניהם.</li><li>$A\setminus B$: קו של $A$ שאין מעליו/מתחתיו קו של $B$.</li><li>$A\Delta B=(A\setminus B)\cup(B\setminus A)$.</li><li>$\overline{A}$: כל הישר חוץ מ־$A$ ($U=\mathbb R$).</li></ul></div>
        <div class="stmt"><div class="k">הקצוות</div><p>כל קצה בודקים לחוד: הוא בתוצאה אם הוא מקיים את הגדרת הפעולה. ב־$A\setminus B$ ובמשלים קצה <b>מתהפך</b>: קצה סגור של $B$ הופך לקצה פתוח של $A\setminus B$, וקצה פתוח של $A$ הופך לקצה סגור של $\overline{A}$.</p></div>
      `,
      body: r`
        <h4>דוגמה (לא מהמחברת): $A=[0,4)$, $B=(2,6]$</h4>
        <graph/>
        <p>$A\cup B=[0,6]$ ו־$A\cap B=(2,4)$: ב־$2$ אין $B$ וב־$4$ אין $A$, ולכן שני הקצוות של החיתוך פתוחים.</p>
        <p>$A\setminus B=[0,2]$: הנקודה $2$ ב־$A$ ולא ב־$B$ (הקצה של $B$ פתוח), ולכן היא נשארת. $B\setminus A=[4,6]$: הנקודה $4$ לא ב־$A$, ולכן נכנסת.</p>
        <p>$A\Delta B=[0,2]\cup[4,6]$, &nbsp; $\overline{A}=(-\infty,0)\cup[4,\infty)$, &nbsp; $\overline{B}=(-\infty,2]\cup(6,\infty)$.</p>
        <p>במחברת עובדים כך תרגיל עם $A=(-7,3]$, $B=[1,5)$, ובשיעורי הבית תרגיל 2 בעמ' 115: נסו אותם למטה.</p>
      `,
      graphs: [
        { x: [-2, 8], marks: [
          { from: 0, to: 4, label: r`A=[0,4)`, tone: 'a', closed: 'from' },
          { from: 2, to: 6, label: r`B=(2,6]`, tone: 'b', closed: 'to' },
          { from: 2, to: 4, label: r`A\cap B`, tone: 'in' },
        ] },
      ],
      practice: ['E20600', 'E7002', 'E7003'],
    },
    {
      id: 'L6.s7',
      page: 11,
      title: r`חוקי תורת הקבוצות: מה כל חוק אומר`,
      takeaway: r`
        <div class="stmt"><div class="k">הרשימה</div><p>חוקי תורת הקבוצות (עמ' 96 בחוברת, ובדף הנוסחאות של המבחן) הם החוקים של הלוגיקה בתחפושת: $\cup$ במקום $\lor$, $\cap$ במקום $\land$, משלים במקום $\neg$, $U$ במקום $T$ ו־$\varnothing$ במקום $F$. מצטטים אותם לפי המספר שלהם ("לפי 6.3").</p></div>
        <div class="stmt"><div class="k">החוקים שעושים את רוב העבודה</div><p><b>6.3</b> $A\setminus B=A\cap\overline{B}$: הופך הפרש לחיתוך. <b>7.1–7.2</b> דה־מורגן: מכניסים משלים לתוך סוגריים. <b>3.1–3.2</b> פילוג: פותחים סוגריים. ובסוף <b>5.2</b>, <b>1.1</b>, <b>2.1</b> ו־<b>4</b> כדי לנקות $\varnothing$, $U$ וכפילויות.</p></div>
        <div class="stmt"><div class="k">עקרון הדואליות</div><p>בכל זהות שנכונה אפשר להחליף $\cup\leftrightarrow\cap$ ו־$U\leftrightarrow\varnothing$, ומקבלים שוב זהות נכונה. למשל מ־$A\cup\varnothing=A$ נובע $A\cap U=A$.</p></div>
      `,
      body: r`
        <p>תהיינה $A$, $B$, $C$ קבוצות כלשהן, החלקיות לקבוצה אוניברסלית נתונה $U$. לכל חוק: מה הוא אומר במילים, ציור שבו שני הצדדים צובעים את אותו אזור, ודוגמה. זה <b>הסבר</b>, לא הוכחה: איך מוכיחים זהות כזו, רואים בסעיף הבא.</p>
        <table class="rules">
          <tr><td>1.</td><td>איחוד<div class="full">Union</div></td><td>
            <div dir="rtl"><b>1.1</b> &nbsp;$A\cup\varnothing=A$, $A\cup A=A$<br><b>1.2</b> &nbsp;$A\cup B=B\cup A$, $A\cup(B\cup C)=(A\cup B)\cup C$<br><b>1.3</b> &nbsp;$A\subseteq A\cup B$, $B\subseteq A\cup B$<br><b>1.4</b> &nbsp;$A\subseteq B\Rightarrow A\cup B=B$</div>
            <div class="say"><b>1.1:</b> לאחד עם הריקה לא מוסיף כלום, ולאחד קבוצה עם עצמה לא מוסיף כלום (אין חזרות). <b>1.2:</b> באיחוד הסדר והסוגריים לא משנים, כמו ב־$\lor$. <b>1.3:</b> האיחוד מכיל את שתיהן: כל אחת יושבת בתוכו. <b>1.4:</b> אם $A$ כבר בתוך $B$, האיחוד לא מוסיף ל־$B$ כלום.</div>
            <div class="say">${venn(AB, e => e.A || e.B, r`1.3: $A$ ו־$B$ בתוך $A\cup B$`)}${venn(AB, e => e.A || e.B, r`1.4: $A\cup B=B$`, true)}</div>
            <div class="say"><b>דוגמה:</b> $\{1,2\}\cup\{2,3\}=\{2,3\}\cup\{1,2\}=\{1,2,3\}$; &nbsp; $\{1\}\subseteq\{1,2\}$, ולכן $\{1\}\cup\{1,2\}=\{1,2\}$.</div>
          </td></tr>
          <tr><td>2.</td><td>חיתוך<div class="full">Intersection</div></td><td>
            <div dir="rtl"><b>2.1</b> &nbsp;$A\cap\varnothing=\varnothing$, $A\cap A=A$<br><b>2.2</b> &nbsp;$A\cap B=B\cap A$, $A\cap(B\cap C)=(A\cap B)\cap C$<br><b>2.3</b> &nbsp;$A\cap B\subseteq A$, $A\cap B\subseteq B$<br><b>2.4</b> &nbsp;$A\subseteq B\Rightarrow A\cap B=A$</div>
            <div class="say"><b>2.1:</b> עם הריקה אין שום דבר משותף; קבוצה חולקת עם עצמה את כולה. <b>2.2:</b> בחיתוך הסדר והסוגריים לא משנים, כמו ב־$\land$. <b>2.3:</b> החלק המשותף יושב בתוך כל אחת מהן. <b>2.4:</b> אם $A$ בתוך $B$, כל $A$ משותפת לשתיהן.</div>
            <div class="say">${venn(AB, e => e.A && e.B, r`2.3: $A\cap B$ בתוך $A$ ובתוך $B$`)}${venn(AB, e => e.A, r`2.4: $A\cap B=A$`, true)}</div>
            <div class="say"><b>דוגמה:</b> $\{1,2\}\cap\{2,3\}=\{2\}$, והיא בתוך $\{1,2\}$ ובתוך $\{2,3\}$; &nbsp; $\{1\}\cap\{1,2\}=\{1\}$.</div>
          </td></tr>
          <tr><td>3.</td><td>פילוג<div class="full">Distributive laws</div></td><td>
            <div dir="rtl"><b>3.1</b> &nbsp;$(A\cup B)\cap C=(A\cap C)\cup(B\cap C)$<br><b>3.2</b> &nbsp;$(A\cap B)\cup C=(A\cup C)\cap(B\cup C)$</div>
            <div class="say"><b>3.1:</b> לחתוך את $A\cup B$ עם $C$ זה לקחת מ־$C$ רק את מה שנמצא גם ב־$A$ או ב־$B$: את מה ש־$A$ חולקת עם $C$, ואת מה ש־$B$ חולקת עם $C$. כמו בחשבון, $(a+b)\cdot c=a\cdot c+b\cdot c$: החיתוך "נפתח" על הסוגריים.</div>
            <div class="say">${venn(ABC, e => e.A || e.B, r`$A\cup B$`)}${venn(ABC, e => e.C, r`$C$`)}${venn(ABC, e => (e.A || e.B) && e.C, r`$(A\cup B)\cap C$`)}</div>
            <div class="say">ובצד ימין: $A\cap C$ ו־$B\cap C$ הם שני חלקים של $C$, ואיחודם הוא אותו אזור.</div>
            <div class="say">${venn(ABC, e => e.A && e.C, r`$A\cap C$`)}${venn(ABC, e => e.B && e.C, r`$B\cap C$`)}${venn(ABC, e => (e.A && e.C) || (e.B && e.C), r`$(A\cap C)\cup(B\cap C)$`)}</div>
            <div class="say"><b>3.2:</b> כאן, בניגוד לחשבון, גם הכיוון ההפוך עובד: האיחוד "נפתח" על החיתוך. $(A\cap B)\cup C$ הוא "כל $C$, ועוד מה שמשותף ל־$A$ ול־$B$"; וזה בדיוק מה שנמצא <b>גם</b> ב־$A\cup C$ <b>וגם</b> ב־$B\cup C$.</div>
            <div class="say">${venn(ABC, e => e.A || e.C, r`$A\cup C$`)}${venn(ABC, e => e.B || e.C, r`$B\cup C$`)}${venn(ABC, e => (e.A && e.B) || e.C, r`$(A\cap B)\cup C$`)}</div>
            <div class="say"><b>דוגמה:</b> $A=\{1,2\}$, $B=\{2,3\}$, $C=\{2,3,4\}$: $(A\cup B)\cap C=\{1,2,3\}\cap\{2,3,4\}=\{2,3\}$, וגם $(A\cap C)\cup(B\cap C)=\{2\}\cup\{2,3\}=\{2,3\}$.</div>
          </td></tr>
          <tr><td>4.</td><td>בליעה<div class="full">Absorption</div></td><td>
            <div>$A\cup(A\cap B)=A=A\cap(A\cup B)$</div>
            <div class="say">$A\cap B$ כבר בתוך $A$ (2.3), אז לאחד אותו עם $A$ לא מוסיף כלום. ו־$A$ כבר בתוך $A\cup B$ (1.3), אז לחתוך איתו משאיר את כל $A$. בשני המקרים $A$ "בולעת" את מה שמסביבה.</div>
            <div class="say">${venn(AB, e => e.A, r`$A\cup(A\cap B)=A$`)}</div>
            <div class="say"><b>דוגמה:</b> $\{1,2\}\cup(\{1,2\}\cap\{2,3\})=\{1,2\}\cup\{2\}=\{1,2\}$.</div>
          </td></tr>
          <tr><td>5.</td><td>$U$ והמשלים<div class="full">Universal set and complement</div></td><td>
            <div dir="rtl"><b>5.1</b> &nbsp;$\overline{U}=\varnothing$, $\overline{\varnothing}=U$, $\overline{\overline{A}}=A$<br><b>5.2</b> &nbsp;$A\cup\overline{A}=U$, $A\cap\overline{A}=\varnothing$</div>
            <div class="say"><b>5.1:</b> מחוץ לכל העולם אין כלום, ומחוץ לריקה יש את כל העולם. להחליף "בפנים" ו"בחוץ" פעמיים מחזיר למקום (כמו $\neg\neg p\equiv p$). <b>5.2:</b> $A$ ומשלימתה מכסות יחד את כל $U$, ואין להן שום דבר משותף (כמו $p\lor\neg p\equiv T$ ו־$p\land\neg p\equiv F$).</div>
            <div class="say">${venn(['A'], e => e.A, r`$A$`)}${venn(['A'], e => !e.A, r`$\overline{A}$: כל השאר`)}</div>
            <div class="say"><b>דוגמה:</b> $U=\{1,2,3\}$, $A=\{1\}$: $\overline{A}=\{2,3\}$, $A\cup\overline{A}=\{1,2,3\}=U$, $A\cap\overline{A}=\varnothing$, $\overline{\overline{A}}=\overline{\{2,3\}}=\{1\}$.</div>
          </td></tr>
          <tr><td>6.</td><td>הפרש<div class="full">Difference</div></td><td>
            <div dir="rtl"><b>6.1</b> &nbsp;$\overline{A}=U\setminus A$, $A\setminus\varnothing=A$<br><b>6.2</b> &nbsp;$A\setminus A=\varnothing$, $\varnothing\setminus A=\varnothing$<br><b>6.3</b> &nbsp;$A\setminus B=A\cap\overline{B}$<br><b>6.4</b> &nbsp;$A\subseteq B\Leftrightarrow A\setminus B=\varnothing$<br><b>6.5</b> &nbsp;$A\cap B=\varnothing\Leftrightarrow A\setminus B=A$</div>
            <div class="say"><b>6.1:</b> המשלים הוא "כל העולם פחות $A$"; להוריד את הריקה לא מוריד כלום. <b>6.2:</b> להוריד מקבוצה את עצמה לא משאיר כלום, ומהריקה אין מה להוריד. <b>6.3, החוק החשוב:</b> להוריד את $B$ מ־$A$ זה להשאיר מ־$A$ רק את מה שמחוץ ל־$B$. כך כל הפרש הופך לחיתוך, ואיתו אפשר להמשיך בחוקים האחרים. <b>6.4:</b> אם $A$ בתוך $B$, לא נשאר מ־$A$ כלום אחרי שמורידים את $B$, ולהפך. <b>6.5:</b> אם ל־$A$ ול־$B$ אין שום דבר משותף, להוריד את $B$ לא נוגע ב־$A$.</div>
            <div class="say">${venn(AB, e => e.A && !e.B, r`$A\setminus B$`)}${venn(AB, e => !e.B, r`$\overline{B}$`)}${venn(AB, e => e.A && !e.B, r`$A\cap\overline{B}$: אותו אזור`)}${venn(AB, () => false, r`6.4: $A\setminus B=\varnothing$`, true)}</div>
            <div class="say"><b>דוגמה:</b> $U=\{1,2,3,4\}$, $A=\{1,2\}$, $B=\{2,3\}$: $A\setminus B=\{1\}$, וגם $A\cap\overline{B}=\{1,2\}\cap\{1,4\}=\{1\}$.</div>
          </td></tr>
          <tr><td>7.</td><td>דה־מורגן<div class="full">De Morgan's laws</div></td><td>
            <div dir="rtl"><b>7.1</b> &nbsp;$\overline{A\cup B}=\overline{A}\cap\overline{B}$<br><b>7.2</b> &nbsp;$\overline{A\cap B}=\overline{A}\cup\overline{B}$</div>
            <div class="say"><b>7.1:</b> להיות <b>מחוץ לאיחוד</b> זה להיות לא ב־$A$ <b>וגם</b> לא ב־$B$. <b>7.2:</b> להיות <b>מחוץ לחיתוך</b> זה להיות לא באחת מהן <b>לפחות</b>. בדיוק כמו D.M בלוגיקה: המשלים נכנס לסוגריים והופך $\cup$ ל־$\cap$ ולהפך.</div>
            <div class="say">${venn(AB, e => !(e.A || e.B), r`7.1: $\overline{A\cup B}=\overline{A}\cap\overline{B}$`)}${venn(AB, e => !(e.A && e.B), r`7.2: $\overline{A\cap B}=\overline{A}\cup\overline{B}$`)}</div>
            <div class="say"><b>דוגמה:</b> $U=\{1,2,3,4\}$, $A=\{1,2\}$, $B=\{2,3\}$: $\overline{A\cup B}=\overline{\{1,2,3\}}=\{4\}$, וגם $\overline{A}\cap\overline{B}=\{3,4\}\cap\{1,4\}=\{4\}$.</div>
          </td></tr>
          <tr><td>8.</td><td>הפרש סימטרי<div class="full">Symmetric difference</div></td><td>
            <div dir="rtl"><b>8.1</b> &nbsp;$A\Delta B=(A\setminus B)\cup(B\setminus A)=(A\cup B)\setminus(A\cap B)$<br><b>8.2</b> &nbsp;$A\Delta B=B\Delta A$, $A\Delta(B\Delta C)=(A\Delta B)\Delta C$<br><b>8.3</b> &nbsp;$A\Delta\varnothing=A$, $A\Delta A=\varnothing$</div>
            <div class="say"><b>8.1:</b> "באחת בדיוק" כתוב בשתי דרכים: שני ה"ירחים", או האיחוד בלי האמצע (סעיף 1). <b>8.2:</b> הסדר והסוגריים לא משנים, כמו ב־$\oplus$. <b>8.3:</b> מול הריקה, כל איבר של $A$ נמצא "באחת בדיוק"; מול עצמה, אף איבר לא נמצא באחת בלבד.</div>
            <div class="say">${venn(AB, e => e.A !== e.B, r`$A\Delta B$`)}</div>
            <div class="say"><b>דוגמה:</b> $\{1,2\}\Delta\{2,3\}=\{1,3\}=\{2,3\}\Delta\{1,2\}$; &nbsp; $\{1,2\}\Delta\{1,2\}=\varnothing$.</div>
          </td></tr>
        </table>
        <h4>איפה משתמשים במה</h4>
        <p>בהוכחה בחוקים (סעיף הבא) הסדר הוא כמעט תמיד: <b>6.3</b> כדי להיפטר מכל $\setminus$; <b>7.1–7.2</b> ו־<b>5.1</b> כדי להכניס משלימים פנימה עד שהם יושבים על קבוצה בודדת; <b>3.1–3.2</b> (עם החילוף <b>1.2</b>, <b>2.2</b>) כדי לפתוח סוגריים; ובסוף <b>5.2</b>, <b>2.1</b>, <b>1.1</b> ו־<b>4</b> כדי לצמצם. בשיעורי הבית: תרגיל 5א משתמש ב־6.3, 7.2 ו־3.1; תרגיל 5ג ב־7.2, 5.1, 3.2, 5.2 ו־1.1; ותרגיל 1 (III) ב־8.1.</p>
        <h4>עקרון הדואליות (מהחוברת, עמ' 97)</h4>
        <p>הזוגות בכל שורה בטבלה הם "דואליים": מחליפים $\cup\leftrightarrow\cap$ ו־$U\leftrightarrow\varnothing$. למשל $A\cup(A\cap B)=A\ \leftrightarrow\ A\cap(A\cup B)=A$, &nbsp; $\overline{A\cup B}=\overline{A}\cap\overline{B}\ \leftrightarrow\ \overline{A\cap B}=\overline{A}\cup\overline{B}$, &nbsp; $A\cup\overline{A}=U\ \leftrightarrow\ A\cap\overline{A}=\varnothing$.</p>
      `,
    },
    {
      id: 'L6.s8',
      page: 13,
      title: r`הוכחה או הפרכה של זהות: שלוש דרכים`,
      takeaway: r`
        <div class="stmt"><div class="k">א. טבלת שייכות</div><p>בונים עמודה לכל צד (ועמודות עזר בדרך). אם שתי העמודות <b>זהות</b> בכל השורות, הזהות נכונה. שורה שבה הן שונות נותנת דוגמה נגדית (סעיף 9).</p></div>
        <div class="stmt"><div class="k">ב. לפי ההגדרה, איבר איבר</div><p>"יהי $x\in U$ כלשהו", ומראים $x\in$ צד שמאל $\Leftrightarrow\dots\Leftrightarrow x\in$ צד ימין. כל מעבר: הגדרת פעולה ($\cup$ הוא $\lor$, $\cap$ הוא $\land$, $\setminus$ הוא "וגם לא") או חוק של לוגיקה (D.M, פילוג, חילוף), עם שם המעבר.</p></div>
        <div class="stmt"><div class="k">ג. בחוקי תורת הקבוצות ("הוכחה אלגברית")</div><p>מפשטים כל צד לחוד בחוקים (6.3, דה־מורגן, פילוג…) עד שמגיעים לאותו ביטוי, וכותבים ליד כל שוויון את מספר החוק.</p></div>
        <div class="stmt"><div class="k">ציור Venn</div><p>עוזר לנחש אם הזהות נכונה, אבל <b>הוא לא הוכחה</b>.</p></div>
      `,
      body: r`
        <p>שלוש הדרכים, על חוק דה־מורגן $\overline{A\cup B}=\overline{A}\cap\overline{B}$ (החוברת מוכיחה אותו כך בעמ' 99).</p>
        <h4>א. בטבלת שייכות</h4>
        ${setTable(AB, [[r`\overline{A}`, e => !e.A], [r`\overline{B}`, e => !e.B], [r`A\cup B`, e => e.A || e.B], [r`\overline{A\cup B}`, e => !(e.A || e.B)], [r`\overline{A}\cap\overline{B}`, e => !e.A && !e.B]])}
        <p>שתי העמודות האחרונות זהות, ולכן הטענה נכונה. $\square$</p>
        <h4>ב. לפי ההגדרה, איבר איבר</h4>
        <p>תהיינה $A$, $B$ קבוצות כלשהן החלקיות ל־$U$. צריך להוכיח $\forall x:x\in\overline{A\cup B}\leftrightarrow x\in\overline{A}\cap\overline{B}$. יהי $x\in U$ כלשהו:</p>
        $$\begin{aligned}x\in\overline{A\cup B}&\overset{\text{הגדרת משלים}}{\Longleftrightarrow}x\notin A\cup B\Longleftrightarrow\neg(x\in A\cup B)\overset{\text{הגדרת }\cup}{\Longleftrightarrow}\neg(x\in A\lor x\in B)\\&\overset{D.M}{\Longleftrightarrow}x\notin A\land x\notin B\overset{\text{הגדרת משלים}}{\Longleftrightarrow}x\in\overline{A}\land x\in\overline{B}\overset{\text{הגדרת }\cap}{\Longleftrightarrow}x\in\overline{A}\cap\overline{B}\qquad\square\end{aligned}$$
        <h4>ג. בחוקים (דוגמה לא מהמחברת)</h4>
        <p>את דה־מורגן עצמו אי אפשר להוכיח בחוקים (הוא אחד מהם), אז הנה הדרך על זהות אחרת, $A\setminus(A\setminus B)=A\cap B$:</p>
        $$\begin{aligned}A\setminus(A\setminus B)&\overset{6.3}{=}A\cap\overline{A\cap\overline{B}}\overset{7.2}{=}A\cap(\overline{A}\cup\overline{\overline{B}})\overset{5.1}{=}A\cap(\overline{A}\cup B)\\&\overset{3.1,\ 2.2}{=}(A\cap\overline{A})\cup(A\cap B)\overset{5.2}{=}\varnothing\cup(A\cap B)\overset{1.1,\ 1.2}{=}A\cap B\qquad\square\end{aligned}$$
        <h4>ציור: עזרה, לא הוכחה</h4>
        ${row(venn(AB, e => !(e.A || e.B), r`$\overline{A\cup B}$`), venn(AB, e => !e.A && !e.B, r`$\overline{A}\cap\overline{B}$`))}
        <p>במחברת התרגיל "הוכח או הפרך $A\setminus(B\cup C)=(A\setminus B)\cap(A\setminus C)$" נפתר בכל שלוש הדרכים, ובשיעורי הבית תרגיל 5 בעמ' 115 ("ללא טבלת אמת"): נסו אותם למטה.</p>
      `,
      practice: ['E20601', 'E7007', 'E7008'],
    },
    {
      id: 'L6.s9',
      page: 15,
      title: r`טענות "אם ורק אם" ו"אם… אז" על קבוצות (מהחוברת)`,
      takeaway: r`
        <div class="stmt"><div class="k">זו לא זהות</div><p>טענה כמו $A\cup B=A\cap B\leftrightarrow A=B$ היא <b>פסוק</b> שמחבר שני פסוקים על קבוצות ($p$: "$A\cup B=A\cap B$", $q$: "$A=B$"), ולא שוויון בין שתי קבוצות. (הסעיף הזה מהחוברת, עמ' 100–102; הוא לא במחברת, ותרגיל 3 בשיעורי הבית צריך אותו.)</p></div>
        <div class="stmt"><div class="k">בטבלת אמת מעורבת</div><p>בונים עמודות 1/0 לביטויים, ובכל שורה ממלאים $T/F$ לכל פסוק: $X=Y$ הוא $T$ אם בשורה הערכים שווים, $X\subseteq Y$ הוא $F$ רק כש־$X$ הוא 1 ו־$Y$ הוא 0, $X=\varnothing$ הוא $T$ כש־$X$ הוא 0. ל־$\leftrightarrow$: עמודות $p$ ו־$q$ זהות. ל־$\rightarrow$: $p\to q$ (או $p\land q\to r$) הוא $T$ בכל השורות.</p></div>
        <div class="stmt"><div class="k">שורה שנכשלת היא דוגמה נגדית</div><p>אם בשורה אחת הטענה $F$, לוקחים $U=\{1\}$ ושמים את $1$ בדיוק בקבוצות שבהן בשורה הזו יש 1 (השאר $\varnothing$). עם איבר אחד, ערכי הפסוקים הם בדיוק אלה שבשורה, ולכן זו דוגמה נגדית. (ההסבר הזה שלנו, לא מהחוברת.)</p></div>
        <div class="stmt"><div class="k">בלי טבלה: שני כיוונים</div><p>ל־$\leftrightarrow$ מספיק להוכיח כל כיוון לחוד. בכל כיוון: "נתון: …, צ"ל: …", ואז איבר איבר או בחוקים. כשהנתון הוא שוויון ($A=B$) אפשר פשוט <b>להציב</b>. להפרכה מספיקה דוגמה נגדית אחת, בקבוצות קטנות.</p></div>
      `,
      body: r`
        <h4>טענה (החוברת, עמ' 100): $\forall A,B:A\cup B=A\cap B\leftrightarrow A=B$</h4>
        <p><b>בטבלה מעורבת:</b></p>
        ${setTable(AB, [[r`A\cup B`, e => e.A || e.B], [r`A\cap B`, e => e.A && e.B], [r`A\cup B=A\cap B\ (p)`, e => (e.A || e.B) === (e.A && e.B), 'tf'], [r`A=B\ (q)`, e => e.A === e.B, 'tf']])}
        <p>עמודות $p$ ו־$q$ זהות, ולכן הפסוקים שקולים והטענה נכונה. $\square$</p>
        <p><b>בשני כיוונים (עמ' 101):</b> $\Leftarrow$: נתון $A=B$; מציבים $A:=B$ ומקבלים $A\cup B=B\cup B=B$ ו־$A\cap B=B\cap B=B$, ולכן $A\cup B=A\cap B$. &nbsp; $\Rightarrow$: נתון $A\cup B=A\cap B$, וצ"ל $\forall x:(x\in A\to x\in B)\land(x\in B\to x\in A)$. יהי $x\in U$ כלשהו:</p>
        $$x\in A\overset{Addition}{\Longrightarrow}x\in A\lor x\in B\overset{\text{הגדרת }\cup}{\Longrightarrow}x\in A\cup B\overset{A\cup B=A\cap B}{\Longrightarrow}x\in A\cap B\overset{\text{הגדרת }\cap}{\Longrightarrow}x\in A\land x\in B\overset{Simp.}{\Longrightarrow}x\in B$$
        <p>והכיוון $x\in B\Rightarrow x\in A$ באותה דרך, עם החילוף של $\cup$. $\square$</p>
        <h4>הפרכה מתוך שורה (דוגמה לא מהמחברת): $\forall A,B:A\cup B=B\to A=B$</h4>
        ${setTable(AB, [[r`A\cup B`, e => e.A || e.B], [r`A\cup B=B\ (p)`, e => (e.A || e.B) === e.B, 'tf'], [r`A=B\ (q)`, e => e.A === e.B, 'tf'], [r`p\to q`, e => !((e.A || e.B) === e.B) || e.A === e.B, 'tf']])}
        <p>בשורה $A=0$, $B=1$ הטענה $F$. לכן $U=\{1\}$, $A=\varnothing$, $B=\{1\}$: $A\cup B=\{1\}=B$, אבל $A\ne B$. הטענה לא נכונה (נכון רק $A\cup B=B\to A\subseteq B$).</p>
        <p>תרגיל 3 בעמ' 115 בשיעורי הבית בנוי כך, עם המגבלה שליד כל סעיף ("באמצעות טבלת אמת", "ללא"): נסו אותו למטה.</p>
      `,
      practice: ['E7004', 'E7005', 'E7006'],
    },
  ],
  techniques: [
    { id: 'L6.ops', section: 'L6.s1', title: r`הפעולות כקשרים לוגיים`, rule: r`$x\in A\cup B\Leftrightarrow x\in A\lor x\in B$; $x\in A\cap B\Leftrightarrow x\in A\land x\in B$; $x\in A\setminus B\Leftrightarrow x\in A\land x\notin B$; $x\in A\Delta B\Leftrightarrow x\in A\oplus x\in B$.` },
    { id: 'L6.member-table', section: 'L6.s2', title: r`טבלת שייכות`, rule: r`1 = שייך, 0 = לא שייך; שורה לכל סוג איבר (4 עם שתי קבוצות, 8 עם שלוש). עמודות זהות בכל השורות פירושן קבוצות שוות.` },
    { id: 'L6.mixed-table', section: 'L6.s3', title: r`טבלה מעורבת: $\subseteq$ ו־$=$ בשורה`, rule: r`בכל שורה: $X\subseteq Y$ הוא $F$ רק כש־$X=1$ ו־$Y=0$; $X=Y$ הוא $T$ כשהערכים שווים; $X=\varnothing$ הוא $T$ כש־$X=0$.` },
    { id: 'L6.complement', section: 'L6.s4', title: r`משלים מתוך $U$`, rule: r`$\overline{A}=U\setminus A$: עוברים על $U$ ומשאירים את מי שלא ב־$A$. קבוצה שמוגדרת בתנאי מכילה רק איברים של $U$.` },
    { id: 'L6.intervals', section: 'L6.s5', title: r`קטעים וקרניים`, rule: r`$[\ ]$: הקצה שייך, $(\ )$: לא שייך; ליד $\pm\infty$ תמיד סוגר עגול.` },
    { id: 'L6.interval-ops', section: 'L6.s6', title: r`פעולות על קטעים: ציור וקצוות`, rule: r`משרטטים את שני הקטעים זה מעל זה וקוראים את התוצאה. כל קצה בודקים לחוד לפי הגדרת הפעולה; בהפרש ובמשלים קצה סגור הופך לפתוח ולהפך.` },
    { id: 'L6.laws', section: 'L6.s7', title: r`הוכחה בחוקי תורת הקבוצות`, rule: r`6.3 כדי להיפטר מ־$\setminus$; 7.1–7.2 ו־5.1 כדי להכניס משלימים פנימה; 3.1–3.2 (עם 1.2, 2.2) כדי לפתוח סוגריים; 5.2, 2.1, 1.1, 4 כדי לצמצם. מספר החוק ליד כל שוויון.` },
    { id: 'L6.elementwise', section: 'L6.s8', title: r`הוכחה איבר איבר`, rule: r`"יהי $x\in U$ כלשהו", ואז שרשרת $\Leftrightarrow$ (או $\Rightarrow$ להכלה) מצד אחד לשני: הגדרת הפעולות וחוקי הלוגיקה (D.M, פילוג, חילוף), עם שם כל מעבר.` },
    { id: 'L6.two-directions', section: 'L6.s9', title: r`טענת $\leftrightarrow$: שני כיוונים`, rule: r`מוכיחים $\Rightarrow$ ו־$\Leftarrow$ לחוד: "נתון … צ"ל …". נתון שוויון מציבים; נתון הכלה משתמשים בה על איבר.` },
    { id: 'L6.row-counterexample', section: 'L6.s9', title: r`דוגמה נגדית משורה בטבלה`, rule: r`שורה שבה הטענה $F$: $U=\{1\}$, וכל קבוצה היא $\{1\}$ אם בשורה יש לה 1, אחרת $\varnothing$. בלי טבלה: מנסים קבוצות קטנות כמו $\varnothing$, $\{1\}$, $\{2\}$.` },
  ],
};

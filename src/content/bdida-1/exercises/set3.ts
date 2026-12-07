import type { ExerciseGroup } from '../../types';
import { CH1A, r, st, sol, ex, truthTable, imp } from './_shared';

/*
 * Booklet chapter 1a, "תחשיב הפסוקים - תרגיל בית מס' 3" (printed = PDF 36), all of it, assigned at lesson 3. Every argument's
 * validity was checked by truth table and agrees with "פתרונות נבחרים לתרגיל בית מספר 3". Ids: E2000–E2999, G200–G299.
 */

const Q2 = r`<p>הוכיחו או הפריכו את <b>תקפות הטיעון</b>, <u>שלא באמצעות טבלת אמת ובלי רזולוציה</u>:</p>`;
const Q5 = r`<p>הוכיחו, <u>שלא באמצעות טבלת אמת</u>, שהפסוק הוא טאוטולוגיה:</p>`;
const Q6 = r`<p>הסיקו על סמך <b>רזולוציה</b>, $(p\lor q)\land(\neg p\lor r)\Rightarrow q\lor r$, שהפסוק הוא טאוטולוגיה:</p>`;

export const set3: ExerciseGroup[] = [
  {
    id: 'G200', lesson: 'L3', homework: 'L3', title: 'תרגיל בית 3, שאלה 1: כללי היסק בטבלת אמת', pdf: CH1A, page: 36,
    ex: [
      ex('E2000', '1א', r`<p>הוכיחו את נכונות (נאותות) <b>כלל ההיסק</b> באמצעות טבלת אמת: $(p\lor q)\land\neg p\Rightarrow q$</p>`, sol('E2000', 'L3', r`בשורה היחידה שבה ההנחה $T$ ($p=F,q=T$) גם $q=T$, ולכן הכלל תקף (D.S).`, [
        st(r`לפי המשפט מספיק להראות ש־$(p\lor q)\land\neg p\to q$ טאוטולוגיה, או לבדוק רק את השורות שבהן ההנחה $T$.`, ['L3.valid-iff-taut']),
        st(r`ההנחה $T$ רק ב־$p=F,q=T$, ושם המסקנה $q=T$. עמודת הגרירה כולה $T$.`, ['L1.truth-table']),
      ], [truthTable(['p', 'q'], [[r`p\lor q`, e => e.p || e.q], [r`(p\lor q)\land\neg p`, e => (e.p || e.q) && !e.p], [r`(p\lor q)\land\neg p\to q`, e => imp((e.p || e.q) && !e.p, e.q)]]), r`העמודה האחרונה כולה $T\Rightarrow$ הכלל תקף`])),
      ex('E2001', '1ב', r`<p>הוכיחו את נכונות (נאותות) <b>כלל ההיסק</b> באמצעות טבלת אמת: $(p\lor q)\land(\neg p\lor r)\Rightarrow q\lor r$</p>`, sol('E2001', 'L3', r`עמודת $(p\lor q)\land(\neg p\lor r)\to q\lor r$ כולה $T$, ולכן הכלל (רזולוציה) תקף.`, [
        st(r`3 אטומים, 8 שורות. מספיק להראות שהגרירה טאוטולוגיה.`, ['L3.valid-iff-taut', 'L1.truth-table']),
        st(r`ההנחה $T$ בשורות $TTT$, $TFT$, $FTT$, $FTF$, ובכולן $q\lor r=T$.`, ['L1.truth-table']),
      ], [truthTable(['p', 'q', 'r'], [[r`(1)=(p\lor q)\land(\neg p\lor r)`, e => (e.p || e.q) && (!e.p || e.r)], [r`(2)=q\lor r`, e => e.q || e.r], [r`(1)\to(2)`, e => imp((e.p || e.q) && (!e.p || e.r), e.q || e.r)]]), r`העמודה האחרונה כולה $T\Rightarrow$ הכלל תקף`])),
    ],
  },
  {
    id: 'G201', lesson: 'L3', homework: 'L3', title: 'תרגיל בית 3, שאלה 2: תקפות טיעונים בלי טבלה ובלי רזולוציה', pdf: CH1A, page: 36,
    ex: [
      ex('E2002', '2א', r`${Q2}<p>$p\to q\Rightarrow p$</p>`, sol('E2002', 'L3', r`אינו תקף: עבור $p=F,\ q=F$ ההנחה $T$ והמסקנה $F$.`, [
        st(r`מניחים שהמסקנה $F$: $p=F$. ההנחה היא $F\to q\equiv T$ בכל ערך של $q$.`, ['L3.assume-false']),
        st(r`מצאנו הנחה $T$ ומסקנה $F$ (למשל $q=F$): דוגמה נגדית.`, ['L3.assume-false']),
      ], [r`$p=F$: $F\to q\equiv T$, מסקנה $F$`, r`$p=q=F$ דוגמה נגדית $\Rightarrow$ אינו תקף`])),
      ex('E2003', '2ב', r`${Q2}<p>$p\leftrightarrow q\Rightarrow p\lor\neg q$</p>`, sol('E2003', 'L3', r`תקף`, [
        st(r`מפרקים את $\leftrightarrow$ ולוקחים חצי ב־Simplification: $(p\to q)\land(q\to p)\Rightarrow q\to p$.`, ['L3.rules', 'H.biimpl', 'H.simp']),
        st(r`$q\to p\equiv\neg q\lor p\equiv p\lor\neg q$.`, ['H.impl', 'H.commut']),
      ], [r`$p\leftrightarrow q\equiv(p\to q)\land(q\to p)\overset{Simp.}{\Rightarrow}q\to p\equiv\neg q\lor p\equiv p\lor\neg q$`])),
      ex('E2004', '2ג', r`${Q2}<p>$(p\to(q\to r))\land q\Rightarrow p\to r$</p>`, sol('E2004', 'L3', r`תקף`, [
        st(r`מבטלים גרירות: $(\neg p\lor\neg q\lor r)\land q$.`, ['L3.rules', 'H.impl']),
        st(r`מפלגים: $((\neg p\lor r)\land q)\lor(\neg q\land q)\equiv(\neg p\lor r)\land q$.`, ['H.distrib', 'H.contra', 'H.identity']),
        st(r`Simplification: $\Rightarrow\neg p\lor r\equiv p\to r$.`, ['H.simp', 'H.impl']),
      ], [r`$(\neg p\lor\neg q\lor r)\land q\equiv((\neg p\lor r)\land q)\lor(\neg q\land q)$`, r`$\equiv(\neg p\lor r)\land q\overset{Simp.}{\Rightarrow}\neg p\lor r\equiv p\to r$`])),
      ex('E2005', '2ד', r`${Q2}<p>$(p\to q)\land(\neg p\to r)\land(\neg r\lor s)\Rightarrow q\lor s$</p>`, sol('E2005', 'L3', r`תקף`, [
        st(r`זה הטיעון של שקף 11 בהרצאה. בשלילה: נניח $q=s=F$ וכל ההנחות $T$.`, ['L3.assume-false']),
        st(r`$\neg r\lor F\equiv T$ מחייב $r=F$; $\neg p\to F\equiv T$ מחייב $p=T$; ואז $p\to q\equiv T\to F\equiv F$: סתירה. לכן הטיעון תקף.`, ['L3.assume-false', 'L1.connectives']),
      ], [r`נניח $q\lor s\equiv F$: $q=s=F$`, r`$\neg r\lor F\equiv T\Rightarrow r=F$`, r`$\neg p\to F\equiv T\Rightarrow p=T$`, r`$p\to q\equiv T\to F\equiv F$: סתירה $\Rightarrow$ תקף`])),
      ex('E2006', '2ה', r`${Q2}<p>$(q\land\neg s)\land((p\lor q)\to r)\land(r\to(s\lor t))\Rightarrow t$</p>`, sol('E2006', 'L3', r`תקף`, [
        st(r`H.S על שתי הגרירות: $(p\lor q)\to(s\lor t)$.`, ['L3.rules', 'H.hs']),
        st(r`מ־$q$ ב־Addition: $p\lor q$, ואז M.P: $s\lor t$.`, ['H.simp', 'H.add', 'H.mp']),
        st(r`עם $\neg s$, ב־D.S: $t$.`, ['H.ds']),
      ], [r`$\overset{H.S}{\Rightarrow}(q\land\neg s)\land((p\lor q)\to(s\lor t))$`, r`$\overset{Add.}{\Rightarrow}\neg s\land(p\lor q)\land((p\lor q)\to(s\lor t))$`, r`$\overset{M.P}{\Rightarrow}\neg s\land(s\lor t)\overset{D.S}{\Rightarrow}t$`])),
    ],
  },
  {
    id: 'G202', lesson: 'L3', homework: 'L3', title: 'תרגיל בית 3, שאלה 3: אותם טיעונים ברזולוציה', pdf: CH1A, page: 36,
    ex: [
      ex('E2007', '3 (2ד)', r`<p>השתמשו ב<b>רזולוציה</b> כדי להוכיח או להפריך את הטיעון של שאלה 2ד: $(p\to q)\land(\neg p\to r)\land(\neg r\lor s)\Rightarrow q\lor s$</p>`, sol('E2007', 'L3', r`תקף`, [
        st(r`ל־CNF: $(\neg p\lor q)\land(p\lor r)\land(\neg r\lor s)$.`, ['L3.resolution', 'H.impl', 'H.double-neg']),
        st(r`רזולוציה על $p$: $(q\lor r)\land(\neg r\lor s)$; ועל $r$: $q\lor s$.`, ['L3.resolution', 'H.res']),
      ], [r`$(\neg p\lor q)\land(p\lor r)\land(\neg r\lor s)$`, r`$\overset{Res.}{\Rightarrow}(q\lor r)\land(\neg r\lor s)\overset{Res.}{\Rightarrow}q\lor s$`])),
      ex('E2008', '3 (2ה)', r`<p>השתמשו ב<b>רזולוציה</b> כדי להוכיח או להפריך את הטיעון של שאלה 2ה: $(q\land\neg s)\land((p\lor q)\to r)\land(r\to(s\lor t))\Rightarrow t$</p>`, sol('E2008', 'L3', r`תקף`, [
        st(r`ל־CNF: $q\land\neg s\land(\neg(p\lor q)\lor r)\land(\neg r\lor s\lor t)$.`, ['L3.resolution', 'H.impl']),
        st(r`רזולוציה על $r$: $q\land\neg s\land(\neg(p\lor q)\lor s\lor t)$.`, ['L3.resolution', 'H.res']),
        st(r`רזולוציה על $s$ עם $\neg s$ (כ־$\neg s\lor F$): $q\land(\neg(p\lor q)\lor t)$.`, ['H.res', 'H.identity'], r`פסוקית בודדת $\neg s$ היא $\neg s\lor F$, ולכן הרזולוציה משאירה $F\lor\dots$`),
        st(r`דה־מורגן ורזולוציה על $q$: $q\land((\neg p\land\neg q)\lor t)\equiv q\land(\neg p\lor t)\land(\neg q\lor t)\Rightarrow t$ (רזולוציה של $q$ עם $\neg q\lor t$).`, ['H.dm', 'H.distrib', 'H.res', 'H.simp']),
      ], [r`$q\land\neg s\land(\neg(p\lor q)\lor r)\land(\neg r\lor s\lor t)$`, r`$\overset{Res.}{\Rightarrow}q\land\neg s\land(\neg(p\lor q)\lor s\lor t)\overset{Res.}{\Rightarrow}q\land(\neg(p\lor q)\lor t)$`, r`$\equiv q\land(\neg p\lor t)\land(\neg q\lor t)\overset{Res.}{\Rightarrow}t$`])),
    ],
  },
  {
    id: 'G203', lesson: 'L3', homework: 'L3', title: 'תרגיל בית 3, שאלה 4: הבריכה והפיצה', pdf: CH1A, page: 36,
    ex: [
      ex('E2009', '4', r`<p>הוכיחו את תקפות הטיעון, <u>שלא באמצעות טבלת אמת</u>: "קפצתי לבריכה ואכלתי פיצה. אקפוץ לבריכה, רק אם היא מלאה במים. אם לא שילמתי את היטל הבצורת, הבריכה אינה מלאה במים. לכן, שילמתי את היטל הבצורת."</p>`, sol('E2009', 'L3', r`תקף: $(p\land q)\land(p\to r)\land(\neg s\to\neg r)\Rightarrow s$`, [
        st(r`$p$: קפצתי לבריכה, $q$: אכלתי פיצה, $r$: הבריכה מלאה במים, $s$: שילמתי את היטל הבצורת.`, ['L1.formalize']),
        st(r`"אקפוץ, <b>רק אם</b> היא מלאה" הוא "אם אקפוץ אז היא מלאה": $p\to r$ (התנאי ההכרחי הוא התוצאה).`, ['L1.formalize'], r`"$A$ רק אם $B$" אומר ש־$B$ הכרחי ל־$A$, כלומר $A\to B$.`),
        st(r`M.P מ־$p$ ו־$p\to r$: $r$. M.T מ־$r$ ו־$\neg s\to\neg r$: $\neg\neg s\equiv s$.`, ['L3.rules', 'H.simp', 'H.mp', 'H.mt', 'H.double-neg']),
      ], [r`$(p\land q)\land(p\to r)\land(\neg s\to\neg r)\Rightarrow s$`, r`$\overset{M.P}{\Rightarrow}q\land r\land(\neg s\to\neg r)$`, r`$\overset{M.T}{\Rightarrow}q\land\neg\neg s\equiv q\land s\overset{Simp.}{\Rightarrow}s$`])),
    ],
  },
  {
    id: 'G204', lesson: 'L3', homework: 'L3', title: 'תרגיל בית 3, שאלה 5: טאוטולוגיות דרך תקפות', pdf: CH1A, page: 36,
    ex: [
      ex('E2010', '5א', r`${Q5}<p>$(p\oplus q)\land r\land(q\leftrightarrow r)\to\neg p$</p>`, sol('E2010', 'L3', r`טאוטולוגיה`, [
        st(r`לפי המשפט מספיק להראות שהטיעון $(p\oplus q)\land r\land(q\leftrightarrow r)\Rightarrow\neg p$ תקף.`, ['L3.valid-iff-taut']),
        st(r`$r$ ו־$q\leftrightarrow r$ נותנים $q$ (לפי הגדרת $\leftrightarrow$); $p\oplus q$ ו־$q$ נותנים $\neg p$ (לפי הגדרת $\oplus$).`, ['L1.connectives', 'L3.rules'], r`זה הטיעון שהוכח בשלילה בשקף 12 של ההרצאה.`),
      ], [r`$(p\oplus q)\land(r\land(q\leftrightarrow r))\Rightarrow(p\oplus q)\land q\Rightarrow\neg p$`, r`$\Rightarrow(p\oplus q)\land r\land(q\leftrightarrow r)\to\neg p\equiv T$`])),
      ex('E2011', '5ב', r`${Q5}<p>$\neg((p\lor q)\land(\neg p\lor r))\lor q\lor r$</p>`, sol('E2011', 'L3', r`טאוטולוגיה`, [
        st(r`$\neg a\lor b\equiv a\to b$: הפסוק הוא $(p\lor q)\land(\neg p\lor r)\to q\lor r$.`, ['H.impl']),
        st(r`לפי המשפט הוא טאוטולוגיה אם"ם $(p\lor q)\land(\neg p\lor r)\Rightarrow q\lor r$, וזה כלל הרזולוציה (שאלה 1ב).`, ['L3.valid-iff-taut', 'H.res']),
      ], [r`$\neg((p\lor q)\land(\neg p\lor r))\lor(q\lor r)\equiv(p\lor q)\land(\neg p\lor r)\to q\lor r$`, r`רזולוציה תקפה $\Rightarrow\equiv T$`])),
    ],
  },
  {
    id: 'G205', lesson: 'L3', homework: 'L3', title: 'תרגיל בית 3, שאלה 6: מקרים פרטיים של רזולוציה', pdf: CH1A, page: 36,
    ex: [
      ex('E2012', '6א', r`${Q6}<p>$(p\lor q)\land(\neg p\lor q)\to q$</p>`, sol('E2012', 'L3', r`טאוטולוגיה: רזולוציה עם $r=q$`, [
        st(r`מציבים $r=q$ ברזולוציה: $(p\lor q)\land(\neg p\lor q)\Rightarrow q\lor q\equiv q$.`, ['L3.resolution', 'H.res', 'H.idempotent']),
        st(r`טיעון תקף, ולכן הגרירה טאוטולוגיה.`, ['L3.valid-iff-taut']),
      ], [r`$r:=q$: $(p\lor q)\land(\neg p\lor q)\Rightarrow q\lor q\equiv q$`, r`$\Rightarrow(p\lor q)\land(\neg p\lor q)\to q\equiv T$`])),
      ex('E2013', '6ב', r`${Q6}<p>$(p\lor q)\land\neg p\to q$</p>`, sol('E2013', 'L3', r`טאוטולוגיה: רזולוציה עם $r=F$`, [
        st(r`$\neg p\equiv\neg p\lor F$. מציבים $r=F$: $(p\lor q)\land(\neg p\lor F)\Rightarrow q\lor F\equiv q$.`, ['L3.resolution', 'H.res', 'H.identity']),
        st(r`טיעון תקף, ולכן הגרירה טאוטולוגיה (זה D.S).`, ['L3.valid-iff-taut']),
      ], [r`$r:=F$: $(p\lor q)\land(\neg p\lor F)\Rightarrow q\lor F\equiv q$`, r`$\Rightarrow(p\lor q)\land\neg p\to q\equiv T$`])),
    ],
  },
];

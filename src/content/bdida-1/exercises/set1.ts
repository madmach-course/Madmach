import type { ExerciseGroup } from '../../types';
import { CH1A, r, st, sol, ex, truthTable, imp, iff, xor } from './_shared';

/*
 * Booklet chapter 1a, "תחשיב הפסוקים - תרגיל בית מס' 1" (printed = PDF 13–15). Lesson 1 assigned 1 (א–י), 2 (א, ב), 6 (ג, ד);
 * lesson 2 assigned 3 (א, ג, ה), 4 and 8. Every question needs only lesson 1's tools (precedence, truth tables), so all groups
 * sit under L1, with `homework` naming the lesson that assigned them. Answers checked against
 * "פתרונות נבחרים לתרגיל בית מספר 1" (questions 1–4, 6ב, 8: all agree). Ids: E1–E999, G1–G99.
 */

const Q1 = r`<p>ציינו אם המשפט הוא <b>פסוק</b>, ואם כן האם הוא <b>פסוק אטומי</b> או <b>פסוק מורכב</b>. כתבו פסוק מורכב בעזרת פסוקים אטומיים וקשרים לוגיים.</p>`;
const Q2 = r`<p>קבעו את <b>ערך האמת</b> של הפסוק:</p>`;
const Q6 = r`<p>הוכיחו <b>באמצעות טבלת אמת</b> את השקילות הלוגית:</p>`;
const Q3 = r`<p>הוסיפו סוגריים לפסוק לפי <b>כללי הקדימויות</b>, וכתבו את <b>טבלת האמת</b> שלו:</p>`;
const Q8 = r`<p>שלושה גמדים, איצי, ביצי וגיצי, נחקרו במשטרה בשאלה למי מהם יש מצנפת כתומה. איצי אמר שבדיוק לאחד מחבריו (ביצי וגיצי) יש מצנפת כתומה. ביצי אמר שאם לאיצי אין מצנפת כתומה, אז לגיצי אין כזו. גיצי טען שאם איצי צודק בדבריו, אז גם ביצי צודק בדבריו. $a$: לאיצי יש מצנפת כתומה, $b$: לביצי, $c$: לגיצי; $p$, $q$, $r$: הטענות של איצי, ביצי וגיצי.</p>`;

// Question 8's three claims, as functions of an assignment.
const P8 = (e: Record<string, boolean>) => xor(e.b, e.c);
const Q8q = (e: Record<string, boolean>) => imp(!e.a, !e.c);
const R8 = (e: Record<string, boolean>) => imp(P8(e), Q8q(e));

export const set1: ExerciseGroup[] = [
  {
    id: 'G1', lesson: 'L1', homework: 'L1', title: 'תרגיל בית 1, שאלה 1: פסוק, אטומי או מורכב', pdf: CH1A, page: 13,
    ex: [
      ex('E1', '1א', r`${Q1}<p>7 הוא מספר אי־זוגי.</p>`, sol('E1', 'L1', r`פסוק מורכב: $\neg p$, כש־$p$: "7 מספר זוגי"`, [
        st(r`זהו משפט חיווי שאפשר לייחס לו $T$ או $F$, ולכן פסוק.`, ['L1.statement']),
        st(r`"אי־זוגי" הוא "לא זוגי": קשר השלילה מופיע במשפט באופן מרומז, ולכן הפסוק מורכב.`, ['L1.statement', 'L1.formalize'], r`המילית "אי" היא שלילה; האטום הוא החלק בלי השלילה.`),
        st(r`$p$: "7 מספר זוגי". ההצרנה: $\neg p$.`, ['L1.formalize']),
      ], [r`פסוק מורכב`, r`$p$: 7 מספר זוגי`, r`$\neg p$`])),
      ex('E2', '1ב', r`${Q1}<p>9 אינו מספר אי־זוגי.</p>`, sol('E2', 'L1', r`פסוק מורכב: $\neg(\neg p)$, כש־$p$: "9 מספר זוגי"`, [
        st(r`משפט חיווי עם ערך אמת: פסוק.`, ['L1.statement']),
        st(r`יש בו שתי שלילות: "אינו" ו"אי־זוגי". האטום הוא "9 מספר זוגי".`, ['L1.formalize'], r`"אינו אי־זוגי" הוא "לא (לא זוגי)".`),
        st(r`ההצרנה: $\neg(\neg p)$.`, ['L1.formalize']),
      ], [r`פסוק מורכב`, r`$p$: 9 מספר זוגי`, r`$\neg(\neg p)$`])),
      ex('E3', '1ג', r`${Q1}<p>האם זו אמת?</p>`, sol('E3', 'L1', r`אינו פסוק`, [
        st(r`זו שאלה, לא משפט חיווי, ואין לה ערך אמת. לכן אינה פסוק.`, ['L1.statement']),
      ], [r`שאלה $\Rightarrow$ אינו פסוק`])),
      ex('E4', '1ד', r`${Q1}<p>שוקי שמן וכן גם מוקי.</p>`, sol('E4', 'L1', r`פסוק מורכב: $p\land q$`, [
        st(r`משפט חיווי: פסוק. "וכן גם" הוא הקשר "וגם", ולכן מורכב.`, ['L1.statement']),
        st(r`$p$: שוקי שמן, $q$: מוקי שמן. ההצרנה: $p\land q$.`, ['L1.formalize']),
      ], [r`$p$: שוקי שמן, $q$: מוקי שמן`, r`$p\land q$`])),
      ex('E5', '1ה', r`${Q1}<p>גש הנה!</p>`, sol('E5', 'L1', r`אינו פסוק`, [
        st(r`משפט ציווי אינו משפט חיווי, ואין לו ערך אמת. לכן אינו פסוק.`, ['L1.statement']),
      ], [r`ציווי $\Rightarrow$ אינו פסוק`])),
      ex('E6', '1ו', r`${Q1}<p>סימה אמנם אינה נמוכה, אבל אינה רזה.</p>`, sol('E6', 'L1', r`פסוק מורכב: $\neg p\land\neg q$`, [
        st(r`משפט חיווי: פסוק. מופיעים בו שלילה ו"אבל".`, ['L1.statement']),
        st(r`ל"אמנם" אין משמעות לוגית, ו"אבל" הוא "וגם".`, ['L1.formalize'], r`"אבל" מוסיף ניגוד בשפה, אבל לוגית שני החלקים נטענים יחד.`),
        st(r`$p$: סימה נמוכה, $q$: סימה רזה. ההצרנה: $\neg p\land\neg q$.`, ['L1.formalize']),
      ], [r`$p$: סימה נמוכה, $q$: סימה רזה`, r`$\neg p\land\neg q$`])),
      ex('E7', '1ז', r`${Q1}<p>אם תרצו, אין זו אגדה.</p>`, sol('E7', 'L1', r`פסוק מורכב: $p\to\neg q$`, [
        st(r`משפט חיווי: פסוק. "אם… (אז)…" היא גרירה, ו"אין" שלילה.`, ['L1.statement', 'L1.formalize']),
        st(r`$p$: אתם רוצים, $q$: זו אגדה. ההצרנה: $p\to\neg q$.`, ['L1.formalize']),
      ], [r`$p$: אתם רוצים, $q$: זו אגדה`, r`$p\to\neg q$`])),
      ex('E8', '1ח', r`${Q1}<p>$x+1>1$</p>`, sol('E8', 'L1', r`אינו פסוק`, [
        st(r`לא ידוע מהו $x$ ומאיזו קבוצה הוא, ולכן אי אפשר לייחס למשפט $T$ או $F$: אינו פסוק.`, ['L1.statement'], r`עבור $x=1$ הוא אמת ועבור $x=0$ שקר: ערכו תלוי במשתנה.`),
      ], [r`ערכו תלוי ב־$x$ $\Rightarrow$ אינו פסוק`])),
      ex('E9', '1ט', r`${Q1}<p>לכל $x$ ממשי: $x^2\ge x$. (ציינו רק אם המשפט הוא פסוק.)</p>`, sol('E9', 'L1', r`פסוק`, [
        st(r`בניגוד לסעיף הקודם, כאן נאמר על אילו $x$ מדובר ("לכל $x$ ממשי"), ולכן למשפט יש ערך אמת: הוא פסוק.`, ['L1.statement'], r`המילה "לכל" הופכת את $x^2\ge x$, שאינו פסוק בפני עצמו, לפסוק. (ערכו $F$: עבור $x=\frac12$, $\frac14<\frac12$.)`),
      ], [r`"לכל $x$ ממשי" $\Rightarrow$ יש ערך אמת $\Rightarrow$ פסוק`])),
      ex('E10', '1י', r`${Q1}<p>למכונית בה נהגתי היה צבע אחיד – כחול או צהוב.</p>`, sol('E10', 'L1', r`פסוק מורכב: $p\oplus q$`, [
        st(r`משפט חיווי: פסוק.`, ['L1.statement']),
        st(r`"צבע <b>אחיד</b>, כחול או צהוב" אומר אחד מהשניים ולא שניהם: xor.`, ['L1.formalize'], r`מכונית בצבע אחיד לא יכולה להיות גם כחולה וגם צהובה.`),
        st(r`$p$: המכונית צבועה (רק) בצהוב, $q$: המכונית צבועה (רק) בכחול. ההצרנה: $p\oplus q$.`, ['L1.formalize']),
      ], [r`$p$: צהובה, $q$: כחולה`, r`$p\oplus q$`])),
    ],
  },
  {
    id: 'G2', lesson: 'L1', homework: 'L1', title: 'תרגיל בית 1, שאלה 2: ערכי אמת', pdf: CH1A, page: 13,
    ex: [
      ex('E11', '2א', r`${Q2}<p>אם $1+1=3$, אז $2+2=5$.</p>`, sol('E11', 'L1', r`$T$`, [
        st(r`התנאי $1+1=3$ שקרי, והתוצאה $2+2=5$ שקרית.`),
        st(r`גרירה שקרית רק ב־$T\to F$; כאן $F\to F\equiv T$.`, ['L1.connectives']),
      ], [r`$F\to F\equiv T$`])),
      ex('E12', '2ב', r`${Q2}<p>1 הוא מספר ראשוני אם ורק אם ל־36 יש מספר אי־זוגי של מחלקים טבעיים.</p>`, sol('E12', 'L1', r`$F$`, [
        st(r`1 אינו ראשוני: $F$.`),
        st(r`המחלקים של 36 הם $1,2,3,4,6,9,12,18,36$: תשעה, מספר אי־זוגי. $T$.`, [], r`מחלקים באים בזוגות $d,\frac{36}{d}$, חוץ מ־$6\cdot6$: לכן מספרם אי־זוגי.`),
        st(r`$\leftrightarrow$ אמת רק כשהערכים שווים: $F\leftrightarrow T\equiv F$.`, ['L1.connectives']),
      ], [r`$F\leftrightarrow T\equiv F$`])),
    ],
  },
  {
    id: 'G3', lesson: 'L1', homework: 'L1', title: 'תרגיל בית 1, שאלה 6: שקילות בטבלת אמת', pdf: CH1A, page: 14,
    ex: [
      ex('E13', '6ג', r`${Q6}<p>$p\equiv p\land(p\lor q)$</p>`, sol('E13', 'L1', r`העמודה של $p\land(p\lor q)$ זהה לעמודה של $p$, ולכן השקילות נכונה (זה חוק הבליעה).`, [
        st(r`שני אטומים: $2^2=4$ שורות. בונים עמודה ל־$p\lor q$ ואחריה ל־$p\land(p\lor q)$.`, ['L1.truth-table']),
        st(r`משווים לעמודה של $p$: $T,T,F,F$ בשתיהן.`, ['L1.truth-table']),
      ], [truthTable(['p', 'q'], [[r`p\lor q`, e => e.p || e.q], [r`p\land(p\lor q)`, e => e.p && (e.p || e.q)]]), r`העמודות של $p$ ושל $p\land(p\lor q)$ זהות $\Rightarrow p\equiv p\land(p\lor q)$`])),
      ex('E14', '6ד', r`${Q6}<p>$p\leftrightarrow q\equiv(p\to q)\land(q\to p)$</p>`, sol('E14', 'L1', r`שתי העמודות זהות ($T,F,F,T$), ולכן השקילות נכונה.`, [
        st(r`4 שורות. עמודות ל־$p\leftrightarrow q$, $p\to q$, $q\to p$ ולצירוף שלהן.`, ['L1.truth-table']),
        st(r`$p\to q$ שקרי רק ב־$TF$, $q\to p$ רק ב־$FT$, ולכן ה"וגם" שלהם אמת רק ב־$TT$ וב־$FF$, בדיוק כמו $p\leftrightarrow q$.`, ['L1.connectives']),
      ], [truthTable(['p', 'q'], [[r`p\leftrightarrow q`, e => iff(e.p, e.q)], [r`p\to q`, e => imp(e.p, e.q)], [r`q\to p`, e => imp(e.q, e.p)], [r`(p\to q)\land(q\to p)`, e => imp(e.p, e.q) && imp(e.q, e.p)]]), r`העמודה הראשונה והאחרונה זהות $\Rightarrow$ השקילות נכונה`])),
    ],
  },
  {
    id: 'G4', lesson: 'L1', homework: 'L2', title: 'תרגיל בית 1, שאלה 3: סוגריים לפי קדימויות וטבלת אמת', pdf: CH1A, page: 14,
    ex: [
      ex('E15', '3א', r`${Q3}<p>$p\land q\land r\to p$</p>`, sol('E15', 'L1', r`$((p\land q)\land r)\to p$; טאוטולוגיה (כל השורות $T$)`, [
        st(r`$\land$ קודם ל־$\to$, ושני ה־$\land$ נקראים משמאל לימין: $((p\land q)\land r)\to p$.`, ['L1.precedence']),
        st(r`3 אטומים: 8 שורות. $(p\land q)\land r$ אמת רק ב־$TTT$, ושם גם $p=T$; בכל שאר השורות התנאי $F$ והגרירה $T$.`, ['L1.truth-table', 'L1.connectives']),
      ], [r`$((p\land q)\land r)\to p$`, truthTable(['p', 'q', 'r'], [[r`p\land q`, e => e.p && e.q], [r`(p\land q)\land r`, e => e.p && e.q && e.r], [r`((p\land q)\land r)\to p`, e => imp(e.p && e.q && e.r, e.p)]])])),
      ex('E16', '3ג', r`${Q3}<p>$\neg p\lor\neg q\to\neg r\lor p$</p>`, sol('E16', 'L1', r`$((\neg p)\lor(\neg q))\to((\neg r)\lor p)$; שקרי בדיוק כש־$p=F$ ו־$r=T$ (השורות $FTT$ ו־$FFT$), ואמיתי בשאר`, [
        st(r`$\neg$ חזק מכולם, אחריו $\lor$, ואחרון $\to$: $((\neg p)\lor(\neg q))\to((\neg r)\lor p)$.`, ['L1.precedence']),
        st(r`8 שורות. הגרירה שקרית רק כשצד שמאל $T$ וצד ימין $F$: צד ימין $F$ פירושו $r=T$ ו־$p=F$, ואז $\neg p=T$ ולכן צד שמאל $T$. כלומר שקרי בדיוק כש־$p=F$ ו־$r=T$.`, ['L1.truth-table', 'L1.connectives'], r`מתחילים מהמקרה היחיד שבו גרירה נופלת, $T\to F$, ובודקים מתי הוא קורה.`),
      ], [r`$((\neg p)\lor(\neg q))\to((\neg r)\lor p)$`, truthTable(['p', 'q', 'r'], [[r`\neg p\lor\neg q`, e => !e.p || !e.q], [r`\neg r\lor p`, e => !e.r || e.p], [r`(\neg p\lor\neg q)\to(\neg r\lor p)`, e => imp(!e.p || !e.q, !e.r || e.p)]])])),
      ex('E17', '3ה', r`${Q3}<p>$(p\oplus(q\oplus p))\to p\lor p\land q$</p>`, sol('E17', 'L1', r`$(p\oplus(q\oplus p))\to(p\lor(p\land q))$; שקרי רק בשורה $p=F,\ q=T$`, [
        st(r`$\land$ לפני $\lor$, ו־$\lor$ לפני $\to$: $(p\oplus(q\oplus p))\to(p\lor(p\land q))$.`, ['L1.precedence']),
        st(r`$p\oplus(q\oplus p)$ שווה תמיד ל־$q$ (שני ה־$p$ מבטלים זה את זה), ו־$p\lor(p\land q)\equiv p$ (בליעה). לכן הפסוק מתנהג כמו $q\to p$: שקרי רק ב־$p=F,\ q=T$.`, ['L1.truth-table'], r`אפשר לראות את זה בטבלה: עמודת $p\oplus(q\oplus p)$ זהה לעמודת $q$.`),
      ], [r`$(p\oplus(q\oplus p))\to(p\lor(p\land q))$`, truthTable(['p', 'q'], [[r`q\oplus p`, e => xor(e.q, e.p)], [r`p\oplus(q\oplus p)`, e => xor(e.p, xor(e.q, e.p))], [r`p\land q`, e => e.p && e.q], [r`p\lor(p\land q)`, e => e.p || (e.p && e.q)], [r`(p\oplus(q\oplus p))\to(p\lor(p\land q))`, e => imp(xor(e.p, xor(e.q, e.p)), e.p || (e.p && e.q))]])])),
    ],
  },
  {
    id: 'G5', lesson: 'L1', homework: 'L2', title: 'תרגיל בית 1, שאלה 4: ערך אמת מנתון', pdf: CH1A, page: 14,
    ex: [
      ex('E18', '4', r`<p>אם ידוע כי <b>ערך האמת</b> של הפסוק $(p\to q)\lor r\lor s$ הוא שקר, מהו ערך האמת של הפסוק $p\leftrightarrow q\lor r\oplus s$? נמקו.</p>`, sol('E18', 'L1', r`$F$`, [
        st(r`"או" שקרי רק כשכל רכיביו שקריים: $p\to q\equiv F$, $r\equiv F$, $s\equiv F$.`, ['L1.connectives']),
        st(r`גרירה שקרית רק ב־$T\to F$: $p=T$, $q=F$.`, ['L1.connectives']),
        st(r`לפי הקדימויות $\lor$ קודם, ואחריו $\leftrightarrow$ ו־$\oplus$ משמאל לימין: $(p\leftrightarrow(q\lor r))\oplus s$.`, ['L1.precedence']),
        st(r`מציבים: $(T\leftrightarrow(F\lor F))\oplus F\equiv(T\leftrightarrow F)\oplus F\equiv F\oplus F\equiv F$.`, ['L1.connectives']),
      ], [r`$(p\to q)\lor r\lor s\equiv F\Rightarrow p\to q\equiv F,\ r\equiv s\equiv F$`, r`$p=T,\ q=F$`, r`$(p\leftrightarrow(q\lor r))\oplus s$`, r`$(T\leftrightarrow F)\oplus F\equiv F\oplus F\equiv F$`])),
    ],
  },
  {
    id: 'G6', lesson: 'L1', homework: 'L2', title: 'תרגיל בית 1, שאלה 8: הגמדים והמצנפות', pdf: CH1A, page: 15,
    ex: [
      ex('E19', '8א', r`${Q8}<p>בטאו כל אחד מהפסוקים $p$, $q$, $r$ באמצעות הפסוקים האטומיים $a$, $b$, $c$.</p>`, sol('E19', 'L1', r`$p\equiv b\oplus c$, $q\equiv\neg a\to\neg c$, $r\equiv p\to q\equiv(b\oplus c)\to(\neg a\to\neg c)$`, [
        st(r`"בדיוק לאחד מחבריו (ביצי וגיצי) יש מצנפת": אחד ולא שניהם, $p\equiv b\oplus c$.`, ['L1.formalize']),
        st(r`"אם לאיצי אין, אז לגיצי אין": $q\equiv\neg a\to\neg c$.`, ['L1.formalize']),
        st(r`"אם איצי צודק אז גם ביצי צודק": $r\equiv p\to q$.`, ['L1.formalize']),
      ], [r`$p\equiv b\oplus c$`, r`$q\equiv\neg a\to\neg c$`, r`$r\equiv p\to q\equiv(b\oplus c)\to(\neg a\to\neg c)$`])),
      ex('E20', '8ב', r`${Q8}<p>כתבו את טבלת האמת של כל אחד מהפסוקים $p$, $q$, $r$.</p>`, sol('E20', 'L1', r`הטבלה; $r$ שקרי רק בשורה $a=F,\ b=F,\ c=T$`, [
        st(r`3 אטומים: 8 שורות. $p$ אמת כש־$b\ne c$; $q$ שקרי רק כש־$\neg a=T$ ו־$\neg c=F$, כלומר $a=F,c=T$.`, ['L1.truth-table', 'L1.connectives']),
        st(r`$r=p\to q$ שקרי רק כש־$p=T$ ו־$q=F$: $a=F$, $c=T$ ו־$b\ne c$, כלומר $b=F$.`, ['L1.connectives']),
      ], [truthTable(['a', 'b', 'c'], [[r`\neg a`, e => !e.a], [r`\neg c`, e => !e.c], ['p', P8], ['q', Q8q], ['r', R8]])])),
      ex('E21', '8ג', r`${Q8}<p>חוקר המשטרה גילה כי גיצי שיקר בדבריו. האם יכול החוקר להסתייע בכך כדי לדעת <u>בוודאות</u> למי מבין השלושה יש מצנפת כתומה ולמי לא? נמקו בעזרת תחשיב הפסוקים.</p>`, sol('E21', 'L1', r`כן: לאיצי ולביצי אין מצנפת כתומה, ולגיצי יש ($a=F,\ b=F,\ c=T$).`, [
        st(r`גיצי שיקר: $r\equiv F$.`),
        st(r`בטבלה מסעיף ב' $r$ שקרי בשורה אחת בלבד, השביעית: $a=F,\ b=F,\ c=T$. לכן התשובה ודאית.`, ['L1.truth-table'], r`אילו היו כמה שורות עם $r=F$, לא היה אפשר לדעת בוודאות.`),
      ], [r`$r\equiv F$`, r`$r\equiv F$ רק בשורה $a=F,\ b=F,\ c=T$`, r`לגיצי בלבד יש מצנפת כתומה`])),
    ],
  },
];

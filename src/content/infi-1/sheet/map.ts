import type { MapTopic } from '../../types';

const r = String.raw;

/** The map: each kind of question the homework asks, the ideas that solve it in order, and its trap. Grouped by topic. */
export const map: MapTopic[] = [
  {
    title: r`פונקציות: הגדרה, תחום, תמונה, חח"ע וזוגיות`,
    rows: [
      {
        lesson: 'L1',
        ask: r`"האם ההתאמה מהווה פונקציה? נמקו!": נתונים נוסחה, תחום וטווח.`,
        ideas: ['I.unfold-definition', 'I.counterexample'],
        pitfall: r`בודקים מול התחום <b>הנתון</b>, לא מול תחום הקיום: $\tfrac{2x-1}{x+3}:\mathbb R\to\mathbb R$ אינה פונקציה, כי ל־$-3$ אין תמונה.`,
      },
      {
        lesson: 'L1',
        ask: r`"קבעו את תחום ההגדרה המרבי", או פונקציה שנתונה בלי תחום.`,
        ideas: ['I.collect-conditions', 'I.sign-chart'],
        pitfall: r`לצמצם לפני שמוצאים את התחום: $\tfrac{x^2-4}{x-2}$ מוגדרת רק ל־$x\ne2$, גם אם אחרי הצמצום יוצא $x+2$.`,
      },
      {
        lesson: 'L1',
        ask: r`"קבעו את התמונה ובדקו האם הפונקציה היא על".`,
        ideas: ['I.solve-for-x', 'I.unfold-definition', 'I.counterexample'],
        pitfall: r`לדלג על החסם של השורש: העלאה בריבוע מוסיפה ערכי $y$ שלא מתקבלים, וב־$1+\sqrt{2x^2+2}$ התמונה רק $\left[1+\sqrt2,\infty\right)$.`,
      },
      {
        lesson: 'L1',
        ask: r`"בדקו האם הפונקציה חד־חד־ערכית", או "הגדירו תחום שבו היא חח"ע".`,
        ideas: ['I.assume-equal', 'I.counterexample', 'I.read-graph'],
        pitfall: r`דוגמה נגדית עם נקודה מחוץ לתחום לא שווה כלום: ב־$x^2+2x-3$ על $x\ge-2$ בוחרים $f(0)=f(-2)$, ולא $f(1)=f(-3)$.`,
      },
      {
        lesson: 'L1',
        ask: r`"בדקו זוגיות": זוגית, אי־זוגית או לא ניתנת לאפיון.`,
        ideas: ['I.unfold-definition', 'I.counterexample'],
        pitfall: r`לשכוח את התחום: $\sqrt[4]x+1$ מוגדרת רק ל־$x\ge0$, ולכן לא ניתנת לאפיון בלי להציב כלום.`,
      },
      {
        lesson: 'L1',
        ask: r`"שרטטו את הפונקציה, קבעו תחום ותמונה ובדקו חח"ע", כשיש בנוסחה ערך מוחלט או כשהיא נתונה בענפים.`,
        ideas: ['I.split-cases', 'I.transform-graph', 'I.read-graph'],
        pitfall: r`שיקוף של החלק השלילי עובד רק כשכל הנוסחה בתוך הערך המוחלט. ב־$|x^2-2x|+x+4$ מפרקים לענפים ומוסיפים $x+4$ לכל ענף.`,
      },
      {
        lesson: 'L1',
        ask: r`"שרטטו את הגרף בעזרת הזזה, שיקוף, כיווץ ומתיחה של פונקציה אלמנטרית" (נלמד בתירגול).`,
        ideas: ['I.transform-graph'],
        pitfall: r`$x-3$ בפנים הוא הזזה <b>ימינה</b>: $\sqrt{-x+3}=\sqrt{-(x-3)}$ זה $\sqrt{-x}$ מוזזת ימינה ב־3.`,
      },
    ],
  },
  {
    title: r`אי־שוויונים, ערך מוחלט וערך שלם`,
    rows: [
      {
        lesson: 'L1',
        ask: r`"פתרו" אי־שוויון של מכפלה או שבר של פולינומים ($>0$, $\le0$…).`,
        ideas: ['I.sign-chart'],
        pitfall: r`לכפול במכנה: במקום שבו הוא שלילי הכיוון מתהפך. עוברים למכפלה במקום לכפול.`,
      },
      {
        lesson: 'L1',
        ask: r`"פתרו" משוואה או אי־שוויון עם $|\ \cdot\ |$.`,
        ideas: ['I.split-cases', 'I.double-inequality'],
        pitfall: r`בחלוקה לקטעים לשכוח לחתוך את הפתרון עם הקטע: בכל קטע נכנס רק מה שגם בתוכו.`,
      },
      {
        lesson: 'L1',
        ask: r`"פתרו" כשמופיע ערך שלם: $[E]=n$, $[x]^2=4$, $2\left[\tfrac x2\right]=[x]$.`,
        ideas: ['I.double-inequality', 'I.split-cases'],
        pitfall: r`בצד השלילי הקטע מתחיל במספר עצמו: $[x]=-2\iff-2\le x<-1$, כי $[-2.5]=-3$.`,
      },
      {
        lesson: 'L1',
        ask: r`"הוכיחו שלכל $a,b$…" אי־שוויון, או טענה על $\max$, $\min$ או $|\cdot|$.`,
        ideas: ['I.from-end', 'I.split-cases'],
        pitfall: r`להגיש את הטיוטה כהוכחה: "מהטענה הגענו לדבר נכון" לא מוכיח, אלא אם כל שלב הוא "אם ורק אם". כותבים מחדש מהדבר הנכון אל הטענה.`,
      },
      {
        lesson: 'L1',
        ask: r`"נתון $|x-a|<\delta$, הוכיחו ש־$|\dots|<M$" (או $>$).`,
        ideas: ['I.add-subtract', 'I.bound-factors', 'I.double-inequality'],
        pitfall: r`לחסם מלרע אי־שוויון המשולש הרגיל לא עוזר. משתמשים ב־$|u-v|\ge|u|-|v|$.`,
      },
    ],
  },
  {
    title: r`פולינומים`,
    rows: [
      {
        lesson: 'L1',
        ask: r`"חלקו את $P(x)$ ב־$Q(x)$ ומצאו את המנה ואת השארית", "חשבו את המנה $\tfrac{P(x)}{Q(x)}$".`,
        ideas: ['I.long-division'],
        pitfall: r`לשכוח חזקה חסרה: בלי $0x^3$ האיברים זזים עמודה והחיסור יוצא שגוי.`,
      },
      {
        lesson: 'L1',
        ask: r`"הוכיחו (ללא חלוקה) ש־$P$ מחלק את $Q$", "מצאו $a$ כך ש־$x-\alpha$ מחלק את…", "פרקו לגורמים" פולינום ממעלה 3.`,
        ideas: ['I.root-factor', 'I.long-division'],
        pitfall: r`סימן: $x+1$ מחלק את $Q$ אם $Q(-1)=0$, לא $Q(1)$.`,
      },
    ],
  },
  {
    title: r`פעולות, הרכבה והפוכה`,
    rows: [
      {
        lesson: 'L2',
        ask: r`"מצאו את $f+g$, $f-g$, $f\cdot g$, $\tfrac fg$ וקבעו את תחום ההגדרה של כל אחת".`,
        ideas: ['I.collect-conditions'],
        pitfall: r`לקבוע את התחום מהנוסחה המפושטת: התחום הוא החיתוך של התחומים של $f$ ושל $g$, ובמנה גם $g(x)\ne0$.`,
      },
      {
        lesson: 'L2',
        ask: r`"בדקו אם ניתן לבצע את ההרכבות $g\circ f$ ו־$f\circ g$. אם כן, מצאו אותן ואת תחומן; אם לא, מצאו תחום רחב ככל שניתן שבו ההרכבה מוגדרת".`,
        ideas: ['I.unfold-definition', 'I.inside-out', 'I.collect-conditions'],
        pitfall: r`להשוות את <b>התחום</b> של הפנימית לתחום של החיצונית. משווים את <b>התמונה</b> של הפנימית.`,
      },
      {
        lesson: 'L2',
        ask: r`"מצאו פונקציות $f$ ו־$g$ כך ש־$h=f\circ g$".`,
        ideas: ['I.inside-out'],
        pitfall: r`להפוך את הסדר: ב־$h=f\circ g$ הפנימית היא $g$, מה שנעשה ל־$x$ ראשון.`,
      },
      {
        lesson: 'L2',
        ask: r`"נתונות $f$ ו־$h$, מצאו $g$ עבורה $h=f\circ g$" (הנעלמת פנימית) או "$h=g\circ f$" (חיצונית).`,
        ideas: ['I.inside-out', 'I.solve-for-x'],
        pitfall: r`בנעלמת חיצונית לא מציבים את $f$ בתוך $h$: מזהים את $f(x)$ בתוך הנוסחה של $h$.`,
      },
      {
        lesson: 'L2',
        ask: r`"$f$ אי־זוגית ו־$g$ זוגית. בדקו אם $g\circ f$ (או $f^2$, $\tfrac fg$, $f\cdot g$) זוגית, אי־זוגית או שלא ניתן לאפיין".`,
        ideas: ['I.unfold-definition', 'I.inside-out', 'I.counterexample'],
        pitfall: r`לבלבל בין $f^2$ ל־$f\circ f$: $f^2(-x)=\big(-f(x)\big)^2=f^2(x)$, אבל $f\big(f(-x)\big)=-f\big(f(x)\big)$.`,
      },
      {
        lesson: 'L2',
        ask: r`"האם הפונקציה הפיכה? אם כן מצאו את ההפוכה", או "הגדירו פונקציה הפיכה בתחום הרחב ביותר ומצאו את ההפוכה".`,
        ideas: ['I.monotone', 'I.solve-for-x', 'I.swap-domain-image', 'I.transform-graph'],
        pitfall: r`לשכוח את התנאי שהשורש נותן לפני ההעלאה בריבוע: ב־$y=1-\sqrt{x-2}$, $\sqrt{x-2}=1-y$ דורש $y\le1$.`,
      },
    ],
  },
  {
    title: r`פונקציות טריגונומטריות הפוכות`,
    rows: [
      {
        lesson: 'L2',
        ask: r`"חשבו $\arcsin\tfrac12$", "נתון $\theta=\arcsin\left(-\tfrac{\sqrt3}2\right)$, חשבו $\cos\theta$": ערך מטבלת הזוויות המיוחדות.`,
        ideas: ['I.swap-domain-image', 'I.name-angle'],
        pitfall: r`$\arcsin\tfrac12=\tfrac\pi6$ ולא $\tfrac{5\pi}6$: בטווח של ההפוכה יש זווית אחת בלבד.`,
      },
      {
        lesson: 'L2',
        ask: r`"חשבו $\arcsin\left(\sin\tfrac{5\pi}7\right)$", "$\arccos(\cos200)$", "עבור אילו $x$ מתקיים $\arccos(\cos x)=x$?".`,
        ideas: ['I.check-hypotheses', 'I.swap-domain-image'],
        pitfall: r`$\arcsin(\sin t)=t$ רק כש־$t\in\left[-\tfrac\pi2,\tfrac\pi2\right]$: $\arcsin(\sin\pi)=\arcsin0=0$, לא $\pi$.`,
      },
      {
        lesson: 'L2',
        ask: r`"חשבו $\tan\left(\arcsin\tfrac13\right)$" כשהערך לא בטבלה, "בטאו את $\tan(\arccos x)$ כפונקציה של $x$".`,
        ideas: ['I.name-angle', 'I.swap-domain-image'],
        pitfall: r`ב־$\arccos$ להניח $\cos\ge0$: שם דווקא $\sin\ge0$, ולכן $\sin(\arccos x)=\sqrt{1-x^2}$ גם ל־$x<0$.`,
      },
      {
        lesson: 'L2',
        ask: r`"הוכיחו: $\arcsin(-x)=-\arcsin x$", "מצאו את תחום ההגדרה של הזהות והוכיחו אותה".`,
        ideas: ['I.name-angle', 'I.swap-domain-image', 'I.check-hypotheses'],
        pitfall: r`להראות רק שפונקציה טריגונומטרית של שני האגפים שווה: גם $-\tfrac\pi4$ וגם $\tfrac{3\pi}4$ נותנות $\cot=-1$. בלי בדיקת הטווח אין הוכחה.`,
      },
      {
        lesson: 'L2',
        ask: r`"קבעו את תחום ההגדרה המרבי של $\arcsin\big(h(x)\big)$" (או $\arccos$, $\arctan$).`,
        ideas: ['I.collect-conditions', 'I.double-inequality', 'I.sign-chart'],
        pitfall: r`לכפול ב־$x-1$ בלי לדעת את הסימן שלו. מעבירים אגף ופותרים בשיטת הנחש.`,
      },
      {
        lesson: 'L2',
        ask: r`"עבור $f(x)=\arcsin(x^2-1)$: קבעו את התחום; האם חח"ע? האם על? מצאו תחום וטווח רחבים ביותר שבהם $f$ הפיכה וחשבו את ההפוכה".`,
        ideas: ['I.collect-conditions', 'I.counterexample', 'I.monotone', 'I.swap-domain-image'],
        pitfall: r`לכתוב שהתמונה היא כל הטווח של ההפוכה הטריגונומטרית: מה שבפנים לא תמיד מכסה את כל התחום שלה, וכך חסרים ערכים.`,
      },
    ],
  },
  {
    title: r`גבולות`,
    rows: [
      {
        lesson: 'L2',
        ask: r`"לפניכם הגרף של $y=f(x)$. חשבו את $\lim_{x\to a^-}f(x)$, $\lim_{x\to a^+}f(x)$, $\lim_{x\to a}f(x)$".`,
        ideas: ['I.read-graph'],
        pitfall: r`לענות $f(a)$ במקום הגבול: הנקודה עצמה לא משנה, רק הערכים לידה משני הצדדים.`,
      },
      {
        lesson: 'L2',
        ask: r`"שרטטו את גרף הפונקציה וחשבו באמצעותו את הגבולות בנקודות המצוינות": ערך מוחלט, מנה או פיצול.`,
        ideas: ['I.split-cases', 'I.transform-graph', 'I.read-graph'],
        pitfall: r`לצמצם בלי לפרק את הערך המוחלט, ולקבל אותה נוסחה בשני הצדדים.`,
      },
      {
        lesson: 'L2',
        ask: r`הצבה של $x_0$ נותנת $\tfrac00$: $\lim_{x\to1}\tfrac{x^2-1}{x-1}$, $\lim_{x\to0}\tfrac x{\sqrt{x+4}-2}$.`,
        ideas: ['I.root-factor', 'I.conjugate'],
        pitfall: r`לכתוב $\tfrac00=0$, או "לא קיים": $\tfrac00$ רק אומר שצריך לפשט.`,
      },
      {
        lesson: 'L3',
        ask: r`"מצאו $\delta>0$ כך שלכל $x$ המקיים $0<|x-x_0|<\delta$ מתקיים $|\dots|<0.01$", או "הוכיחו שאם $|x-x_0|<\tfrac1{10}$ אז $|\dots|<\tfrac1{13}$".`,
        ideas: ['I.root-factor', 'I.double-inequality', 'I.bound-factors'],
        pitfall: r`לחסום את המכנה מלמעלה: מחלקים בו, ולכן צריך לו חסם <b>תחתון</b>.`,
      },
      {
        lesson: 'L3',
        ask: r`"הוכיחו על פי ההגדרה ש־$\lim_{x\to x_0}P(x)=L$", כש־$P$ פולינום.`,
        ideas: ['I.eps-delta', 'I.root-factor', 'I.add-subtract', 'I.bound-factors'],
        pitfall: r`לבחור $\delta$ שתלוי ב־$x$ (כמו $\tfrac\varepsilon{|x+3|}$): מגבילים $\delta\le1$, חוסמים את הגורם במספר, ובוחרים $\delta=\min\{1,\tfrac\varepsilon k\}$.`,
      },
      {
        lesson: 'L3',
        ask: r`"הוכיחו על פי ההגדרה ש־$\lim_{x\to x_0}\tfrac{P(x)}{Q(x)}=L$", ויש ליד $x_0$ נקודה שבה המכנה מתאפס.`,
        ideas: ['I.eps-delta', 'I.root-factor', 'I.bound-factors'],
        pitfall: r`להגביל $\delta\le1$ מתוך הרגל: אם האפס של המכנה במרחק קטן מ־1, $\tfrac1{|Q|}$ לא חסום. מגבילים לחצי המרחק אליו.`,
      },
      {
        lesson: 'L3',
        ask: r`"הוכיחו על פי ההגדרה שהגבול לא קיים", לפונקציה שקופצת או שמקבלת ערך אחד ברציונליים ואחר באי־רציונליים.`,
        ideas: ['I.contradiction-gap'],
        pitfall: r`לבחור $\varepsilon$ גדול מחצי הפער: אז שני הקטעים סביב הערכים נחתכים ואין סתירה.`,
      },
      {
        lesson: 'L3',
        ask: r`"הוכיחו או הפריכו: אם לא קיימים $\lim f$ ו־$\lim g$ אז…", "אם $\lim f$ קיים ו־$\lim(fg)$ קיים אז…".`,
        ideas: ['I.check-hypotheses', 'I.counterexample'],
        pitfall: r`להוכיח בחוקי הגבולות כשאחד הגבולות לא קיים: החוקים לא חלים שם, ומפריכים בדוגמה מפורשת.`,
      },
      {
        lesson: 'L3',
        ask: r`"בדקו (באמצעות הגרף) האם הפונקציה חסומה בתחום הנתון", בקטעים פתוחים, סגורים, קרן או $\mathbb R$.`,
        ideas: ['I.read-graph'],
        pitfall: r`לחשוב שקטע פתוח לא חסום כי הקצוות לא מתקבלים: חסומה פירושו שהערכים לא עוברים מספר, גם אם הוא עצמו לא מתקבל.`,
      },
      {
        lesson: 'L3',
        ask: r`גבול של מכפלה שבה גורם אחד שואף ל־$0$ והשני "משתולל" בלי גבול: $\sin\tfrac1x$, $\cos\tfrac1x$, $\arctan$.`,
        ideas: ['I.zero-times-bounded', 'I.bound-factors'],
        pitfall: r`להשתמש במשפט כשהגורם השני לא שואף ל־$0$: $\sqrt[3]{x-8}\sin\tfrac1x$ ב־$0$ אין לה גבול. מחשבים קודם את הגבול של הגורם.`,
      },
      {
        lesson: 'L3',
        ask: r`"חשבו את הגבולות, בהסתמך על המשפטים והטענות שהוכחו, אם ניתן. אם לא ניתן, הסבירו מדוע."`,
        ideas: ['I.check-hypotheses'],
        pitfall: r`מכנה $0$ ומונה $\ne0$: התשובה "לא ניתן", ולא $\infty$ ולא $0$.`,
      },
      {
        lesson: 'L3',
        ask: r`הצבה נותנת $\tfrac00$ עם שורש שלישי, או הפרש של שני שברים שכל אחד מתפוצץ ($\infty-\infty$).`,
        ideas: ['I.root-factor', 'I.conjugate', 'I.check-hypotheses'],
        pitfall: r`להפריד לשני גבולות שאף אחד מהם לא קיים. עושים קודם מכנה משותף, ובשורש שלישי כופלים ב־$a^2+ab+b^2$, לא ב־$a+b$.`,
      },
      {
        lesson: 'L4',
        ask: r`חשבו את הגבול אם הוא קיים; אם לא, נמקו: גורם אחד שואף למספר $\ne0$ והשני בלי גבול ($\sqrt[3]{x-8}\sin\tfrac1x$).`,
        ideas: ['I.isolate-by-laws', 'I.check-hypotheses'],
        pitfall: r`לענות $0$ כאילו זו אפיסה כפול חסומה: המשפט דורש גורם ששואף ל־$0$, ו־$\sqrt[3]{x-8}\to-2$. התשובה היא "לא קיים" (טענה 15).`,
      },
      {
        lesson: 'L4',
        ask: r`"היעזרו במשפט הסנדוויץ' על מנת להוכיח ש־…", "הוכיחו שאם $0\le f(x)\le c$ אז $\lim_{x\to1}(x-1)^4f(x)=0$".`,
        ideas: ['I.sandwich', 'I.bound-factors'],
        pitfall: r`לכפול אי־שוויון בגורם שמחליף סימן: $-1\le\sin\tfrac1x\le1$ כפול $x$ מתהפך ל־$x<0$. כופלים בגורם חיובי ($x^2$, $(x-1)^4$) או חוסמים ב־$\pm|u|$.`,
      },
      {
        lesson: 'L4',
        ask: r`שאלה מסכמת: "קבעו את תחום ההגדרה של $f$, $g$, $h$, ובדקו האם קיימים $\lim f$, $\lim h$, $\lim x^2g$, $\lim fg$".`,
        ideas: ['I.collect-conditions', 'I.one-sided', 'I.isolate-by-laws'],
        pitfall: r`לצמצם את $\tfrac{\left\vert x^2-x\right\vert}x$ ל־$|x-1|$: $|x|$ לא מתבטל עם $x$, ומימין ומשמאל יוצאים סימנים שונים.`,
      },
    ],
  },
  {
    title: r`גבולות חד־צדדיים, אינסופיים ובאינסוף`,
    rows: [
      {
        lesson: 'L4',
        ask: r`"חשבו את $\lim_{x\to a^+}f$, $\lim_{x\to a^-}f$ ו־$\lim_{x\to a}f$ (אם הם קיימים)", כשיש $|\ \cdot\ |$, ענפים, $[x]$ או שורש.`,
        ideas: ['I.split-cases', 'I.one-sided'],
        pitfall: r`$\sqrt{(x+5)^2}=x+5$: זה $|x+5|$, ומשמאל ל־$-5$ הוא $-(x+5)$. וב־$[x]$ משמאל לשלם $n$ הערך הוא $n-1$, לא $n$.`,
      },
      {
        lesson: 'L4',
        ask: r`"הוכיחו על פי ההגדרה: $\lim_{x\to a^+}f(x)=L$" (או משמאל).`,
        ideas: ['I.eps-delta', 'I.one-sided'],
        pitfall: r`להשאיר $|x-a|$: מימין הוא $x-a$ ומשמאל $a-x$, וזה מה שמאפשר להוציא שורש: $\sqrt{x-1}<\sqrt\delta$ נותן $\delta=\varepsilon^2$.`,
      },
      {
        lesson: 'L4',
        ask: r`"חשבו את הגבולות החד־צדדיים" כשהמכנה מתאפס והמונה לא ($\tfrac c0$).`,
        ideas: ['I.root-factor', 'I.c-over-zero', 'I.sign-chart'],
        pitfall: r`לכתוב $\infty$ בלי לבדוק כל צד: ב־$\tfrac1{x-3}$ הצדדים מנוגדים ואין גבול, וב־$\tfrac1{(x-3)^2}$ שניהם $\infty$.`,
      },
      {
        lesson: 'L4',
        ask: r`"מצאו מספר חיובי $M$ כך שלכל $x>M$ מתקיים $f(x)>100$".`,
        ideas: ['I.bound-factors', 'I.root-factor'],
        pitfall: r`לחסום בכיוון הלא נכון: כשרוצים ש־$f$ תהיה <b>גדולה</b> חוסמים אותה מלמטה: $\sin x\ge-1$ במונה, ומכנה חיובי.`,
      },
      {
        lesson: 'L4',
        ask: r`"הוכיחו על פי ההגדרה": $\lim_{x\to a}f=\pm\infty$, $\lim_{x\to\pm\infty}f=L$ או $\lim_{x\to\pm\infty}f=\pm\infty$.`,
        ideas: ['I.def-infinity', 'I.bound-factors'],
        pitfall: r`ב־$-\infty$ לבחור $N>0$: צריך $N<0$ ו־$x<N$, ומתוך $x^2>M+5$ לוקחים את $x<-\sqrt{M+5}$.`,
      },
      {
        lesson: 'L4',
        ask: r`"חשבו את הגבול" ב־$\pm\infty$ של פונקציה רציונלית או מנה של שורשים.`,
        ideas: ['I.highest-power'],
        pitfall: r`$\sqrt{x^2}=x$ ב־$-\infty$: שם זה $|x|=-x$, ולכן $\lim_{x\to-\infty}\tfrac{5x-9}{\sqrt{x^2+3x-1}}=-5$ ולא $5$.`,
      },
      {
        lesson: 'L4',
        ask: r`"חשבו את הגבול" ב־$\pm\infty$ כשיש הפרש ($\infty-\infty$), או שורש זוגי של ביטוי ששואף ל־$-\infty$.`,
        ideas: ['I.infinity-arithmetic', 'I.conjugate', 'I.highest-power'],
        pitfall: r`לכתוב $\infty-\infty=0$. מנגד, $-\infty-\infty=-\infty$ מוגדר ואין צורך בצמוד; ושורש רביעי של $x^3+\dots$ ב־$-\infty$ לא מוגדר, ולכן הגבול לא קיים.`,
      },
      {
        lesson: 'L4',
        ask: r`"מצאו את האסימפטוטות האנכיות ואת האופקיות".`,
        ideas: ['I.collect-conditions', 'I.c-over-zero', 'I.highest-power'],
        pitfall: r`להכריז על אסימפטוטה בכל אפס של המכנה: אם אחרי צמצום הגבול סופי (כמו $\tfrac{x^2-1}{x-1}$ ב־$1$) אין שם אסימפטוטה.`,
      },
      {
        lesson: 'L4',
        ask: r`"הוכיחו: אם $x>200$ אז $\left\vert f(x)-L\right\vert<\tfrac1{100}$", גם כש־$f$ הפרש של שני שורשים.`,
        ideas: ['I.conjugate', 'I.bound-factors'],
        pitfall: r`לסמוך על המספרים שבשאלה: בהפרש השורשים (8.2) החסם הוא $\tfrac1x$, ו־$x>100$ נותן רק $\tfrac1{100}$, לא $\tfrac1{1000}$. מציבים נקודה כדי לבדוק.`,
      },
    ],
  },
  {
    title: r`רציפות`,
    rows: [
      {
        lesson: 'L5',
        ask: r`"לפניכם גרף של פונקציה. ציינו את נקודות האי־רציפות ואת סוגן".`,
        ideas: ['I.read-graph', 'I.continuity-point'],
        pitfall: r`לקרוא לכל קפיצה "קפיצתית": אם אחד הצדדים עולה לאינסוף, זו אי־רציפות ממין שני (אינסופית), גם כשהצד השני סופי.`,
      },
      {
        lesson: 'L5',
        ask: r`"מצאו את נקודות הרציפות והאי־רציפות ומיינו" בפונקציה מפוצלת.`,
        ideas: ['I.continuity-rules', 'I.one-sided', 'I.continuity-point'],
        pitfall: r`לשכוח אפס של מכנה בתוך ענף (כמו $\tfrac1{x-3}$ ל־$x>2$), או לקחת את $f(a)$ מהענף הלא נכון.`,
      },
      {
        lesson: 'L5',
        ask: r`"נמקו מדוע רציפה" בנקודה או בקטע, או "קבעו את התחום המרבי שבו הפונקציה רציפה".`,
        ideas: ['I.continuity-rules', 'I.collect-conditions'],
        pitfall: r`לכלול נקודה שבה מצמצמים: אחרי צמצום $\tfrac{x(2x^2-1)}{x(\dots)}$ הפונקציה עדיין לא מוגדרת ב־$0$, ולכן לא רציפה שם.`,
      },
      {
        lesson: 'L5',
        ask: r`"קבעו את הפרמטרים כך שהפונקציה רציפה בכל תחום הגדרתה".`,
        ideas: ['I.continuity-point', 'I.conjugate', 'I.from-end'],
        pitfall: r`לפתור משוואה אחרי העלאה בריבוע ולא לבדוק: מתקבל גם פתרון שלא מקיים את הנתון ($a=-2$ כשנתון $a\ge1$).`,
      },
      {
        lesson: 'L5',
        ask: r`"הוכיחו שלא רציפה בכל $x\ne0$ ורציפה ב־$0$" לפונקציה המוגדרת אחרת לרציונליים.`,
        ideas: ['I.zero-times-bounded', 'I.isolate-by-laws'],
        pitfall: r`להפעיל אפיסה כפול חסומה גם ב־$x_0\ne0$: שם $x\to x_0\ne0$, ומה שעובד הוא טענה 15 (גבול שונה מאפס כפול פונקציה בלי גבול).`,
      },
    ],
  },
  {
    title: r`גבולות של טריגונומטריות, מעריכיות ולוגריתמים`,
    rows: [
      {
        lesson: 'L5',
        ask: r`"חשבו את הגבול" של $\tfrac00$ עם $\sin$, $\tan$ או $\cos$.`,
        ideas: ['I.sin-over-x', 'I.substitute-inner'],
        pitfall: r`להשלים לא נכון: ליד $\sin4x$ צריך $4x$ ולא $x$; ובנקודה $a\ne0$ מציבים קודם $t=x-a$, כי $\tfrac{\sin x}x\to1$ רק כש־$x\to0$.`,
      },
      {
        lesson: 'L5',
        ask: r`"בדקו האם הגבול קיים" עם $\arcsin$, $\arccos$, $\arctan$.`,
        ideas: ['I.collect-conditions', 'I.substitute-inner'],
        pitfall: r`להציב בלי לבדוק תחום: $\arcsin(3-x^2)$ לא מוגדרת משמאל ל־$-2$, ולכן הגבול שם לא קיים אף שההצבה "נותנת" $-\tfrac\pi2$.`,
      },
      {
        lesson: 'L5',
        ask: r`"חשבו את הגבול" של $a^{g(x)}$ או $\log_a g(x)$, ואת הגבולות החד־צדדיים של $e^{\frac1x}$ וכדומה.`,
        ideas: ['I.substitute-inner', 'I.one-sided', 'I.root-factor'],
        pitfall: r`לשכוח שהבסיס קובע: $e^{-\infty}=0$ אבל $0.1^{-\infty}=\infty$; ו־$\log_{0.1}\tfrac12$ הוא $\log2$, חיובי.`,
      },
      {
        lesson: 'L5',
        ask: r`"חשבו את הגבול" מהצורה $1^\infty$, או לוגריתם של ביטוי כזה.`,
        ideas: ['I.one-to-infinity'],
        pitfall: r`לכתוב $1^\infty=1$. הבסיס רק שואף ל־$1$; צריך לבנות $\left(1+\tfrac1\square\right)^\square$ ולתקן את המעריך.`,
      },
      {
        lesson: 'L5',
        ask: r`"היעזרו ב־$f=e^{h\ln g}$" כשגם הבסיס וגם המעריך משתנים ($0^\infty$, $\infty^0$).`,
        ideas: ['I.exp-log-form', 'I.infinity-arithmetic'],
        pitfall: r`לחשוב ש־$0^\infty$ בלתי מסוים: $e^{\infty\cdot\ln0^+}=e^{-\infty}=0$. הבעייתי הוא $\infty^0$, שנותן $e^{0\cdot\infty}$.`,
      },
      {
        lesson: 'L5',
        ask: r`"האם לפונקציה אסימפטוטות?" כשהיא חזקה משתנה.`,
        ideas: ['I.collect-conditions', 'I.one-to-infinity', 'I.c-over-zero'],
        pitfall: r`להכריז על אסימפטוטה בכל נקודה שבה המעריך מתפוצץ: ב־$0$ הבסיס $\to1$ והגבול $e$, סופי; רק כשהבסיס $\ne1$ (ב־$-1$) יש אסימפטוטה.`,
      },
    ],
  },
  {
    title: r`משפט ערך הביניים`,
    rows: [
      {
        lesson: 'L6',
        ask: r`"אמתו את משפט ערך הביניים על ידי מציאת $c$".`,
        ideas: ['I.ivt-sign', 'I.solve-for-x'],
        pitfall: r`לתת את שני הפתרונות של המשוואה הריבועית: רק אחד מהם בקטע, ובודקים זאת בחסמים על $\sqrt{1+8w}$.`,
      },
      {
        lesson: 'L6',
        ask: r`"היעזרו במשפט ערך הביניים כדי להוכיח" שיש שורש, ש־$f(a)=w$, או שהגרפים נחתכים.`,
        ideas: ['I.ivt-sign', 'I.continuity-rules'],
        pitfall: r`לשכוח להגדיר $h=f-g$ (או $f-w$) ולבדוק רציפות: המשפט הוא על פונקציה אחת שמחליפה סימן.`,
      },
      {
        lesson: 'L6',
        ask: r`"הוכיחו שיש פתרון בקטע הפתוח" כשהפונקציה לא מוגדרת בקצוות.`,
        ideas: ['I.ivt-sign', 'I.c-over-zero'],
        pitfall: r`להציב את הקצוות: $f$ לא מוגדרת שם. מחשבים גבולות חד־צדדיים, ובוחרים שתי נקודות פנימיות $x_1<x_2$.`,
      },
      {
        lesson: 'L6',
        ask: r`"הוכיחו שהטענה אינה נכונה בלי רציפות", או "הוכיחו שאינה רציפה ובכל זאת מקבלת כל ערך".`,
        ideas: ['I.counterexample', 'I.check-hypotheses'],
        pitfall: r`להסיק מ־5א שהפונקציה רציפה: רציפות מספיקה למסקנת המשפט, אבל לא הכרחית.`,
      },
    ],
  },
  {
    title: r`נגזרת`,
    rows: [
      {
        lesson: 'L6',
        ask: r`"חשבו על פי ההגדרה את $f'(x)$ ואת תחומה", ואת המשיק בנקודה ואת הנקודות עם משיק אופקי.`,
        ideas: ['I.difference-quotient', 'I.conjugate', 'I.tangent-line'],
        pitfall: r`תחום $f'$ הוא לא תחום $f$: ב־$\sqrt{3-2x}$ הנקודה $\tfrac32$ בתחום של $f$, אבל שם המכנה של $f'$ מתאפס ואין נגזרת.`,
      },
      {
        lesson: 'L6',
        ask: r`"השתמשו בכללי הגזירה ומצאו את $f'(x)$", והמשיק.`,
        ideas: ['I.tangent-line'],
        pitfall: r`לגזור שורש בלי לכתוב אותו כחזקה: $4\sqrt[3]{x^2}=4x^{\frac23}$, והנגזרת $\tfrac83x^{-\frac13}$ לא מוגדרת ב־$0$.`,
      },
      {
        lesson: 'L6',
        ask: r`"קבעו על פי ההגדרה האם $f'(0)$ קיימת" כשהפונקציה מוגדרת בנפרד ב־$0$.`,
        ideas: ['I.difference-quotient', 'I.zero-times-bounded', 'I.contradiction-gap'],
        pitfall: r`להסיק מרציפות שהנגזרת קיימת: $x\sin\tfrac1x$ רציפה ב־$0$, אבל מנת ההפרשים $\sin\tfrac1h$ בלי גבול.`,
      },
      {
        lesson: 'L6',
        ask: r`"חשבו נגזרות חד־צדדיות וקבעו האם גזירה", או "הוכיחו על פי ההגדרה שגזירה בנקודה" מפוצלת.`,
        ideas: ['I.one-sided-derivative', 'I.continuity-point'],
        pitfall: r`לגזור כל ענף בלי לבדוק רציפות, או לקחת את $f(a)$ מהענף הלא נכון: ב־6.3 $f(-1)=1$ מהענף $x^2$, ולכן הנגזרת מימין $-\infty$ ולא $3$.`,
      },
      {
        lesson: 'L6',
        ask: r`"נתון גבול של $f$; $f$ גזירה ב־$a$. חשבו את $f(a)$ ואת $f'(a)$".`,
        ideas: ['I.isolate-by-laws', 'I.difference-quotient'],
        pitfall: r`להציב $h=0$ בנתון: הגבול $\tfrac{f(h-1)}{2h}$ הוא $\tfrac00$. מחלצים $f(h-1)=\tfrac{f(h-1)}{2h}\cdot2h\to0$, ואז גזירה גוררת רציפה.`,
      },
    ],
  },
];

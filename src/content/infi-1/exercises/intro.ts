import type { ExerciseGroup } from '../../types';
import { BOOK_PDF } from './_shared';

const r = String.raw;

/** Book, "תרגיל - מבוא" (printed 19–20, PDF 22–23): homework.md's "תוספת תרגילים לערך מוחלט", the numbers it assigned at lesson 1. Ids: E1–E999, G1–G99. */
export const intro: ExerciseGroup[] = [
  {
    id: 'G1',
    lesson: 'L1',
    homework: 'L1',
    title: r`הוכיחו: אי־שוויונים וערך מוחלט`,
    pdf: BOOK_PDF,
    page: 22,
    ex: [
      {
        id: 'E1',
        num: r`2.1`,
        prob: r`<p>הוכיחו: אם $0\le a\le b$ אז</p>$$\frac{a}{1+a}\le\frac{b}{1+b}$$`,
        sols: [{
          id: 'E1.a', kind: 'L1', label: r`מהסוף, ואז הפוך`,
          answer: r`הוכח: מהנתון, מוסיפים $ab$ ומחלקים ב־$(1+a)(1+b)>0$`,
          steps: [
            { t: r`מהסוף: $1+a>0$ ו־$1+b>0$, אז נכפול במכפלה החיובית $(1+a)(1+b)$ ונקבל $a(1+b)\le b(1+a)$, כלומר $a+ab\le b+ab$, כלומר $a\le b$. זה הנתון.`, refs: ['L1.from-end', 'L1.order'] },
            { t: r`עכשיו הפוך. נתון $a\le b$. נוסיף $ab$: $a+ab\le b+ab$, כלומר $a(1+b)\le b(1+a)$.`, refs: ['L1.from-end', 'L1.order'] },
            { t: r`נחלק ב־$(1+a)(1+b)>0$ ונקבל $\tfrac a{1+a}\le\tfrac b{1+b}$.`, refs: ['L1.order'], why: r`חילוק בחיובי שומר על הכיוון. החיוביות נובעת מ־$a,b\ge0$.` },
          ],
          math: [r`$$a\le b$$`, r`$$a+ab\le b+ab$$`, r`$$a(1+b)\le b(1+a)$$`, r`$$\frac a{1+a}\le\frac b{1+b}$$`],
        }],
      },
      {
        id: 'E2',
        num: r`2.2`,
        prob: r`<p>הוכיחו: אם $0<a<b<1$ אז</p>$$\frac{a}{1-a^2}<\frac{b}{1-b^2}$$`,
        sols: [{
          id: 'E2.a', kind: 'L1', label: r`שרשרת תכונות הסדר`,
          answer: r`הוכח: כופלים $a<b$ ב־$\tfrac1{1-a^2}<\tfrac1{1-b^2}$`,
          steps: [
            { t: r`מעלים בריבוע אי־שוויון חיובי: $0<a^2<b^2<1$.`, refs: ['L1.order'] },
            { t: r`כופלים ב־$-1$ (הכיוון מתהפך) ומוסיפים 1: $1-a^2>1-b^2>0$.`, refs: ['L1.order'] },
            { t: r`הופכים אי־שוויון חיובי: $\tfrac1{1-a^2}<\tfrac1{1-b^2}$.`, refs: ['L1.order'] },
            { t: r`כופלים זה בזה את $0<a<b$ ואת $0<\tfrac1{1-a^2}<\tfrac1{1-b^2}$: $\tfrac a{1-a^2}<\tfrac b{1-b^2}$.`, refs: ['L1.order'], why: r`כפל של שני אי־שוויונים מותר כשכל האגפים חיוביים.` },
          ],
          math: [r`$$0<a^2<b^2<1$$`, r`$$1-a^2>1-b^2>0$$`, r`$$\frac1{1-a^2}<\frac1{1-b^2}$$`, r`$$\frac a{1-a^2}<\frac b{1-b^2}$$`],
        }],
      },
      {
        id: 'E3',
        num: r`2.3`,
        prob: r`<p>הוכיחו:</p><p>א. לכל $a,b\in\mathbb R$: $\ \max\{a,b\}=\dfrac{a+b+|b-a|}2$</p><p>ב. לכל $a,b\in\mathbb R$: $\ \min\{-a,-b\}=-\max\{a,b\}$</p>`,
        sols: [{
          id: 'E3.a', kind: 'L1', label: r`שני מקרים`,
          answer: r`הוכח: בכל אחד מהמקרים $a\le b$ ו־$a>b$ שני האגפים שווים`,
          steps: [
            { t: r`<b>א.</b> אם $a\le b$: $\max\{a,b\}=b$ ו־$|b-a|=b-a$, ולכן אגף ימין $\tfrac{a+b+b-a}2=b$.`, refs: ['L1.cases'] },
            { t: r`אם $a>b$: $\max\{a,b\}=a$ ו־$|b-a|=a-b$, ולכן אגף ימין $\tfrac{a+b+a-b}2=a$.`, refs: ['L1.cases'] },
            { t: r`<b>ב.</b> $-a\le-b\iff a\ge b$. לכן $\min\{-a,-b\}$ הוא $-a$ כש־$a\ge b$ ו־$-b$ כש־$a<b$.`, refs: ['L1.cases', 'L1.order'] },
            { t: r`$\max\{a,b\}$ הוא $a$ כש־$a\ge b$ ו־$b$ כש־$a<b$, ולכן $-\max\{a,b\}$ נותן אותם ערכים.`, refs: ['L1.cases'] },
          ],
          math: [r`$$a\le b:\ \frac{a+b+(b-a)}2=b=\max\{a,b\}$$`, r`$$a>b:\ \frac{a+b+(a-b)}2=a=\max\{a,b\}$$`, r`$$\min\{-a,-b\}=\begin{cases}-a,&a\ge b\\-b,&a<b\end{cases}=-\max\{a,b\}$$`],
        }],
      },
      {
        id: 'E4',
        num: r`2.5`,
        prob: r`<p>הוכיחו: לכל $a\in\mathbb R$ כך ש־$a\ne0$:</p>$$\left\vert a+\frac1a\right\vert \ge2$$`,
        sols: [{
          id: 'E4.a', kind: 'L1', label: r`שקילויות עד לריבוע`,
          answer: r`הוכח: הטענה שקולה ל־$(a\mp1)^2\ge0$`,
          steps: [
            { t: r`מכנה משותף ותכונות הערך המוחלט: $\left\vert a+\tfrac1a\right\vert =\tfrac{|a^2+1|}{|a|}$.`, refs: ['L1.abs-rules'] },
            { t: r`$|a|>0$, ולכן כופלים ובכיוון השני מחלקים: הטענה שקולה ל־$|a^2+1|\ge2|a|$. וכיוון ש־$a^2+1>0$, ל־$a^2+1\ge2|a|$.`, refs: ['L1.order'], why: r`כל שלב הוא "אם ורק אם", ולכן אין צורך ללכת בכיוון ההפוך.` },
            { t: r`$a^2-2|a|+1\ge0$. עבור $a>0$ זה $(a-1)^2\ge0$, ועבור $a<0$ זה $(a+1)^2\ge0$. שניהם נכונים תמיד.`, refs: ['L1.split-abs', 'L1.from-end'] },
          ],
          math: [r`$$\left\vert a+\frac1a\right\vert \ge2\iff\frac{a^2+1}{|a|}\ge2$$`, r`$$\iff a^2-2|a|+1\ge0$$`, r`$$a>0:\ (a-1)^2\ge0,\qquad a<0:\ (a+1)^2\ge0$$`],
        }],
      },
      {
        id: 'E5',
        num: r`2.6`,
        prob: r`<p>הוכיחו: לכל $a,b\ge0$:</p>$$\sqrt{ab}\le\frac{a+b}2$$`,
        sols: [{
          id: 'E5.a', kind: 'L1', label: r`מהסוף, ואז הפוך`,
          answer: r`הוכח: מתחילים מ־$(a-b)^2\ge0$ ומוציאים שורש חיובי`,
          steps: [
            { t: r`מהסוף: מעלים בריבוע (שני האגפים אי־שליליים): $ab\le\tfrac{a^2+2ab+b^2}4$, ואז $0\le a^2-2ab+b^2=(a-b)^2$. נכון תמיד.`, refs: ['L1.from-end', 'L1.order'] },
            { t: r`הפוך: $(a-b)^2\ge0$, כלומר $a^2-2ab+b^2\ge0$. נוסיף $4ab$: $4ab\le a^2+2ab+b^2$.`, refs: ['L1.from-end', 'L1.order'] },
            { t: r`נחלק ב־4: $ab\le\left(\tfrac{a+b}2\right)^2$.`, refs: ['L1.order'] },
            { t: r`$a,b\ge0$, ולכן גם $\tfrac{a+b}2\ge0$, ומוציאים שורש חיובי: $\sqrt{ab}\le\tfrac{a+b}2$.`, refs: ['L1.order'], why: r`כאן משתמשים בנתון $a,b\ge0$. בלעדיו $\sqrt{\left(\tfrac{a+b}2\right)^2}$ היה $\left\vert \tfrac{a+b}2\right\vert $.` },
          ],
          math: [r`$$0\le(a-b)^2$$`, r`$$4ab\le a^2+2ab+b^2$$`, r`$$ab\le\left(\frac{a+b}2\right)^2$$`, r`$$\sqrt{ab}\le\frac{a+b}2$$`],
        }],
      },
      {
        id: 'E6',
        num: r`2.7`,
        prob: r`<p>הוכיחו: לכל $a,b\in\mathbb R$:</p>$$|ab|\le\frac{a^2+b^2}2$$`,
        sols: [{
          id: 'E6.a', kind: 'L1', label: r`שקילויות עד לריבוע`,
          answer: r`הוכח: הטענה שקולה ל־$0\le(|a|-|b|)^2$`,
          steps: [
            { t: r`כופלים ב־2 ומעבירים אגפים: הטענה שקולה ל־$0\le a^2+b^2-2|ab|$.`, refs: ['L1.order'] },
            { t: r`$a^2=|a|^2$, $b^2=|b|^2$ ו־$|ab|=|a||b|$, ולכן הביטוי הוא $|a|^2+|b|^2-2|a||b|=(|a|-|b|)^2\ge0$.`, refs: ['L1.abs-rules'], why: r`כל שלב הוא "אם ורק אם", ולכן הטענה המקורית נכונה לכל $a,b$.` },
          ],
          math: [r`$$|ab|\le\frac{a^2+b^2}2\iff0\le a^2+b^2-2|ab|$$`, r`$$\iff0\le|a|^2+|b|^2-2|a||b|$$`, r`$$\iff0\le(|a|-|b|)^2$$`],
        }],
      },
      {
        id: 'E7',
        num: r`2.9`,
        prob: r`<p>הוכיחו: לכל $a,b\in\mathbb R$:</p>$$|a-b|\ge|a|-|b|$$`,
        sols: [{
          id: 'E7.a', kind: 'L1', label: r`המשולש עם $a-b$ ו־$b$`,
          answer: r`הוכח: $|a|=|(a-b)+b|\le|a-b|+|b|$`,
          steps: [
            { t: r`$a=(a-b)+b$.`, refs: ['L1.add-subtract'] },
            { t: r`אי־שוויון המשולש עבור $a-b$ ו־$b$: $|a|\le|a-b|+|b|$.`, refs: ['L1.triangle'] },
            { t: r`מעבירים אגף: $|a-b|\ge|a|-|b|$.`, refs: ['L1.order'] },
          ],
          math: [r`$$|a|=|(a-b)+b|\le|a-b|+|b|$$`, r`$$|a-b|\ge|a|-|b|$$`],
        }],
      },
      {
        id: 'E8',
        num: r`2.10`,
        prob: r`<p>הוכיחו: לכל $a,b\in\mathbb R$:</p>$$|a-b|\ge\big\vert |a|-|b|\big\vert $$`,
        sols: [{
          id: 'E8.a', kind: 'L1', label: r`משתמשים ב־2.9 פעמיים`,
          answer: r`הוכח: 2.9 נותן $|a|-|b|\le|a-b|$, ועם החלפת תפקידים $|a|-|b|\ge-|a-b|$`,
          steps: [
            { t: r`לפי $|x|\le c\iff-c\le x\le c$, צריך להראות: $-|a-b|\le|a|-|b|\le|a-b|$.`, refs: ['L1.abs-ineq'] },
            { t: r`הצד הימני הוא בדיוק 2.9.`, refs: ['L1.triangle'] },
            { t: r`לצד השמאלי, מציבים ב־2.9 בהיפוך תפקידים: $|b-a|\ge|b|-|a|$. כופלים ב־$-1$: $-|b-a|\le|a|-|b|$.`, refs: ['L1.triangle', 'L1.order'] },
            { t: r`$|b-a|=|a-b|$, ולכן $-|a-b|\le|a|-|b|$.`, refs: ['L1.abs-rules'] },
          ],
          math: [r`$$|a|-|b|\le|a-b|$$`, r`$$|b-a|\ge|b|-|a|\ \Rightarrow\ -|a-b|\le|a|-|b|$$`, r`$$-|a-b|\le|a|-|b|\le|a-b|$$`, r`$$\big\vert |a|-|b|\big\vert \le|a-b|$$`],
        }],
      },
      {
        id: 'E9',
        num: r`2.11`,
        prob: r`<p>הוכיחו: לכל $a$ ו־$b$ ממשיים מתקיים (היעזרו בסעיף 2.1):</p>$$\frac{|a+b|}{1+|a+b|}\le\frac{|a|}{1+|a|}+\frac{|b|}{1+|b|}$$`,
        sols: [{
          id: 'E9.a', kind: 'L1', label: r`משולש, סעיף 2.1, ומכנה גדול`,
          answer: r`הוכח: שרשרת של 2.1 ואז הקטנת המכנים`,
          steps: [
            { t: r`לפי המשולש $0\le|a+b|\le|a|+|b|$. נציב ב־2.1 את $|a+b|$ במקום $a$ ואת $|a|+|b|$ במקום $b$: $\tfrac{|a+b|}{1+|a+b|}\le\tfrac{|a|+|b|}{1+|a|+|b|}$.`, refs: ['L1.triangle'], why: r`זה בדיוק הרמז של השאלה: $\tfrac t{1+t}$ עולה כש־$t\ge0$ עולה.` },
            { t: r`מפרקים: $\tfrac{|a|+|b|}{1+|a|+|b|}=\tfrac{|a|}{1+|a|+|b|}+\tfrac{|b|}{1+|a|+|b|}$.`, refs: [] },
            { t: r`$1+|a|+|b|\ge1+|a|>0$. הופכים ומכפילים ב־$|a|\ge0$: $\tfrac{|a|}{1+|a|+|b|}\le\tfrac{|a|}{1+|a|}$. באותו אופן עבור $b$.`, refs: ['L1.order'] },
            { t: r`מחברים את שני אלה, ומטרנזיטיביות מתקבל הנדרש.`, refs: ['L1.order'] },
          ],
          math: [r`$$\frac{|a+b|}{1+|a+b|}\le\frac{|a|+|b|}{1+|a|+|b|}$$`, r`$$=\frac{|a|}{1+|a|+|b|}+\frac{|b|}{1+|a|+|b|}$$`, r`$$\le\frac{|a|}{1+|a|}+\frac{|b|}{1+|b|}$$`],
        }],
      },
      {
        id: 'E10',
        num: r`2.12`,
        prob: r`<p>הוכיחו: אם $|x-2|<1$, אז:</p><p>I. $\ |x-3|<2$</p><p>II. $\ \left\vert \dfrac1{x+1}\right\vert >\dfrac14$</p>`,
        sols: [{
          id: 'E10.a', kind: 'L1', label: r`מוסיפים ומחסירים`,
          answer: r`הוכח: $|x-3|\le|x-2|+1<2$ ו־$0<|x+1|<4$`,
          steps: [
            { t: r`<b>I.</b> $|x-3|=|(x-2)-1|\le|x-2|+|-1|=|x-2|+1<1+1=2$.`, refs: ['L1.add-subtract', 'L1.triangle'] },
            { t: r`<b>II.</b> $|x+1|=|(x-2)+3|\le|x-2|+3<1+3=4$.`, refs: ['L1.add-subtract', 'L1.triangle'] },
            { t: r`כדי להפוך צריך $|x+1|\ne0$. $|x+1|=0$ רק ב־$x=-1$, ושם $|-1-2|=3$ לא מקיים את הנתון.`, refs: ['L1.add-subtract'], why: r`היפוך מותר רק באי־שוויון חיובי, וערך מוחלט יכול להיות 0.` },
            { t: r`לכן $0<|x+1|<4$, ובהיפוך: $\tfrac1{|x+1|}>\tfrac14$.`, refs: ['L1.order', 'L1.abs-rules'] },
          ],
          math: [r`$$|x-3|=|(x-2)-1|\le|x-2|+1<2$$`, r`$$|x+1|=|(x-2)+3|\le|x-2|+3<4$$`, r`$$x=-1:\ |x-2|=3\not<1\ \Rightarrow\ |x+1|>0$$`, r`$$\frac1{|x+1|}>\frac14$$`],
        }],
      },
      {
        id: 'E11',
        num: r`2.13`,
        prob: r`<p>הוכיחו: אם $|x-2|>4$, אז $|x+1|>1$.</p>`,
        sols: [{
          id: 'E11.a', kind: 'L1', label: r`חסם מלרע`,
          answer: r`הוכח: $|x+1|\ge|x-2|-3>4-3=1$`,
          steps: [
            { t: r`כותבים $x+1=(x-2)-(-3)$.`, refs: ['L1.add-subtract'] },
            { t: r`לחסם מלרע משתמשים ב־$|a-b|\ge|a|-|b|$: $|x+1|\ge|x-2|-|-3|=|x-2|-3$.`, refs: ['L1.triangle'], why: r`אי־שוויון המשולש הרגיל נותן $\le$, ואנחנו רוצים $>$.` },
            { t: r`לפי הנתון: $|x-2|-3>4-3=1$.`, refs: [] },
          ],
          math: [r`$$|x+1|=|(x-2)-(-3)|$$`, r`$$\ge|x-2|-3>4-3=1$$`],
        }],
      },
    ],
  },
  {
    id: 'G2',
    lesson: 'L1',
    homework: 'L1',
    title: r`פתרו: ערך מוחלט`,
    pdf: BOOK_PDF,
    page: 23,
    ex: [
      {
        id: 'E12',
        num: r`4.3`,
        prob: r`<p>פתרו:</p>$$|4x-1|<3$$`,
        sols: [{
          id: 'E12.a', kind: 'L1', label: r`"בין"`,
          graph: { x: [-2, 2.5], marks: [{ from: -0.5, to: 1, label: r`-\tfrac12<x<1` }] },
          answer: r`$-\tfrac12<x<1$`,
          steps: [
            { t: r`$|E|<3\iff-3<E<3$: $-3<4x-1<3$.`, refs: ['L1.abs-ineq'] },
            { t: r`נוסיף 1: $-2<4x<4$. נחלק ב־4: $-\tfrac12<x<1$.`, refs: ['L1.order'] },
          ],
          math: [r`$$-3<4x-1<3$$`, r`$$-2<4x<4$$`, r`$$-\frac12<x<1$$`],
        }],
      },
      {
        id: 'E13',
        num: r`4.6`,
        prob: r`<p>פתרו:</p>$$\left\vert \frac{2-4x}{3x-1}\right\vert \ge1$$`,
        sols: [{
          id: 'E13.a', kind: 'L1', label: r`ריבוע ושיטת הנחש`,
          graph: { x: [-1, 2.5], y: [-2, 4], curves: [{ f: x => (7 * x - 3) * (x - 1), label: r`(7x-3)(x-1)`, at: 1.5, side: 'below' }], points: [{ x: 3 / 7, y: 0, label: r`\tfrac37`, side: 'above' }, { x: 1, y: 0, label: r`1`, side: 'above' }, { x: 1 / 3, y: 0, label: r`\tfrac13`, side: 'below', tone: 'out' }], marks: [{ from: -Infinity, to: 1 / 3 }, { from: 1 / 3, to: 3 / 7 }, { from: 1, to: Infinity, closed: true }] },
          answer: r`$\tfrac13\ne x\le\tfrac37$ או $x\ge1$`,
          steps: [
            { t: r`מכנה: $x\ne\tfrac13$. אז $|3x-1|>0$, ונכפול בו: $|2-4x|\ge|3x-1|$.`, refs: ['L1.domain', 'L1.abs-rules'] },
            { t: r`שני האגפים אי־שליליים, ולכן אפשר להעלות בריבוע: $(2-4x)^2\ge(3x-1)^2$.`, refs: ['L1.abs-ineq', 'L1.order'] },
            { t: r`הפרש ריבועים: $\big((2-4x)-(3x-1)\big)\big((2-4x)+(3x-1)\big)\ge0$, כלומר $(3-7x)(1-x)\ge0$, כלומר $(7x-3)(x-1)\ge0$.`, refs: [] },
            { t: r`מהנחש: $x\le\tfrac37$ או $x\ge1$. מוציאים את $x=\tfrac13$.`, refs: ['L1.snake'] },
          ],
          math: [r`$$x\ne\frac13,\quad|2-4x|\ge|3x-1|$$`, r`$$(2-4x)^2\ge(3x-1)^2$$`, r`$$(7x-3)(x-1)\ge0$$`, r`$$\frac13\ne x\le\frac37\ \text{ או }\ x\ge1$$`],
        }],
      },
    ],
  },
];

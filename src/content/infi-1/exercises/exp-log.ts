import type { ExerciseGroup, Exercise, Graph, Solution, Step } from '../../types';
import { BOOK_PDF } from './_shared';

const r = String.raw;

/**
 * Book, "תרגיל - גבול של פונקציות מעריכיות ולוגריתמיות" (printed 165–166, PDF 168–169), the numbers homework.md assigned at
 * lesson 5. Its row reads right to left as "שאלה 1 (אי־זוגיים), 2.1, 2.3, שאלה 3 (זוגיים), 4.1, 4.3, 4.4, 5.2, 5.3, 5.5, 6, 7":
 * 1.1, 1.3, 1.5, 1.7, 2.1, 2.3, 3.2, 3.4, 3.6, 3.8, 4.1, 4.3, 4.4, 5.2, 5.3, 5.5, 6, 7. Solutions follow lesson 5 in the style
 * of `answers 1/פתרון מעריכיות ולוגריתמיות.pdf` (the same file is on Moodle under "פתרון מטלות מחוברת אינפי 2"). Answers are
 * checked against the key on printed 166 (PDF 169); "log" in the book is base 10. Ids: E10000–E10999, G1000–G1099.
 */
const st = (t: string, refs: string[], why?: string): Step => ({ t, refs, ...(why ? { why } : {}) });
const sol = (id: string, answer: string, steps: Step[], math: string[], graph?: Graph): Solution =>
  ({ id, kind: 'L5', label: r`פתרון`, answer, steps, math, ...(graph ? { graph } : {}) });
const ex = (id: string, num: string, prob: string, s: Solution): Exercise => ({ id, num, prob, sols: [s] });

const CALC = r`<p>חשבו את הגבול:</p>`;
const SIDES = r`<p>חשבו את הגבולות החד־צדדיים וקבעו האם קיים הגבול:</p>`;
const EXPLN = r`<p>אם $f(x)=[g(x)]^{h(x)}$ כאשר $g(x)>0$, אז $g(x)=e^{\ln[g(x)]}$ ולכן $f(x)=e^{h(x)\ln[g(x)]}$. היעזרו בכך על מנת למצוא את הגבול:</p>`;

export const expLog: ExerciseGroup[] = [
  {
    id: 'G1000', lesson: 'L5', homework: 'L5', title: r`גבולות של מעריכיות ולוגריתמיות`, pdf: BOOK_PDF, page: 168,
    ex: [
      ex('E10000', r`1.1`, CALC + r`$$\lim_{x\to1}2^{\sqrt{x^2-1}}$$`, sol('E10000.a',
        r`לא קיים: הפונקציה לא מוגדרת משמאל ל־$1$`,
        [st(r`$\sqrt{x^2-1}$ מוגדרת ל־$x\ge1$ או $x\le-1$, וזה גם תחום ההגדרה של $2^{\sqrt{x^2-1}}$ (המעריכית מוגדרת לכל מעריך).`, ['L1.domain', 'L5.exp-rules']),
         st(r`בקטע $(-1,1)$, כלומר משמאל ל־$1$, הפונקציה לא מוגדרת, ולכן הגבול הדו־צדדי לא קיים.`, ['L4.one-sided'], r`מימין הגבול קיים: $2^{\sqrt0}=1$.`)],
        [r`$$x^2-1\ge0\iff x\ge1\ \text{או}\ x\le-1$$`, r`לא מוגדרת משמאל ל־$1$ $\Rightarrow$ $\nexists\lim_{x\to1}2^{\sqrt{x^2-1}}$.`])),
      ex('E10001', r`1.3`, CALC + r`$$\lim_{x\to2}0.1^{\left(\frac{x^3-3x-2}{x^3-x^2-4}\right)}$$`, sol('E10001.a',
        r`$0.1^{\frac98}\approx0.075$`,
        [st(r`מציבים $t=\dfrac{x^3-3x-2}{x^3-x^2-4}$. ב־$2$: $\tfrac00$, ושני הפולינומים מתחלקים ב־$x-2$: $\dfrac{(x-2)(x^2+2x+1)}{(x-2)(x^2+x+2)}\to\dfrac98$.`, ['L1.root-thm', 'L2.limit-cancel', 'L5.substitution']),
         st(r`$0.1^t$ רציפה, ולכן $\lim_{t\to\frac98}0.1^t=0.1^{\frac98}\approx0.075$.`, ['L5.exp-rules'])],
        [r`$$t=\frac{(x-2)(x^2+2x+1)}{(x-2)(x^2+x+2)}\xrightarrow[x\to2]{}\frac98$$`, r`$$\lim_{x\to2}0.1^t=0.1^{\frac98}\approx0.075$$`])),
      ex('E10002', r`1.5`, CALC + r`$$\lim_{x\to\infty}\log_2\left(\frac{x^3+5x^2-7}{2x^3+x-1}\right)$$`, sol('E10002.a',
        r`$-1$`,
        [st(r`$t=\dfrac{x^3+5x^2-7}{2x^3+x-1}$: מעלות שוות, $t\xrightarrow[x\to\infty]{}\tfrac12>0$.`, ['L4.highest-power', 'L5.substitution']),
         st(r`$\log_2$ רציפה ב־$\tfrac12$: הגבול $\log_2\tfrac12=-1$.`, ['L5.log-rules'])],
        [r`$$t=\frac{x^3+5x^2-7}{2x^3+x-1}\xrightarrow[x\to\infty]{}\frac12,\qquad\lim\log_2t=\log_2\frac12=-1$$`])),
      ex('E10003', r`1.7`, CALC + r`$$\lim_{x\to\infty}\log_{0.1}\left(\frac x{\sqrt{x^2-1}+x}\right)$$`, sol('E10003.a',
        r`$\log2$`,
        [st(r`הפנימית: מוציאים $x$ מהשורש, $\sqrt{x^2-1}=|x|\sqrt{1-\frac1{x^2}}=x\sqrt{1-\frac1{x^2}}$ ב־$\infty$. לכן $\dfrac x{x\sqrt{1-\frac1{x^2}}+x}=\dfrac1{\sqrt{1-\frac1{x^2}}+1}\to\dfrac12$.`, ['L4.highest-power']),
         st(r`$\log_{0.1}$ רציפה ב־$\tfrac12$: הגבול $\log_{0.1}\tfrac12$. במעבר בסיס ל־$10$: $\dfrac{\log\frac12}{\log0.1}=\dfrac{-\log2}{-1}=\log2$.`, ['L5.log-rules', 'L5.substitution'])],
        [r`$$\lim_{x\to\infty}\frac x{\sqrt{x^2-1}+x}=\lim_{x\to\infty}\frac1{\sqrt{1-\frac1{x^2}}+1}=\frac12$$`, r`$$\lim_{x\to\infty}\log_{0.1}(\dots)=\log_{0.1}\frac12=\frac{\log\frac12}{\log0.1}=\frac{-\log2}{-1}=\log2$$`])),
    ],
  },
  {
    id: 'G1001', lesson: 'L5', homework: 'L5', title: r`גבולות חד־צדדיים עם מעריכיות`, pdf: BOOK_PDF, page: 168,
    ex: [
      ex('E10004', r`2.1`, SIDES + r`$$\lim_{x\to0}\frac1{1-e^{\frac1x}}$$`, sol('E10004.a',
        r`מימין $0$, משמאל $1$: הגבול לא קיים`,
        [st(r`מימין: $\tfrac1x\to\infty$, ולכן $e^{\frac1x}\to e^\infty=\infty$ ($e>1$) והמכנה $\to-\infty$: הגבול $\left(\tfrac1{-\infty}\right)=0$.`, ['L5.substitution', 'L5.e-ln']),
         st(r`משמאל: $\tfrac1x\to-\infty$, ולכן $e^{\frac1x}\to e^{-\infty}=0$: הגבול $\tfrac1{1-0}=1$.`, ['L5.exp-log-infinity']),
         st(r`הצדדים שונים, ולכן $\lim_{x\to0}$ לא קיים.`, ['L4.one-sided'])],
        [r`$$\lim_{x\to0^+}\frac1{1-e^{\frac1x}}=\left(\frac1{1-\infty}\right)=0,\qquad\lim_{x\to0^-}\frac1{1-e^{\frac1x}}=\frac1{1-0}=1$$`, r`$$0\ne1\ \Rightarrow\ \nexists\lim_{x\to0}$$`])),
      ex('E10005', r`2.3`, SIDES + r`$$\lim_{x\to0}\frac3{2-e^{\cot x}}$$`, sol('E10005.a',
        r`מימין $0$, משמאל $\tfrac32$: הגבול לא קיים`,
        [st(r`$\cot x=\tfrac{\cos x}{\sin x}$: $\cos x\to1$ ו־$\sin x\to0^\pm$, ולכן $\lim_{x\to0^+}\cot x=\infty$ ו־$\lim_{x\to0^-}\cot x=-\infty$.`, ['L4.c-over-zero']),
         st(r`מימין $e^{\cot x}\to\infty$: $\left(\tfrac3{2-\infty}\right)=0$. משמאל $e^{\cot x}\to0$: $\tfrac3{2-0}=\tfrac32$.`, ['L5.e-ln', 'L5.substitution']),
         st(r`הצדדים שונים: $\lim_{x\to0}$ לא קיים.`, ['L4.one-sided'])],
        [r`$$\lim_{x\to0^+}\frac3{2-e^{\cot x}}=\left(\frac3{2-e^\infty}\right)=0,\qquad\lim_{x\to0^-}\frac3{2-e^{\cot x}}=\frac3{2-e^{-\infty}}=\frac32$$`, r`$$0\ne\frac32\ \Rightarrow\ \nexists\lim_{x\to0}$$`])),
    ],
  },
  {
    id: 'G1002', lesson: 'L5', homework: 'L5', title: r`גבולות: אחד בחזקת אינסוף, ולוגריתמים`, pdf: BOOK_PDF, page: 168,
    ex: [
      ex('E10006', r`3.2`, CALC + r`$$\lim_{x\to\infty}\left(1+\frac1{x^3}\right)^{3x+1}$$`, sol('E10006.a',
        r`$1$`,
        [st(r`הבסיס $\to1$ והמעריך $\to\infty$: $1^\infty$, לא מוגדר. כופלים ומחלקים את המעריך ב־$x^3$, כדי שיופיע $\left(1+\tfrac1t\right)^t$ עם $t=x^3$:`, ['L4.inf-arith', 'L5.one-infinity']),
         st(r`$\left[\left(1+\frac1{x^3}\right)^{x^3}\right]^{\frac{3x+1}{x^3}}$. הבסיס $\to e$ ($t=x^3\to\infty$), והמעריך $\tfrac{3x+1}{x^3}\to0$ (מעלת המכנה גדולה). לכן הגבול $e^0=1$.`, ['L5.one-infinity', 'L5.exp-ln', 'L4.highest-power'])],
        [r`$$\lim_{x\to\infty}\left(1+\frac1{x^3}\right)^{3x+1}=\lim_{x\to\infty}\left[\left(1+\frac1{x^3}\right)^{x^3}\right]^{\frac{3x+1}{x^3}}=e^0=1$$`])),
      ex('E10007', r`3.4`, CALC + r`$$\lim_{x\to0}(1-4x)^{\frac{7-3x}x}$$`, sol('E10007.a',
        r`$e^{-28}=\tfrac1{e^{28}}$`,
        [st(r`$1^{\pm\infty}$. הצורה $(1+t)^{\frac1t}\to e$ עם $t=-4x\to0$: כותבים את המעריך $\tfrac{7-3x}x=\tfrac1{-4x}\cdot(-4)(7-3x)$.`, ['L5.one-infinity']),
         st(r`$\left[(1-4x)^{\frac1{-4x}}\right]^{-4(7-3x)}$: הבסיס $\to e$, המעריך $\to-28$. הגבול $e^{-28}$.`, ['L5.exp-ln'])],
        [r`$$\lim_{x\to0}(1-4x)^{\frac{7-3x}x}=\lim_{x\to0}\left[(1-4x)^{\frac1{-4x}}\right]^{-4(7-3x)}=e^{-28}=\frac1{e^{28}}$$`])),
      ex('E10008', r`3.6`, CALC + r`$$\lim_{x\to\infty}\frac{\ln x}{2-\ln x}$$`, sol('E10008.a',
        r`$-1$`,
        [st(r`$\ln x\to\infty$, ולכן הביטוי מהצורה $\tfrac\infty\infty$. מחלקים מונה ומכנה ב־$\ln x$: $\dfrac1{\frac2{\ln x}-1}$.`, ['L5.e-ln']),
         st(r`$\tfrac2{\ln x}\to0$, ולכן הגבול $\tfrac1{0-1}=-1$.`, ['L3.laws'])],
        [r`$$\lim_{x\to\infty}\frac{\ln x}{2-\ln x}=\lim_{x\to\infty}\frac1{\frac2{\ln x}-1}=\frac1{0-1}=-1$$`])),
      ex('E10009', r`3.8`, CALC + r`$$\lim_{x\to\infty}\left[\ln(3x-1)-\ln(x+2)\right]$$`, sol('E10009.a',
        r`$\ln3$`,
        [st(r`$\infty-\infty$. לפי חוק הלוגריתמים (ל־$x>\tfrac13$ שני הביטויים חיוביים): $\ln(3x-1)-\ln(x+2)=\ln\dfrac{3x-1}{x+2}$.`, ['L5.log-rules', 'L5.e-ln']),
         st(r`$\dfrac{3x-1}{x+2}\to3$, ו־$\ln$ רציפה ב־$3$: הגבול $\ln3$.`, ['L4.highest-power', 'L5.substitution'])],
        [r`$$\lim_{x\to\infty}\left[\ln(3x-1)-\ln(x+2)\right]=\lim_{x\to\infty}\ln\frac{3x-1}{x+2}=\ln3$$`])),
    ],
  },
  {
    id: 'G1003', lesson: 'L5', homework: 'L5', title: r`חזקה עם בסיס ומעריך משתנים`, pdf: BOOK_PDF, page: 168,
    ex: [
      ex('E10010', r`4.1`, EXPLN + r`$$\lim_{x\to\infty}x^{-\ln x}$$`, sol('E10010.a',
        r`$0$`,
        [st(r`$x^{-\ln x}=e^{-\ln x\cdot\ln x}=e^{-(\ln x)^2}$.`, ['L5.exp-ln']),
         st(r`$t=(\ln x)^2\xrightarrow[x\to\infty]{}\infty$, ולכן $e^{-t}\to e^{-\infty}=0$.`, ['L5.substitution', 'L5.exp-log-infinity'])],
        [r`$$\lim_{x\to\infty}x^{-\ln x}=\lim_{x\to\infty}e^{-(\ln x)^2}\underset{t=(\ln x)^2\to\infty}{=}\lim_{t\to\infty}e^{-t}=0$$`])),
      ex('E10011', r`4.3`, EXPLN + r`$$\lim_{x\to0^+}x^{\frac1{\sin x}}$$`, sol('E10011.a',
        r`$0$`,
        [st(r`$x^{\frac1{\sin x}}=e^{\frac1{\sin x}\cdot\ln x}$. מחשבים את הגבול של המעריך.`, ['L5.exp-ln']),
         st(r`$\sin x\to0^+$, ולכן $\tfrac1{\sin x}\to\infty$; ו־$\ln x\to-\infty$. המכפלה $\infty\cdot(-\infty)=-\infty$.`, ['L4.c-over-zero', 'L5.exp-log-infinity', 'L4.inf-arith']),
         st(r`הגבול $e^{-\infty}=0$.`, ['L5.exp-log-infinity'])],
        [r`$$\lim_{x\to0^+}\frac{\ln x}{\sin x}=\left(\frac{-\infty}{0^+}\right)=-\infty$$`, r`$$\lim_{x\to0^+}x^{\frac1{\sin x}}=\lim_{x\to0^+}e^{\frac{\ln x}{\sin x}}=e^{-\infty}=0$$`])),
      ex('E10012', r`4.4`, EXPLN + r`$$\lim_{x\to0^+}(\tan x)^{\cot x}$$`, sol('E10012.a',
        r`$0$`,
        [st(r`$(\tan x)^{\cot x}=e^{\cot x\cdot\ln(\tan x)}$ ($\tan x>0$ מימין ל־$0$). זו צורה $0^\infty$.`, ['L5.exp-ln']),
         st(r`$\tan x\to0^+$, ולכן $\ln(\tan x)\to\ln0^+=-\infty$; ו־$\cot x\to\infty$. המעריך $\to-\infty$.`, ['L5.substitution', 'L5.exp-log-infinity', 'L4.inf-arith']),
         st(r`הגבול $e^{-\infty}=0$.`, ['L5.exp-log-infinity'], r`$0^\infty$ תמיד $0$: $e^{\infty\cdot\ln0^+}=e^{-\infty}$. רק $1^\infty$, $\infty^0$ ו־$0^0$ הן צורות לא מוגדרות.`)],
        [r`$$\lim_{x\to0^+}\cot x\cdot\ln(\tan x)=\infty\cdot(-\infty)=-\infty$$`, r`$$\lim_{x\to0^+}(\tan x)^{\cot x}=\lim_{x\to0^+}e^{\cot x\ln(\tan x)}=e^{-\infty}=0$$`])),
    ],
  },
  {
    id: 'G1004', lesson: 'L5', homework: 'L5', title: r`גבולות: לוגריתם, ואחד בחזקת אינסוף`, pdf: BOOK_PDF, page: 169,
    ex: [
      ex('E10013', r`5.2`, CALC + r`$$\lim_{x\to0}\frac{\ln\left(\frac{x+1}{1-2x}\right)}x$$`, sol('E10013.a',
        r`$3$`,
        [st(r`$\tfrac00$. מכניסים את $\tfrac1x$ לתוך הלוגריתם: $\tfrac1x\ln\frac{x+1}{1-2x}=\ln\left[\left(\frac{x+1}{1-2x}\right)^{\frac1x}\right]$ (*).`, ['L5.log-rules']),
         st(r`בפנים $1^{\pm\infty}$: $\dfrac{x+1}{1-2x}=1+\dfrac{3x}{1-2x}$, ועם $t=\tfrac{3x}{1-2x}\to0$: $\left[\left(1+t\right)^{\frac1t}\right]^{\frac3{1-2x}}\to e^3$.`, ['L5.one-infinity', 'L5.exp-ln']),
         st(r`חוזרים ל־(*): $\ln$ רציפה ב־$e^3$, ולכן הגבול $\ln e^3=3$.`, ['L5.substitution'])],
        [r`$$\lim_{x\to0}\left(\frac{x+1}{1-2x}\right)^{\frac1x}=\lim_{x\to0}\left[\left(1+\frac{3x}{1-2x}\right)^{\frac{1-2x}{3x}}\right]^{\frac3{1-2x}}=e^3$$`, r`$$\lim_{x\to0}\frac{\ln\left(\frac{x+1}{1-2x}\right)}x=\ln\left(\lim_{x\to0}\left(\frac{x+1}{1-2x}\right)^{\frac1x}\right)=\ln e^3=3$$`])),
      ex('E10014', r`5.3`, CALC + r`$$\lim_{x\to\infty}\left(\frac{e^x+10}{e^x+5}\right)^{e^x}$$`, sol('E10014.a',
        r`$e^5$`,
        [st(r`מציבים $t=e^x\xrightarrow[x\to\infty]{}\infty$: $\left(\dfrac{t+10}{t+5}\right)^t$, בסיס $\to1$ ומעריך $\to\infty$.`, ['L5.substitution', 'L5.exp-log-infinity']),
         st(r`$\dfrac{t+10}{t+5}=1+\dfrac5{t+5}=1+\dfrac1{\frac{t+5}5}$, ולכן $\left[\left(1+\frac1{\frac{t+5}5}\right)^{\frac{t+5}5}\right]^{\frac{5t}{t+5}}\to e^5$.`, ['L5.one-infinity', 'L5.exp-ln'])],
        [r`$$\lim_{x\to\infty}\left(\frac{e^x+10}{e^x+5}\right)^{e^x}\underset{t=e^x}{=}\lim_{t\to\infty}\left[\left(1+\frac1{\frac{t+5}5}\right)^{\frac{t+5}5}\right]^{\frac{5t}{t+5}}=e^5$$`])),
      ex('E10015', r`5.5`, CALC + r`$$\lim_{x\to0^+}(1+x)^{\frac{\sin x}{x^3}}$$`, sol('E10015.a',
        r`$\infty$`,
        [st(r`$1+x\to1$ ו־$\tfrac{\sin x}{x^3}=\tfrac{\sin x}x\cdot\tfrac1{x^2}\to1\cdot\infty=\infty$: $1^\infty$.`, ['L5.sin-limit', 'L4.inf-arith']),
         st(r`$(1+x)^{\frac{\sin x}{x^3}}=\left[(1+x)^{\frac1x}\right]^{\frac{\sin x}{x^2}}$: הבסיס $\to e$, והמעריך $\tfrac{\sin x}x\cdot\tfrac1x\to1\cdot\infty=\infty$.`, ['L5.one-infinity']),
         st(r`$e>1$, ולכן $e^\infty=\infty$.`, ['L5.exp-ln', 'L5.exp-log-infinity'], r`בדיוק: $e^{\frac{\sin x}{x^2}\cdot\ln\left[(1+x)^{\frac1x}\right]}$, והמעריך $\infty\cdot\ln e=\infty$.`)],
        [r`$$\lim_{x\to0^+}(1+x)^{\frac{\sin x}{x^3}}=\lim_{x\to0^+}\left[(1+x)^{\frac1x}\right]^{\frac{\sin x}x\cdot\frac1x}=e^\infty=\infty$$`])),
    ],
  },
  {
    id: 'G1005', lesson: 'L5', homework: 'L5', title: r`אסימפטוטות של חזקות משתנות`, pdf: BOOK_PDF, page: 169,
    ex: [
      ex('E10016', r`6`, r`<p>האם לפונקציה $f(x)=\left(\dfrac{x+a}{x-a}\right)^x$, $a\ne0$, אסימפטוטות אופקיות? אם כן, מצאו אותן.</p>`, sol('E10016.a',
        r`כן: $y=e^{2a}$, ב־$\infty$ וב־$-\infty$`,
        [st(r`ב־$\pm\infty$: $\tfrac{x+a}{x-a}\to1$ והמעריך $\to\pm\infty$: $1^{\pm\infty}$. כותבים $\dfrac{x+a}{x-a}=1+\dfrac{2a}{x-a}$.`, ['L5.one-infinity']),
         st(r`$\left[\left(1+\frac{2a}{x-a}\right)^{\frac{x-a}{2a}}\right]^{\frac{2ax}{x-a}}$: הבסיס $\to e$ (כי $\tfrac{2a}{x-a}\to0$), והמעריך $\to2a$. הגבול $e^{2a}$ בשני הכיוונים.`, ['L5.exp-ln']),
         st(r`גבול סופי באינסוף נותן אסימפטוטה אופקית: $y=e^{2a}$, מימין ומשמאל.`, ['L4.horizontal-asymptote'])],
        [r`$$\lim_{x\to\pm\infty}\left(\frac{x+a}{x-a}\right)^x=\lim_{x\to\pm\infty}\left[\left(1+\frac{2a}{x-a}\right)^{\frac{x-a}{2a}}\right]^{\frac{2ax}{x-a}}=e^{2a}$$`, r`$\Rightarrow$ $y=e^{2a}$ אסימפטוטה אופקית מימין ומשמאל.`])),
      ex('E10017', r`7`, r`<p>האם לפונקציה $f(x)=\left(1+\sin^2x\right)^{\frac1{x^2+x^3}}$ אסימפטוטות אנכיות? אם כן, מצאו אותן.</p>`, sol('E10017.a',
        r`כן: $x=-1$ (ב־$x=0$ הגבול $e$, ולכן אין שם אסימפטוטה)`,
        [st(r`תחום: $1+\sin^2x>0$ תמיד, ו־$x^2+x^3=x^2(1+x)\ne0$: $x\ne0,-1$. אלה המועמדים.`, ['L1.domain', 'L4.vertical-asymptote']),
         st(r`<b>$x=0$:</b> $1^\infty$. $\left[\left(1+\sin^2x\right)^{\frac1{\sin^2x}}\right]^{\frac{\sin^2x}{x^2}\cdot\frac1{1+x}}$: הבסיס $\to e$ ($t=\sin^2x\to0$), המעריך $\to1\cdot1$. הגבול $e$, סופי: אין אסימפטוטה ב־$0$.`, ['L5.one-infinity', 'L5.sin-limit']),
         st(r`<b>$x=-1$:</b> הבסיס $\to1+\sin^21\approx1.708>1$, והמעריך $\tfrac1{x^2(1+x)}\to\pm\infty$ מימין ומשמאל. מימין $1.708^\infty=\infty$, משמאל $1.708^{-\infty}=0$. גבול חד־צדדי אינסופי: $x=-1$ אסימפטוטה אנכית.`, ['L4.c-over-zero', 'L5.exp-log-infinity', 'L4.vertical-asymptote'])],
        [r`$$x\ne0,-1$$`, r`$$\lim_{x\to0}\left[\left(1+\sin^2x\right)^{\frac1{\sin^2x}}\right]^{\frac{\sin^2x}{x^2}\cdot\frac1{1+x}}=e^1\ \Rightarrow\ \text{אין אסימפטוטה ב־}0$$`, r`$$\lim_{x\to-1^+}f=(1+\sin^21)^{\infty}=\infty,\qquad\lim_{x\to-1^-}f=(1+\sin^21)^{-\infty}=0$$`, r`$\Rightarrow$ $x=-1$ אסימפטוטה אנכית.`])),
    ],
  },
];

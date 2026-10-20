import type { ExerciseGroup } from '../../../types';
import { GENERAL_PDF } from './_shared';

const r = String.raw;

/** A one-line solution for an exercise that is a single computation. */
const one = (id: string, label: string, answer: string, t: string, refs: string[], math: string[], why?: string) =>
  [{ id, kind: 'L3' as const, label, answer, steps: [{ t, refs, ...(why ? { why } : {}) }], math }];

/** General booklet, chapter 11: logarithms, assigned at lesson 3 ("פרק 11 - לוגריתמים (עמ' 78-89) - כל הפרק"). Ids: E5000–E5999, G500–G599. PDF pages 77–88 (printed 78–89); pages 77–78 are explanation only. */
export const logs: ExerciseGroup[] = [
  {
    id: 'G500',
    lesson: 'L3',
    homework: 'L3',
    title: r`חישוב לוגריתמים לפי ההגדרה`,
    pdf: GENERAL_PDF,
    page: 79,
    ex: [
      { id: 'E5000', num: r`1`, prob: r`$\log_3 9$`, sols: one('E5000.a', r`לפי ההגדרה`, r`$2$`, r`$3^{\square}=9$: $3^2=9$, ולכן $\log_3 9=2$.`, ['L3.logdef'], [r`$$3^2=9 \;\Rightarrow\; \log_3 9=2$$`]) },
      { id: 'E5001', num: r`2`, prob: r`$\log_7 49$`, sols: one('E5001.a', r`לפי ההגדרה`, r`$2$`, r`$7^{\square}=49$: $7^2=49$, ולכן $\log_7 49=2$.`, ['L3.logdef'], [r`$$7^2=49 \;\Rightarrow\; \log_7 49=2$$`]) },
      { id: 'E5002', num: r`3`, prob: r`$\log_2 16$`, sols: one('E5002.a', r`לפי ההגדרה`, r`$4$`, r`$2^{\square}=16$: $2^4=16$, ולכן $\log_2 16=4$.`, ['L3.logdef'], [r`$$2^4=16 \;\Rightarrow\; \log_2 16=4$$`]) },
      { id: 'E5003', num: r`4`, prob: r`$\log_8 16$`, sols: one('E5003.a', r`בסיס משותף 2`, r`$\tfrac43$`, r`$8^{\square}=16$. שניהם חזקות של 2: $8^x=2^{3x}=2^4 \Rightarrow 3x=4 \Rightarrow x=\tfrac43$.`, ['L3.logdef', 'L2.matchbase', 'L2.samebase'], [r`$$8^x=16 \;\Rightarrow\; 2^{3x}=2^4 \;\Rightarrow\; x=\tfrac43$$`]) },
      { id: 'E5004', num: r`5`, prob: r`$\log_{32} 16$`, sols: one('E5004.a', r`בסיס משותף 2`, r`$\tfrac45$`, r`$32^x=16$: $2^{5x}=2^4 \Rightarrow x=\tfrac45$.`, ['L3.logdef', 'L2.matchbase', 'L2.samebase'], [r`$$2^{5x}=2^4 \;\Rightarrow\; x=\tfrac45$$`]) },
      { id: 'E5005', num: r`6`, prob: r`$\log_{27} 9$`, sols: one('E5005.a', r`בסיס משותף 3`, r`$\tfrac23$`, r`$27^x=9$: $3^{3x}=3^2 \Rightarrow x=\tfrac23$.`, ['L3.logdef', 'L2.matchbase', 'L2.samebase'], [r`$$3^{3x}=3^2 \;\Rightarrow\; x=\tfrac23$$`]) },
      { id: 'E5006', num: r`7`, prob: r`$\log_7 1$`, sols: one('E5006.a', r`לפי ההגדרה`, r`$0$`, r`$7^0=1$, ולכן $\log_7 1=0$. לוגריתם של 1 הוא תמיד 0.`, ['L3.logdef'], [r`$$7^0=1 \;\Rightarrow\; \log_7 1=0$$`]) },
      { id: 'E5007', num: r`8`, prob: r`$\log_3\tfrac1{27}$`, sols: one('E5007.a', r`חזקה שלילית`, r`$-3$`, r`$3^{\square}=\tfrac1{27}$: $3^{-3}=\tfrac1{3^3}=\tfrac1{27}$, ולכן $\log_3\tfrac1{27}=-3$.`, ['L3.logdef', 'L2.powmeaning'], [r`$$3^{-3}=\tfrac1{27} \;\Rightarrow\; \log_3\tfrac1{27}=-3$$`]) },
      { id: 'E5008', num: r`9`, prob: r`$\log_{\frac12} 4$`, sols: one('E5008.a', r`בסיס משותף 2`, r`$-2$`, r`$\left(\tfrac12\right)^x=4$: $2^{-x}=2^2 \Rightarrow x=-2$.`, ['L3.logdef', 'L2.matchbase', 'L2.samebase'], [r`$$2^{-x}=2^2 \;\Rightarrow\; x=-2$$`]) },
      { id: 'E5009', num: r`10`, prob: r`$\log_{\frac14} 8$`, sols: one('E5009.a', r`בסיס משותף 2`, r`$-\tfrac32$`, r`$\left(\tfrac14\right)^x=8$: $2^{-2x}=2^3 \Rightarrow -2x=3 \Rightarrow x=-\tfrac32$.`, ['L3.logdef', 'L2.matchbase', 'L2.samebase'], [r`$$2^{-2x}=2^3 \;\Rightarrow\; x=-\tfrac32$$`]) },
      { id: 'E5010', num: r`11`, prob: r`$\log_{\frac14} 32$`, sols: one('E5010.a', r`בסיס משותף 2`, r`$-\tfrac52$`, r`$\left(\tfrac14\right)^x=32$: $2^{-2x}=2^5 \Rightarrow x=-\tfrac52$.`, ['L3.logdef', 'L2.matchbase', 'L2.samebase'], [r`$$2^{-2x}=2^5 \;\Rightarrow\; x=-\tfrac52$$`]) },
      { id: 'E5011', num: r`12`, prob: r`$\log_{\frac32}\tfrac{27}{8}$`, sols: one('E5011.a', r`לפי ההגדרה`, r`$3$`, r`$\left(\tfrac32\right)^{\square}=\tfrac{27}8$: $\left(\tfrac32\right)^3=\tfrac{27}{8}$, ולכן התשובה $3$.`, ['L3.logdef', 'L2.powrules'], [r`$$\left(\tfrac32\right)^3=\tfrac{27}{8} \;\Rightarrow\; \log_{\frac32}\tfrac{27}{8}=3$$`]) },
      { id: 'E5012', num: r`13`, prob: r`$\log_{\frac35}\tfrac{25}{9}$`, sols: one('E5012.a', r`חזקה שלילית`, r`$-2$`, r`$\tfrac{25}{9}=\left(\tfrac53\right)^2=\left(\tfrac35\right)^{-2}$, ולכן התשובה $-2$.`, ['L3.logdef', 'L2.powmeaning'], [r`$$\left(\tfrac35\right)^{-2}=\left(\tfrac53\right)^2=\tfrac{25}{9} \;\Rightarrow\; \log_{\frac35}\tfrac{25}{9}=-2$$`]) },
      { id: 'E5013', num: r`14`, prob: r`$\log_{\sqrt2} 8$`, sols: one('E5013.a', r`בסיס משותף 2`, r`$6$`, r`$\left(\sqrt2\right)^x=8$: $2^{x/2}=2^3 \Rightarrow x=6$.`, ['L3.logdef', 'H.root', 'L2.samebase'], [r`$$2^{\frac x2}=2^3 \;\Rightarrow\; x=6$$`]) },
      { id: 'E5014', num: r`15`, prob: r`$\log_{\sqrt3} 9$`, sols: one('E5014.a', r`בסיס משותף 3`, r`$4$`, r`$\left(\sqrt3\right)^x=9$: $3^{x/2}=3^2 \Rightarrow x=4$.`, ['L3.logdef', 'H.root', 'L2.samebase'], [r`$$3^{\frac x2}=3^2 \;\Rightarrow\; x=4$$`]) },
      { id: 'E5015', num: r`16`, prob: r`$\log_5\sqrt[3]{25}$`, sols: one('E5015.a', r`שורש כחזקה`, r`$\tfrac23$`, r`$\sqrt[3]{25}=25^{1/3}=5^{2/3}$, ולכן $\log_5 5^{2/3}=\tfrac23$.`, ['L3.logdef', 'H.root'], [r`$$\sqrt[3]{25}=5^{\frac23} \;\Rightarrow\; \log_5\sqrt[3]{25}=\tfrac23$$`]) },
      { id: 'E5016', num: r`17`, prob: r`$\log_2\sqrt[3]{32}$`, sols: one('E5016.a', r`שורש כחזקה`, r`$\tfrac53$`, r`$\sqrt[3]{32}=2^{5/3}$, ולכן התשובה $\tfrac53$.`, ['L3.logdef', 'H.root'], [r`$$\sqrt[3]{32}=2^{\frac53} \;\Rightarrow\; \log_2\sqrt[3]{32}=\tfrac53$$`]) },
      { id: 'E5017', num: r`18`, prob: r`$\log_5 5\sqrt5$`, sols: one('E5017.a', r`שורש כחזקה`, r`$\tfrac32$`, r`$5\sqrt5=5^1\cdot5^{1/2}=5^{3/2}$, ולכן התשובה $\tfrac32$.`, ['L3.logdef', 'H.root', 'L2.powrules'], [r`$$5\sqrt5=5^{\frac32} \;\Rightarrow\; \log_5 5\sqrt5=\tfrac32$$`]) },
      { id: 'E5018', num: r`19`, prob: r`$\log_3 27\sqrt3$`, sols: one('E5018.a', r`שורש כחזקה`, r`$\tfrac72$`, r`$27\sqrt3=3^3\cdot3^{1/2}=3^{7/2}$, ולכן התשובה $\tfrac72=3.5$.`, ['L3.logdef', 'H.root', 'L2.powrules'], [r`$$27\sqrt3=3^{\frac72} \;\Rightarrow\; \log_3 27\sqrt3=\tfrac72$$`]) },
      { id: 'E5019', num: r`20`, prob: r`$\log_a a^2$`, sols: one('E5019.a', r`לפי ההגדרה`, r`$2$`, r`$a^{\square}=a^2$: המעריך הוא $2$, לכל בסיס $0<a\ne1$.`, ['L3.logdef'], [r`$$\log_a a^2=2$$`]) },
    ],
  },
  {
    id: 'G501',
    lesson: 'L3',
    homework: 'L3',
    title: r`חישוב ביטויים בחוקי הלוגריתמים`,
    pdf: GENERAL_PDF,
    page: 80,
    ex: [
      { id: 'E5020', num: r`1`, prob: r`$\log_6 9+\log_6 4=x$`, sols: one('E5020.a', r`איחוד לוגריתמים`, r`$x=2$`, r`סכום לוגריתמים באותו בסיס הוא לוגריתם של המכפלה: $\log_6(9\cdot4)=\log_6 36=2$.`, ['L3.logprod', 'L3.logdef'], [r`$$\log_6(9\cdot4)=\log_6 36=2$$`]) },
      { id: 'E5021', num: r`2`, prob: r`$\log_6 27+\log_6 4+\log_6 2=x$`, sols: one('E5021.a', r`איחוד לוגריתמים`, r`$x=3$`, r`$\log_6(27\cdot4\cdot2)=\log_6 216=3$, כי $6^3=216$.`, ['L3.logprod', 'L3.logdef'], [r`$$\log_6(27\cdot4\cdot2)=\log_6 216=3$$`]) },
      { id: 'E5022', num: r`3`, prob: r`$\log_3 54-\log_3 2=x$`, sols: one('E5022.a', r`איחוד לוגריתמים`, r`$x=3$`, r`הפרש לוגריתמים הוא לוגריתם של המנה: $\log_3\tfrac{54}{2}=\log_3 27=3$.`, ['L3.logquot', 'L3.logdef'], [r`$$\log_3\tfrac{54}{2}=\log_3 27=3$$`]) },
      { id: 'E5023', num: r`4`, prob: r`$\log_2 12+\log_2 4-\log_2 3=x$`, sols: one('E5023.a', r`איחוד לוגריתמים`, r`$x=4$`, r`$\log_2\tfrac{12\cdot4}{3}=\log_2 16=4$.`, ['L3.logprod', 'L3.logquot', 'L3.logdef'], [r`$$\log_2\tfrac{12\cdot4}{3}=\log_2 16=4$$`]) },
      { id: 'E5024', num: r`5`, prob: r`$\log_{27} 72-3\log_{27} 2=x$`, sols: one('E5024.a', r`מקדם נכנס כמעריך`, r`$x=\tfrac23$`, r`$3\log_{27}2=\log_{27}8$, ואז $\log_{27}\tfrac{72}{8}=\log_{27}9$. $27^{x}=9 \Rightarrow 3^{3x}=3^2 \Rightarrow x=\tfrac23$.`, ['L3.logpow', 'L3.logquot', 'L3.logdef', 'L2.samebase'], [r`$$\log_{27}\tfrac{72}{2^3}=\log_{27}9$$`, r`$$3^{3x}=3^2 \;\Rightarrow\; x=\tfrac23$$`]) },
      { id: 'E5025', num: r`6`, prob: r`$\log_2 6-\log_2 3-\log_2 8=x$`, sols: one('E5025.a', r`איחוד לוגריתמים`, r`$x=-2$`, r`$\log_2\tfrac{6}{3\cdot8}=\log_2\tfrac14=-2$, כי $2^{-2}=\tfrac14$.`, ['L3.logquot', 'L3.logdef', 'L2.powmeaning'], [r`$$\log_2\tfrac{6}{3\cdot8}=\log_2\tfrac14=-2$$`]) },
      { id: 'E5026', num: r`7`, prob: r`$2\log_6 2+\log_6 54=x$`, sols: one('E5026.a', r`מקדם נכנס כמעריך`, r`$x=3$`, r`$2\log_6 2=\log_6 4$, ואז $\log_6(4\cdot54)=\log_6 216=3$.`, ['L3.logpow', 'L3.logprod', 'L3.logdef'], [r`$$\log_6(2^2\cdot54)=\log_6 216=3$$`]) },
      { id: 'E5027', num: r`8`, prob: r`$\log 75+2\log 2-\log 3=x$`, sols: one('E5027.a', r`מקדם נכנס כמעריך`, r`$x=2$`, r`בסיס 10. $\log\tfrac{75\cdot4}{3}=\log 100=2$.`, ['L3.logpow', 'L3.logprod', 'L3.logquot', 'L3.logdef'], [r`$$\log\tfrac{75\cdot2^2}{3}=\log 100=2$$`], r`כשלא כתוב בסיס, הבסיס הוא 10.`) },
      { id: 'E5028', num: r`9`, prob: r`$\log_3 8+2\log_3 9-\log_3 24=x$`, sols: one('E5028.a', r`מקדם נכנס כמעריך`, r`$x=3$`, r`$\log_3\tfrac{8\cdot81}{24}=\log_3 27=3$.`, ['L3.logpow', 'L3.logprod', 'L3.logquot', 'L3.logdef'], [r`$$\log_3\tfrac{8\cdot9^2}{24}=\log_3 27=3$$`]) },
      { id: 'E5029', num: r`10`, prob: r`$2\log_5 3-\log_5 45=x$`, sols: one('E5029.a', r`מקדם נכנס כמעריך`, r`$x=-1$`, r`$\log_5\tfrac{9}{45}=\log_5\tfrac15=-1$.`, ['L3.logpow', 'L3.logquot', 'L3.logdef'], [r`$$\log_5\tfrac{3^2}{45}=\log_5\tfrac15=-1$$`]) },
      { id: 'E5030', num: r`11`, prob: r`$\log 200+\tfrac12\log 25=x$`, sols: one('E5030.a', r`מקדם נכנס כמעריך`, r`$x=3$`, r`$\tfrac12\log 25=\log 25^{1/2}=\log 5$, ואז $\log(200\cdot5)=\log 1000=3$.`, ['L3.logpow', 'L3.logprod', 'L3.logdef', 'H.root'], [r`$$\log(200\cdot\sqrt{25})=\log 1000=3$$`]) },
      { id: 'E5031', num: r`12`, prob: r`$\log_6 18+\tfrac12\log_6 4=x$`, sols: one('E5031.a', r`מקדם נכנס כמעריך`, r`$x=2$`, r`$\tfrac12\log_6 4=\log_6 2$, ואז $\log_6(18\cdot2)=\log_6 36=2$.`, ['L3.logpow', 'L3.logprod', 'L3.logdef'], [r`$$\log_6(18\cdot\sqrt4)=\log_6 36=2$$`]) },
      { id: 'E5032', num: r`13`, prob: r`$\log_4 32+\tfrac13\log_4 1=x$`, sols: one('E5032.a', r`לוג של 1`, r`$x=\tfrac52$`, r`$\log_4 1=0$, נשאר $\log_4 32$: $2^{2x}=2^5 \Rightarrow x=\tfrac52$.`, ['L3.logdef', 'L2.samebase'], [r`$$\log_4 1=0$$`, r`$$4^x=32 \;\Rightarrow\; 2^{2x}=2^5 \;\Rightarrow\; x=\tfrac52$$`]) },
      { id: 'E5033', num: r`14`, prob: r`$\tfrac23\log 8+2\log 5=x$`, sols: one('E5033.a', r`מקדם נכנס כמעריך`, r`$x=2$`, r`$\tfrac23\log 8=\log 8^{2/3}=\log 4$ ו־$2\log5=\log 25$. $\log(4\cdot25)=\log100=2$.`, ['L3.logpow', 'L3.logprod', 'L3.logdef', 'H.root'], [r`$$8^{\frac23}=\left(\sqrt[3]8\right)^2=4$$`, r`$$\log(4\cdot25)=\log 100=2$$`]) },
      { id: 'E5034', num: r`15`, prob: r`$\log_5 200-\tfrac34\log_5 16=x$`, sols: one('E5034.a', r`מקדם נכנס כמעריך`, r`$x=2$`, r`$16^{3/4}=\left(\sqrt[4]{16}\right)^3=8$, ואז $\log_5\tfrac{200}{8}=\log_5 25=2$.`, ['L3.logpow', 'L3.logquot', 'L3.logdef', 'H.root'], [r`$$16^{\frac34}=2^3=8$$`, r`$$\log_5\tfrac{200}{8}=\log_5 25=2$$`]) },
      { id: 'E5035', num: r`16`, prob: r`$\log_6 12+\tfrac13\left(\log_6 54-\log_6 2\right)=x$`, sols: one('E5035.a', r`קודם הסוגריים`, r`$x=2$`, r`בסוגריים: $\log_6\tfrac{54}{2}=\log_6 27$, ושליש ממנו $\log_6 27^{1/3}=\log_6 3$. ואז $\log_6(12\cdot3)=\log_6 36=2$.`, ['L3.logquot', 'L3.logpow', 'L3.logprod', 'L3.logdef'], [r`$$\tfrac13\log_6 27=\log_6 3$$`, r`$$\log_6(12\cdot3)=\log_6 36=2$$`]) },
      { id: 'E5036', num: r`17`, prob: r`$\log_3 54-\tfrac12\left(\log_3 24-\log_3 6\right)=x$`, sols: one('E5036.a', r`קודם הסוגריים`, r`$x=3$`, r`בסוגריים: $\log_3 4$, וחצי ממנו $\log_3 2$. ואז $\log_3\tfrac{54}{2}=\log_3 27=3$.`, ['L3.logquot', 'L3.logpow', 'L3.logdef'], [r`$$\tfrac12\log_3 4=\log_3 2$$`, r`$$\log_3\tfrac{54}{2}=\log_3 27=3$$`]) },
      { id: 'E5037', num: r`18`, prob: r`$3\log_6 3+\log_6 4+\tfrac12\left(\log_6 44-\log_6 11\right)=x$`, sols: one('E5037.a', r`קודם הסוגריים`, r`$x=3$`, r`בסוגריים: $\log_6 4$, וחצי ממנו $\log_6 2$. $3\log_6 3=\log_6 27$. ואז $\log_6(27\cdot4\cdot2)=\log_6 216=3$.`, ['L3.logquot', 'L3.logpow', 'L3.logprod', 'L3.logdef'], [r`$$\tfrac12\log_6 4=\log_6 2,\quad 3\log_6 3=\log_6 27$$`, r`$$\log_6(27\cdot4\cdot2)=\log_6 216=3$$`]) },
      { id: 'E5038', num: r`19`, prob: r`$\log_2 10+\log_2 8-\tfrac12\left(\log_2 150-\log_2 6\right)=x$`, sols: one('E5038.a', r`קודם הסוגריים`, r`$x=4$`, r`בסוגריים: $\log_2 25$, וחצי ממנו $\log_2 5$. ואז $\log_2\tfrac{10\cdot8}{5}=\log_2 16=4$.`, ['L3.logquot', 'L3.logpow', 'L3.logprod', 'L3.logdef'], [r`$$\tfrac12\log_2 25=\log_2 5$$`, r`$$\log_2\tfrac{80}{5}=\log_2 16=4$$`]) },
      { id: 'E5039', num: r`20`, prob: r`$\log_{\frac43}\left(\tfrac12-\tfrac13\right)+5\log_{\frac43} 2-\log_{\frac43} 3=x$`, sols: one('E5039.a', r`קודם הסוגריים`, r`$x=2$`, r`$\tfrac12-\tfrac13=\tfrac16$ ו־$5\log_{4/3}2=\log_{4/3}32$. ואז $\log_{4/3}\tfrac{32}{6\cdot3}=\log_{4/3}\tfrac{16}{9}=2$, כי $\left(\tfrac43\right)^2=\tfrac{16}9$.`, ['L3.logpow', 'L3.logprod', 'L3.logquot', 'L3.logdef'], [r`$$\log_{\frac43}\tfrac{\frac16\cdot32}{3}=\log_{\frac43}\tfrac{16}{9}=2$$`]) },
    ],
  },
  {
    id: 'G502',
    lesson: 'L3',
    homework: 'L3',
    title: r`משוואות לפי הגדרת הלוגריתם`,
    pdf: GENERAL_PDF,
    page: 81,
    ex: [
      { id: 'E5040', num: r`1`, prob: r`$\log_9 x=\tfrac12$`, sols: one('E5040.a', r`מלוג לחזקה`, r`$x=3$`, r`לפי ההגדרה $x=9^{1/2}=\sqrt9=3$.`, ['L3.logtoexp', 'H.root'], [r`$$x=9^{\frac12}=3$$`]) },
      { id: 'E5041', num: r`2`, prob: r`$\log_x 4=2$`, sols: one('E5041.a', r`מלוג לחזקה`, r`$x=2$`, r`$x^2=4$, והבסיס חייב להיות חיובי ושונה מ־1, ולכן $x=2$ (ולא $-2$).`, ['L3.logtoexp', 'L3.logdomain'], [r`$$x^2=4,\ x>0 \;\Rightarrow\; x=2$$`]) },
      { id: 'E5042', num: r`3`, prob: r`$\log_x 8=3$`, sols: one('E5042.a', r`מלוג לחזקה`, r`$x=2$`, r`$x^3=8 \Rightarrow x=2$.`, ['L3.logtoexp'], [r`$$x^3=8 \;\Rightarrow\; x=2$$`]) },
      { id: 'E5043', num: r`4`, prob: r`$\log_9 27=x$`, sols: one('E5043.a', r`בסיס משותף 3`, r`$x=\tfrac32$`, r`$9^x=27$: $3^{2x}=3^3 \Rightarrow x=\tfrac32$.`, ['L3.logdef', 'L2.matchbase', 'L2.samebase'], [r`$$3^{2x}=3^3 \;\Rightarrow\; x=\tfrac32$$`]) },
      { id: 'E5044', num: r`5`, prob: r`$\log_4 8=x$`, sols: one('E5044.a', r`בסיס משותף 2`, r`$x=\tfrac32$`, r`$4^x=8$: $2^{2x}=2^3 \Rightarrow x=\tfrac32$.`, ['L3.logdef', 'L2.matchbase', 'L2.samebase'], [r`$$2^{2x}=2^3 \;\Rightarrow\; x=\tfrac32$$`]) },
      { id: 'E5045', num: r`6`, prob: r`$\log_3(2x-1)=2$`, sols: one('E5045.a', r`מלוג לחזקה`, r`$x=5$`, r`$2x-1=3^2=9 \Rightarrow x=5$. בדיקת תחום: $2\cdot5-1=9>0$.`, ['L3.logtoexp', 'L3.logdomain'], [r`$$2x-1=9 \;\Rightarrow\; x=5$$`]) },
      { id: 'E5046', num: r`7`, prob: r`$\log_2(7x-10)=5$`, sols: one('E5046.a', r`מלוג לחזקה`, r`$x=6$`, r`$7x-10=2^5=32 \Rightarrow x=6$. תחום: $32>0$.`, ['L3.logtoexp', 'L3.logdomain'], [r`$$7x-10=32 \;\Rightarrow\; x=6$$`]) },
      { id: 'E5047', num: r`8`, prob: r`$\log_4(5x-3)=2.5$`, sols: one('E5047.a', r`מלוג לחזקה`, r`$x=7$`, r`$5x-3=4^{2.5}=\left(\sqrt4\right)^5=32 \Rightarrow x=7$.`, ['L3.logtoexp', 'H.root'], [r`$$4^{2.5}=2^5=32$$`, r`$$5x-3=32 \;\Rightarrow\; x=7$$`]) },
      { id: 'E5048', num: r`9`, prob: r`$\log_{27}(3x-6)=\tfrac23$`, sols: one('E5048.a', r`מלוג לחזקה`, r`$x=5$`, r`$3x-6=27^{2/3}=\left(\sqrt[3]{27}\right)^2=9 \Rightarrow x=5$.`, ['L3.logtoexp', 'H.root'], [r`$$27^{\frac23}=3^2=9$$`, r`$$3x-6=9 \;\Rightarrow\; x=5$$`]) },
    ],
  },
  {
    id: 'G503',
    lesson: 'L3',
    homework: 'L3',
    title: r`מנות של לוגריתמים בבסיס 10`,
    pdf: GENERAL_PDF,
    page: 81,
    ex: [
      { id: 'E5049', num: r`1`, prob: r`$\dfrac{\log 27}{\log 9}$`, sols: one('E5049.a', r`חזקות של 3`, r`$\tfrac32$`, r`$\log 27=3\log3$ ו־$\log 9=2\log 3$; $\log3$ מצטמצם ונשאר $\tfrac32$.`, ['L3.logpow'], [r`$$\frac{3\log 3}{2\log 3}=\tfrac32$$`], r`אפשר גם בשינוי בסיס: $\frac{\log 27}{\log 9}=\log_9 27=\tfrac32$.`) },
      { id: 'E5050', num: r`2`, prob: r`$\dfrac{\log 8}{\log 16}$`, sols: one('E5050.a', r`חזקות של 2`, r`$\tfrac34$`, r`$\log 8=3\log2$, $\log 16=4\log 2$, ולכן $\tfrac34$.`, ['L3.logpow'], [r`$$\frac{3\log 2}{4\log 2}=\tfrac34$$`]) },
      { id: 'E5051', num: r`3`, prob: r`$\dfrac{\log 8}{\log\sqrt8}$`, sols: one('E5051.a', r`שורש כחזקה`, r`$2$`, r`$\log\sqrt8=\tfrac12\log 8$, ולכן המנה היא $2$.`, ['L3.logpow', 'H.root'], [r`$$\frac{\log 8}{\frac12\log 8}=2$$`]) },
      { id: 'E5052', num: r`4`, prob: r`$\dfrac{\log 24-\log 3}{\log 2}$`, sols: one('E5052.a', r`איחוד במונה`, r`$3$`, r`במונה $\log\tfrac{24}{3}=\log 8=3\log 2$, ולכן המנה $3$.`, ['L3.logquot', 'L3.logpow'], [r`$$\frac{\log 8}{\log 2}=\frac{3\log 2}{\log 2}=3$$`]) },
      { id: 'E5053', num: r`5`, prob: r`$\dfrac{\log 72-\log 8}{\log\sqrt{27}}$`, sols: one('E5053.a', r`איחוד במונה`, r`$\tfrac43$`, r`במונה $\log 9=2\log 3$; במכנה $\log 27^{1/2}=\tfrac32\log 3$. המנה: $2:\tfrac32=\tfrac43$.`, ['L3.logquot', 'L3.logpow', 'H.root'], [r`$$\frac{2\log 3}{\frac32\log 3}=\tfrac43$$`]) },
      { id: 'E5054', num: r`6`, prob: r`$\dfrac{2\log 3+\tfrac12\log 16}{\log 12-\log 2}$`, sols: one('E5054.a', r`איחוד במונה ובמכנה`, r`$2$`, r`מונה: $\log 9+\log 4=\log 36$. מכנה: $\log 6$. $\log 36=2\log 6$, ולכן המנה $2$.`, ['L3.logpow', 'L3.logprod', 'L3.logquot'], [r`$$\frac{\log 36}{\log 6}=\frac{2\log 6}{\log 6}=2$$`]) },
      { id: 'E5055', num: r`7`, prob: r`$\dfrac{1+\log 5}{\log 2+2\log 5}$`, sols: one('E5055.a', r`1 כלוגריתם`, r`$1$`, r`$1=\log 10$. מונה: $\log 10+\log 5=\log 50$. מכנה: $\log 2+\log 25=\log 50$. המנה $1$.`, ['L3.numaslog', 'L3.logpow', 'L3.logprod'], [r`$$\frac{\log(10\cdot5)}{\log(2\cdot25)}=\frac{\log 50}{\log 50}=1$$`]) },
    ],
  },
  {
    id: 'G504',
    lesson: 'L3',
    homework: 'L3',
    title: r`משוואות לוגריתמיות`,
    pdf: GENERAL_PDF,
    page: 82,
    ex: [
      {
        id: 'E5056', num: r`1`, prob: r`$\log_x\left(x^2-6x+12\right)=2$`,
        sols: [{ id: 'E5056.a', kind: 'L3', label: r`מלוג לחזקה`, answer: r`$x=2$`, steps: [
          { t: r`תחום: $x>0$, $x\ne1$, והארגומנט חיובי. לפי ההגדרה $x^2-6x+12=x^2$.`, refs: ['L3.logdomain', 'L3.logtoexp'] },
          { t: r`$-6x+12=0 \Rightarrow x=2$. בתחום, והארגומנט $4-12+12=4>0$.`, refs: [] },
        ], math: [r`$$x^2-6x+12=x^2$$`, r`$$x=2$$`] }],
      },
      {
        id: 'E5057', num: r`2`, prob: r`$\log_x\left(2x^2-5x+4\right)=2$`,
        sols: [{ id: 'E5057.a', kind: 'L3', label: r`מלוג לחזקה`, answer: r`$x=4$`, steps: [
          { t: r`$2x^2-5x+4=x^2 \Rightarrow x^2-5x+4=0 \Rightarrow x=1$ או $x=4$.`, refs: ['L3.logtoexp', 'L1.sumprod'] },
          { t: r`$x=1$ נפסל: בסיס לוגריתם שונה מ־1. נשאר $x=4$, והארגומנט $32-20+4=16>0$.`, refs: ['L3.logdomain'], why: r`בסיס 1 נותן תמיד 1 בכל חזקה, ולכן אינו בסיס לוגריתם.` },
        ], math: [r`$$2x^2-5x+4=x^2$$`, r`$$x^2-5x+4=0 \;\Rightarrow\; x=1,\ 4$$`, r`$$x\ne1 \;\Rightarrow\; x=4$$`] }],
      },
      {
        id: 'E5058', num: r`3`, prob: r`$\log_5\left(\log_2 x\right)=1$`,
        sols: [{ id: 'E5058.a', kind: 'L3', label: r`מבחוץ פנימה`, answer: r`$x=32$`, steps: [
          { t: r`הלוג החיצוני: $\log_2 x=5^1=5$.`, refs: ['L3.logtoexp'] },
          { t: r`הפנימי: $x=2^5=32$.`, refs: ['L3.logtoexp'] },
        ], math: [r`$$\log_2 x=5$$`, r`$$x=2^5=32$$`] }],
      },
      {
        id: 'E5059', num: r`4`, prob: r`$\log_3\left(3^{x+1}+54\right)=2x$`,
        sols: [{ id: 'E5059.a', kind: 'L3', label: r`הצבה $t=3^x$`, answer: r`$x=2$`, steps: [
          { t: r`$3^{x+1}+54=3^{2x}$. עם $t=3^x$: $3t+54=t^2 \Rightarrow t^2-3t-54=0 \Rightarrow t=9$ או $t=-6$.`, refs: ['L3.logtoexp', 'L2.subst', 'H.quad'] },
          { t: r`$t=-6$ נפסל ($3^x>0$). $3^x=9 \Rightarrow x=2$.`, refs: ['L2.exppos', 'L2.samebase'] },
        ], math: [r`$$3\cdot3^x+54=\left(3^x\right)^2$$`, r`$$t^2-3t-54=0 \;\Rightarrow\; t=9$$`, r`$$3^x=9 \;\Rightarrow\; x=2$$`] }],
      },
      {
        id: 'E5060', num: r`5`, prob: r`$\log_2\left(2^x-4\right)=5-x$`,
        sols: [{ id: 'E5060.a', kind: 'L3', label: r`הצבה $t=2^x$`, answer: r`$x=3$`, steps: [
          { t: r`$2^x-4=2^{5-x}=\dfrac{32}{2^x}$. עם $t=2^x$: $t^2-4t-32=0 \Rightarrow t=8$ או $t=-4$.`, refs: ['L3.logtoexp', 'L2.powrules', 'L2.subst', 'H.quad'] },
          { t: r`$2^x=8 \Rightarrow x=3$. הארגומנט $8-4=4>0$.`, refs: ['L2.exppos', 'L2.samebase', 'L3.logdomain'] },
        ], math: [r`$$2^x-4=\frac{32}{2^x}$$`, r`$$t^2-4t-32=0 \;\Rightarrow\; t=8$$`, r`$$x=3$$`] }],
      },
      {
        id: 'E5061', num: r`6`, prob: r`$\dfrac{3}{\log_2 x}+\dfrac{7}{\log_2 x+4}=2$`,
        sols: [{ id: 'E5061.a', kind: 'L3', label: r`הצבה $t=\log_2 x$`, answer: r`$x=8$ או $x=\tfrac14$`, steps: [
          { t: r`$t=\log_2 x$ ($t\ne0,\ t\ne-4$): $\dfrac3t+\dfrac7{t+4}=2$. כופלים ב־$t(t+4)$: $3(t+4)+7t=2t(t+4)$.`, refs: ['L3.logsubst'] },
          { t: r`$2t^2-2t-12=0 \Rightarrow t^2-t-6=0 \Rightarrow t=3$ או $t=-2$.`, refs: ['L1.sumprod'] },
          { t: r`$x=2^3=8$ או $x=2^{-2}=\tfrac14$. שניהם חיוביים.`, refs: ['L3.logtoexp', 'L3.logdomain'] },
        ], math: [r`$$3(t+4)+7t=2t(t+4)$$`, r`$$t^2-t-6=0 \;\Rightarrow\; t=3,\ -2$$`, r`$$x=8,\ \tfrac14$$`] }],
      },
      {
        id: 'E5062', num: r`7`, prob: r`$\log_{\frac12}\left[\left(\tfrac12\right)^x+1\right]=x-1$`,
        sols: [{ id: 'E5062.a', kind: 'L3', label: r`מלוג לחזקה`, answer: r`$x=0$`, steps: [
          { t: r`$\left(\tfrac12\right)^x+1=\left(\tfrac12\right)^{x-1}=2\cdot\left(\tfrac12\right)^x$.`, refs: ['L3.logtoexp', 'L2.powrules'] },
          { t: r`$1=\left(\tfrac12\right)^x \Rightarrow x=0$. הארגומנט $2>0$.`, refs: ['L2.samebase'] },
        ], math: [r`$$\left(\tfrac12\right)^x+1=2\left(\tfrac12\right)^x$$`, r`$$\left(\tfrac12\right)^x=1 \;\Rightarrow\; x=0$$`] }],
      },
      {
        id: 'E5063', num: r`8`, prob: r`$\log_2\left[\log_2 2^{x+1}+48\right]=1+\log_2 x$`,
        sols: [{ id: 'E5063.a', kind: 'L3', label: r`אותו בסיס בשני האגפים`, answer: r`$x=49$`, steps: [
          { t: r`$\log_2 2^{x+1}=x+1$, ובאגף ימין $1+\log_2 x=\log_2 2x$.`, refs: ['L3.logdef', 'L3.numaslog', 'L3.logprod'] },
          { t: r`$\log_2(x+49)=\log_2 2x \Rightarrow x+49=2x \Rightarrow x=49$. תחום: $x>0$.`, refs: ['L3.logeq', 'L3.logdomain'] },
        ], math: [r`$$\log_2(x+49)=\log_2 2x$$`, r`$$x+49=2x \;\Rightarrow\; x=49$$`] }],
      },
      {
        id: 'E5064', num: r`9`, prob: r`$\log_2 x+\log_2 5=\log_2(x+12)$`,
        sols: [{ id: 'E5064.a', kind: 'L3', label: r`איחוד והשוואת ארגומנטים`, answer: r`$x=3$`, steps: [
          { t: r`תחום: $x>0$. $\log_2 5x=\log_2(x+12) \Rightarrow 5x=x+12 \Rightarrow x=3$.`, refs: ['L3.logdomain', 'L3.logprod', 'L3.logeq'] },
        ], math: [r`$$\log_2 5x=\log_2(x+12)$$`, r`$$5x=x+12 \;\Rightarrow\; x=3$$`] }],
      },
      {
        id: 'E5065', num: r`10`, prob: r`$2\log_x(x+1)=1+\log_x(x+2.5)$`,
        sols: [{ id: 'E5065.a', kind: 'L3', label: r`1 כלוגריתם`, answer: r`$x=2$`, steps: [
          { t: r`תחום: $x>0$, $x\ne1$. $1=\log_x x$, ולכן $\log_x(x+1)^2=\log_x\left[x(x+2.5)\right]$.`, refs: ['L3.logdomain', 'L3.numaslog', 'L3.logpow', 'L3.logprod'] },
          { t: r`$x^2+2x+1=x^2+2.5x \Rightarrow 0.5x=1 \Rightarrow x=2$.`, refs: ['L3.logeq'] },
        ], math: [r`$$(x+1)^2=x(x+2.5)$$`, r`$$x^2+2x+1=x^2+2.5x \;\Rightarrow\; x=2$$`] }],
      },
      {
        id: 'E5066', num: r`11`, prob: r`$3\log(x+4)=\log\left(x^3+50x+484\right)$`,
        sols: [{ id: 'E5066.a', kind: 'L3', label: r`מקדם נכנס כמעריך`, answer: r`$x=6$`, steps: [
          { t: r`תחום: $x>-4$. $\log(x+4)^3=\log\left(x^3+50x+484\right) \Rightarrow (x+4)^3=x^3+50x+484$.`, refs: ['L3.logdomain', 'L3.logpow', 'L3.logeq'] },
          { t: r`$x^3+12x^2+48x+64=x^3+50x+484 \Rightarrow 12x^2-2x-420=0 \Rightarrow 6x^2-x-210=0$.`, refs: ['H.cube'] },
          { t: r`$x=\dfrac{1\pm\sqrt{1+5040}}{12}=\dfrac{1\pm71}{12}$: $x=6$ או $x=-\tfrac{35}{6}$. השני מחוץ לתחום.`, refs: ['H.quad', 'L3.logdomain'] },
        ], math: [r`$$(x+4)^3=x^3+50x+484$$`, r`$$6x^2-x-210=0 \;\Rightarrow\; x=6,\ -\tfrac{35}6$$`, r`$$x>-4 \;\Rightarrow\; x=6$$`] }],
      },
      {
        id: 'E5067', num: r`12`, prob: r`$\log_2\left(2^x-1\right)-\log_2 3=2-x$`,
        sols: [{ id: 'E5067.a', kind: 'L3', label: r`הצבה $t=2^x$`, answer: r`$x=2$`, steps: [
          { t: r`$\log_2\dfrac{2^x-1}{3}=2-x \Rightarrow \dfrac{2^x-1}{3}=2^{2-x}=\dfrac{4}{2^x}$.`, refs: ['L3.logquot', 'L3.logtoexp', 'L2.powrules'] },
          { t: r`$t=2^x$: $t(t-1)=12 \Rightarrow t^2-t-12=0 \Rightarrow t=4$ (או $-3$, נפסל). $x=2$.`, refs: ['L2.subst', 'L1.sumprod', 'L2.exppos'] },
        ], math: [r`$$\frac{2^x-1}{3}=\frac{4}{2^x}$$`, r`$$t^2-t-12=0 \;\Rightarrow\; t=4$$`, r`$$x=2$$`] }],
      },
      {
        id: 'E5068', num: r`13`, prob: r`$\log_3 x\cdot\log_3\dfrac{x}{9}=8$`,
        sols: [{ id: 'E5068.a', kind: 'L3', label: r`הצבה $t=\log_3 x$`, answer: r`$x=81$ או $x=\tfrac19$`, steps: [
          { t: r`$\log_3\dfrac x9=\log_3 x-2$. עם $t=\log_3 x$: $t(t-2)=8 \Rightarrow t^2-2t-8=0 \Rightarrow t=4$ או $t=-2$.`, refs: ['L3.logquot', 'L3.logsubst', 'L1.sumprod'] },
          { t: r`$x=3^4=81$ או $x=3^{-2}=\tfrac19$.`, refs: ['L3.logtoexp'] },
        ], math: [r`$$t(t-2)=8 \;\Rightarrow\; t=4,\ -2$$`, r`$$x=81,\ \tfrac19$$`] }],
      },
      {
        id: 'E5069', num: r`14`, prob: r`$\left(\log_5 x\right)^2=2\log_5\dfrac{x^2}{25}$`,
        sols: [{ id: 'E5069.a', kind: 'L3', label: r`הצבה $t=\log_5 x$`, answer: r`$x=25$`, steps: [
          { t: r`$\log_5\dfrac{x^2}{25}=2\log_5 x-2$. עם $t$: $t^2=2(2t-2)=4t-4 \Rightarrow t^2-4t+4=0 \Rightarrow (t-2)^2=0$.`, refs: ['L3.logquot', 'L3.logpow', 'L3.logsubst', 'H.sq'] },
          { t: r`$t=2 \Rightarrow x=25$.`, refs: ['L3.logtoexp'] },
        ], math: [r`$$t^2=4t-4 \;\Rightarrow\; (t-2)^2=0$$`, r`$$x=5^2=25$$`] }],
      },
      {
        id: 'E5070', num: r`15`, prob: r`$5\sqrt{\log_3 x}+\log_3\sqrt x=12$`,
        sols: [{ id: 'E5070.a', kind: 'L3', label: r`הצבה $u=\sqrt{\log_3 x}$`, answer: r`$x=81$`, steps: [
          { t: r`$\log_3\sqrt x=\tfrac12\log_3 x$. עם $u=\sqrt{\log_3 x}\ge0$: $5u+\tfrac12u^2=12 \Rightarrow u^2+10u-24=0 \Rightarrow u=2$ או $u=-12$.`, refs: ['L3.logpow', 'L2.subst', 'H.quad'] },
          { t: r`$u\ge0$, ולכן $u=2$: $\log_3 x=4 \Rightarrow x=81$.`, refs: ['L1.sqrt', 'L3.logtoexp'] },
        ], math: [r`$$u^2+10u-24=0 \;\Rightarrow\; u=2$$`, r`$$\log_3 x=4 \;\Rightarrow\; x=81$$`] }],
      },
      {
        id: 'E5071', num: r`16`, prob: r`$\left(\log_3 x\right)^2=4\log_9 x+3$`,
        sols: [{ id: 'E5071.a', kind: 'L3', label: r`שינוי בסיס והצבה`, answer: r`$x=27$ או $x=\tfrac13$`, steps: [
          { t: r`$\log_9 x=\dfrac{\log_3 x}{\log_3 9}=\dfrac{t}{2}$. אז $t^2=2t+3 \Rightarrow t^2-2t-3=0 \Rightarrow t=3$ או $t=-1$.`, refs: ['L3.changebase', 'L3.logsubst', 'L1.sumprod'] },
          { t: r`$x=27$ או $x=\tfrac13$.`, refs: ['L3.logtoexp'] },
        ], math: [r`$$\log_9 x=\tfrac t2$$`, r`$$t^2-2t-3=0 \;\Rightarrow\; t=3,\ -1$$`, r`$$x=27,\ \tfrac13$$`] }],
      },
      {
        id: 'E5072', num: r`17`, prob: r`$2\log_4\left(3^x+5\right)-\log_2\left(3^{x-1}+7\right)=1$`,
        sols: [{ id: 'E5072.a', kind: 'L3', label: r`בסיס משותף 2`, answer: r`$x=3$`, steps: [
          { t: r`$2\log_4 A=\dfrac{2\log_2 A}{\log_2 4}=\log_2 A$. המשוואה: $\log_2\dfrac{3^x+5}{3^{x-1}+7}=1$.`, refs: ['L3.changebase', 'L3.logquot'] },
          { t: r`$3^x+5=2\left(\tfrac13\cdot3^x+7\right) \Rightarrow \tfrac13\cdot3^x=9 \Rightarrow 3^x=27 \Rightarrow x=3$.`, refs: ['L3.logtoexp', 'L2.powrules', 'L2.samebase'] },
        ], math: [r`$$\log_2\frac{3^x+5}{3^{x-1}+7}=1$$`, r`$$3^x+5=\tfrac23\cdot3^x+14 \;\Rightarrow\; 3^x=27$$`, r`$$x=3$$`] }],
      },
      {
        id: 'E5073', num: r`18`, prob: r`$\log_x 8+\log_4 x=3.5$`,
        sols: [{ id: 'E5073.a', kind: 'L3', label: r`בסיס משותף 2`, answer: r`$x=2$ או $x=64$`, steps: [
          { t: r`$t=\log_2 x$: $\log_x 8=\dfrac{3}{t}$, $\log_4 x=\dfrac t2$. אז $\dfrac3t+\dfrac t2=\dfrac72 \Rightarrow t^2-7t+6=0 \Rightarrow t=1$ או $t=6$.`, refs: ['L3.changebase', 'L3.logsubst', 'L1.sumprod'] },
          { t: r`$x=2$ או $x=64$ (שניהם בסיסים כשרים).`, refs: ['L3.logtoexp', 'L3.logdomain'] },
        ], math: [r`$$\frac3t+\frac t2=\frac72 \;\Rightarrow\; t^2-7t+6=0$$`, r`$$t=1,\ 6 \;\Rightarrow\; x=2,\ 64$$`] }],
      },
      {
        id: 'E5074', num: r`19`, prob: r`$\log_{\frac1{16}}\dfrac1{x^2}+\log_{\frac14}\dfrac1{x^4}=\dfrac52$`,
        sols: [{ id: 'E5074.a', kind: 'L3', label: r`בסיס משותף 2`, answer: r`$x=\pm2$`, steps: [
          { t: r`תחום: $x\ne0$ (הארגומנטים חיוביים לכל $x\ne0$). עם $u=\log_2|x|$: $\log_{1/16}x^{-2}=\dfrac{-2u}{-4}=\dfrac u2$, $\log_{1/4}x^{-4}=\dfrac{-4u}{-2}=2u$.`, refs: ['L3.changebase', 'H.logabs', 'L3.logdomain'], why: r`$\log(x^2)=2\log|x|$: הארגומנט $x^2$ חיובי גם כש־$x$ שלילי, ולכן הפתרון השלילי כשר.` },
          { t: r`$\dfrac u2+2u=\dfrac52 \Rightarrow u=1 \Rightarrow |x|=2 \Rightarrow x=\pm2$. בדיקה ל־$x=-2$: $\log_{1/16}\tfrac14+\log_{1/4}\tfrac1{16}=\tfrac12+2$.`, refs: ['L2.absdef'] },
        ], math: [r`$$\frac u2+2u=\frac52 \;\Rightarrow\; u=1$$`, r`$$|x|=2 \;\Rightarrow\; x=\pm2$$`] }],
      },
      {
        id: 'E5075', num: r`20`, prob: r`$\log_2 8x+\log_{4x} 16=-4$`,
        sols: [{ id: 'E5075.a', kind: 'L3', label: r`בסיס משותף 2`, answer: r`$x=\tfrac18$ או $x=\tfrac1{64}$`, steps: [
          { t: r`תחום: $x>0$, $4x\ne1$. עם $t=\log_2 x$: $\log_2 8x=3+t$, $\log_{4x}16=\dfrac{4}{2+t}$.`, refs: ['L3.logdomain', 'L3.logprod', 'L3.changebase'] },
          { t: r`$3+t+\dfrac4{t+2}=-4 \Rightarrow (t+7)(t+2)+4=0 \Rightarrow t^2+9t+18=0 \Rightarrow t=-3$ או $t=-6$.`, refs: ['L3.logsubst', 'L1.sumprod'] },
          { t: r`$x=2^{-3}=\tfrac18$ או $x=2^{-6}=\tfrac1{64}$.`, refs: ['L3.logtoexp'] },
        ], math: [r`$$3+t+\frac{4}{t+2}=-4$$`, r`$$t^2+9t+18=0 \;\Rightarrow\; t=-3,\ -6$$`, r`$$x=\tfrac18,\ \tfrac1{64}$$`] }],
      },
      {
        id: 'E5076', num: r`21`, prob: r`$\log_{\sqrt x} 2+\log_{16} x^8=4$`,
        sols: [{ id: 'E5076.a', kind: 'L3', label: r`בסיס משותף 2`, answer: r`$x=2$`, steps: [
          { t: r`תחום: $x>0$, $x\ne1$. עם $t=\log_2 x$: $\log_{\sqrt x}2=\dfrac{1}{\log_2\sqrt x}=\dfrac2t$, $\log_{16}x^8=\dfrac{8t}{4}=2t$.`, refs: ['L3.logdomain', 'L3.changebase', 'L3.logpow'] },
          { t: r`$\dfrac2t+2t=4 \Rightarrow t^2-2t+1=0 \Rightarrow t=1 \Rightarrow x=2$.`, refs: ['L3.logsubst', 'H.sq', 'L3.logtoexp'] },
        ], math: [r`$$\frac2t+2t=4 \;\Rightarrow\; (t-1)^2=0$$`, r`$$x=2$$`] }],
      },
      {
        id: 'E5077', num: r`22`, prob: r`$x^{1+\log_2 x}=4$`,
        sols: [{ id: 'E5077.a', kind: 'L3', label: r`לוקחים $\log_2$`, answer: r`$x=2$ או $x=\tfrac14$`, steps: [
          { t: r`$x$ בבסיס ובמעריך: לוקחים $\log_2$ משני האגפים. $(1+\log_2 x)\log_2 x=2$.`, refs: ['L3.takelog', 'L3.logpow'] },
          { t: r`$t^2+t-2=0 \Rightarrow t=1$ או $t=-2 \Rightarrow x=2$ או $x=\tfrac14$.`, refs: ['L3.logsubst', 'L1.sumprod', 'L3.logtoexp'] },
        ], math: [r`$$(1+t)t=2 \;\Rightarrow\; t=1,\ -2$$`, r`$$x=2,\ \tfrac14$$`] }],
      },
      {
        id: 'E5078', num: r`23`, prob: r`$\left(\dfrac{x^2}{8}\right)^{\log_2\frac{16}{x}}=\dfrac{256}{x^3}$`,
        sols: [{ id: 'E5078.a', kind: 'L3', label: r`לוקחים $\log_2$`, answer: r`$x=4$ או $x=32$`, steps: [
          { t: r`$\log_2$ על שני האגפים, עם $t=\log_2 x$: $(2t-3)(4-t)=8-3t$.`, refs: ['L3.takelog', 'L3.logpow', 'L3.logquot'] },
          { t: r`$-2t^2+11t-12=8-3t \Rightarrow t^2-7t+10=0 \Rightarrow t=2$ או $t=5$.`, refs: ['L1.sumprod'] },
          { t: r`$x=4$ או $x=32$.`, refs: ['L3.logtoexp'] },
        ], math: [r`$$(2t-3)(4-t)=8-3t$$`, r`$$t^2-7t+10=0 \;\Rightarrow\; t=2,\ 5$$`, r`$$x=4,\ 32$$`] }],
      },
      {
        id: 'E5079', num: r`24`, prob: r`$x^{\,2-\log_3\frac x3}=9$`,
        sols: [{ id: 'E5079.a', kind: 'L3', label: r`לוקחים $\log_3$`, answer: r`$x=3$ או $x=9$`, steps: [
          { t: r`$\log_3\dfrac x3=t-1$. לוקחים $\log_3$: $(2-(t-1))t=2 \Rightarrow (3-t)t=2$.`, refs: ['L3.takelog', 'L3.logquot', 'L3.logpow'] },
          { t: r`$t^2-3t+2=0 \Rightarrow t=1$ או $t=2 \Rightarrow x=3$ או $x=9$.`, refs: ['L1.sumprod', 'L3.logtoexp'] },
        ], math: [r`$$(3-t)t=2 \;\Rightarrow\; t^2-3t+2=0$$`, r`$$t=1,\ 2 \;\Rightarrow\; x=3,\ 9$$`] }],
      },
      {
        id: 'E5080', num: r`25`, prob: r`$(4x)^{\log_x 2}=\dfrac{x^3}{16}$`,
        sols: [{ id: 'E5080.a', kind: 'L3', label: r`לוקחים $\log_2$`, answer: r`$x=4$ או $x=\tfrac1{\sqrt[3]2}$`, steps: [
          { t: r`$\log_x 2=\dfrac1t$ עם $t=\log_2 x$. לוקחים $\log_2$: $\dfrac{2+t}{t}=3t-4$.`, refs: ['L3.takelog', 'L3.changebase', 'L3.logprod'] },
          { t: r`$2+t=3t^2-4t \Rightarrow 3t^2-5t-2=0 \Rightarrow t=\dfrac{5\pm7}{6}$: $t=2$ או $t=-\tfrac13$.`, refs: ['H.quad'] },
          { t: r`$x=4$ או $x=2^{-1/3}=\dfrac1{\sqrt[3]2}$.`, refs: ['L3.logtoexp', 'H.root'] },
        ], math: [r`$$\frac{2+t}{t}=3t-4 \;\Rightarrow\; 3t^2-5t-2=0$$`, r`$$t=2,\ -\tfrac13 \;\Rightarrow\; x=4,\ 2^{-\frac13}$$`] }],
      },
      {
        id: 'E5081', num: r`26`, prob: r`$2^{\log_2 x}\cdot5^{\log_4 x}=400$`,
        sols: [{ id: 'E5081.a', kind: 'L3', label: r`אותו מעריך`, answer: r`$x=16$`, steps: [
          { t: r`$\log_4 x=\dfrac t2$ עם $t=\log_2 x$: $2^t\cdot5^{t/2}=\left(4\cdot5\right)^{t/2}=20^{t/2}$.`, refs: ['L3.changebase', 'L2.joinbases'] },
          { t: r`$20^{t/2}=400=20^2 \Rightarrow t=4 \Rightarrow x=16$.`, refs: ['L2.samebase', 'L3.logtoexp'] },
        ], math: [r`$$20^{\frac t2}=20^2 \;\Rightarrow\; t=4$$`, r`$$x=2^4=16$$`] }],
      },
      {
        id: 'E5082', num: r`27`, prob: r`$\log_4\left(2^x+32\right)+8\log_{x^4} x=x$`,
        sols: [{ id: 'E5082.a', kind: 'L3', label: r`הצבה $t=2^x$`, answer: r`$x=5$`, steps: [
          { t: r`$\log_{x^4}x=\tfrac14$ (כי $(x^4)^{1/4}=x$), ולכן $\log_4\left(2^x+32\right)=x-2$.`, refs: ['L3.logdef'] },
          { t: r`$2^x+32=4^{x-2}=\dfrac{\left(2^x\right)^2}{16}$. עם $t=2^x$: $t^2-16t-512=0 \Rightarrow t=\dfrac{16\pm48}{2}$: $t=32$.`, refs: ['L3.logtoexp', 'L2.powrules', 'L2.subst', 'H.quad', 'L2.exppos'] },
          { t: r`$2^x=32 \Rightarrow x=5$.`, refs: ['L2.samebase'] },
        ], math: [r`$$\log_4\left(2^x+32\right)=x-2$$`, r`$$t^2-16t-512=0 \;\Rightarrow\; t=32$$`, r`$$x=5$$`] }],
      },
      {
        id: 'E5083', num: r`28`, prob: r`$2^{\,1+\log_{\frac13}x}\cdot3^{\,2\log_{\frac13}x}=\dfrac1{162}$`,
        sols: [{ id: 'E5083.a', kind: 'L3', label: r`אותו מעריך`, answer: r`$x=9$`, steps: [
          { t: r`$u=\log_{1/3}x$: $2\cdot2^u\cdot9^u=2\cdot18^u=\dfrac1{162} \Rightarrow 18^u=\dfrac1{324}=18^{-2}$.`, refs: ['L2.powrules', 'L2.joinbases'] },
          { t: r`$u=-2 \Rightarrow x=\left(\tfrac13\right)^{-2}=9$.`, refs: ['L2.samebase', 'L3.logtoexp'] },
        ], math: [r`$$18^u=18^{-2} \;\Rightarrow\; u=-2$$`, r`$$x=\left(\tfrac13\right)^{-2}=9$$`] }],
      },
      {
        id: 'E5084', num: r`29`, prob: r`$\dfrac1{\log_5 5x}+\dfrac1{3-\log_5 x}=1$`,
        sols: [{ id: 'E5084.a', kind: 'L3', label: r`הצבה $t=\log_5 x$`, answer: r`$x=5$`, steps: [
          { t: r`$\log_5 5x=1+t$. $\dfrac1{1+t}+\dfrac1{3-t}=1 \Rightarrow 4=(1+t)(3-t)$.`, refs: ['L3.logprod', 'L3.logsubst'] },
          { t: r`$t^2-2t+1=0 \Rightarrow t=1 \Rightarrow x=5$.`, refs: ['H.sq', 'L3.logtoexp'] },
        ], math: [r`$$(3-t)+(1+t)=(1+t)(3-t)$$`, r`$$(t-1)^2=0 \;\Rightarrow\; x=5$$`] }],
      },
      {
        id: 'E5085', num: r`30`, prob: r`$\left(\log_x\sqrt2\right)^2=\log_x 2\sqrt2-\dfrac54$`,
        sols: [{ id: 'E5085.a', kind: 'L3', label: r`הצבה $u=\log_x 2$`, answer: r`$x=2$ או $x=\sqrt[5]2$`, steps: [
          { t: r`$\log_x\sqrt2=\tfrac12u$, $\log_x 2\sqrt2=\tfrac32u$. אז $\tfrac14u^2=\tfrac32u-\tfrac54 \Rightarrow u^2-6u+5=0 \Rightarrow u=1$ או $u=5$.`, refs: ['L3.logpow', 'H.root', 'L3.logsubst', 'L1.sumprod'] },
          { t: r`$\log_x 2=1 \Rightarrow x=2$; $\log_x 2=5 \Rightarrow x^5=2 \Rightarrow x=\sqrt[5]2$.`, refs: ['L3.logtoexp'] },
        ], math: [r`$$u^2-6u+5=0 \;\Rightarrow\; u=1,\ 5$$`, r`$$x=2,\ \sqrt[5]2$$`] }],
      },
      {
        id: 'E5086', num: r`31`, prob: r`$\log\left(\log x^2\right)+\log\left(\log x-4\right)=1$`,
        sols: [{ id: 'E5086.a', kind: 'L3', label: r`הצבה $t=\log x$`, answer: r`$x=10^5$`, steps: [
          { t: r`תחום: $\log x^2>0$ ו־$\log x-4>0$, כלומר $t>4$. מאחדים: $\log\left[2t(t-4)\right]=1 \Rightarrow 2t(t-4)=10$.`, refs: ['L3.logdomain', 'L3.logpow', 'L3.logprod', 'L3.logtoexp'] },
          { t: r`$t^2-4t-5=0 \Rightarrow t=5$ או $t=-1$; רק $t=5>4$. $x=10^5$.`, refs: ['L1.sumprod', 'L3.logtoexp'] },
        ], math: [r`$$2t(t-4)=10 \;\Rightarrow\; t^2-4t-5=0$$`, r`$$t=5 \;\Rightarrow\; x=10^5$$`] }],
      },
      {
        id: 'E5087', num: r`32`, prob: r`$\sqrt{x^{\,1+\frac{\log x}{\log 3}}}\cdot x=9$`,
        sols: [{ id: 'E5087.a', kind: 'L3', label: r`לוקחים $\log_3$`, answer: r`$x=3$ או $x=\tfrac1{81}$`, steps: [
          { t: r`$\dfrac{\log x}{\log 3}=\log_3 x=t$. האגף השמאלי: $x^{\frac{1+t}{2}}\cdot x=x^{\frac{3+t}{2}}$.`, refs: ['L3.changebase', 'H.root', 'L2.powrules'] },
          { t: r`לוקחים $\log_3$: $\dfrac{3+t}{2}\,t=2 \Rightarrow t^2+3t-4=0 \Rightarrow t=1$ או $t=-4$.`, refs: ['L3.takelog', 'L1.sumprod'] },
          { t: r`$x=3$ או $x=3^{-4}=\tfrac1{81}$.`, refs: ['L3.logtoexp'] },
        ], math: [r`$$x^{\frac{3+t}{2}}=9$$`, r`$$t^2+3t-4=0 \;\Rightarrow\; t=1,\ -4$$`, r`$$x=3,\ \tfrac1{81}$$`] }],
      },
    ],
  },
  {
    id: 'G505',
    lesson: 'L3',
    homework: 'L3',
    title: r`משוואות לוגריתמיות — המשך`,
    pdf: GENERAL_PDF,
    page: 83,
    ex: [
      {
        id: 'E5088', num: r`33`, prob: r`$2^{\,2+\log_5 x}\cdot3^{\log_3 x}\cdot x=10000$`,
        sols: [{ id: 'E5088.a', kind: 'L3', label: r`אותו מעריך`, answer: r`$x=25$`, steps: [
          { t: r`$3^{\log_3 x}=x$, ולכן $4\cdot2^{\log_5 x}\cdot x^2=10000 \Rightarrow 2^{\log_5 x}\cdot x^2=2500$.`, refs: ['H.alogax'] },
          { t: r`$t=\log_5 x$, $x=5^t$: $2^t\cdot25^t=50^t=2500=50^2 \Rightarrow t=2 \Rightarrow x=25$.`, refs: ['L3.logsubst', 'L2.joinbases', 'L2.samebase'] },
        ], math: [r`$$2^{\log_5 x}\cdot x^2=2500$$`, r`$$50^t=50^2 \;\Rightarrow\; t=2$$`, r`$$x=25$$`] }],
      },
      {
        id: 'E5089', num: r`34`, prob: r`$3^{\left(5^x\right)}=2^{\left(25^x\right)}$`,
        sols: [{ id: 'E5089.a', kind: 'L3', label: r`לוקחים לוג`, answer: r`$x=\log_5\left(\log_2 3\right)\approx0.286$`, steps: [
          { t: r`לוקחים $\log$ משני האגפים: $5^x\log3=25^x\log2 \Rightarrow \dfrac{\log3}{\log2}=\dfrac{25^x}{5^x}=5^x$.`, refs: ['L3.takelog', 'L3.logpow', 'L2.powrules'] },
          { t: r`$\dfrac{\log3}{\log2}=\log_2 3$, ולכן $5^x=\log_2 3 \Rightarrow x=\log_5\left(\log_2 3\right)\approx\log_5 1.585\approx0.286$.`, refs: ['L3.changebase', 'L3.logtoexp'] },
        ], math: [r`$$5^x\log3=25^x\log2$$`, r`$$5^x=\log_2 3$$`, r`$$x=\log_5\left(\log_2 3\right)\approx0.286$$`] }],
      },
      {
        id: 'E5090', num: r`35`, prob: r`$\left(x^2\right)^{\log_4 x^2}=64x^4$`,
        sols: [{ id: 'E5090.a', kind: 'L3', label: r`לוקחים $\log_2$`, answer: r`$x=\pm8$ או $x=\pm\tfrac12$`, steps: [
          { t: r`תחום: $x\ne0$. $\log_4 x^2=\dfrac{2\log_2|x|}{2}=u$ עם $u=\log_2|x|$.`, refs: ['L3.logdomain', 'L3.changebase', 'H.logabs'] },
          { t: r`לוקחים $\log_2$: $u\cdot2u=6+4u \Rightarrow u^2-2u-3=0 \Rightarrow u=3$ או $u=-1$.`, refs: ['L3.takelog', 'L3.logpow', 'L1.sumprod'] },
          { t: r`$|x|=8$ או $|x|=\tfrac12$: $x=\pm8$, $x=\pm\tfrac12$.`, refs: ['L2.absdef', 'L3.logtoexp'] },
        ], math: [r`$$2u^2=6+4u \;\Rightarrow\; u^2-2u-3=0$$`, r`$$|x|=8,\ \tfrac12$$`, r`$$x=\pm8,\ \pm\tfrac12$$`] }],
      },
      {
        id: 'E5091', num: r`36`, prob: r`$\log_{\sqrt3}\dfrac{7-2x}{x+3}-\log_{\frac1{\sqrt3}}(x+3)=\log_{\frac13}9$`,
        sols: [{ id: 'E5091.a', kind: 'L3', label: r`בסיס משותף 3`, answer: r`$x=\tfrac{10}3$`, steps: [
          { t: r`תחום: $x+3>0$ ו־$\dfrac{7-2x}{x+3}>0$, כלומר $-3<x<3.5$. מעבירים לבסיס 3: $\log_{\sqrt3}A=2\log_3 A$, $\log_{1/\sqrt3}B=-2\log_3 B$, $\log_{1/3}9=-2$.`, refs: ['L3.logdomain', 'L3.changebase', 'L3.logdef'] },
          { t: r`$2\log_3\dfrac{7-2x}{x+3}+2\log_3(x+3)=-2 \Rightarrow \log_3(7-2x)=-1 \Rightarrow 7-2x=\tfrac13 \Rightarrow x=\tfrac{10}3$. בתחום.`, refs: ['L3.logprod', 'L3.logtoexp'] },
        ], math: [r`$$2\log_3\frac{7-2x}{x+3}+2\log_3(x+3)=-2$$`, r`$$\log_3(7-2x)=-1 \;\Rightarrow\; 7-2x=\tfrac13$$`, r`$$x=\tfrac{10}3$$`] }],
      },
      {
        id: 'E5092', num: r`37`, prob: r`$\log_{4x}5+\log_{3x+1}5=0$`,
        sols: [{ id: 'E5092.a', kind: 'L3', label: r`הופכים את הבסיס`, answer: r`$x=\tfrac16$`, steps: [
          { t: r`תחום: $x>0$, $4x\ne1$, $3x+1\ne1$. $\log_{4x}5=\dfrac1{\log_5 4x}$, ולכן $\dfrac1{\log_5 4x}+\dfrac1{\log_5(3x+1)}=0 \Rightarrow \log_5 4x+\log_5(3x+1)=0$.`, refs: ['L3.logdomain', 'L3.changebase'], why: r`$\frac1a+\frac1b=0$ גורר $a+b=0$ (כופלים ב־$ab\ne0$).` },
          { t: r`$4x(3x+1)=1 \Rightarrow 12x^2+4x-1=0 \Rightarrow x=\dfrac{-4\pm8}{24}$: $x=\tfrac16$ (ו־$x=-\tfrac12$ מחוץ לתחום).`, refs: ['L3.logprod', 'L3.logtoexp', 'H.quad'] },
        ], math: [r`$$\log_5 4x+\log_5(3x+1)=0$$`, r`$$4x(3x+1)=1 \;\Rightarrow\; 12x^2+4x-1=0$$`, r`$$x=\tfrac16$$`] }],
      },
      {
        id: 'E5093', num: r`38`, prob: r`$5^{\,1+\log_4 x}\cdot8^{\log_8 x}=40000$`,
        sols: [{ id: 'E5093.a', kind: 'L3', label: r`אותו מעריך`, answer: r`$x=64$`, steps: [
          { t: r`$8^{\log_8 x}=x$: $5\cdot5^{\log_4 x}\cdot x=40000 \Rightarrow 5^{\log_4 x}\cdot x=8000$.`, refs: ['H.alogax'] },
          { t: r`$t=\log_4 x$, $x=4^t$: $5^t\cdot4^t=20^t=8000=20^3 \Rightarrow t=3 \Rightarrow x=64$.`, refs: ['L3.logsubst', 'L2.joinbases', 'L2.samebase'] },
        ], math: [r`$$5^{\log_4 x}\cdot x=8000$$`, r`$$20^t=20^3 \;\Rightarrow\; t=3$$`, r`$$x=4^3=64$$`] }],
      },
      {
        id: 'E5094', num: r`39`, prob: r`$\sqrt{1-\log_3 x}\cdot\log_x 3=\dfrac23$`,
        sols: [{ id: 'E5094.a', kind: 'L3', label: r`הצבה $t=\log_3 x$`, answer: r`$x=\sqrt[4]{27}$`, steps: [
          { t: r`$\log_x 3=\dfrac1t$. $\dfrac{\sqrt{1-t}}{t}=\dfrac23$: האגף השמאלי צריך להיות חיובי, לכן $t>0$, ו־$t\le1$ בגלל השורש. $3\sqrt{1-t}=2t$.`, refs: ['L3.changebase', 'L3.logsubst', 'L2.domain'] },
          { t: r`מעלים בריבוע: $9(1-t)=4t^2 \Rightarrow 4t^2+9t-9=0 \Rightarrow t=\dfrac{-9\pm15}{8}$: $t=\tfrac34$ (או $-3$, נפסל).`, refs: ['L2.square', 'H.quad'] },
          { t: r`$x=3^{3/4}=\sqrt[4]{27}$.`, refs: ['L3.logtoexp', 'H.root'] },
        ], math: [r`$$3\sqrt{1-t}=2t,\ 0<t\le1$$`, r`$$4t^2+9t-9=0 \;\Rightarrow\; t=\tfrac34$$`, r`$$x=3^{\frac34}=\sqrt[4]{27}$$`] }],
      },
      {
        id: 'E5095', num: r`40`, prob: r`$x^{\log_4 2x}=4^{\,2-3\log_4 x}$`,
        sols: [{ id: 'E5095.a', kind: 'L3', label: r`לוקחים $\log_4$`, answer: r`$x=2$ או $x=\tfrac1{256}$`, steps: [
          { t: r`לוקחים $\log_4$ עם $t=\log_4 x$ ו־$\log_4 2=\tfrac12$: $\left(\tfrac12+t\right)t=2-3t$.`, refs: ['L3.takelog', 'L3.logpow', 'L3.logprod'] },
          { t: r`$2t^2+7t-4=0 \Rightarrow t=\dfrac{-7\pm9}{4}$: $t=\tfrac12$ או $t=-4$. $x=4^{1/2}=2$ או $x=4^{-4}=\tfrac1{256}$.`, refs: ['H.quad', 'L3.logtoexp'] },
        ], math: [r`$$\left(\tfrac12+t\right)t=2-3t \;\Rightarrow\; 2t^2+7t-4=0$$`, r`$$t=\tfrac12,\ -4 \;\Rightarrow\; x=2,\ \tfrac1{256}$$`] }],
      },
      {
        id: 'E5096', num: r`41`, prob: r`$\log_{xa^2}x+\tfrac13\log_{\frac{x}{\sqrt a}}x=1$`,
        sols: [{ id: 'E5096.a', kind: 'L3', label: r`בסיס משותף $a$`, answer: r`$x=a$ או $x=a^3$`, steps: [
          { t: r`$u=\log_a x$: $\log_a\left(xa^2\right)=u+2$, $\log_a\dfrac{x}{\sqrt a}=u-\tfrac12$. בשינוי בסיס: $\dfrac{u}{u+2}+\dfrac13\cdot\dfrac{u}{u-\frac12}=1$.`, refs: ['L3.changebase', 'L3.logprod', 'L3.logquot', 'L3.logsubst'] },
          { t: r`$\dfrac{u}{u+2}+\dfrac{2u}{6u-3}=1$. כופלים ב־$(u+2)(6u-3)$: $6u^2-3u+2u^2+4u=6u^2+9u-6 \Rightarrow 2u^2-8u+6=0 \Rightarrow u=1$ או $u=3$.`, refs: ['L1.sumprod'] },
          { t: r`$x=a$ או $x=a^3$.`, refs: ['L3.logtoexp'] },
        ], math: [r`$$\frac{u}{u+2}+\frac{2u}{6u-3}=1$$`, r`$$u^2-4u+3=0 \;\Rightarrow\; u=1,\ 3$$`, r`$$x=a,\ a^3$$`] }],
      },
      {
        id: 'E5097', num: r`42`, prob: r`$\log_2\left[\log_2\left(2^{x+2}+5\right)\right]=1+\log_2 x$`,
        sols: [{ id: 'E5097.a', kind: 'L3', label: r`אותו בסיס והצבה`, answer: r`$x=\log_2 5$`, steps: [
          { t: r`$1+\log_2 x=\log_2 2x$, ולכן $\log_2\left(2^{x+2}+5\right)=2x \Rightarrow 2^{x+2}+5=4^x$.`, refs: ['L3.numaslog', 'L3.logprod', 'L3.logeq', 'L3.logtoexp'] },
          { t: r`$t=2^x$: $t^2-4t-5=0 \Rightarrow t=5$ (או $-1$, נפסל). $x=\log_2 5$.`, refs: ['L2.subst', 'L1.sumprod', 'L2.exppos', 'L3.logdef'] },
        ], math: [r`$$2^{x+2}+5=4^x$$`, r`$$t^2-4t-5=0 \;\Rightarrow\; t=5$$`, r`$$x=\log_2 5$$`] }],
      },
      {
        id: 'E5098', num: r`43`, prob: r`$\log_{x^2}|5x+2|-\dfrac12=\log_{x^4}9$`,
        sols: [{ id: 'E5098.a', kind: 'L3', label: r`בסיס משותף $x^2$`, answer: r`$x=-\tfrac14$`, steps: [
          { t: r`תחום: $x\ne0$, $x\ne\pm1$, $5x+2\ne0$. בבסיס $x^2$: $\log_{x^4}9=\dfrac{\log_{x^2}9}{\log_{x^2}x^4}=\tfrac12\log_{x^2}9=\log_{x^2}3$ ו־$\tfrac12=\log_{x^2}|x|$.`, refs: ['L3.logdomain', 'L3.changebase', 'L3.logpow', 'L3.numaslog', 'H.logabs'] },
          { t: r`$\log_{x^2}|5x+2|=\log_{x^2}3|x| \Rightarrow |5x+2|=3|x|$: $5x+2=3x \Rightarrow x=-1$ (נפסל, בסיס 1), או $5x+2=-3x \Rightarrow x=-\tfrac14$.`, refs: ['L3.logeq', 'L2.abseq'] },
        ], math: [r`$$\log_{x^2}|5x+2|=\log_{x^2}3|x|$$`, r`$$|5x+2|=3|x| \;\Rightarrow\; x=-1,\ -\tfrac14$$`, r`$$x\ne\pm1 \;\Rightarrow\; x=-\tfrac14$$`] }],
      },
      {
        id: 'E5099', num: r`44`, prob: r`$\left(\log_x(5x+4)\right)^2=\dfrac12+\log_x\sqrt x$`,
        sols: [{ id: 'E5099.a', kind: 'L3', label: r`ריבוע שווה 1`, answer: r`$x=\tfrac15$`, steps: [
          { t: r`$\log_x\sqrt x=\tfrac12$, ולכן $\left(\log_x(5x+4)\right)^2=1 \Rightarrow \log_x(5x+4)=\pm1$.`, refs: ['L3.logdef', 'L2.sqrtsq'] },
          { t: r`$+1$: $5x+4=x \Rightarrow x=-1$, נפסל. $-1$: $5x+4=\dfrac1x \Rightarrow 5x^2+4x-1=0 \Rightarrow x=\tfrac15$ (או $-1$).`, refs: ['L3.logtoexp', 'H.quad', 'L3.logdomain'] },
        ], math: [r`$$\log_x(5x+4)=\pm1$$`, r`$$5x+4=\tfrac1x \;\Rightarrow\; 5x^2+4x-1=0$$`, r`$$x=\tfrac15$$`] }],
      },
      {
        id: 'E5100', num: r`45`, prob: r`$\log_{\frac1{64}}\dfrac1{x^2}+\log_8\dfrac1{x^4}=1$`,
        sols: [{ id: 'E5100.a', kind: 'L3', label: r`בסיס משותף 2`, answer: r`$x=\pm\tfrac12$`, steps: [
          { t: r`תחום: $x\ne0$. $u=\log_2|x|$: $\log_{1/64}x^{-2}=\dfrac{-2u}{-6}=\dfrac u3$, $\log_8 x^{-4}=-\dfrac{4u}{3}$.`, refs: ['L3.logdomain', 'L3.changebase', 'H.logabs'] },
          { t: r`$\dfrac u3-\dfrac{4u}3=-u=1 \Rightarrow u=-1 \Rightarrow |x|=\tfrac12 \Rightarrow x=\pm\tfrac12$.`, refs: ['L2.absdef', 'L3.logtoexp'] },
        ], math: [r`$$\frac u3-\frac{4u}3=1 \;\Rightarrow\; u=-1$$`, r`$$|x|=\tfrac12 \;\Rightarrow\; x=\pm\tfrac12$$`] }],
      },
      {
        id: 'E5101', num: r`46`, prob: r`$\log_6\left(3\cdot18^x+9\cdot2^x\right)=x+\log_6 28$`,
        sols: [{ id: 'E5101.a', kind: 'L3', label: r`אותו בסיס והצבה`, answer: r`$x=2$ או $x=-1$`, steps: [
          { t: r`$x+\log_6 28=\log_6\left(28\cdot6^x\right)$, ולכן $3\cdot18^x+9\cdot2^x=28\cdot6^x$.`, refs: ['L3.numaslog', 'L3.logprod', 'L3.logeq'] },
          { t: r`מחלקים ב־$2^x$: $3\cdot9^x+9=28\cdot3^x$. עם $t=3^x$: $3t^2-28t+9=0 \Rightarrow t=\dfrac{28\pm26}{6}$: $t=9$ או $t=\tfrac13$.`, refs: ['L2.powrules', 'L2.subst', 'H.quad'] },
          { t: r`$x=2$ או $x=-1$.`, refs: ['L2.samebase'] },
        ], math: [r`$$3\cdot18^x+9\cdot2^x=28\cdot6^x$$`, r`$$3t^2-28t+9=0 \;\Rightarrow\; t=9,\ \tfrac13$$`, r`$$x=2,\ -1$$`] }],
      },
    ],
  },
  {
    id: 'G506',
    lesson: 'L3',
    homework: 'L3',
    title: r`מערכות משוואות לוגריתמיות`,
    pdf: GENERAL_PDF,
    page: 85,
    ex: [
      {
        id: 'E5102', num: r`1`, prob: r`$\begin{cases}\log_2 x+\log_2 y=6\\ x-y=12\end{cases}$`,
        sols: [{ id: 'E5102.a', kind: 'L3', label: r`איחוד והצבה`, answer: r`$(16;\,4)$`, steps: [
          { t: r`תחום: $x,y>0$. $\log_2 xy=6 \Rightarrow xy=64$. מציבים $x=y+12$: $y^2+12y-64=0 \Rightarrow y=4$ (או $-16$, נפסל).`, refs: ['L3.logdomain', 'L3.logprod', 'L3.logtoexp', 'H.quad'] },
          { t: r`$x=16$.`, refs: [] },
        ], math: [r`$$xy=64,\ x=y+12$$`, r`$$y^2+12y-64=0 \;\Rightarrow\; y=4$$`, r`$$(16;\,4)$$`] }],
      },
      {
        id: 'E5103', num: r`2`, prob: r`$\begin{cases}\log_2(x-3y)=2\\ \log_2 x-\log_2 y=2\end{cases}$`,
        sols: [{ id: 'E5103.a', kind: 'L3', label: r`מלוג לחזקה`, answer: r`$(16;\,4)$`, steps: [
          { t: r`$x-3y=4$ ו־$\log_2\dfrac xy=2 \Rightarrow x=4y$.`, refs: ['L3.logtoexp', 'L3.logquot'] },
          { t: r`$4y-3y=4 \Rightarrow y=4,\ x=16$. תחום: $x,y>0$, $x-3y=4>0$.`, refs: ['L3.logdomain'] },
        ], math: [r`$$x-3y=4,\ x=4y$$`, r`$$y=4,\ x=16$$`] }],
      },
      {
        id: 'E5104', num: r`3`, prob: r`$\begin{cases}\log_2(xy)=5\\ \log_{\frac12}\dfrac xy=1\end{cases}$`,
        sols: [{ id: 'E5104.a', kind: 'L3', label: r`מלוג לחזקה`, answer: r`$(4;\,8)$ או $(-4;\,-8)$`, steps: [
          { t: r`$xy=32$ ו־$\dfrac xy=\tfrac12 \Rightarrow y=2x$. אז $2x^2=32 \Rightarrow x=\pm4$, $y=\pm8$.`, refs: ['L3.logtoexp'] },
          { t: r`תחום: $xy>0$ ו־$\dfrac xy>0$ — מתקיים לשני הזוגות (לשניהם אותו סימן).`, refs: ['L3.logdomain'], why: r`הארגומנטים הם $xy$ ו־$\frac xy$, לא $x$ ו־$y$ בנפרד, ולכן גם הזוג השלילי כשר.` },
        ], math: [r`$$xy=32,\ \tfrac xy=\tfrac12$$`, r`$$2x^2=32 \;\Rightarrow\; x=\pm4$$`, r`$$(4;\,8),\ (-4;\,-8)$$`] }],
      },
      {
        id: 'E5105', num: r`4`, prob: r`$\begin{cases}\log(x+y)-\log(x-y)=2\log2\\ \log_2\left(x^2+y^2\right)=1+\log_2 17\end{cases}$`,
        sols: [{ id: 'E5105.a', kind: 'L3', label: r`איחוד והשוואת ארגומנטים`, answer: r`$(5;\,3)$`, steps: [
          { t: r`ראשונה: $\log\dfrac{x+y}{x-y}=\log4 \Rightarrow x+y=4x-4y \Rightarrow 3x=5y$. שנייה: $x^2+y^2=2\cdot17=34$.`, refs: ['L3.logquot', 'L3.logpow', 'L3.logeq', 'L3.numaslog', 'L3.logprod'] },
          { t: r`$x=\tfrac53y$: $\tfrac{25}9y^2+y^2=34 \Rightarrow y^2=9 \Rightarrow y=\pm3,\ x=\pm5$. תחום: $x+y>0$, $x-y>0$ — רק $(5;\,3)$.`, refs: ['L3.logdomain'] },
        ], math: [r`$$\frac{x+y}{x-y}=4,\quad x^2+y^2=34$$`, r`$$3x=5y \;\Rightarrow\; y^2=9$$`, r`$$(5;\,3)$$`] }],
      },
      {
        id: 'E5106', num: r`5`, prob: r`$\begin{cases}3^{\sqrt x}\cdot3^{\sqrt y}=81\\ \log_{\sqrt[4]y}x+\log_{\sqrt[4]y}3=2\end{cases}$`,
        sols: [{ id: 'E5106.a', kind: 'L3', label: r`השוואת מעריכים ומלוג לחזקה`, answer: r`$(1;\,9)$`, steps: [
          { t: r`ראשונה: $3^{\sqrt x+\sqrt y}=3^4 \Rightarrow \sqrt x+\sqrt y=4$. שנייה: $\log_{\sqrt[4]y}3x=2 \Rightarrow 3x=\left(\sqrt[4]y\right)^2=\sqrt y$.`, refs: ['L2.powrules', 'L2.samebase', 'L3.logprod', 'L3.logtoexp', 'H.root'] },
          { t: r`$\sqrt x+3x=4$; עם $u=\sqrt x$: $3u^2+u-4=0 \Rightarrow u=1 \Rightarrow x=1,\ \sqrt y=3 \Rightarrow y=9$. הבסיס $\sqrt[4]9\ne1$.`, refs: ['L2.subst', 'H.quad', 'L3.logdomain'] },
        ], math: [r`$$\sqrt x+\sqrt y=4,\quad \sqrt y=3x$$`, r`$$3u^2+u-4=0 \;\Rightarrow\; u=1$$`, r`$$(1;\,9)$$`] }],
      },
      {
        id: 'E5107', num: r`6`, prob: r`$\begin{cases}2^{\log_3 x\cdot\log_3 y}=64\\ 1+\log_3\dfrac yx=0\end{cases}$`,
        sols: [{ id: 'E5107.a', kind: 'L3', label: r`הצבה $a=\log_3 x$, $b=\log_3 y$`, answer: r`$(27;\,9)$ או $\left(\tfrac19;\,\tfrac1{27}\right)$`, steps: [
          { t: r`$ab=6$ (כי $2^{ab}=2^6$) ו־$b-a=-1$.`, refs: ['L2.samebase', 'L3.logquot', 'L3.logsubst'] },
          { t: r`$a(a-1)=6 \Rightarrow a=3$ או $a=-2$: $(a,b)=(3,2)$ או $(-2,-3)$. $x=27,y=9$ או $x=\tfrac19,y=\tfrac1{27}$.`, refs: ['L1.sumprod', 'L3.logtoexp'] },
        ], math: [r`$$ab=6,\ b=a-1$$`, r`$$a^2-a-6=0 \;\Rightarrow\; a=3,\ -2$$`, r`$$(27;\,9),\ \left(\tfrac19;\,\tfrac1{27}\right)$$`] }],
      },
      {
        id: 'E5108', num: r`7`, prob: r`$\begin{cases}\log_3 x+\log_9 y=\tfrac32\\ \log_x 3+\log_y 9=3\end{cases}$`,
        sols: [{ id: 'E5108.a', kind: 'L3', label: r`בסיס משותף 3`, answer: r`$(3;\,3)$ או $\left(\sqrt3;\,9\right)$`, steps: [
          { t: r`$a=\log_3 x$, $b=\log_3 y$: $a+\tfrac b2=\tfrac32$ ו־$\dfrac1a+\dfrac2b=3$.`, refs: ['L3.changebase', 'L3.logsubst'] },
          { t: r`$b=3-2a$: $\dfrac1a+\dfrac2{3-2a}=3 \Rightarrow 3=3a(3-2a) \Rightarrow 2a^2-3a+1=0 \Rightarrow a=1$ או $a=\tfrac12$.`, refs: ['H.quad'] },
          { t: r`$a=1,b=1$: $(3;\,3)$. $a=\tfrac12,b=2$: $\left(\sqrt3;\,9\right)$.`, refs: ['L3.logtoexp'] },
        ], math: [r`$$2a+b=3,\quad \tfrac1a+\tfrac2b=3$$`, r`$$2a^2-3a+1=0 \;\Rightarrow\; a=1,\ \tfrac12$$`, r`$$(3;\,3),\ \left(\sqrt3;\,9\right)$$`] }],
      },
      {
        id: 'E5109', num: r`8`, prob: r`$\begin{cases}\log_x y=4\log_y x\\ x^2+4y=5\end{cases}$`,
        sols: [{ id: 'E5109.a', kind: 'L3', label: r`הופכים את הבסיס`, answer: r`$\left(2;\,\tfrac14\right)$`, steps: [
          { t: r`$u=\log_x y$, $\log_y x=\dfrac1u$: $u=\dfrac4u \Rightarrow u=\pm2$.`, refs: ['L3.changebase', 'L3.logsubst'] },
          { t: r`$u=2$: $y=x^2 \Rightarrow 5x^2=5 \Rightarrow x=1$, נפסל (בסיס). $u=-2$: $y=\dfrac1{x^2} \Rightarrow x^2+\dfrac4{x^2}=5 \Rightarrow x^4-5x^2+4=0 \Rightarrow x^2=1$ (נפסל) או $x^2=4 \Rightarrow x=2,\ y=\tfrac14$.`, refs: ['L3.logtoexp', 'L2.subst', 'L3.logdomain'] },
        ], math: [r`$$u^2=4 \;\Rightarrow\; u=\pm2$$`, r`$$y=x^{-2}:\ x^4-5x^2+4=0$$`, r`$$x=2,\ y=\tfrac14$$`] }],
      },
      {
        id: 'E5110', num: r`9`, prob: r`$\begin{cases}xy=8\\ x^{\log_2 y}=4\end{cases}$`,
        sols: [{ id: 'E5110.a', kind: 'L3', label: r`לוקחים $\log_2$`, answer: r`$(2;\,4)$ או $(4;\,2)$`, steps: [
          { t: r`$a=\log_2 x$, $b=\log_2 y$: $a+b=3$ ו־$ab=2$ (לוג על השנייה).`, refs: ['L3.takelog', 'L3.logprod', 'L3.logpow'] },
          { t: r`סכום 3 ומכפלה 2: $\{1,2\}$. $(x,y)=(2,4)$ או $(4,2)$.`, refs: ['L1.sumprod', 'L3.logtoexp'] },
        ], math: [r`$$a+b=3,\ ab=2$$`, r`$$\{a,b\}=\{1,2\}$$`, r`$$(2;\,4),\ (4;\,2)$$`] }],
      },
      {
        id: 'E5111', num: r`10`, prob: r`$\begin{cases}x^{\log y}=1000\\ \log x+\log y=4\end{cases}$`,
        sols: [{ id: 'E5111.a', kind: 'L3', label: r`לוקחים $\log$`, answer: r`$(10;\,1000)$ או $(1000;\,10)$`, steps: [
          { t: r`$a=\log x$, $b=\log y$: $ab=3$, $a+b=4 \Rightarrow \{a,b\}=\{1,3\}$.`, refs: ['L3.takelog', 'L3.logpow', 'L1.sumprod'] },
          { t: r`$(10;\,1000)$ או $(1000;\,10)$.`, refs: ['L3.logtoexp'] },
        ], math: [r`$$ab=3,\ a+b=4$$`, r`$$(10;\,1000),\ (1000;\,10)$$`] }],
      },
      {
        id: 'E5112', num: r`11`, prob: r`$\begin{cases}(8x)^{\log_2 y}=256\\ y^{\log_2 x}=4\end{cases}$`,
        sols: [{ id: 'E5112.a', kind: 'L3', label: r`לוקחים $\log_2$`, answer: r`$(2;\,4)$`, steps: [
          { t: r`$a=\log_2 x$, $b=\log_2 y$: $(3+a)b=8$ ו־$ab=2$.`, refs: ['L3.takelog', 'L3.logprod', 'L3.logpow'] },
          { t: r`$3b+ab=8 \Rightarrow 3b=6 \Rightarrow b=2,\ a=1$. $(2;\,4)$.`, refs: ['L3.logtoexp'] },
        ], math: [r`$$3b+ab=8,\ ab=2 \;\Rightarrow\; b=2,\ a=1$$`, r`$$(2;\,4)$$`] }],
      },
      {
        id: 'E5113', num: r`12`, prob: r`$\begin{cases}x^{1+\log_2 y}=27\\ y^{2+\log_3 x}=64\end{cases}$`,
        sols: [{ id: 'E5113.a', kind: 'L3', label: r`לוקחים לוג בבסיס מתאים`, answer: r`$(3;\,4)$ או $\left(\tfrac1{729};\,\tfrac1{\sqrt8}\right)$`, steps: [
          { t: r`$\log_3$ על הראשונה, $\log_2$ על השנייה, עם $a=\log_3 x$, $b=\log_2 y$: $(1+b)a=3$, $(2+a)b=6$.`, refs: ['L3.takelog', 'L3.logpow'] },
          { t: r`$a+ab=3$, $2b+ab=6$; מחסרים: $2b-a=3 \Rightarrow a=2b-3$. $(2b-3)(1+b)=3 \Rightarrow 2b^2-b-6=0 \Rightarrow b=2$ או $b=-\tfrac32$.`, refs: ['H.quad'] },
          { t: r`$b=2,a=1$: $(3;\,4)$. $b=-\tfrac32,a=-6$: $x=3^{-6}=\tfrac1{729}$, $y=2^{-3/2}=\tfrac1{\sqrt8}$.`, refs: ['L3.logtoexp', 'H.root'] },
        ], math: [r`$$(1+b)a=3,\ (2+a)b=6$$`, r`$$2b^2-b-6=0 \;\Rightarrow\; b=2,\ -\tfrac32$$`, r`$$(3;\,4),\ \left(3^{-6};\,2^{-\frac32}\right)$$`] }],
      },
      {
        id: 'E5114', num: r`13`, prob: r`$\begin{cases}xy^3=256\\ y^{\log_2 x-1}=4\end{cases}$`,
        sols: [{ id: 'E5114.a', kind: 'L3', label: r`לוקחים $\log_2$`, answer: r`$(4;\,4)$ או $\left(128;\,\sqrt[3]2\right)$`, steps: [
          { t: r`$a=\log_2 x$, $b=\log_2 y$: $a+3b=8$ ו־$(a-1)b=2$.`, refs: ['L3.takelog', 'L3.logprod', 'L3.logpow'] },
          { t: r`$a=8-3b$: $(7-3b)b=2 \Rightarrow 3b^2-7b+2=0 \Rightarrow b=2$ או $b=\tfrac13$; $a=2$ או $a=7$.`, refs: ['H.quad'] },
          { t: r`$(4;\,4)$ או $\left(128;\,2^{1/3}\right)$.`, refs: ['L3.logtoexp', 'H.root'] },
        ], math: [r`$$a+3b=8,\ (a-1)b=2$$`, r`$$3b^2-7b+2=0 \;\Rightarrow\; b=2,\ \tfrac13$$`, r`$$(4;\,4),\ \left(128;\,\sqrt[3]2\right)$$`] }],
      },
      {
        id: 'E5115', num: r`14`, prob: r`$\begin{cases}\log_y(xy)=2\log_x y\\ \left(x^2\right)^{\log_x y}=4x+3\end{cases}$`,
        sols: [{ id: 'E5115.a', kind: 'L3', label: r`הצבה $u=\log_x y$`, answer: r`$\left(2+\sqrt7;\,2+\sqrt7\right)$ או $\left(\tfrac14;\,2\right)$`, steps: [
          { t: r`ראשונה: $\log_y x+1=2u$ עם $\log_y x=\dfrac1u$: $2u^2-u-1=0 \Rightarrow u=1$ או $u=-\tfrac12$. שנייה: $\left(x^{\log_x y}\right)^2=y^2=4x+3$.`, refs: ['L3.logprod', 'L3.changebase', 'L3.logsubst', 'H.alogax', 'L2.powrules'] },
          { t: r`$u=1$: $y=x$, $x^2-4x-3=0 \Rightarrow x=2+\sqrt7$ (החיובי). $u=-\tfrac12$: $y=x^{-1/2}$, $y^2=\dfrac1x=4x+3 \Rightarrow 4x^2+3x-1=0 \Rightarrow x=\tfrac14,\ y=2$.`, refs: ['L3.logtoexp', 'H.quad', 'L3.logdomain'] },
        ], math: [r`$$2u^2-u-1=0 \;\Rightarrow\; u=1,\ -\tfrac12$$`, r`$$y=x:\ x^2-4x-3=0 \;\Rightarrow\; x=2+\sqrt7$$`, r`$$y=x^{-\frac12}:\ 4x^2+3x-1=0 \;\Rightarrow\; x=\tfrac14,\ y=2$$`] }],
      },
      {
        id: 'E5116', num: r`15`, prob: r`$\begin{cases}2^{\log x}=5^{\log y}\\ \left(\dfrac x5\right)^{\log5}=\left(\dfrac y2\right)^{\log2}\end{cases}$`,
        sols: [{ id: 'E5116.a', kind: 'L3', label: r`לוקחים $\log$`, answer: r`$(5;\,2)$`, steps: [
          { t: r`$a=\log x$, $b=\log y$, $p=\log2$, $q=\log5$. ראשונה: $ap=bq$. שנייה: $(a-q)q=(b-p)p$.`, refs: ['L3.takelog', 'L3.logpow', 'L3.logquot'] },
          { t: r`$b=\dfrac{ap}{q}$ בשנייה: $aq-q^2=\dfrac{ap^2}{q}-p^2 \Rightarrow a\left(q^2-p^2\right)=q\left(q^2-p^2\right) \Rightarrow a=q$, ואז $b=p$.`, refs: [], why: r`$q^2-p^2\ne0$ כי $\log5\ne\log2$, ולכן מותר לחלק בו.` },
          { t: r`$\log x=\log5 \Rightarrow x=5$, $\log y=\log 2 \Rightarrow y=2$.`, refs: ['L3.logeq'] },
        ], math: [r`$$ap=bq,\quad (a-q)q=(b-p)p$$`, r`$$a=\log5,\ b=\log2$$`, r`$$(5;\,2)$$`] }],
      },
      {
        id: 'E5117', num: r`16`, prob: r`$\begin{cases}\log_x 5=\log_y 25\\ 10x^2-y^2=9\end{cases}$`,
        sols: [{ id: 'E5117.a', kind: 'L3', label: r`בסיס משותף 5`, answer: r`$(3;\,9)$`, steps: [
          { t: r`$\dfrac1{\log_5 x}=\dfrac2{\log_5 y} \Rightarrow \log_5 y=2\log_5 x \Rightarrow y=x^2$.`, refs: ['L3.changebase', 'L3.logpow', 'L3.logeq'] },
          { t: r`$10x^2-x^4=9 \Rightarrow x^4-10x^2+9=0 \Rightarrow x^2=1$ (נפסל: בסיס 1) או $x^2=9 \Rightarrow x=3,\ y=9$.`, refs: ['L2.subst', 'L3.logdomain'] },
        ], math: [r`$$y=x^2$$`, r`$$x^4-10x^2+9=0 \;\Rightarrow\; x^2=9$$`, r`$$(3;\,9)$$`] }],
      },
      {
        id: 'E5118', num: r`17`, prob: r`$\begin{cases}xy=16\\ x^{\log_2 y}=8\end{cases}$`,
        sols: [{ id: 'E5118.a', kind: 'L3', label: r`לוקחים $\log_2$`, answer: r`$(2;\,8)$ או $(8;\,2)$`, steps: [
          { t: r`$a+b=4$, $ab=3 \Rightarrow \{a,b\}=\{1,3\}$.`, refs: ['L3.takelog', 'L3.logprod', 'L3.logpow', 'L1.sumprod'] },
          { t: r`$(2;\,8)$ או $(8;\,2)$.`, refs: ['L3.logtoexp'] },
        ], math: [r`$$a+b=4,\ ab=3$$`, r`$$(2;\,8),\ (8;\,2)$$`] }],
      },
      {
        id: 'E5119', num: r`18`, prob: r`$\begin{cases}2^{\sqrt x}\cdot2^{\sqrt y}=64\\ \log_{\sqrt y}x+\log_{\sqrt y}5=1\end{cases}$`,
        sols: [{ id: 'E5119.a', kind: 'L3', label: r`השוואת מעריכים ומלוג לחזקה`, answer: r`$(1;\,25)$`, steps: [
          { t: r`$\sqrt x+\sqrt y=6$ ו־$\log_{\sqrt y}5x=1 \Rightarrow 5x=\sqrt y$.`, refs: ['L2.samebase', 'L3.logprod', 'L3.logtoexp'] },
          { t: r`$\sqrt x+5x=6$; $u=\sqrt x$: $5u^2+u-6=0 \Rightarrow u=1 \Rightarrow x=1,\ \sqrt y=5 \Rightarrow y=25$.`, refs: ['L2.subst', 'H.quad'] },
        ], math: [r`$$\sqrt x+\sqrt y=6,\quad \sqrt y=5x$$`, r`$$5u^2+u-6=0 \;\Rightarrow\; u=1$$`, r`$$(1;\,25)$$`] }],
      },
      {
        id: 'E5120', num: r`19`, prob: r`$\begin{cases}y+2\log_9 x=3\\ 27x^{y-1}=3^{2y}\end{cases}$`,
        sols: [{ id: 'E5120.a', kind: 'L3', label: r`לוקחים $\log_3$`, answer: r`$(3;\,2)$ או $(27;\,0)$`, steps: [
          { t: r`$a=\log_3 x$: $2\log_9 x=a$, ולכן $y=3-a$. $\log_3$ על השנייה: $3+(y-1)a=2y$.`, refs: ['L3.changebase', 'L3.takelog', 'L3.logprod', 'L3.logpow'] },
          { t: r`$3+(2-a)a=2(3-a) \Rightarrow a^2-4a+3=0 \Rightarrow a=1$ או $a=3$: $(3;\,2)$ או $(27;\,0)$.`, refs: ['L1.sumprod', 'L3.logtoexp'] },
        ], math: [r`$$y=3-a,\quad 3+(y-1)a=2y$$`, r`$$a^2-4a+3=0 \;\Rightarrow\; a=1,\ 3$$`, r`$$(3;\,2),\ (27;\,0)$$`] }],
      },
      {
        id: 'E5121', num: r`20`, prob: r`$\begin{cases}\log_x y=4\log_y x\\ 4y-4x^2=15\end{cases}$`,
        sols: [{ id: 'E5121.a', kind: 'L3', label: r`הופכים את הבסיס`, answer: r`$\left(\tfrac12;\,4\right)$`, steps: [
          { t: r`$u=\log_x y$: $u^2=4 \Rightarrow u=\pm2$.`, refs: ['L3.changebase', 'L3.logsubst'] },
          { t: r`$u=2$: $y=x^2 \Rightarrow 0=15$, אין פתרון. $u=-2$: $y=\dfrac1{x^2}$: $\dfrac4{x^2}-4x^2=15 \Rightarrow 4x^4+15x^2-4=0 \Rightarrow x^2=\tfrac14 \Rightarrow x=\tfrac12,\ y=4$.`, refs: ['L3.logtoexp', 'L2.subst', 'H.quad'] },
        ], math: [r`$$u=\pm2$$`, r`$$y=x^{-2}:\ 4x^4+15x^2-4=0 \;\Rightarrow\; x^2=\tfrac14$$`, r`$$\left(\tfrac12;\,4\right)$$`] }],
      },
      {
        id: 'E5122', num: r`21`, prob: r`$\begin{cases}\log_x(x+2)=y-1\\ x^y-x=6\end{cases}$`,
        sols: [{ id: 'E5122.a', kind: 'L3', label: r`מלוג לחזקה`, answer: r`$(2;\,3)$`, steps: [
          { t: r`$x^{y-1}=x+2 \Rightarrow x^y=x^2+2x$. בשנייה: $x^2+2x-x=6 \Rightarrow x^2+x-6=0 \Rightarrow x=2$ (או $-3$, נפסל).`, refs: ['L3.logtoexp', 'L2.powrules', 'L1.sumprod', 'L3.logdomain'] },
          { t: r`$2^y=8 \Rightarrow y=3$.`, refs: ['L2.samebase'] },
        ], math: [r`$$x^y=x^2+2x$$`, r`$$x^2+x-6=0 \;\Rightarrow\; x=2$$`, r`$$(2;\,3)$$`] }],
      },
      {
        id: 'E5123', num: r`22`, prob: r`$\begin{cases}x^{1+\log_3 y}=4\\ y^{1+\log_2 x}=9\end{cases}$`,
        sols: [{ id: 'E5123.a', kind: 'L3', label: r`לוקחים לוג בבסיס מתאים`, answer: r`$(2;\,3)$ או $\left(\tfrac14;\,\tfrac19\right)$`, steps: [
          { t: r`$a=\log_2 x$, $b=\log_3 y$: $(1+b)a=2$ ו־$(1+a)b=2$. מחסרים: $a=b$.`, refs: ['L3.takelog', 'L3.logpow'] },
          { t: r`$a+a^2=2 \Rightarrow a=1$ או $a=-2$: $(2;\,3)$ או $\left(\tfrac14;\,\tfrac19\right)$.`, refs: ['L1.sumprod', 'L3.logtoexp'] },
        ], math: [r`$$(1+b)a=2,\ (1+a)b=2 \;\Rightarrow\; a=b$$`, r`$$a^2+a-2=0 \;\Rightarrow\; a=1,\ -2$$`, r`$$(2;\,3),\ \left(\tfrac14;\,\tfrac19\right)$$`] }],
      },
    ],
  },
  {
    id: 'G507',
    lesson: 'L3',
    homework: 'L3',
    title: r`מערכות משוואות לוגריתמיות — המשך`,
    pdf: GENERAL_PDF,
    page: 86,
    ex: [
      {
        id: 'E5124', num: r`23`, prob: r`$\begin{cases}\log_2 x+\log_2 y=6\\ x-y=12\end{cases}$`,
        sols: [{ id: 'E5124.a', kind: 'L3', label: r`איחוד והצבה`, answer: r`$(16;\,4)$`, steps: [
          { t: r`זהה לתרגיל 1: $xy=64$, $x=y+12 \Rightarrow y^2+12y-64=0 \Rightarrow y=4,\ x=16$.`, refs: ['L3.logprod', 'L3.logtoexp', 'H.quad', 'L3.logdomain'] },
        ], math: [r`$$xy=64,\ x=y+12$$`, r`$$(16;\,4)$$`] }],
      },
      {
        id: 'E5125', num: r`24`, prob: r`$\begin{cases}\log_2(x-3y)=2\\ \log_2 x-\log_2 y=2\end{cases}$`,
        sols: [{ id: 'E5125.a', kind: 'L3', label: r`מלוג לחזקה`, answer: r`$(16;\,4)$`, steps: [
          { t: r`זהה לתרגיל 2: $x-3y=4$, $x=4y \Rightarrow y=4,\ x=16$.`, refs: ['L3.logtoexp', 'L3.logquot'] },
        ], math: [r`$$x-3y=4,\ x=4y$$`, r`$$(16;\,4)$$`] }],
      },
      {
        id: 'E5126', num: r`25`, prob: r`$\begin{cases}x^{1+\log_2 y}=27\\ y^{2+\log_3 x}=64\end{cases}$`,
        sols: [{ id: 'E5126.a', kind: 'L3', label: r`לוקחים לוג בבסיס מתאים`, answer: r`$(3;\,4)$ או $\left(\tfrac1{729};\,\tfrac1{\sqrt8}\right)$`, steps: [
          { t: r`זהה לתרגיל 12: $a=\log_3 x$, $b=\log_2 y$, $(1+b)a=3$, $(2+a)b=6 \Rightarrow a=2b-3$, $2b^2-b-6=0$.`, refs: ['L3.takelog', 'L3.logpow', 'H.quad'] },
          { t: r`$b=2,a=1$ או $b=-\tfrac32,a=-6$.`, refs: ['L3.logtoexp'] },
        ], math: [r`$$2b^2-b-6=0 \;\Rightarrow\; b=2,\ -\tfrac32$$`, r`$$(3;\,4),\ \left(3^{-6};\,2^{-\frac32}\right)$$`] }],
      },
    ],
  },
  {
    id: 'G508',
    lesson: 'L3',
    homework: 'L3',
    title: r`אי־שוויונים לוגריתמיים`,
    pdf: GENERAL_PDF,
    page: 87,
    ex: [
      {
        id: 'E5127', num: r`1`, prob: r`$\log_5(2x-7)>\log_5(x+2)$`,
        sols: [{ id: 'E5127.a', kind: 'L3', label: r`שרשרת`, answer: r`$x>9$`, graph: { x: [-4, 14], marks: [{ from: 9, to: Infinity, label: r`2x-7>x+2`, tone: 'a' }, { from: -2, to: Infinity, label: r`x+2>0`, tone: 'b' }, { from: 9, to: Infinity, label: r`x>9` }] }, steps: [
          { t: r`בסיס $5>1$, הכיוון נשמר, והארגומנט הקטן חיובי: $2x-7>x+2>0$.`, refs: ['L3.chain'] },
          { t: r`$x>9$ וגם $x>-2$. החיתוך: $x>9$.`, refs: ['L1.andor'] },
        ], math: [r`$$2x-7>x+2>0$$`, r`$$x>9$$`] }],
      },
      {
        id: 'E5128', num: r`2`, prob: r`$\log(2x-3)>\log(x+1)$`,
        sols: [{ id: 'E5128.a', kind: 'L3', label: r`שרשרת`, answer: r`$x>4$`, graph: { x: [-3, 9], marks: [{ from: 4, to: Infinity, label: r`2x-3>x+1`, tone: 'a' }, { from: -1, to: Infinity, label: r`x+1>0`, tone: 'b' }, { from: 4, to: Infinity, label: r`x>4` }] }, steps: [
          { t: r`בסיס $10>1$: $2x-3>x+1>0$.`, refs: ['L3.chain'] },
          { t: r`$x>4$ וגם $x>-1$: $x>4$.`, refs: ['L1.andor'] },
        ], math: [r`$$2x-3>x+1>0$$`, r`$$x>4$$`] }],
      },
      {
        id: 'E5129', num: r`3`, prob: r`$\log_2\left(x^2+13\right)>\log_2(31x-155)$`,
        sols: [{ id: 'E5129.a', kind: 'L3', label: r`שרשרת`, answer: r`$5<x<7$ או $x>24$`, graph: { x: [0, 30], marks: [{ from: -Infinity, to: 7, label: r`x<7`, tone: 'a' }, { from: 24, to: Infinity, label: r`x>24`, tone: 'a' }, { from: 5, to: Infinity, label: r`x>5`, tone: 'b' }, { from: 5, to: 7, label: r`5<x<7` }, { from: 24, to: Infinity, label: r`x>24` }] }, steps: [
          { t: r`בסיס $2>1$: $x^2+13>31x-155>0$.`, refs: ['L3.chain'] },
          { t: r`$x^2-31x+168>0$: $x_{1,2}=\dfrac{31\pm17}{2}=7,\ 24$; פרבולה פתוחה למעלה, חיובית מחוץ לשורשים: $x<7$ או $x>24$.`, refs: ['H.quad', 'L1.quadineq'] },
          { t: r`$31x-155>0 \Rightarrow x>5$. חיתוך: $5<x<7$ או $x>24$.`, refs: ['L1.andor'] },
        ], math: [r`$$x^2+13>31x-155>0$$`, r`$$x^2-31x+168>0 \;\Rightarrow\; x<7\ \text{או}\ x>24$$`, r`$$x>5$$`, r`<p class="eq">$5<x<7$ או $x>24$</p>`] }],
      },
      {
        id: 'E5130', num: r`4`, prob: r`$\log_3\left(x^2+3\right)<\log_3(5-x)$`,
        sols: [{ id: 'E5130.a', kind: 'L3', label: r`שרשרת`, answer: r`$-2<x<1$`, graph: { x: [-4, 3], marks: [{ from: -2, to: 1, label: r`x^2+3<5-x`, tone: 'a' }, { from: -2, to: 1, label: r`-2<x<1` }] }, steps: [
          { t: r`בסיס $3>1$: $0<x^2+3<5-x$. החלק השמאלי תמיד מתקיים ($x^2+3>0$).`, refs: ['L3.chain'] },
          { t: r`$x^2+x-2<0 \Rightarrow (x+2)(x-1)<0 \Rightarrow -2<x<1$. בדיקה: $x=0$: $3<5$ נכון; $x=1.5$: $5.25<3.5$ לא נכון.`, refs: ['L1.sumprod', 'L1.quadineq'], why: r`בחוברת מודפס $-1<x<2$, אבל $x=1.5$ לא מקיים את אי־השוויון, ולכן התשובה הנכונה היא $-2<x<1$.` },
        ], math: [r`$$0<x^2+3<5-x$$`, r`$$x^2+x-2<0 \;\Rightarrow\; -2<x<1$$`] }],
      },
      {
        id: 'E5131', num: r`5`, prob: r`$\log_7\left(x^2-1\right)>\log_7(2x+14)$`,
        sols: [{ id: 'E5131.a', kind: 'L3', label: r`שרשרת`, answer: r`$-7<x<-3$ או $x>5$`, graph: { x: [-10, 9], marks: [{ from: -Infinity, to: -3, label: r`x<-3`, tone: 'a' }, { from: 5, to: Infinity, label: r`x>5`, tone: 'a' }, { from: -7, to: Infinity, label: r`x>-7`, tone: 'b' }, { from: -7, to: -3, label: r`-7<x<-3` }, { from: 5, to: Infinity, label: r`x>5` }] }, steps: [
          { t: r`בסיס $7>1$: $x^2-1>2x+14>0$.`, refs: ['L3.chain'] },
          { t: r`$x^2-2x-15>0 \Rightarrow (x-5)(x+3)>0 \Rightarrow x<-3$ או $x>5$; וגם $x>-7$.`, refs: ['L1.sumprod', 'L1.quadineq', 'L1.andor'] },
        ], math: [r`$$x^2-1>2x+14>0$$`, r`$$x<-3\ \text{או}\ x>5,\quad x>-7$$`, r`<p class="eq">$-7<x<-3$ או $x>5$</p>`] }],
      },
      {
        id: 'E5132', num: r`6`, prob: r`$\log_3(8-x)\le2$`,
        sols: [{ id: 'E5132.a', kind: 'L3', label: r`מספר כלוג ושרשרת`, answer: r`$-1\le x<8$`, graph: { x: [-4, 10], marks: [{ from: -1, to: Infinity, label: r`8-x\le 9`, tone: 'a' }, { from: -Infinity, to: 8, label: r`8-x>0`, tone: 'b' }, { from: -1, to: 8, label: r`-1\le x<8` }] }, steps: [
          { t: r`$2=\log_3 9$. בסיס $3>1$: $0<8-x\le9$.`, refs: ['L3.numaslog', 'L3.chain'] },
          { t: r`משמאל $x<8$, מימין $x\ge-1$.`, refs: ['L1.andor'] },
        ], math: [r`$$0<8-x\le 9$$`, r`$$-1\le x<8$$`] }],
      },
      {
        id: 'E5133', num: r`7`, prob: r`$\log_{0.5}\left(2x^2+8\right)\le\log_{0.5}\left(6x+x^2\right)$`,
        sols: [{ id: 'E5133.a', kind: 'L3', label: r`בסיס קטן מ־1 — הופכים`, answer: r`$x<-6$ או $0<x\le2$ או $x\ge4$`, graph: { x: [-9, 7], marks: [{ from: -Infinity, to: 2, label: r`x\le 2`, tone: 'a', closed: true }, { from: 4, to: Infinity, label: r`x\ge 4`, tone: 'a', closed: true }, { from: -Infinity, to: -6, label: r`x<-6`, tone: 'b' }, { from: 0, to: Infinity, label: r`x>0`, tone: 'b' }, { from: -Infinity, to: -6, label: r`x<-6` }, { from: 0, to: 2, label: r`0<x\le 2` }, { from: 4, to: Infinity, label: r`x\ge 4` }] }, steps: [
          { t: r`בסיס $0.5<1$ — הלוג יורד, הופכים כיוון: $2x^2+8\ge6x+x^2>0$.`, refs: ['L3.loglt1', 'L3.chain'] },
          { t: r`$x^2-6x+8\ge0 \Rightarrow (x-2)(x-4)\ge0 \Rightarrow x\le2$ או $x\ge4$.`, refs: ['L1.sumprod', 'L1.quadineq'] },
          { t: r`$x^2+6x>0 \Rightarrow x(x+6)>0 \Rightarrow x<-6$ או $x>0$. חיתוך: $x<-6$ או $0<x\le2$ או $x\ge4$.`, refs: ['L1.quadineq', 'L1.andor'] },
        ], math: [r`$$2x^2+8\ge 6x+x^2>0$$`, r`$$x\le2\ \text{או}\ x\ge4;\quad x<-6\ \text{או}\ x>0$$`, r`<p class="eq">$x<-6$ או $0<x\le2$ או $x\ge4$</p>`] }],
      },
      {
        id: 'E5134', num: r`8`, prob: r`$\log_{0.2}(5x-5)>\log_{0.2}\left(x^2+4\right)$`,
        sols: [{ id: 'E5134.a', kind: 'L3', label: r`בסיס קטן מ־1 — הופכים`, answer: r`$x>1$`, graph: { x: [-2, 5], marks: [{ from: 1, to: Infinity, label: r`5x-5>0`, tone: 'b' }, { from: 1, to: Infinity, label: r`x>1` }] }, steps: [
          { t: r`בסיס $0.2<1$: $0<5x-5<x^2+4$.`, refs: ['L3.loglt1', 'L3.chain'] },
          { t: r`$x^2-5x+9>0$ תמיד ($\Delta=25-36<0$). נשאר $5x-5>0 \Rightarrow x>1$.`, refs: ['L1.disc'] },
        ], math: [r`$$0<5x-5<x^2+4$$`, r`$$x^2-5x+9>0\ \text{תמיד}$$`, r`$$x>1$$`] }],
      },
      {
        id: 'E5135', num: r`9`, prob: r`$\log_{0.5}\left(x^2-3\right)>\log_{0.5}(5-2x)$`,
        sols: [{ id: 'E5135.a', kind: 'L3', label: r`בסיס קטן מ־1 — הופכים`, answer: r`$-4<x<-\sqrt3$ או $\sqrt3<x<2$`, graph: { x: [-5, 3], marks: [{ from: -4, to: 2, label: r`x^2-3<5-2x`, tone: 'a' }, { from: -Infinity, to: -1.732, label: r`x<-\sqrt3`, tone: 'b' }, { from: 1.732, to: Infinity, label: r`x>\sqrt3`, tone: 'b' }, { from: -4, to: -1.732, label: r`-4<x<-\sqrt3` }, { from: 1.732, to: 2, label: r`\sqrt3<x<2` }] }, steps: [
          { t: r`בסיס $0.5<1$: $0<x^2-3<5-2x$.`, refs: ['L3.loglt1', 'L3.chain'] },
          { t: r`$x^2+2x-8<0 \Rightarrow (x+4)(x-2)<0 \Rightarrow -4<x<2$. וגם $x^2>3 \Rightarrow x<-\sqrt3$ או $x>\sqrt3$.`, refs: ['L1.sumprod', 'L1.quadineq'] },
          { t: r`חיתוך: $-4<x<-\sqrt3$ או $\sqrt3<x<2$.`, refs: ['L1.andor'] },
        ], math: [r`$$0<x^2-3<5-2x$$`, r`$$-4<x<2,\quad x<-\sqrt3\ \text{או}\ x>\sqrt3$$`, r`<p class="eq">$-4<x<-\sqrt3$ או $\sqrt3<x<2$</p>`] }],
      },
      {
        id: 'E5136', num: r`10`, prob: r`$\log_{0.9}(x-3)>\log_{0.9}(5-2x)$`,
        sols: [{ id: 'E5136.a', kind: 'L3', label: r`בסיס קטן מ־1 — הופכים`, answer: r`אין פתרון (קבוצה ריקה)`, graph: { x: [0, 6], marks: [{ from: -Infinity, to: 2.667, label: r`x<\tfrac83`, tone: 'a' }, { from: 3, to: Infinity, label: r`x>3`, tone: 'b' }] }, steps: [
          { t: r`בסיס $0.9<1$: $0<x-3<5-2x$.`, refs: ['L3.loglt1', 'L3.chain'] },
          { t: r`$x>3$ וגם $3x<8 \Rightarrow x<\tfrac83$. אין מספר שמקיים את שניהם: קבוצה ריקה.`, refs: ['L1.andor'] },
        ], math: [r`$$0<x-3<5-2x$$`, r`$$x>3,\quad x<\tfrac83$$`, r`$$\varnothing$$`] }],
      },
      {
        id: 'E5137', num: r`11`, prob: r`$\log_5(5x-1)\ge\log_5(x-1)$`,
        sols: [{ id: 'E5137.a', kind: 'L3', label: r`שרשרת`, answer: r`$x>1$`, graph: { x: [-2, 4], marks: [{ from: 0, to: Infinity, label: r`x\ge 0`, tone: 'a', closed: true }, { from: 1, to: Infinity, label: r`x-1>0`, tone: 'b' }, { from: 1, to: Infinity, label: r`x>1` }] }, steps: [
          { t: r`בסיס $5>1$: $5x-1\ge x-1>0$.`, refs: ['L3.chain'] },
          { t: r`$4x\ge0 \Rightarrow x\ge0$, וגם $x>1$. החיתוך: $x>1$.`, refs: ['L1.andor'] },
        ], math: [r`$$5x-1\ge x-1>0$$`, r`$$x\ge0,\quad x>1$$`, r`$$x>1$$`] }],
      },
      {
        id: 'E5138', num: r`12`, prob: r`$\left[\log_{\frac13}(x+1)\right]^2>1$`,
        sols: [{ id: 'E5138.a', kind: 'L3', label: r`ריבוע גדול מ־1`, answer: r`$-1<x<-\tfrac23$ או $x>2$`, graph: { x: [-2, 4], marks: [{ from: -1, to: -0.667, label: r`\log_{1/3}(x+1)>1`, tone: 'a' }, { from: 2, to: Infinity, label: r`\log_{1/3}(x+1)<-1`, tone: 'b' }, { from: -1, to: -0.667, label: r`-1<x<-\tfrac23` }, { from: 2, to: Infinity, label: r`x>2` }] }, steps: [
          { t: r`$t^2>1 \iff t>1$ או $t<-1$, עם $t=\log_{1/3}(x+1)$.`, refs: ['L1.quadineq'] },
          { t: r`$t>1=\log_{1/3}\tfrac13$: בסיס קטן מ־1, הופכים: $0<x+1<\tfrac13 \Rightarrow -1<x<-\tfrac23$.`, refs: ['L3.numaslog', 'L3.loglt1', 'L3.chain'] },
          { t: r`$t<-1=\log_{1/3}3$: $x+1>3 \Rightarrow x>2$.`, refs: ['L3.numaslog', 'L3.loglt1', 'L3.chain'] },
        ], math: [r`$$\log_{\frac13}(x+1)>1 \;\Rightarrow\; 0<x+1<\tfrac13$$`, r`$$\log_{\frac13}(x+1)<-1 \;\Rightarrow\; x+1>3$$`, r`<p class="eq">$-1<x<-\tfrac23$ או $x>2$</p>`] }],
      },
      {
        id: 'E5139', num: r`13`, prob: r`$\log_x(2x-4)>\log_x\left(x^2-3x\right)$`,
        sols: [{ id: 'E5139.a', kind: 'L3', label: r`בסיס תלוי ב־$x$`, answer: r`$3<x<4$`, graph: { x: [0, 6], marks: [{ from: 1, to: 4, label: r`2x-4>x^2-3x`, tone: 'a' }, { from: 3, to: Infinity, label: r`x^2-3x>0`, tone: 'b' }, { from: 3, to: 4, label: r`3<x<4` }] }, steps: [
          { t: r`תחום: $x>0$, $x\ne1$, $2x-4>0 \Rightarrow x>2$, $x^2-3x>0 \Rightarrow x>3$ (בהינתן $x>0$). לכן $x>3$, והבסיס גדול מ־1.`, refs: ['L3.logdomain', 'L3.expvarbase'] },
          { t: r`כיוון נשמר: $2x-4>x^2-3x \Rightarrow x^2-5x+4<0 \Rightarrow 1<x<4$. חיתוך עם $x>3$: $3<x<4$.`, refs: ['L3.logineq', 'L1.sumprod', 'L1.quadineq', 'L1.andor'] },
        ], math: [r`$$x>3 \;\Rightarrow\; \text{בסיס}>1$$`, r`$$x^2-5x+4<0 \;\Rightarrow\; 1<x<4$$`, r`$$3<x<4$$`] }],
      },
      {
        id: 'E5140', num: r`14`, prob: r`$\log_x(2x-5)>\log_x(x+1)$`,
        sols: [{ id: 'E5140.a', kind: 'L3', label: r`בסיס תלוי ב־$x$`, answer: r`$x>6$`, graph: { x: [0, 10], marks: [{ from: 6, to: Infinity, label: r`2x-5>x+1`, tone: 'a' }, { from: 2.5, to: Infinity, label: r`2x-5>0`, tone: 'b' }, { from: 6, to: Infinity, label: r`x>6` }] }, steps: [
          { t: r`תחום: $2x-5>0 \Rightarrow x>2.5$, ולכן הבסיס גדול מ־1.`, refs: ['L3.logdomain', 'L3.expvarbase'] },
          { t: r`$2x-5>x+1 \Rightarrow x>6$.`, refs: ['L3.logineq'] },
        ], math: [r`$$x>2.5 \;\Rightarrow\; \text{בסיס}>1$$`, r`$$2x-5>x+1 \;\Rightarrow\; x>6$$`] }],
      },
      {
        id: 'E5141', num: r`15`, prob: r`$\log_x 3x>\log_x(2x+3)$`,
        sols: [{ id: 'E5141.a', kind: 'L3', label: r`בסיס תלוי ב־$x$ — שני מקרים`, answer: r`$x>3$ או $0<x<1$`, graph: { x: [-1, 5], marks: [{ from: 3, to: Infinity, label: r`x>1:\ 3x>2x+3`, tone: 'a' }, { from: 0, to: 1, label: r`0<x<1:\ 3x<2x+3`, tone: 'b' }, { from: 0, to: 1, label: r`0<x<1` }, { from: 3, to: Infinity, label: r`x>3` }] }, steps: [
          { t: r`תחום: $x>0$, $x\ne1$ (שני הארגומנטים חיוביים אז).`, refs: ['L3.logdomain'] },
          { t: r`מקרה I, $x>1$: $3x>2x+3 \Rightarrow x>3$. מקרה II, $0<x<1$: הופכים, $3x<2x+3 \Rightarrow x<3$, כלומר כל $0<x<1$.`, refs: ['L3.expvarbase', 'L3.logineq'] },
          { t: r`איחוד: $x>3$ או $0<x<1$.`, refs: ['L1.andor'] },
        ], math: [r`$$x>1:\ 3x>2x+3 \;\Rightarrow\; x>3$$`, r`$$0<x<1:\ 3x<2x+3 \;\Rightarrow\; 0<x<1$$`, r`<p class="eq">$x>3$ או $0<x<1$</p>`] }],
      },
      {
        id: 'E5142', num: r`16`, prob: r`$\log_{2-3x}\left(x^2+2\right)>\log_{2-3x}(6x-3)$`,
        sols: [{ id: 'E5142.a', kind: 'L3', label: r`בסיס תלוי ב־$x$`, answer: r`אין פתרון (קבוצה ריקה)`, graph: { x: [0, 6], marks: [{ from: 1, to: 5, label: r`x^2+2<6x-3`, tone: 'a' }, { from: 0.5, to: 0.667, label: r`\tfrac12<x<\tfrac23`, tone: 'b' }] }, steps: [
          { t: r`תחום: $2-3x>0 \Rightarrow x<\tfrac23$, $2-3x\ne1 \Rightarrow x\ne\tfrac13$, $6x-3>0 \Rightarrow x>\tfrac12$. אז $\tfrac12<x<\tfrac23$ והבסיס $2-3x<\tfrac12$, קטן מ־1.`, refs: ['L3.logdomain', 'L3.expvarbase'] },
          { t: r`הופכים: $x^2+2<6x-3 \Rightarrow x^2-6x+5<0 \Rightarrow 1<x<5$. אין חיתוך עם $\tfrac12<x<\tfrac23$: קבוצה ריקה.`, refs: ['L3.logineq', 'L1.quadineq', 'L1.andor'] },
        ], math: [r`$$\tfrac12<x<\tfrac23 \;\Rightarrow\; 0<\text{בסיס}<1$$`, r`$$x^2-6x+5<0 \;\Rightarrow\; 1<x<5$$`, r`$$\varnothing$$`] }],
      },
      {
        id: 'E5143', num: r`17`, prob: r`$\log_{x-2}(2x-1)<2$`,
        sols: [{ id: 'E5143.a', kind: 'L3', label: r`בסיס תלוי ב־$x$ — שני מקרים`, answer: r`$x>5$ או $2<x<3$`, graph: { x: [0, 8], marks: [{ from: 5, to: Infinity, label: r`x>3:\ 2x-1<(x-2)^2`, tone: 'a' }, { from: 2, to: 3, label: r`2<x<3:\ 2x-1>(x-2)^2`, tone: 'b' }, { from: 2, to: 3, label: r`2<x<3` }, { from: 5, to: Infinity, label: r`x>5` }] }, steps: [
          { t: r`תחום: $x-2>0$, $x-2\ne1$: $x>2$, $x\ne3$. $2=\log_{x-2}(x-2)^2$.`, refs: ['L3.logdomain', 'L3.numaslog'] },
          { t: r`מקרה I, $x>3$: $2x-1<(x-2)^2 \Rightarrow x^2-6x+5>0 \Rightarrow x<1$ או $x>5$; עם $x>3$: $x>5$.`, refs: ['L3.expvarbase', 'L3.logineq', 'H.sq', 'L1.quadineq'] },
          { t: r`מקרה II, $2<x<3$: הופכים, $2x-1>(x-2)^2 \Rightarrow 1<x<5$; עם $2<x<3$: $2<x<3$.`, refs: ['L3.expvarbase', 'L3.logineq'] },
        ], math: [r`$$x>3:\ x^2-6x+5>0 \;\Rightarrow\; x>5$$`, r`$$2<x<3:\ x^2-6x+5<0 \;\Rightarrow\; 2<x<3$$`, r`<p class="eq">$x>5$ או $2<x<3$</p>`] }],
      },
      {
        id: 'E5144', num: r`18`, prob: r`$\log_{x-2}(15-x)<1$`,
        sols: [{ id: 'E5144.a', kind: 'L3', label: r`בסיס תלוי ב־$x$ — שני מקרים`, answer: r`$8.5<x<15$ או $2<x<3$`, graph: { x: [0, 16], marks: [{ from: 8.5, to: 15, label: r`x>3:\ 15-x<x-2`, tone: 'a' }, { from: 2, to: 3, label: r`2<x<3:\ 15-x>x-2`, tone: 'b' }, { from: 2, to: 3, label: r`2<x<3` }, { from: 8.5, to: 15, label: r`8.5<x<15` }] }, steps: [
          { t: r`תחום: $x>2$, $x\ne3$, $15-x>0 \Rightarrow x<15$. $1=\log_{x-2}(x-2)$.`, refs: ['L3.logdomain', 'L3.numaslog'] },
          { t: r`מקרה I, $x>3$: $15-x<x-2 \Rightarrow x>8.5$; עם התחום: $8.5<x<15$. מקרה II, $2<x<3$: $15-x>x-2 \Rightarrow x<8.5$: כל $2<x<3$.`, refs: ['L3.expvarbase', 'L3.logineq', 'L1.andor'] },
        ], math: [r`$$x>3:\ 15-x<x-2 \;\Rightarrow\; 8.5<x<15$$`, r`$$2<x<3:\ 15-x>x-2 \;\Rightarrow\; 2<x<3$$`] }],
      },
      {
        id: 'E5145', num: r`19`, prob: r`$\log_x(x+2)<2$`,
        sols: [{ id: 'E5145.a', kind: 'L3', label: r`בסיס תלוי ב־$x$ — שני מקרים`, answer: r`$x>2$ או $0<x<1$`, graph: { x: [-1, 5], marks: [{ from: 2, to: Infinity, label: r`x>1:\ x+2<x^2`, tone: 'a' }, { from: 0, to: 1, label: r`0<x<1:\ x+2>x^2`, tone: 'b' }, { from: 0, to: 1, label: r`0<x<1` }, { from: 2, to: Infinity, label: r`x>2` }] }, steps: [
          { t: r`תחום: $x>0$, $x\ne1$. $2=\log_x x^2$.`, refs: ['L3.logdomain', 'L3.numaslog'] },
          { t: r`מקרה I, $x>1$: $x+2<x^2 \Rightarrow x^2-x-2>0 \Rightarrow x>2$ (או $x<-1$). מקרה II, $0<x<1$: $x+2>x^2 \Rightarrow -1<x<2$: כל $0<x<1$.`, refs: ['L3.expvarbase', 'L3.logineq', 'L1.sumprod', 'L1.quadineq'] },
        ], math: [r`$$x>1:\ x^2-x-2>0 \;\Rightarrow\; x>2$$`, r`$$0<x<1:\ x^2-x-2<0 \;\Rightarrow\; 0<x<1$$`, r`<p class="eq">$x>2$ או $0<x<1$</p>`] }],
      },
      {
        id: 'E5146', num: r`20`, prob: r`$\log_x\dfrac{3x-2}{x+1}>0$`,
        sols: [{ id: 'E5146.a', kind: 'L3', label: r`בסיס תלוי ב־$x$ — שני מקרים`, answer: r`$x>1.5$ או $\tfrac23<x<1$`, graph: { x: [0, 3], marks: [{ from: 1.5, to: Infinity, label: r`x>1:\ \tfrac{3x-2}{x+1}>1`, tone: 'a' }, { from: 0.667, to: 1, label: r`\tfrac23<x<1:\ \tfrac{3x-2}{x+1}<1`, tone: 'b' }, { from: 0.667, to: 1, label: r`\tfrac23<x<1` }, { from: 1.5, to: Infinity, label: r`x>1.5` }] }, steps: [
          { t: r`תחום: $x>0$, $x\ne1$, $\dfrac{3x-2}{x+1}>0 \Rightarrow x>\tfrac23$ (המכנה חיובי). $0=\log_x 1$.`, refs: ['L3.logdomain', 'L3.numaslog'] },
          { t: r`מקרה I, $x>1$: $\dfrac{3x-2}{x+1}>1 \Rightarrow 3x-2>x+1 \Rightarrow x>1.5$. מקרה II, $\tfrac23<x<1$: $3x-2<x+1 \Rightarrow x<1.5$: כל $\tfrac23<x<1$.`, refs: ['L3.expvarbase', 'L3.logineq', 'L1.mult'], why: r`מותר לכפול ב־$x+1$ בלי להפוך כיוון כי $x>0$ ולכן $x+1>0$.` },
        ], math: [r`$$x>1:\ 3x-2>x+1 \;\Rightarrow\; x>1.5$$`, r`$$\tfrac23<x<1:\ 3x-2<x+1 \;\Rightarrow\; \tfrac23<x<1$$`, r`<p class="eq">$x>1.5$ או $\tfrac23<x<1$</p>`] }],
      },
    ],
  },
  {
    id: 'G509',
    lesson: 'L3',
    homework: 'L3',
    title: r`עוד תרגול: לוגריתמים וחזקות`,
    pdf: GENERAL_PDF,
    page: 88,
    ex: [
      {
        id: 'E5147', num: r`1`, prob: r`$\sqrt{25^{\frac1{\log_4 5}}+49^{\frac1{\log_8 7}}}=x$`,
        sols: [{ id: 'E5147.a', kind: 'L3', label: r`הופכים את הבסיס`, answer: r`$x=\sqrt{80}$`, steps: [
          { t: r`$\dfrac1{\log_4 5}=\log_5 4$, ולכן $25^{\log_5 4}=5^{2\log_5 4}=4^2=16$. באופן דומה $49^{\log_7 8}=8^2=64$.`, refs: ['L3.changebase', 'L2.powrules', 'H.alogax'] },
          { t: r`$x=\sqrt{16+64}=\sqrt{80}$.`, refs: [] },
        ], math: [r`$$25^{\log_5 4}=16,\quad 49^{\log_7 8}=64$$`, r`$$x=\sqrt{80}$$`] }],
      },
      {
        id: 'E5148', num: r`2`, prob: r`$81^{\frac1{\log_5 3}}+27^{\log_9 36}+3^{\frac4{\log_7 9}}=x$`,
        sols: [{ id: 'E5148.a', kind: 'L3', label: r`הופכים את הבסיס`, answer: r`$x=890$`, steps: [
          { t: r`$81^{\log_3 5}=5^4=625$.`, refs: ['L3.changebase', 'L2.powrules', 'H.alogax'] },
          { t: r`$\log_9 36=\tfrac12\log_3 36$, ולכן $27^{\log_9 36}=3^{\frac32\log_3 36}=36^{3/2}=216$.`, refs: ['L3.changebase', 'H.root'] },
          { t: r`$\dfrac4{\log_7 9}=4\log_9 7=2\log_3 7$, ולכן $3^{2\log_3 7}=49$. סכום: $625+216+49=890$.`, refs: ['L3.changebase', 'H.alogax'] },
        ], math: [r`$$81^{\log_3 5}=625,\quad 27^{\log_9 36}=216,\quad 3^{2\log_3 7}=49$$`, r`$$x=890$$`] }],
      },
      {
        id: 'E5149', num: r`3`, prob: r`$\sqrt{\log_3 x^9}-4\log_9\sqrt{3x}=1$`,
        sols: [{ id: 'E5149.a', kind: 'L3', label: r`הצבה $u=\sqrt{\log_3 x}$`, answer: r`$x=3$ או $x=81$`, steps: [
          { t: r`$t=\log_3 x\ge0$: $\log_3 x^9=9t$, $\log_9\sqrt{3x}=\tfrac12\cdot\tfrac{1+t}{2}$. המשוואה: $3\sqrt t-(1+t)=1 \Rightarrow 3\sqrt t=2+t$.`, refs: ['L3.logpow', 'L3.changebase', 'L3.logprod'] },
          { t: r`$u=\sqrt t$: $u^2-3u+2=0 \Rightarrow u=1$ או $u=2 \Rightarrow t=1$ או $t=4 \Rightarrow x=3$ או $x=81$.`, refs: ['L2.subst', 'L1.sumprod', 'L3.logtoexp'] },
        ], math: [r`$$3\sqrt t=2+t$$`, r`$$u^2-3u+2=0 \;\Rightarrow\; t=1,\ 4$$`, r`$$x=3,\ 81$$`] }],
      },
      {
        id: 'E5150', num: r`4`, prob: r`$0.25^{\log_2\sqrt{x+3}-0.5\log_2\left(x^2-9\right)}=\sqrt{2(7-x)}$`,
        sols: [{ id: 'E5150.a', kind: 'L3', label: r`מצמצמים את המעריך`, answer: r`$x=5$`, steps: [
          { t: r`תחום: $x>3$, $x\le7$. המעריך: $\tfrac12\log_2\dfrac{x+3}{x^2-9}=\tfrac12\log_2\dfrac1{x-3}=-\tfrac12\log_2(x-3)$.`, refs: ['L3.logdomain', 'L3.logpow', 'L3.logquot', 'H.diffsq'] },
          { t: r`$0.25^{-\frac12\log_2(x-3)}=2^{\log_2(x-3)}=x-3$. אז $x-3=\sqrt{2(7-x)}$; מעלים בריבוע: $x^2-4x-5=0 \Rightarrow x=5$ (או $-1$, מחוץ לתחום).`, refs: ['L2.powrules', 'H.alogax', 'L2.square', 'L1.sumprod'] },
        ], math: [r`$$0.25^{-\frac12\log_2(x-3)}=x-3$$`, r`$$(x-3)^2=14-2x \;\Rightarrow\; x^2-4x-5=0$$`, r`$$x=5$$`] }],
      },
      {
        id: 'E5151', num: r`5`, prob: r`$x\log\sqrt[5]{5^{2x-8}}-\log25=0$`,
        sols: [{ id: 'E5151.a', kind: 'L3', label: r`מקדם נכנס כמעריך`, answer: r`$x=5$ או $x=-1$`, steps: [
          { t: r`$\log\sqrt[5]{5^{2x-8}}=\dfrac{2x-8}{5}\log5$ ו־$\log25=2\log5$. מחלקים ב־$\log5$: $\dfrac{x(2x-8)}{5}=2$.`, refs: ['H.root', 'L3.logpow'] },
          { t: r`$2x^2-8x-10=0 \Rightarrow x^2-4x-5=0 \Rightarrow x=5$ או $x=-1$.`, refs: ['L1.sumprod'] },
        ], math: [r`$$\frac{x(2x-8)}{5}\log5=2\log5$$`, r`$$x^2-4x-5=0 \;\Rightarrow\; x=5,\ -1$$`] }],
      },
      {
        id: 'E5152', num: r`6`, prob: r`$\log\left(81\sqrt[3]{3^{x^2-8x}}\right)=0$`,
        sols: [{ id: 'E5152.a', kind: 'L3', label: r`מלוג לחזקה`, answer: r`$x=2$ או $x=6$`, steps: [
          { t: r`$81\cdot3^{\frac{x^2-8x}{3}}=10^0=1 \Rightarrow 3^{4+\frac{x^2-8x}{3}}=3^0$.`, refs: ['L3.logtoexp', 'H.root', 'L2.powrules'] },
          { t: r`$4+\dfrac{x^2-8x}{3}=0 \Rightarrow x^2-8x+12=0 \Rightarrow x=2$ או $x=6$.`, refs: ['L2.samebase', 'L1.sumprod'] },
        ], math: [r`$$3^{4+\frac{x^2-8x}{3}}=3^0$$`, r`$$x^2-8x+12=0 \;\Rightarrow\; x=2,\ 6$$`] }],
      },
      {
        id: 'E5153', num: r`7`, prob: r`$\log^2_{0.5}4x+\log_2\dfrac{x^2}{8}=8$`,
        sols: [{ id: 'E5153.a', kind: 'L3', label: r`הצבה $t=\log_2 x$`, answer: r`$x=2$ או $x=\tfrac1{128}$`, steps: [
          { t: r`$\log_{0.5}4x=-\log_2 4x=-(2+t)$, וריבועו $(2+t)^2$. $\log_2\dfrac{x^2}8=2t-3$.`, refs: ['L3.changebase', 'L3.logprod', 'L3.logquot', 'L3.logpow', 'L3.logsubst'] },
          { t: r`$(2+t)^2+2t-3=8 \Rightarrow t^2+6t-7=0 \Rightarrow t=1$ או $t=-7 \Rightarrow x=2$ או $x=2^{-7}=\tfrac1{128}$.`, refs: ['H.sq', 'L1.sumprod', 'L3.logtoexp'] },
        ], math: [r`$$(2+t)^2+2t-3=8$$`, r`$$t^2+6t-7=0 \;\Rightarrow\; t=1,\ -7$$`, r`$$x=2,\ \tfrac1{128}$$`] }],
      },
      {
        id: 'E5154', num: r`8`, prob: r`$7^{\log x}-5^{\log x+1}=3\cdot5^{\log x-1}-13\cdot7^{\log x-1}$`,
        sols: [{ id: 'E5154.a', kind: 'L3', label: r`כינוס לפי בסיסים`, answer: r`$x=100$`, steps: [
          { t: r`$a=7^{\log x}$, $b=5^{\log x}$: $a-5b=\tfrac35b-\tfrac{13}7a \Rightarrow \tfrac{20}7a=\tfrac{28}5b \Rightarrow \dfrac ab=\dfrac{49}{25}$.`, refs: ['L2.powrules', 'L2.subst'] },
          { t: r`$\left(\tfrac75\right)^{\log x}=\left(\tfrac75\right)^2 \Rightarrow \log x=2 \Rightarrow x=100$.`, refs: ['L2.joinbases', 'L2.samebase', 'L3.logtoexp'] },
        ], math: [r`$$\frac{20}{7}\cdot7^{\log x}=\frac{28}{5}\cdot5^{\log x}$$`, r`$$\left(\tfrac75\right)^{\log x}=\left(\tfrac75\right)^2 \;\Rightarrow\; \log x=2$$`, r`$$x=100$$`] }],
      },
      {
        id: 'E5155', num: r`9`, prob: r`$5^{x+6}-3^{x+7}=43\cdot5^{x+4}-19\cdot3^{x+5}$`,
        sols: [{ id: 'E5155.a', kind: 'L3', label: r`כינוס לפי בסיסים`, answer: r`$x=-3$`, steps: [
          { t: r`$5^{x+4}(25-43)=3^{x+5}(9-19) \Rightarrow 18\cdot5^{x+4}=10\cdot3^{x+5}=30\cdot3^{x+4}$.`, refs: ['L2.powrules'] },
          { t: r`$\left(\tfrac53\right)^{x+4}=\tfrac{30}{18}=\tfrac53 \Rightarrow x+4=1 \Rightarrow x=-3$.`, refs: ['L2.joinbases', 'L2.samebase'] },
        ], math: [r`$$18\cdot5^{x+4}=30\cdot3^{x+4}$$`, r`$$\left(\tfrac53\right)^{x+4}=\left(\tfrac53\right)^1 \;\Rightarrow\; x=-3$$`] }],
      },
      {
        id: 'E5156', num: r`10`, prob: r`$17\cdot2^{\sqrt{x^2-8x}}-8=2\cdot4^{\sqrt{x^2-8x}}$`,
        sols: [{ id: 'E5156.a', kind: 'L3', label: r`הצבה $t=2^{\sqrt{x^2-8x}}$`, answer: r`$x=9$ או $x=-1$`, steps: [
          { t: r`$t=2^{\sqrt{x^2-8x}}\ge1$: $2t^2-17t+8=0 \Rightarrow t=\dfrac{17\pm15}{4}$: $t=8$ (ו־$t=\tfrac12<1$ נפסל).`, refs: ['L2.subst', 'H.quad'], why: r`השורש אי־שלילי, ולכן $2^{\sqrt{\dots}}\ge2^0=1$.` },
          { t: r`$\sqrt{x^2-8x}=3 \Rightarrow x^2-8x-9=0 \Rightarrow x=9$ או $x=-1$. בשניהם $x^2-8x=9\ge0$.`, refs: ['L2.samebase', 'L2.square', 'L1.sumprod'] },
        ], math: [r`$$2t^2-17t+8=0 \;\Rightarrow\; t=8$$`, r`$$x^2-8x=9 \;\Rightarrow\; x=9,\ -1$$`] }],
      },
      {
        id: 'E5157', num: r`11`, prob: r`$27^{\log x}-7\cdot9^{\log x}-21\cdot3^{\log x}+27=0$`,
        sols: [{ id: 'E5157.a', kind: 'L3', label: r`הצבה $t=3^{\log x}$`, answer: r`$x=1$ או $x=100$`, steps: [
          { t: r`$t=3^{\log x}>0$: $t^3-7t^2-21t+27=0$. $t=1$ שורש, ומחלקים: $(t-1)\left(t^2-6t-27\right)=0 \Rightarrow t=1,\ 9$ (ו־$-3$ נפסל).`, refs: ['L2.subst', 'L1.sumprod', 'L2.exppos'] },
          { t: r`$3^{\log x}=1 \Rightarrow \log x=0 \Rightarrow x=1$; $3^{\log x}=9 \Rightarrow \log x=2 \Rightarrow x=100$.`, refs: ['L2.samebase', 'L3.logtoexp'] },
        ], math: [r`$$(t-1)\left(t^2-6t-27\right)=0 \;\Rightarrow\; t=1,\ 9$$`, r`$$\log x=0,\ 2 \;\Rightarrow\; x=1,\ 100$$`] }],
      },
    ],
  },
];

import type { ExerciseGroup } from '../../../types';
import { GENERAL_PDF } from './_shared';

const r = String.raw;

/**
 * General booklet, chapter 10 (PDF pages 71–75, printed 72–76): exponential equations, assigned at lesson 2
 * ("אל תפתרו עדיין אי-שיוויונים"), and exponential inequalities, assigned at lesson 3. Ids: E4000–E4999, G400–G499.
 */
export const exponential: ExerciseGroup[] = [
  {
    id: 'G400',
    lesson: 'L2',
    homework: 'L2',
    title: r`משוואות מעריכיות — אותו בסיס`,
    pdf: GENERAL_PDF,
    page: 71,
    ex: [
      {
        id: 'E4000',
        num: r`1`,
        prob: r`$3^x=27$`,
        sols: [
          {
            id: 'E4000.a', kind: 'L2', label: r`התאמת בסיסים`, answer: r`$x=3$`,
            steps: [{ t: r`$27=3^3$, ולכן $3^x=3^3$. אותו בסיס: משווים מעריכים, $x=3$.`, refs: ['L2.matchbase', 'L2.samebase'] }],
            math: [r`$$3^x=3^3$$`, r`$$x=3$$`],
          },
        ],
      },
      {
        id: 'E4001',
        num: r`2`,
        prob: r`$5^x=125$`,
        sols: [
          {
            id: 'E4001.a', kind: 'L2', label: r`התאמת בסיסים`, answer: r`$x=3$`,
            steps: [{ t: r`$125=5^3$, ולכן $5^x=5^3$ ו־$x=3$.`, refs: ['L2.matchbase', 'L2.samebase'] }],
            math: [r`$$5^x=5^3$$`, r`$$x=3$$`],
          },
        ],
      },
      {
        id: 'E4002',
        num: r`3`,
        prob: r`$27^x=9$`,
        sols: [
          {
            id: 'E4002.a', kind: 'L2', label: r`התאמת בסיסים`, answer: r`$x=\tfrac23$`,
            steps: [
              { t: r`שני האגפים חזקות של $3$: $27^x=(3^3)^x=3^{3x}$ ו־$9=3^2$.`, refs: ['L2.matchbase', 'L2.powrules'] },
              { t: r`משווים מעריכים: $3x=2 \Rightarrow x=\tfrac23$.`, refs: ['L2.samebase'] },
            ],
            math: [r`$$3^{3x}=3^2$$`, r`$$3x=2 \;\Rightarrow\; x=\tfrac23$$`],
          },
        ],
      },
      {
        id: 'E4003',
        num: r`4`,
        prob: r`$5^x=\dfrac1{25}$`,
        sols: [
          {
            id: 'E4003.a', kind: 'L2', label: r`מעריך שלילי`, answer: r`$x=-2$`,
            steps: [{ t: r`$\tfrac1{25}=\tfrac1{5^2}=5^{-2}$, ולכן $5^x=5^{-2}$ ו־$x=-2$.`, refs: ['L2.powmeaning', 'L2.samebase'] }],
            math: [r`$$5^x=5^{-2}$$`, r`$$x=-2$$`],
          },
        ],
      },
      {
        id: 'E4004',
        num: r`5`,
        prob: r`$3^{x-1}=9$`,
        sols: [
          {
            id: 'E4004.a', kind: 'L2', label: r`התאמת בסיסים`, answer: r`$x=3$`,
            steps: [{ t: r`$9=3^2$: $3^{x-1}=3^2 \Rightarrow x-1=2 \Rightarrow x=3$.`, refs: ['L2.matchbase', 'L2.samebase'] }],
            math: [r`$$3^{x-1}=3^2$$`, r`$$x-1=2 \;\Rightarrow\; x=3$$`],
          },
        ],
      },
      {
        id: 'E4005',
        num: r`6`,
        prob: r`$9^{x+2}=27^x$`,
        sols: [
          {
            id: 'E4005.a', kind: 'L2', label: r`התאמת בסיסים`, answer: r`$x=4$`,
            steps: [
              { t: r`הבסיס המשותף $3$: $9^{x+2}=3^{2x+4}$, $27^x=3^{3x}$.`, refs: ['L2.matchbase', 'L2.powrules'] },
              { t: r`$2x+4=3x \Rightarrow x=4$.`, refs: ['L2.samebase'] },
            ],
            math: [r`$$3^{2x+4}=3^{3x}$$`, r`$$2x+4=3x \;\Rightarrow\; x=4$$`],
          },
        ],
      },
      {
        id: 'E4006',
        num: r`7`,
        prob: r`$\left(\dfrac12\right)^x=8$`,
        sols: [
          {
            id: 'E4006.a', kind: 'L2', label: r`מעריך שלילי`, answer: r`$x=-3$`,
            steps: [
              { t: r`$\left(\tfrac12\right)^x=2^{-x}$ ו־$8=2^3$.`, refs: ['L2.powmeaning', 'L2.matchbase'] },
              { t: r`$-x=3 \Rightarrow x=-3$.`, refs: ['L2.samebase'] },
            ],
            math: [r`$$2^{-x}=2^3$$`, r`$$x=-3$$`],
          },
        ],
      },
      {
        id: 'E4007',
        num: r`8`,
        prob: r`$27^{\frac x3-2}=\dfrac19$`,
        sols: [
          {
            id: 'E4007.a', kind: 'L2', label: r`התאמת בסיסים`, answer: r`$x=4$`,
            steps: [
              { t: r`$27^{\frac x3-2}=3^{3\left(\frac x3-2\right)}=3^{x-6}$, ו־$\tfrac19=3^{-2}$.`, refs: ['L2.matchbase', 'L2.powrules', 'L2.powmeaning'] },
              { t: r`$x-6=-2 \Rightarrow x=4$.`, refs: ['L2.samebase'] },
            ],
            math: [r`$$3^{x-6}=3^{-2}$$`, r`$$x-6=-2 \;\Rightarrow\; x=4$$`],
          },
        ],
      },
      {
        id: 'E4008',
        num: r`9`,
        prob: r`$32^{\frac x5+1}=\dfrac12$`,
        sols: [
          {
            id: 'E4008.a', kind: 'L2', label: r`התאמת בסיסים`, answer: r`$x=-6$`,
            steps: [
              { t: r`$32=2^5$, ולכן $32^{\frac x5+1}=2^{5\left(\frac x5+1\right)}=2^{x+5}$; $\tfrac12=2^{-1}$.`, refs: ['L2.matchbase', 'L2.powrules', 'L2.powmeaning'] },
              { t: r`$x+5=-1 \Rightarrow x=-6$.`, refs: ['L2.samebase'] },
            ],
            math: [r`$$2^{x+5}=2^{-1}$$`, r`$$x+5=-1 \;\Rightarrow\; x=-6$$`],
          },
        ],
      },
      {
        id: 'E4009',
        num: r`10`,
        prob: r`$\left(\dfrac18\right)^{\frac x3-2}=4^{4x-\frac32}$`,
        sols: [
          {
            id: 'E4009.a', kind: 'L2', label: r`התאמת בסיסים`, answer: r`$x=1$`,
            steps: [
              { t: r`הכול לבסיס $2$: $\left(\tfrac18\right)^{\frac x3-2}=2^{-3\left(\frac x3-2\right)}=2^{-x+6}$, ו־$4^{4x-\frac32}=2^{8x-3}$.`, refs: ['L2.matchbase', 'L2.powrules', 'L2.powmeaning'] },
              { t: r`$-x+6=8x-3 \Rightarrow 9=9x \Rightarrow x=1$.`, refs: ['L2.samebase'] },
            ],
            math: [r`$$2^{-x+6}=2^{8x-3}$$`, r`$$-x+6=8x-3 \;\Rightarrow\; x=1$$`],
          },
        ],
      },
      {
        id: 'E4010',
        num: r`11`,
        prob: r`$100^{\frac{x-3}2}=1000$`,
        sols: [
          {
            id: 'E4010.a', kind: 'L2', label: r`התאמת בסיסים`, answer: r`$x=6$`,
            steps: [
              { t: r`$100^{\frac{x-3}2}=10^{2\cdot\frac{x-3}2}=10^{x-3}$, ו־$1000=10^3$.`, refs: ['L2.matchbase', 'L2.powrules'] },
              { t: r`$x-3=3 \Rightarrow x=6$.`, refs: ['L2.samebase'] },
            ],
            math: [r`$$10^{x-3}=10^3$$`, r`$$x=6$$`],
          },
        ],
      },
      {
        id: 'E4011',
        num: r`12`,
        prob: r`$\left(\dfrac34\right)^x=\dfrac9{16}$`,
        sols: [
          {
            id: 'E4011.a', kind: 'L2', label: r`בסיס שברי`, answer: r`$x=2$`,
            steps: [{ t: r`$\tfrac9{16}=\tfrac{3^2}{4^2}=\left(\tfrac34\right)^2$, ולכן $x=2$.`, refs: ['L2.powrules', 'L2.samebase'] }],
            math: [r`$$\left(\tfrac34\right)^x=\left(\tfrac34\right)^2$$`, r`$$x=2$$`],
          },
        ],
      },
      {
        id: 'E4012',
        num: r`13`,
        prob: r`$4\cdot 27^x=8^x\cdot 9$`,
        sols: [
          {
            id: 'E4012.a', kind: 'L2', label: r`בסיסים שונים — מחלקים ומאחדים`, answer: r`$x=\tfrac23$`,
            steps: [
              { t: r`מעבירים את החזקות לאגף אחד ואת המספרים לאגף השני: $\dfrac{27^x}{8^x}=\dfrac94$.`, refs: ['L2.joinbases'] },
              { t: r`אותו מעריך: $\left(\tfrac{27}8\right)^x=\tfrac94$. עכשיו $\tfrac{27}8=\left(\tfrac32\right)^3$ ו־$\tfrac94=\left(\tfrac32\right)^2$.`, refs: ['L2.joinbases', 'L2.matchbase'] },
              { t: r`$\left(\tfrac32\right)^{3x}=\left(\tfrac32\right)^2 \Rightarrow 3x=2 \Rightarrow x=\tfrac23$.`, refs: ['L2.samebase'] },
            ],
            math: [r`$$\left(\tfrac{27}8\right)^x=\tfrac94$$`, r`$$\left(\tfrac32\right)^{3x}=\left(\tfrac32\right)^2$$`, r`$$3x=2 \;\Rightarrow\; x=\tfrac23$$`],
          },
        ],
      },
      {
        id: 'E4013',
        num: r`14`,
        prob: r`$96\cdot 8^x=256\cdot 3^x$`,
        sols: [
          {
            id: 'E4013.a', kind: 'L2', label: r`בסיסים שונים — מחלקים ומאחדים`, answer: r`$x=1$`,
            steps: [
              { t: r`$\dfrac{8^x}{3^x}=\dfrac{256}{96}=\dfrac83$.`, refs: ['L2.joinbases'], why: r`מצמצמים ב־32: $256=8\cdot32$, $96=3\cdot32$.` },
              { t: r`$\left(\tfrac83\right)^x=\left(\tfrac83\right)^1 \Rightarrow x=1$.`, refs: ['L2.joinbases', 'L2.samebase'] },
            ],
            math: [r`$$\left(\tfrac83\right)^x=\tfrac{256}{96}=\tfrac83$$`, r`$$x=1$$`],
          },
        ],
      },
      {
        id: 'E4014',
        num: r`15`,
        prob: r`$5^x=\sqrt[3]{25}$`,
        sols: [
          {
            id: 'E4014.a', kind: 'L2', label: r`שורש כחזקה`, answer: r`$x=\tfrac23$`,
            steps: [{ t: r`$\sqrt[3]{25}=\sqrt[3]{5^2}=5^{\frac23}$, ולכן $x=\tfrac23$.`, refs: ['L2.powmeaning', 'H.root', 'L2.samebase'] }],
            math: [r`$$5^x=5^{\frac23}$$`, r`$$x=\tfrac23$$`],
          },
        ],
      },
      {
        id: 'E4015',
        num: r`16`,
        prob: r`$3^x=3\sqrt{27}$`,
        sols: [
          {
            id: 'E4015.a', kind: 'L2', label: r`שורש כחזקה`, answer: r`$x=2.5$`,
            steps: [
              { t: r`$\sqrt{27}=\sqrt{3^3}=3^{\frac32}$, ולכן $3\sqrt{27}=3^1\cdot3^{\frac32}=3^{\frac52}$.`, refs: ['L2.powmeaning', 'H.root', 'L2.powrules'] },
              { t: r`$x=\tfrac52=2.5$.`, refs: ['L2.samebase'] },
            ],
            math: [r`$$3^x=3\cdot3^{\frac32}=3^{\frac52}$$`, r`$$x=2.5$$`],
          },
        ],
      },
      {
        id: 'E4016',
        num: r`17`,
        prob: r`$\left(5^3\cdot5^x\right)^4=125$`,
        sols: [
          {
            id: 'E4016.a', kind: 'L2', label: r`חוקי חזקות`, answer: r`$x=-2\tfrac14$`,
            steps: [
              { t: r`בפנים: $5^3\cdot5^x=5^{x+3}$; בחזקת 4: $5^{4x+12}$. מימין $125=5^3$.`, refs: ['L2.powrules', 'L2.matchbase'] },
              { t: r`$4x+12=3 \Rightarrow 4x=-9 \Rightarrow x=-\tfrac94=-2\tfrac14$.`, refs: ['L2.samebase'] },
            ],
            math: [r`$$5^{4x+12}=5^3$$`, r`$$4x+12=3 \;\Rightarrow\; x=-\tfrac94$$`],
          },
        ],
      },
      {
        id: 'E4017',
        num: r`18`,
        prob: r`$2^{2x-9}\cdot2^{3x+4}=32$`,
        sols: [
          {
            id: 'E4017.a', kind: 'L2', label: r`חוקי חזקות`, answer: r`$x=2$`,
            steps: [
              { t: r`מכפלת חזקות באותו בסיס: מחברים מעריכים, $2^{5x-5}$. מימין $32=2^5$.`, refs: ['L2.powrules', 'L2.matchbase'] },
              { t: r`$5x-5=5 \Rightarrow x=2$.`, refs: ['L2.samebase'] },
            ],
            math: [r`$$2^{5x-5}=2^5$$`, r`$$5x-5=5 \;\Rightarrow\; x=2$$`],
          },
        ],
      },
      {
        id: 'E4018',
        num: r`19`,
        prob: r`$4^{x^2-3x+2}=1$`,
        sols: [
          {
            id: 'E4018.a', kind: 'L2', label: r`$1=a^0$`, answer: r`$x=1$ או $x=2$`,
            steps: [
              { t: r`$1=4^0$, ולכן המעריך שווה לאפס: $x^2-3x+2=0$.`, refs: ['L2.powmeaning', 'L2.samebase'] },
              { t: r`סכום $3$ ומכפלה $2$: $(x-1)(x-2)=0$, $x=1$ או $x=2$.`, refs: ['L1.sumprod'] },
            ],
            math: [r`$$4^{x^2-3x+2}=4^0$$`, r`$$x^2-3x+2=0 \;\Rightarrow\; (x-1)(x-2)=0$$`, r`<p class="eq">$x=1$ או $x=2$</p>`],
          },
        ],
      },
      {
        id: 'E4019',
        num: r`20`,
        prob: r`$\left(3\sqrt[4]{3}\right)^{x+1}=9^x$`,
        sols: [
          {
            id: 'E4019.a', kind: 'L2', label: r`שורש כחזקה`, answer: r`$x=1\tfrac23$`,
            steps: [
              { t: r`$3\sqrt[4]3=3^1\cdot3^{\frac14}=3^{\frac54}$, ולכן האגף השמאלי הוא $3^{\frac54(x+1)}$. מימין $9^x=3^{2x}$.`, refs: ['L2.powmeaning', 'H.root', 'L2.powrules'] },
              { t: r`$\tfrac54(x+1)=2x \Rightarrow 5x+5=8x \Rightarrow x=\tfrac53=1\tfrac23$.`, refs: ['L2.samebase'] },
            ],
            math: [r`$$3^{\frac54(x+1)}=3^{2x}$$`, r`$$5(x+1)=8x \;\Rightarrow\; x=\tfrac53$$`],
          },
        ],
      },
      {
        id: 'E4020',
        num: r`21`,
        prob: r`$\left(5\sqrt5\right)^{2x+3}=(0.2)^x$`,
        sols: [
          {
            id: 'E4020.a', kind: 'L2', label: r`שורש ועשרוני כחזקות`, answer: r`$x=-1\tfrac18$`,
            steps: [
              { t: r`$5\sqrt5=5^{\frac32}$, ולכן משמאל $5^{\frac32(2x+3)}=5^{3x+\frac92}$. מימין $0.2=\tfrac15=5^{-1}$, כלומר $5^{-x}$.`, refs: ['L2.powmeaning', 'H.root', 'L2.matchbase'] },
              { t: r`$3x+\tfrac92=-x \Rightarrow 4x=-\tfrac92 \Rightarrow x=-\tfrac98=-1\tfrac18$.`, refs: ['L2.samebase'] },
            ],
            math: [r`$$5^{3x+\frac92}=5^{-x}$$`, r`$$4x=-\tfrac92 \;\Rightarrow\; x=-\tfrac98$$`],
          },
        ],
      },
    ],
  },
  {
    id: 'G401',
    lesson: 'L2',
    homework: 'L2',
    title: r`חשב את $x$ — הוצאת גורם משותף`,
    pdf: GENERAL_PDF,
    page: 72,
    ex: [
      {
        id: 'E4021',
        num: r`1`,
        prob: r`$3^x+3^x=162$`,
        sols: [
          {
            id: 'E4021.a', kind: 'L2', label: r`כינוס איברים`, answer: r`$x=4$`,
            steps: [
              { t: r`$3^x+3^x=2\cdot3^x$, ולכן $3^x=81=3^4$.`, refs: ['L2.matchbase'], why: r`$3^x$ הוא איבר שחוזר פעמיים, כמו $a+a=2a$. לא מחברים מעריכים — זה לא כפל.` },
              { t: r`$x=4$.`, refs: ['L2.samebase'] },
            ],
            math: [r`$$2\cdot3^x=162 \;\Rightarrow\; 3^x=81=3^4$$`, r`$$x=4$$`],
          },
        ],
      },
      {
        id: 'E4022',
        num: r`2`,
        prob: r`$3\cdot2^x+4\cdot2^x=224$`,
        sols: [
          {
            id: 'E4022.a', kind: 'L2', label: r`כינוס איברים`, answer: r`$x=5$`,
            steps: [
              { t: r`$7\cdot2^x=224 \Rightarrow 2^x=32=2^5$.`, refs: ['L2.matchbase'] },
              { t: r`$x=5$.`, refs: ['L2.samebase'] },
            ],
            math: [r`$$7\cdot2^x=224 \;\Rightarrow\; 2^x=2^5$$`, r`$$x=5$$`],
          },
        ],
      },
      {
        id: 'E4023',
        num: r`3`,
        prob: r`$5^{x+2}+5^{x+2}=10$`,
        sols: [
          {
            id: 'E4023.a', kind: 'L2', label: r`כינוס איברים`, answer: r`$x=-1$`,
            steps: [
              { t: r`$2\cdot5^{x+2}=10 \Rightarrow 5^{x+2}=5=5^1$.`, refs: ['L2.matchbase'] },
              { t: r`$x+2=1 \Rightarrow x=-1$.`, refs: ['L2.samebase'] },
            ],
            math: [r`$$5^{x+2}=5^1$$`, r`$$x+2=1 \;\Rightarrow\; x=-1$$`],
          },
        ],
      },
      {
        id: 'E4024',
        num: r`4`,
        prob: r`$10^x+5^x\cdot2^x=200$`,
        sols: [
          {
            id: 'E4024.a', kind: 'L2', label: r`איחוד בסיסים`, answer: r`$x=2$`,
            steps: [
              { t: r`$5^x\cdot2^x=(5\cdot2)^x=10^x$, ולכן $2\cdot10^x=200$.`, refs: ['L2.joinbases', 'L2.powrules'] },
              { t: r`$10^x=100=10^2 \Rightarrow x=2$.`, refs: ['L2.matchbase', 'L2.samebase'] },
            ],
            math: [r`$$10^x+10^x=200 \;\Rightarrow\; 10^x=10^2$$`, r`$$x=2$$`],
          },
        ],
      },
      {
        id: 'E4025',
        num: r`5`,
        prob: r`$3\cdot6^x+2\cdot3^x\cdot2^x=1080$`,
        sols: [
          {
            id: 'E4025.a', kind: 'L2', label: r`איחוד בסיסים`, answer: r`$x=3$`,
            steps: [
              { t: r`$3^x\cdot2^x=6^x$, ולכן $3\cdot6^x+2\cdot6^x=5\cdot6^x=1080$.`, refs: ['L2.joinbases', 'L2.powrules'] },
              { t: r`$6^x=216=6^3 \Rightarrow x=3$.`, refs: ['L2.matchbase', 'L2.samebase'] },
            ],
            math: [r`$$5\cdot6^x=1080 \;\Rightarrow\; 6^x=6^3$$`, r`$$x=3$$`],
          },
        ],
      },
      {
        id: 'E4026',
        num: r`6`,
        prob: r`$9^x+9^{x+1}=270$`,
        sols: [
          {
            id: 'E4026.a', kind: 'L2', label: r`הוצאת גורם משותף`, answer: r`$x=1.5$`,
            steps: [
              { t: r`$9^{x+1}=9\cdot9^x$, ולכן $9^x+9\cdot9^x=10\cdot9^x=270$.`, refs: ['L2.powrules'], why: r`לפי $a^{m+n}=a^m a^n$ מפרידים את המספר מהנעלם, ואז $9^x$ הוא גורם משותף.` },
              { t: r`$9^x=27$: שניהם חזקות של 3, $3^{2x}=3^3 \Rightarrow x=\tfrac32$.`, refs: ['L2.matchbase', 'L2.samebase'] },
            ],
            math: [r`$$10\cdot9^x=270 \;\Rightarrow\; 9^x=27$$`, r`$$3^{2x}=3^3 \;\Rightarrow\; x=1.5$$`],
          },
        ],
      },
      {
        id: 'E4027',
        num: r`7`,
        prob: r`$7\cdot5^x-5^{x+1}=250$`,
        sols: [
          {
            id: 'E4027.a', kind: 'L2', label: r`הוצאת גורם משותף`, answer: r`$x=3$`,
            steps: [
              { t: r`$5^{x+1}=5\cdot5^x$: $7\cdot5^x-5\cdot5^x=2\cdot5^x=250$.`, refs: ['L2.powrules'] },
              { t: r`$5^x=125=5^3 \Rightarrow x=3$.`, refs: ['L2.matchbase', 'L2.samebase'] },
            ],
            math: [r`$$2\cdot5^x=250 \;\Rightarrow\; 5^x=5^3$$`, r`$$x=3$$`],
          },
        ],
      },
      {
        id: 'E4028',
        num: r`8`,
        prob: r`$5\cdot9^x-9^{x+\frac12}=6$`,
        sols: [
          {
            id: 'E4028.a', kind: 'L2', label: r`הוצאת גורם משותף`, answer: r`$x=0.5$`,
            steps: [
              { t: r`$9^{x+\frac12}=9^{\frac12}\cdot9^x=3\cdot9^x$, ולכן $5\cdot9^x-3\cdot9^x=2\cdot9^x=6$.`, refs: ['L2.powrules', 'L2.powmeaning'] },
              { t: r`$9^x=3$: $3^{2x}=3^1 \Rightarrow x=\tfrac12$.`, refs: ['L2.matchbase', 'L2.samebase'] },
            ],
            math: [r`$$2\cdot9^x=6 \;\Rightarrow\; 9^x=3$$`, r`$$3^{2x}=3^1 \;\Rightarrow\; x=0.5$$`],
          },
        ],
      },
      {
        id: 'E4029',
        num: r`9`,
        prob: r`$10\cdot5^x-5^x-5^{x+1}=500$`,
        sols: [
          {
            id: 'E4029.a', kind: 'L2', label: r`הוצאת גורם משותף`, answer: r`$x=3$`,
            steps: [
              { t: r`$5^{x+1}=5\cdot5^x$: $(10-1-5)\cdot5^x=4\cdot5^x=500$.`, refs: ['L2.powrules'] },
              { t: r`$5^x=125=5^3 \Rightarrow x=3$.`, refs: ['L2.matchbase', 'L2.samebase'] },
            ],
            math: [r`$$4\cdot5^x=500 \;\Rightarrow\; 5^x=5^3$$`, r`$$x=3$$`],
          },
        ],
      },
      {
        id: 'E4030',
        num: r`10`,
        prob: r`$8^x+8^{x-1}=9$ <br><small>(הדרכה: רשום את $8^{x-1}$ כך: $\frac{8^x}{8}$)</small>`,
        sols: [
          {
            id: 'E4030.a', kind: 'L2', label: r`הוצאת גורם משותף`, answer: r`$x=1$`,
            steps: [
              { t: r`$8^{x-1}=\dfrac{8^x}8$, ולכן $8^x\left(1+\tfrac18\right)=\tfrac98\cdot8^x=9$.`, refs: ['L2.powrules'] },
              { t: r`$8^x=8 \Rightarrow x=1$.`, refs: ['L2.samebase'] },
            ],
            math: [r`$$\tfrac98\cdot8^x=9 \;\Rightarrow\; 8^x=8^1$$`, r`$$x=1$$`],
          },
        ],
      },
      {
        id: 'E4031',
        num: r`11`,
        prob: r`$3^x-5\cdot3^{x-2}=4$`,
        sols: [
          {
            id: 'E4031.a', kind: 'L2', label: r`הוצאת גורם משותף`, answer: r`$x=2$`,
            steps: [
              { t: r`$3^{x-2}=\dfrac{3^x}9$: $3^x\left(1-\tfrac59\right)=\tfrac49\cdot3^x=4$.`, refs: ['L2.powrules'] },
              { t: r`$3^x=9=3^2 \Rightarrow x=2$.`, refs: ['L2.matchbase', 'L2.samebase'] },
            ],
            math: [r`$$\tfrac49\cdot3^x=4 \;\Rightarrow\; 3^x=3^2$$`, r`$$x=2$$`],
          },
        ],
      },
      {
        id: 'E4032',
        num: r`12`,
        prob: r`$5^{x-3}+5^{x-1}=130$`,
        sols: [
          {
            id: 'E4032.a', kind: 'L2', label: r`הוצאת גורם משותף`, answer: r`$x=4$`,
            steps: [
              { t: r`$5^{x-3}=\dfrac{5^x}{125}$, $5^{x-1}=\dfrac{5^x}5$: $5^x\left(\tfrac1{125}+\tfrac{25}{125}\right)=\tfrac{26}{125}\cdot5^x=130$.`, refs: ['L2.powrules'] },
              { t: r`$5^x=130\cdot\tfrac{125}{26}=625=5^4 \Rightarrow x=4$.`, refs: ['L2.matchbase', 'L2.samebase'] },
            ],
            math: [r`$$\tfrac{26}{125}\cdot5^x=130 \;\Rightarrow\; 5^x=625=5^4$$`, r`$$x=4$$`],
          },
        ],
      },
      {
        id: 'E4033',
        num: r`13`,
        prob: r`$10^x+2^{x+1}\cdot5^x=300$`,
        sols: [
          {
            id: 'E4033.a', kind: 'L2', label: r`איחוד בסיסים`, answer: r`$x=2$`,
            steps: [
              { t: r`$2^{x+1}\cdot5^x=2\cdot2^x\cdot5^x=2\cdot10^x$, ולכן $3\cdot10^x=300$.`, refs: ['L2.powrules', 'L2.joinbases'] },
              { t: r`$10^x=100=10^2 \Rightarrow x=2$.`, refs: ['L2.matchbase', 'L2.samebase'] },
            ],
            math: [r`$$3\cdot10^x=300 \;\Rightarrow\; 10^x=10^2$$`, r`$$x=2$$`],
          },
        ],
      },
      {
        id: 'E4034',
        num: r`14`,
        prob: r`$6^x+3^x\cdot2^{x+2}=1080$`,
        sols: [
          {
            id: 'E4034.a', kind: 'L2', label: r`איחוד בסיסים`, answer: r`$x=3$`,
            steps: [
              { t: r`$3^x\cdot2^{x+2}=4\cdot3^x\cdot2^x=4\cdot6^x$, ולכן $5\cdot6^x=1080$.`, refs: ['L2.powrules', 'L2.joinbases'] },
              { t: r`$6^x=216=6^3 \Rightarrow x=3$.`, refs: ['L2.matchbase', 'L2.samebase'] },
            ],
            math: [r`$$5\cdot6^x=1080 \;\Rightarrow\; 6^x=6^3$$`, r`$$x=3$$`],
          },
        ],
      },
      {
        id: 'E4035',
        num: r`15`,
        prob: r`$25^x+4\cdot5^{2x}=625$`,
        sols: [
          {
            id: 'E4035.a', kind: 'L2', label: r`כינוס איברים`, answer: r`$x=\tfrac32$`,
            steps: [
              { t: r`$5^{2x}=25^x$, ולכן $5\cdot25^x=625 \Rightarrow 25^x=125$.`, refs: ['L2.powrules', 'L2.matchbase'] },
              { t: r`בבסיס 5: $5^{2x}=5^3 \Rightarrow x=\tfrac32$.`, refs: ['L2.matchbase', 'L2.samebase'] },
            ],
            math: [r`$$5\cdot25^x=625 \;\Rightarrow\; 25^x=125$$`, r`$$5^{2x}=5^3 \;\Rightarrow\; x=\tfrac32$$`],
          },
        ],
      },
      {
        id: 'E4036',
        num: r`16`,
        prob: r`$9^{x+1}-3^{2x-1}=78$`,
        sols: [
          {
            id: 'E4036.a', kind: 'L2', label: r`הוצאת גורם משותף`, answer: r`$x=1$`,
            steps: [
              { t: r`בבסיס 9: $3^{2x-1}=\dfrac{3^{2x}}3=\dfrac{9^x}3$, ו־$9^{x+1}=9\cdot9^x$.`, refs: ['L2.powrules', 'L2.matchbase'] },
              { t: r`$9^x\left(9-\tfrac13\right)=\tfrac{26}3\cdot9^x=78 \Rightarrow 9^x=9 \Rightarrow x=1$.`, refs: ['L2.samebase'] },
            ],
            math: [r`$$9\cdot9^x-\tfrac{9^x}3=78 \;\Rightarrow\; \tfrac{26}3\cdot9^x=78$$`, r`$$9^x=9 \;\Rightarrow\; x=1$$`],
          },
        ],
      },
      {
        id: 'E4037',
        num: r`17`,
        prob: r`$8^{x+2}-2^{3x+2}=60$`,
        sols: [
          {
            id: 'E4037.a', kind: 'L2', label: r`הוצאת גורם משותף`, answer: r`$x=0$`,
            steps: [
              { t: r`$2^{3x+2}=4\cdot2^{3x}=4\cdot8^x$ ו־$8^{x+2}=64\cdot8^x$.`, refs: ['L2.powrules', 'L2.matchbase'] },
              { t: r`$60\cdot8^x=60 \Rightarrow 8^x=1=8^0 \Rightarrow x=0$.`, refs: ['L2.powmeaning', 'L2.samebase'] },
            ],
            math: [r`$$64\cdot8^x-4\cdot8^x=60 \;\Rightarrow\; 8^x=1$$`, r`$$x=0$$`],
          },
        ],
      },
      {
        id: 'E4038',
        num: r`18`,
        prob: r`$3^{x+\frac12}-2\cdot3^{x-\frac12}=9$`,
        sols: [
          {
            id: 'E4038.a', kind: 'L2', label: r`הוצאת גורם משותף`, answer: r`$x=2\tfrac12$`,
            steps: [
              { t: r`$3^{x+\frac12}=\sqrt3\cdot3^x$ ו־$3^{x-\frac12}=\dfrac{3^x}{\sqrt3}$: $3^x\left(\sqrt3-\tfrac2{\sqrt3}\right)=3^x\cdot\dfrac{3-2}{\sqrt3}=\dfrac{3^x}{\sqrt3}=9$.`, refs: ['L2.powrules', 'L2.powmeaning'] },
              { t: r`$3^x=9\sqrt3=3^2\cdot3^{\frac12}=3^{\frac52} \Rightarrow x=\tfrac52$.`, refs: ['H.root', 'L2.samebase'] },
            ],
            math: [r`$$\tfrac{3^x}{\sqrt3}=9 \;\Rightarrow\; 3^x=9\sqrt3=3^{\frac52}$$`, r`$$x=2\tfrac12$$`],
          },
        ],
      },
      {
        id: 'E4039',
        num: r`19`,
        prob: r`$\left(\dfrac12\right)^x+2\cdot2^{-x}=\dfrac3{16}$`,
        sols: [
          {
            id: 'E4039.a', kind: 'L2', label: r`כינוס איברים`, answer: r`$x=4$`,
            steps: [
              { t: r`$\left(\tfrac12\right)^x=2^{-x}$, ולכן $3\cdot2^{-x}=\tfrac3{16} \Rightarrow 2^{-x}=\tfrac1{16}=2^{-4}$.`, refs: ['L2.powmeaning', 'L2.matchbase'] },
              { t: r`$-x=-4 \Rightarrow x=4$.`, refs: ['L2.samebase'] },
            ],
            math: [r`$$3\cdot2^{-x}=\tfrac3{16} \;\Rightarrow\; 2^{-x}=2^{-4}$$`, r`$$x=4$$`],
          },
        ],
      },
      {
        id: 'E4040',
        num: r`20`,
        prob: r`$\left(\sqrt2\right)^{x+2}-\left(\sqrt2\right)^x=64$`,
        sols: [
          {
            id: 'E4040.a', kind: 'L2', label: r`הוצאת גורם משותף`, answer: r`$x=12$`,
            steps: [
              { t: r`$\left(\sqrt2\right)^{x+2}=\left(\sqrt2\right)^2\left(\sqrt2\right)^x=2\left(\sqrt2\right)^x$, ולכן $\left(\sqrt2\right)^x(2-1)=64$.`, refs: ['L2.powrules'] },
              { t: r`$\left(\sqrt2\right)^x=2^{\frac x2}=64=2^6 \Rightarrow \tfrac x2=6 \Rightarrow x=12$.`, refs: ['L2.powmeaning', 'L2.samebase'] },
            ],
            math: [r`$$\left(\sqrt2\right)^x=64$$`, r`$$2^{\frac x2}=2^6 \;\Rightarrow\; x=12$$`],
          },
        ],
      },
    ],
  },
  {
    id: 'G402',
    lesson: 'L2',
    homework: 'L2',
    title: r`משוואות מעריכיות — הצבת $t$`,
    pdf: GENERAL_PDF,
    page: 73,
    ex: [
      {
        id: 'E4041',
        num: r`1`,
        prob: r`$3^{2x}-4\cdot3^x+3=0$`,
        sols: [
          {
            id: 'E4041.a', kind: 'L2', label: r`הצבה $t=3^x$`, answer: r`$x=0$ או $x=1$`,
            steps: [
              { t: r`$3^{2x}=(3^x)^2$. מסמנים $t=3^x$ ($t>0$): $t^2-4t+3=0$.`, refs: ['L2.subst', 'L2.powrules'] },
              { t: r`סכום $4$ ומכפלה $3$: $(t-1)(t-3)=0$, $t=1$ או $t=3$.`, refs: ['L1.sumprod'] },
              { t: r`$3^x=1=3^0 \Rightarrow x=0$; $3^x=3 \Rightarrow x=1$.`, refs: ['L2.powmeaning', 'L2.samebase'] },
            ],
            math: [r`$$t=3^x:\quad t^2-4t+3=0 \;\Rightarrow\; t=1,\ t=3$$`, r`<p class="eq">$3^x=3^0$ או $3^x=3^1 \;\Rightarrow\; x=0$ או $x=1$</p>`],
          },
        ],
      },
      {
        id: 'E4042',
        num: r`2`,
        prob: r`$25^x-26\cdot5^x+25=0$`,
        sols: [
          {
            id: 'E4042.a', kind: 'L2', label: r`הצבה $t=5^x$`, answer: r`$x=0$ או $x=2$`,
            steps: [
              { t: r`$25^x=(5^x)^2$. מסמנים $t=5^x$ ($t>0$): $t^2-26t+25=0$.`, refs: ['L2.subst', 'L2.powrules'] },
              { t: r`סכום $26$ ומכפלה $25$: $(t-1)(t-25)=0$, $t=1$ או $t=25$.`, refs: ['L1.sumprod'] },
              { t: r`$5^x=5^0 \Rightarrow x=0$; $5^x=5^2 \Rightarrow x=2$.`, refs: ['L2.matchbase', 'L2.samebase'] },
            ],
            math: [r`$$t=5^x:\quad t^2-26t+25=0 \;\Rightarrow\; t=1,\ t=25$$`, r`<p class="eq">$x=0$ או $x=2$</p>`],
          },
        ],
      },
      {
        id: 'E4043',
        num: r`3`,
        prob: r`$4^{2x}=4^x+12$`,
        sols: [
          {
            id: 'E4043.a', kind: 'L2', label: r`הצבה $t=4^x$`, answer: r`$x=1$`,
            steps: [
              { t: r`$t=4^x$ ($t>0$): $t^2-t-12=0$.`, refs: ['L2.subst'] },
              { t: r`$(t-4)(t+3)=0$: $t=4$ או $t=-3$. השלילי נפסל.`, refs: ['L1.sumprod', 'L2.subst'], why: r`$4^x$ תמיד חיובי, ולכן $t=-3$ אינו מתאים לשום $x$.` },
              { t: r`$4^x=4 \Rightarrow x=1$.`, refs: ['L2.samebase'] },
            ],
            math: [r`$$t=4^x:\quad t^2-t-12=0 \;\Rightarrow\; t=4\ (t=-3\ \text{נפסל})$$`, r`$$4^x=4 \;\Rightarrow\; x=1$$`],
          },
        ],
      },
      {
        id: 'E4044',
        num: r`4`,
        prob: r`$2^{2x+1}-10\cdot2^{x+1}+32=0$`,
        sols: [
          {
            id: 'E4044.a', kind: 'L2', label: r`הצבה $t=2^x$`, answer: r`$x=1$ או $x=3$`,
            steps: [
              { t: r`מפרידים מספרים מהנעלם: $2^{2x+1}=2\cdot(2^x)^2$, $2^{x+1}=2\cdot2^x$. עם $t=2^x$: $2t^2-20t+32=0$, כלומר $t^2-10t+16=0$.`, refs: ['L2.powrules', 'L2.subst'] },
              { t: r`סכום $10$ ומכפלה $16$: $t=2$ או $t=8$.`, refs: ['L1.sumprod'] },
              { t: r`$2^x=2 \Rightarrow x=1$; $2^x=8=2^3 \Rightarrow x=3$.`, refs: ['L2.matchbase', 'L2.samebase'] },
            ],
            math: [r`$$t=2^x:\quad 2t^2-20t+32=0 \;\Rightarrow\; t^2-10t+16=0$$`, r`$$t=2,\ t=8$$`, r`<p class="eq">$x=1$ או $x=3$</p>`],
          },
        ],
      },
      {
        id: 'E4045',
        num: r`5`,
        prob: r`$3\cdot4^x-11\cdot4^{\frac12x-1}=170$`,
        sols: [
          {
            id: 'E4045.a', kind: 'L2', label: r`הצבה $t=2^x$`, answer: r`$x=3$`,
            steps: [
              { t: r`$4^{\frac12x-1}=\dfrac{4^{\frac x2}}4=\dfrac{2^x}4$, ו־$4^x=(2^x)^2$. עם $t=2^x$: $3t^2-\tfrac{11}4t-170=0$, כפול 4: $12t^2-11t-680=0$.`, refs: ['L2.powrules', 'L2.powmeaning', 'L2.subst'] },
              { t: r`נוסחת השורשים: $t=\dfrac{11\pm\sqrt{121+32640}}{24}=\dfrac{11\pm181}{24}$, כלומר $t=8$ או $t<0$ (נפסל).`, refs: ['H.quad', 'L2.subst'], why: r`$181^2=32761$.` },
              { t: r`$2^x=8=2^3 \Rightarrow x=3$.`, refs: ['L2.matchbase', 'L2.samebase'] },
            ],
            math: [r`$$t=2^x:\quad 3t^2-\tfrac{11}4t-170=0 \;\Rightarrow\; 12t^2-11t-680=0$$`, r`$$t=\tfrac{11\pm181}{24} \;\Rightarrow\; t=8$$`, r`$$2^x=2^3 \;\Rightarrow\; x=3$$`],
          },
        ],
      },
      {
        id: 'E4046',
        num: r`6`,
        prob: r`$2^{6x}-72\cdot2^{3x}+512=0$`,
        sols: [
          {
            id: 'E4046.a', kind: 'L2', label: r`הצבה $t=2^{3x}$`, answer: r`$x=1$ או $x=2$`,
            steps: [
              { t: r`$2^{6x}=(2^{3x})^2$. עם $t=2^{3x}$: $t^2-72t+512=0$.`, refs: ['L2.powrules', 'L2.subst'] },
              { t: r`$t=\dfrac{72\pm\sqrt{5184-2048}}2=\dfrac{72\pm56}2$: $t=64$ או $t=8$.`, refs: ['H.quad'] },
              { t: r`$2^{3x}=2^6 \Rightarrow x=2$; $2^{3x}=2^3 \Rightarrow x=1$.`, refs: ['L2.matchbase', 'L2.samebase'] },
            ],
            math: [r`$$t=2^{3x}:\quad t^2-72t+512=0 \;\Rightarrow\; t=64,\ t=8$$`, r`$$3x=6,\ 3x=3$$`, r`<p class="eq">$x=1$ או $x=2$</p>`],
          },
        ],
      },
      {
        id: 'E4047',
        num: r`7`,
        prob: r`$5^{4x}-6\cdot5^{2x+1}+125=0$`,
        sols: [
          {
            id: 'E4047.a', kind: 'L2', label: r`הצבה $t=5^{2x}$`, answer: r`$x=\tfrac12$ או $x=1$`,
            steps: [
              { t: r`$5^{4x}=(5^{2x})^2$, $5^{2x+1}=5\cdot5^{2x}$. עם $t=5^{2x}$: $t^2-30t+125=0$.`, refs: ['L2.powrules', 'L2.subst'] },
              { t: r`סכום $30$ ומכפלה $125$: $t=5$ או $t=25$.`, refs: ['L1.sumprod'] },
              { t: r`$5^{2x}=5^1 \Rightarrow x=\tfrac12$; $5^{2x}=5^2 \Rightarrow x=1$.`, refs: ['L2.samebase'] },
            ],
            math: [r`$$t=5^{2x}:\quad t^2-30t+125=0 \;\Rightarrow\; t=5,\ t=25$$`, r`<p class="eq">$x=\tfrac12$ או $x=1$</p>`],
          },
        ],
      },
      {
        id: 'E4048',
        num: r`8`,
        prob: r`$3^x+3^{1-x}=4$`,
        sols: [
          {
            id: 'E4048.a', kind: 'L2', label: r`הצבה $t=3^x$`, answer: r`$x=0$ או $x=1$`,
            steps: [
              { t: r`$3^{1-x}=\dfrac3{3^x}$. עם $t=3^x$: $t+\dfrac3t=4$, כפול $t$: $t^2-4t+3=0$.`, refs: ['L2.powrules', 'L2.powmeaning', 'L2.subst'] },
              { t: r`$t=1$ או $t=3$, ולכן $x=0$ או $x=1$.`, refs: ['L1.sumprod', 'L2.samebase'] },
            ],
            math: [r`$$t=3^x:\quad t+\tfrac3t=4 \;\Rightarrow\; t^2-4t+3=0 \;\Rightarrow\; t=1,\ t=3$$`, r`<p class="eq">$x=0$ או $x=1$</p>`],
          },
        ],
      },
      {
        id: 'E4049',
        num: r`9`,
        prob: r`$2^{2x}+2^{4-2x}=10$`,
        sols: [
          {
            id: 'E4049.a', kind: 'L2', label: r`הצבה $t=2^{2x}$`, answer: r`$x=\tfrac12$ או $x=1\tfrac12$`,
            steps: [
              { t: r`$2^{4-2x}=\dfrac{16}{2^{2x}}$. עם $t=2^{2x}$: $t+\dfrac{16}t=10 \Rightarrow t^2-10t+16=0$.`, refs: ['L2.powrules', 'L2.subst'] },
              { t: r`$t=2$ או $t=8$.`, refs: ['L1.sumprod'] },
              { t: r`$2^{2x}=2^1 \Rightarrow x=\tfrac12$; $2^{2x}=2^3 \Rightarrow x=\tfrac32$.`, refs: ['L2.samebase'] },
            ],
            math: [r`$$t=2^{2x}:\quad t^2-10t+16=0 \;\Rightarrow\; t=2,\ t=8$$`, r`<p class="eq">$x=\tfrac12$ או $x=1\tfrac12$</p>`],
          },
        ],
      },
      {
        id: 'E4050',
        num: r`10`,
        prob: r`$9^{x+\frac12}+9^{1-x}=12$`,
        sols: [
          {
            id: 'E4050.a', kind: 'L2', label: r`הצבה $t=9^x$`, answer: r`$x=0$ או $x=\tfrac12$`,
            steps: [
              { t: r`$9^{x+\frac12}=3\cdot9^x$, $9^{1-x}=\dfrac9{9^x}$. עם $t=9^x$: $3t+\dfrac9t=12 \Rightarrow 3t^2-12t+9=0 \Rightarrow t^2-4t+3=0$.`, refs: ['L2.powrules', 'L2.powmeaning', 'L2.subst'] },
              { t: r`$t=1$ או $t=3$: $9^x=1 \Rightarrow x=0$; $9^x=3 \Rightarrow 3^{2x}=3^1 \Rightarrow x=\tfrac12$.`, refs: ['L1.sumprod', 'L2.matchbase', 'L2.samebase'] },
            ],
            math: [r`$$t=9^x:\quad 3t+\tfrac9t=12 \;\Rightarrow\; t^2-4t+3=0 \;\Rightarrow\; t=1,\ t=3$$`, r`<p class="eq">$x=0$ או $x=\tfrac12$</p>`],
          },
        ],
      },
      {
        id: 'E4051',
        num: r`11`,
        prob: r`$4^x+\left(\dfrac12\right)^{2-x}=\left(\dfrac14\right)^{1-x}+1$`,
        sols: [
          {
            id: 'E4051.a', kind: 'L2', label: r`הצבה $t=2^x$`, answer: r`$x=0$`,
            steps: [
              { t: r`הכול לבסיס 2: $\left(\tfrac12\right)^{2-x}=2^{x-2}=\dfrac{2^x}4$, $\left(\tfrac14\right)^{1-x}=4^{x-1}=\dfrac{4^x}4$.`, refs: ['L2.powmeaning', 'L2.powrules', 'L2.matchbase'] },
              { t: r`עם $t=2^x$ ($4^x=t^2$): $t^2+\dfrac t4=\dfrac{t^2}4+1$, כפול 4: $3t^2+t-4=0$.`, refs: ['L2.subst'] },
              { t: r`$t=\dfrac{-1\pm\sqrt{1+48}}6=\dfrac{-1\pm7}6$: $t=1$ (השלילי נפסל). $2^x=1 \Rightarrow x=0$.`, refs: ['H.quad', 'L2.subst', 'L2.samebase'] },
            ],
            math: [r`$$t=2^x:\quad t^2+\tfrac t4=\tfrac{t^2}4+1 \;\Rightarrow\; 3t^2+t-4=0$$`, r`$$t=1 \;\Rightarrow\; 2^x=2^0 \;\Rightarrow\; x=0$$`],
          },
        ],
      },
      {
        id: 'E4052',
        num: r`12`,
        prob: r`$\dfrac14\cdot\sqrt[x]{6}=\sqrt[2x]{6}+3$ <br><small>(רמז: $t=\sqrt[2x]{6}$)</small>`,
        sols: [
          {
            id: 'E4052.a', kind: 'L2', label: r`הצבה $t=\sqrt[2x]6$`, answer: r`$x=\tfrac12$`,
            steps: [
              { t: r`$\sqrt[x]6=6^{\frac1x}=\left(6^{\frac1{2x}}\right)^2$. עם $t=\sqrt[2x]6=6^{\frac1{2x}}$ ($t>0$): $\dfrac{t^2}4=t+3 \Rightarrow t^2-4t-12=0$.`, refs: ['H.root', 'L2.powrules', 'L2.subst'] },
              { t: r`$(t-6)(t+2)=0$: $t=6$ ($t=-2$ נפסל).`, refs: ['L1.sumprod', 'L2.subst'] },
              { t: r`$6^{\frac1{2x}}=6^1 \Rightarrow \tfrac1{2x}=1 \Rightarrow x=\tfrac12$.`, refs: ['L2.samebase'] },
            ],
            math: [r`$$t=6^{\frac1{2x}}:\quad \tfrac{t^2}4=t+3 \;\Rightarrow\; t^2-4t-12=0 \;\Rightarrow\; t=6$$`, r`$$\tfrac1{2x}=1 \;\Rightarrow\; x=\tfrac12$$`],
          },
        ],
      },
      {
        id: 'E4053',
        num: r`13`,
        prob: r`$5^x\left(\dfrac12\right)^{-x}-10^{3-x}=90$`,
        sols: [
          {
            id: 'E4053.a', kind: 'L2', label: r`הצבה $t=10^x$`, answer: r`$x=2$`,
            steps: [
              { t: r`$\left(\tfrac12\right)^{-x}=2^x$, ולכן $5^x\cdot2^x=10^x$; $10^{3-x}=\dfrac{1000}{10^x}$.`, refs: ['L2.powmeaning', 'L2.joinbases', 'L2.powrules'] },
              { t: r`עם $t=10^x$: $t-\dfrac{1000}t=90 \Rightarrow t^2-90t-1000=0 \Rightarrow t=\dfrac{90\pm110}2$: $t=100$ ($t=-10$ נפסל).`, refs: ['L2.subst', 'H.quad'] },
              { t: r`$10^x=10^2 \Rightarrow x=2$.`, refs: ['L2.samebase'] },
            ],
            math: [r`$$t=10^x:\quad t-\tfrac{1000}t=90 \;\Rightarrow\; t^2-90t-1000=0 \;\Rightarrow\; t=100$$`, r`$$x=2$$`],
          },
        ],
      },
      {
        id: 'E4054',
        num: r`14`,
        prob: r`$3\cdot4^x+6^x=2\cdot9^x$`,
        sols: [
          {
            id: 'E4054.a', kind: 'L2', label: r`חלוקה ב־$9^x$ והצבה`, answer: r`$x=1$`,
            steps: [
              { t: r`מחלקים ב־$9^x$ (חיובי): $3\left(\tfrac49\right)^x+\left(\tfrac69\right)^x=2$, כלומר $3\left(\tfrac23\right)^{2x}+\left(\tfrac23\right)^x-2=0$.`, refs: ['L2.joinbases', 'L2.powrules'], why: r`$\tfrac49=\left(\tfrac23\right)^2$ ו־$\tfrac69=\tfrac23$, כך שכל האיברים הופכים לחזקות של אותו בסיס.` },
              { t: r`עם $t=\left(\tfrac23\right)^x$: $3t^2+t-2=0 \Rightarrow t=\dfrac{-1\pm5}6$: $t=\tfrac23$ ($t=-1$ נפסל).`, refs: ['L2.subst', 'H.quad'] },
              { t: r`$\left(\tfrac23\right)^x=\tfrac23 \Rightarrow x=1$.`, refs: ['L2.samebase'] },
            ],
            math: [r`$$3\left(\tfrac23\right)^{2x}+\left(\tfrac23\right)^x-2=0$$`, r`$$t=\left(\tfrac23\right)^x:\quad 3t^2+t-2=0 \;\Rightarrow\; t=\tfrac23$$`, r`$$x=1$$`],
          },
        ],
      },
      {
        id: 'E4055',
        num: r`15`,
        prob: r`$4\cdot5^{2x}-29\cdot10^x+25\cdot4^x=0$`,
        sols: [
          {
            id: 'E4055.a', kind: 'L2', label: r`חלוקה ב־$4^x$ והצבה`, answer: r`$x=0$ או $x=2$`,
            steps: [
              { t: r`$10^x=5^x\cdot2^x$. מחלקים ב־$4^x=2^{2x}$: $4\left(\tfrac52\right)^{2x}-29\left(\tfrac52\right)^x+25=0$.`, refs: ['L2.joinbases', 'L2.powrules'] },
              { t: r`עם $t=\left(\tfrac52\right)^x$: $4t^2-29t+25=0 \Rightarrow t=\dfrac{29\pm21}8$: $t=\tfrac{25}4$ או $t=1$.`, refs: ['L2.subst', 'H.quad'] },
              { t: r`$\left(\tfrac52\right)^x=\left(\tfrac52\right)^2 \Rightarrow x=2$; $\left(\tfrac52\right)^x=1 \Rightarrow x=0$.`, refs: ['L2.samebase', 'L2.powmeaning'] },
            ],
            math: [r`$$4\left(\tfrac52\right)^{2x}-29\left(\tfrac52\right)^x+25=0$$`, r`$$t=\left(\tfrac52\right)^x:\quad 4t^2-29t+25=0 \;\Rightarrow\; t=\tfrac{25}4,\ t=1$$`, r`<p class="eq">$x=0$ או $x=2$</p>`],
          },
        ],
      },
      {
        id: 'E4056',
        num: r`16`,
        prob: r`$4^x+2^{x+1}+8=8^x\cdot2^{1-x}$`,
        sols: [
          {
            id: 'E4056.a', kind: 'L2', label: r`הצבה $t=2^x$`, answer: r`$x=2$`,
            steps: [
              { t: r`מימין: $8^x\cdot2^{1-x}=2^{3x}\cdot2^{1-x}=2^{2x+1}=2\cdot4^x$. משמאל $2^{x+1}=2\cdot2^x$.`, refs: ['L2.matchbase', 'L2.powrules'] },
              { t: r`עם $t=2^x$: $t^2+2t+8=2t^2 \Rightarrow t^2-2t-8=0 \Rightarrow (t-4)(t+2)=0$: $t=4$.`, refs: ['L2.subst', 'L1.sumprod'] },
              { t: r`$2^x=2^2 \Rightarrow x=2$.`, refs: ['L2.samebase'] },
            ],
            math: [r`$$4^x+2\cdot2^x+8=2\cdot4^x$$`, r`$$t=2^x:\quad t^2-2t-8=0 \;\Rightarrow\; t=4$$`, r`$$x=2$$`],
          },
        ],
      },
      {
        id: 'E4057',
        num: r`17`,
        prob: r`$\dfrac1{4^x-1}+\dfrac1{2^x-1}=\dfrac25$`,
        sols: [
          {
            id: 'E4057.a', kind: 'L2', label: r`הצבה $t=2^x$`, answer: r`$x=2$`,
            steps: [
              { t: r`עם $t=2^x$ ($t>0$, $t\ne1$): $4^x-1=t^2-1=(t-1)(t+1)$. המכנה המשותף $(t-1)(t+1)$: $\dfrac{1+(t+1)}{(t-1)(t+1)}=\dfrac25$.`, refs: ['L2.subst', 'L2.powrules', 'H.diffsq'] },
              { t: r`$5(t+2)=2(t^2-1) \Rightarrow 2t^2-5t-12=0 \Rightarrow t=\dfrac{5\pm11}4$: $t=4$ ($t=-\tfrac32$ נפסל).`, refs: ['H.quad', 'L2.subst'] },
              { t: r`$2^x=2^2 \Rightarrow x=2$.`, refs: ['L2.samebase'] },
            ],
            math: [r`$$t=2^x:\quad \tfrac{t+2}{t^2-1}=\tfrac25 \;\Rightarrow\; 2t^2-5t-12=0 \;\Rightarrow\; t=4$$`, r`$$x=2$$`],
          },
        ],
      },
      {
        id: 'E4058',
        num: r`18`,
        prob: r`$\dfrac2{2^x-6}-\dfrac{2^{x+1}+16}{4^x-36}=\dfrac{12}{2^x+6}-1$`,
        sols: [
          {
            id: 'E4058.a', kind: 'L2', label: r`הצבה $t=2^x$`, answer: r`$x=2$ או $x=3$`,
            steps: [
              { t: r`עם $t=2^x$ ($t\ne6$): $4^x-36=(t-6)(t+6)$, $2^{x+1}=2t$. כופלים ב־$(t-6)(t+6)$: $2(t+6)-(2t+16)=12(t-6)-(t^2-36)$.`, refs: ['L2.subst', 'L2.powrules', 'H.diffsq'] },
              { t: r`משמאל $-4$; מימין $-t^2+12t-72+36$. לכן $t^2-12t+32=0 \Rightarrow t=4$ או $t=8$.`, refs: ['L1.sumprod'] },
              { t: r`$2^x=2^2 \Rightarrow x=2$; $2^x=2^3 \Rightarrow x=3$.`, refs: ['L2.matchbase', 'L2.samebase'] },
            ],
            math: [r`$$t=2^x:\quad 2(t+6)-(2t+16)=12(t-6)-(t^2-36)$$`, r`$$t^2-12t+32=0 \;\Rightarrow\; t=4,\ t=8$$`, r`<p class="eq">$x=2$ או $x=3$</p>`],
          },
        ],
      },
      {
        id: 'E4059',
        num: r`19`,
        prob: r`$4^{\sqrt x}-5\cdot2^{\sqrt x}+4=0$`,
        sols: [
          {
            id: 'E4059.a', kind: 'L2', label: r`הצבה $t=2^{\sqrt x}$`, answer: r`$x=0$ או $x=4$`,
            steps: [
              { t: r`תחום הגדרה: $x\ge0$. $4^{\sqrt x}=\left(2^{\sqrt x}\right)^2$; עם $t=2^{\sqrt x}$: $t^2-5t+4=0 \Rightarrow t=1$ או $t=4$.`, refs: ['L2.domain', 'L2.subst', 'L1.sumprod'] },
              { t: r`$2^{\sqrt x}=2^0 \Rightarrow \sqrt x=0 \Rightarrow x=0$; $2^{\sqrt x}=2^2 \Rightarrow \sqrt x=2 \Rightarrow x=4$.`, refs: ['L2.samebase'] },
            ],
            math: [r`$$t=2^{\sqrt x}:\quad t^2-5t+4=0 \;\Rightarrow\; t=1,\ t=4$$`, r`$$\sqrt x=0,\ \sqrt x=2$$`, r`<p class="eq">$x=0$ או $x=4$</p>`],
          },
        ],
      },
      {
        id: 'E4060',
        num: r`20`,
        prob: r`$27^x-30\cdot9^x+81\cdot3^x=0$`,
        sols: [
          {
            id: 'E4060.a', kind: 'L2', label: r`הצבה $t=3^x$`, answer: r`$x=1$ או $x=3$`,
            steps: [
              { t: r`$27^x=(3^x)^3$, $9^x=(3^x)^2$. עם $t=3^x$: $t^3-30t^2+81t=0 \Rightarrow t(t^2-30t+81)=0$.`, refs: ['L2.powrules', 'L2.subst'] },
              { t: r`$t=0$ נפסל ($3^x>0$). סכום $30$ ומכפלה $81$: $t=3$ או $t=27$.`, refs: ['L2.subst', 'L1.sumprod'] },
              { t: r`$3^x=3^1 \Rightarrow x=1$; $3^x=3^3 \Rightarrow x=3$.`, refs: ['L2.samebase'] },
            ],
            math: [r`$$t=3^x:\quad t(t^2-30t+81)=0 \;\Rightarrow\; t=3,\ t=27$$`, r`<p class="eq">$x=1$ או $x=3$</p>`],
          },
        ],
      },
      {
        id: 'E4061',
        num: r`21`,
        prob: r`$64^x+4=65\cdot8^{x-\frac23}$`,
        sols: [
          {
            id: 'E4061.a', kind: 'L2', label: r`הצבה $t=8^x$`, answer: r`$x=-\tfrac23$ או $x=\tfrac43$`,
            steps: [
              { t: r`$8^{x-\frac23}=\dfrac{8^x}{8^{\frac23}}=\dfrac{8^x}4$ ו־$64^x=(8^x)^2$. עם $t=8^x$: $t^2+4=\tfrac{65}4t \Rightarrow 4t^2-65t+16=0$.`, refs: ['L2.powrules', 'L2.powmeaning', 'L2.subst'] },
              { t: r`$t=\dfrac{65\pm\sqrt{4225-256}}8=\dfrac{65\pm63}8$: $t=16$ או $t=\tfrac14$.`, refs: ['H.quad'] },
              { t: r`בבסיס 2: $2^{3x}=2^4 \Rightarrow x=\tfrac43$; $2^{3x}=2^{-2} \Rightarrow x=-\tfrac23$.`, refs: ['L2.matchbase', 'L2.samebase'] },
            ],
            math: [r`$$t=8^x:\quad 4t^2-65t+16=0 \;\Rightarrow\; t=16,\ t=\tfrac14$$`, r`$$3x=4,\ 3x=-2$$`, r`<p class="eq">$x=-\tfrac23$ או $x=\tfrac43$</p>`],
          },
        ],
      },
      {
        id: 'E4062',
        num: r`22`,
        prob: r`$8^x-8\cdot4^x-2^x+8=0$ <br><small>(רמז: פירוק לפי קבוצות)</small>`,
        sols: [
          {
            id: 'E4062.a', kind: 'L2', label: r`הצבה $t=2^x$ ופירוק לקבוצות`, answer: r`$x=0$ או $x=3$`,
            steps: [
              { t: r`עם $t=2^x$: $t^3-8t^2-t+8=0$. מקבצים: $t^2(t-8)-(t-8)=0 \Rightarrow (t-8)(t^2-1)=0$.`, refs: ['L2.powrules', 'L2.subst'] },
              { t: r`$t=8$ או $t=1$ ($t=-1$ נפסל).`, refs: ['L2.subst', 'H.diffsq'] },
              { t: r`$2^x=2^3 \Rightarrow x=3$; $2^x=2^0 \Rightarrow x=0$.`, refs: ['L2.samebase'] },
            ],
            math: [r`$$t=2^x:\quad (t-8)(t^2-1)=0 \;\Rightarrow\; t=8,\ t=1$$`, r`<p class="eq">$x=0$ או $x=3$</p>`],
          },
        ],
      },
    ],
  },
  {
    id: 'G403',
    lesson: 'L2',
    homework: 'L2',
    title: r`משוואות עם נעלם בבסיס`,
    pdf: GENERAL_PDF,
    page: 74,
    ex: [
      {
        id: 'E4063',
        num: r`1`,
        prob: r`$x^{2x+1}=x^5$`,
        sols: [
          {
            id: 'E4063.a', kind: 'L2', label: r`נעלם בבסיס`, answer: r`$x=1$ או $x=2$`,
            steps: [
              { t: r`<b>תחום הגדרה:</b> הבסיס חיובי, $x>0$.`, refs: ['L2.varbase'], why: r`כלל השוואת המעריכים דורש בסיס חיובי ושונה מ־1, ולכן כך הוגדר התחום בשיעור.` },
              { t: r`<b>בסיס 1:</b> $x=1$ — שני האגפים שווים ל־1, פתרון.`, refs: ['L2.varbase'] },
              { t: r`<b>בסיס $\ne1$:</b> $2x+1=5 \Rightarrow x=2$, בתחום.`, refs: ['L2.samebase'] },
            ],
            math: [r`$$x>0$$`, r`$$x=1 \;\checkmark$$`, r`$$2x+1=5 \;\Rightarrow\; x=2$$`, r`<p class="eq">$x=1$ או $x=2$</p>`],
          },
        ],
      },
      {
        id: 'E4064',
        num: r`2`,
        prob: r`$x^{x^2-5x+6}=1$`,
        sols: [
          {
            id: 'E4064.a', kind: 'L2', label: r`נעלם בבסיס`, answer: r`$x=1$ או $x=2$ או $x=3$`,
            steps: [
              { t: r`<b>תחום הגדרה:</b> $x>0$.`, refs: ['L2.varbase'] },
              { t: r`<b>בסיס 1:</b> $x=1$ פתרון.`, refs: ['L2.varbase'] },
              { t: r`<b>בסיס $\ne1$:</b> $1=x^0$, ולכן המעריך אפס: $x^2-5x+6=0 \Rightarrow (x-2)(x-3)=0$, $x=2$ או $x=3$. שניהם בתחום.`, refs: ['L2.powmeaning', 'L2.samebase', 'L1.sumprod'] },
            ],
            math: [r`$$x>0$$`, r`$$x=1 \;\checkmark$$`, r`$$x^2-5x+6=0 \;\Rightarrow\; x=2,\ x=3$$`, r`<p class="eq">$x=1$ או $x=2$ או $x=3$</p>`],
          },
        ],
      },
      {
        id: 'E4065',
        num: r`3`,
        prob: r`$x^{x^2+5x-5}=x$`,
        sols: [
          {
            id: 'E4065.a', kind: 'L2', label: r`נעלם בבסיס`, answer: r`$x=1$`,
            steps: [
              { t: r`<b>תחום הגדרה:</b> $x>0$.`, refs: ['L2.varbase'] },
              { t: r`<b>בסיס 1:</b> $x=1$ פתרון.`, refs: ['L2.varbase'] },
              { t: r`<b>בסיס $\ne1$:</b> $x=x^1$, משווים מעריכים: $x^2+5x-5=1 \Rightarrow x^2+5x-6=0 \Rightarrow (x+6)(x-1)=0$. $x=-6$ מחוץ לתחום, ו־$x=1$ כבר נמצא.`, refs: ['L2.samebase', 'L1.sumprod'], why: r`ב־$x=-6$ הבסיס שלילי, ובשיעור הוגדר שבסיס של חזקה עם נעלם במעריך חייב להיות חיובי.` },
            ],
            math: [r`$$x>0$$`, r`$$x=1 \;\checkmark$$`, r`$$x^2+5x-5=1 \;\Rightarrow\; (x+6)(x-1)=0 \;\Rightarrow\; x=-6\ (\text{נפסל}),\ x=1$$`, r`<p class="eq">$x=1$</p>`],
          },
        ],
      },
      {
        id: 'E4066',
        num: r`4`,
        prob: r`$x^{x+1}=x^{7-2x}$`,
        sols: [
          {
            id: 'E4066.a', kind: 'L2', label: r`נעלם בבסיס`, answer: r`$x=1$ או $x=2$`,
            steps: [
              { t: r`<b>תחום הגדרה:</b> $x>0$.`, refs: ['L2.varbase'] },
              { t: r`<b>בסיס 1:</b> $x=1$ פתרון.`, refs: ['L2.varbase'] },
              { t: r`<b>בסיס $\ne1$:</b> $x+1=7-2x \Rightarrow 3x=6 \Rightarrow x=2$, בתחום.`, refs: ['L2.samebase'] },
            ],
            math: [r`$$x>0$$`, r`$$x=1 \;\checkmark$$`, r`$$x+1=7-2x \;\Rightarrow\; x=2$$`, r`<p class="eq">$x=1$ או $x=2$</p>`],
          },
        ],
      },
      {
        id: 'E4067',
        num: r`5`,
        prob: r`$(x+3)^{5x-1}=(x+3)^{x+11}$`,
        sols: [
          {
            id: 'E4067.a', kind: 'L2', label: r`נעלם בבסיס`, answer: r`$x=-2$ או $x=3$`,
            steps: [
              { t: r`<b>תחום הגדרה:</b> $x+3>0$, כלומר $x>-3$.`, refs: ['L2.varbase'] },
              { t: r`<b>בסיס 1:</b> $x+3=1 \Rightarrow x=-2$, פתרון.`, refs: ['L2.varbase'] },
              { t: r`<b>בסיס $\ne1$:</b> $5x-1=x+11 \Rightarrow 4x=12 \Rightarrow x=3$, בתחום.`, refs: ['L2.samebase'] },
            ],
            math: [r`$$x>-3$$`, r`$$x+3=1 \;\Rightarrow\; x=-2 \;\checkmark$$`, r`$$5x-1=x+11 \;\Rightarrow\; x=3$$`, r`<p class="eq">$x=-2$ או $x=3$</p>`],
          },
        ],
      },
      {
        id: 'E4068',
        num: r`6`,
        prob: r`$(x+4)^{x^2-3x}=(x+4)^{10}$`,
        sols: [
          {
            id: 'E4068.a', kind: 'L2', label: r`נעלם בבסיס`, answer: r`$x=-3$ או $x=-2$ או $x=5$`,
            steps: [
              { t: r`<b>תחום הגדרה:</b> $x>-4$.`, refs: ['L2.varbase'] },
              { t: r`<b>בסיס 1:</b> $x+4=1 \Rightarrow x=-3$, פתרון.`, refs: ['L2.varbase'] },
              { t: r`<b>בסיס $\ne1$:</b> $x^2-3x=10 \Rightarrow x^2-3x-10=0 \Rightarrow (x-5)(x+2)=0$: $x=5$ או $x=-2$, שניהם בתחום.`, refs: ['L2.samebase', 'L1.sumprod'] },
            ],
            math: [r`$$x>-4$$`, r`$$x+4=1 \;\Rightarrow\; x=-3 \;\checkmark$$`, r`$$x^2-3x-10=0 \;\Rightarrow\; x=5,\ x=-2$$`, r`<p class="eq">$x=-3$ או $x=-2$ או $x=5$</p>`],
          },
        ],
      },
      {
        id: 'E4069',
        num: r`7`,
        prob: r`$(x-1)^{x+1}=(x-1)^{2x^2}$`,
        sols: [
          {
            id: 'E4069.a', kind: 'L2', label: r`נעלם בבסיס`, answer: r`$x=2$`,
            steps: [
              { t: r`<b>תחום הגדרה:</b> $x-1>0$, כלומר $x>1$.`, refs: ['L2.varbase'] },
              { t: r`<b>בסיס 1:</b> $x-1=1 \Rightarrow x=2$, פתרון.`, refs: ['L2.varbase'] },
              { t: r`<b>בסיס $\ne1$:</b> $x+1=2x^2 \Rightarrow 2x^2-x-1=0 \Rightarrow (2x+1)(x-1)=0$: $x=1$ או $x=-\tfrac12$. שניהם מחוץ לתחום ($x>1$).`, refs: ['L2.samebase', 'H.quad'], why: r`ב־$x=1$ הבסיס אפס וב־$x=-\tfrac12$ הוא שלילי; בשני המקרים אין כאן חזקה עם בסיס חיובי, ולכן הם נפסלים.` },
            ],
            math: [r`$$x>1$$`, r`$$x-1=1 \;\Rightarrow\; x=2 \;\checkmark$$`, r`$$2x^2-x-1=0 \;\Rightarrow\; x=1,\ x=-\tfrac12\ (\text{נפסלים})$$`, r`<p class="eq">$x=2$</p>`],
          },
        ],
      },
      {
        id: 'E4070',
        num: r`8`,
        prob: r`$(x-2)^x=(x-2)^{\frac4{x-3}}$`,
        sols: [
          {
            id: 'E4070.a', kind: 'L2', label: r`נעלם בבסיס`, answer: r`$x=4$`,
            steps: [
              { t: r`<b>תחום הגדרה:</b> $x-2>0$ וגם המכנה $x-3\ne0$: $x>2$, $x\ne3$.`, refs: ['L2.varbase', 'L2.domain'] },
              { t: r`<b>בסיס 1:</b> $x-2=1 \Rightarrow x=3$, אבל $x=3$ מחוץ לתחום (המעריך לא מוגדר).`, refs: ['L2.varbase'] },
              { t: r`<b>בסיס $\ne1$:</b> $x=\dfrac4{x-3} \Rightarrow x^2-3x-4=0 \Rightarrow (x-4)(x+1)=0$: $x=4$ בתחום, $x=-1$ נפסל.`, refs: ['L2.samebase', 'L1.sumprod'] },
            ],
            math: [r`$$x>2,\ x\ne3$$`, r`$$x-2=1 \;\Rightarrow\; x=3\ (\text{נפסל})$$`, r`$$x(x-3)=4 \;\Rightarrow\; x^2-3x-4=0 \;\Rightarrow\; x=4$$`],
          },
        ],
      },
      {
        id: 'E4071',
        num: r`9`,
        prob: r`$(x+3)^{x+4}=(x+3)^{\frac5x}$`,
        sols: [
          {
            id: 'E4071.a', kind: 'L2', label: r`נעלם בבסיס`, answer: r`$x=-2$ או $x=1$`,
            steps: [
              { t: r`<b>תחום הגדרה:</b> $x>-3$ וגם $x\ne0$.`, refs: ['L2.varbase', 'L2.domain'] },
              { t: r`<b>בסיס 1:</b> $x+3=1 \Rightarrow x=-2$, בתחום — פתרון.`, refs: ['L2.varbase'] },
              { t: r`<b>בסיס $\ne1$:</b> $x+4=\dfrac5x \Rightarrow x^2+4x-5=0 \Rightarrow (x+5)(x-1)=0$: $x=1$ בתחום, $x=-5$ נפסל.`, refs: ['L2.samebase', 'L1.sumprod'] },
            ],
            math: [r`$$x>-3,\ x\ne0$$`, r`$$x+3=1 \;\Rightarrow\; x=-2 \;\checkmark$$`, r`$$x(x+4)=5 \;\Rightarrow\; x^2+4x-5=0 \;\Rightarrow\; x=1$$`, r`<p class="eq">$x=-2$ או $x=1$</p>`],
          },
        ],
      },
      {
        id: 'E4072',
        num: r`10`,
        prob: r`$\left(1-\dfrac2{x-1}\right)^{x^2}=\left(\dfrac{x-1}{x-3}\right)^{-5x+6}$`,
        sols: [
          {
            id: 'E4072.a', kind: 'L2', label: r`נעלם בבסיס`, answer: r`אין פתרון`,
            steps: [
              { t: r`מסדרים את הבסיסים: $1-\dfrac2{x-1}=\dfrac{x-3}{x-1}$, ומימין $\left(\dfrac{x-1}{x-3}\right)^{-5x+6}=\left(\dfrac{x-3}{x-1}\right)^{5x-6}$.`, refs: ['L2.powmeaning'], why: r`חזקה שלילית הופכת את השבר: $\left(\tfrac ab\right)^{-n}=\left(\tfrac ba\right)^n$.` },
              { t: r`<b>תחום הגדרה:</b> $\dfrac{x-3}{x-1}>0$, כלומר $x<1$ או $x>3$.`, refs: ['L2.varbase', 'L1.rational'] },
              { t: r`<b>בסיס 1:</b> $\dfrac{x-3}{x-1}=1 \Rightarrow x-3=x-1$ — בלתי אפשרי.`, refs: ['L2.varbase'] },
              { t: r`<b>בסיס $\ne1$:</b> $x^2=5x-6 \Rightarrow (x-2)(x-3)=0$: $x=2$ ו־$x=3$, שניהם מחוץ לתחום. אין פתרון.`, refs: ['L2.samebase', 'L1.sumprod'] },
            ],
            math: [r`$$\left(\tfrac{x-3}{x-1}\right)^{x^2}=\left(\tfrac{x-3}{x-1}\right)^{5x-6}$$`, r`$$\tfrac{x-3}{x-1}>0 \;\Rightarrow\; x<1\ \text{או}\ x>3$$`, r`$$x^2=5x-6 \;\Rightarrow\; x=2,\ x=3\ (\text{נפסלים})$$`, r`<p class="eq">אין פתרון</p>`],
          },
        ],
      },
    ],
  },
  {
    id: 'G404',
    lesson: 'L3',
    homework: 'L3',
    title: r`אי־שוויונים מעריכיים`,
    pdf: GENERAL_PDF,
    page: 75,
    ex: [
      {
        id: 'E4073',
        num: r`1`,
        prob: r`$2^{4x-3}>8^{2x+3}$`,
        sols: [
          {
            id: 'E4073.a', kind: 'L3', label: r`בסיס גדול מ־1`, answer: r`$x<-6$`,
            graph: { x: [-10, 0], marks: [{ from: -Infinity, to: -6, label: r`x<-6` }] },
            steps: [
              { t: r`$8^{2x+3}=2^{6x+9}$.`, refs: ['L2.matchbase', 'L2.powrules'] },
              { t: r`הבסיס $2>1$, הכיוון נשמר: $4x-3>6x+9 \Rightarrow -12>2x \Rightarrow x<-6$.`, refs: ['L3.expgt1'] },
            ],
            math: [r`$$2^{4x-3}>2^{6x+9}$$`, r`$$4x-3>6x+9 \;\Rightarrow\; x<-6$$`],
          },
        ],
      },
      {
        id: 'E4074',
        num: r`2`,
        prob: r`$3^{3x+5}\ge9^{x+1}$`,
        sols: [
          {
            id: 'E4074.a', kind: 'L3', label: r`בסיס גדול מ־1`, answer: r`$x\ge-3$`,
            graph: { x: [-6, 2], marks: [{ from: -3, to: Infinity, closed: true, label: r`x\ge-3` }] },
            steps: [
              { t: r`$9^{x+1}=3^{2x+2}$.`, refs: ['L2.matchbase', 'L2.powrules'] },
              { t: r`הבסיס $3>1$: $3x+5\ge2x+2 \Rightarrow x\ge-3$.`, refs: ['L3.expgt1'] },
            ],
            math: [r`$$3^{3x+5}\ge3^{2x+2}$$`, r`$$x\ge-3$$`],
          },
        ],
      },
      {
        id: 'E4075',
        num: r`3`,
        prob: r`$3^{8-2x}<1$`,
        sols: [
          {
            id: 'E4075.a', kind: 'L3', label: r`$1=3^0$`, answer: r`$x>4$`,
            graph: { x: [0, 8], marks: [{ from: 4, to: Infinity, label: r`x>4` }] },
            steps: [
              { t: r`$1=3^0$. הבסיס $3>1$: $8-2x<0 \Rightarrow x>4$.`, refs: ['L2.powmeaning', 'L3.expgt1'] },
            ],
            math: [r`$$3^{8-2x}<3^0$$`, r`$$8-2x<0 \;\Rightarrow\; x>4$$`],
          },
        ],
      },
      {
        id: 'E4076',
        num: r`4`,
        prob: r`$0.5^{2x-1}<0.5^{3x+2}$`,
        sols: [
          {
            id: 'E4076.a', kind: 'L3', label: r`בסיס בין 0 ל־1 — הופכים`, answer: r`$x<-3$`,
            graph: {
              x: [-4, 4], y: [-1, 8],
              curves: [{ f: x => Math.pow(0.5, x), label: r`y=0.5^x`, at: 1.5, side: 'above' }],
              marks: [{ from: -Infinity, to: -3, label: r`x<-3` }],
            },
            steps: [
              { t: r`הבסיס $0.5$ בין 0 ל־1: הפונקציה $y=0.5^x$ יורדת, ולכן הערך הקטן יותר מתקבל במעריך הגדול יותר. הופכים כיוון: $2x-1>3x+2$.`, refs: ['L3.explt1'], why: r`בציור: ככל שמתקדמים ימינה על $y=0.5^x$ יורדים, אז "$0.5^{A}<0.5^{B}$" פירושו $A>B$.` },
              { t: r`$-3>x$, כלומר $x<-3$.`, refs: [] },
            ],
            math: [r`$$0<0.5<1 \;\Rightarrow\; 2x-1>3x+2$$`, r`$$x<-3$$`],
          },
        ],
      },
      {
        id: 'E4077',
        num: r`5`,
        prob: r`$4^{x+3}\ge0.5^{x-3}$`,
        sols: [
          {
            id: 'E4077.a', kind: 'L3', label: r`בסיס גדול מ־1`, answer: r`$x\ge-1$`,
            graph: { x: [-4, 3], marks: [{ from: -1, to: Infinity, closed: true, label: r`x\ge-1` }] },
            steps: [
              { t: r`הכול לבסיס 2: $4^{x+3}=2^{2x+6}$, $0.5^{x-3}=2^{-(x-3)}=2^{3-x}$.`, refs: ['L2.matchbase', 'L2.powmeaning'], why: r`עדיף לבחור בסיס גדול מ־1, כך שלא צריך להפוך כיוון.` },
              { t: r`$2x+6\ge3-x \Rightarrow 3x\ge-3 \Rightarrow x\ge-1$.`, refs: ['L3.expgt1'] },
            ],
            math: [r`$$2^{2x+6}\ge2^{3-x}$$`, r`$$2x+6\ge3-x \;\Rightarrow\; x\ge-1$$`],
          },
        ],
      },
      {
        id: 'E4078',
        num: r`6`,
        prob: r`$4^{2x-1}>8^{x+3}$`,
        sols: [
          {
            id: 'E4078.a', kind: 'L3', label: r`בסיס גדול מ־1`, answer: r`$x>11$`,
            graph: { x: [5, 15], marks: [{ from: 11, to: Infinity, label: r`x>11` }] },
            steps: [
              { t: r`$4^{2x-1}=2^{4x-2}$, $8^{x+3}=2^{3x+9}$.`, refs: ['L2.matchbase', 'L2.powrules'] },
              { t: r`$4x-2>3x+9 \Rightarrow x>11$.`, refs: ['L3.expgt1'] },
            ],
            math: [r`$$2^{4x-2}>2^{3x+9}$$`, r`$$x>11$$`],
          },
        ],
      },
      {
        id: 'E4079',
        num: r`7`,
        prob: r`$4^{3x-5}<8^{2x-4}$`,
        sols: [
          {
            id: 'E4079.a', kind: 'L3', label: r`בסיס גדול מ־1`, answer: r`קבוצה ריקה (אין פתרון)`,
            steps: [
              { t: r`$4^{3x-5}=2^{6x-10}$, $8^{2x-4}=2^{6x-12}$.`, refs: ['L2.matchbase', 'L2.powrules'] },
              { t: r`$6x-10<6x-12 \Rightarrow -10<-12$ — שקר לכל $x$. אין פתרון.`, refs: ['L3.expgt1'], why: r`$2^{6x-10}=4\cdot2^{6x-12}$ תמיד גדול מהאגף הימני, ולכן אף $x$ לא מקיים את אי־השוויון.` },
            ],
            math: [r`$$2^{6x-10}<2^{6x-12}$$`, r`$$-10<-12\ \text{שקר}$$`, r`<p class="eq">קבוצה ריקה</p>`],
          },
        ],
      },
      {
        id: 'E4080',
        num: r`8`,
        prob: r`$9^{3x-9}>27^{2x-7}$`,
        sols: [
          {
            id: 'E4080.a', kind: 'L3', label: r`בסיס גדול מ־1`, answer: r`כל $x$`,
            graph: { x: [-5, 5], marks: [{ from: -Infinity, to: Infinity, label: r`x\in\mathbb R` }] },
            steps: [
              { t: r`$9^{3x-9}=3^{6x-18}$, $27^{2x-7}=3^{6x-21}$.`, refs: ['L2.matchbase', 'L2.powrules'] },
              { t: r`$6x-18>6x-21 \Rightarrow -18>-21$ — אמת לכל $x$.`, refs: ['L3.expgt1'] },
            ],
            math: [r`$$3^{6x-18}>3^{6x-21}$$`, r`$$-18>-21\ \text{אמת}$$`, r`<p class="eq">כל $x$</p>`],
          },
        ],
      },
      {
        id: 'E4081',
        num: r`9`,
        prob: r`$25^{2x-1}>\left(\dfrac1{125}\right)^{x+3}$`,
        sols: [
          {
            id: 'E4081.a', kind: 'L3', label: r`בסיס גדול מ־1`, answer: r`$x>-1$`,
            graph: { x: [-4, 3], marks: [{ from: -1, to: Infinity, label: r`x>-1` }] },
            steps: [
              { t: r`בבסיס 5: $25^{2x-1}=5^{4x-2}$, $\left(\tfrac1{125}\right)^{x+3}=5^{-3x-9}$.`, refs: ['L2.matchbase', 'L2.powmeaning', 'L2.powrules'] },
              { t: r`$4x-2>-3x-9 \Rightarrow 7x>-7 \Rightarrow x>-1$.`, refs: ['L3.expgt1'] },
            ],
            math: [r`$$5^{4x-2}>5^{-3x-9}$$`, r`$$7x>-7 \;\Rightarrow\; x>-1$$`],
          },
        ],
      },
      {
        id: 'E4082',
        num: r`10`,
        prob: r`$4^{4-2x}>8^{2x+1}$`,
        sols: [
          {
            id: 'E4082.a', kind: 'L3', label: r`בסיס גדול מ־1`, answer: r`$x<0.5$`,
            graph: { x: [-2, 3], marks: [{ from: -Infinity, to: 0.5, label: r`x<0.5` }] },
            steps: [
              { t: r`$4^{4-2x}=2^{8-4x}$, $8^{2x+1}=2^{6x+3}$.`, refs: ['L2.matchbase', 'L2.powrules'] },
              { t: r`$8-4x>6x+3 \Rightarrow 5>10x \Rightarrow x<0.5$.`, refs: ['L3.expgt1'] },
            ],
            math: [r`$$2^{8-4x}>2^{6x+3}$$`, r`$$5>10x \;\Rightarrow\; x<0.5$$`],
          },
        ],
      },
      {
        id: 'E4083',
        num: r`11`,
        prob: r`$0.5^{x^2-x}<0.25$`,
        sols: [
          {
            id: 'E4083.a', kind: 'L3', label: r`בסיס בין 0 ל־1 — הופכים`, answer: r`$x<-1$ או $x>2$`,
            graph: { x: [-4, 5], marks: [{ from: -Infinity, to: -1, label: r`x<-1` }, { from: 2, to: Infinity, label: r`x>2` }] },
            steps: [
              { t: r`$0.25=0.5^2$. הבסיס בין 0 ל־1, הופכים כיוון: $x^2-x>2$.`, refs: ['L2.matchbase', 'L3.explt1'] },
              { t: r`$x^2-x-2>0 \Rightarrow (x-2)(x+1)>0$: פרבולה פתוחה כלפי מעלה, חיובית מחוץ לשורשים: $x<-1$ או $x>2$.`, refs: ['L1.sumprod', 'L1.quadineq'] },
            ],
            math: [r`$$0.5^{x^2-x}<0.5^2 \;\Rightarrow\; x^2-x>2$$`, r`$$(x-2)(x+1)>0$$`, r`<p class="eq">$x<-1$ או $x>2$</p>`],
          },
        ],
      },
      {
        id: 'E4084',
        num: r`12`,
        prob: r`$4^{x^2-5x+6}\le1$`,
        sols: [
          {
            id: 'E4084.a', kind: 'L3', label: r`$1=4^0$`, answer: r`$2\le x\le3$`,
            graph: { x: [0, 5], marks: [{ from: 2, to: 3, closed: true, label: r`2\le x\le3` }] },
            steps: [
              { t: r`$1=4^0$, בסיס $4>1$: $x^2-5x+6\le0$.`, refs: ['L2.powmeaning', 'L3.expgt1'] },
              { t: r`$(x-2)(x-3)\le0$: בין השורשים, כולל הקצוות: $2\le x\le3$.`, refs: ['L1.sumprod', 'L1.quadineq'] },
            ],
            math: [r`$$x^2-5x+6\le0 \;\Rightarrow\; (x-2)(x-3)\le0$$`, r`$$2\le x\le3$$`],
          },
        ],
      },
      {
        id: 'E4085',
        num: r`13`,
        prob: r`$0.2^{x^2-5x-6}\le1$`,
        sols: [
          {
            id: 'E4085.a', kind: 'L3', label: r`בסיס בין 0 ל־1 — הופכים`, answer: r`$x\le-1$ או $x\ge6$`,
            graph: { x: [-4, 9], marks: [{ from: -Infinity, to: -1, closed: true, label: r`x\le-1` }, { from: 6, to: Infinity, closed: true, label: r`x\ge6` }] },
            steps: [
              { t: r`$1=0.2^0$. הבסיס $0.2$ בין 0 ל־1, הופכים: $x^2-5x-6\ge0$.`, refs: ['L2.powmeaning', 'L3.explt1'] },
              { t: r`$(x-6)(x+1)\ge0$: מחוץ לשורשים, כולל הקצוות.`, refs: ['L1.sumprod', 'L1.quadineq'] },
            ],
            math: [r`$$0.2^{x^2-5x-6}\le0.2^0 \;\Rightarrow\; x^2-5x-6\ge0$$`, r`$$(x-6)(x+1)\ge0$$`, r`<p class="eq">$x\le-1$ או $x\ge6$</p>`],
          },
        ],
      },
      {
        id: 'E4086',
        num: r`14`,
        prob: r`$2^{x^2-4x}>4^{4-3x}$`,
        sols: [
          {
            id: 'E4086.a', kind: 'L3', label: r`בסיס גדול מ־1`, answer: r`$x<-4$ או $x>2$`,
            graph: { x: [-7, 5], marks: [{ from: -Infinity, to: -4, label: r`x<-4` }, { from: 2, to: Infinity, label: r`x>2` }] },
            steps: [
              { t: r`$4^{4-3x}=2^{8-6x}$. בסיס $2>1$: $x^2-4x>8-6x$.`, refs: ['L2.matchbase', 'L3.expgt1'] },
              { t: r`$x^2+2x-8>0 \Rightarrow (x+4)(x-2)>0$: $x<-4$ או $x>2$.`, refs: ['L1.sumprod', 'L1.quadineq'] },
            ],
            math: [r`$$x^2-4x>8-6x \;\Rightarrow\; x^2+2x-8>0$$`, r`$$(x+4)(x-2)>0$$`, r`<p class="eq">$x<-4$ או $x>2$</p>`],
          },
        ],
      },
      {
        id: 'E4087',
        num: r`15`,
        prob: r`$3^{x^2+6x}\le27^{3+2x}$`,
        sols: [
          {
            id: 'E4087.a', kind: 'L3', label: r`בסיס גדול מ־1`, answer: r`$-3\le x\le3$`,
            graph: { x: [-5, 5], marks: [{ from: -3, to: 3, closed: true, label: r`-3\le x\le3` }] },
            steps: [
              { t: r`$27^{3+2x}=3^{9+6x}$. בסיס $3>1$: $x^2+6x\le9+6x \Rightarrow x^2\le9$.`, refs: ['L2.matchbase', 'L3.expgt1'] },
              { t: r`$x^2-9\le0 \Rightarrow (x-3)(x+3)\le0$: $-3\le x\le3$.`, refs: ['H.diffsq', 'L1.quadineq'] },
            ],
            math: [r`$$x^2+6x\le9+6x \;\Rightarrow\; x^2\le9$$`, r`$$-3\le x\le3$$`],
          },
        ],
      },
      {
        id: 'E4088',
        num: r`16`,
        prob: r`$2^{x^2+7x+13}<0.125^{x+1}$`,
        sols: [
          {
            id: 'E4088.a', kind: 'L3', label: r`בסיס גדול מ־1`, answer: r`$-8<x<-2$`,
            graph: { x: [-10, 0], marks: [{ from: -8, to: -2, label: r`-8<x<-2` }] },
            steps: [
              { t: r`$0.125=\tfrac18=2^{-3}$, ולכן מימין $2^{-3x-3}$. בסיס $2>1$: $x^2+7x+13<-3x-3$.`, refs: ['L2.matchbase', 'L2.powmeaning', 'L3.expgt1'] },
              { t: r`$x^2+10x+16<0 \Rightarrow (x+2)(x+8)<0$: בין השורשים, $-8<x<-2$.`, refs: ['L1.sumprod', 'L1.quadineq'] },
            ],
            math: [r`$$2^{x^2+7x+13}<2^{-3x-3}$$`, r`$$x^2+10x+16<0 \;\Rightarrow\; (x+2)(x+8)<0$$`, r`$$-8<x<-2$$`],
          },
        ],
      },
      {
        id: 'E4089',
        num: r`17`,
        prob: r`$\sqrt3\cdot3^{x+1}<3\sqrt{27^{x^2}}$`,
        sols: [
          {
            id: 'E4089.a', kind: 'L3', label: r`שורשים כחזקות`, answer: r`$x<-\tfrac13$ או $x>1$`,
            graph: { x: [-2, 3], marks: [{ from: -Infinity, to: -1 / 3, label: r`x<-\frac13` }, { from: 1, to: Infinity, label: r`x>1` }] },
            steps: [
              { t: r`משמאל: $3^{\frac12}\cdot3^{x+1}=3^{x+\frac32}$. מימין: $\sqrt{27^{x^2}}=3^{\frac{3x^2}2}$, ועם ה־3: $3^{1+\frac{3x^2}2}$.`, refs: ['H.root', 'L2.powrules', 'L2.matchbase'] },
              { t: r`בסיס $3>1$: $x+\tfrac32<1+\tfrac{3x^2}2$, כפול 2: $2x+3<2+3x^2 \Rightarrow 3x^2-2x-1>0$.`, refs: ['L3.expgt1'] },
              { t: r`$(3x+1)(x-1)>0$: מחוץ לשורשים, $x<-\tfrac13$ או $x>1$.`, refs: ['H.quad', 'L1.quadineq'] },
            ],
            math: [r`$$3^{x+\frac32}<3^{1+\frac{3x^2}2}$$`, r`$$2x+3<2+3x^2 \;\Rightarrow\; 3x^2-2x-1>0$$`, r`$$(3x+1)(x-1)>0$$`, r`<p class="eq">$x<-\tfrac13$ או $x>1$</p>`],
          },
        ],
      },
      {
        id: 'E4090',
        num: r`18`,
        prob: r`$\sqrt[x-3]{8\cdot2^x}<4\sqrt2$`,
        sols: [
          {
            id: 'E4090.a', kind: 'L3', label: r`שורש כחזקה ואי־שוויון רציונלי`, answer: r`$x<3$ או $x>7$`,
            graph: { x: [0, 10], marks: [{ from: -Infinity, to: 3, label: r`x<3` }, { from: 7, to: Infinity, label: r`x>7` }] },
            steps: [
              { t: r`תחום הגדרה: $x\ne3$. משמאל $8\cdot2^x=2^{x+3}$, ושורש מסדר $x-3$: $2^{\frac{x+3}{x-3}}$. מימין $4\sqrt2=2^{\frac52}$.`, refs: ['H.root', 'L2.powrules', 'L2.matchbase'] },
              { t: r`בסיס $2>1$: $\dfrac{x+3}{x-3}<\dfrac52$. לא כופלים במכנה (סימנו לא ידוע) — מעבירים אגף: $\dfrac{x+3}{x-3}-\dfrac52<0 \Rightarrow \dfrac{2(x+3)-5(x-3)}{2(x-3)}<0 \Rightarrow \dfrac{21-3x}{2(x-3)}<0$.`, refs: ['L3.expgt1', 'L1.rational'] },
              { t: r`$\dfrac{7-x}{x-3}<0$, כלומר $\dfrac{x-7}{x-3}>0$: שורשים $3$ ו־$7$, חיובי מחוץ להם: $x<3$ או $x>7$.`, refs: ['L1.signs', 'L1.rational'] },
            ],
            math: [r`$$2^{\frac{x+3}{x-3}}<2^{\frac52}$$`, r`$$\tfrac{x+3}{x-3}<\tfrac52 \;\Rightarrow\; \tfrac{21-3x}{2(x-3)}<0$$`, r`$$\tfrac{x-7}{x-3}>0$$`, r`<p class="eq">$x<3$ או $x>7$</p>`],
          },
        ],
      },
      {
        id: 'E4091',
        num: r`19`,
        prob: r`$x^{2x-5}>x^{10-x^2}$`,
        sols: [
          {
            id: 'E4091.a', kind: 'L3', label: r`בסיס תלוי ב־$x$ — שלושה מקרים`, answer: r`$0<x<1$ או $x>3$`,
            graph: { x: [-1, 5], marks: [{ from: 0, to: 1, label: r`0<x<1` }, { from: 3, to: Infinity, label: r`x>3` }] },
            steps: [
              { t: r`<b>תחום הגדרה:</b> הבסיס חיובי, $x>0$.`, refs: ['L3.expvarbase'] },
              { t: r`<b>מקרה I — $x>1$:</b> הכיוון נשמר: $2x-5>10-x^2 \Rightarrow x^2+2x-15>0 \Rightarrow (x+5)(x-3)>0 \Rightarrow x<-5$ או $x>3$. עם $x>1$: $x>3$.`, refs: ['L3.expgt1', 'L1.sumprod', 'L1.quadineq'] },
              { t: r`<b>מקרה II — $0<x<1$:</b> הופכים: $2x-5<10-x^2 \Rightarrow -5<x<3$. עם $0<x<1$: $0<x<1$.`, refs: ['L3.explt1', 'L1.quadineq'] },
              { t: r`<b>מקרה III — $x=1$:</b> $1>1$ שקר.`, refs: ['L3.expvarbase'] },
              { t: r`מאחדים את המקרים.`, refs: ['L1.andor'] },
            ],
            math: [
              r`$$x>0$$`,
              r`$$x>1:\quad (x+5)(x-3)>0 \;\Rightarrow\; x>3$$`,
              r`$$0<x<1:\quad -5<x<3 \;\Rightarrow\; 0<x<1$$`,
              r`$$x=1:\quad 1>1\ \text{שקר}$$`,
              r`<p class="eq">$0<x<1$ או $x>3$</p>`,
            ],
          },
        ],
      },
      {
        id: 'E4092',
        num: r`20`,
        prob: r`$(x-3)^{5x}<(x-3)^{x^2}$`,
        sols: [
          {
            id: 'E4092.a', kind: 'L3', label: r`בסיס תלוי ב־$x$ — שלושה מקרים`, answer: r`$3<x<4$ או $x>5$`,
            graph: { x: [1, 8], marks: [{ from: 3, to: 4, label: r`3<x<4` }, { from: 5, to: Infinity, label: r`x>5` }] },
            steps: [
              { t: r`<b>תחום הגדרה:</b> $x-3>0$, כלומר $x>3$.`, refs: ['L3.expvarbase'] },
              { t: r`<b>מקרה I — $x-3>1$, כלומר $x>4$:</b> $5x<x^2 \Rightarrow x^2-5x>0 \Rightarrow x(x-5)>0 \Rightarrow x<0$ או $x>5$. עם $x>4$: $x>5$.`, refs: ['L3.expgt1', 'L1.quadineq'] },
              { t: r`<b>מקרה II — $0<x-3<1$, כלומר $3<x<4$:</b> הופכים: $5x>x^2 \Rightarrow 0<x<5$. עם $3<x<4$: $3<x<4$.`, refs: ['L3.explt1', 'L1.quadineq'] },
              { t: r`<b>מקרה III — $x=4$:</b> $1<1$ שקר.`, refs: ['L3.expvarbase'] },
            ],
            math: [
              r`$$x>3$$`,
              r`$$x>4:\quad x(x-5)>0 \;\Rightarrow\; x>5$$`,
              r`$$3<x<4:\quad 0<x<5 \;\Rightarrow\; 3<x<4$$`,
              r`$$x=4:\quad 1<1\ \text{שקר}$$`,
              r`<p class="eq">$3<x<4$ או $x>5$</p>`,
            ],
          },
        ],
      },
      {
        id: 'E4093',
        num: r`21`,
        prob: r`$(x-2)^x>(x-2)^{4-x}$`,
        sols: [
          {
            id: 'E4093.a', kind: 'L3', label: r`בסיס תלוי ב־$x$ — שלושה מקרים`, answer: r`$x>3$`,
            graph: { x: [0, 6], marks: [{ from: 3, to: Infinity, label: r`x>3` }] },
            steps: [
              { t: r`<b>תחום הגדרה:</b> $x>2$.`, refs: ['L3.expvarbase'] },
              { t: r`<b>מקרה I — $x-2>1$, כלומר $x>3$:</b> $x>4-x \Rightarrow x>2$. עם $x>3$: $x>3$.`, refs: ['L3.expgt1'] },
              { t: r`<b>מקרה II — $2<x<3$:</b> הופכים: $x<4-x \Rightarrow x<2$. אין חיתוך עם $2<x<3$.`, refs: ['L3.explt1', 'L1.andor'] },
              { t: r`<b>מקרה III — $x=3$:</b> $1>1$ שקר.`, refs: ['L3.expvarbase'] },
            ],
            math: [
              r`$$x>2$$`,
              r`$$x>3:\quad x>4-x \;\Rightarrow\; x>2 \;\Rightarrow\; x>3$$`,
              r`$$2<x<3:\quad x<2 \;\Rightarrow\; \varnothing$$`,
              r`$$x=3:\quad 1>1\ \text{שקר}$$`,
              r`<p class="eq">$x>3$</p>`,
            ],
          },
        ],
      },
      {
        id: 'E4094',
        num: r`22`,
        prob: r`$5^{x+1}-\sqrt5^{\,x+4}\le\sqrt5^{\,x}-5$`,
        sols: [
          {
            id: 'E4094.a', kind: 'L3', label: r`הצבה $t=\sqrt5^{\,x}$`, answer: r`$-2\le x\le2$`,
            graph: { x: [-4, 4], marks: [{ from: -2, to: 2, closed: true, label: r`-2\le x\le2` }] },
            steps: [
              { t: r`$\sqrt5^{\,x}=5^{\frac x2}$, $\sqrt5^{\,x+4}=5^{\frac x2}\cdot5^2=25\cdot5^{\frac x2}$, $5^{x+1}=5\cdot\left(5^{\frac x2}\right)^2$.`, refs: ['H.root', 'L2.powrules'] },
              { t: r`עם $t=5^{\frac x2}$ ($t>0$): $5t^2-25t\le t-5 \Rightarrow 5t^2-26t+5\le0$.`, refs: ['L2.subst'] },
              { t: r`$t=\dfrac{26\pm\sqrt{676-100}}{10}=\dfrac{26\pm24}{10}$: $\tfrac15$ ו־$5$. בין השורשים: $\tfrac15\le t\le5$.`, refs: ['H.quad', 'L1.quadineq'] },
              { t: r`$5^{-1}\le5^{\frac x2}\le5^1$, בסיס $5>1$: $-1\le\tfrac x2\le1 \Rightarrow -2\le x\le2$.`, refs: ['L3.expgt1'] },
            ],
            math: [
              r`$$t=5^{\frac x2}:\quad 5t^2-25t\le t-5 \;\Rightarrow\; 5t^2-26t+5\le0$$`,
              r`$$\tfrac15\le t\le5$$`,
              r`$$5^{-1}\le5^{\frac x2}\le5^1 \;\Rightarrow\; -2\le x\le2$$`,
            ],
          },
        ],
      },
      {
        id: 'E4095',
        num: r`23`,
        prob: r`$\sqrt{75}<3^{x+1}-7\left(\dfrac13\right)^{2-x}-5\cdot3^{x-1}<15$`,
        sols: [
          {
            id: 'E4095.a', kind: 'L3', label: r`הוצאת גורם משותף`, answer: r`$2.5<x<3$`,
            graph: { x: [1, 4], marks: [{ from: 2.5, to: 3, label: r`2.5<x<3` }] },
            steps: [
              { t: r`הכול דרך $3^x$: $3^{x+1}=3\cdot3^x$, $\left(\tfrac13\right)^{2-x}=3^{x-2}=\dfrac{3^x}9$, $5\cdot3^{x-1}=\dfrac53\cdot3^x$.`, refs: ['L2.powmeaning', 'L2.powrules'] },
              { t: r`האמצע: $3^x\left(3-\tfrac79-\tfrac53\right)=3^x\cdot\dfrac{27-7-15}9=\dfrac59\cdot3^x$.`, refs: [] },
              { t: r`$\sqrt{75}<\tfrac59\cdot3^x<15$, כפול $\tfrac95$: $\tfrac95\sqrt{75}<3^x<27$. $\sqrt{75}=5\sqrt3$, ולכן משמאל $9\sqrt3=3^{2.5}$, ומימין $27=3^3$.`, refs: ['H.root', 'L2.matchbase'] },
              { t: r`בסיס $3>1$: $2.5<x<3$.`, refs: ['L3.expgt1', 'L1.andor'] },
            ],
            math: [
              r`$$\sqrt{75}<\tfrac59\cdot3^x<15$$`,
              r`$$9\sqrt3<3^x<27 \;\Rightarrow\; 3^{2.5}<3^x<3^3$$`,
              r`$$2.5<x<3$$`,
            ],
          },
        ],
      },
    ],
  },
];

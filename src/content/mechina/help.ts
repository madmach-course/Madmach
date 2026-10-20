import type { HelpGroup } from '../types';

const r = String.raw;

/** Re-authored from "help sheets/נוסחאות עזר מכינת אלץ.pdf". */
export const help: HelpGroup[] = [
  {
    group: 'אלגברה',
    items: [
      {
        id: 'H.diffsq',
        title: r`הפרש ריבועים`,
        tex: r`(a+b)(a-b)=a^2-b^2`,
      },
      {
        id: 'H.sq',
        title: r`ריבוע של סכום / הפרש`,
        tex: r`(a\pm b)^2=a^2\pm 2ab+b^2`,
      },
      {
        id: 'H.cube',
        title: r`חזקה שלישית של סכום / הפרש`,
        tex: r`(a\pm b)^3=a^3\pm 3a^2b+3ab^2\pm b^3`,
      },
      {
        id: 'H.cubes',
        title: r`פירוק סכום / הפרש חזקות שלישיות`,
        tex: r`a^3\mp b^3=(a\mp b)(a^2\pm ab+b^2)`,
      },
      {
        id: 'H.quad',
        title: r`שורשי משוואה ריבועית`,
        tex: r`x_{1,2}=\frac{-b\pm\sqrt{b^2-4ac}}{2a}`,
      },
      {
        id: 'H.vertex',
        title: r`קודקוד הפרבולה`,
        tex: r`x=-\frac{b}{2a},\quad y=\frac{4ac-b^2}{4a}`,
      },
      {
        id: 'H.vieta',
        title: r`נוסחאות וייטה`,
        tex: r`x_1+x_2=-\frac{b}{a},\quad x_1\cdot x_2=\frac{c}{a}`,
      },
    ],
  },
  {
    group: 'חזקות ולוגריתמים',
    items: [
      {
        id: 'H.pow',
        title: r`תכונות של חזקות`,
        tex: r`a^m a^n=a^{m+n},\ \ \frac{a^m}{a^n}=a^{m-n},\ \ (a^m)^n=a^{mn},\ \ a^{-n}=\frac{1}{a^n}`,
      },
      {
        id: 'H.root',
        title: r`שורשים כחזקות`,
        tex: r`\sqrt[n]{a^m}=a^{\frac{m}{n}},\quad \sqrt[m]{\sqrt[n]{a}}=\sqrt[mn]{a}`,
      },
      {
        id: 'H.log',
        title: r`הגדרת הלוגריתם`,
        tex: r`\log_a x=b \iff x=a^b\quad (1\ne a>0,\ x>0)`,
      },
      {
        id: 'H.logrules',
        title: r`תכונות של לוגריתמים`,
        tex: r`\log_a(xy)=\log_a x+\log_a y,\ \ \log_a\tfrac{x}{y}=\log_a x-\log_a y,\ \ \log_a x^k=k\log_a x`,
      },
      {
        id: 'H.logbase',
        title: r`מעבר בסיס`,
        tex: r`\log_a b=\frac{\log_c b}{\log_c a}`,
      },
    ],
  },
  {
    group: 'לוגריתמים — חוקים שמודפסים בדף התרגילים (עמוד 10)',
    items: [
      {
        id: 'H.alogax',
        title: r`חזקה שהמעריך שלה לוגריתם באותו בסיס`,
        tex: r`a^{\log_a x}=x\quad(0<a\ne1,\ x>0)`,
      },
      {
        id: 'H.logabs',
        title: r`לוג של חזקה כשהבסיס של החזקה עלול להיות שלילי`,
        tex: r`\log_c\left(a^p\right)=p\log_c|a|\quad(a^p>0),\qquad\text{למשל }\log(x^2)=2\log|x|`,
      },
    ],
  },
  {
    group: 'סדרות',
    items: [
      {
        id: 'H.arith',
        title: r`סדרה חשבונית`,
        tex: r`a_n=a_1+d(n-1),\quad S_n=\frac{n[2a_1+(n-1)d]}{2}`,
      },
      {
        id: 'H.geom',
        title: r`סדרה הנדסית`,
        tex: r`a_n=a_1q^{n-1},\quad S_n=\frac{a_1(q^n-1)}{q-1}\ (q\ne1)`,
      },
      {
        id: 'H.geominf',
        title: r`סכום סדרה הנדסית אינסופית`,
        tex: r`S=\frac{a_1}{1-q},\quad |q|<1`,
      },
    ],
  },
  {
    group: 'טריגונומטריה',
    items: [
      {
        id: 'H.pyth',
        title: r`זהות יסודית`,
        tex: r`\sin^2\theta+\cos^2\theta=1`,
      },
      {
        id: 'H.tan',
        title: r`טנגנס וקוטנגנס`,
        tex: r`\tan\theta=\frac{\sin\theta}{\cos\theta},\quad \cot\theta=\frac{\cos\theta}{\sin\theta}`,
      },
      {
        id: 'H.sumangle',
        title: r`סכום והפרש זוויות`,
        tex: r`\sin(\alpha\pm\beta)=\sin\alpha\cos\beta\pm\cos\alpha\sin\beta`,
      },
      {
        id: 'H.double',
        title: r`זווית כפולה`,
        tex: r`\sin2\alpha=2\sin\alpha\cos\alpha,\quad \cos2\alpha=\cos^2\alpha-\sin^2\alpha`,
      },
      {
        id: 'H.symm',
        title: r`זוויות $\pi-\theta$ ו־$\pi+\theta$`,
        tex: r`\sin(\pi-\theta)=\sin\theta,\ \cos(\pi-\theta)=-\cos\theta,\ \tan(\pi-\theta)=-\tan\theta;\qquad \sin(\pi+\theta)=-\sin\theta,\ \cos(\pi+\theta)=-\cos\theta,\ \tan(\pi+\theta)=\tan\theta`,
      },
      {
        id: 'H.negangle',
        title: r`זווית נגדית`,
        tex: r`\cos(-\theta)=\cos\theta,\qquad \sin(-\theta)=-\sin\theta,\qquad \tan(-\theta)=-\tan\theta`,
      },
      {
        id: 'H.period',
        title: r`מחזוריות`,
        tex: r`\cos\theta=\cos(\theta\pm2n\pi),\qquad \sin\theta=\sin(\theta\pm2n\pi),\qquad \tan\theta=\tan(\theta\pm n\pi)`,
      },
      {
        id: 'H.cosaddsub',
        title: r`קוסינוס של סכום / הפרש`,
        tex: r`\cos(\alpha\pm\beta)=\cos\alpha\cos\beta\mp\sin\alpha\sin\beta`,
      },
      {
        id: 'H.tanaddsub',
        title: r`טנגנס של סכום / הפרש`,
        tex: r`\tan(\alpha\pm\beta)=\frac{\tan\alpha\pm\tan\beta}{1\mp\tan\alpha\tan\beta}`,
      },
      {
        id: 'H.sumtoprodsin',
        title: r`סכום והפרש סינוסים למכפלה`,
        tex: r`\sin\alpha+\sin\beta=2\sin\frac{\alpha+\beta}2\cos\frac{\alpha-\beta}2,\qquad \sin\alpha-\sin\beta=2\sin\frac{\alpha-\beta}2\cos\frac{\alpha+\beta}2`,
      },
      {
        id: 'H.sumtoprodcos',
        title: r`סכום והפרש קוסינוסים למכפלה`,
        tex: r`\cos\alpha+\cos\beta=2\cos\frac{\alpha+\beta}2\cos\frac{\alpha-\beta}2,\qquad \cos\alpha-\cos\beta=-2\sin\frac{\alpha+\beta}2\sin\frac{\alpha-\beta}2`,
      },
      {
        id: 'H.cos2',
        title: r`קוסינוס זווית כפולה — שתי הצורות הנוספות`,
        tex: r`\cos2\alpha=2\cos^2\alpha-1=1-2\sin^2\alpha`,
      },
      {
        id: 'H.tan2',
        title: r`טנגנס זווית כפולה`,
        tex: r`\tan2\alpha=\frac{2\tan\alpha}{1-\tan^2\alpha}`,
      },
    ],
  },
  {
    group: 'טריגונומטריה — זהויות שמודפסות בחוברות התרגילים (אלצ עמ\' 15–17, כללית עמ\' 110)',
    items: [
      {
        id: 'H.cotinv',
        title: r`קוטנגנס הופכי לטנגנס`,
        tex: r`\cot\alpha=\frac1{\tan\alpha}`,
      },
      {
        id: 'H.tansq',
        title: r`אחד ועוד טנגנס בריבוע`,
        tex: r`1+\tan^2\alpha=\frac1{\cos^2\alpha}`,
      },
      {
        id: 'H.cotsq',
        title: r`אחד ועוד קוטנגנס בריבוע`,
        tex: r`1+\cot^2\alpha=\frac1{\sin^2\alpha}`,
      },
      {
        id: 'H.cotaddsub',
        title: r`קוטנגנס של סכום / הפרש`,
        tex: r`\cot(\alpha\pm\beta)=\frac{\cot\alpha\cot\beta\mp1}{\cot\beta\pm\cot\alpha}`,
      },
      {
        id: 'H.cot2',
        title: r`קוטנגנס זווית כפולה`,
        tex: r`\cot2\alpha=\frac{\cot^2\alpha-1}{2\cot\alpha}`,
      },
      {
        id: 'H.trigeq',
        title: r`הפתרון הכללי של המשוואות הבסיסיות`,
        tex: r`\sin x=\sin\alpha:\ x=\alpha+360^\circ k,\ 180^\circ-\alpha+360^\circ k;\quad \cos x=\cos\alpha:\ x=\pm\alpha+360^\circ k;\quad \tan x=\tan\alpha,\ \cot x=\cot\alpha:\ x=\alpha+180^\circ k`,
      },
    ],
  },
];

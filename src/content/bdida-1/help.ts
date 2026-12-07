import type { HelpGroup } from '../types';

const r = String.raw;

/** The exam's formula sheet ("דף נוסחאות", `data/bdida-1/help sheets/דף נוסחאות.pdf`), the parts lessons 1–5 reached: its pages 1–3. */
export const HELP_PDF = '/data/bdida-1/help sheets/דף נוסחאות.pdf';

export const help: HelpGroup[] = [
  {
    group: r`זהויות לוגיות יסודיות`,
    items: [
      { id: 'H.taut', title: r`טאוטולוגיה בסיסית`, tex: r`p\lor\neg p\equiv T` },
      { id: 'H.contra', title: r`סתירה בסיסית`, tex: r`p\land\neg p\equiv F` },
      { id: 'H.identity', title: r`כלל הזהות`, tex: r`p\lor F\equiv p\equiv p\land T` },
      { id: 'H.domination', title: r`כללי השליטה`, tex: r`p\lor T\equiv T,\quad p\land F\equiv F` },
      { id: 'H.idempotent', title: r`כלל הכפילות`, tex: r`p\lor p\equiv p\equiv p\land p` },
      { id: 'H.double-neg', title: r`שלילה כפולה`, tex: r`\neg(\neg p)\equiv p` },
      { id: 'H.commut', title: r`כללי החילוף`, tex: r`p\lor q\equiv q\lor p,\quad p\land q\equiv q\land p` },
      { id: 'H.assoc', title: r`כללי הקיבוץ`, tex: r`p\lor(q\lor r)\equiv(p\lor q)\lor r,\quad p\land(q\land r)\equiv(p\land q)\land r` },
      { id: 'H.distrib', title: r`כללי הפילוג`, tex: r`p\lor(q\land r)\equiv(p\lor q)\land(p\lor r),\quad p\land(q\lor r)\equiv(p\land q)\lor(p\land r)` },
      { id: 'H.absorb', title: r`כלל הבליעה`, tex: r`p\lor(p\land q)\equiv p\equiv p\land(p\lor q)` },
      { id: 'H.dm', title: r`כללי דה־מורגן (D.M)`, tex: r`\neg(p\lor q)\equiv\neg p\land\neg q,\quad \neg(p\land q)\equiv\neg p\lor\neg q` },
      { id: 'H.impl', title: r`כלל הגרירה`, tex: r`p\to q\equiv\neg p\lor q` },
      { id: 'H.biimpl', title: r`כלל הגרירה הכפולה`, tex: r`p\leftrightarrow q\equiv(p\to q)\land(q\to p)` },
    ],
  },
  {
    group: r`כללי היסק בתחשיב הפסוקים`,
    items: [
      { id: 'H.mp', title: r`Modus Ponens (M.P)`, tex: r`(p\to q)\land p\Rightarrow q` },
      { id: 'H.mt', title: r`Modus Tollens (M.T)`, tex: r`(p\to q)\land\neg q\Rightarrow\neg p` },
      { id: 'H.hs', title: r`Hypothetical Syllogism (H.S)`, tex: r`(p\to q)\land(q\to r)\Rightarrow p\to r` },
      { id: 'H.ds', title: r`Disjunctive Syllogism (D.S)`, tex: r`(p\lor q)\land\neg p\Rightarrow q` },
      { id: 'H.add', title: r`Addition`, tex: r`p\Rightarrow p\lor q` },
      { id: 'H.simp', title: r`Simplification`, tex: r`p\land q\Rightarrow p` },
      { id: 'H.res', title: r`Resolution (רזולוציה)`, tex: r`(p\lor q)\land(\neg p\lor r)\Rightarrow q\lor r` },
    ],
  },
  {
    group: r`תחשיב הפרדיקטים`,
    items: [
      { id: 'H.ui', title: r`Universal Instantiation (U.I)`, tex: r`\forall x:P(x)\Rightarrow P(x_1)\ \text{for an arbitrary }x_1` },
      { id: 'H.ug', title: r`Universal Generalization (U.G)`, tex: r`P(x_1)\ \text{for an arbitrary }x_1\Rightarrow\forall x:P(x)` },
      { id: 'H.ei', title: r`Existential Instantiation (E.I)`, tex: r`\exists x:P(x)\Rightarrow P(x_1)\ \text{for some (specific) }x_1` },
      { id: 'H.eg', title: r`Existential Generalization (E.G)`, tex: r`P(x_1)\ \text{for some (specific) }x_1\Rightarrow\exists x:P(x)` },
      { id: 'H.all-some', title: r`כלל 5`, tex: r`\forall x:P(x)\Rightarrow\exists x:P(x)` },
      { id: 'H.all-and', title: r`כלל 6`, tex: r`\forall x:P(x)\land Q(x)\equiv\forall x:P(x)\land\forall x:Q(x)` },
      { id: 'H.some-or', title: r`כלל 7`, tex: r`\exists x:P(x)\lor Q(x)\equiv\exists x:P(x)\lor\exists x:Q(x)` },
      { id: 'H.qdm', title: r`כללי דה־מורגן לכמתים (D.M)`, tex: r`\begin{array}{l}\neg\forall x:P(x)\equiv\exists x:\neg P(x),\quad \neg\exists x:P(x)\equiv\forall x:\neg P(x)\\ \neg\forall x\forall y:P(x,y)\equiv\exists x\exists y:\neg P(x,y),\quad \neg\forall x\exists y:P(x,y)\equiv\exists x\forall y:\neg P(x,y)\\ \neg\exists x\forall y:P(x,y)\equiv\forall x\exists y:\neg P(x,y),\quad \neg\exists x\exists y:P(x,y)\equiv\forall x\forall y:\neg P(x,y)\end{array}` },
      { id: 'H.forall-swap', title: r`חילופיות $\forall$`, tex: r`\forall x\forall y:P(x,y)\equiv\forall y\forall x:P(x,y)` },
      { id: 'H.exists-swap', title: r`חילופיות $\exists$`, tex: r`\exists x\exists y:P(x,y)\equiv\exists y\exists x:P(x,y)` },
      { id: 'H.ump', title: r`Universal Modus Ponens (U.M.P)`, tex: r`(\forall x:P(x)\to Q(x))\land P(x_1)\Rightarrow Q(x_1)` },
      { id: 'H.umt', title: r`Universal Modus Tollens (U.M.T)`, tex: r`(\forall x:P(x)\to Q(x))\land\neg Q(x_1)\Rightarrow\neg P(x_1)` },
    ],
  },
];

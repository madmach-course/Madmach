import type { HelpGroup } from '../types';

const r = String.raw;

/** The exam's formula sheet ("דף נוסחאות", `data/bdida-1/help sheets/דף נוסחאות.pdf`), the parts lessons 1–6 reached: its pages 1–5 (pages 4–5 are
 * "חוקי תורת הקבוצות", numbered 1.1–8.3 as on the sheet, and solutions cite them by that number). */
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
  {
    group: r`חוקי תורת הקבוצות`,
    items: [
      { id: 'H.set-1-1', title: r`1.1 איחוד עם $\varnothing$ ועם עצמה`, tex: r`A\cup\varnothing=A,\quad A\cup A=A` },
      { id: 'H.set-1-2', title: r`1.2 חילוף וקיבוץ באיחוד`, tex: r`A\cup B=B\cup A,\quad A\cup(B\cup C)=(A\cup B)\cup C` },
      { id: 'H.set-1-3', title: r`1.3 כל קבוצה מוכלת באיחוד`, tex: r`A\subseteq A\cup B,\quad B\subseteq A\cup B` },
      { id: 'H.set-1-4', title: r`1.4 איחוד עם קבוצה מכילה`, tex: r`A\subseteq B\Rightarrow A\cup B=B` },
      { id: 'H.set-2-1', title: r`2.1 חיתוך עם $\varnothing$ ועם עצמה`, tex: r`A\cap\varnothing=\varnothing,\quad A\cap A=A` },
      { id: 'H.set-2-2', title: r`2.2 חילוף וקיבוץ בחיתוך`, tex: r`A\cap B=B\cap A,\quad A\cap(B\cap C)=(A\cap B)\cap C` },
      { id: 'H.set-2-3', title: r`2.3 החיתוך מוכל בכל אחת`, tex: r`A\cap B\subseteq A,\quad A\cap B\subseteq B` },
      { id: 'H.set-2-4', title: r`2.4 חיתוך עם קבוצה מכילה`, tex: r`A\subseteq B\Rightarrow A\cap B=A` },
      { id: 'H.set-3-1', title: r`3.1 פילוג החיתוך על האיחוד`, tex: r`(A\cup B)\cap C=(A\cap C)\cup(B\cap C)` },
      { id: 'H.set-3-2', title: r`3.2 פילוג האיחוד על החיתוך`, tex: r`(A\cap B)\cup C=(A\cup C)\cap(B\cup C)` },
      { id: 'H.set-4', title: r`4 חוקי הבליעה`, tex: r`A\cup(A\cap B)=A=A\cap(A\cup B)` },
      { id: 'H.set-5-1', title: r`5.1 משלים של $U$, של $\varnothing$ ומשלים כפול`, tex: r`\overline{U}=\varnothing,\quad\overline{\varnothing}=U,\quad\overline{\overline{A}}=A` },
      { id: 'H.set-5-2', title: r`5.2 קבוצה ומשלימתה`, tex: r`A\cup\overline{A}=U,\quad A\cap\overline{A}=\varnothing` },
      { id: 'H.set-6-1', title: r`6.1 משלים כהפרש`, tex: r`\overline{A}=U\setminus A,\quad A\setminus\varnothing=A` },
      { id: 'H.set-6-2', title: r`6.2 הפרש מעצמה ומ־$\varnothing$`, tex: r`A\setminus A=\varnothing,\quad\varnothing\setminus A=\varnothing` },
      { id: 'H.set-6-3', title: r`6.3 הפרש כחיתוך עם משלים`, tex: r`A\setminus B=A\cap\overline{B}` },
      { id: 'H.set-6-4', title: r`6.4 הפרש ריק`, tex: r`A\subseteq B\Leftrightarrow A\setminus B=\varnothing` },
      { id: 'H.set-6-5', title: r`6.5 הפרש מקבוצה זרה`, tex: r`A\cap B=\varnothing\Leftrightarrow A\setminus B=A` },
      { id: 'H.set-7-1', title: r`7.1 דה־מורגן: משלים של איחוד`, tex: r`\overline{A\cup B}=\overline{A}\cap\overline{B}` },
      { id: 'H.set-7-2', title: r`7.2 דה־מורגן: משלים של חיתוך`, tex: r`\overline{A\cap B}=\overline{A}\cup\overline{B}` },
      { id: 'H.set-8-1', title: r`8.1 הפרש סימטרי`, tex: r`A\Delta  B=(A\setminus B)\cup(B\setminus A)=(A\cup B)\setminus(A\cap B)` },
      { id: 'H.set-8-2', title: r`8.2 חילוף וקיבוץ בהפרש הסימטרי`, tex: r`A\Delta  B=B\Delta  A,\quad A\Delta (B\Delta  C)=(A\Delta  B)\Delta  C` },
      { id: 'H.set-8-3', title: r`8.3 הפרש סימטרי עם $\varnothing$ ועם עצמה`, tex: r`A\Delta \varnothing=A,\quad A\Delta  A=\varnothing` },
    ],
  },
];

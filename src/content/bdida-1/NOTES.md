# bdida-1 — notes for `/add-lesson bdida-1`

מתמטיקה בדידה 1 (617011). Read by the add-lesson skill; the app does not. Moodle: course id 970 (needs the student's login).

## Teacher
מר גלעד קוגן — every lesson's `teacher`: his slides are what each lesson is built from. The student attends the parallel lecture of יפית נתני (Fridays 08:00, same week numbering), and her Moodle page "טבלת התקדמות ומטלות" gives each lecture's topic and homework. Her lecture N and Gilad's slides "הרצאה מס N" cover the same topics. The tutorial is with גב' רונית גבריאלי (Fri 11:00), and the workshop (סדנת בדידה 1, 615044) is with her too (Sun 20:30).

## Lesson folders
`data/bdida-1/lessons/lesson N/` holds `הרצאה מס N.pptx` (Gilad's slides, Moodle folder "מצגות", id 10937, numbered by week), `הרצאה מס N.pdf` (the same slides exported from PowerPoint, which is what `pdf` points at) and `homework.md`.
- Export a new week's slides with PowerPoint over AppleScript (`open` the pptx, `save active presentation in … as save as PDF`, inside `with timeout of 300 seconds`). Keynote refuses scripting on this machine (-609), and PowerPoint's first run stopped on a dialog the student had to clear.
- **The slides are the authority on what was taught** (and their order). Sections follow the slides; the textbook is not ingested beyond what the slides teach. Each section whose material is in the textbook carries `book: { pdf, page, label }` (`BookRef` in `types.ts`), linking the chapter PDF page, with the printed page in the label (`"חוברת פרק 1ב, עמ' 50"`). Gilad cites the booklet by printed page ("ע"מ 50 בחוברת", "תרגיל 5 ע"מ 27").
- Some slides are photos of booklet pages (lecture 4, slides 3–20: chapter 1b; lecture 5, slides 2–5): read them from the slide image and link the booklet page they show.
- Slides end with a PowerPoint template slide ("PowerPoint 2013 / עצב מצגות…"): nothing to ingest.
- Slides end with practice ("תרגיל N", "תרגול", past exam questions "שאלה מבחינה", multiple choice), done in class and not assigned. Each also goes in as an **in-lesson exercise**: `exercises/lecture<N>.ts`, groups with `lesson` and no `homework`, `pdf` the slides, `page` the slide, `num` the slide's number. The slide's section keeps only the method (no answers) and lists them in `practice`, so the answer stays hidden until asked for. The MC answers are not on the slides: work them out and check them.

`homework.md` first line: `תאריך: YYYY-MM-DD` (the Friday the lecture was given), a blank line, `נושא: …` (the table's topic column), a blank line, then the homework in the table's words. Lectures 1–6 are 2026-11-06 … 2026-12-11, weekly.
- **Lecture 6 has no slides**: Gilad did not upload "הרצאה מס 6". L6 was built from a student's handwritten notes of Yafit's lecture (shared in chat, not in the repo: it holds a private photo) and the booklet pages they follow almost word for word (chapter 2, printed 91–99). So `L6.pdf` is the booklet (`CH2`) and every section `page` is its PDF page, with no `book` links. The notes stop at printed 98; L6.s9 adds printed 100–102 (claims with ↔/→ between statements about sets), which set 8 question 3 needs, marked in the lesson as from the booklet. If the slides appear later, compare them with L6 and add what they have (new sections and exercises only: ids are frozen).

## Booklets
The textbook is רפאל ברכאן's course booklet, one PDF per chapter (Moodle "חוברת הקורס"). The homework names its exercise sets as "תרגיל מס' N – <chapter> (עמ' P)": set N starts on printed page P.

| homework.md name | PDF under `data/bdida-1/exercises/` | Content file |
|---|---|---|
| `תרגיל מס' 1/2/3 – תחשיב הפסוקים` | `פרק 1 חלק א - מבוא ללוגיקה מתמטית - תחשיב הפסוקים.pdf` (36 pages) | `exercises/set1.ts`, `set2.ts`, `set3.ts` |
| `תרגיל מס' 4/5 – תחשיב הפרדיקטים` | `פרק 1 חלק ב - מבוא ללוגיקה מתמטית - תחשיב הפרדיקטים (תשעט).pdf` (26 pages) | `exercises/set4.ts`, `set5.ts` |
| (שיטות הוכחה, not yet assigned) | `פרק 1 חלק ג - מבוא ללוגיקה מתמטית - שיטות הוכחה.pdf` (23 pages) | — |
| `תרגיל מס' 7 – מבוא לתורת הקבוצות` | `פרק 2 - מבוא לתורת הקבוצות.pdf` (41 pages) | `exercises/set7.ts` |
| `תרגיל מס' 8 – מבוא לתורת הקבוצות` | same | `exercises/set8.ts` |

Later chapters on Moodle (3 יחסים בינאריים, 4 אינדוקציה ורקורסיה, the induction workshop appendix) are downloaded when a lecture reaches them.

**Page offsets.** Printed pages run on across the chapter PDFs: 1a printed = PDF page (1–36); 1b printed − 36 (37–62); 1c printed − 62 (63–85); 2 printed − 85 (86–126). Set 1 starts printed 13 (1a PDF 13), set 2 printed 27 (1a PDF 27), set 3 printed 36 (1a PDF 36), set 4 printed 56 (1b PDF 20), set 5 printed 61 (1b PDF 25), set 7 printed 106 (2 PDF 21), set 8 printed 115 (2 PDF 30). Chapter 2 also has class-practice pages ("תרגול מס' 7/8", printed 103, 112): not homework. The footers' digits come out scrambled in `pdftotext` (RTL), and 1a/1c/2 have no usable text for "תרגיל"; read page numbers from the image.
**Only what is assigned.** The table names questions and sub-parts ("1 (א'–י')", "בשאלות 1, 2, 3 … הסעיפים האי־זוגיים בלבד"): only those go in, one exercise per assigned sub-part. "כל השאלות" (set 3) means every question on the set.
**Pages with nothing to ingest.** The booklet's explanation pages, except as `book` links from sections.

## Answers
`data/bdida-1/exercises/answers/` holds the course's posted solutions (Moodle section "מטלות שבועיות (לא להגשה) ופתרונותיהן"): `פתרונות נבחרים לתרגיל בית מספר 1/2/3/7.pdf` (selected questions only) and `פתרון - גליון מס 4/5.pdf`. Compare answers against them in step 4 and report disagreements. Solutions to sets 8–12 and induction are also on Moodle, for later: set 8's answers were checked by membership tables only, compare when its solution is downloaded.
The online quizzes ("מטלה מקוונת", Moodle assign 13539…) are not homework sets and are not ingested.

## Id blocks
Exercise set N owns its own file `exercises/set<N>.ts` and the block E(N−1)·1000+ / G(N−1)·100+: set 1 E1–E999 / G1–G99, set 2 E1000+ / G100+, set 3 E2000+ / G200+, set 4 E3000+ / G300+, set 5 E4000+ / G400+, set 7 E6000+ / G600+, set 8 E7000+ / G700+. The slides' practice of lecture N owns `exercises/lecture<N>.ts` and E(20000+100N)+ / G(2000+10N)+ (lecture 4: E20400+, G2040+; lecture 5: E20500+, G2050+; lecture 6, the in-class exercises of the notes: E20600+, G2060+). `exercises/index.ts` lists them. Solution ids are the exercise id plus a letter.
Pushed ids are frozen: `npm run freeze-ids` after adding content; `src/content/frozen-ids.json` is edited by hand only to correct an entry's page or number.

## Help sheet
`data/bdida-1/help sheets/דף נוסחאות.pdf` (6 pages; Moodle "דף נוסחאות (זה גם הדף המורחב)", the exam's formula sheet): logical identities, the 7 inference rules of propositional calculus, predicate-calculus identities and rules, and the later chapters. Pages 4–5 are "חוקי תורת הקבוצות" 1.1–8.3 (the booklet's printed 96), ingested at lesson 6 as `H.set-<N>-<M>` (`H.set-4` for absorption); solutions cite a law by that number, as the class does ("לפי 6.3"). → `src/content/bdida-1/help.ts`, `H.<slug>` entries; listed in `helpPdfs` in `course.ts`. Its pages are numbered like the booklet ("13" on the first page). Ingest each part when a lesson reaches it.

## Techniques sheet
None yet.

## Quirks
- Set 8 question 1 lists its data as א–ד and asks parts I–III: "the odd parts" are I and III.
- The set laws (L6.s7) are explained in plain words, a Venn picture per law and an example, **not proved**: the student asked for that ("לא הוכחה אלא הסבר, אפילו ויזואלי"). Proofs stay where an exercise asks for one.
- Set theory helpers in `exercises/_shared.ts`: `setTable` (membership table 1/0, with `'tf'` columns for a mixed table) and `venn(names, region, caption, nested?)` (inline SVG for a section's HTML; captions may hold math). A half-open interval on a number line is a mark with `closed: 'from'` or `'to'`.
- Refuting a →/↔ claim from a mixed table: a failing row is a counterexample on $U=\{1\}$ (technique `L6.row-counterexample`); this is ours, the booklet only proves.
- The booklet and slides write T/F for truth values and ≡ for logical equivalence; keep the teacher's names for the rules (כלל הבליעה, דה־מורגן, M.P., M.T., H.S., D.S., רזולוציה).
- "ברירת המחדל היא לנסות להפריך" (lecture 5): for a predicate-calculus claim, first try a counterexample on a small domain, and only then prove with the inference rules (booklet printed 50).
- A group's `title` shows as plain text in the sidebar, not rendered: no `$…$` in it.
- Lecture 5 opens by repeating the end of lecture 4 (finite-domain nesting, the negation MC) before the prove-or-refute material; L5 keeps it as a short review section rather than duplicating L4. Lecture 5's homework includes set 5 questions 4–7, which need only lecture 4's tools: their groups stay `lesson: 'L4'`, and L5.s1–s2 practise them.
- Lecture 5 slide 21 refutes booklet 106 question 2ו with $\mathbb N\subseteq\mathbb Z$, but the question says the sets are finite: the solution uses $\{1\}\subseteq\{1,2\}$ and gives the slide's example in a `why`.
- Lecture 4 slide 21's "עמ' 55 שאלה 3" is the in-text exercise on printed page 55 (1b PDF 19), not set 4's question 3.
- "קבוצת האמת" ($T_P$) is asked by set 4 questions 1–2 and set 5 question 7 but taught by neither the slides nor the booklet's text: L4.s3 defines it (technique `L4.tp`) and L4.s4 ties it to $\forall$/$\exists$. A shared question stem (set 4's `Q1`) states only what the booklet states: never a result of an earlier part.
- Same-level connectives are read left to right: $p\to(p\to q)\to q$ is $(p\to(p\to q))\to q$. The posted answers agree.

## Slide typos (corrected in the content, keep the correction)
- Lecture 2 slides 23–24 and lecture 3 slides 5–6: $p\downarrow p\equiv p$ and $p\uparrow p\equiv p$; both are $\neg p$.
- Lecture 1 slide 17: the parenthesization of the worked example (the truth table follows the corrected form).
- Lecture 4 slide 22: $2\mid x$ where $2\nmid x$ is meant.
- Lecture 4 exercise 5 (MC, answer ג): true only if "a proper divisor" is read as $s<n$; $s=n$ also divides $n$ (the section says so).
- Lecture 5 slide 21: "$\{\{1\}\}\subseteq\{\{1,2\}\}$" where $\not\subseteq$ is meant.

## Writing content
- `exercises/_shared.ts`: `book1a/book1b/book2(printed)` build a section's `book` link from the printed page; `st`, `sol`, `ex` build steps, solutions and exercises; `r` is `String.raw`, so every template that holds TeX must be tagged `r` (a plain template eats `\f`, `\t`, `\n` in `\frac`, `\to`, `\neg`).
- Truth tables are computed, never typed: `truthTable(vars, cols)` returns the `$$\begin{array}{cc|ccc}…$$` from the connectives `imp/iff/xor/nand/nor`, with rows in the booklet's order (all-T first).
- `src/domain/math.ts` keeps a `|` in an array's column spec as the vertical rule (elsewhere a plain `|` becomes a text bar); tables rely on it.

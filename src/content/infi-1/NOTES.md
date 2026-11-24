# infi-1 — notes for `/add-lesson infi-1`

חשבון אינפיניטסימלי 1 (612104). Read by the add-lesson skill; the app does not.

## Teacher
ד"ר אושרית שטוסל — every lesson's `teacher`. The tutorial (תירגול) is with מר חיים אליהו, and the workshop (סדנת אינפי 1, 615046) with גב' רונית גבריאלי.

## Lesson folders
`data/infi-1/lessons/lesson N/`. Lessons may have no PDF of their own: lesson 1 was on a chalk board over Zoom, and `infi book 1.pdf` holds the material as lecture notes. Then `pdf` on the lesson is the book, each section's `page` is the book's PDF page, the material taught is worked out from the homework table, and the subtitle says the lesson was reconstructed. A PDF of the teacher's own, if one comes, is the authority.
`homework.md` first line: `תאריך: YYYY-MM-DD` (the day the lesson was given), then a blank line, then the homework. Lessons are on Tuesdays. Lesson 1's file arrived with no date line; the date was asked for and added.

**The homework is a table**, not prose: `שאלות בית | עמודים | נושא סילבוס | הרצאה`. It names exercise numbers, so only those numbers go in, not every exercise on the pages. A row with `V` under `הרצאה` is taught in the lecture and gets sections and techniques in that lesson. A row without it (`רק בתירגול`) is taught only in the tutorial: its exercises go under the lesson with `kind: 'generic'` solutions and it gets no section. A last-column note narrows the row ("לא כולל פונקציות רציונליות").

## Booklets
| homework.md name | PDF under `data/infi-1/exercises/` | Content file |
|---|---|---|
| `חוברת אינפי 1` (named in the table's header row) | `infi book 1.pdf` (174 pages, ענת דנון, 2015) | `src/content/infi-1/exercises/`, one file per exercise sheet |

The book is both the lecture notes and the exercises. Later lessons continue in it.

**Page offsets.** Printed page + 3 = PDF page, throughout (printed 41 is PDF page 44). Homework names printed pages; `page` in the content is the PDF page. `exercises/_shared.ts` records this beside `BOOK_PDF`.
**Pages with nothing to ingest.** Each sheet's "תשובות" (printed 20, 42, 61–62): what step 4 compares against. The answer key on printed 42 lists parity answers 5.7 and 5.8, which have no exercises.
**Answers.** `data/infi-1/exercises/answers 1/` holds worked solutions from earlier years, the closest thing to the teacher's own method: `תשעט- פתרון תרגיל מבוא.pdf` (מבוא, ex. 1–2), `פתרון מטלת 0-תשעט.pdf` (מבוא, ex. 3–4), `תשעט- פתרון תרגיל פונקציות.pdf` (פונקציות, ex. 1–4), `פתרון תרגילים פונקציות המשך- תשעט.pdf` (פונקציות המשך). The rest are for later chapters: הפיכות, גבול, גבול המשך, גבולות חד־צדדיים ואינסופיים, רציפות, מעריכיות ולוגריתמיות. They contain typos (פונקציות 1.1 ends "−2≤x<1" where the book's key and the sign chart give −2≤x<−1), so check before copying.

## Techniques sheet
`sheet/`, shown at `/infi-1/sheet` ("דף טכניקות"). `families/<family>.ts` holds the ideas, with seven families: definition, disprove, solve, bound, algebra, graph, compose. `map.ts` is the map of kinds of question, by topic. `tags.ts` gives the ideas of each lesson-based solution. Examples are book exercises near the homework that were not assigned, checked against the key where there is one. Ids are `I.<slug>` and are not frozen, because the sheet keeps no progress. The sheet was rebuilt from the per-lesson methods of lessons 1–3 on 2026-11-24, because those were too specific to one exercise.

## Id blocks
Each exercise file owns a thousand-block, listed in `src/content/infi-1/exercises/index.ts`: `intro` E1–E999 / G1–G99, `functions` E1000+ / G100+, `shifts` E2000+ / G200+, `functions-cont` E3000+ / G300+, `composition` E4000+ / G400+, `inverse` E5000+ / G500+, `limits` E6000+ / G600+ (both limit homework rows on printed 93–95, lessons 2 and 3), `limits-cont` E7000+ / G700+ (printed 111–113). A new sheet takes the next free thousand. Solution ids are the exercise id plus a letter.
Pushed ids are frozen: `npm run freeze-ids` after adding content; `src/content/frozen-ids.json` is edited by hand only to correct an entry's page or number.

## Help sheet
None yet. The book's printed page 171 is "נוסחאות עזר למבחן" (PDF 174); ingest it when it is confirmed as the exam sheet.

## Quirks
- The exam is only at the end of the semester: 10 questions, 8 multiple choice and 2 open.
- $R^+$ in this course includes 0: $R^+=[0,\infty)$ and $R^-=(-\infty,0]$ (printed 12). So $f:R^+\to R^+$ with $f(x)=2x+5$ is a function.
- `[x]` is the floor (הערך השלם), as in the book.
- "שיטת הנחש" is the course's sign-chart trick: roots, one test point, signs alternate, and a factor of even power does not change sign.
- A group's `title` shows as plain text in the sidebar, not rendered: no `$…$` in it.
- In this app's math a bare `|` becomes `\text{|}`, which breaks delimiters and array specs: write `\left\vert … \right\vert`, `\big\vert` and `\middle\vert`, and use `{r:l}` for a long-division array. Plain `|x|` is fine.
- The book's explanation divides $Q$ by $P$ ($Q=PH+R$), while its exercise 3 on printed 59 divides $P$ by $Q$. Lesson 1's section says so.
- Lesson 1's material was inferred: the homework table's topics, plus what its exercises need from elsewhere in the book (שיטת הנחש on PDF 16, the order properties on PDF 13, and the root theorem on PDF 55, inside the rational-functions pages the table excludes).
- Lesson 2 is a short cheat sheet (sections and techniques from the book's notes, no PDF of its own); its exercises follow its techniques via a `REFS` map in each exercise file, except 11.x (graph shifts, tutorial only), which stay `generic`. Its homework.md arrived without a date line; the date was asked for and added. The table is cumulative: its polynomials row repeats lesson 1's and is already covered.
- Answer-key disagreements (printed 61, 77): 6.3 lists f−g and f/g for f,g swapped; 11.1 and 11.3 list only the domain of definition, but the identities hold only for x≥0.
- Lesson 3 (2026-11-17) is reconstructed the same way: the precise definition, the theorems including bounded functions, and the laws of limits (book PDF 87–110). Its homework.md arrived without a date line again; the date was asked for and added. The table repeats lesson 2's intuitive-limit row (already covered). Its note "את משפטים 14 15 נעשה פעם הבאה" puts claims 14–15 (PDF 111) and the sandwich theorem (PDF 112) in lesson 4: the lesson and its solutions only mention them as "next lesson". "4,4" in the table is 4.4.
- The worked solutions for the limit sheets (`answers 1/פתרון תרגיל- גבול של פונקציה תשעז.pdf`, `תרגיל 6- גבול של פונקציה-המשך- תשעו.pdf`) set the proof style: "יהי ε>0 כלשהו נתון ורוצים δ>0…", "רוצים" under the ≤, δ = min{1, ε/k}, and for a missing limit ε = half the gap with x₀ ± δ/2. Computed limits name the law used at each step. Their 3.2 bounds x²+1>1 (δ = 1/210) rather than a tight interval. Typo: their 3.1א gives −8 ≤ f < 9/4, but f(1/4) = 9/2.
- "לא ניתן" in the key on printed 113 means the laws do not apply: a nonzero over zero (5.5), or an even root not defined on both sides of the point (5.9, √(25−x²) at 5).
- The plane is square-ruled (one scale on both axes): a window much taller than it is wide renders as a thin strip, so widen x until the window is roughly square. Multi-part problems and answers (א–ד) go one part per line (`<br>`): inline they jumble in right-to-left text, and in math-only lines write `\text{א}\qquad`, not `\text{א. }`.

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

## Id blocks
Each exercise file owns a thousand-block, listed in `src/content/infi-1/exercises/index.ts`: `intro` E1–E999 / G1–G99, `functions` E1000+ / G100+, `shifts` E2000+ / G200+, `functions-cont` E3000+ / G300+. A new sheet takes the next free thousand. Solution ids are the exercise id plus a letter.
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

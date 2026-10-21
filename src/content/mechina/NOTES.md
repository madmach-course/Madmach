# mechina — notes for `/add-lesson mechina`

The prep course (סדנת רענון במתמטיקה) that runs before the semester. Read by the add-lesson skill; the app does not.

## Teacher

משה פרלשטיין — every lesson's `teacher`.

## Lesson folders

`data/mechina/lessons/lesson N/`. The slides PDF is `lesson N.pdf`, or a Hebrew name the teacher gave the file (`סדנת רענון 3.pdf`). A second PDF named `… original.pdf` or `…תעתיק…` is the handwriting or an AI transcript: the handwriting is the authority on the math, the transcript and the typed version are for Hebrew wording only. Say which was used in the lesson file's header comment.

`homework.md` first line: `תאריך: YYYY-MM-DD` (the day the lesson was given), then a blank line, then the teacher's homework in their words: booklet name, chapter, printed pages, and what to skip or defer ("אל תפתרו עדיין אי-שיוויונים"). Lesson 5's first line was written `20.10.2026` (day.month.year, no prefix) and was read as 2026-10-20; a line in either form is a date, anything else is a stop-and-ask.

From lesson 5 on the AI transcript may be an English-named file (`Math_Refresher_5_RTL_Corrected.pdf`): still wording only, the handwriting (`סדנת רענון 5.pdf`) is the authority.

## Booklets

Two, named in homework.md as the first column spells them.

| homework.md name | PDF under `data/mechina/exercises/` | Content |
|---|---|---|
| `חוברת מכינת אלצ` | `course exercises (חוברת מכינת אלצ).pdf` (19 pages) | `src/content/mechina/exercises/alatz.ts` |
| `חוברת מכינה כללית` | `חוברת מכינה כללית.pdf` (172 pages) | `src/content/mechina/exercises/general/`, one file per topic |

**Page offsets.** The אלצ booklet has no printed page numbers; homework.md names its chapters (פרק 2 אי-שיוויונות = PDF pages 3–6, פרק 3 = 6–9, פרק 4 = 9–12, פרק 5 = 13–17). The general booklet's printed page numbers are one more than the PDF page up to chapter 13 (homework "עמ' 70" is PDF page 69); from chapter 14 (trigonometry, printed 105) on they coincide. `general/_shared.ts` records this beside `GENERAL_PDF`.

**Pages with nothing to ingest.** A page that holds only a table (אלצ 14, general 106), an explanation (general 69–70, 77–78) or the chapter's answers ("תשובות": general 76, 84) gets no group; its exercises, if any, join the neighbouring page's group. The answer pages are what step 4 compares against.

## Id blocks

Each exercise file owns a thousand-block, listed in `src/content/mechina/exercises/index.ts`: alatz E1–E999 / G1–G99, then general `equations` E1000+ / G100+, `higher` E2000+ / G200+, `inequalities` E3000+ / G300+, `exponential` E4000+ / G400+, `logs` E5000+ / G500+, `trig` E6000+ / G600+ (chapter 14 pages 105–111), `trig-equations` E7000+ / G700+ (chapter 14 pages 112–113; `trig-equations.ts` builds the groups from the part files `trig-equations-1.ts` (ex. 1–25), `-2.ts` (26–50) and `-3.ts` (page 113)). A new topic file takes the next free thousand and is added to that list. Help-sheet ids are `H.<slug>`.

`exercises/_circle.ts` draws the unit circle with marked points (`circleWith`) for trig-equation solutions; the lesson files keep their own copy of the same helpers.

**Pushed ids are frozen.** Other students clone this repo, and each clone's `progress/mechina.json` names exercises, solutions, sections and lessons by id. `src/content/frozen-ids.json` lists every id that has been pushed, with what it stands for; `tests/frozen-ids.test.ts` fails when one is removed or reused for something else, and when a new id is not listed yet. After adding content run `npm run freeze-ids`, which adds the new ids and refuses to drop any. The one hand edit allowed is correcting an entry's page or printed number when the item itself is unchanged. Never edit the list to make a removal or a reused id pass: that is how a student's ticks silently stop meaning anything.

## Help sheet

`data/mechina/help sheets/נוסחאות עזר מכינת אלץ.pdf` → `src/content/mechina/help.ts`, listed in `course.ts` under `helpPdfs`. The teacher expects it in the exam ("כדאי להתרגל לעבוד עם אלה שבדף הנוסחאות"), so solutions cite its entries by id.

## Quirks

- The teacher defers parts of a chapter to a later lesson in homework.md ("תוכלו לחכות עם משוואות לשיעור הבא"); the deferred pages are uncovered on purpose until that lesson's homework.md assigns them. Say so in the report. When the later homework.md says only "השלימו את שיעורי הבית מהשיעור הקודם", the deferred pages are its homework: the groups get `homework` (and `lesson`) of the later lesson (lesson 5 → the trig equations, general 112–113 and אלצ 17).
- A lesson can be a refresher that re-solves an earlier exercise in class (lesson 5 ended with אלצ 8ה, `E107`): that earns the exercise a new solution with `addedAfter`, even when the old one already followed the same method.
- The general booklet's trig answers (page 113) are in degrees and sometimes misprinted (ex. 23 reads "75°k+180°k"); page 113 also prints five more equations with their answers beside them, in radians with $n$: those are exercises (G701), not only answers.
- A lesson's `subtitle` is shown as plain text, not rendered: no `$…$` in it (the title and sections are rendered).
- The exam is multiple choice ("מבחן אמריקאי"); identity proofs are not examined but are still ingested when assigned.

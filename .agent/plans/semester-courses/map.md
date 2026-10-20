# Semester courses

Status: resolved

The app becomes the place to learn and exercise for the whole semester: a home
with a card per course, and the course view as the app is today. Settled in a
grilling session on 2026-10-20.

## Shared understanding

**Courses.** Four: `infi-1` (612104 חשבון אינפיניטסימלי 1), `bdida-1` (617011
מתמטיקה בדידה 1), `intro-ds` (1600001 יסודות מדע הנתונים) and `mechina` (the
prep course now in the app, kept while it runs). Workshop material is filed
under its parent course. The slug names the course's data folder, content
folder, URL segment and progress file.

**Sources.** `data/<course>/` with `lessons/`, `exercises/` and `help sheets/`
inside. `data/schedule/` holds whatever schedule material is dropped in; Claude
reads it, the app does not. No schedule UI yet, by choice. The three new courses
are designed for the prep course's shape until real material says otherwise.

**Routes and progress.** The course rides in the URL; ids stay short and unique
within a course. Progress is one file per course. Progress records when each
item was completed; old completions are undated.

**Home.** One card per course: ring, the latest homework's done/total, earlier
unfinished homework flagged as overdue, and what was done since Sunday.

**Ingestion.** `/add-lesson <course> …`; the skill is generic and reads a
course's conventions from a notes file in its content folder. The first line of
homework.md gives the date the lesson was given; the skill copies it and reports
a missing one; the validator flags an undated lesson.

**Parked.** Schedule UI, the weak-spot tracker and the iPad bridge
(`math-study-app/`).

## Tickets

| # | Title | Blocked by |
|---|---|---|
| 01 | Move sources under data/ | none |
| 02 | A course has an identity | 01 |
| 03 | Course in the URL, progress per course | 02 |
| 04 | Home with a card per course | 03 |
| 05 | Generic add-lesson skill | 02 |
| 06 | Lessons carry a date | 05 |
| 07 | Homework state on the cards | 04, 06 |
| 08 | Done since Sunday | 04 |

## Decisions so far

- 01 — sources under `data/<slug>/`, calendar under `data/schedule/`; PDFs served from there. See `01-move-sources-under-data.md`.
- 02 — `Course` carries `slug`, `title`, `code?`; content per course in `src/content/<slug>/`; registry in `src/content/index.ts`; UI lookups built per course. See `02-a-course-has-an-identity.md`.
- 03 — the slug is the first URL segment; old course-less URLs redirect under `mechina`; progress at `progress/<slug>.json` with a one-time move of the root file. See `03-course-in-the-url-progress-per-course.md`.
- 04 — home order is infi-1, bdida-1, intro-ds, mechina; an empty course shows a "no lessons yet" page; the sidebar's home icon goes back. See `04-home-with-a-card-per-course.md`.
- 05 — course conventions live in `src/content/<slug>/NOTES.md`, scaffolded by the skill on first run. See `05-generic-add-lesson-skill.md`.
- 06 — `Lesson.date` is required; homework.md starts with `תאריך: YYYY-MM-DD`. See `06-lessons-carry-a-date.md`.
- 07 — latest homework = the most recently dated lesson that assigned any; overdue = assigned before this week's Sunday and not fully done. See `07-homework-state-on-the-cards.md`.
- 08 — a tick is an ISO moment, `true` (undated, older file) or `false`; weekly counts only count dated ticks. See `08-done-since-sunday.md`.

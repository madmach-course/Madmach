## Agent skills

Where this repo publishes work, and its triage labels: `.agent/config.md`.

## The app

`npm run dev` runs the study app: a home with a card per course, and a course view. `npm run check` typechecks and runs the tests, including the content validator. `npm run freeze-ids` records new content ids in `src/content/frozen-ids.json`; the check fails on a pushed id that is gone or means something else, because students' clones keep progress keyed by id. Students pull `main` (`README.md` is their setup guide): work on a branch and merge into `main` only once the lesson and its homework are checked.

Everything is per course, keyed by the course slug (`mechina`, `infi-1`, …):

- `data/<slug>/` — the sources: `lessons/lesson N/` (the teacher's PDFs and a `homework.md`), `exercises/` (the booklets) and `help sheets/`. `data/schedule/` holds the semester calendar; Claude reads it, the app does not.
- `src/content/<slug>/` — the typed content, with `course.ts` (the `Course` object) and `NOTES.md` (the course's conventions for ingesting: teacher, booklets, page offsets, id blocks). `src/content/index.ts` registers every course.
- `progress/<slug>.json` — the student's progress, written by the dev server (gitignored).

Content is added with `/add-lesson <slug> [lesson folder or PDF]`. The first line of `homework.md` is the date the lesson was given (`תאריך: YYYY-MM-DD`); the rest names the booklet pages assigned. Only assigned exercises go into the app, and their groups carry `homework` (the lesson that assigned them); the one exception is the practice the lesson material itself sets (a slide's "תרגיל"), which goes in as in-lesson exercises without `homework` (the course's `NOTES.md` says how).

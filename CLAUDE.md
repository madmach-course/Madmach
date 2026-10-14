## Agent skills

Where this repo publishes work, and its triage labels: `.agent/config.md`.

## The app

`npm run dev` runs the study app; progress is saved to `progress.json` (gitignored). Course content lives in `src/content/` and is added with `/add-lesson`. `npm run check` typechecks and runs the tests, including the content validator.

Sources: each lesson is a folder `lessons/lesson N/` with the teacher's PDFs and a `homework.md` naming the booklet pages assigned; the booklets are in `exercises/`. Only assigned exercises go into the app, and their groups carry `homework` (the lesson that assigned them).

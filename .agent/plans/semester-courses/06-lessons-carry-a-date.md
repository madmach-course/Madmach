# 06 — Lessons carry a date

Status: resolved
Type: feature
Blocked by: 05

**What to build:** every lesson knows the date it was given. The first line of
a lesson folder's homework.md states it; the skill copies it onto the lesson
and tells you when it is missing; the validator reports an undated lesson. The
four prep lessons already in the app get dates.

**Parent:** `map.md` in this folder.

**Blocked by:** 05.

## Acceptance criteria

- [x] The lesson type has a date (ISO day); the content validator reports
      every lesson without one
- [x] The skill reads the date from the first line of homework.md, in a
      format the notes file states, and stops to ask when the line is missing or
      unparsable rather than guessing
- [x] The four prep lessons carry dates taken from the commits that added
      them, and the ticket's report lists them so you can correct any
- [x] Each prep lesson's homework.md carries its date line, so the sources
      and the content agree
- [x] `npm run check` is green

## Answer

Resolved 2026-10-20 on branch `semester-courses` (uncommitted). `Lesson.date` (ISO day) is required; the validator reports an invalid or missing one. The first line of each homework.md is `תאריך: YYYY-MM-DD`; the skill copies it and stops to ask when it is missing or unparsable. Prep lessons: L1 2026-10-09, L2 2026-10-09 (the content commit is 2026-10-10; the PDF arrived 2026-10-09), L3 2026-10-14, L4 2026-10-18.

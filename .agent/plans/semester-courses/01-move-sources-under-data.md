# 01 — Move sources under data/

Status: resolved
Type: prefactor
Blocked by: none

**What to build:** the prep course's source material (lesson folders, the two
booklets, the help sheet) lives under the prep course's data folder, the
calendar lives in the schedule folder, and the app still opens every PDF.

**Parent:** `map.md` in this folder.

**Blocked by:** None — can start immediately.

## Acceptance criteria

- [x] The lesson folders, booklets and help sheet sit under `data/mechina/` in
      `lessons/`, `exercises/` and `help sheets/`; the old top-level folders are gone
- [x] The calendar xlsx sits under `data/schedule/`
- [x] Every PDF link in the content (lesson slides, exercise groups, help
      sheets) points at the new location, and each opens from the running app at
      the right page
- [x] The add-lesson skill and CLAUDE.md name the new locations
- [x] `npm run check` is green and the validator reports nothing new

## Answer

Resolved 2026-10-20 on branch `semester-courses` (uncommitted). Sources sit under `data/mechina/{lessons,exercises,help sheets}/` and the calendar under `data/schedule/`. Every `pdf` path in the content, the lesson-file header comments, the skill and CLAUDE.md name the new locations; every PDF was fetched from the running dev server (200, application/pdf).

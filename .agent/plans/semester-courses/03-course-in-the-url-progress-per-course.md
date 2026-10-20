# 03 — Course in the URL, progress per course

Status: resolved
Type: feature
Blocked by: 02

**What to build:** every URL names its course first, and each course's
progress is saved in its own file. The prep course's existing progress file
becomes its per-course file without losing a tick.

**Parent:** `map.md` in this folder.

**Blocked by:** 02.

## Acceptance criteria

- [x] Lesson and exercise URLs carry the course slug as their first segment;
      the bare root still lands where the student is up to in the prep course
      (the home comes in 04)
- [x] An old course-less URL opens the same place under the prep course
- [x] A URL naming an unknown course shows the not-found page
- [x] Progress is read and written per course, under a `progress/` folder
      named by slug; the folder is gitignored
- [x] On first run the existing root progress file is moved into the folder
      as the prep course's file; every done exercise, read solution, studied
      section, fold and the mode survive
- [x] A refresh on a prep course exercise comes back to it, and a tick made
      there is on disk in the prep course's file
- [x] Route and progress-API tests cover the course segment and the
      per-course file; `npm run check` is green

## Answer

Resolved 2026-10-20 on branch `semester-courses` (uncommitted). URLs are `/<slug>`, `/<slug>/lesson/:n/content/:s?`, `/<slug>/lesson/:n/exercise/:ex`, `/<slug>/extra/exercise/:ex`; `parsePlace` returns home / course (+ optional route) / redirect / null. Old `/lesson/…` and `/extra/…` URLs redirect under `mechina` (`LEGACY_COURSE`). Progress is served at `/api/progress/<slug>` from `progress/<slug>.json` (folder gitignored); `migrateRootProgress` moves the old root `progress.json` to `progress/mechina.json` once, on dev-server start, and the user's file was migrated with every tick intact.

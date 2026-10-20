# 05 — Generic add-lesson skill

Status: resolved
Type: feature
Blocked by: 02

**What to build:** the add-lesson skill works for any course. You name the
course when you run it, and the course's own conventions (teacher, booklets
and how they are named in homework.md, id blocks, page-number quirks) come
from a notes file kept in that course's content folder, not from the skill.

**Parent:** `map.md` in this folder.

**Blocked by:** 02.

## Acceptance criteria

- [x] The skill takes the course slug as its first argument and refuses, naming
      the registered courses, when it is missing or unknown
- [x] Each course's content folder holds a notes file; the prep course's
      names its booklets, their content files, the page offset and the id blocks,
      moved out of the skill text
- [x] The skill's steps (find what is new, read, write, solve, check, report)
      read as course-neutral and point at the course's data folder and notes file
- [x] A new course with no notes file yet gets one scaffolded by the skill on
      first run, with the fields to fill
- [x] CLAUDE.md describes the per-course layout and the invocation
- [x] Running the skill on `mechina` with nothing new reports nothing new

## Answer

Resolved 2026-10-20 on branch `semester-courses` (uncommitted). The skill takes the slug first and refuses, naming the registered courses, when it is missing or unknown; a course's conventions live in `src/content/<slug>/NOTES.md`, scaffolded by the skill on first run. `src/content/mechina/NOTES.md` holds the booklets, their content files, the page offsets, the id blocks and the date-line format. CLAUDE.md describes the per-course layout and `/add-lesson <course> …`.

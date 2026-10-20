# 04 — Home with a card per course

Status: resolved
Type: feature
Blocked by: 03

**What to build:** the root is a home page with one card per course. Each card
shows the course's Hebrew title, its code and its progress ring. Clicking a
card enters the course where the student is up to, and the course view has a
way back to the home. The three new courses exist as empty courses so four
cards show.

**Parent:** `map.md` in this folder.

**Blocked by:** 03.

## Acceptance criteria

- [x] `infi-1`, `bdida-1` and `intro-ds` are registered with their Hebrew
      titles and codes and no lessons yet
- [x] The root shows four cards in a fixed order you choose once, each with
      title, code and ring; the prep course's ring matches its current value
- [x] Clicking a card goes to that course's landing route; the course's bare
      URL does the same
- [x] An empty course opens on a page saying there are no lessons yet, with
      the way back home; nothing crashes on an empty course anywhere
- [x] The sidebar or top bar of a course offers a way back to the home
- [x] The home works at phone width and in both themes
- [x] `npm run check` is green

## Answer

Resolved 2026-10-20 on branch `semester-courses` (uncommitted). `infi-1`, `bdida-1` and `intro-ds` are registered as empty courses; the home order is infi-1, bdida-1, intro-ds, mechina. `Home.tsx` shows a card per course (title, code, ring, path count); a card links to `courseUrl(course)`, which lands wherever the student is up to, or on `EmptyCourse` when the course has nothing yet. The sidebar's brand row carries a home icon; not-found and empty pages link home too. Cards collapse to one column under 600px; both themes checked in the browser.

# 07 — Homework state on the cards

Status: resolved
Type: feature
Blocked by: 04, 06

**What to build:** each course card says how the latest homework stands and
flags overdue homework. The latest homework is the one assigned by the most
recently dated lesson. Homework assigned by a lesson given before the current
week (Sunday to Saturday) that is not fully done is overdue.

**Parent:** `map.md` in this folder.

**Blocked by:** 04, 06.

## Acceptance criteria

- [x] A card shows "done of total" for the latest lesson's homework, naming
      the lesson; a course with no homework shows nothing for it
- [x] Unfinished homework from lessons given before this week is flagged on
      the card, with the count of such lessons
- [x] The domain functions for latest homework and overdue homework are unit
      tested with a fixture of dated lessons and a fixed "today"
- [x] The prep course's card reflects its real progress file
- [x] `npm run check` is green

## Answer

Resolved 2026-10-20 on branch `semester-courses` (uncommitted). `latestHomework` (the homework of the most recently dated lesson that assigned any, counted over every group whose `homework` is that lesson) and `overdueHomework` (lessons dated before this week's Sunday whose homework is not fully done, oldest first) in `src/domain/course.ts`, unit tested with dated fixture lessons and a fixed today. The card shows "שיעורי בית · שיעור n: done מתוך total" and an orange flag with the count of overdue lessons.

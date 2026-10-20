# 08 — Done since Sunday

Status: resolved
Type: feature
Blocked by: 04

**What to build:** progress records when each exercise was completed and each
section studied, and each course card shows how many were done since the
start of this week (Sunday). Progress saved before this ticket loads as
undated and counts toward nothing weekly.

**Parent:** `map.md` in this folder.

**Blocked by:** 04.

## Acceptance criteria

- [x] Completing an exercise or studying a section records the moment;
      un-completing clears it
- [x] An older progress file loads unchanged in meaning: every tick is still a
      tick, with no date
- [x] The progress validator accepts both shapes and the API rejects a
      malformed date
- [x] Each card shows the count of exercises and sections done since Sunday
- [x] The week boundary is unit tested around a Saturday-to-Sunday turn
- [x] `npm run check` is green

## Answer

Resolved 2026-10-20 on branch `semester-courses` (uncommitted). `done` and `sections` hold a `Tick`: an ISO string for when the item was ticked, `true` for an older undated tick, `false` for undone. The API accepts both shapes and rejects a malformed date. `src/domain/week.ts` has `weekStart` (most recent Sunday, local midnight) and `doneSince` / `doneThisWeek`; the week boundary is tested around the Saturday-to-Sunday turn. The card shows "השבוע: n תרגילים · m נושאים" when anything was done this week.

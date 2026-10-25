# Private DDIA course (prototype)

Status: ready-for-human
Branch: `prototype/ddia-course` (worktree `.claude/worktrees/ddia`), uncommitted; the content itself is gitignored and lives only on this machine.

## The question

Can the Hebrew math study app host an English, self-authored systems course (Designing Data-Intensive Applications, 2nd ed.)
whose exercises read numbers off invented metrics charts ("fake dashboards"), with the existing content model, so that one
app carries both the university courses and private study?

## The answer: yes, with four small additions to the core

| Addition | Where | Why |
|---|---|---|
| Private courses found by folder, gitignored | `src/content/index.ts` (`import.meta.glob('./private/*/course.ts')`), `.gitignore` (`src/content/private/`, `data/private/`) | nothing tracked names the course; classmates' clones never see it |
| `Course.private` | `types.ts`, `tests/frozen-ids.test.ts`, `scripts/freeze-ids.mjs` | no clone keeps progress for it, so its ids are not frozen |
| `Course.lang: 'en'` | `types.ts`, `CourseView.tsx` (`dir="ltr"`), `styles.css` (`[dir=ltr] .c-prob`) | an English course lays out left-to-right; the app's chrome stays Hebrew, which was acceptable |
| `Graph.axes` | `types.ts`, `Graph.tsx`, `styles.css` | a metrics chart names its axes and lets y take its own scale (24 hours against 600 MB/s); a math drawing keeps the square scale |
| `\$` inside math | `src/domain/math.ts`, `tests/math.test.ts` | the course talks money; the splitter treated `\$` as a delimiter |

What did not need changing: lessons, sections, techniques, exercises, solutions with cited steps, the help sheet, progress,
the sidebar path. The chart helpers (`step`, `piecewise`, `level`, `metric`) live in the course's own `_shared.ts`, not in core.

## What was built

`src/content/private/ddia/` (gitignored): 16 lessons, 212 sections, 207 techniques, 193 exercises and 180 charts; every quantitative exercise with a chart whose numbers the
solution computes from the same array that draws it.

- L1 (self-authored): units, bits, seconds in a day, volume as area under a rate, Little's law, backlogs, utilization,
  S3 pricing, nines, the estimate template. 22 techniques the whole course cites.
- L2 (self-authored): the design clinic for the work problem, decoupling a transfer through S3: inventory from dashboards,
  batch window vs object size and count, lag budget, producer memory and outage policy, keys and S3 limits, consumer
  sizing and recovery, S3 events vs listing, retention and lifecycle, cost by line with sensitivities, failure modes,
  the five panels, the one-page design. 14 exercises on a second scenario.
- L3–L16: chapters 1–14 of the book, written by parallel subagents from the EPUB text (`data/private/ddia/chapters/`),
  each with 12–14 sections, 12 techniques, 8–12 exercises and 6–16 charts; solutions cite only L1 and their own lesson.
- `help.ts`: units, time, queueing, latency numbers, S3 limits and prices, queue limits, the method.
- `BRIEF.md` (how a chapter lesson is written) and `check.mjs` (validates one lesson before it is registered) stay in the
  folder for later rewrites.

## Open points for the human

- Merge: the core changes are in the branch; the private folders are gitignored, so after merging they must be copied to
  the main checkout (`src/content/private/`, `data/private/`), or the worktree kept. Remove the worktree after merging
  (vitest otherwise counts its tests twice).
- The app's chrome (שיעור, תרגיל, buttons) is Hebrew inside an English course. Fine for a private course; a `lang`-keyed
  string table would be the fix if it grates.
- The group's "exercise N in the source ↗" link points at page 1 of the book PDF for self-authored exercises.
- Lesson dates are a weekly plan from 2026-10-24; nothing is `homework`.

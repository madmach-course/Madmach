# 02 — A course has an identity

Status: resolved
Type: prefactor
Blocked by: 01

**What to build:** a course is a value with a slug, a Hebrew title and a
university code (none for the prep course), the prep course's typed content
lives in its own content folder, and a registry lists the courses. The UI reads
its course from the registry instead of importing a singleton. Nothing changes
on screen.

**Parent:** `map.md` in this folder.

**Blocked by:** 01.

## Acceptance criteria

- [x] The course type carries slug, Hebrew title and optional code; the prep
      course is `mechina` with its title
- [x] The prep course's lessons, exercises and help content live under a
      per-course content folder, with the id-block notes kept
- [x] A registry exposes the list of courses and a lookup by slug; it holds
      only the prep course for now
- [x] No UI module imports the prep course directly; lookups (lesson by id,
      exercise by id, refs) are built per course
- [x] The validator runs over every course in the registry
- [x] The app looks and behaves exactly as before; `npm run check` is green

## Answer

Resolved 2026-10-20 on branch `semester-courses` (uncommitted). `Course` extends `CourseInfo { slug, title, code? }`; the prep course is `mechina` / "סדנת רענון במתמטיקה" in `src/content/mechina/` (course.ts, help.ts, lessons/, exercises/ with the id-block notes kept). `src/content/index.ts` is the registry (`courses`, `courseBySlug`). `src/ui/index.ts` builds lookups per course (`lookups(course)`), every component takes `course` as a prop, and the validator test runs over every registered course.

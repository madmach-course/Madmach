---
name: add-lesson
description: Turn a course's new lesson folder (material PDFs plus homework.md), exercise booklet or help-sheet PDF into the study app's typed content, with the teacher's homework marked and solutions written in the teacher's methods. Usage - /add-lesson <course> [what].
disable-model-invocation: true
---

The app (`npm run dev`) shows content from `src/content/<slug>/`, typed by `src/content/types.ts`. Read that file first. Its comments define every field, the text format (HTML where `$…$` is inline math and `$$…$$` is display math) and the id scheme.

Five rules hold across every step:

- **Ids are permanent.** `progress/<slug>.json` stores completed exercises and read solutions by id. Never rename, reuse or delete an id: other students' clones carry progress keyed by it, and what they have completed is unknowable here. Each exercise file owns an id block (the notes file says which); new ids continue that block (`E14`, `E203`, `G21`, `L3.s4`, …). Every pushed id is listed in `src/content/frozen-ids.json` with what it stands for; `npm run freeze-ids` adds new ids to the list and refuses to drop any. The one hand edit allowed there is correcting an entry's page or printed number when the item itself is unchanged; report it. Solution ids are the exercise id plus a letter: `g` for the generic solution, `a`, `b`, … for lesson-based ones.
- **Solutions are only ever added.** A better or newer method becomes a new solution next to the old one, because the student may already have read the old one. The one edit allowed in place is fixing an outright mistake, such as a wrong sign or a wrong answer. Report every such fix.
- **Content is in Hebrew**, matching the teacher's terms, with math in LaTeX inside `$…$`.
- **Only the teacher's homework goes in.** Each lesson folder's `homework.md` names the booklet chapters and pages the teacher assigned. Exercises from those pages are added, every one of them, and nothing else from the booklets. The one exception is the practice the lesson material itself sets (step 3): it goes in as in-lesson exercises, never as homework.
- **The lesson alternates reading and practice, and never gives an answer away.** Each section ends with the exercises it makes solvable (`practice`), and no section, stem or earlier part prints the answer to anything the student will be asked. Bdida 1 lesson 4 is the worked model: `src/content/bdida-1/lessons/L4.ts` with `exercises/lecture4.ts`.

## 0. The course

The first argument is the course slug; the second, optional, is the lesson folder or PDF to ingest. Read `src/content/index.ts`: the slugs of the `courses` it registers are the only valid ones. With no slug, or one that is not registered, stop and name the registered slugs.

The course's conventions live in `src/content/<slug>/NOTES.md`: teacher, lesson-folder naming, the date-line format, the booklets as homework.md spells them with the PDF and the content file each maps to, page offsets, id blocks, the help sheet, quirks. Read it before anything else.

When the course has no notes file yet, scaffold it from the template below, say so, and stop: the user fills it before any ingesting. Nothing from `data/<slug>/` is read on that run.

```markdown
# <slug> — notes for `/add-lesson <slug>`

## Teacher
<name, as `teacher` on every lesson>

## Lesson folders
`data/<slug>/lessons/lesson N/`. <PDF naming; which file is the authority on the math, which is for wording only>
`homework.md` first line: `תאריך: YYYY-MM-DD` (the day the lesson was given), then a blank line, then the homework in the teacher's words.

## Booklets
| homework.md name | PDF under `data/<slug>/exercises/` | Content file |
|---|---|---|
<one row per booklet>
**Page offsets.** <printed page vs PDF page, per booklet or chapter range>
**Pages with nothing to ingest.** <tables, explanations, answer pages>

## Id blocks
<which file owns which E/G thousand-block; where the list lives>
Pushed ids are frozen: `npm run freeze-ids` after adding content; `src/content/frozen-ids.json` is edited by hand only to correct an entry's page or number.

## Help sheet
<PDF → content file; where it is listed>

## Quirks
<deferrals, exam format, anything the teacher does that a step must know>
```

Done when the slug is registered and the notes file is read, or the run has stopped with the slugs or the scaffold.

## 1. Find what is new

With a second argument, it is the lesson folder or PDF to ingest. Without one, compare `data/<slug>/lessons/`, `data/<slug>/exercises/` and `data/<slug>/help sheets/` against `src/content/<slug>/course.ts`, the files under `src/content/<slug>/lessons/` and the exercise files the notes file maps each booklet to.

A lesson is a folder `data/<slug>/lessons/lesson N/` holding the material PDFs and `homework.md`. Its first line is the lesson's date in the format the notes file states; the rest is the teacher's homework in their words: booklet name, chapter, printed pages, and what to skip or defer. The booklets are in `data/<slug>/exercises/`, named in homework.md as the notes file's table spells them; the table gives each one's PDF and content file, and the notes give the printed-to-PDF page offset.

A source is new if no content file comes from it. It is partial if its content file covers only part of what the homework assigns. A homework page is covered when every exercise printed on it has an entry; a page the notes list as having nothing to ingest, or that the teacher deferred, counts as covered and is named as such.

Done when every new or partial source is named, with its kind (lesson, exercises or help sheet), and every homework page not yet covered is listed with its PDF page. When nothing is new or partial, report that and stop.

## 2. Read every page

For each page run `pdftotext -layout -f N -l N "<pdf>" -`, and also look at the page itself with the Read tool (`pages`). The text layer scrambles right-to-left math and drops drawings, so the image is the authority on the math, and the text is for copying Hebrew wording.

Done when every page of the source has been read both ways.

## 3. Write the content

**Lesson** → `src/content/<slug>/lessons/L<n>.ts`, then add it to `src/content/<slug>/course.ts`. The PDFs stay in the lesson folder, where the dev server serves them, and `pdf` is the slides' path from the repo root (`/data/<slug>/lessons/lesson 3/<file>.pdf`).
- `date`: the first line of `homework.md`, parsed in the notes file's format, as an ISO day (`2026-10-14`). When the line is missing or does not parse, stop and ask for the date; a guessed date is a wrong date.
- Write `sections` faithfully, in the order taught, one per heading or worked example, each with its PDF `page`. Re-author for readability, but keep the teacher's wording, examples and order.
- **Split every section into takeaway and body** (markup in `types.ts`; worked model: infi 1, `lessons/L5.ts`), so the student sees at a glance what to remember and what only supports it.
  - `takeaway`: what the student leaves with, one named statement each: definitions, theorems, claims, rules, the conditions and warnings that limit them, and the "how to use it" recipe.
  - `body`: everything that supports it, in the teacher's order, each piece under an `<h4>` naming it and what it belongs to ("הוכחת משפט 3", "דוגמה לחוד"): motivation, proofs, examples, counterexamples, and all the drawings. An opening example that leads to a definition goes here too.
  - A statement and its proof or example part ways even when the source gives them in one sentence. A section that only works examples states in its takeaway the method they show.
- **`graphs` on every section that talks about a function.** Two sources, both required:
  - every drawing the teacher made on its pages (a curve to show "rising / falling", a parabola to decide "between / outside", the number line the conditions are stacked on, a theorem's picture);
  - every example whose point can be seen on a graph, drawn or not in the source: a limit (one- or two-sided, infinite, at infinity), an asymptote, a discontinuity, a hole, a domain, a derivative or a tangent, and a definition's own $\varepsilon$, $\delta$, $M$ or $N$ worked on numbers.

  One graph per example, right under it: split a list or a line of several examples into paragraphs, each with its own `<graph/>` (the n-th marker shows the n-th graph; the validator reports a mismatch). A purely algebraic step, a proof with no picture, or a course with no functions needs none. Worked model: infi 1, `lessons/L4.ts`.
  The `Graph` shape is in `types.ts`: `vlines` for a vertical asymptote or an $N$, `lines` for a horizontal one, an `open` point for a hole or an end that is not taken, `stretch` when the curve is much taller or flatter than it is wide. Where the function jumps, make `f` return NaN at the jump and put the values there as points, or the drawing joins the two sides. Put a label on the clear side: below a rising curve, above a falling one. Look at every new graph in the app (step 5).
- Write `techniques`: each simple method the teacher teaches, as a short rule anchored to the section that teaches it. They are what solutions cite, so name each one as the student would recall it (`"שורשים + איבר מוביל"`).
- **Practice the material sets** (a slide's "תרגיל N", "תרגול", a past-exam question "שאלה מבחינה", multiple choice), done in class and not assigned, goes in as **in-lesson exercises**: groups with `lesson` and no `homework`, in the file and id block the notes file gives for a lesson's own practice (when it gives none, add that convention to the notes first). Where the material leaves out an answer (an MC's letter, usually), work it out and check it (step 4). When the practice is an assigned exercise, or only its unassigned parts were done in class, the assigned parts stay in the booklet's file as homework and only the rest are in-lesson.
- **No section gives an answer away.** A section that works an exercise the app asks (homework or in-lesson) keeps the method: the steps, the construction, what to look for. When the teacher shows the method only by working that exercise, show it on an example nobody assigned, marked "(לא מהשקפים)", and point to the exercise below. A review section that repeats an earlier lesson does not repeat its answers either.
- **`practice` on every section**: every exercise of the lesson, and every exercise the lesson's homework assigns (also those whose group sits under an earlier lesson), listed under the first section after which the student can solve it, once per lesson, in the order of their printed numbers. A review section practises the homework that needs only earlier lessons. When done, no exercise of the lesson or of its homework is left unlisted.
- **Every exercise inside a lesson opens to its full solution.** The student can reveal the answer and then the whole worked solution right there, under the exercise. That comes from `practice`, so an exercise set to the student is always an exercise entry with a complete solution (step 4) listed there; never write one as plain text in `body` or `takeaway`, with no solution or only a final answer.
- **Teach what the homework asks.** When an assigned exercise needs a notion neither the material nor the booklet's text teaches (Bdida 1 lesson 4: the truth set $T_P$), define it in the section where it fits, say it is not in the slides, give it a technique, and note it in the course's notes file.
- **Explain a list of rules the material only states** (inference rules, identities, laws): for each rule, its full name, what it says in plain words, and an example; then a closing paragraph on where in the exercises each rule is used. Use `<table class="rules">`, as in Bdida 1 `L4.s11`: one row per rule, the name with a `<div class="full">` under it, and each explanation in a `<div class="say">`.

**Techniques sheet** ("דף טכניקות"), for a course that has `src/content/<slug>/sheet/` (types `Sheet`, `Idea`, `MapRow` in `types.ts`). It is not a procedure per exercise. It has two layers:
- **Ideas** (`sheet/families/<family>.ts`): a move that recurs across kinds of question and lessons ("bound each factor: numerator from above, denominator from below", "a root gives the factor $x-a$"). Each idea has `why` (the principle, so it carries over to a question not seen before), `steps` only when it is a standard procedure, one `example` worked in full, and 2–3 `more` that show only the key move, each from a different kind of question. Examples are book exercises that were not assigned, verified like any answer (step 4), with a `graph` wherever a drawing is part of it.
- **The map** (`sheet/map.ts`), grouped by topic: one row per kind of question the homework asks. Each row has its wording (`ask`), the ideas in the order the solution uses them, and its single most common trap (`pitfall`).

For a new lesson, update the sheet before adding to it:
- A question the new lesson's homework asks gets a map row.
- For each move its solutions use, first look for an existing idea, in any family. Where one fits, add a short example from the new lesson to it (keep 2–3: replace the weakest). Only a move no idea covers becomes a new idea, in the family it belongs to, after that family's earlier-lesson ideas; a move that fits no family starts a new one.
- A topic taught only in the tutorial is covered the same way.

Every lesson-based solution names its ideas in `sheet/tags.ts`: 1–3 ideas, the main one first, keyed by solution id. A generic solution names none. The sheet's ids (`I.<slug>`) are not frozen.

**Glossary** ("מילון"), for a course that has `src/content/<slug>/glossary.ts` (types `Glossary`, `GlossarySection`, `GlossaryTerm` in `types.ts`): every term the course has used, in plain words, so the student can read a recipe row or a solution without remembering the names. Every new lesson adds the terms it introduced (a name, a symbol, a kind of question, a method), each in its world's section after the earlier lessons' terms, with `lesson` set to it: `term` as the teacher says it, `sym` when it has notation, `what` in one or two plain sentences, and an `example` wherever one makes it concrete. A term that a later lesson only extends is edited, not repeated. New help-sheet laws are not copied: a `laws` section shows the help entries themselves, and lists in `key` the ones the recipe uses, with when to use each. The validator refuses a lesson with no term.

**Recipe** ("מתכון"), for a course that has `src/content/<slug>/recipe.ts` (types `Recipe`, `RecipeRow`): which way to solve a kind of question, as stages of rows. A new lesson's "prove or refute" groups go into the row whose `groups` lists that kind of question (the course's notes name it), and a new method gets a row whose `techniques` are the lesson techniques it rests on. Change an existing row rather than adding one beside it.

**Exercises** → the booklet's content file from the notes (the course's `exercises/index.ts` concatenates them). Group by the booklet's own topic headings, one group per heading and page. Set `pdf` to the PDF's path, keep the printed exercise number in `num`, and put the PDF page in `page`. Set `homework` to the lesson whose `homework.md` assigned the group. A question stem shared by several parts states only what the booklet states, never the result of an earlier part (that is the earlier part's answer). Put each group under the lesson whose techniques it needs; a homework group on a topic no lesson teaches (review pages) goes under the lesson that assigned it, with a generic solution (`kind: 'generic'`). A topic nobody assigned and no lesson has taught goes in a group with `lesson: null` (the "ללא שיעור" folder) and gets a generic solution.

**Help sheet** → `src/content/<slug>/help.ts`, one entry per formula with an `H.<slug>` id and its raw TeX. Add the PDF's path to `helpPdfs` in `course.ts`.

Done when every exercise, section and formula in the source has its content entry, and the lesson carries its date.

## 4. Solve in the teacher's methods

Every exercise needs at least one solution with all of these:
- `answer`
- `steps`: each step names the techniques and help-sheet entries it uses in `refs`, and adds a `why` wherever the step isn't obvious
- `math`: the same solution as bare math, one line per row, as written on paper
- `graph`, wherever a drawing is part of the method, not only when the exercise asks for a sketch ("שרטטו"): the number line an inequality answer is read off, the parabola or curve the teacher draws to decide "between / outside" or a direction, a sketch asked for. The drawing, in the `Graph` shape from `types.ts`. A plane has `y`, a number line does not. Choose a window that shows every named point, and put each label on the side clear of the curve. An exercise whose PDF page itself shows a drawing gets the `graph` on the exercise instead, under the problem.

A lesson-based solution (`kind: 'L<n>'`) uses only techniques from lessons up to and including `n`, and follows the teacher's simple method over a textbook one. An exercise practised in a section is solved with what is taught up to that section: where the official solution uses a technique taught later in the lesson, solve it with the earlier one and give the later way in that step's `why` ("בהמשך השיעור … כך פותר הפתרון הרשמי"). The answer states what was asked, and no form the student has not been taught yet.

**After a new lesson, re-solve.** Go through every existing exercise of the course, including the folder. Wherever the new lesson's techniques give the teacher's way to solve it, add a new solution with `kind` and `addedAfter` both set to the new lesson. The app shows it as unread. If the exercise was in the folder, move it into a group under that lesson and keep its id.

Verify every answer independently before writing it: substitute a point from each interval of the answer and one point from outside it, and check the boundary points. Where a booklet prints answers (the notes say which pages), compare with them, and when they disagree, re-check and report which one is wrong. Done when every exercise touched has a solution whose answer you checked.

## 5. Check and look

Run `npm run freeze-ids`, then `npm run check`. The frozen-ids test (`tests/frozen-ids.test.ts`) reports an id that was removed or now stands for a different item: a mistake to undo, unless the item is the same and only its page or printed number was corrected, in which case fix that entry and report it. The validator (`src/domain/validate.ts`, run by `tests/validate.test.ts`) reports an undated lesson, dangling refs, math KaTeX cannot render, a lesson solution using a later lesson's technique, a lesson-based solution in the folder, missing labels, answers, steps or math lines, duplicate ids, and graph curves, points, lines or marks that fall outside their window; a section's `practice` naming an exercise that does not exist, belongs to a later lesson or none, repeats in the lesson, or whose every solution needs a technique taught after that section; for the techniques sheet, a lesson-based solution with no ideas in `tags`, a tag or map row naming an unknown idea or one that starts in a later lesson, an idea no map row leads to, ideas out of lesson order in a family, a short example from before its idea's lesson, and math in a title. Fix everything it reports.

Then run the app, open the course and the new lesson (every section's "מה לוקחים מכאן" card, every graph, the practice boxes, and one with an in-lesson exercise), plus one solution in each view ("עם הסברים" and "מתמטיקה בלבד"), the sheet (`/<slug>/sheet`): the new map rows, and an idea that was added or got a new example; and the glossary (`/<slug>/glossary`) with the new lesson's terms. Done when the check is green and both render.

## 6. Report

List what was added: lessons with their dates and sections, which section practises which exercises, the in-lesson exercises (and the answers worked out because the material omits them), notions the homework needs that the lesson had to define, techniques, the sheet's new map rows and ideas (and which existing ideas got an example), the glossary's new terms, recipe rows added or changed, exercise groups (with the lesson that assigned each as homework), new solutions (marking which ones were added after an earlier lesson), every exercise moved out of the folder, every exercise removed, every homework page still uncovered and why (deferred, nothing to ingest, or missing), and anything learned about the course that belongs in its notes file, added there.

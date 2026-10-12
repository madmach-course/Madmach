---
name: add-lesson
description: Turn a new lesson, exercises or help-sheet PDF into the study app's typed content, with solutions written in the teacher's methods.
disable-model-invocation: true
---

The app (`npm run dev`) shows content from `src/content/`, typed by `src/content/types.ts`. Read that file first. Its comments define every field, the text format (HTML where `$…$` is inline math and `$$…$$` is display math) and the id scheme.

Two rules hold across every step:

- **Ids are permanent.** `progress.json` stores completed exercises and read solutions by id. Never rename, reuse or delete an existing id. New ids continue the existing sequence (`E14`, `G7`, `L3.s4`, …). Solution ids are the exercise id plus a letter: `g` for the generic solution, `a`, `b`, … for lesson-based ones.
- **Solutions are only ever added.** A better or newer method becomes a new solution next to the old one, because the student may already have read the old one. The one edit allowed in place is fixing an outright mistake, such as a wrong sign or a wrong answer. Report every such fix.
- **Content is in Hebrew**, matching the teacher's terms, with math in LaTeX inside `$…$`.

## 1. Find what is new

With an argument, it is the PDF to ingest. Without one, compare `lessons/`, `exercises/` and `help sheets/` against `src/content/course.ts` and the lesson files. A source is new if no content file comes from it. It is partial if its content file covers only part of it: `L2` and `exercises.ts` started out partial.

Done when every new or partial source is named, with its kind (lesson, exercises or help sheet).

## 2. Read every page

For each page run `pdftotext -layout -f N -l N "<pdf>" -`, and also look at the page itself with the Read tool (`pages`). The text layer scrambles right-to-left math and drops drawings, so the image is the authority on the math, and the text is for copying Hebrew wording.

Done when every page of the source has been read both ways.

## 3. Write the content

**Lesson** → `src/content/lessons/L<n>.ts`, then add it to `course.ts`. The PDF stays in `lessons/`, where the dev server serves it, and `pdf` is its path from the repo root (`/lessons/lesson 3.pdf`).
- Write `sections` faithfully, in the order taught, one per heading or worked example, each with its PDF `page`. Re-author for readability, but keep the teacher's wording, examples and order.
- Write `techniques`: each simple method the teacher teaches, as a short rule anchored to the section that teaches it. They are what solutions cite, so name each one as the student would recall it (`"שורשים + איבר מוביל"`).

**Exercises** → `src/content/exercises.ts`. Group by the PDF's own topic headings. Set `pdf` to the PDF's path, keep the printed exercise number in `num`, and put the PDF page in `page`. Put each group under the lesson whose techniques it needs. A topic no lesson has taught yet goes in a group with `lesson: null` (the "ללא שיעור" folder) and gets a generic solution (`kind: 'generic'`).

**Help sheet** → `src/content/help.ts`, one entry per formula with an `H.<slug>` id and its raw TeX. Add the PDF's path to `helpPdfs` in `course.ts`.

Done when every exercise, section and formula in the source has its content entry.

## 4. Solve in the teacher's methods

Every exercise needs at least one solution with all of these:
- `answer`
- `steps`: each step names the techniques and help-sheet entries it uses in `refs`, and adds a `why` wherever the step isn't obvious
- `math`: the same solution as bare math, one line per row, as written on paper
- `graph`, when the exercise asks for a sketch ("שרטטו") or to mark on the number line: the drawing, in the `Graph` shape from `types.ts`. A plane has `y`, a number line does not. Choose a window that shows every named point, and put each label on the side clear of the curve. An exercise whose PDF page itself shows a drawing gets the `graph` on the exercise instead, under the problem.

A lesson-based solution (`kind: 'L<n>'`) uses only techniques from lessons up to and including `n`, and follows the teacher's simple method over a textbook one.

**After a new lesson, re-solve.** Go through every existing exercise, including the folder. Wherever the new lesson's techniques give the teacher's way to solve it, add a new solution with `kind` and `addedAfter` both set to the new lesson. The app shows it as unread. If the exercise was in the folder, move it into a group under that lesson and keep its id.

Verify every answer independently before writing it: substitute a point from each interval of the answer and one point from outside it, and check the boundary points. Done when every exercise touched has a solution whose answer you checked.

## 5. Check and look

Run `npm run check`. The validator (`src/domain/validate.ts`, run by `tests/validate.test.ts`) reports dangling refs, math KaTeX cannot render, a lesson solution using a later lesson's technique, a lesson-based solution in the folder, missing labels, answers, steps or math lines, duplicate ids, and graph curves, points, lines or marks that fall outside their window. Fix everything it reports.

Then run the app and open the new lesson, plus one solution in each view ("עם הסברים" and "מתמטיקה בלבד"). Done when the check is green and both render.

## 6. Report

List what was added: lessons and sections, techniques, exercise groups, new solutions (marking which ones were added after an earlier lesson), and every exercise moved out of the folder.

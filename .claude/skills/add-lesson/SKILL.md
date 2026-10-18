---
name: add-lesson
description: Turn a new lesson folder (material PDFs plus homework.md), an exercise booklet or a help-sheet PDF into the study app's typed content, with the teacher's homework marked and solutions written in the teacher's methods.
disable-model-invocation: true
---

The app (`npm run dev`) shows content from `src/content/`, typed by `src/content/types.ts`. Read that file first. Its comments define every field, the text format (HTML where `$…$` is inline math and `$$…$$` is display math) and the id scheme.

Two rules hold across every step:

- **Ids are permanent.** `progress.json` stores completed exercises and read solutions by id. Never rename or reuse an id, and never delete one that `progress.json` refers to. An exercise that is not the teacher's homework and is not completed may be removed. Each exercise file owns an id block (its header says which); new ids continue that block (`E14`, `E203`, `G21`, `L3.s4`, …). Solution ids are the exercise id plus a letter: `g` for the generic solution, `a`, `b`, … for lesson-based ones.
- **Solutions are only ever added.** A better or newer method becomes a new solution next to the old one, because the student may already have read the old one. The one edit allowed in place is fixing an outright mistake, such as a wrong sign or a wrong answer. Report every such fix.
- **Content is in Hebrew**, matching the teacher's terms, with math in LaTeX inside `$…$`.
- **Only the teacher's homework goes in.** Each lesson folder's `homework.md` names the booklet chapters and pages the teacher assigned. Exercises from those pages are added, every one of them, and nothing else from the booklets.

## 1. Find what is new

With an argument, it is the lesson folder or PDF to ingest. Without one, compare `lessons/`, `exercises/` and `help sheets/` against `src/content/course.ts`, the lesson files and `src/content/exercises/`.

A lesson is a folder `lessons/lesson N/` holding the material PDFs (the teacher's slides, sometimes also an AI transcript used for Hebrew wording only) and `homework.md`, the teacher's homework in their words: booklet name, chapter, printed pages, and what to skip or defer ("אל תפתרו עדיין אי-שיוויונים"). The booklets are in `exercises/`, named as `homework.md` names them: `חוברת מכינת אלצ` (`course exercises (חוברת מכינת אלצ).pdf`, content in `exercises/alatz.ts`) and `חוברת מכינה כללית` (`חוברת מכינה כללית.pdf`, content in `exercises/general/`, one file per topic, its printed page numbers are one more than the PDF page).

A source is new if no content file comes from it. It is partial if its content file covers only part of what the homework assigns. A homework page is covered when every exercise printed on it has an entry.

Done when every new or partial source is named, with its kind (lesson, exercises or help sheet), and every homework page not yet covered is listed with its PDF page.

## 2. Read every page

For each page run `pdftotext -layout -f N -l N "<pdf>" -`, and also look at the page itself with the Read tool (`pages`). The text layer scrambles right-to-left math and drops drawings, so the image is the authority on the math, and the text is for copying Hebrew wording.

Done when every page of the source has been read both ways.

## 3. Write the content

**Lesson** → `src/content/lessons/L<n>.ts`, then add it to `course.ts`. The PDFs stay in the lesson folder, where the dev server serves them, and `pdf` is the slides' path from the repo root (`/lessons/lesson 3/סדנת רענון 3.pdf`).
- Write `sections` faithfully, in the order taught, one per heading or worked example, each with its PDF `page`. Re-author for readability, but keep the teacher's wording, examples and order.
- `graphs` on a section, one per drawing the teacher made on its pages (a curve to show "rising / falling", a parabola to decide "between / outside", the number line the conditions are stacked on, a curve against a dashed line), in the `Graph` shape from `types.ts`. Put a `<graph/>` in the body where the drawing belongs; the n-th marker shows the n-th graph. The validator reports a mismatch.
- Write `techniques`: each simple method the teacher teaches, as a short rule anchored to the section that teaches it. They are what solutions cite, so name each one as the student would recall it (`"שורשים + איבר מוביל"`).

**Exercises** → the booklet's file under `src/content/exercises/` (`index.ts` concatenates them). Group by the booklet's own topic headings, one group per heading and page. Set `pdf` to the PDF's path, keep the printed exercise number in `num`, and put the PDF page in `page`. Set `homework` to the lesson whose `homework.md` assigned the group. Put each group under the lesson whose techniques it needs; a homework group on a topic no lesson teaches (the review pages: linear, quadratic, parametric, cubic equations) goes under the lesson that assigned it, with a generic solution (`kind: 'generic'`). A topic nobody assigned and no lesson has taught goes in a group with `lesson: null` (the "ללא שיעור" folder) and gets a generic solution.

**Help sheet** → `src/content/help.ts`, one entry per formula with an `H.<slug>` id and its raw TeX. Add the PDF's path to `helpPdfs` in `course.ts`.

Done when every exercise, section and formula in the source has its content entry.

## 4. Solve in the teacher's methods

Every exercise needs at least one solution with all of these:
- `answer`
- `steps`: each step names the techniques and help-sheet entries it uses in `refs`, and adds a `why` wherever the step isn't obvious
- `math`: the same solution as bare math, one line per row, as written on paper
- `graph`, wherever a drawing is part of the method, not only when the exercise asks for a sketch ("שרטטו"): the number line an inequality answer is read off, the parabola or curve the teacher draws to decide "between / outside" or a direction, a sketch asked for. The drawing, in the `Graph` shape from `types.ts`. A plane has `y`, a number line does not. Choose a window that shows every named point, and put each label on the side clear of the curve. An exercise whose PDF page itself shows a drawing gets the `graph` on the exercise instead, under the problem.

A lesson-based solution (`kind: 'L<n>'`) uses only techniques from lessons up to and including `n`, and follows the teacher's simple method over a textbook one.

**After a new lesson, re-solve.** Go through every existing exercise, including the folder. Wherever the new lesson's techniques give the teacher's way to solve it, add a new solution with `kind` and `addedAfter` both set to the new lesson. The app shows it as unread. If the exercise was in the folder, move it into a group under that lesson and keep its id.

Verify every answer independently before writing it: substitute a point from each interval of the answer and one point from outside it, and check the boundary points. The general booklet prints answers ("תשובות") after each topic: compare with them, and when they disagree, re-check and report which one is wrong. Done when every exercise touched has a solution whose answer you checked.

## 5. Check and look

Run `npm run check`. The validator (`src/domain/validate.ts`, run by `tests/validate.test.ts`) reports dangling refs, math KaTeX cannot render, a lesson solution using a later lesson's technique, a lesson-based solution in the folder, missing labels, answers, steps or math lines, duplicate ids, and graph curves, points, lines or marks that fall outside their window. Fix everything it reports.

Then run the app and open the new lesson, plus one solution in each view ("עם הסברים" and "מתמטיקה בלבד"). Done when the check is green and both render.

## 6. Report

List what was added: lessons and sections, techniques, exercise groups (with the lesson that assigned each as homework), new solutions (marking which ones were added after an earlier lesson), every exercise moved out of the folder, every exercise removed, and every homework page still uncovered.

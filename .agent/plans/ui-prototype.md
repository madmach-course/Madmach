# UI prototype — verdict

Status: resolved

**Question:** What should the study app look like? How do the learning path, a
re-authored lesson, an exercise (answer first, then steps, with technique and
help-sheet references), multiple solutions with read/unread state, and the help
sheet fit together?

**Answer:** Variant D, which combines A and C:

- A's sidebar holds the learning path, with one section per lesson. Its first row
  opens the full lesson, and the next rows are exercise groups. Exercises with no
  lesson yet sit in a **"ללא שיעור"** folder.
- A lesson opens as the full re-authored lesson, in the order the teacher taught
  it, with each technique marked inline. It ends with a "מתחילים לתרגל" button.
- Practice happens in C's desk, with the lesson column next to one exercise at a
  time. The help sheet is a third column that is **folded by default**. It opens
  from the top bar, or by itself when a help-sheet chip in a solution is clicked.
- Each solution shows the answer first and the steps on a second click. Every
  solution can switch between "עם הסברים" (chips with a hover preview, plus "למה?")
  and "מתמטיקה בלבד" (only the lines of math, as written on paper).
- The theme is light only, with a muted slate accent and translucent light-blue
  primary buttons. Math uses the system sans font, a little larger inside lessons.

Rejected: B (iOS-style path with stacked sheets), plus A and C on their own.

**Where:** the winner is `app/index.html` on `main`. All four variants are kept on
the `prototype/ui-variants` branch (`prototypes/ui-variants.prototype.html`).

**Still open:** the decided stack is Vite + React + TS, with progress in a JSON file
written by a dev-server plugin. `app/index.html` is a single file that keeps
progress in localStorage until it is ported.

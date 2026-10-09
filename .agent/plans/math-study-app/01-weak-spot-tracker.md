# Weak-spot tracker

Status: needs-info
Type: idea
Blocked by: none

The app currently tracks a plain ordered path: which exercises are done and which
solutions are unread. The idea is to also track **which techniques you struggle
with**, and suggest what to review or practise next.

You asked for this to be a ticket to think about later, not part of v1.

## Questions to think about

- **Signal:** what counts as struggling? Options include marking an exercise "got
  it" or "needed the solution", how often you open "למה?" on a technique, the
  time spent, or the iPad bridge checking your handwritten work
  (see `02-ipad-handwriting-bridge.md`).
- **Output:** what should the app do with it? A "review these techniques" list, a
  practice set built from exercises that use your weak techniques, or highlights
  in the lesson.
- **Data:** each solution step already lists the techniques it uses. Progress is
  meant to live in a repo JSON file, so Claude could read it and help too.

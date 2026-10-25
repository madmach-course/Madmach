/*
 * Course content model. Every text field is HTML in which `$…$` is inline math
 * and `$$…$$` is display math (KaTeX). Ids are stable: a course's progress file refers to them.
 */

export type LessonId = `L${number}`;

/** A technique (from a lesson) or a help-sheet entry, referenced from solution steps. */
export type RefId = string;

export interface Section {
  id: string; // `${lessonId}.s${n}`, in the order the teacher taught it
  page: number; // page in the lesson PDF
  title: string;
  body: string;
  /** The drawings the teacher made in this section, in order: the n-th `<graph/>` in the body shows the n-th one. */
  graphs?: Graph[];
}

export interface Technique {
  id: RefId; // `${lessonId}.${slug}`
  section: string; // id of the section that teaches it
  title: string;
  rule: string;
}

export interface Lesson {
  id: LessonId;
  n: number;
  date: string; // the day the lesson was given, ISO `YYYY-MM-DD`, from the first line of the lesson folder's homework.md
  title: string;
  teacher: string;
  subtitle: string;
  pdf: string; // path served by the dev server, e.g. "/data/mechina/lessons/lesson 1/lesson 1.pdf"
  sections: Section[];
  techniques: Technique[];
}

export interface HelpEntry {
  id: RefId; // `H.${slug}`
  title: string;
  tex: string; // raw TeX, rendered as display math
}

export interface HelpGroup {
  group: string;
  items: HelpEntry[];
}

export interface Step {
  t: string;
  refs: RefId[];
  why?: string;
}

/** Which lesson's methods a solution follows, or `generic` for a topic not yet taught. */
export type SolutionKind = LessonId | 'generic';

export interface Solution {
  id: string; // `${exerciseId}.${letter}`
  kind: SolutionKind;
  label: string;
  answer: string;
  steps: Step[];
  /** The same solution as bare math, one line per row. */
  math: string[];
  /** Set when a later lesson added this solution to an exercise that already had one; it shows as unread until marked read. */
  addedAfter?: LessonId;
  /** Set when the exercise asks for a sketch: the drawing is part of the answer. */
  graph?: Graph;
}

/*
 * Drawings. Every number is in math units; the app picks the pixel scale. Labels are raw TeX (no `$`).
 * With `y` the graph is a coordinate plane, without it a number line.
 */
export interface Graph {
  /** The visible window; the axes cross at the origin, or at the nearest edge when the origin is outside. */
  x: [number, number];
  y?: [number, number];
  /**
   * A metrics-style chart (time on x, a quantity on y): the axes are named instead of $x$, $y$, and the y axis takes its own
   * scale so that 24 hours against 600 MB/s still fits one card. Without it the plane is square-ruled, as a math drawing is.
   */
  axes?: { x: string; y: string };
  curves?: Curve[]; // plane only
  lines?: HLine[]; // plane only
  points?: Point[]; // plane only
  marks?: Mark[];
}

/** `a` and `b` tell two things apart (the two curves, the two conditions); `in` / `out` are the solution set, "between" / "outside" in the teacher's words. */
export type Tone = 'a' | 'b' | 'in' | 'out';

export interface Curve {
  f: (x: number) => number; // NaN or ±Infinity where undefined; the drawing breaks there
  label: string; // empty: no label (a helper ray whose point carries the label)
  at: number; // the x where the label sits beside the curve
  side?: 'above' | 'below'; // which side of the curve the label is on (default below)
  tone?: Tone; // default a
}

/** A horizontal reference line, e.g. the $y=5$ an inequality is compared to. */
export interface HLine {
  y: number;
  label?: string;
}

export interface Point {
  x: number;
  y: number;
  label?: string;
  side?: 'above' | 'below' | 'left' | 'right'; // where the label sits (default above); pick the side clear of the curve
  tone?: Tone; // default: the text colour
}

/**
 * A stretch of the x axis. Ends are open unless `closed`; `from` / `to` may be ±Infinity.
 * On a plane every mark lies on the axis. On a number line `in` / `out` marks lie on the axis and the others
 * stack above it, one lane each, in the order given.
 */
export interface Mark {
  from: number;
  to: number;
  label?: string;
  tone?: Tone; // default in
  closed?: boolean;
}

export interface Exercise {
  id: string; // `E${n}`
  num: string; // the number printed in the exercises PDF
  prob: string;
  /** Set when the exercise in the PDF comes with a drawing: it is shown under the problem. */
  graph?: Graph;
  sols: Solution[];
}

export interface ExerciseGroup {
  id: string; // `G${n}`
  lesson: LessonId | null; // null → the "ללא שיעור" folder
  /** The lesson whose homework.md assigned this group, when the teacher did; shown as "שיעורי בית". */
  homework?: LessonId;
  title: string;
  pdf: string; // the exercises PDF this group comes from
  page: number; // page in that PDF
  ex: Exercise[];
}

/**
 * A course the student is taking. The slug names its data folder (`data/<slug>/`), its content folder
 * (`src/content/<slug>/`), its URL segment and its progress file, so it is short, lower-case and permanent.
 */
export interface CourseInfo {
  slug: string;
  title: string; // Hebrew
  code?: string; // the university's course code; the prep course has none
  /** The language the content is written in; the course view is laid out right-to-left unless it is `en`. Default `he`. */
  lang?: 'he' | 'en';
  /** A course that lives only on this machine (`src/content/private/<slug>/`, gitignored): no classmate has it, so its ids are not frozen. */
  private?: true;
}

export interface Course extends CourseInfo {
  lessons: Lesson[];
  help: HelpGroup[];
  helpPdfs: string[]; // the help-sheet PDFs the entries come from
  groups: ExerciseGroup[];
}

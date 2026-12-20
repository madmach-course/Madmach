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
  /**
   * What the student leaves the section with: the definitions, theorems and rules alone, each in a
   * `<div class="stmt"><div class="k">name</div>…</div>`. Shown as a card above the body, together with the section's techniques;
   * the body then holds only the proofs and examples (each under an `<h4>`), and every drawing. Without it the body is shown as one piece.
   */
  takeaway?: string;
  body: string;
  /** The drawings the teacher made in this section, in order: the n-th `<graph/>` in the body shows the n-th one. */
  graphs?: Graph[];
  /**
   * Where the textbook teaches the same material, when the lesson PDF (slides) is not the textbook itself: shown
   * as a second link under the section. The slides stay the authority on what was taught; this is the fuller source.
   */
  book?: BookRef;
  /**
   * Exercises (ids) the student can already solve once this section is read, shown at its end, so the lesson alternates
   * reading and practice. Each exercise sits under the first section that teaches everything its solution uses, and at most once
   * per lesson. They stay on the practice path as well. The check holds the first half: an exercise whose every solution cites a
   * lesson technique anchored after this section is refused.
   */
  practice?: string[];
}

export interface BookRef {
  pdf: string; // path served by the dev server, e.g. "/data/bdida-1/exercises/<chapter>.pdf"
  page: number; // page in that PDF
  label: string; // the link's text, with the printed page as the teacher cites it, e.g. "חוברת, עמ' 50"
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

/*
 * The techniques sheet ("דף טכניקות"). It has two layers: a map from each kind of question to the ideas that solve it, and the
 * ideas themselves, grouped in families. An idea is a move that recurs across kinds of questions and lessons (bound each factor,
 * a root gives the factor $x-a$, unfold the definition into conditions), not the procedure of one exercise. The sheet stands apart
 * from the lessons' `techniques`, which stay what solution steps cite. It keeps no progress, so its ids are not frozen.
 */
export type IdeaId = string; // `I.${slug}`

export interface Sheet {
  map: MapTopic[]; // shown first: where to start when a question is unfamiliar
  families: IdeaFamily[];
  /** The ideas each lesson-based solution applies, keyed by solution id: 1–3, the main one first. Generic solutions have none. */
  tags: Record<string, IdeaId[]>;
}

/** The map's rows on one topic (functions, composition and inverse, limits…). */
export interface MapTopic {
  title: string; // plain text
  rows: MapRow[];
}

/** One kind of question. */
export interface MapRow {
  lesson: LessonId; // the lesson whose homework asks it
  ask: string; // how the question is worded
  ideas: IdeaId[]; // the ideas that solve it, in the order the solution uses them
  pitfall: string; // the one mistake it most often invites
}

export interface IdeaFamily {
  id: string; // a lower-case slug
  title: string; // plain text
  ideas: Idea[]; // in the order of the lesson that introduced them
}

export interface Idea {
  id: IdeaId;
  lesson: LessonId; // the first lesson that uses it
  title: string; // shown as plain text in the table of contents, so no `$…$`
  why: string; // why it works, in a sentence or two: what lets it be applied to a question not seen before
  /** The general steps, when the idea is a standard procedure (a proof by the definition, the sign chart). */
  steps?: string[];
  example: IdeaExample; // the one example worked in full
  more: ShortExample[]; // 2–3 more, each only the key move, from other kinds of question and sometimes other lessons
}

export interface IdeaExample {
  prob: string; // an exercise of the booklet that was not assigned as homework, with its number and page
  steps: string[];
  answer: string;
  graph?: Graph; // wherever the example calls for a drawing
}

export interface ShortExample {
  lesson: LessonId; // the lesson whose kind of question it is
  prob: string;
  move: string; // how the idea enters, in a line or two
}

/*
 * The recipe ("מתכון"): how to approach a question, as a few decisions made in order (what is asked, a quick check of whether
 * it is true, how the answer is written). A row is one decision: the shape of question it is for and what to do. A row names
 * the lesson techniques it rests on, and an exercise whose solution cites one of them, or whose group the row names, is one it fits: the desk
 * marks those rows beside the exercise, and each row lists its exercises. It keeps no progress, so its ids are not frozen.
 */
export interface Recipe {
  title: string; // plain text
  intro: string; // html
  stages: RecipeStage[];
}

export interface RecipeStage {
  id: string; // a lower-case slug
  title: string; // plain text
  note?: string; // html: the question this stage answers, or a rule for the whole stage
  rows: RecipeRow[];
}

export interface RecipeRow {
  id: string; // a lower-case slug, unique in the recipe
  when: string; // html: the shape of question, as it is worded or as it looks
  then: string; // html: what to do
  /** How it is done or written, step by step. */
  steps?: string[];
  example?: string; // html: one short case worked through
  pitfall?: string; // html: the one mistake it most often invites
  /** The lesson techniques it rests on; an exercise citing any of them is one the row fits. */
  techniques: RefId[];
  /** Exercise groups whose question is this row's shape, whatever their solutions cite ("הוכיחו או הפריכו", multiple choice). */
  groups?: string[];
}

/*
 * The glossary ("מילון"): every term the course has used, in plain words, so a recipe row or a solution can be read without
 * remembering the names. Sections group terms by world (statements, predicates, sets); a section can also hold a table (how
 * sets translate to logic) and the help sheet's laws, shown from the help entries themselves. Each term names the lesson
 * that introduced it, and every lesson adds at least one: the glossary grows with the course. Its ids are not frozen.
 */
export interface Glossary {
  intro: string; // html
  sections: GlossarySection[];
}

export interface GlossarySection {
  id: string; // a lower-case slug
  title: string; // plain text
  intro?: string; // html
  terms?: GlossaryTerm[]; // in lesson order
  table?: { head: string[]; rows: string[][] }; // html cells
  /** A help-sheet group shown as a table of its laws: only `key` until the student unfolds the rest. */
  laws?: { group: string; key: { id: RefId; use: string }[] };
}

export interface GlossaryTerm {
  id: string; // a lower-case slug, unique in the glossary
  term: string; // html: the name, as the teacher says it
  sym?: string; // html: its symbol or notation, when it has one
  what: string; // html: what it is, in one or two sentences
  example?: string; // html
  lesson: LessonId; // the lesson that introduced it
}

export interface Step {
  t: string;
  refs: RefId[];
  why?: string;
}

/** Which lesson's techniques a solution follows, or `generic` for a topic not yet taught. */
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
  /** The y axis takes its own scale, for a curve far taller (or flatter) than it is wide: $x^5$, $\sin x$ over several periods. Slopes and angles are then not true to the eye. */
  stretch?: boolean;
  curves?: Curve[]; // plane only
  lines?: HLine[]; // plane only
  vlines?: VLine[]; // plane only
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
  side?: 'above' | 'below'; // which side of the line the label is on (default above); pick the side clear of the curve
}

/** A dashed vertical line, e.g. the asymptote $x=3$ or the $N$ of a definition; its label sits under the plot. */
export interface VLine {
  x: number;
  label?: string;
}

export interface Point {
  x: number;
  y: number;
  label?: string;
  side?: 'above' | 'below' | 'left' | 'right'; // where the label sits (default above); pick the side clear of the curve
  tone?: Tone; // default: the text colour
  open?: boolean; // an empty circle: the curve approaches the point and is not defined there (a hole)
}

/**
 * A stretch of the x axis. Ends are open unless `closed`: `true` closes both, `'from'` or `'to'` only that end (a half-open
 * interval such as $[1,5)$). `from` / `to` may be ±Infinity.
 * On a plane every mark lies on the axis. On a number line `in` / `out` marks lie on the axis and the others
 * stack above it, one lane each, in the order given.
 */
export interface Mark {
  from: number;
  to: number;
  label?: string;
  tone?: Tone; // default in
  closed?: boolean | 'from' | 'to';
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
  /** A course no longer in use: the home lists it under a collapsed "ארכיון" instead of with the current courses. Its URL and progress stay. */
  archived?: true;
}

export interface Course extends CourseInfo {
  lessons: Lesson[];
  help: HelpGroup[];
  helpPdfs: string[]; // the help-sheet PDFs the entries come from
  groups: ExerciseGroup[];
  /** The summaries ("דף סיכומים"); a course without one shows no such folder. */
  summary?: Summary;
  /** The techniques sheet; a course without one shows no "דף טכניקות". */
  sheet?: Sheet;
  /** The recipe; a course without one shows no "מתכון", in the sidebar or beside an exercise. */
  recipe?: Recipe;
  /** The glossary; a course without one shows no "מילון", in the sidebar or beside an exercise. */
  glossary?: Glossary;
}

/*
 * Summaries ("דף סיכומים"): a document read top to bottom, in chapters, beside the techniques sheet. The first is "לפי ההגדרה",
 * how a proof by a definition is written. It keeps no progress, so its ids are not frozen.
 */
export interface Summary {
  title: string; // plain text
  intro: string; // html
  chapters: SummaryChapter[];
  /** The functions the interactive labs can show, by id; a `lab` block starts on one of them and can switch to any. */
  labs: LimitLab[];
}

export interface SummaryChapter {
  id: string; // a lower-case slug, the chapter's URL segment
  title: string; // plain text: it shows in the sidebar
  blocks: SummaryBlock[];
}

/** Boxes: `def` the definition, `tpl` how it is written in a solution, `example` a worked example, `tip` a note, `warn` a mistake to avoid. */
export type SummaryTone = 'def' | 'tpl' | 'example' | 'tip' | 'warn';

export type SummaryBlock =
  | { kind: 'text'; html: string }
  | { kind: 'h'; html: string } // a subheading inside the chapter
  | { kind: 'box'; tone: SummaryTone; label: string; html: string } // label is html too
  | { kind: 'steps'; items: string[] }
  | { kind: 'table'; head: string[]; rows: string[][] }
  | { kind: 'lab'; start: string }; // an interactive ε-δ drawing, starting on the lab with this id

/**
 * An interactive drawing of $\lim_{x\to a}f(x)=L$: the band $L\pm\varepsilon$, the strip $a\pm\delta$ and whether the
 * curve leaves the box through its top or bottom. The δ is the proof's, one of its broken variants, or the student's own.
 */
export interface LimitLab {
  id: string;
  title: string; // plain text, on the lab's picker
  fTex: string; // raw TeX of the function, without "f(x)="
  f: (x: number) => number; // NaN where undefined
  a: number;
  /** The claimed limit; with `free` the student moves it, for a limit that does not exist. */
  L: number;
  free?: [number, number];
  x: [number, number];
  y: [number, number];
  eps: [number, number, number]; // min, max, start
  /** The δ the proof chooses, then variants that break; empty: no δ works, the student tries by hand. */
  choices: LabChoice[];
  /** The proof's bound $|f(x)-L|<k|x-a|$, valid while $|x-a|<r$ (Infinity: everywhere): drawn as two lines through $(a,L)$. */
  bound?: { k: number; r: number; tex: string };
  note: string; // html under the drawing: what to try
}

export interface LabChoice {
  tex: string; // e.g. "\\delta=\\min\\{1,\\frac\\varepsilon{17}\\}"
  delta: (eps: number) => number;
  why?: string; // html: why this one breaks (variants only)
}

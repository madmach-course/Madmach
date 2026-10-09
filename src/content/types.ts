/*
 * Course content model. Every text field is HTML in which `$…$` is inline math
 * and `$$…$$` is display math (KaTeX). Ids are stable: progress.json refers to them.
 */

export type LessonId = `L${number}`;

/** A technique (from a lesson) or a help-sheet entry, referenced from solution steps. */
export type RefId = string;

export interface Section {
  id: string; // `${lessonId}.s${n}`, in the order the teacher taught it
  page: number; // page in the lesson PDF
  title: string;
  body: string;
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
  title: string;
  teacher: string;
  subtitle: string;
  pdf: string; // path served by the dev server, e.g. "/lessons/lesson 1.pdf"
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
}

export interface Exercise {
  id: string; // `E${n}`
  num: string; // the number printed in the exercises PDF
  prob: string;
  sols: Solution[];
}

export interface ExerciseGroup {
  id: string; // `G${n}`
  lesson: LessonId | null; // null → the "ללא שיעור" folder
  title: string;
  pdf: string; // the exercises PDF this group comes from
  page: number; // page in that PDF
  ex: Exercise[];
}

export interface Course {
  lessons: Lesson[];
  help: HelpGroup[];
  helpPdfs: string[]; // the help-sheet PDFs the entries come from
  groups: ExerciseGroup[];
}

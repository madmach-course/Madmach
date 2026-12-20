import type { Course, Exercise, Lesson, LessonId, RecipeRow, Solution } from '../content/types';
import type { Progress } from './progress';
import { toDay, weekStart } from './week';

/** The exercises under a lesson, or in the "ללא שיעור" folder when `lesson` is null, in path order. */
export function exercisesOf(course: Course, lesson: LessonId | null): Exercise[] {
  return course.groups.filter(g => g.lesson === lesson).flatMap(g => g.ex);
}

/** How many of the exercises under a lesson (or in the folder) are completed. */
export function lessonProgress(course: Course, progress: Progress, lesson: LessonId | null) {
  const xs = exercisesOf(course, lesson);
  return { done: xs.filter(e => progress.done[e.id]).length, total: xs.length };
}

/** How many of the teacher's homework exercises under a lesson (or in the folder) are completed. */
export function homeworkProgress(course: Course, progress: Progress, lesson: LessonId | null) {
  const xs = course.groups.filter(g => g.lesson === lesson && g.homework).flatMap(g => g.ex);
  return { done: xs.filter(e => progress.done[e.id]).length, total: xs.length };
}

/** How many of a lesson's sections the student has marked as studied. */
export function sectionProgress(lesson: Lesson, progress: Progress) {
  return { done: lesson.sections.filter(s => progress.sections[s.id]).length, total: lesson.sections.length };
}

/** A solution a later lesson added to an existing exercise stays unread until the student marks it read. */
export const isUnread = (sol: Solution, progress: Progress) => !!sol.addedAfter && !progress.read[sol.id];

export const unreadIn = (ex: Exercise, progress: Progress) => ex.sols.filter(s => isUnread(s, progress)).length;

export function unreadCount(course: Course, progress: Progress, lesson: LessonId | null): number {
  return exercisesOf(course, lesson).reduce((n, e) => n + unreadIn(e, progress), 0);
}

/** The solution an exercise opens on: an unread one first, otherwise the first. */
export function defaultSolution(ex: Exercise, progress: Progress): Solution {
  return ex.sols.find(s => isUnread(s, progress)) ?? ex.sols[0];
}

/** Where practice starts: the first exercise not yet completed, or the first when all are. */
export function firstOpenExercise(xs: Exercise[], progress: Progress): Exercise {
  return xs.find(e => !progress.done[e.id]) ?? xs[0];
}

/** How far along the whole path the student is: every lesson section and every exercise is one step. */
export function courseProgress(course: Course, progress: Progress) {
  const sections = course.lessons.flatMap(l => l.sections);
  const xs = course.groups.flatMap(g => g.ex);
  const sectionsDone = sections.filter(s => progress.sections[s.id]).length, exercisesDone = xs.filter(e => progress.done[e.id]).length;
  return { sections: { done: sectionsDone, total: sections.length }, exercises: { done: exercisesDone, total: xs.length }, done: sectionsDone + exercisesDone, total: sections.length + xs.length };
}

/** The slice of a path shown around the current step: at most `size` steps, kept centred on `i` until an end is reached. */
export function windowAround(i: number, length: number, size: number): { start: number; end: number } {
  if (length <= size) return { start: 0, end: length };
  const start = Math.min(Math.max(0, i - Math.floor(size / 2)), length - size);
  return { start, end: start + size };
}

/** How the homework a lesson assigned stands: the exercises of every group whose `homework` is that lesson, wherever they sit on the path. */
export interface HomeworkState { lesson: Lesson; done: number; total: number }

function homeworkOf(course: Course, progress: Progress, lesson: Lesson): HomeworkState {
  const xs = course.groups.filter(g => g.homework === lesson.id).flatMap(g => g.ex);
  return { lesson, done: xs.filter(e => progress.done[e.id]).length, total: xs.length };
}

/** The lessons that assigned homework, latest date first (a later lesson number breaks a tie). */
function homeworkLessons(course: Course): Lesson[] {
  return course.lessons
    .filter(l => course.groups.some(g => g.homework === l.id))
    .sort((a, b) => b.date.localeCompare(a.date) || b.n - a.n);
}

/** The homework of the most recently dated lesson that assigned any, or null when no lesson has. */
export function latestHomework(course: Course, progress: Progress): HomeworkState | null {
  const l = homeworkLessons(course)[0];
  return l ? homeworkOf(course, progress, l) : null;
}

/** Homework assigned by lessons given before this week (Sunday to Saturday, by `today`) that is not fully done, oldest first. */
export function overdueHomework(course: Course, progress: Progress, today = new Date()): HomeworkState[] {
  const day = toDay(weekStart(today));
  return homeworkLessons(course)
    .filter(l => l.date < day)
    .reverse()
    .map(l => homeworkOf(course, progress, l))
    .filter(h => h.done < h.total);
}

/** The references an exercise's solutions cite, across all of its solutions. */
const citedBy = (ex: Exercise) => new Set(ex.sols.flatMap(s => s.steps.flatMap(st => st.refs)));

/** Whether a recipe row fits an exercise: the row names the exercise's group, or one of its solutions cites a technique the row rests on. */
function fits(row: RecipeRow, group: string, cited: Set<string>): boolean {
  return !!row.groups?.includes(group) || row.techniques.some(t => cited.has(t));
}

const groupIdOf = (course: Course, ex: Exercise) => course.groups.find(g => g.ex.includes(ex))!.id;

/** The ids of the recipe's rows that fit an exercise, in the recipe's order; empty when the course has no recipe. */
export function recipeRowsFor(course: Course, ex: Exercise): string[] {
  const cited = citedBy(ex), group = groupIdOf(course, ex);
  return (course.recipe?.stages ?? []).flatMap(st => st.rows).filter(r => fits(r, group, cited)).map(r => r.id);
}

/** The exercises a recipe row fits, in path order: each lesson's, then the "ללא שיעור" folder's. */
export function exercisesForRow(course: Course, row: RecipeRow): Exercise[] {
  return [...course.lessons.map(l => l.id), null].flatMap(l => course.groups.filter(g => g.lesson === l))
    .flatMap(g => g.ex.filter(e => fits(row, g.id, citedBy(e))));
}

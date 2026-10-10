import type { Course, Exercise, Lesson, LessonId, Solution } from '../content/types';
import type { Progress } from './progress';

/** The exercises under a lesson, or in the "ללא שיעור" folder when `lesson` is null, in path order. */
export function exercisesOf(course: Course, lesson: LessonId | null): Exercise[] {
  return course.groups.filter(g => g.lesson === lesson).flatMap(g => g.ex);
}

/** How many of the exercises under a lesson (or in the folder) are completed. */
export function lessonProgress(course: Course, progress: Progress, lesson: LessonId | null) {
  const xs = exercisesOf(course, lesson);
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

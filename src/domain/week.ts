import type { Course } from '../content/types';
import { tickedAt, type Progress } from './progress';

/** A moment as the ISO day it falls on, in local time: the form `Lesson.date` uses. */
export const toDay = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

/** The start of the week `today` is in: the most recent Sunday at local midnight (today itself on a Sunday). */
export function weekStart(today: Date): Date {
  const d = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  d.setDate(d.getDate() - d.getDay());
  return d;
}

/** How many exercises and sections were ticked at or after `since`. Undated ticks (from older files) count toward nothing. */
export function doneSince(course: Course, progress: Progress, since: Date): { exercises: number; sections: number } {
  const after = (v: Progress['done'][string] | undefined) => { const at = tickedAt(v); return !!at && at.getTime() >= since.getTime(); };
  return {
    exercises: course.groups.flatMap(g => g.ex).filter(e => after(progress.done[e.id])).length,
    sections: course.lessons.flatMap(l => l.sections).filter(s => after(progress.sections[s.id])).length,
  };
}

/** What was done since the start of this week (Sunday). */
export const doneThisWeek = (course: Course, progress: Progress, today = new Date()) => doneSince(course, progress, weekStart(today));

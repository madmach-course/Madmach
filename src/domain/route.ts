import { generatePath, matchPath } from 'react-router';
import type { Course, Lesson, LessonId } from '../content/types';
import { exercisesOf } from './course';
import type { Progress } from './progress';

/** Which practice-desk columns are open; carried in the exercise URL's query as `?lesson&help`. */
export interface Panels { lesson: boolean; help: boolean }

export const defaultPanels: Panels = { lesson: true, help: false };

/** A place in the app that a URL names. */
export type Route =
  | { type: 'lesson'; lesson: LessonId; section: string | null } // the full lesson, scrolled to a section when given
  | { type: 'exercise'; ex: string; panels: Panels };

/*
 * /lesson/1/content            the full lesson 1
 * /lesson/1/content/3          the full lesson 1, at section L1.s3
 * /lesson/1/exercise/E5?lesson exercise E5 (a lesson-1 exercise) with the lesson column open
 * /extra/exercise/E12          an exercise from the "ללא שיעור" folder
 * /                            wherever the student is up to (see landingRoute)
 */
const paths = {
  lesson: '/lesson/:n/content/:s?',
  exercise: '/lesson/:n/exercise/:ex',
  extra: '/extra/exercise/:ex',
};

const sectionNumber = (id: string) => /\.s(\d+)$/.exec(id)?.[1];

/**
 * The route a URL names: `home` for the bare root, or null when the path names nothing in the course.
 * The lesson segment of an exercise URL is only decoration; the exercise id decides, so a moved exercise's old link still opens it.
 */
export function parseRoute(course: Course, pathname: string, search = ''): Route | { type: 'home' } | null {
  if (pathname === '/' || pathname === '') return { type: 'home' };

  const lesson = matchPath(paths.lesson, pathname);
  if (lesson) {
    const l = course.lessons.find(x => String(x.n) === lesson.params.n);
    if (!l) return null;
    if (lesson.params.s === undefined) return { type: 'lesson', lesson: l.id, section: null };
    const s = l.sections.find(x => x.id === `${l.id}.s${lesson.params.s}`);
    return s ? { type: 'lesson', lesson: l.id, section: s.id } : null;
  }

  const ex = (matchPath(paths.exercise, pathname) ?? matchPath(paths.extra, pathname))?.params.ex;
  if (ex && course.groups.some(g => g.ex.some(e => e.id === ex))) {
    const q = new URLSearchParams(search);
    return { type: 'exercise', ex, panels: { lesson: q.has('lesson'), help: q.has('help') } };
  }
  return null;
}

/** The canonical URL (path and query) of a route; `parseRoute` of it gives the route back. */
export function formatRoute(course: Course, route: Route): string {
  if (route.type === 'lesson') {
    const l = course.lessons.find(x => x.id === route.lesson)!;
    return generatePath(paths.lesson, { n: String(l.n), s: route.section ? sectionNumber(route.section) ?? null : null });
  }
  const g = course.groups.find(x => x.ex.some(e => e.id === route.ex))!;
  const lesson = g.lesson ? course.lessons.find(x => x.id === g.lesson)! : null;
  const path = lesson ? generatePath(paths.exercise, { n: String(lesson.n), ex: route.ex }) : generatePath(paths.extra, { ex: route.ex });
  const open = (['lesson', 'help'] as const).filter(k => route.panels[k]);
  return open.length ? `${path}?${open.join('&')}` : path;
}

/**
 * Where the bare root lands: the first step of the path not yet finished, where the path is each lesson's
 * sections, then its exercises, lesson by lesson, then the "ללא שיעור" folder. When every step is finished, the last one.
 */
export function landingRoute(course: Course, progress: Progress, panels: Panels = defaultPanels): Route {
  const steps: { route: Route; finished: boolean }[] = [];
  const exercise = (id: string, finished: boolean) => steps.push({ route: { type: 'exercise', ex: id, panels }, finished });
  for (const l of course.lessons) {
    for (const s of l.sections) steps.push({ route: { type: 'lesson', lesson: l.id, section: s.id }, finished: !!progress.sections[s.id] });
    for (const e of exercisesOf(course, l.id)) exercise(e.id, !!progress.done[e.id]);
  }
  for (const e of exercisesOf(course, null)) exercise(e.id, !!progress.done[e.id]);
  const step = steps.find(x => !x.finished) ?? steps[steps.length - 1];
  return step?.route ?? { type: 'lesson', lesson: course.lessons[0].id, section: null };
}

/** The section after `id` in the lesson, or `id` itself when it is the last one. */
export function sectionAfter(lesson: Lesson, id: string): string {
  const i = lesson.sections.findIndex(s => s.id === id);
  return lesson.sections[i + 1]?.id ?? id;
}

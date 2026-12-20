import { generatePath, matchPath } from 'react-router';
import type { Course, Lesson, LessonId } from '../content/types';
import { exercisesOf } from './course';
import { LEGACY_COURSE, type Progress } from './progress';

/** What the practice desk's side column shows: the help sheet, the recipe, the glossary, or nothing (folded). One at a time. */
export type Side = 'help' | 'recipe' | 'glossary' | null;

/** Which practice-desk columns are open; carried in the exercise URL's query as `?lesson&help` or `?lesson&recipe`. */
export interface Panels { lesson: boolean; side: Side }

export const defaultPanels: Panels = { lesson: true, side: null };

/** A place in the app that a URL names. */
export type Route =
  | { type: 'lesson'; lesson: LessonId; section: string | null } // the full lesson, scrolled to a section when given
  | { type: 'exercise'; ex: string; panels: Panels }
  | { type: 'sheet'; idea: string | null } // the techniques sheet, scrolled to an idea when given
  | { type: 'summary'; chapter: string | null } // the summaries, scrolled to a chapter when given
  | { type: 'recipe'; row: string | null } // the recipe, scrolled to a row when given
  | { type: 'glossary'; section: string | null }; // the glossary, scrolled to a section when given

/*
 * Every URL names its course first; ids are unique within a course.
 * /                                     the home (a card per course)
 * /mechina                              the course, wherever the student is up to in it (see landingRoute)
 * /mechina/lesson/1/content             the full lesson 1
 * /mechina/lesson/1/content/3           the full lesson 1, at section L1.s3
 * /mechina/lesson/1/exercise/E5?lesson  exercise E5 (a lesson-1 exercise) with the lesson column open
 * /mechina/extra/exercise/E12           an exercise from the "ללא שיעור" folder
 * /infi-1/sheet                         the techniques sheet ("דף טכניקות")
 * /infi-1/sheet/root-factor             the sheet, at idea I.root-factor
 * /infi-1/summary                       the summaries ("דף סיכומים")
 * /infi-1/summary/limit                 the summaries, at chapter limit
 * /bdida-1/recipe                       the recipe ("מתכון")
 * /bdida-1/recipe/laws                  the recipe, at row laws
 * /bdida-1/lesson/7/exercise/E8001?recipe  an exercise with the recipe beside it
 * /bdida-1/glossary                     the glossary ("מילון")
 * /bdida-1/glossary/sets                the glossary, at section sets
 */
const paths = {
  course: '/:course',
  lesson: '/:course/lesson/:n/content/:s?',
  exercise: '/:course/lesson/:n/exercise/:ex',
  extra: '/:course/extra/exercise/:ex',
  sheet: '/:course/sheet/:i?',
  summary: '/:course/summary/:c?',
  recipe: '/:course/recipe/:r?',
  glossary: '/:course/glossary/:g?',
};

const sectionNumber = (id: string) => /\.s(\d+)$/.exec(id)?.[1];

/** What a URL names across the whole app. */
export type Place =
  | { type: 'home' }
  | { type: 'course'; course: Course; route: Route | null } // null → the course's landing
  | { type: 'redirect'; to: string }; // a URL from before courses had a segment

/**
 * The place a URL names: `home` for the bare root, a course and (optionally) a route in it, a redirect for an
 * old course-less URL, or null when nothing in the app has that URL.
 */
export function parsePlace(courses: Course[], pathname: string, search = ''): Place | null {
  if (pathname === '/' || pathname === '') return { type: 'home' };
  if (/^\/(lesson|extra)\//.test(pathname) && courses.some(c => c.slug === LEGACY_COURSE)) return { type: 'redirect', to: `/${LEGACY_COURSE}${pathname}${search}` };
  const slug = pathname.split('/')[1];
  const course = courses.find(c => c.slug === slug);
  if (!course) return null;
  if (matchPath(paths.course, pathname)) return { type: 'course', course, route: null };
  const route = parseRoute(course, pathname, search);
  return route && { type: 'course', course, route };
}

/**
 * The route a URL names in the course, or null when the path names nothing in it.
 * The lesson segment of an exercise URL is only decoration; the exercise id decides, so a moved exercise's old link still opens it.
 */
export function parseRoute(course: Course, pathname: string, search = ''): Route | null {
  const lesson = matchPath(paths.lesson, pathname);
  if (lesson && lesson.params.course === course.slug) {
    const l = course.lessons.find(x => String(x.n) === lesson.params.n);
    if (!l) return null;
    if (lesson.params.s === undefined) return { type: 'lesson', lesson: l.id, section: null };
    const s = l.sections.find(x => x.id === `${l.id}.s${lesson.params.s}`);
    return s ? { type: 'lesson', lesson: l.id, section: s.id } : null;
  }

  const sheet = matchPath(paths.sheet, pathname);
  if (sheet && sheet.params.course === course.slug && course.sheet) {
    if (sheet.params.i === undefined) return { type: 'sheet', idea: null };
    const id = `I.${sheet.params.i}`;
    return course.sheet.families.some(f => f.ideas.some(x => x.id === id)) ? { type: 'sheet', idea: id } : null;
  }

  const summary = matchPath(paths.summary, pathname);
  if (summary && summary.params.course === course.slug && course.summary) {
    if (summary.params.c === undefined) return { type: 'summary', chapter: null };
    const id = summary.params.c;
    return course.summary.chapters.some(c => c.id === id) ? { type: 'summary', chapter: id } : null;
  }

  const recipe = matchPath(paths.recipe, pathname);
  if (recipe && recipe.params.course === course.slug && course.recipe) {
    const id = recipe.params.r;
    if (id === undefined) return { type: 'recipe', row: null };
    return course.recipe.stages.some(st => st.rows.some(r => r.id === id)) ? { type: 'recipe', row: id } : null;
  }

  const glossary = matchPath(paths.glossary, pathname);
  if (glossary && glossary.params.course === course.slug && course.glossary) {
    const id = glossary.params.g;
    if (id === undefined) return { type: 'glossary', section: null };
    return course.glossary.sections.some(s => s.id === id) ? { type: 'glossary', section: id } : null;
  }

  const m = matchPath(paths.exercise, pathname) ?? matchPath(paths.extra, pathname);
  const ex = m?.params.course === course.slug ? m.params.ex : undefined;
  if (ex && course.groups.some(g => g.ex.some(e => e.id === ex))) {
    const q = new URLSearchParams(search);
    // a course without a recipe or a glossary has no such column: `?recipe` or `?glossary` there folds the side column
    const side: Side = q.has('recipe') && course.recipe ? 'recipe' : q.has('glossary') && course.glossary ? 'glossary' : q.has('help') ? 'help' : null;
    return { type: 'exercise', ex, panels: { lesson: q.has('lesson'), side } };
  }
  return null;
}

/** The URL of a course's landing: wherever the student is up to in it. */
export const courseUrl = (course: Course) => generatePath(paths.course, { course: course.slug });

/** The canonical URL (path and query) of a route; `parseRoute` of it gives the route back. */
export function formatRoute(course: Course, route: Route): string {
  const c = course.slug;
  if (route.type === 'lesson') {
    const l = course.lessons.find(x => x.id === route.lesson)!;
    return generatePath(paths.lesson, { course: c, n: String(l.n), s: route.section ? sectionNumber(route.section) ?? null : null });
  }
  if (route.type === 'sheet') return generatePath(paths.sheet, { course: c, i: route.idea ? route.idea.slice(2) : null });
  if (route.type === 'summary') return generatePath(paths.summary, { course: c, c: route.chapter });
  if (route.type === 'recipe') return generatePath(paths.recipe, { course: c, r: route.row });
  if (route.type === 'glossary') return generatePath(paths.glossary, { course: c, g: route.section });
  const g = course.groups.find(x => x.ex.some(e => e.id === route.ex))!;
  const lesson = g.lesson ? course.lessons.find(x => x.id === g.lesson)! : null;
  const path = lesson ? generatePath(paths.exercise, { course: c, n: String(lesson.n), ex: route.ex }) : generatePath(paths.extra, { course: c, ex: route.ex });
  const open = [route.panels.lesson && 'lesson', route.panels.side].filter(Boolean);
  return open.length ? `${path}?${open.join('&')}` : path;
}

/**
 * Where the course's bare URL lands: the first step of the path not yet finished, where the path is each lesson's
 * sections, then its exercises, lesson by lesson, then the "ללא שיעור" folder. When every step is finished, the last
 * one; null when the course has nothing in it yet.
 */
export function landingRoute(course: Course, progress: Progress, panels: Panels = defaultPanels): Route | null {
  const steps: { route: Route; finished: boolean }[] = [];
  const exercise = (id: string, finished: boolean) => steps.push({ route: { type: 'exercise', ex: id, panels }, finished });
  for (const l of course.lessons) {
    for (const s of l.sections) steps.push({ route: { type: 'lesson', lesson: l.id, section: s.id }, finished: !!progress.sections[s.id] });
    for (const e of exercisesOf(course, l.id)) exercise(e.id, !!progress.done[e.id]);
  }
  for (const e of exercisesOf(course, null)) exercise(e.id, !!progress.done[e.id]);
  const step = steps.find(x => !x.finished) ?? steps[steps.length - 1];
  return step?.route ?? (course.lessons[0] ? { type: 'lesson', lesson: course.lessons[0].id, section: null } : null);
}

/** The section after `id` in the lesson, or `id` itself when it is the last one. */
export function sectionAfter(lesson: Lesson, id: string): string {
  const i = lesson.sections.findIndex(s => s.id === id);
  return lesson.sections[i + 1]?.id ?? id;
}

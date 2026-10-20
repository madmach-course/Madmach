import type { Course, Exercise, ExerciseGroup, Lesson, LessonId, Solution } from '../content/types';

export interface RefInfo {
  id: string;
  kind: 'technique' | 'help';
  lesson?: Lesson; // techniques only
  group?: string; // help entries only
  title: string; // HTML with math
  body: string; // HTML with math
}

/** Lookups by id over one course, built once per course. */
export interface Lookups {
  lessonById: Map<string, Lesson>;
  groupOf: Map<string, ExerciseGroup>;
  exerciseById: Map<string, Exercise>;
  refs: Map<string, RefInfo>;
}

const built = new WeakMap<Course, Lookups>();

/** The lookups of a course, built the first time they are asked for. */
export function lookups(course: Course): Lookups {
  let l = built.get(course);
  if (!l) {
    l = {
      lessonById: new Map(course.lessons.map(x => [x.id, x])),
      groupOf: new Map(course.groups.flatMap(g => g.ex.map(e => [e.id, g] as const))),
      exerciseById: new Map(course.groups.flatMap(g => g.ex.map(e => [e.id, e] as const))),
      refs: new Map<string, RefInfo>([
        ...course.lessons.flatMap(x => x.techniques.map(t => [t.id, { id: t.id, kind: 'technique', lesson: x, title: t.title, body: t.rule }] as const)),
        ...course.help.flatMap(g => g.items.map(i => [i.id, { id: i.id, kind: 'help', group: g.group, title: i.title, body: `$$${i.tex}$$` }] as const)),
      ]),
    };
    built.set(course, l);
  }
  return l;
}

export const lessonN = (course: Course, id: LessonId) => lookups(course).lessonById.get(id)!.n;
export const kindLabel = (course: Course, s: Solution) => s.kind === 'generic' ? 'כללי' : `שיעור ${lessonN(course, s.kind)}`;
export const pdfHref = (file: string, page: number) => `${encodeURI(file)}#page=${page}`;

export const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Scroll an element to the middle of its column and briefly highlight it. */
export function flash(id: string) {
  // wait a frame so a column that just re-rendered has its final layout
  requestAnimationFrame(() => {
    const el = document.getElementById(id);
    const box = el?.closest<HTMLElement>('.c-col, .d-scroll');
    if (!el || !box) return;
    const top = box.scrollTop + el.getBoundingClientRect().top - box.getBoundingClientRect().top - (box.clientHeight - el.offsetHeight) / 2;
    box.scrollTo({ top, behavior: reduceMotion() ? 'auto' : 'smooth' });
    el.classList.remove('flash');
    void el.offsetWidth;
    el.classList.add('flash');
  });
}

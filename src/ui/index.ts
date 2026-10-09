import { course } from '../content/course';
import type { Exercise, ExerciseGroup, Lesson, LessonId, Solution } from '../content/types';

/* Lookups over the course, built once. */
export const lessonById = new Map<string, Lesson>(course.lessons.map(l => [l.id, l]));
export const groupOf = new Map<string, ExerciseGroup>(course.groups.flatMap(g => g.ex.map(e => [e.id, g] as const)));
export const exerciseById = new Map<string, Exercise>(course.groups.flatMap(g => g.ex.map(e => [e.id, e] as const)));

export interface RefInfo {
  id: string;
  kind: 'technique' | 'help';
  lesson?: Lesson; // techniques only
  group?: string; // help entries only
  title: string; // HTML with math
  body: string; // HTML with math
}

export const refs = new Map<string, RefInfo>([
  ...course.lessons.flatMap(l => l.techniques.map(t => [t.id, { id: t.id, kind: 'technique', lesson: l, title: t.title, body: t.rule }] as const)),
  ...course.help.flatMap(g => g.items.map(i => [i.id, { id: i.id, kind: 'help', group: g.group, title: i.title, body: `$$${i.tex}$$` }] as const)),
]);

export const kindLabel = (s: Solution) => s.kind === 'generic' ? 'כללי' : `שיעור ${lessonById.get(s.kind)!.n}`;
export const lessonN = (id: LessonId) => lessonById.get(id)!.n;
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

import type { Course } from '../content/types';
import { mathErrors } from './math';

/** Every way the course content can be broken, one human-readable line each. Empty means valid. */
export function validateCourse(course: Course): string[] {
  const problems: string[] = [];
  const math = (where: string, html: string | undefined, wholeFieldIsTex = false) => {
    if (html) for (const err of mathErrors(html, wholeFieldIsTex)) problems.push(`${where}: math does not render — ${err}`);
  };
  const refs = new Set<string>([
    ...course.lessons.flatMap(l => l.techniques.map(t => t.id)),
    ...course.help.flatMap(g => g.items.map(i => i.id)),
  ]);
  const ids = [
    ...course.lessons.flatMap(l => [l.id, ...l.sections.map(x => x.id), ...l.techniques.map(x => x.id)]),
    ...course.help.flatMap(g => g.items.map(i => i.id)),
    ...course.groups.flatMap(g => [g.id, ...g.ex.flatMap(e => [e.id, ...e.sols.map(x => x.id)])]),
  ];
  const seen = new Set<string>();
  for (const id of ids) { if (seen.has(id)) problems.push(`${id}: id is used more than once`); seen.add(id); }
  const lessonN = new Map(course.lessons.map(l => [l.id as string, l.n]));
  const taughtIn = new Map(course.lessons.flatMap(l => l.techniques.map(t => [t.id, l] as const)));

  for (const l of course.lessons) {
    for (const s of l.sections) { math(`${s.id} title`, s.title); math(`${s.id} body`, s.body); }
    for (const t of l.techniques) {
      if (!l.sections.some(x => x.id === t.section)) problems.push(`${t.id}: section "${t.section}" is not in lesson ${l.n}`);
      math(`${t.id} title`, t.title); math(`${t.id} rule`, t.rule);
    }
  }
  for (const g of course.help) for (const i of g.items) { math(`${i.id} title`, i.title); math(`${i.id}`, i.tex, true); }

  const lessonExists = (id: string, where: string) => { if (!lessonN.has(id)) problems.push(`${where}: lesson "${id}" does not exist`); };
  for (const g of course.groups) {
    if (g.lesson !== null) lessonExists(g.lesson, g.id);
    for (const e of g.ex) {
      math(`${e.id} problem`, e.prob);
      if (g.lesson === null && e.sols.some(x => x.kind !== 'generic')) problems.push(`${e.id}: is in the "ללא שיעור" folder but has a lesson-based solution — move it under that lesson`);
      if (!e.sols.length) problems.push(`${e.id}: has no solution`);
      for (const s of e.sols) {
        if (s.kind !== 'generic') lessonExists(s.kind, s.id);
        if (s.addedAfter) lessonExists(s.addedAfter, `${s.id} addedAfter`);
        if (!s.label.trim()) problems.push(`${s.id}: has no label`);
        if (!s.answer.trim()) problems.push(`${s.id}: has no answer`);
        if (!s.steps.length) problems.push(`${s.id}: has no steps`);
        if (!s.math.length) problems.push(`${s.id}: has no math-only version`);
        math(`${s.id} answer`, s.answer);
        s.math.forEach((line, i) => math(`${s.id} math line ${i + 1}`, line));
        s.steps.forEach((st, i) => {
          math(`${s.id} step ${i + 1}`, st.t);
          math(`${s.id} step ${i + 1} why`, st.why);
          for (const ref of st.refs) {
            if (!refs.has(ref)) problems.push(`${s.id} step ${i + 1}: reference "${ref}" matches no technique or help-sheet entry`);
            const from = taughtIn.get(ref), n = lessonN.get(s.kind);
            if (from && n !== undefined && from.n > n) problems.push(`${s.id} step ${i + 1}: follows lesson ${n} but uses "${ref}", which is only taught in lesson ${from.n}`);
          }
        });
      }
    }
  }
  return problems;
}

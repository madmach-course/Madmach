import type { Course, Graph } from '../content/types';
import { tracePolylines } from './graph';
import { mathErrors } from './math';

/** An ISO day that exists on the calendar, e.g. `2026-10-14` but not `2026-02-30`. */
const isDay = (d: string | undefined) => {
  if (typeof d !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(d)) return false;
  const t = new Date(`${d}T00:00:00Z`);
  return !Number.isNaN(t.getTime()) && t.toISOString().slice(0, 10) === d;
};

/** Every way the course content can be broken, one human-readable line each. Empty means valid. */
export function validateCourse(course: Course): string[] {
  const problems: string[] = [];
  const math = (where: string, html: string | undefined, wholeFieldIsTex = false) => {
    if (html) for (const err of mathErrors(html, wholeFieldIsTex)) problems.push(`${where}: math does not render — ${err}`);
  };
  const graph = (where: string, g: Graph | undefined) => {
    if (!g) return;
    const bad = (msg: string) => problems.push(`${where} graph: ${msg}`);
    const inX = (v: number) => v >= g.x[0] && v <= g.x[1];
    const inY = (v: number) => !g.y || (v >= g.y[0] && v <= g.y[1]);
    if (!(g.x[0] < g.x[1])) bad(`the x window ${g.x[0]}…${g.x[1]} is empty`);
    if (g.y && !(g.y[0] < g.y[1])) bad(`the y window ${g.y[0]}…${g.y[1]} is empty`);
    if (!g.y && (g.curves?.length || g.lines?.length || g.points?.length)) bad('a number line (no y) can only have marks');
    g.curves?.forEach((c, i) => {
      if (!inX(c.at)) bad(`curve ${i + 1}: its label is at x=${c.at}, outside the window`);
      else if (!Number.isFinite(c.f(c.at)) || !inY(c.f(c.at))) bad(`curve ${i + 1}: at its label, x=${c.at}, it is undefined or outside the window`);
      if (g.y && !tracePolylines(c.f, g.x, g.y).length) bad(`curve ${i + 1}: none of it is inside the window`);
      math(`${where} graph curve ${i + 1} label`, c.label, true);
    });
    g.lines?.forEach((l, i) => { if (!inY(l.y)) bad(`line ${i + 1}: y=${l.y} is outside the window`); math(`${where} graph line ${i + 1} label`, l.label, true); });
    g.points?.forEach((p, i) => { if (!inX(p.x) || !inY(p.y)) bad(`point ${i + 1}: (${p.x}, ${p.y}) is outside the window`); math(`${where} graph point ${i + 1} label`, p.label, true); });
    g.marks?.forEach((m, i) => {
      if (!(m.from < m.to)) bad(`mark ${i + 1}: from ${m.from} to ${m.to} is empty`);
      else if (m.to <= g.x[0] || m.from >= g.x[1]) bad(`mark ${i + 1}: from ${m.from} to ${m.to} lies outside the window`);
      math(`${where} graph mark ${i + 1} label`, m.label, true);
    });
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
    if (!isDay(l.date)) problems.push(`${l.id}: date "${l.date}" is not a valid day (YYYY-MM-DD)`);
    for (const s of l.sections) {
      math(`${s.id} title`, s.title); math(`${s.id} body`, s.body);
      const slots = s.body.split('<graph/>').length - 1, drawn = s.graphs?.length ?? 0;
      if (slots !== drawn) problems.push(`${s.id}: the body has ${slots} <graph/> marker(s) but the section has ${drawn} graph(s)`);
      s.graphs?.forEach((g, i) => graph(`${s.id} graph ${i + 1}`, g));
    }
    for (const t of l.techniques) {
      if (!l.sections.some(x => x.id === t.section)) problems.push(`${t.id}: section "${t.section}" is not in lesson ${l.n}`);
      math(`${t.id} title`, t.title); math(`${t.id} rule`, t.rule);
    }
  }
  for (const g of course.help) for (const i of g.items) { math(`${i.id} title`, i.title); math(`${i.id}`, i.tex, true); }

  const lessonExists = (id: string, where: string) => { if (!lessonN.has(id)) problems.push(`${where}: lesson "${id}" does not exist`); };
  for (const g of course.groups) {
    if (g.lesson !== null) lessonExists(g.lesson, g.id);
    if (g.homework) lessonExists(g.homework, `${g.id} homework`);
    for (const e of g.ex) {
      math(`${e.id} problem`, e.prob);
      graph(e.id, e.graph);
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
        graph(s.id, s.graph);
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

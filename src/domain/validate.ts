import type { Course, Graph, LessonId } from '../content/types';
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
    if (!g.y && (g.curves?.length || g.lines?.length || g.vlines?.length || g.points?.length)) bad('a number line (no y) can only have marks');
    g.curves?.forEach((c, i) => {
      if (!inX(c.at)) bad(`curve ${i + 1}: its label is at x=${c.at}, outside the window`);
      else if (!Number.isFinite(c.f(c.at)) || !inY(c.f(c.at))) bad(`curve ${i + 1}: at its label, x=${c.at}, it is undefined or outside the window`);
      if (g.y && !tracePolylines(c.f, g.x, g.y).length) bad(`curve ${i + 1}: none of it is inside the window`);
      math(`${where} graph curve ${i + 1} label`, c.label, true);
    });
    g.lines?.forEach((l, i) => { if (!inY(l.y)) bad(`line ${i + 1}: y=${l.y} is outside the window`); math(`${where} graph line ${i + 1} label`, l.label, true); });
    g.vlines?.forEach((l, i) => { if (!inX(l.x)) bad(`vertical line ${i + 1}: x=${l.x} is outside the window`); math(`${where} graph vertical line ${i + 1} label`, l.label, true); });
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

  const lessonOfExercise = new Map(course.groups.flatMap(g => g.ex.map(e => [e.id, g.lesson] as const)));
  const exerciseById = new Map(course.groups.flatMap(g => g.ex.map(e => [e.id, e] as const)));
  const sectionOf = new Map(course.lessons.flatMap(l => l.techniques.map(t => [t.id, t.section] as const)));

  for (const l of course.lessons) {
    if (!isDay(l.date)) problems.push(`${l.id}: date "${l.date}" is not a valid day (YYYY-MM-DD)`);
    const practised = new Set<string>();
    const taughtSoFar = new Set(course.lessons.filter(x => x.n < l.n).flatMap(x => x.techniques.map(t => t.id)));
    for (const s of l.sections) {
      for (const t of l.techniques) if (t.section === s.id) taughtSoFar.add(t.id);
      for (const id of s.practice ?? []) {
        const at = lessonOfExercise.get(id);
        if (at === undefined) problems.push(`${s.id} practice: exercise "${id}" does not exist`);
        else if (at === null || lessonN.get(at)! > l.n) problems.push(`${s.id} practice: exercise "${id}" belongs to ${at === null ? 'no lesson' : `lesson ${lessonN.get(at)}`}, not to lesson ${l.n} or before`);
        if (practised.has(id)) problems.push(`${s.id} practice: exercise "${id}" is already practised earlier in lesson ${l.n}`);
        practised.add(id);
        // a lesson technique that the student has not reached yet: it is taught later in this lesson, or in a later one
        const early = (refs: string[]) => refs.filter(ref => taughtIn.has(ref) && !taughtSoFar.has(ref));
        const sols = exerciseById.get(id)?.sols ?? [];
        if (sols.length && sols.every(x => x.steps.some(st => early(st.refs).length))) {
          const late = [...new Set(sols[0].steps.flatMap(st => early(st.refs)))].map(ref => `${ref} (${sectionOf.get(ref)})`);
          problems.push(`${s.id} practice: exercise "${id}" needs ${late.join(', ')}, not taught by this section; every solution uses a technique taught later`);
        }
      }
      math(`${s.id} title`, s.title); math(`${s.id} body`, s.body); math(`${s.id} takeaway`, s.takeaway);
      if (s.takeaway?.includes('<graph/>')) problems.push(`${s.id}: a <graph/> marker belongs in the body, not in the takeaway`);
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

  if (course.sheet) sheetProblems(course, problems, { math, graph, lessonExists, lessonN, seen });
  return problems;
}

interface Helpers {
  math: (where: string, html: string | undefined) => void;
  graph: (where: string, g: Graph | undefined) => void;
  lessonExists: (id: string, where: string) => void;
  lessonN: Map<string, number>;
  seen: Set<string>; // the course's other ids
}

/** The techniques sheet: well-formed ideas in lesson order, a map whose rows reach every idea, and 1–3 ideas on every lesson-based solution. */
function sheetProblems(course: Course, problems: string[], { math, graph, lessonExists, lessonN, seen }: Helpers) {
  const sheet = course.sheet!;
  const n = (l: LessonId) => lessonN.get(l) ?? 0;
  const ideas = new Map<string, LessonId>();
  const families = new Set<string>();
  for (const f of sheet.families) {
    if (!/^[a-z0-9-]+$/.test(f.id)) problems.push(`family ${f.id}: its id is a lower-case slug`);
    if (families.has(f.id)) problems.push(`family ${f.id}: id is used more than once`);
    families.add(f.id);
    if (f.title.includes('$')) problems.push(`family ${f.id}: the title shows as plain text, so it cannot hold math`);
    if (!f.ideas.length) problems.push(`family ${f.id}: has no ideas`);
    f.ideas.forEach((i, k) => {
      if (k > 0 && n(i.lesson) < n(f.ideas[k - 1].lesson)) problems.push(`family ${f.id}: ${i.id} comes after an idea of a later lesson; ideas are in lesson order`);
      if (!/^I\.[a-z0-9-]+$/.test(i.id)) problems.push(`${i.id}: an idea's id is "I." and a lower-case slug`);
      if (ideas.has(i.id) || seen.has(i.id)) problems.push(`${i.id}: id is used more than once`);
      ideas.set(i.id, i.lesson);
      lessonExists(i.lesson, i.id);
      if (i.title.includes('$')) problems.push(`${i.id}: the title shows as plain text in the table of contents, so it cannot hold math`);
      if (!i.why.trim()) problems.push(`${i.id}: has no "why"`);
      if (i.steps && !i.steps.length) problems.push(`${i.id}: has an empty list of general steps; leave it out instead`);
      if (!i.example.steps.length) problems.push(`${i.id}: the full example has no steps`);
      if (!i.example.answer.trim()) problems.push(`${i.id}: the full example has no answer`);
      if (i.more.length < 2 || i.more.length > 3) problems.push(`${i.id}: has ${i.more.length} short examples; it takes 2–3`);
      math(`${i.id} why`, i.why);
      i.steps?.forEach((t, k) => math(`${i.id} step ${k + 1}`, t));
      math(`${i.id} example`, i.example.prob); math(`${i.id} example answer`, i.example.answer);
      i.example.steps.forEach((t, k) => math(`${i.id} example step ${k + 1}`, t));
      graph(`${i.id} example`, i.example.graph);
      i.more.forEach((m, k) => {
        lessonExists(m.lesson, `${i.id} short example ${k + 1}`);
        if (n(m.lesson) < n(i.lesson)) problems.push(`${i.id} short example ${k + 1}: is from lesson ${n(m.lesson)}, before the idea's lesson ${n(i.lesson)}`);
        math(`${i.id} short example ${k + 1}`, m.prob); math(`${i.id} short example ${k + 1} move`, m.move);
      });
    });
  }

  const reached = new Set<string>();
  sheet.map.forEach((t, a) => {
    if (t.title.includes('$')) problems.push(`map topic ${a + 1}: the title shows as plain text, so it cannot hold math`);
    if (!t.rows.length) problems.push(`map topic "${t.title}": has no rows`);
    t.rows.forEach((r, b) => {
      const where = `map "${t.title}" row ${b + 1}`;
      lessonExists(r.lesson, where);
      if (!r.ideas.length) problems.push(`${where}: names no idea`);
      if (!r.pitfall.trim()) problems.push(`${where}: has no pitfall`);
      math(`${where} ask`, r.ask); math(`${where} pitfall`, r.pitfall);
      for (const id of r.ideas) {
        reached.add(id);
        const l = ideas.get(id);
        if (!l) problems.push(`${where}: idea "${id}" is not on the sheet`);
        else if (n(l) > n(r.lesson)) problems.push(`${where}: is a lesson ${n(r.lesson)} question but uses "${id}", which starts in lesson ${n(l)}`);
      }
    });
  });
  for (const id of ideas.keys()) if (!reached.has(id)) problems.push(`${id}: no row of the map leads to it`);

  const sols = new Map(course.groups.flatMap(g => g.ex.flatMap(e => e.sols.map(s => [s.id, s] as const))));
  for (const [id, tagged] of Object.entries(sheet.tags)) {
    const s = sols.get(id);
    if (!s) { problems.push(`tags: "${id}" is not a solution`); continue; }
    if (s.kind === 'generic') { problems.push(`${id}: is generic, so it names no idea`); continue; }
    if (tagged.length < 1 || tagged.length > 3) problems.push(`${id}: names ${tagged.length} ideas; a solution names 1–3`);
    if (new Set(tagged).size !== tagged.length) problems.push(`${id}: names an idea twice`);
    for (const t of tagged) {
      const l = ideas.get(t);
      if (!l) problems.push(`${id}: idea "${t}" is not on the sheet`);
      else if (n(l) > n(s.kind)) problems.push(`${id}: follows lesson ${n(s.kind)} but names "${t}", which starts in lesson ${n(l)}`);
    }
  }
  for (const s of sols.values()) if (s.kind !== 'generic' && !(s.id in sheet.tags)) problems.push(`${s.id}: a lesson-based solution names no idea of the sheet (add it to the sheet's tags)`);
}

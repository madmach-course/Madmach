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
  if (course.summary) summaryProblems(course, problems, math);
  if (course.recipe) recipeProblems(course, problems, math, new Set(course.lessons.flatMap(l => l.techniques.map(t => t.id))));
  if (course.glossary) glossaryProblems(course, problems, math);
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

/** The summaries: chapters with slug ids and plain titles, math that renders, and labs that the blocks name and that make sense. */
function summaryProblems(course: Course, problems: string[], math: Helpers['math']) {
  const summary = course.summary!;
  const tex = (where: string, t: string) => math(where, `$${t}$`);
  const labs = new Set<string>();
  for (const lab of summary.labs) {
    const w = `lab ${lab.id}`;
    if (labs.has(lab.id)) problems.push(`${w}: id is used more than once`);
    labs.add(lab.id);
    if (lab.title.includes('$')) problems.push(`${w}: the title shows as plain text, so it cannot hold math`);
    if (!(lab.x[0] < lab.a && lab.a < lab.x[1])) problems.push(`${w}: a=${lab.a} is not inside the x window`);
    if (!(lab.y[0] < lab.L && lab.L < lab.y[1])) problems.push(`${w}: L=${lab.L} is not inside the y window`);
    if (!(lab.eps[0] > 0 && lab.eps[0] <= lab.eps[2] && lab.eps[2] <= lab.eps[1])) problems.push(`${w}: ε range ${lab.eps.join(', ')} is not min ≤ start ≤ max with min > 0`);
    tex(`${w} function`, lab.fTex);
    lab.choices.forEach((c, i) => { tex(`${w} choice ${i + 1}`, c.tex); math(`${w} choice ${i + 1} why`, c.why); if (i > 0 && !c.why) problems.push(`${w} choice ${i + 1}: a variant says why it breaks`); });
    if (lab.bound) tex(`${w} bound`, lab.bound.tex);
    math(`${w} note`, lab.note);
    // the proof's δ must work: sample the punctured strip at a few ε
    const proof = lab.choices[0];
    if (proof && !lab.free) for (const e of [lab.eps[0], lab.eps[2], lab.eps[1]]) {
      const d = proof.delta(e);
      for (let i = 1; i < 400; i++) {
        const x = lab.a - d + (2 * d * i) / 400;
        if (Math.abs(x - lab.a) < 1e-9) continue;
        const v = lab.f(x);
        if (!(Math.abs(v - lab.L) < e)) { problems.push(`${w}: the proof's δ fails at ε=${e}, x=${x}`); break; }
      }
    }
  }
  if (summary.title.includes('$')) problems.push('summary: the title shows as plain text, so it cannot hold math');
  math('summary intro', summary.intro);
  const chapters = new Set<string>();
  for (const c of summary.chapters) {
    if (!/^[a-z0-9-]+$/.test(c.id)) problems.push(`chapter ${c.id}: its id is a lower-case slug`);
    if (chapters.has(c.id)) problems.push(`chapter ${c.id}: id is used more than once`);
    chapters.add(c.id);
    if (c.title.includes('$')) problems.push(`chapter ${c.id}: the title shows as plain text in the sidebar, so it cannot hold math`);
    c.blocks.forEach((b, i) => {
      const w = `chapter ${c.id} block ${i + 1}`;
      if (b.kind === 'text' || b.kind === 'h') math(w, b.html);
      else if (b.kind === 'box') { math(`${w} label`, b.label); math(w, b.html); }
      else if (b.kind === 'steps') b.items.forEach((t, k) => math(`${w} step ${k + 1}`, t));
      else if (b.kind === 'table') {
        b.head.forEach(t => math(`${w} head`, t));
        b.rows.forEach((r, k) => { if (r.length !== b.head.length) problems.push(`${w} row ${k + 1}: has ${r.length} cells, the head has ${b.head.length}`); r.forEach(t => math(`${w} row ${k + 1}`, t)); });
      } else if (!labs.has(b.start)) problems.push(`${w}: lab "${b.start}" is not among the summary's labs`);
    });
  }
}

/** The recipe: slug ids, plain-text titles, math that renders, and rows resting on techniques the lessons teach or naming groups that exist. */
function recipeProblems(course: Course, problems: string[], math: Helpers['math'], techniques: Set<string>) {
  const recipe = course.recipe!;
  if (recipe.title.includes('$')) problems.push('recipe: the title shows as plain text, so it cannot hold math');
  math('recipe intro', recipe.intro);
  const stages = new Set<string>(), rows = new Set<string>(), groups = new Set(course.groups.map(g => g.id));
  for (const st of recipe.stages) {
    if (!/^[a-z0-9-]+$/.test(st.id)) problems.push(`recipe stage ${st.id}: its id is a lower-case slug`);
    if (stages.has(st.id)) problems.push(`recipe stage ${st.id}: id is used more than once`);
    stages.add(st.id);
    if (st.title.includes('$')) problems.push(`recipe stage ${st.id}: the title shows as plain text, so it cannot hold math`);
    math(`recipe stage ${st.id} note`, st.note);
    if (!st.rows.length) problems.push(`recipe stage ${st.id}: has no rows`);
    for (const r of st.rows) {
      const w = `recipe row ${r.id}`;
      if (!/^[a-z0-9-]+$/.test(r.id)) problems.push(`${w}: its id is a lower-case slug`);
      if (rows.has(r.id)) problems.push(`${w}: id is used more than once`);
      rows.add(r.id);
      math(`${w} when`, r.when);
      math(`${w} then`, r.then);
      math(`${w} pitfall`, r.pitfall);
      math(`${w} example`, r.example);
      r.steps?.forEach((t, k) => math(`${w} step ${k + 1}`, t));
      for (const t of r.techniques) if (!techniques.has(t)) problems.push(`${w}: technique "${t}" is not taught in any lesson`);
      for (const g of r.groups ?? []) if (!groups.has(g)) problems.push(`${w}: exercise group "${g}" does not exist`);
      if (!r.techniques.length && !r.groups?.length) problems.push(`${w}: names no technique and no group, so it fits no exercise`);
    }
  }
}

/** The glossary: slug ids, plain-text titles, math that renders, terms in lesson order from lessons that exist, at least one term from every lesson, and laws that are help-sheet entries of their group. */
function glossaryProblems(course: Course, problems: string[], math: Helpers['math']) {
  const glossary = course.glossary!;
  math('glossary intro', glossary.intro);
  const lessonN = new Map(course.lessons.map(l => [l.id as string, l.n]));
  const sections = new Set<string>(), terms = new Set<string>(), taught = new Set<string>();
  for (const sec of glossary.sections) {
    const w = `glossary section ${sec.id}`;
    if (!/^[a-z0-9-]+$/.test(sec.id)) problems.push(`${w}: its id is a lower-case slug`);
    if (sections.has(sec.id)) problems.push(`${w}: id is used more than once`);
    sections.add(sec.id);
    if (sec.title.includes('$')) problems.push(`${w}: the title shows as plain text in the sidebar, so it cannot hold math`);
    math(`${w} intro`, sec.intro);
    if (!sec.terms?.length && !sec.table && !sec.laws) problems.push(`${w}: is empty`);
    let last = 0;
    for (const t of sec.terms ?? []) {
      const tw = `glossary term ${t.id}`;
      if (!/^[a-z0-9-]+$/.test(t.id)) problems.push(`${tw}: its id is a lower-case slug`);
      if (terms.has(t.id)) problems.push(`${tw}: id is used more than once`);
      terms.add(t.id);
      const n = lessonN.get(t.lesson);
      if (n === undefined) problems.push(`${tw}: lesson "${t.lesson}" does not exist`);
      else { if (n < last) problems.push(`${tw}: comes after a term of lesson ${last}; a section's terms are in lesson order`); last = n; taught.add(t.lesson); }
      math(`${tw} term`, t.term); math(`${tw} symbol`, t.sym); math(`${tw} what`, t.what); math(`${tw} example`, t.example);
    }
    if (sec.table) {
      sec.table.head.forEach(h => math(`${w} table head`, h));
      sec.table.rows.forEach((r, k) => { if (r.length !== sec.table!.head.length) problems.push(`${w} table row ${k + 1}: has ${r.length} cells, the head has ${sec.table!.head.length}`); r.forEach(c => math(`${w} table row ${k + 1}`, c)); });
    }
    if (sec.laws) {
      const group = course.help.find(g => g.group === sec.laws!.group);
      if (!group) problems.push(`${w}: help-sheet group "${sec.laws.group}" does not exist`);
      for (const k of sec.laws.key) {
        if (group && !group.items.some(i => i.id === k.id)) problems.push(`${w}: law "${k.id}" is not in the help-sheet group "${sec.laws.group}"`);
        math(`${w} law ${k.id}`, k.use);
      }
    }
  }
  for (const l of course.lessons) if (!taught.has(l.id)) problems.push(`glossary: lesson ${l.n} adds no term; every lesson adds the terms it introduced`);
}

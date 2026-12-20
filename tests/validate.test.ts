import { describe, expect, test } from 'vitest';
import type { Glossary, Idea, LimitLab, Recipe, Sheet, Summary } from '../src/content/types';
import { validateCourse } from '../src/domain/validate';
import { fixture } from './fixture';
import { courses } from '../src/content';

describe('validateCourse', () => {
  test.each(courses.map(c => [c.slug, c] as const))('the %s course content has no problems', (_slug, c) => {
    expect(validateCourse(c)).toEqual([]);
  });

  test('every registered course has a distinct slug and a title', () => {
    expect(new Set(courses.map(c => c.slug)).size).toBe(courses.length);
    for (const c of courses) { expect(c.slug).toMatch(/^[a-z0-9-]+$/); expect(c.title.trim()).not.toBe(''); }
  });

  test('the test fixture has no problems', () => {
    expect(validateCourse(fixture())).toEqual([]);
  });

  test('reports a lesson whose date is missing or not a real ISO day', () => {
    for (const bad of ['', '14.10.2026', '2026-10-1', '2026-02-30', '2026-13-45', undefined]) {
      const c = fixture();
      (c.lessons[0] as { date?: string }).date = bad;
      const problems = validateCourse(c);
      expect(problems).toHaveLength(1);
      expect(problems[0]).toContain('L1');
      expect(problems[0]).toContain('date');
    }
    const c = fixture();
    c.lessons[0].date = '2024-02-29';
    expect(validateCourse(c)).toEqual([]);
  });

  test('reports a step reference that matches no technique or help-sheet entry', () => {
    const c = fixture();
    c.groups[0].ex[0].sols[0].steps[0].refs = ['L1.nope'];
    const problems = validateCourse(c);
    expect(problems).toHaveLength(1);
    expect(problems[0]).toContain('E1.a');
    expect(problems[0]).toContain('L1.nope');
  });

  describe('the summaries', () => {
    const lab = (change: Partial<LimitLab> = {}): LimitLab => ({
      id: 'sq', title: 'ריבוע', fTex: 'x^2', f: x => x * x, a: 3, L: 9, x: [0, 5], y: [-1, 20], eps: [0.5, 10, 2],
      choices: [{ tex: '\\delta=\\min\\{1,\\frac\\varepsilon7\\}', delta: e => Math.min(1, e / 7) }], note: '', ...change,
    });
    const withSummary = (change: Partial<Summary> = {}) => {
      const c = fixture();
      c.summary = { title: 'לפי ההגדרה', intro: '$x$', labs: [lab()], chapters: [{ id: 'limit', title: 'גבול', blocks: [{ kind: 'text', html: '$a$' }, { kind: 'lab', start: 'sq' }] }], ...change };
      return c;
    };

    test('well-formed summaries have no problems', () => {
      expect(validateCourse(withSummary())).toEqual([]);
    });

    test('reports math that does not render, a lab no block can find, and a chapter title with math', () => {
      const problems = validateCourse(withSummary({ chapters: [{ id: 'limit', title: 'גבול $x$', blocks: [{ kind: 'text', html: '$\\frac{$' }, { kind: 'lab', start: 'nope' }] }] }));
      expect(problems.some(p => p.includes('math does not render'))).toBe(true);
      expect(problems.some(p => p.includes('lab "nope"'))).toBe(true);
      expect(problems.some(p => p.includes('plain text in the sidebar'))).toBe(true);
    });

    test("reports a proof's δ that does not work, and a broken variant that does not say why", () => {
      const problems = validateCourse(withSummary({ labs: [lab({ choices: [{ tex: '\\delta=\\varepsilon', delta: e => e }, { tex: '\\delta=1', delta: () => 1 }] })] }));
      expect(problems.some(p => p.includes("the proof's δ fails"))).toBe(true);
      expect(problems.some(p => p.includes('says why it breaks'))).toBe(true);
    });
  });

  describe('the glossary', () => {
    const withGlossary = (change: Partial<Glossary> = {}) => ({
      ...fixture(),
      glossary: { intro: '', sections: [{ id: 'all', title: 'הכול', terms: [
        { id: 'flip', term: 'היפוך', sym: '$a>b$', what: 'w', lesson: 'L1' },
        { id: 'domain', term: 'תחום', what: 'w', lesson: 'L2' },
      ], laws: { group: 'algebra', key: [{ id: 'H.quad', use: 'u' }] } }], ...change } satisfies Glossary,
    });

    test('a well-formed glossary has no problems', () => {
      expect(validateCourse(withGlossary())).toEqual([]);
    });

    test('reports a lesson with no term, terms out of lesson order, an unknown lesson or law, and a repeated id', () => {
      const problems = validateCourse(withGlossary({ sections: [{ id: 'all', title: 'הכול', terms: [
        { id: 'domain', term: 't', what: 'w', lesson: 'L2' },
        { id: 'domain', term: 't', what: 'w', lesson: 'L1' },
        { id: 'late', term: 't', what: 'w', lesson: 'L9' },
      ], laws: { group: 'nope', key: [{ id: 'H.quad', use: 'u' }] } }] }));
      expect(problems.some(p => p.includes('a section\'s terms are in lesson order'))).toBe(true);
      expect(problems.some(p => p.includes('glossary term domain: id is used more than once'))).toBe(true);
      expect(problems.some(p => p.includes('lesson "L9" does not exist'))).toBe(true);
      expect(problems.some(p => p.includes('help-sheet group "nope" does not exist'))).toBe(true);
      const quiet = validateCourse(withGlossary({ sections: [{ id: 'all', title: 'הכול', terms: [{ id: 'flip', term: 't', what: 'w', lesson: 'L1' }] }] }));
      expect(quiet).toContain('glossary: lesson 2 adds no term; every lesson adds the terms it introduced');
    });
  });

  describe('the recipe', () => {
    const withRecipe = (change: Partial<Recipe> = {}) => ({
      ...fixture(),
      recipe: { title: 'איך ניגשים', intro: '<p>$x$</p>', stages: [{ id: 'ask', title: 'מה מבקשים', rows: [{ id: 'laws', when: '$A=B$', then: 't', techniques: ['L1.flip'], groups: ['G1'] }] }], ...change } satisfies Recipe,
    });

    test('a well-formed recipe has no problems', () => {
      expect(validateCourse(withRecipe())).toEqual([]);
    });

    test('reports a row on a technique or group that does not exist, a row that fits nothing, a repeated id and math that does not render', () => {
      const problems = validateCourse(withRecipe({ stages: [{ id: 'ask', title: 'מה $x$', rows: [
        { id: 'laws', when: '$\\frac{$', then: 't', techniques: ['L9.nope'], groups: ['G99'] },
        { id: 'laws', when: 'w', then: 't', techniques: [] },
      ] }] }));
      expect(problems.some(p => p.includes('"L9.nope" is not taught'))).toBe(true);
      expect(problems.some(p => p.includes('"G99" does not exist'))).toBe(true);
      expect(problems.some(p => p.includes('fits no exercise'))).toBe(true);
      expect(problems.some(p => p.includes('recipe row laws: id is used more than once'))).toBe(true);
      expect(problems.some(p => p.includes('math does not render'))).toBe(true);
      expect(problems.some(p => p.includes('recipe stage ask: the title shows as plain text'))).toBe(true);
    });
  });

  describe('the techniques sheet', () => {
    const idea = (change: Partial<Idea> = {}): Idea => ({
      id: 'I.flip', lesson: 'L1', title: 'הפיכה', why: '$a>b$',
      example: { prob: '$x>1$', steps: ['$1$'], answer: '$x$' },
      more: [{ lesson: 'L1', prob: 'p', move: 'm' }, { lesson: 'L2', prob: 'p', move: 'm' }], ...change,
    });
    const withSheet = (change: Partial<Sheet> = {}) => {
      const c = fixture();
      c.sheet = {
        map: [{ title: 'נושא', rows: [{ lesson: 'L1', ask: 'a', ideas: ['I.flip'], pitfall: 'p' }] }],
        families: [{ id: 'order', title: 'סדר', ideas: [idea()] }],
        tags: { 'E1.a': ['I.flip'] },
        ...change,
      };
      return c;
    };

    test('a well-formed sheet has no problems', () => {
      expect(validateCourse(withSheet())).toEqual([]);
    });

    test('every lesson-based solution names 1–3 known ideas of its lesson or earlier, and a generic one names none', () => {
      expect(validateCourse(withSheet({ tags: {} }))).toEqual([expect.stringContaining('E1.a')]);
      expect(validateCourse(withSheet({ tags: { 'E1.a': [] } }))).toEqual([expect.stringContaining('1–3')]);
      expect(validateCourse(withSheet({ tags: { 'E1.a': ['I.nope'] } }))).toEqual([expect.stringContaining('I.nope')]);
      expect(validateCourse(withSheet({ tags: { 'E1.a': ['I.flip'], 'E2.g': ['I.flip'] } }))).toEqual([expect.stringContaining('generic')]);
      expect(validateCourse(withSheet({ tags: { 'E1.a': ['I.flip'], 'E9.x': ['I.flip'] } }))).toEqual([expect.stringContaining('E9.x')]);
      const later = withSheet({ families: [{ id: 'order', title: 'סדר', ideas: [idea({ lesson: 'L2', more: [{ lesson: 'L2', prob: 'p', move: 'm' }, { lesson: 'L2', prob: 'p', move: 'm' }] })] }] });
      later.sheet!.map[0].rows[0].lesson = 'L2';
      expect(validateCourse(later)).toEqual([expect.stringContaining('starts in lesson 2')]);
    });

    test('every idea is reached from the map, and a row names only ideas of its lesson or earlier', () => {
      expect(validateCourse(withSheet({ map: [{ title: 'נושא', rows: [{ lesson: 'L1', ask: 'a', ideas: ['I.nope'], pitfall: 'p' }] }] })))
        .toEqual([expect.stringContaining('I.nope'), expect.stringContaining('no row of the map')]);
    });

    test('reports math in a title, a short example from before the idea, the wrong number of short examples, and a malformed id', () => {
      const one = (i: Partial<Idea>) => validateCourse(withSheet({ families: [{ id: 'order', title: 'סדר', ideas: [idea(i)] }] }));
      expect(one({ title: '$x$' })).toEqual([expect.stringContaining('title')]);
      expect(one({ more: [{ lesson: 'L1', prob: 'p', move: 'm' }] })).toEqual([expect.stringContaining('2–3')]);
      expect(one({ example: { prob: 'p', steps: [String.raw`$\frac{1$`], answer: 'a' } })).toEqual([expect.stringContaining('I.flip example step 1')]);
      expect(one({ id: 'flip' })[0]).toContain('"I."');
      const c = withSheet();
      c.sheet!.families[0].ideas = [idea({ id: 'I.late', lesson: 'L2', more: [{ lesson: 'L1', prob: 'p', move: 'm' }, { lesson: 'L2', prob: 'p', move: 'm' }] }), idea()];
      c.sheet!.map[0].rows[0].ideas = ['I.flip'];
      c.sheet!.map[0].rows.push({ lesson: 'L2', ask: 'a', ideas: ['I.late'], pitfall: 'p' });
      expect(validateCourse(c)).toEqual([expect.stringContaining('before the idea'), expect.stringContaining('lesson order')]);
    });
  });

  test('reports math that KaTeX cannot render, naming where it is', () => {
    const c = fixture();
    c.groups[0].ex[0].sols[0].answer = String.raw`$\frac{1$`;
    const problems = validateCourse(c);
    expect(problems).toHaveLength(1);
    expect(problems[0]).toContain('E1.a');
    expect(problems[0]).toContain('answer');
  });

  test("reports a lesson solution that uses a technique from a later lesson", () => {
    const c = fixture();
    c.groups[0].ex[0].sols[0].steps[0].refs = ['L2.domain'];
    const problems = validateCourse(c);
    expect(problems).toHaveLength(1);
    expect(problems[0]).toContain('E1.a');
    expect(problems[0]).toContain('L2.domain');
  });

  test('reports an exercise in the no-lesson folder that has a lesson-based solution', () => {
    const c = fixture();
    c.groups[1].ex[0].sols[0].kind = 'L1';
    const problems = validateCourse(c);
    expect(problems).toHaveLength(1);
    expect(problems[0]).toContain('E2');
  });

  test('reports a solution with no math-only version', () => {
    const c = fixture();
    c.groups[0].ex[0].sols[0].math = [];
    const problems = validateCourse(c);
    expect(problems).toHaveLength(1);
    expect(problems[0]).toContain('E1.a');
  });

  test('reports a section whose <graph/> markers do not match its graphs', () => {
    const c = fixture();
    c.lessons[0].sections[0].body = '<p>a</p><graph/><p>b</p>';
    const problems = validateCourse(c);
    expect(problems).toHaveLength(1);
    expect(problems[0]).toContain('L1.s1');
    c.lessons[0].sections[0].graphs = [{ x: [-2, 2], marks: [{ from: 0, to: 1 }] }];
    expect(validateCourse(c)).toEqual([]);
  });

  test("checks a section's takeaway: its math, and that no drawing sits in it", () => {
    const c = fixture();
    c.lessons[0].sections[0].takeaway = '<p>$x^2$</p>';
    expect(validateCourse(c)).toEqual([]);
    c.lessons[0].sections[0].takeaway = '<p>$\\frac{1$</p><graph/>';
    const problems = validateCourse(c);
    expect(problems).toHaveLength(2);
    for (const p of problems) expect(p).toContain('L1.s1');
  });

  test('checks a section graph like a solution graph, naming the section', () => {
    const c = fixture();
    c.lessons[0].sections[0].body = '<p>a</p><graph/>';
    c.lessons[0].sections[0].graphs = [{ x: [0, 4], y: [0, 4], curves: [{ f: x => x, label: 'y=x', at: 9 }] }];
    const problems = validateCourse(c);
    expect(problems).toHaveLength(1);
    expect(problems[0]).toContain('L1.s1 graph 1');
  });

  test('reports an exercise with no solution', () => {
    const c = fixture();
    c.groups[0].ex[0].sols = [];
    const problems = validateCourse(c);
    expect(problems).toHaveLength(1);
    expect(problems[0]).toContain('E1');
  });

  test('reports an id used twice, since progress is keyed by id', () => {
    const c = fixture();
    c.groups[1].ex[0].id = 'E1';
    const problems = validateCourse(c);
    expect(problems).toHaveLength(1);
    expect(problems[0]).toContain('E1');
  });

  test('accepts a section that practises an exercise of its lesson or an earlier one', () => {
    const c = fixture();
    c.lessons[1].sections[0].practice = ['E1'];
    expect(validateCourse(c)).toEqual([]);
  });

  test('reports a section practising an exercise that is missing, of a later lesson, in no lesson, or already practised', () => {
    const cases: [string, (c: ReturnType<typeof fixture>) => void, string][] = [
      ['E9', c => { c.lessons[0].sections[0].practice = ['E9']; }, 'does not exist'],
      ['E1', c => { c.groups[0].lesson = 'L2'; c.lessons[0].sections[0].practice = ['E1']; }, 'lesson 2'],
      ['E2', c => { c.lessons[0].sections[0].practice = ['E2']; }, 'no lesson'],
      ['E1', c => { c.lessons[0].sections.push({ id: 'L1.s2', page: 2, title: 'two', body: 'b', practice: ['E1'] }); c.lessons[0].sections[0].practice = ['E1']; }, 'already practised'],
    ];
    for (const [id, breakIt, says] of cases) {
      const c = fixture();
      breakIt(c);
      const problems = validateCourse(c);
      expect(problems).toHaveLength(1);
      expect(problems[0]).toContain(id);
      expect(problems[0]).toContain(says);
    }
  });

  test('reports a section practising an exercise whose every solution uses a technique taught after it', () => {
    const c = fixture();
    c.lessons[0].sections.push({ id: 'L1.s2', page: 2, title: 'two', body: 'b' });
    c.lessons[0].techniques[0].section = 'L1.s2';
    c.lessons[0].sections[0].practice = ['E1'];
    const problems = validateCourse(c);
    expect(problems).toHaveLength(1);
    expect(problems[0]).toContain('L1.flip (L1.s2)');
    c.lessons[0].sections[0].practice = [];
    c.lessons[0].sections[1].practice = ['E1'];
    expect(validateCourse(c)).toEqual([]);
  });

  test('reports a technique whose section is not in its lesson', () => {
    const c = fixture();
    c.lessons[0].techniques[0].section = 'L1.s9';
    const problems = validateCourse(c);
    expect(problems).toHaveLength(1);
    expect(problems[0]).toContain('L1.flip');
  });

  test('reports a group assigned as homework at a lesson that does not exist', () => {
    const c = fixture();
    c.groups[0].homework = 'L9';
    const problems = validateCourse(c);
    expect(problems).toHaveLength(1);
    expect(problems[0]).toContain('G1 homework');
  });

  test('reports a solution added after a lesson that does not exist', () => {
    const c = fixture();
    c.groups[0].ex[0].sols[0].addedAfter = 'L9';
    const problems = validateCourse(c);
    expect(problems).toHaveLength(1);
    expect(problems[0]).toContain('L9');
  });

  test('reports a solution with no label, since the tabs and the generic notice name solutions by it', () => {
    const c = fixture();
    c.groups[1].ex[0].sols[0].label = ' ';
    const problems = validateCourse(c);
    expect(problems).toHaveLength(1);
    expect(problems[0]).toContain('E2.g');
  });

  test('reports help-sheet math that KaTeX cannot render, in the title too', () => {
    const c = fixture();
    c.help[0].items[0].title = String.raw`roots $\frac{1$`;
    const problems = validateCourse(c);
    expect(problems).toHaveLength(1);
    expect(problems[0]).toContain('H.quad');
  });

  test('reports a graph curve whose label falls outside the window', () => {
    const c = fixture();
    c.groups[0].ex[0].sols[0].graph!.curves![0].at = 9;
    const problems = validateCourse(c);
    expect(problems).toHaveLength(1);
    expect(problems[0]).toContain('E1.a');
    expect(problems[0]).toContain('curve 1');
  });

  test('reports a graph curve that never enters the window', () => {
    const c = fixture();
    c.groups[0].ex[0].sols[0].graph!.curves![0] = { f: () => 100, label: 'y=100', at: 1 };
    const problems = validateCourse(c);
    expect(problems).toHaveLength(2); // the label is outside too
    expect(problems.some(p => p.includes('none of it is inside'))).toBe(true);
  });

  test('reports a graph point or mark outside the window', () => {
    const c = fixture();
    c.groups[0].ex[0].sols[0].graph!.points![0].y = 7;
    c.groups[0].ex[0].sols[0].graph!.marks![1] = { from: 5, to: 6 };
    const problems = validateCourse(c);
    expect(problems).toHaveLength(2);
    expect(problems[0]).toContain('point 1');
    expect(problems[1]).toContain('mark 2');
  });

  test('reports a graph vertical line outside the window', () => {
    const c = fixture();
    c.groups[0].ex[0].sols[0].graph!.vlines = [{ x: 99, label: 'x=99' }];
    const problems = validateCourse(c);
    expect(problems).toHaveLength(1);
    expect(problems[0]).toContain('vertical line 1');
  });

  test('reports graph label math that KaTeX cannot render', () => {
    const c = fixture();
    c.groups[0].ex[0].sols[0].graph!.lines![0].label = String.raw`\frac{1`;
    const problems = validateCourse(c);
    expect(problems).toHaveLength(1);
    expect(problems[0]).toContain('E1.a graph line 1');
  });

  test('reports a number line that has curves, since it has no y axis to draw them on', () => {
    const c = fixture();
    c.groups[0].ex[0].graph = { x: [0, 1], curves: [{ f: x => x, label: 'x', at: 0.5 }] };
    const problems = validateCourse(c);
    expect(problems).toHaveLength(1);
    expect(problems[0]).toContain('E1 graph');
  });
});

import { describe, expect, test } from 'vitest';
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

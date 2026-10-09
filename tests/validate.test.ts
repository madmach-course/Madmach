import { describe, expect, test } from 'vitest';
import { validateCourse } from '../src/domain/validate';
import { fixture } from './fixture';
import { course } from '../src/content/course';

describe('validateCourse', () => {
  test('the course content has no problems', () => {
    expect(validateCourse(course)).toEqual([]);
  });

  test('the test fixture has no problems', () => {
    expect(validateCourse(fixture())).toEqual([]);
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
});

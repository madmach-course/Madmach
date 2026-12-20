import { describe, expect, test } from 'vitest';
import { courseProgress, defaultSolution, exercisesForRow, exercisesOf, firstOpenExercise, homeworkProgress, latestHomework, lessonProgress, overdueHomework, recipeRowsFor, sectionProgress, unreadCount, windowAround } from '../src/domain/course';
import type { RecipeRow } from '../src/content/types';
import { emptyProgress } from '../src/domain/progress';
import { fixture } from './fixture';

describe('course selectors', () => {
  test('exercises with no lesson are listed in the folder, not under a lesson', () => {
    const c = fixture();
    expect(exercisesOf(c, null).map(e => e.id)).toEqual(['E2']);
    expect(exercisesOf(c, 'L1').map(e => e.id)).toEqual(['E1']);
  });

  test('lesson progress counts the completed exercises under that lesson', () => {
    const c = fixture();
    const p = { ...emptyProgress(), done: { E1: true, E2: true } };
    expect(lessonProgress(c, p, 'L1')).toEqual({ done: 1, total: 1 });
    expect(lessonProgress(c, emptyProgress(), 'L1')).toEqual({ done: 0, total: 1 });
    expect(lessonProgress(c, p, 'L2')).toEqual({ done: 0, total: 0 });
  });

  test('a solution added by a later lesson is unread until it is marked read', () => {
    const c = fixture();
    c.groups[0].ex[0].sols.push({ ...c.groups[0].ex[0].sols[0], id: 'E1.b', kind: 'L2', addedAfter: 'L2' });
    expect(unreadCount(c, emptyProgress(), 'L1')).toBe(1);
    expect(unreadCount(c, { ...emptyProgress(), read: { 'E1.b': true } }, 'L1')).toBe(0);
  });

  test('solutions that came with the exercise are never unread', () => {
    expect(unreadCount(fixture(), emptyProgress(), 'L1')).toBe(0);
  });

  test('an exercise opens on its unread solution, otherwise on its first', () => {
    const c = fixture();
    const ex = c.groups[0].ex[0];
    ex.sols.push({ ...ex.sols[0], id: 'E1.b', kind: 'L2', addedAfter: 'L2' });
    expect(defaultSolution(ex, emptyProgress()).id).toBe('E1.b');
    expect(defaultSolution(ex, { ...emptyProgress(), read: { 'E1.b': true } }).id).toBe('E1.a');
  });

  test('practice starts at the first exercise not yet completed', () => {
    const c = fixture();
    const xs = [...exercisesOf(c, 'L1'), ...exercisesOf(c, null)];
    expect(firstOpenExercise(xs, { ...emptyProgress(), done: { E1: true } }).id).toBe('E2');
    expect(firstOpenExercise(xs, { ...emptyProgress(), done: { E1: true, E2: true } }).id).toBe('E1');
  });

  test('section progress counts the sections of the lesson the student has marked done', () => {
    const c = fixture();
    c.lessons[0].sections.push({ id: 'L1.s2', page: 2, title: 'more', body: '<p>text</p>' });
    const p = { ...emptyProgress(), sections: { 'L1.s2': true, 'L2.s1': true } };
    expect(sectionProgress(c.lessons[0], p)).toEqual({ done: 1, total: 2 });
    expect(sectionProgress(c.lessons[0], emptyProgress())).toEqual({ done: 0, total: 2 });
  });
});

describe('course-wide progress', () => {
  test('counts every section and every exercise as one step of the path', () => {
    const c = fixture();
    const sections = c.lessons.flatMap(l => l.sections).length, exercises = c.groups.flatMap(g => g.ex).length;
    expect(courseProgress(c, emptyProgress())).toMatchObject({ done: 0, total: sections + exercises });
    const p = { ...emptyProgress(), done: { E1: true }, sections: { [c.lessons[0].sections[0].id]: true } };
    expect(courseProgress(c, p)).toMatchObject({ done: 2, sections: { done: 1, total: sections }, exercises: { done: 1, total: exercises } });
  });
});

describe('roadmap window', () => {
  test('shows everything when the path fits', () => {
    expect(windowAround(3, 8, 10)).toEqual({ start: 0, end: 8 });
  });
  test('stays centred on the current step and clamps at both ends', () => {
    expect(windowAround(0, 30, 10)).toEqual({ start: 0, end: 10 });
    expect(windowAround(15, 30, 10)).toEqual({ start: 10, end: 20 });
    expect(windowAround(29, 30, 10)).toEqual({ start: 20, end: 30 });
  });
});

describe('homework', () => {
  test('homework progress counts only the groups the teacher assigned', () => {
    const c = fixture();
    c.groups[0].homework = 'L1';
    c.groups.push({ id: 'G3', lesson: 'L1', title: 'extra', pdf: '/ex.pdf', page: 3, ex: [{ ...c.groups[0].ex[0], id: 'E3', sols: [{ ...c.groups[0].ex[0].sols[0], id: 'E3.a' }] }] });
    const p = { ...emptyProgress(), done: { E1: true, E3: true } };
    expect(homeworkProgress(c, p, 'L1')).toEqual({ done: 1, total: 1 });
    expect(lessonProgress(c, p, 'L1')).toEqual({ done: 2, total: 2 });
  });
});

describe('homework on the cards', () => {
  /** The fixture with homework: L1 (2026-10-09) assigned G1 (E1), and L2 (2026-10-14) assigned G3 (E3, E4), which sits under L1 on the path. */
  const dated = () => {
    const c = fixture();
    c.groups[0].homework = 'L1';
    const ex = (id: string) => ({ ...c.groups[0].ex[0], id, sols: [{ ...c.groups[0].ex[0].sols[0], id: `${id}.a` }] });
    c.groups.push({ id: 'G3', lesson: 'L1', homework: 'L2', title: 'later', pdf: '/ex.pdf', page: 3, ex: [ex('E3'), ex('E4')] });
    return c;
  };
  const wed = new Date(2026, 9, 21, 12); // Wednesday 2026-10-21; the week started on Sunday 2026-10-18

  test('the latest homework is the one assigned by the most recently dated lesson, counted wherever its groups sit', () => {
    const c = dated();
    expect(latestHomework(c, { ...emptyProgress(), done: { E1: true, E3: true } })).toMatchObject({ lesson: { id: 'L2' }, done: 1, total: 2 });
  });

  test('a course whose lessons assigned no homework has no latest homework', () => {
    expect(latestHomework(fixture(), emptyProgress())).toBeNull();
    expect(latestHomework({ ...fixture(), lessons: [], groups: [] }, emptyProgress())).toBeNull();
  });

  test('homework from lessons given before this week that is not fully done is overdue, oldest first', () => {
    const c = dated();
    expect(overdueHomework(c, emptyProgress(), wed).map(h => [h.lesson.id, h.done, h.total])).toEqual([['L1', 0, 1], ['L2', 0, 2]]);
    expect(overdueHomework(c, { ...emptyProgress(), done: { E1: true } }, wed).map(h => h.lesson.id)).toEqual(['L2']);
    expect(overdueHomework(c, { ...emptyProgress(), done: { E1: true, E3: true, E4: true } }, wed)).toEqual([]);
  });

  test('homework from a lesson given this week is not overdue yet, and the week turns on Sunday', () => {
    const c = dated();
    c.lessons[1].date = '2026-10-18'; // the Sunday this week started
    expect(overdueHomework(c, emptyProgress(), wed).map(h => h.lesson.id)).toEqual(['L1']);
    expect(overdueHomework(c, emptyProgress(), new Date(2026, 9, 17, 23, 59)).map(h => h.lesson.id)).toEqual(['L1']); // Saturday before: L2 is in the future
    expect(overdueHomework(c, emptyProgress(), new Date(2026, 9, 25, 0, 0)).map(h => h.lesson.id)).toEqual(['L1', 'L2']); // next Sunday: last week's L2 is due
  });
});

describe('the recipe rows an exercise fits', () => {
  const row = (id: string, techniques: string[], groups?: string[]): RecipeRow => ({ id, when: 'w', then: 't', techniques, ...(groups ? { groups } : {}) });
  const withRows = (...rows: RecipeRow[]) => ({ ...fixture(), recipe: { title: 'r', intro: '', stages: [{ id: 's', title: 's', rows }] } });

  test('a row fits an exercise whose solution cites one of its techniques, or whose group it names', () => {
    const c = withRows(row('cited', ['L1.flip']), row('named', [], ['G1']), row('neither', ['L2.domain']));
    const e1 = c.groups[0].ex[0];
    expect(recipeRowsFor(c, e1)).toEqual(['cited', 'named']);
    expect(exercisesForRow(c, c.recipe.stages[0].rows[1]).map(e => e.id)).toEqual(c.groups.filter(g => g.id === 'G1').flatMap(g => g.ex.map(e => e.id)));
    expect(exercisesForRow(c, c.recipe.stages[0].rows[2])).toEqual([]);
  });

  test('a course without a recipe fits no rows', () => {
    const c = fixture();
    expect(recipeRowsFor(c, c.groups[0].ex[0])).toEqual([]);
  });
});

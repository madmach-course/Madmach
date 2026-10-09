import { describe, expect, test } from 'vitest';
import { defaultSolution, exercisesOf, firstOpenExercise, lessonProgress, unreadCount } from '../src/domain/course';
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
});

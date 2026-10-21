import { describe, expect, test } from 'vitest';
import { contentIds, compareFrozen, freeze } from '../src/domain/frozen';
import { fixture } from './fixture';

describe('contentIds', () => {
  test('lists every id a progress file can refer to, each with what it stands for', () => {
    const ids = contentIds(fixture());
    expect(ids.L1).toBe('lesson 1');
    expect(ids['L1.s1']).toBe('section of L1 on page 1');
    expect(ids.E1).toBe('exercise 1 on page 1 of ex.pdf');
    expect(ids['E1.a']).toBe('solution of E1');
  });

  test('leaves out groups, techniques and help entries, which progress never names', () => {
    const ids = contentIds(fixture());
    expect(ids).not.toHaveProperty('G1');
    expect(ids).not.toHaveProperty('L1.flip');
    expect(ids).not.toHaveProperty('H.quad');
  });

  test('names an exercise by the booklet file, not its folder, so moving the data folder changes nothing', () => {
    const c = fixture();
    c.groups[0].pdf = '/data/x/exercises/ex.pdf';
    expect(contentIds(c).E1).toBe(contentIds(fixture()).E1);
  });
});

describe('compareFrozen', () => {
  const current = { E1: 'exercise 1 on page 1 of ex.pdf', 'E1.a': 'solution of E1' };

  test('a list that matches the content has nothing to report', () => {
    expect(compareFrozen(current, current)).toEqual({ lost: [], unfrozen: [] });
  });

  test('a frozen id that is gone or now stands for something else is lost', () => {
    const frozen = { ...current, E2: 'exercise 2 on page 1 of ex.pdf', E1: 'exercise 9 on page 3 of ex.pdf' };
    const { lost } = compareFrozen(frozen, current);
    expect(lost).toHaveLength(2);
    expect(lost.find(m => m.startsWith('E2'))).toContain('removed');
    expect(lost.find(m => m.startsWith('E1'))).toContain('exercise 9 on page 3 of ex.pdf');
    expect(lost.find(m => m.startsWith('E1'))).toContain('exercise 1 on page 1 of ex.pdf');
  });

  test('a content id not in the list is unfrozen', () => {
    expect(compareFrozen({ E1: current.E1 }, current).unfrozen).toEqual(['E1.a']);
  });
});

describe('freeze', () => {
  test('adds the new ids and keeps the old ones', () => {
    expect(freeze({ E1: 'a' }, { E1: 'a', E2: 'b' })).toEqual({ E1: 'a', E2: 'b' });
  });

  test('refuses when a frozen id is lost, so the list can only grow', () => {
    expect(() => freeze({ E1: 'a', E3: 'c' }, { E1: 'a' })).toThrow(/E3/);
    expect(() => freeze({ E1: 'a' }, { E1: 'z' })).toThrow(/E1/);
  });
});

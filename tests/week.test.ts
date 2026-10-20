import { describe, expect, test } from 'vitest';
import { emptyProgress } from '../src/domain/progress';
import { doneSince, doneThisWeek, weekStart } from '../src/domain/week';
import { fixture } from './fixture';

describe('week start', () => {
  test('the week turns at Saturday-to-Sunday midnight', () => {
    expect(weekStart(new Date(2026, 9, 17, 23, 59))).toEqual(new Date(2026, 9, 11)); // Saturday night → the Sunday before
    expect(weekStart(new Date(2026, 9, 18, 0, 0))).toEqual(new Date(2026, 9, 18)); // Sunday midnight → that Sunday
  });

  test('on a Sunday the week starts today, at midnight', () => {
    expect(weekStart(new Date(2026, 9, 18, 15, 30))).toEqual(new Date(2026, 9, 18));
  });

  test('mid-week the start is the previous Sunday', () => {
    expect(weekStart(new Date(2026, 9, 21, 9, 0))).toEqual(new Date(2026, 9, 18)); // Wednesday
  });
});

describe('done since', () => {
  const since = new Date(2026, 9, 18); // Sunday
  test('dated ticks inside the week count, earlier ones do not', () => {
    const p = { ...emptyProgress(), done: { E1: new Date(2026, 9, 19, 10).toISOString(), E2: new Date(2026, 9, 17, 23, 59).toISOString() }, sections: { 'L1.s1': since.toISOString(), 'L2.s1': new Date(2026, 9, 10).toISOString() } };
    expect(doneSince(fixture(), p, since)).toEqual({ exercises: 1, sections: 1 });
  });

  test('undated ticks from older files and cleared ticks count toward nothing', () => {
    const p = { ...emptyProgress(), done: { E1: true, E2: false }, sections: { 'L1.s1': true } };
    expect(doneSince(fixture(), p, since)).toEqual({ exercises: 0, sections: 0 });
  });

  test('ticks on ids the course does not have are ignored', () => {
    const p = { ...emptyProgress(), done: { E99: new Date(2026, 9, 19).toISOString() } };
    expect(doneSince(fixture(), p, since)).toEqual({ exercises: 0, sections: 0 });
  });

  test('this week is counted from the most recent Sunday', () => {
    const p = { ...emptyProgress(), done: { E1: new Date(2026, 9, 18, 8).toISOString(), E2: new Date(2026, 9, 17, 8).toISOString() } };
    expect(doneThisWeek(fixture(), p, new Date(2026, 9, 21))).toEqual({ exercises: 1, sections: 0 });
  });
});

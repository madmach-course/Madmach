import { describe, expect, test } from 'vitest';
import { courses as all } from '../src/content';
import { compareFrozen, contentIds, type FrozenIds } from '../src/domain/frozen';
import frozen from '../src/content/frozen-ids.json';

/**
 * Every id that was ever pushed is in `src/content/frozen-ids.json`; students' progress files refer to them.
 * A lost id is a content mistake to undo. A new id is recorded with `npm run freeze-ids`. The one hand edit allowed is
 * correcting an entry whose page or printed number was mistyped, when the item itself is the same.
 */
const frozenOf = (slug: string): FrozenIds => (frozen as Record<string, FrozenIds>)[slug] ?? {};
// a private course is on this machine only: no clone keeps progress for it, so nothing of it is frozen
const courses = all.filter(c => !c.private);

describe('frozen ids', () => {
  test.each(courses.map(c => [c.slug, c] as const))('every pushed id of %s still means what it meant', (slug, c) => {
    const { lost } = compareFrozen(frozenOf(slug), contentIds(c));
    expect(lost, 'progress files refer to these ids: restore them, or if only a page or printed number was corrected, fix the entry').toEqual([]);
  });

  test.each(courses.map(c => [c.slug, c] as const))('every id of %s is frozen', (slug, c) => {
    const { unfrozen } = compareFrozen(frozenOf(slug), contentIds(c));
    expect(unfrozen, 'new ids are not frozen yet: run `npm run freeze-ids`').toEqual([]);
  });
});

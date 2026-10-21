import type { Course } from '../content/types';

/**
 * id → what it stands for, for every id a progress file can refer to.
 *
 * A student's `progress/<slug>.json` names exercises, solutions, sections and lessons by id, and every clone keeps
 * its own copy, so an id that is pushed must keep meaning the same thing forever. `src/content/frozen-ids.json`
 * records every pushed id with what it stands for; the check fails when one is lost or recycled, and when a new
 * id is not yet recorded (`npm run freeze-ids` records it). The one hand edit allowed is correcting an entry's
 * page or printed number when the item itself is unchanged.
 */
export type FrozenIds = Record<string, string>;

const basename = (p: string) => p.slice(p.lastIndexOf('/') + 1);

/** The ids of a course's content that progress names: lessons, sections, exercises and solutions, each with what it is. */
export function contentIds(course: Course): FrozenIds {
  const ids: FrozenIds = {};
  for (const l of course.lessons) {
    ids[l.id] = `lesson ${l.n}`;
    for (const s of l.sections) ids[s.id] = `section of ${l.id} on page ${s.page}`;
  }
  for (const g of course.groups) {
    for (const e of g.ex) {
      ids[e.id] = `exercise ${e.num} on page ${g.page} of ${basename(g.pdf)}`;
      for (const s of e.sols) ids[s.id] = `solution of ${e.id}`;
    }
  }
  return ids;
}

/** What separates the frozen list from the content: `lost` says what happened to each frozen id that no longer holds; `unfrozen` lists content ids the list lacks. */
export function compareFrozen(frozen: FrozenIds, current: FrozenIds): { lost: string[]; unfrozen: string[] } {
  const lost: string[] = [];
  for (const [id, was] of Object.entries(frozen)) {
    const now = current[id];
    if (now === undefined) lost.push(`${id} (${was}) was removed`);
    else if (now !== was) lost.push(`${id} was ${was} and is now ${now}`);
  }
  const unfrozen = Object.keys(current).filter(id => !(id in frozen));
  return { lost, unfrozen };
}

/** The frozen list with the content's new ids added. Throws when a frozen id is lost: the list only grows. */
export function freeze(frozen: FrozenIds, current: FrozenIds): FrozenIds {
  const { lost } = compareFrozen(frozen, current);
  if (lost.length) throw new Error(`frozen ids are lost; restore them or put them back under the same meaning:\n${lost.join('\n')}`);
  return { ...frozen, ...current };
}

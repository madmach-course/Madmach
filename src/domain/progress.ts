/**
 * One completion mark. A string is the ISO moment (`toISOString()`) the item was ticked; `true` is a tick from
 * a file saved before ticks were dated; `false` or absent is not done. Readers test truthiness, so every tick is a tick.
 */
export type Tick = boolean | string;

/** The course everything from before there were courses belongs to: old course-less URLs and the root `progress.json`. */
export const LEGACY_COURSE = 'mechina';

/** What the student has done in one course, and how they have set the app up, keyed by content id. Persisted as `progress/<slug>.json` by the dev server. */
export interface Progress {
  done: Record<string, Tick>; // exercise id → completed (and when)
  read: Record<string, boolean>; // solution id → read (only matters for solutions with addedAfter)
  sections: Record<string, Tick>; // lesson section id → studied (and when)
  folded: Record<string, boolean>; // lesson id → folded in the learning path
  mode: 'explain' | 'math'; // how solutions are shown
}

export const emptyProgress = (): Progress => ({ done: {}, read: {}, sections: {}, folded: {}, mode: 'explain' });

/** A tick made now. */
export const tickNow = (): Tick => new Date().toISOString();

/** When a tick was made: null when it is undated or the item is not done. */
export function tickedAt(v: Tick | undefined): Date | null {
  return typeof v === 'string' ? new Date(v) : null;
}

/** A dated tick is an ISO 8601 date-time: it starts like one and `Date.parse` makes sense of it. */
const ISO_DATE_TIME = /^\d{4}-\d{2}-\d{2}T/;
export const isTick = (v: unknown): v is Tick =>
  typeof v === 'boolean' || (typeof v === 'string' && ISO_DATE_TIME.test(v) && !Number.isNaN(Date.parse(v)));

/** A progress file saved before a field existed gets that field's empty value, so older files still load. */
export function upgradeProgress(v: unknown): unknown {
  if (!v || typeof v !== 'object' || Array.isArray(v)) return v;
  return { ...emptyProgress(), ...v };
}

export function isProgress(v: unknown): v is Progress {
  const p = v as Progress;
  const map = (m: unknown, ok: (x: unknown) => boolean) => !!m && typeof m === 'object' && !Array.isArray(m) && Object.values(m).every(ok);
  const flag = (x: unknown) => typeof x === 'boolean';
  return !!p && typeof p === 'object' && map(p.done, isTick) && map(p.read, flag) && map(p.sections, isTick) && map(p.folded, flag) && (p.mode === 'explain' || p.mode === 'math');
}

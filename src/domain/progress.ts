/** What the student has done, and how they have set the app up, keyed by content id. Persisted as progress.json by the dev server. */
export interface Progress {
  done: Record<string, boolean>; // exercise id → completed
  read: Record<string, boolean>; // solution id → read (only matters for solutions with addedAfter)
  sections: Record<string, boolean>; // lesson section id → studied
  folded: Record<string, boolean>; // lesson id → folded in the learning path
  mode: 'explain' | 'math'; // how solutions are shown
}

export const emptyProgress = (): Progress => ({ done: {}, read: {}, sections: {}, folded: {}, mode: 'explain' });

/** A progress file saved before a field existed gets that field's empty value, so older files still load. */
export function upgradeProgress(v: unknown): unknown {
  if (!v || typeof v !== 'object' || Array.isArray(v)) return v;
  return { ...emptyProgress(), ...v };
}

export function isProgress(v: unknown): v is Progress {
  const p = v as Progress;
  const map = (m: unknown) => !!m && typeof m === 'object' && !Array.isArray(m) && Object.values(m).every(x => typeof x === 'boolean');
  return !!p && typeof p === 'object' && map(p.done) && map(p.read) && map(p.sections) && map(p.folded) && (p.mode === 'explain' || p.mode === 'math');
}

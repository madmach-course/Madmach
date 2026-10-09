/** What the student has done, keyed by content id. Persisted as progress.json by the dev server. */
export interface Progress {
  done: Record<string, boolean>; // exercise id → completed
  read: Record<string, boolean>; // solution id → read (only matters for solutions with addedAfter)
  mode: 'explain' | 'math'; // how solutions are shown
}

export const emptyProgress = (): Progress => ({ done: {}, read: {}, mode: 'explain' });

export function isProgress(v: unknown): v is Progress {
  const p = v as Progress;
  const map = (m: unknown) => !!m && typeof m === 'object' && !Array.isArray(m) && Object.values(m).every(x => typeof x === 'boolean');
  return !!p && typeof p === 'object' && map(p.done) && map(p.read) && (p.mode === 'explain' || p.mode === 'math');
}

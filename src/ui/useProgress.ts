import { useCallback, useEffect, useRef, useState } from 'react';
import type { Progress } from '../domain/progress';

type Load = { status: 'loading' } | { status: 'error'; message: string } | { status: 'ready' };

/** One course's progress from the dev server's /api/progress/<course>; every update is saved back in order. */
export function useProgress(course: string) {
  const [load, setLoad] = useState<Load>({ status: 'loading' });
  const [progress, setProgress] = useState<Progress | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);
  const current = useRef<Progress | null>(null);
  const queue = useRef<Promise<void>>(Promise.resolve());

  const url = `/api/progress/${course}`;
  useEffect(() => {
    let live = true; // a course change mid-fetch: the old course's answer is dropped
    current.current = null;
    setProgress(null);
    setLoad({ status: 'loading' });
    fetch(url)
      .then(async r => { if (!r.ok) throw new Error(await r.text()); return r.json() as Promise<Progress>; })
      .then(p => { if (!live) return; current.current = p; setProgress(p); setLoad({ status: 'ready' }); })
      .catch((e: Error) => { if (live) setLoad({ status: 'error', message: e.message }); });
    return () => { live = false; };
  }, [url]);

  /** Apply `change` to the latest progress, save it, and return the new progress. */
  const update = useCallback((change: (p: Progress) => Progress): Progress | null => {
    if (!current.current) return null;
    const next = change(current.current);
    current.current = next;
    setProgress(next);
    queue.current = queue.current
      .then(() => fetch(url, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(next) }))
      .then(async r => { if (!r.ok) throw new Error(await r.text()); setSaveError(null); })
      .catch((e: Error) => setSaveError(e.message));
    return next;
  }, [url]);

  return { load, progress, saveError, update };
}

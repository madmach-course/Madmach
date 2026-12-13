/* Geometry for drawings (`Graph` in the content types), in math units; the view maps them to pixels. */

export type Pt = [number, number];

/** A tick step for a span: 1, 2 or 5 times a power of ten, so that at most `maxTicks` fit; whole units as long as a few fit, like graph paper. */
export function tickStep(span: number, maxTicks = 14): number {
  const raw = span / maxTicks;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 5].map(m => m * mag).find(v => v >= raw) ?? 10 * mag;
  return step < 1 && span >= 3 ? 1 : step;
}

/** The tick values inside [min, max], free of floating-point noise; given the axis length in pixels, spaced so that they stay legible. */
export function ticks(min: number, max: number, px?: number): number[] {
  const step = tickStep(max - min, px === undefined ? 14 : Math.min(14, Math.max(4, Math.floor(px / 22))));
  const out: number[] = [];
  for (let v = Math.ceil(min / step - 1e-9) * step; v <= max + 1e-9; v += step) out.push(+v.toFixed(10));
  return out;
}

const lerp = (p: Pt, q: Pt, t: number): Pt => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];

/**
 * The curve sampled across the window, as polylines clipped to it. A polyline breaks where the curve is undefined,
 * leaves the window, or jumps from one side of it to the other within one step (an asymptote).
 * `n` is high because a step that lands beside an asymptote must already be out of the window there, or the break is missed.
 * `extraXs` are sampled too, so that a vertex named as a point is drawn sharp.
 */
export function tracePolylines(f: (x: number) => number, x: [number, number], y: [number, number], extraXs: number[] = [], n = 1000): Pt[][] {
  const xs = new Set<number>();
  for (let i = 0; i <= n; i++) xs.add(x[0] + ((x[1] - x[0]) * i) / n);
  for (const v of extraXs) if (v >= x[0] && v <= x[1]) xs.add(v);
  const pts = [...xs].sort((a, b) => a - b).map((v): Pt | null => { const yv = f(v); return Number.isFinite(yv) ? [v, yv] : null; });

  const lines: Pt[][] = [];
  let cur: Pt[] = [];
  const flush = () => { if (cur.length > 1) lines.push(cur); cur = []; };
  for (let i = 0; i + 1 < pts.length; i++) {
    const p = pts[i], q = pts[i + 1];
    if (!p || !q || (p[1] < y[0] && q[1] > y[1]) || (p[1] > y[1] && q[1] < y[0])) { flush(); continue; }
    const dy = q[1] - p[1];
    let t0 = 0, t1 = 1;
    if (dy !== 0) {
      const ta = (y[0] - p[1]) / dy, tb = (y[1] - p[1]) / dy;
      t0 = Math.max(0, Math.min(ta, tb)); t1 = Math.min(1, Math.max(ta, tb));
    } else if (p[1] < y[0] || p[1] > y[1]) { flush(); continue; }
    if (t0 > t1) { flush(); continue; }
    if (t0 > 0 || cur.length === 0) { flush(); cur.push(lerp(p, q, t0)); }
    cur.push(lerp(p, q, t1));
    if (t1 < 1) flush();
  }
  flush();
  return lines;
}

/** A number as a student would write it: at most two decimals, no trailing zeros, no "-0". */
export const fmt = (v: number): string => { const s = (Math.round(v * 100) / 100).toString(); return s === '-0' ? '0' : s; };

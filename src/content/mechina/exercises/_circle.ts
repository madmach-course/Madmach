import type { Curve, Graph, Point } from '../../types';

const r = String.raw;

/*
 * Unit-circle drawings for trigonometric equations: the teacher marks the solution points of one period on the
 * circle before writing the general solution (lesson 5). Every number is in math units; labels are raw TeX.
 */

export const D = Math.PI / 180;

/** The unit circle as two curves: the upper and the lower half. */
export const circle = (upAt = -0.55, downAt = 0.55): Curve[] => [
  { f: x => Math.sqrt(1 - x * x), label: r`x^2+y^2=1`, at: upAt, side: 'above' },
  { f: x => -Math.sqrt(1 - x * x), label: r`r=1`, at: downAt, side: 'below' },
];

/** The ray from the origin at `deg` degrees, drawn to the circle (or on through it when `through`). */
export const ray = (deg: number, label: string, through = false): Curve => {
  const c = Math.cos(deg * D), s = Math.sin(deg * D), m = s / c;
  const lo = through ? -1.3 : Math.min(0, c), hi = through ? 1.3 : Math.max(0, c);
  return { f: x => (x >= lo && x <= hi ? m * x : NaN), label, at: c / 2, side: s >= 0 ? 'below' : 'above', tone: 'b' };
};

export type Side = 'above' | 'below' | 'left' | 'right';

/** The point on the unit circle at `deg` degrees. The label side defaults to the side away from the origin. */
export const pt = (deg: number, label: string, side?: Side, tone: 'a' | 'b' = 'a'): Point => {
  const c = Math.cos(deg * D), s = Math.sin(deg * D);
  const auto: Side = Math.abs(c) > 0.3 ? (c > 0 ? 'right' : 'left') : s > 0 ? 'above' : 'below';
  return { x: c, y: s, label, side: side ?? auto, tone };
};

/** The window that shows the whole circle with room for labels. */
export const W = { x: [-1.5, 1.5] as [number, number], y: [-1.5, 1.5] as [number, number] };

export interface CirclePoint {
  deg: number;
  label: string;
  side?: Side;
  tone?: 'a' | 'b';
}

/**
 * The unit circle with the given points marked (angles in degrees) and an unlabelled ray drawn to each one (the point carries the label).
 * `extra` adds a horizontal line (the $y=\tfrac12$ a sine equation reads off) or more points.
 */
export const circleWith = (pts: CirclePoint[], extra: Partial<Graph> = {}): Graph => ({
  ...W,
  ...extra,
  // a ray to a point on the y axis would be vertical, which a curve (a function of x) cannot draw: those points get no ray
  curves: [...circle(), ...pts.filter(p => Math.abs(Math.cos(p.deg * D)) > 1e-9).map(p => ray(p.deg, '')), ...(extra.curves ?? [])],
  points: [...pts.map(p => pt(p.deg, p.label, p.side, p.tone)), ...(extra.points ?? [])],
});

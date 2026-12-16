import { useLayoutEffect, useRef, useState, type CSSProperties, type PointerEvent as RPointerEvent, type ReactNode } from 'react';
import type { Graph as Spec, Mark, Tone } from '../content/types';
import { fmt, ticks, tracePolylines } from '../domain/graph';
import { Html } from './Html';

/*
 * A drawing from the content (`Graph`): a coordinate plane or a number line. The scale is the same on both axes
 * and follows the card's width; labels are KaTeX laid over the SVG. On a plane the pointer traces the curves.
 */

const PAD = { l: 30, r: 30, t: 26, b: 30 }; // room for the arrowheads, the axis letters and the outer labels
const LANE = 26; // number line: the height of one condition lane

/** The content width of a block, kept current as it is resized. */
function useWidth() {
  const ref = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(0);
  useLayoutEffect(() => {
    const el = ref.current!;
    const ro = new ResizeObserver(([e]) => setW(e.contentRect.width));
    ro.observe(el);
    setW(el.clientWidth);
    return () => ro.disconnect();
  }, []);
  return [ref, w] as const;
}

type Side = 'above' | 'below' | 'left' | 'right';
const SHIFT: Record<Side, string> = {
  above: 'translate(-50%, calc(-100% - 7px))',
  below: 'translate(-50%, 7px)',
  left: 'translate(calc(-100% - 7px), -50%)',
  right: 'translate(7px, -50%)',
};
const tone = (t: Tone | undefined, dflt: Tone | 'text') => `tone-${t ?? dflt}`;

/** A TeX label anchored at a pixel position, placed by a CSS transform so that its size need not be known. */
function Label({ x, y, shift, tex, className = '' }: { x: number; y: number; shift: string; tex: string; className?: string }) {
  return <div className={`g-lbl g-later ${className}`} style={{ left: x, top: y, transform: shift } as CSSProperties}><Html html={`$${tex}$`} /></div>;
}

const isLane = (m: Mark) => m.tone === 'a' || m.tone === 'b';
/** Whether a mark's left (`from`) or right (`to`) end is drawn filled. */
const shut = (m: Mark, end: 'from' | 'to') => m.closed === true || m.closed === end;

export function Graph({ g }: { g: Spec }) {
  const [ref, w] = useWidth();
  return (
    <figure className="graph" dir="ltr">
      <div ref={ref} className="g-box">{w > 0 && (g.y ? <Plane g={g} y={g.y} w={w} /> : <NumberLine g={g} w={w} />)}</div>
    </figure>
  );
}

function Plane({ g, y, w }: { g: Spec; y: [number, number]; w: number }) {
  const [x0, x1] = g.x, [y0, y1] = y;
  const u = (w - PAD.l - PAD.r) / (x1 - x0); // px per unit on x, and on y too unless the y axis has its own scale
  // a metrics chart (named axes) or a stretched drawing is as tall as a card allows and lets y take its own scale; any other keeps one scale on both axes
  const uy = g.axes || g.stretch ? ((w - PAD.l - PAD.r) * 0.55) / (y1 - y0) : u;
  const h = PAD.t + PAD.b + (y1 - y0) * uy;
  const px = (v: number) => PAD.l + (v - x0) * u;
  const py = (v: number) => PAD.t + (y1 - v) * uy;
  const L = PAD.l, R = w - PAD.r, T = PAD.t, B = h - PAD.b;
  const ax = py(Math.min(Math.max(0, y0), y1)), ay = px(Math.min(Math.max(0, x0), x1)); // where the axes lie
  const originShown = x0 <= 0 && 0 <= x1 && y0 <= 0 && 0 <= y1;
  const xTicks = ticks(x0, x1, R - L), yTicks = ticks(y0, y1, B - T);
  const [hover, setHover] = useState<number | null>(null);
  const hoverAt = (e: RPointerEvent<SVGSVGElement>) => { const r = e.currentTarget.getBoundingClientRect(); return Math.min(x1, Math.max(x0, x0 + (e.clientX - r.left - PAD.l) / u)); };

  const pointXs = (g.points ?? []).map(p => p.x);
  const curves = (g.curves ?? []).map(c => ({
    ...c,
    d: tracePolylines(c.f, g.x, y, pointXs).map(l => 'M' + l.map(([a, b]) => `${px(a).toFixed(1)} ${py(b).toFixed(1)}`).join('L')),
  }));
  const labels: ReactNode[] = [];
  curves.forEach((c, i) => c.label && labels.push(<Label key={`c${i}`} x={px(c.at)} y={py(c.f(c.at))} tex={c.label} className={tone(c.tone, 'a')}
    shift={c.side === 'above' ? 'translate(6px, calc(-100% - 4px))' : 'translate(6px, 4px)'} />));
  (g.lines ?? []).forEach((l, i) => l.label && labels.push(<Label key={`l${i}`} x={R} y={py(l.y)} tex={l.label} shift={l.side === 'below' ? 'translate(-100%, 3px)' : 'translate(-100%, calc(-100% - 3px))'} className="tone-text2" />));
  (g.vlines ?? []).forEach((l, i) => l.label && labels.push(<Label key={`v${i}`} x={px(l.x)} y={B} tex={l.label} shift="translate(-50%, 5px)" className="tone-text2" />));
  (g.points ?? []).forEach((p, i) => p.label && labels.push(<Label key={`p${i}`} x={px(p.x)} y={py(p.y)} tex={p.label} shift={SHIFT[p.side ?? 'above']} className={tone(p.tone, 'text')} />));
  const marks = (g.marks ?? []).map(m => ({ ...m, a: Math.max(m.from, x0), b: Math.min(m.to, x1) })).filter(m => m.a < m.b);
  marks.forEach((m, i) => m.label && labels.push(<Label key={`m${i}`} x={(px(m.a) + px(m.b)) / 2} y={ax + 30} tex={m.label} shift="translate(-50%, 0)" className={tone(m.tone, 'in')} />));

  return (
    <>
      <svg className="g-svg" width={w} height={h} aria-hidden
        onPointerDown={e => { e.currentTarget.setPointerCapture(e.pointerId); setHover(hoverAt(e)); }}
        onPointerMove={e => setHover(hoverAt(e))}
        onPointerUp={() => setHover(null)} onPointerLeave={() => setHover(null)} onPointerCancel={() => setHover(null)}>
        <g className="g-grid">
          {xTicks.map(v => <line key={v} x1={px(v)} x2={px(v)} y1={T} y2={B} />)}
          {yTicks.map(v => <line key={v} x1={L} x2={R} y1={py(v)} y2={py(v)} />)}
        </g>
        <g className="g-axes">
          <line x1={L - 8} x2={R + 8} y1={ax} y2={ax} />
          <path d={`M${R + 12} ${ax}l-8 -4v8z`} />
          {g.axes ? <text className="name" x={R + 8} y={ax + 30} textAnchor="end">{g.axes.x}</text> : <text className="var" x={R + 16} y={ax + 15}>x</text>}
          <line x1={ay} x2={ay} y1={B + 8} y2={T - 8} />
          <path d={`M${ay} ${T - 12}l-4 8h8z`} />
          <text className={g.axes ? 'name' : 'var'} x={ay + 8} y={T - 10}>{g.axes?.y ?? 'y'}</text>
          {xTicks.filter(v => v !== 0 || !originShown).map(v => <g key={v}><line x1={px(v)} x2={px(v)} y1={ax - 3} y2={ax + 3} /><text x={px(v)} y={ax + 15} textAnchor="middle">{fmt(v)}</text></g>)}
          {yTicks.filter(v => v !== 0 || !originShown).map(v => <g key={v}><line x1={ay - 3} x2={ay + 3} y1={py(v)} y2={py(v)} /><text x={ay - 7} y={py(v) + 4} textAnchor="end">{fmt(v)}</text></g>)}
          {originShown && <text x={ay - 6} y={ax + 15} textAnchor="end">0</text>}
        </g>
        {(g.lines ?? []).map((l, i) => <line key={i} className="g-ref" x1={L} x2={R} y1={py(l.y)} y2={py(l.y)} />)}
        {(g.vlines ?? []).map((l, i) => <line key={i} className="g-ref" x1={px(l.x)} x2={px(l.x)} y1={T} y2={B} />)}
        {curves.map((c, i) => c.d.map((d, j) => <path key={`${i}.${j}`} className={`g-curve ${tone(c.tone, 'a')} ${i ? 'd1' : ''}`} d={d} pathLength={1} />))}
        <g className="g-later">
          {marks.map((m, i) => (
            <g key={i} className={tone(m.tone, 'in')}>
              <path className="g-mark" d={`M${px(m.a)} ${ax}L${px(m.b)} ${ax}`} pathLength={1} />
              {m.from >= x0 && <circle className={`g-end ${shut(m, 'from') ? 'closed' : ''}`} cx={px(m.a)} cy={ax} r={4.5} />}
              {m.to <= x1 && <circle className={`g-end ${shut(m, 'to') ? 'closed' : ''}`} cx={px(m.b)} cy={ax} r={4.5} />}
            </g>
          ))}
          {(g.points ?? []).map((p, i) => <circle key={i} className={`${p.open ? 'g-end' : 'g-pt'} ${tone(p.tone, 'text')}`} cx={px(p.x)} cy={py(p.y)} r={p.open ? 4.5 : 3.5} />)}
        </g>
        {hover !== null && (
          <g className="g-tracer">
            <line className="g-hair" x1={px(hover)} x2={px(hover)} y1={T} y2={B} />
            {curves.map((c, i) => { const v = c.f(hover); return Number.isFinite(v) && v >= y0 && v <= y1 ? <circle key={i} className={`g-trace ${tone(c.tone, 'a')}`} cx={px(hover)} cy={py(v)} r={4.5} /> : null; })}
          </g>
        )}
      </svg>
      {labels}
      {hover !== null && (
        <div className="g-read" style={{ left: Math.min(Math.max(px(hover), 60), w - 60) }}>
          <span>x = {fmt(hover)}</span>
          {curves.map((c, i) => <span key={i} className={tone(c.tone, 'a')}>y = {Number.isFinite(c.f(hover)) ? fmt(c.f(hover)) : '—'}</span>)}
        </div>
      )}
    </>
  );
}

function NumberLine({ g, w }: { g: Spec; w: number }) {
  const [x0, x1] = g.x;
  const u = (w - PAD.l - PAD.r) / (x1 - x0);
  const px = (v: number) => PAD.l + (v - x0) * u;
  const L = PAD.l, R = w - PAD.r;
  const all = (g.marks ?? []).map(m => ({ ...m, a: Math.max(m.from, x0), b: Math.min(m.to, x1) })).filter(m => m.a < m.b);
  const lanes = all.filter(isLane), onAxis = all.filter(m => !isLane(m));
  const top = lanes.length ? 26 : 8; // room above the first lane for its label
  const laneY = (i: number) => top + i * LANE;
  const ax = top + lanes.length * LANE + (lanes.length ? 4 : 2);
  const h = ax + 54;

  const bar = (m: typeof all[number], y: number, i: number, arrows: boolean) => (
    <g key={i} className={`${tone(m.tone, 'in')} ${i ? `d${Math.min(i, 3)}` : ''}`}>
      <path className="g-mark" d={`M${px(m.a)} ${y}L${px(m.b)} ${y}`} pathLength={1} />
      {m.from >= x0 ? <circle className={`g-end g-later ${shut(m, 'from') ? 'closed' : ''}`} cx={px(m.a)} cy={y} r={4.5} /> : arrows && <path className="g-head g-later" d={`M${L - 6} ${y}l8 -4v8z`} />}
      {m.to <= x1 ? <circle className={`g-end g-later ${shut(m, 'to') ? 'closed' : ''}`} cx={px(m.b)} cy={y} r={4.5} /> : arrows && <path className="g-head g-later" d={`M${R + 6} ${y}l-8 -4v8z`} />}
    </g>
  );
  return (
    <>
      <svg className="g-svg nl" width={w} height={h} aria-hidden>
        <g className="g-axes">
          <line x1={L - 8} x2={R + 8} y1={ax} y2={ax} />
          <path d={`M${R + 12} ${ax}l-8 -4v8z`} />
          <text className="var" x={R + 16} y={ax + 15}>x</text>
          {ticks(x0, x1, R - L).map(v => <g key={v}><line x1={px(v)} x2={px(v)} y1={ax - 3} y2={ax + 3} /><text x={px(v)} y={ax + 16} textAnchor="middle">{fmt(v)}</text></g>)}
        </g>
        {lanes.map((m, i) => bar(m, laneY(i), i, true))}
        {onAxis.map((m, i) => bar(m, ax, lanes.length + i, false))}
      </svg>
      {lanes.map((m, i) => m.label && <Label key={`l${i}`} x={(px(m.a) + px(m.b)) / 2} y={laneY(i)} tex={m.label} shift="translate(-50%, calc(-100% - 4px))" className={tone(m.tone, 'in')} />)}
      {onAxis.map((m, i) => m.label && <Label key={`a${i}`} x={(px(m.a) + px(m.b)) / 2} y={ax + 30} tex={m.label} shift="translate(-50%, 0)" className={tone(m.tone, 'in')} />)}
    </>
  );
}

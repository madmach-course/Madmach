import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { LimitLab as Lab } from '../content/types';
import { fmt, ticks, tracePolylines } from '../domain/graph';
import { Html } from './Html';

/*
 * The ε-δ lab: $\lim_{x\to a}f(x)=L$ drawn on axes. The band $L\pm\varepsilon$ is what is required, the strip $a\pm\delta$ is
 * what is chosen, and the definition holds when, inside the strip, the curve leaves the box only through its sides. The δ is
 * the proof's, a variant of it that breaks, or the student's own; the lab finds the worst x in the strip and says whether it works.
 */

const H = 360, PAD = { l: 44, r: 16, t: 16, b: 30 };

/** A number for the readouts: small ones keep two significant digits, others two decimals. */
const num = (v: number) => (Math.abs(v) > 0 && Math.abs(v) < 0.1 ? v.toPrecision(2) : fmt(v));

/** The worst point of the punctured strip $0<|x-a|<\delta$: the largest $|f(x)-L|$, or a point where f is undefined. */
function worst(lab: Lab, L: number, d: number) {
  let best = { x: lab.a, v: NaN, gap: -1, undefinedAt: false };
  const n = 1600;
  for (let i = 1; i < n; i++) {
    const x = lab.a - d + (2 * d * i) / n;
    if (Math.abs(x - lab.a) < 1e-12) continue;
    const v = lab.f(x);
    if (!Number.isFinite(v)) return { x, v, gap: Infinity, undefinedAt: Number.isNaN(v) };
    const gap = Math.abs(v - L);
    if (gap > best.gap) best = { x, v, gap, undefinedAt: false };
  }
  return best;
}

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

export function LimitLab({ labs, start }: { labs: Lab[]; start: string }) {
  const [id, setId] = useState(start);
  const lab = labs.find(l => l.id === id) ?? labs[0];
  const [eps, setEps] = useState(lab.eps[2]);
  const [choice, setChoice] = useState(lab.choices.length ? 0 : -1); // -1: by hand
  const [manual, setManual] = useState((lab.x[1] - lab.x[0]) / 8);
  const [L, setL] = useState(lab.L);
  const [showBound, setShowBound] = useState(true);
  const [ref, w] = useWidth();

  const pick = (next: Lab) => {
    setId(next.id); setEps(next.eps[2]); setChoice(next.choices.length ? 0 : -1); setManual((next.x[1] - next.x[0]) / 8); setL(next.L);
  };

  const maxDelta = (lab.x[1] - lab.x[0]) / 2;
  const d = choice >= 0 ? lab.choices[choice].delta(eps) : manual;
  const bad = useMemo(() => worst(lab, L, d), [lab, L, d]);
  const ok = bad.gap < eps;

  const [x0, x1] = lab.x, [y0, y1] = lab.y;
  const R = w - PAD.r, B = H - PAD.b;
  const px = (v: number) => PAD.l + ((v - x0) / (x1 - x0)) * (R - PAD.l);
  const py = (v: number) => PAD.t + ((y1 - v) / (y1 - y0)) * (B - PAD.t);
  const clampY = (v: number) => Math.min(Math.max(v, y0), y1), clampX = (v: number) => Math.min(Math.max(v, x0), x1);
  // a jump of more than a quarter of the window between two samples is a jump of f, not a steep stretch: the line breaks there
  const path = (f: (x: number) => number) => tracePolylines(f, lab.x, lab.y).map(l => 'M' + l.map(([a, b], i) =>
    `${i && Math.abs(b - l[i - 1][1]) > (y1 - y0) / 4 ? 'M' : ''}${px(a).toFixed(1)} ${py(b).toFixed(1)}`).join('L').replace(/LM/g, 'M'));
  const inStrip = (x: number) => Math.abs(x - lab.a) < d && x !== lab.a;
  const escaping = path(x => (inStrip(x) && Math.abs(lab.f(x) - L) >= eps ? lab.f(x) : NaN));
  const bound = lab.bound && choice === 0 && showBound ? lab.bound : null;
  const zone = bound ? [clampX(lab.a - bound.r), clampX(lab.a + bound.r)] : null;
  const ax = py(clampY(0)), ay = px(clampX(0));
  const xt = w ? ticks(x0, x1, R - PAD.l) : [], yt = ticks(y0, y1, B - PAD.t);
  const side = bad.v > L ? 'התקרה' : 'הרצפה';

  return (
    <div className="lab">
      <div className="lab-top">
        <div className="seg lab-pick" role="group" aria-label="פונקציה">
          {labs.map(l => <button key={l.id} className={l.id === lab.id ? 'on' : ''} aria-pressed={l.id === lab.id} onClick={() => pick(l)}>{l.title}</button>)}
        </div>
        <Html as="div" className="lab-f" html={`$\\lim\\limits_{x\\to${fmt(lab.a)}}${lab.fTex}${lab.free ? '' : `=${fmt(lab.L)}`}$`} />
      </div>

      <div className="lab-ctl">
        <label className="lab-row">
          <span className="lab-k"><Html html="$\varepsilon$" /> <span className="lab-hint">נתון: לא בוחרים</span></span>
          <input type="range" min={lab.eps[0]} max={lab.eps[1]} step={(lab.eps[1] - lab.eps[0]) / 200} value={eps} onChange={e => setEps(+e.target.value)} />
          <span className="lab-v">{num(eps)}</span>
        </label>
        {lab.free && (
          <label className="lab-row">
            <span className="lab-k"><Html html="$L$" /> <span className="lab-hint">הגבול שמנסים</span></span>
            <input type="range" min={lab.free[0]} max={lab.free[1]} step={0.01} value={L} onChange={e => setL(+e.target.value)} />
            <span className="lab-v">{num(L)}</span>
          </label>
        )}
        <div className="lab-row">
          <span className="lab-k"><Html html="$\delta$" /> <span className="lab-hint">אתם בוחרים</span></span>
          <div className="lab-choices" role="group" aria-label="בחירת δ">
            {lab.choices.map((c, i) => (
              <button key={i} className={`chip ${choice === i ? 'on' : ''} ${i === 0 ? 'proof' : 'broken'}`} aria-pressed={choice === i} onClick={() => setChoice(i)}>
                <span className="lab-tag">{i === 0 ? 'ההוכחה' : 'שבור?'}</span><Html html={`$${c.tex}$`} />
              </button>
            ))}
            <button className={`chip ${choice === -1 ? 'on' : ''}`} aria-pressed={choice === -1} onClick={() => { setManual(Math.min(d, maxDelta)); setChoice(-1); }}>ידני</button>
          </div>
          <span className="lab-v">{num(d)}</span>
        </div>
        {choice === -1 && (
          <label className="lab-row">
            <span className="lab-k" />
            <input type="range" min={maxDelta / 200} max={maxDelta} step={maxDelta / 400} value={manual} onChange={e => setManual(+e.target.value)} aria-label="δ" />
            <span className="lab-v" />
          </label>
        )}
      </div>

      <div className={`lab-status ${ok ? 'ok' : 'bad'}`} role="status">
        {ok ? (
          <><b>עובד ✓</b> לכל <Html html="$x$" /> עם <Html html="$0<|x-a|<\delta$" /> הערך <Html html="$f(x)$" /> בתוך הרצועה: הגרף יוצא מהמלבן רק דרך הדפנות. הרחוק ביותר: <Html html={`$|f(x)-L|\\approx${num(bad.gap)}<\\varepsilon$`} /></>
        ) : bad.undefinedAt ? (
          <><b>נשבר ✗</b> בתוך הקטע יש <Html html={`$x\\approx${num(bad.x)}$`} /> שבו <Html html="$f$" /> לא מוגדרת.</>
        ) : !Number.isFinite(bad.gap) || bad.gap > 10 * (y1 - y0) ? (
          <><b>נשבר ✗</b> הקטע מגיע עד לאסימפטוטה: ליד <Html html={`$x\\approx${num(bad.x)}$`} /> הפונקציה עפה לאינסוף ויוצאת מהמלבן.</>
        ) : (
          <><b>נשבר ✗</b> ב־<Html html={`$x\\approx${num(bad.x)}$`} />, בתוך הקטע, <Html html={`$f(x)\\approx${num(bad.v)}$`} />, ו־<Html html={`$|f(x)-L|\\approx${num(bad.gap)}\\ge\\varepsilon$`} />: הגרף יוצא מהמלבן דרך {side}.</>
        )}
      </div>

      <figure className="graph lab-graph" dir="ltr">
        <div ref={ref} className="g-box">
          {w > 0 && (
            <svg className="g-svg" width={w} height={H} role="img" aria-label="גרף הפונקציה עם רצועת אפסילון וקטע דלתא">
              {zone && <rect className="lab-zone" x={px(zone[0])} y={PAD.t} width={px(zone[1]) - px(zone[0])} height={B - PAD.t} />}
              <g className="g-grid">
                {xt.map(v => <line key={v} x1={px(v)} x2={px(v)} y1={PAD.t} y2={B} />)}
                {yt.map(v => <line key={v} x1={PAD.l} x2={R} y1={py(v)} y2={py(v)} />)}
              </g>
              <rect className="lab-band" x={PAD.l} y={py(clampY(L + eps))} width={R - PAD.l} height={py(clampY(L - eps)) - py(clampY(L + eps))} />
              <rect className="lab-strip" x={px(clampX(lab.a - d))} y={PAD.t} width={px(clampX(lab.a + d)) - px(clampX(lab.a - d))} height={B - PAD.t} />
              <rect className={`lab-box ${ok ? 'ok' : 'bad'}`} x={px(clampX(lab.a - d))} y={py(clampY(L + eps))} width={px(clampX(lab.a + d)) - px(clampX(lab.a - d))} height={py(clampY(L - eps)) - py(clampY(L + eps))} />
              <g className="g-axes">
                <line x1={PAD.l} x2={R} y1={ax} y2={ax} />
                <line x1={ay} x2={ay} y1={PAD.t} y2={B} />
                {xt.map(v => <text key={v} x={px(v)} y={B + 18} textAnchor="middle">{fmt(v)}</text>)}
                {yt.map(v => <text key={v} x={PAD.l - 6} y={py(v) + 4} textAnchor="end">{fmt(v)}</text>)}
                <text className="var" x={R - 4} y={ax - 6} textAnchor="end">x</text>
                <text className="var" x={ay + 6} y={PAD.t + 12}>y</text>
              </g>
              {[L + eps, L - eps].map((v, i) => v > y0 && v < y1 && <g key={i} className="lab-eps"><line x1={PAD.l} x2={R} y1={py(v)} y2={py(v)} /><text x={R - 4} y={py(v) + (i ? 14 : -5)} textAnchor="end">{i ? 'L−ε' : 'L+ε'} = {num(v)}</text></g>)}
              {[lab.a - d, lab.a + d].map((v, i) => v > x0 && v < x1 && <g key={i} className="lab-del"><line x1={px(v)} x2={px(v)} y1={PAD.t} y2={B} /><text x={px(v) + (i ? 4 : -4)} y={PAD.t + 12} textAnchor={i ? 'start' : 'end'}>{i ? 'a+δ' : 'a−δ'}</text></g>)}
              {bound && [1, -1].map(s => {
                const xa = clampX(lab.a - Math.min(bound.r, lab.a - x0)), xb = clampX(lab.a + Math.min(bound.r, x1 - lab.a));
                return <line key={s} className="lab-bound" x1={px(xa)} y1={py(L + s * bound.k * (xa - lab.a))} x2={px(xb)} y2={py(L + s * bound.k * (xb - lab.a))} />;
              })}
              <svg x={PAD.l} y={PAD.t} width={R - PAD.l} height={B - PAD.t} viewBox={`${PAD.l} ${PAD.t} ${R - PAD.l} ${B - PAD.t}`} overflow="hidden">
                {path(lab.f).map((p, i) => <path key={i} className="lab-curve" d={p} />)}
                {escaping.map((p, i) => <path key={`e${i}`} className="lab-escape" d={p} />)}
              </svg>
              <circle className="lab-hole" cx={px(lab.a)} cy={py(L)} r={4.5} />
              {!ok && Number.isFinite(bad.v) && bad.v > y0 && bad.v < y1 && <circle className="lab-worst" cx={px(bad.x)} cy={py(bad.v)} r={5} />}
            </svg>
          )}
        </div>
      </figure>

      <div className="lab-legend">
        <span><i className="sw band" />הרצועה <Html html="$L\pm\varepsilon$" />: הדרישה</span>
        <span><i className="sw strip" />הקטע <Html html="$a\pm\delta$" />: הבחירה</span>
        <span><i className="sw hole" />הנקודה <Html html="$(a,L)$" />: לא נבדקת</span>
        {!ok && <span><i className="sw escape" />איפה הגרף בורח</span>}
        {lab.bound && choice === 0 && (
          <label className="lab-boundtoggle"><input type="checkbox" checked={showBound} onChange={e => setShowBound(e.target.checked)} /><i className="sw bound" />החסם של ההוכחה: <Html html={`$${lab.bound.tex}$`} />{Number.isFinite(lab.bound.r) && <> (באזור האפור)</>}</label>
        )}
      </div>

      {choice > 0 && lab.choices[choice].why && <Html as="div" className="lab-why" html={lab.choices[choice].why!} />}
      <Html as="div" className="lab-note" html={lab.note} />
    </div>
  );
}

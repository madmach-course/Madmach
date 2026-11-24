import type { Course, Exercise } from '../content/types';
import { defaultSolution, isUnread } from '../domain/course';
import type { Progress } from '../domain/progress';
import { Graph } from './Graph';
import { Html } from './Html';
import { kindLabel, lessonN, lookups } from './index';
import { ideasOf } from './SheetView';

/** Per-session view state of solutions: which one is picked, how far it is revealed, which "למה?" are open. */
export interface SolutionUI {
  active: Record<string, string>; // exercise id → solution id
  stage: Record<string, 0 | 1 | 2>; // solution id → hidden / answer / steps
  why: Record<string, boolean>; // `${solutionId}:${step}` → open
}

interface Props {
  course: Course;
  ex: Exercise;
  progress: Progress;
  ui: SolutionUI;
  setUI: (change: (ui: SolutionUI) => SolutionUI) => void;
  onMode: (mode: Progress['mode']) => void;
  onRead: (solutionId: string) => void;
  onRef: (refId: string) => void;
  onIdea: (id: string) => void;
}

function Chip({ course, id, onRef }: { course: Course; id: string; onRef: (id: string) => void }) {
  const r = lookups(course).refs.get(id)!;
  return r.kind === 'technique'
    ? <button className="chip" data-ref={id} onClick={() => onRef(id)}><span className="k">שיעור {r.lesson!.n}</span><Html html={r.title} /></button>
    : <button className="chip help" data-ref={id} onClick={() => onRef(id)}><span className="k">∑ נוסחאות</span><Html html={r.title} /></button>;
}

export function SolutionView({ course, ex, progress, ui, setUI, onMode, onRead, onRef, onIdea }: Props) {
  const { groupOf, refs } = lookups(course);
  const s = ex.sols.find(x => x.id === ui.active[ex.id]) ?? defaultSolution(ex, progress);
  const stage = ui.stage[s.id] ?? 0;
  const reveal = (n: 0 | 1 | 2) => setUI(u => ({ ...u, stage: { ...u.stage, [s.id]: n } }));
  const unread = isUnread(s, progress);
  const ideas = (course.sheet?.tags[s.id] ?? []).map(id => ideasOf(course).get(id)?.idea).filter(i => !!i);

  return (
    <div className="sol">
      {ex.sols.length > 1 && (
        <div className="sol-tabs">
          {ex.sols.map(x => (
            <button key={x.id} className={`sol-tab ${x.id === s.id ? 'on' : ''}`} onClick={() => setUI(u => ({ ...u, active: { ...u.active, [ex.id]: x.id } }))}>
              {kindLabel(course, x)} · {x.label}{isUnread(x, progress) && <span className="dot" />}
            </button>
          ))}
        </div>
      )}
      {s.kind === 'generic' && (
        <div className="generic-note">
          <b>פתרון כללי.</b> {groupOf.get(ex.id)!.lesson ? 'נכתב לפני שהנושא נלמד בשיעור.' : 'הנושא עוד לא נלמד בשיעור.'} המרצה עשוי ללמד דרך אחרת — אחרי השיעור יתווסף פתרון לפי השיטה שלו.
        </div>
      )}
      {unread && <div className="new-note"><span className="pill new">חדש</span> פתרון שנוסף אחרי שיעור {lessonN(course, s.addedAfter!)}.</div>}
      <div className="sol-bar">
        <div className="seg mode-seg">
          <button className={progress.mode === 'explain' ? 'on' : ''} onClick={() => onMode('explain')}>עם הסברים</button>
          <button className={progress.mode === 'math' ? 'on' : ''} onClick={() => onMode('math')}>מתמטיקה בלבד</button>
        </div>
      </div>

      {stage === 0 ? (
        <button className="btn primary" onClick={() => reveal(1)}>הצגת התשובה</button>
      ) : (
        <>
          <div className="answer"><span className="lbl">תשובה</span><Html className="val" html={s.answer} /><button className="btn ghost fold" title="הסתרת התשובה" onClick={() => reveal(0)}>הסתרה</button></div>
          {s.graph && <Graph g={s.graph} />}
          {stage === 1 && <button className="btn" onClick={() => reveal(2)}>הצגת הפתרון המלא</button>}
          {stage === 2 && ideas.length > 0 && (
            <div className="sol-ideas"><span className="lbl">רעיון</span>{ideas.map(i => <button key={i.id} className="chip idea" title="פתיחה בדף הטכניקות" onClick={() => onIdea(i.id)}>{i.title}</button>)}</div>
          )}
          {stage === 2 && progress.mode === 'math' && (
            <div className="mathsol">{s.math.map((line, i) => <Html as="div" className="ml" key={i} html={line} />)}</div>
          )}
          {stage === 2 && progress.mode === 'explain' && (
            <ol className="steps">
              {s.steps.map((st, i) => {
                const key = `${s.id}:${i}`, open = !!ui.why[key];
                return (
                  <li className="step" key={key}>
                    <Html html={st.t} />
                    {(st.why || st.refs.length > 0) && (
                      <div className="step-refs">
                        {st.refs.map(id => <Chip key={id} course={course} id={id} onRef={onRef} />)}
                        <button className={`why-btn ${open ? 'on' : ''}`} onClick={() => setUI(u => ({ ...u, why: { ...u.why, [key]: !open } }))}>{open ? 'הסתרה' : 'למה?'}</button>
                      </div>
                    )}
                    {open && (
                      <div className="why">
                        {st.why && <Html html={st.why} />}
                        {st.refs.map(id => {
                          const r = refs.get(id)!;
                          return (
                            <div className="wref" key={id}>
                              <div className="wt"><Html html={r.title} /></div>
                              <Html as="div" html={r.body} />
                              <button onClick={() => onRef(id)}>{r.kind === 'technique' ? 'פתיחה בשיעור ←' : 'פתיחה בדף הנוסחאות ←'}</button>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </li>
                );
              })}
            </ol>
          )}
        </>
      )}
      {stage === 2 && (
        <div className="sol-foot">
          {s.addedAfter && (unread ? <button className="btn primary" onClick={() => { setUI(u => ({ ...u, active: { ...u.active, [ex.id]: s.id } })); onRead(s.id); }}>קראתי ✓</button> : <span className="src">סומן כנקרא</span>)}
          <button className="btn ghost" onClick={() => reveal(1)}>קיפול הפתרון המלא</button>
        </div>
      )}
    </div>
  );
}

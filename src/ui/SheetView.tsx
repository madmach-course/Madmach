import { useEffect, useState, type ReactNode } from 'react';
import type { Course, Exercise, Idea, IdeaFamily } from '../content/types';
import type { Progress } from '../domain/progress';
import { CourseRing } from './CourseRing';
import { Graph } from './Graph';
import { Html } from './Html';
import { lessonN, lookups } from './index';

interface Props {
  course: Course;
  idea: string | null; // the idea to scroll to; null: the top, where the map is
  jump: number; // bumped when the table of contents asks for an idea again
  sideToggle: ReactNode;
  progress: Progress;
  onIdea: (id: string | null) => void;
  onExercise: (id: string) => void;
}

/** Whether the sheet shows each idea's fully worked example, or only the idea, its steps and the short examples; remembered per browser. */
const KEY = 'sheet-examples';
const readShown = () => { try { return localStorage.getItem(KEY) !== 'off'; } catch { return true; } };
const saveShown = (on: boolean) => { try { localStorage.setItem(KEY, on ? 'on' : 'off'); } catch { /* private window */ } };

/** The ideas of the sheet by id, with the family each is in. */
export function ideasOf(course: Course): Map<string, { idea: Idea; family: IdeaFamily }> {
  return new Map((course.sheet?.families ?? []).flatMap(family => family.ideas.map(idea => [idea.id, { idea, family }] as const)));
}

/** For each idea, the homework exercises whose solutions apply it, in course order. */
function exercisesUsing(course: Course): Map<string, Exercise[]> {
  const tags = course.sheet?.tags ?? {};
  const out = new Map<string, Exercise[]>();
  for (const g of course.groups) for (const e of g.ex) {
    const used = new Set(e.sols.flatMap(s => tags[s.id] ?? []));
    for (const id of used) out.set(id, [...(out.get(id) ?? []), e]);
  }
  return out;
}

/** The techniques sheet: the map from each kind of question to the ideas that solve it, then the ideas in their families. */
export function SheetView({ course, idea, jump, sideToggle, progress, onIdea, onExercise }: Props) {
  const sheet = course.sheet!;
  const [examples, setExamples] = useState(readShown);
  const byId = ideasOf(course);
  const using = exercisesUsing(course);
  useEffect(() => {
    if (idea) document.getElementById(`sh-${idea}`)?.scrollIntoView();
    else document.querySelector('.d-scroll')?.scrollTo({ top: 0 });
  }, [idea, jump]);
  const toggle = (on: boolean) => { setExamples(on); saveShown(on); };
  const chip = (id: string) => {
    const i = byId.get(id)?.idea;
    return i ? <button key={id} className={`chip idea ${idea === id ? 'on' : ''}`} onClick={() => onIdea(id)}>{i.title}</button> : null;
  };

  return (
    <>
      <header className="a-bar d-bar material">
        {sideToggle}
        <span className="t">דף טכניקות</span>
        <div className="seg mode-seg" role="group" aria-label="תצוגה">
          <button className={examples ? 'on' : ''} aria-pressed={examples} onClick={() => toggle(true)}>עם דוגמה מלאה</button>
          <button className={examples ? '' : 'on'} aria-pressed={!examples} onClick={() => toggle(false)}>רעיונות בלבד</button>
        </div>
        <CourseRing course={course} progress={progress} />
      </header>
      <div className="d-scroll">
        <div className={`a-content mb ${examples ? '' : 'bare'}`}>
          <div className="eyebrow">{course.title}</div>
          <h1>דף טכניקות</h1>
          <p className="sub">לא בטוחים מאיפה להתחיל? מוצאים במפה את סוג השאלה, ושם הרעיונות שפותרים אותה, לפי הסדר. כל רעיון עובד בהרבה סוגי שאלות, ולכן מופיע עם דוגמאות מכמה סוגים.</p>

          <section className="sh-map" id="sh-map" aria-label="מפה">
            <h2 className="mb-lesson"><span>מפה</span>מאיפה מתחילים</h2>
            {sheet.map.map(t => (
              <div key={t.title} className="sh-topic">
                <h3>{t.title}</h3>
                <ul>
                  {t.rows.map((r, k) => (
                    <li key={k} className="sh-row">
                      <div className="sh-ask"><span className="sh-l">שיעור {lessonN(course, r.lesson)}</span><Html html={r.ask} /></div>
                      <div className="sh-chain">{r.ideas.map((id, n) => <span key={id} className="sh-link">{n > 0 && <span className="sh-arrow" aria-hidden>←</span>}{chip(id)}</span>)}</div>
                      <div className="sh-pit"><span className="k">מלכודת</span><Html html={r.pitfall} /></div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <nav className="mb-toc" aria-label="רעיונות">
            {sheet.families.map(f => (
              <div key={f.id} className="mb-toc-l">
                <div className="mb-toc-h">{f.title}</div>
                <div className="mb-toc-ms">{f.ideas.map(i => <button key={i.id} className={idea === i.id ? 'on' : ''} onClick={() => onIdea(i.id)}>{i.title}</button>)}</div>
              </div>
            ))}
          </nav>

          {sheet.families.map(f => (
            <section key={f.id} id={`sh-f-${f.id}`}>
              <h2 className="mb-lesson"><span>{f.title}</span></h2>
              {f.ideas.map(i => <IdeaCard key={i.id} course={course} i={i} exercises={using.get(i.id) ?? []} onExercise={onExercise} />)}
            </section>
          ))}
        </div>
      </div>
    </>
  );
}

function IdeaCard({ course, i, exercises, onExercise }: { course: Course; i: Idea; exercises: Exercise[]; onExercise: (id: string) => void }) {
  const { groupOf } = lookups(course);
  return (
    <article className="mb-card flow" id={`sh-${i.id}`}>
      <h3>{i.title} <span className="sh-l">משיעור {lessonN(course, i.lesson)}</span></h3>
      <div className="sh-why"><span className="k">למה זה עובד</span><Html html={i.why} /></div>
      {i.steps && (
        <ol className="mb-steps">{i.steps.map((t, k) => <li key={k}><Html as="div" className="mb-t" html={t} /></li>)}</ol>
      )}
      <div className="mb-ex-only">
        <div className="mb-example"><span className="k">דוגמה מלאה</span><Html as="div" html={i.example.prob} /></div>
        <ol className="mb-steps sh-ex-steps">{i.example.steps.map((t, k) => <li key={k}><Html as="div" html={t} /></li>)}</ol>
        <div className="mb-answer"><span className="k">תשובה</span><Html as="div" html={i.example.answer} /></div>
        {i.example.graph && <Graph g={i.example.graph} />}
      </div>
      <div className="sh-more">
        <span className="k">עוד דוגמאות</span>
        <ul>
          {i.more.map((m, k) => (
            <li key={k}>
              <span className="sh-l">שיעור {lessonN(course, m.lesson)}</span>
              <Html as="div" className="sh-prob" html={m.prob} />
              <Html as="div" className="sh-move" html={m.move} />
            </li>
          ))}
        </ul>
      </div>
      {exercises.length > 0 && (
        <div className="mb-refs">
          <span className="k">בתרגילי הבית</span>
          {exercises.map(e => {
            const g = groupOf.get(e.id)!;
            return <button key={e.id} className="chip hw" title={g.title} onClick={() => onExercise(e.id)}>{g.lesson && <span className="k">שיעור {lessonN(course, g.lesson)}</span>}{e.num}</button>;
          })}
        </div>
      )}
    </article>
  );
}

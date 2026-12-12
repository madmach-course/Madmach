import { Fragment } from 'react';
import type { Course, Exercise, Lesson, Section } from '../content/types';
import type { Progress } from '../domain/progress';
import { Graph } from './Graph';
import { Html } from './Html';
import { CheckIcon } from './Icons';
import { SolutionView, type SolutionUI } from './SolutionView';
import { lookups, pdfHref } from './index';

interface Props {
  lesson: Lesson;
  prefix: string;
  progress: Progress;
  popped: string | null; // the id whose check was just turned on, for its animation
  onToggleSection: (sectionId: string) => void;
  /** Given on the full lesson: each section's `practice` exercises are shown at its end. */
  practice?: PracticeProps;
}

export interface PracticeProps {
  course: Course;
  sol: SolutionUI; // shared with the desk, so a solution opened here is still open there
  setSol: (change: (ui: SolutionUI) => SolutionUI) => void;
  onExercise: (exerciseId: string) => void; // opens the exercise on the practice desk
  onToggleDone: (exerciseId: string) => void;
  onMode: (mode: Progress['mode']) => void;
  onRead: (solutionId: string) => void;
  onRef: (exerciseId: string, refId: string) => void;
  onIdea: (id: string) => void;
}

/** Where a section's body shows its next drawing (`Section.graphs`). */
export const GRAPH = '<graph/>';

/** A lesson in the order it was taught; each technique is anchored where it is taught (`${prefix}-tech-${id}`), and each section can be marked as studied. */
export function LessonFlow({ lesson, prefix, progress, popped, onToggleSection, practice }: Props) {
  return (
    <div className="flow">
      {lesson.sections.map(s => (
        <section className={`l-sec ${progress.sections[s.id] ? 'done' : ''}`} id={`${prefix}-sec-${s.id}`} key={s.id}>
          <div className="l-sech">
            <h2><Html html={s.title} /></h2>
            <button className={`check ${progress.sections[s.id] ? 'on' : ''} ${popped === s.id ? 'pop' : ''}`} title={progress.sections[s.id] ? 'נלמד' : 'סימון כנלמד'} aria-label="נלמד" aria-pressed={!!progress.sections[s.id]} onClick={() => onToggleSection(s.id)}><CheckIcon /></button>
          </div>
          {s.takeaway ? (
            <>
              <div className="l-take">
                <div className="lt-k">מה לוקחים מכאן</div>
                <Html as="div" html={s.takeaway} />
                <Techniques lesson={lesson} section={s.id} prefix={prefix} />
              </div>
              <div className="l-proof">
                <div className="lt-k">הוכחות ודוגמאות</div>
                <Body s={s} />
              </div>
            </>
          ) : (
            <>
              <Body s={s} />
              <Techniques lesson={lesson} section={s.id} prefix={prefix} />
            </>
          )}
          <a className="src" href={pdfHref(lesson.pdf, s.page)} target="_blank" rel="noopener">עמוד {s.page} במקור ↗</a>
          {s.book && <a className="src src-book" href={pdfHref(s.book.pdf, s.book.page)} target="_blank" rel="noopener">{s.book.label} ↗</a>}
          {practice && s.practice?.length ? <Practice ids={s.practice} progress={progress} popped={popped} {...practice} /> : null}
        </section>
      ))}
    </div>
  );
}

/** A section's text with its drawings in their places. */
function Body({ s }: { s: Section }) {
  return s.body.split(GRAPH).map((part, i) => (
    <Fragment key={i}>
      {i > 0 && s.graphs?.[i - 1] && <Graph g={s.graphs[i - 1]} />}
      {part && <Html as="div" html={part} />}
    </Fragment>
  ));
}

function Techniques({ lesson, section, prefix }: { lesson: Lesson; section: string; prefix: string }) {
  return lesson.techniques.filter(t => t.section === section).map(t => (
    <div className="tech-anchor" id={`${prefix}-tech-${t.id}`} key={t.id}>
      <div className="ta-k">טכניקה</div>
      <div className="ta-t"><Html html={t.title} /></div>
      <div className="ta-r"><Html html={t.rule} /></div>
    </div>
  ));
}

/** The exercises a section makes solvable, between it and the next one: try each here, reveal the answer and then the full solution, as on the desk. */
function Practice({ ids, progress, popped, ...p }: PracticeProps & { ids: string[]; progress: Progress; popped: string | null }) {
  const { exerciseById } = lookups(p.course);
  const xs = ids.map(id => exerciseById.get(id)!);
  return (
    <div className="l-practice">
      <div className="lp-h"><span className="lp-k">תרגול</span><span className="lp-t">מה שאפשר לפתור עכשיו</span><span className="lp-n">{xs.filter(x => progress.done[x.id]).length}/{xs.length}</span></div>
      {xs.map(x => <PracticeExercise key={x.id} ex={x} progress={progress} popped={popped} {...p} />)}
    </div>
  );
}

function PracticeExercise({ ex, progress, popped, course, sol, setSol, onExercise, onToggleDone, onMode, onRead, onRef, onIdea }: PracticeProps & { ex: Exercise; progress: Progress; popped: string | null }) {
  const g = lookups(course).groupOf.get(ex.id)!, done = !!progress.done[ex.id];
  return (
    <div className={`lp-ex ${done ? 'done' : ''}`}>
      <div className="lp-exh">
        <button className={`check ${done ? 'on' : ''} ${popped === ex.id ? 'pop' : ''}`} title={done ? 'הושלם' : 'סימון כהושלם'} aria-label="הושלם" aria-pressed={done} onClick={() => onToggleDone(ex.id)}><CheckIcon /></button>
        <span className="lp-name">{g.title.split(/[,:]/)[0]} · {ex.num}</span>
        <button className="btn ghost lp-open" onClick={() => onExercise(ex.id)}>פתיחה בתרגול ←</button>
      </div>
      <Html as="div" className="lp-prob" html={ex.prob} />
      {ex.graph && <Graph g={ex.graph} />}
      <SolutionView course={course} ex={ex} progress={progress} ui={sol} setUI={setSol} onMode={onMode} onRead={onRead} onRef={id => onRef(ex.id, id)} onIdea={onIdea} />
    </div>
  );
}

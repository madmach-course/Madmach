import { Fragment, useState } from 'react';
import type { Course, Exercise, Lesson } from '../content/types';
import { defaultSolution } from '../domain/course';
import type { Progress } from '../domain/progress';
import { Graph } from './Graph';
import { Html } from './Html';
import { CheckIcon } from './Icons';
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

interface PracticeProps {
  course: Course;
  onExercise: (exerciseId: string) => void; // opens the exercise on the practice desk, with its full solution
  onToggleDone: (exerciseId: string) => void;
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
          {s.body.split(GRAPH).map((part, i) => (
            <Fragment key={i}>
              {i > 0 && s.graphs?.[i - 1] && <Graph g={s.graphs[i - 1]} />}
              {part && <Html as="div" html={part} />}
            </Fragment>
          ))}
          {lesson.techniques.filter(t => t.section === s.id).map(t => (
            <div className="tech-anchor" id={`${prefix}-tech-${t.id}`} key={t.id}>
              <div className="ta-k">טכניקה</div>
              <div className="ta-t"><Html html={t.title} /></div>
              <div className="ta-r"><Html html={t.rule} /></div>
            </div>
          ))}
          <a className="src" href={pdfHref(lesson.pdf, s.page)} target="_blank" rel="noopener">עמוד {s.page} במקור ↗</a>
          {s.book && <a className="src src-book" href={pdfHref(s.book.pdf, s.book.page)} target="_blank" rel="noopener">{s.book.label} ↗</a>}
          {practice && s.practice?.length ? <Practice ids={s.practice} progress={progress} popped={popped} {...practice} /> : null}
        </section>
      ))}
    </div>
  );
}

/** The exercises a section makes solvable, between it and the next one: try each here, check the answer, open the full solution on the desk. */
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

function PracticeExercise({ ex, progress, popped, course, onExercise, onToggleDone }: PracticeProps & { ex: Exercise; progress: Progress; popped: string | null }) {
  const [shown, setShown] = useState(false);
  const g = lookups(course).groupOf.get(ex.id)!, done = !!progress.done[ex.id];
  return (
    <div className={`lp-ex ${done ? 'done' : ''}`}>
      <div className="lp-exh">
        <button className={`check ${done ? 'on' : ''} ${popped === ex.id ? 'pop' : ''}`} title={done ? 'הושלם' : 'סימון כהושלם'} aria-label="הושלם" aria-pressed={done} onClick={() => onToggleDone(ex.id)}><CheckIcon /></button>
        <span className="lp-name">{g.title.split(/[,:]/)[0]} · {ex.num}</span>
      </div>
      <Html as="div" className="lp-prob" html={ex.prob} />
      {ex.graph && <Graph g={ex.graph} />}
      {shown && <div className="answer"><span className="lbl">תשובה</span><Html className="val" html={defaultSolution(ex, progress).answer} /></div>}
      <div className="lp-actions">
        <button className="btn ghost" onClick={() => setShown(!shown)}>{shown ? 'הסתרת התשובה' : 'הצגת התשובה'}</button>
        <button className="btn ghost" onClick={() => onExercise(ex.id)}>לפתרון המלא ←</button>
      </div>
    </div>
  );
}

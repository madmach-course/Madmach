import { Fragment } from 'react';
import type { Lesson } from '../content/types';
import type { Progress } from '../domain/progress';
import { Graph } from './Graph';
import { Html } from './Html';
import { CheckIcon } from './Icons';
import { pdfHref } from './index';

interface Props {
  lesson: Lesson;
  prefix: string;
  progress: Progress;
  popped: string | null; // the id whose check was just turned on, for its animation
  onToggleSection: (sectionId: string) => void;
}

/** Where a section's body shows its next drawing (`Section.graphs`). */
export const GRAPH = '<graph/>';

/** A lesson in the order it was taught; each technique is anchored where it is taught (`${prefix}-tech-${id}`), and each section can be marked as studied. */
export function LessonFlow({ lesson, prefix, progress, popped, onToggleSection }: Props) {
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
        </section>
      ))}
    </div>
  );
}

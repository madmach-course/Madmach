import type { Lesson } from '../content/types';
import { Html } from './Html';
import { pdfHref } from './index';

/** A lesson in the order it was taught; each technique is anchored where it is taught (`${prefix}-tech-${id}`). */
export function LessonFlow({ lesson, prefix }: { lesson: Lesson; prefix: string }) {
  return (
    <div className="flow">
      {lesson.sections.map(s => (
        <section className="l-sec" id={`${prefix}-sec-${s.id}`} key={s.id}>
          <h2><Html html={s.title} /></h2>
          <Html as="div" html={s.body} />
          {lesson.techniques.filter(t => t.section === s.id).map(t => (
            <div className="tech-anchor" id={`${prefix}-tech-${t.id}`} key={t.id}>
              <div className="ta-k">טכניקה</div>
              <div className="ta-t"><Html html={t.title} /></div>
              <div className="ta-r"><Html html={t.rule} /></div>
            </div>
          ))}
          <a className="src" href={pdfHref(lesson.pdf, s.page)} target="_blank" rel="noopener">עמוד {s.page} במקור ↗</a>
        </section>
      ))}
    </div>
  );
}

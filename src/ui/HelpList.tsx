import type { Course } from '../content/types';
import { Html } from './Html';
import { pdfHref } from './index';

/** The re-authored help sheet; each entry is anchored as `${prefix}-help-${id}`. */
export function HelpList({ course, prefix }: { course: Course; prefix: string }) {
  return (
    <div className="help compact">
      {course.help.map(g => (
        <div key={g.group}>
          <h3>{g.group}</h3>
          {g.items.map(i => (
            <div className="h-item" id={`${prefix}-help-${i.id}`} key={i.id}>
              <Html as="div" className="ht" html={i.title} />
              <Html as="div" html={`$$${i.tex}$$`} />
            </div>
          ))}
        </div>
      ))}
      {course.helpPdfs.map(f => <p key={f}><a className="src" href={pdfHref(f, 1)} target="_blank" rel="noopener">דף הנוסחאות המקורי ↗</a></p>)}
    </div>
  );
}

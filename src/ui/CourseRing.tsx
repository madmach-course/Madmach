import type { Course } from '../content/types';
import { courseProgress } from '../domain/course';
import type { Progress } from '../domain/progress';
import { Ring } from './Icons';

/** How close the student is to finishing the whole path: a donut with the percentage beside it, in the top bar. */
export function CourseRing({ course, progress }: { course: Course; progress: Progress }) {
  const c = courseProgress(course, progress);
  const pct = c.total ? Math.round((100 * c.done) / c.total) : 0;
  const title = `${c.done} מתוך ${c.total} שלבים · ${c.sections.done}/${c.sections.total} נושאים · ${c.exercises.done}/${c.exercises.total} תרגילים`;
  return (
    <div className="c-ring" title={title} role="img" aria-label={`${pct}% מהמסלול הושלמו. ${title}`}>
      <Ring done={c.done} total={c.total} size={22} /><span className="pct">{pct}%</span>
    </div>
  );
}

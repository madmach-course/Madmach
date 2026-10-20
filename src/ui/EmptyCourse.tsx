import type { Course } from '../content/types';
import { PlainPage } from './PlainPage';

/** A registered course that has no lessons yet: nothing to land on. */
export function EmptyCourse({ course }: { course: Course }) {
  return (
    <PlainPage title={course.title}>
      {course.code && <div className="eyebrow">{course.code}</div>}
      <h1>{course.title}</h1>
      <p className="sub">עוד אין כאן שיעורים. כשיתווסף השיעור הראשון, הוא יופיע כאן.</p>
    </PlainPage>
  );
}

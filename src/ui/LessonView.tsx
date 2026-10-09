import type { ReactNode } from 'react';
import { course } from '../content/course';
import type { Lesson, LessonId } from '../content/types';
import { lessonProgress } from '../domain/course';
import type { Progress } from '../domain/progress';
import { LessonFlow } from './LessonFlow';
import { pdfHref } from './index';

interface Props { lesson: Lesson; sideToggle: ReactNode; progress: Progress; onStart: (lesson: LessonId) => void }

/** The full lesson, read top to bottom before practising. */
export function LessonView({ lesson, sideToggle, progress, onStart }: Props) {
  const p = lessonProgress(course, progress, lesson.id);
  return (
    <>
      <header className="a-bar d-bar material">
        {sideToggle}
        <span className="t">שיעור {lesson.n} · {lesson.title}</span>
        <a className="src" href={pdfHref(lesson.pdf, 1)} target="_blank" rel="noopener">PDF ↗</a>
      </header>
      <div className="d-scroll" key={lesson.id}>
        <div className="a-content">
          <div className="eyebrow">שיעור {lesson.n} · {lesson.teacher}</div>
          <h1>{lesson.title}</h1>
          <p className="sub">{lesson.subtitle}</p>
          <div className="l-meta"><span>{p.done}/{p.total} תרגילים הושלמו</span><a className="src" href={pdfHref(lesson.pdf, 1)} target="_blank" rel="noopener">המקור (PDF) ↗</a></div>
          <LessonFlow lesson={lesson} prefix="dl" />
          {p.total > 0 && <button className="d-start" onClick={() => onStart(lesson.id)}><span>מתחילים לתרגל</span><span>{p.done}/{p.total} ←</span></button>}
        </div>
      </div>
    </>
  );
}

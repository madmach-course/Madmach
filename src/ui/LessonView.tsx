import { useEffect, type ReactNode } from 'react';
import type { Course, Lesson, LessonId } from '../content/types';
import { lessonProgress, sectionProgress } from '../domain/course';
import type { Progress } from '../domain/progress';
import { CourseRing } from './CourseRing';
import { LessonFlow } from './LessonFlow';
import { pdfHref } from './index';

interface Props { course: Course; lesson: Lesson; section: string | null; jump: number; sideToggle: ReactNode; progress: Progress; popped: string | null; onStart: (lesson: LessonId) => void; onToggleSection: (sectionId: string) => void; onExercise: (exerciseId: string) => void; onToggleDone: (exerciseId: string) => void }

/** The full lesson, read top to bottom before practising. */
export function LessonView({ course, lesson, section, jump, sideToggle, progress, popped, onStart, onToggleSection, onExercise, onToggleDone }: Props) {
  const p = lessonProgress(course, progress, lesson.id), sp = sectionProgress(lesson, progress);
  // when the lesson opens, or the sidebar asks for a section: ticking a section moves the URL on without scrolling
  useEffect(() => { if (section) document.getElementById(`dl-sec-${section}`)?.scrollIntoView(); }, [lesson.id, jump]);
  return (
    <>
      <header className="a-bar d-bar material">
        {sideToggle}
        <span className="t">שיעור {lesson.n} · {lesson.title}</span>
        <a className="src" href={pdfHref(lesson.pdf, 1)} target="_blank" rel="noopener">PDF ↗</a>
        <CourseRing course={course} progress={progress} />
      </header>
      <div className="d-scroll" key={lesson.id}>
        <div className="a-content">
          <div className="eyebrow">שיעור {lesson.n} · {lesson.teacher}</div>
          <h1>{lesson.title}</h1>
          <p className="sub">{lesson.subtitle}</p>
          <div className="l-meta"><span>{sp.done}/{sp.total} נושאים נלמדו</span><span>{p.done}/{p.total} תרגילים הושלמו</span><a className="src" href={pdfHref(lesson.pdf, 1)} target="_blank" rel="noopener">המקור (PDF) ↗</a></div>
          <LessonFlow lesson={lesson} prefix="dl" progress={progress} popped={popped} onToggleSection={onToggleSection} practice={{ course, onExercise, onToggleDone }} />
          {p.total > 0 && <button className="d-start" onClick={() => onStart(lesson.id)}><span>מתחילים לתרגל</span><span>{p.done}/{p.total} ←</span></button>}
        </div>
      </div>
    </>
  );
}

import type { ReactNode } from 'react';
import { course } from '../content/course';
import type { Exercise, LessonId } from '../content/types';
import { exercisesOf, unreadIn } from '../domain/course';
import type { Progress } from '../domain/progress';
import { HelpList } from './HelpList';
import { Html } from './Html';
import { CheckIcon } from './Icons';
import { LessonFlow } from './LessonFlow';
import { SolutionView, type SolutionUI } from './SolutionView';
import { groupOf, lessonById, pdfHref } from './index';

interface Props {
  ex: Exercise;
  col: LessonId | null; // lesson shown in the lesson column
  help: boolean;
  sideToggle: ReactNode;
  progress: Progress;
  popped: string | null;
  sol: SolutionUI;
  setSol: (change: (ui: SolutionUI) => SolutionUI) => void;
  onGo: (exerciseId: string) => void;
  onFullLesson: (id: LessonId) => void;
  onToggleDone: (exerciseId: string) => void;
  onHelp: (open: boolean) => void;
  onMode: (mode: Progress['mode']) => void;
  onRead: (solutionId: string) => void;
  onRef: (refId: string) => void;
}

/** Practice: lesson | one exercise | help sheet (folded unless opened). */
export function Desk(p: Props) {
  const g = groupOf.get(p.ex.id)!;
  const xs = exercisesOf(course, g.lesson), i = xs.indexOf(p.ex), lesson = p.col ? lessonById.get(p.col) : undefined;
  return (
    <>
      <header className="a-bar d-bar material">
        {p.sideToggle}
        <span className="t">{g.lesson ? `שיעור ${lessonById.get(g.lesson)!.n} · תרגול` : 'ללא שיעור · תרגול'}</span>
        <div className="c-dots">
          {xs.map((x, j) => (
            <button key={x.id} title={`${groupOf.get(x.id)!.title} · ${x.num}`} onClick={() => p.onGo(x.id)}
              className={`c-dot ${p.progress.done[x.id] ? 'done' : ''} ${j === i ? 'cur' : ''} ${unreadIn(x, p.progress) ? 'unread' : ''}`} />
          ))}
        </div>
        <button className={`tbtn ${p.help ? 'on' : ''}`} onClick={() => p.onHelp(!p.help)}>∑ דף נוסחאות</button>
      </header>
      <div className={`d-desk ${p.help ? 'help-open' : ''}`}>
        <section className="c-col c-lesson" key={p.col ?? 'none'}>
          {lesson ? (
            <>
              <div className="c-colh"><b>שיעור {lesson.n} · {lesson.title}</b><button className="btn ghost" onClick={() => p.onFullLesson(lesson.id)}>השיעור המלא ←</button></div>
              <LessonFlow lesson={lesson} prefix="d" />
            </>
          ) : (
            <>
              <div className="c-colh"><b>עוד לא נלמד</b></div>
              <p className="c-placeholder">הנושא של התרגיל הזה עוד לא נלמד בשיעור, ולכן אין כאן סיכום. הפתרונות מסומנים כ"כלליים" — אחרי השיעור יתווסף פתרון בשיטה של המרצה.</p>
            </>
          )}
        </section>
        <section className="c-col c-ex" key={p.ex.id}>
          <div className="c-colh"><b>{g.title}</b><span className="src">תרגיל {i + 1} מתוך {xs.length}</span></div>
          <Html as="div" className="c-prob" html={p.ex.prob} />
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <label className="done-row">
              <button className={`check ${p.progress.done[p.ex.id] ? 'on' : ''} ${p.popped === p.ex.id ? 'pop' : ''}`} aria-label="סימון כהושלם" onClick={() => p.onToggleDone(p.ex.id)}><CheckIcon /></button> סיימתי
            </label>
            <a className="src" href={pdfHref(g.pdf, g.page)} target="_blank" rel="noopener">תרגיל {p.ex.num} במקור ↗</a>
          </div>
          <SolutionView ex={p.ex} progress={p.progress} ui={p.sol} setUI={p.setSol} onMode={p.onMode} onRead={p.onRead} onRef={p.onRef} />
          <div className="nav-row">
            <button className="btn" disabled={i === 0} onClick={() => p.onGo(xs[i - 1].id)}>→ הקודם</button>
            <button className="btn" disabled={i === xs.length - 1} onClick={() => p.onGo(xs[i + 1].id)}>הבא ←</button>
          </div>
        </section>
        <aside className="c-col c-help">
          <div className="d-help-in">
            <div className="c-colh"><b>∑ דף נוסחאות</b><button className="btn ghost" onClick={() => p.onHelp(false)}>קיפול ←</button></div>
            <HelpList prefix="d" />
          </div>
        </aside>
      </div>
    </>
  );
}

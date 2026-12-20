import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { Course, Exercise, LessonId } from '../content/types';
import { exercisesOf, recipeRowsFor, unreadIn, windowAround } from '../domain/course';
import { plainText } from '../domain/math';
import type { Progress } from '../domain/progress';
import type { Side } from '../domain/route';
import { Graph } from './Graph';
import { HelpList } from './HelpList';
import { Html } from './Html';
import { CourseRing } from './CourseRing';
import { BookIcon, CheckIcon } from './Icons';
import { LessonFlow } from './LessonFlow';
import { RecipePanel } from './RecipeView';
import { GlossaryPanel } from './GlossaryView';
import { SolutionView, type SolutionUI } from './SolutionView';
import { lessonN, lookups, pdfHref } from './index';

interface Props {
  course: Course;
  ex: Exercise;
  col: LessonId | null; // lesson shown in the lesson column
  lessonOpen: boolean; // the lesson column is unfolded
  side: Side; // what the side column shows; null: folded
  sideToggle: ReactNode;
  progress: Progress;
  popped: string | null;
  sol: SolutionUI;
  setSol: (change: (ui: SolutionUI) => SolutionUI) => void;
  onGo: (exerciseId: string) => void;
  onFullLesson: (id: LessonId) => void;
  onToggleDone: (exerciseId: string) => void;
  onToggleSection: (sectionId: string) => void;
  onLessonOpen: (open: boolean) => void;
  onSide: (side: Side) => void;
  onRecipe: () => void; // the recipe as a page
  onGlossary: () => void; // the glossary as a page
  onMode: (mode: Progress['mode']) => void;
  onRead: (solutionId: string) => void;
  onRef: (refId: string) => void;
  onIdea: (id: string) => void;
}

/** How many exercises the roadmap in the top bar shows at once; the rest are folded into a count at each end. */
const ROADMAP = 12;

/** Practice: lesson (folded on request) | one exercise | help sheet, recipe or glossary (folded unless opened). */
export function Desk(p: Props) {
  const { course } = p, { groupOf, lessonById } = lookups(course);
  const g = groupOf.get(p.ex.id)!;
  const xs = exercisesOf(course, g.lesson), i = xs.indexOf(p.ex), lesson = p.col ? lessonById.get(p.col) : undefined;
  const w = windowAround(i, xs.length, ROADMAP); // the roadmap shows only the exercises around this one
  // while the side column folds, it keeps showing what it showed, rather than switching under the animation
  const lastSide = useRef<Exclude<Side, null>>('help');
  if (p.side) lastSide.current = p.side;
  const shows = lastSide.current;
  const toggle = (side: Exclude<Side, null>) => p.onSide(p.side === side ? null : side);
  return (
    <>
      <header className="a-bar d-bar material">
        {p.sideToggle}
        <button className={`tbtn lesson ${p.lessonOpen ? 'on' : ''}`} title="הצגה / הסתרה של השיעור" aria-pressed={p.lessonOpen} onClick={() => p.onLessonOpen(!p.lessonOpen)}><BookIcon /> שיעור</button>
        <span className="t">{g.lesson ? `שיעור ${lessonById.get(g.lesson)!.n} · תרגול` : 'ללא שיעור · תרגול'}</span>
        <div className="c-dots">
          {w.start > 0 && <button className="c-more" title={`${w.start} תרגילים קודמים`} onClick={() => p.onGo(xs[w.start - 1].id)}>{w.start}+</button>}
          {xs.slice(w.start, w.end).map((x, k) => {
            const j = w.start + k;
            return (
              <button key={x.id} title={`${groupOf.get(x.id)!.title} · ${x.num}`} onClick={() => p.onGo(x.id)}
                className={`c-dot ${p.progress.done[x.id] ? 'done' : ''} ${j === i ? 'cur' : ''} ${unreadIn(x, p.progress) ? 'unread' : ''}`} />
            );
          })}
          {w.end < xs.length && <button className="c-more" title={`${xs.length - w.end} תרגילים נוספים`} onClick={() => p.onGo(xs[w.end].id)}>{xs.length - w.end}+</button>}
        </div>
        {course.recipe && <button className={`tbtn ${p.side === 'recipe' ? 'on' : ''}`} title="איך ניגשים לתרגיל" onClick={() => toggle('recipe')}>מתכון</button>}
        {course.glossary && <button className={`tbtn ${p.side === 'glossary' ? 'on' : ''}`} title="מילון מושגים" onClick={() => toggle('glossary')}>מילון</button>}
        <button className={`tbtn ${p.side === 'help' ? 'on' : ''}`} onClick={() => toggle('help')}>∑ דף נוסחאות</button>
        <CourseRing course={course} progress={p.progress} />
      </header>
      <div className={`d-desk ${p.side ? 'help-open' : ''} ${shows !== 'help' ? 'recipe' : ''} ${p.lessonOpen ? '' : 'lesson-closed'}`}>
        <section className="c-col c-lesson" key={p.col ?? 'none'} inert={!p.lessonOpen}>
          <div className="d-lesson-in">
            <div className="c-colh">
              <b>{lesson ? `שיעור ${lesson.n} · ${lesson.title}` : 'עוד לא נלמד'}</b>
              {lesson && <button className="btn ghost" onClick={() => p.onFullLesson(lesson.id)}>השיעור המלא ←</button>}
              <button className="btn ghost" onClick={() => p.onLessonOpen(false)}>קיפול →</button>
            </div>
            {lesson
              ? <LessonFlow lesson={lesson} prefix="d" progress={p.progress} popped={p.popped} onToggleSection={p.onToggleSection} />
              : <p className="c-placeholder">הנושא של התרגיל הזה עוד לא נלמד בשיעור, ולכן אין כאן סיכום. הפתרונות מסומנים כ"כלליים" — אחרי השיעור יתווסף פתרון בשיטה של המרצה.</p>}
          </div>
        </section>
        <section className="c-col c-ex" key={p.ex.id}>
          <div className="c-colh"><b>{g.title}</b>{g.homework && <span className="chip hw" title="המרצה נתן את הקבוצה הזאת כשיעורי בית"><span className="k">שיעורי בית</span> שיעור {lessonN(course, g.homework)}</span>}<span className="src">תרגיל {i + 1} מתוך {xs.length}</span></div>
          <Html as="div" className="c-prob" html={p.ex.prob} />
          {p.ex.graph && <Graph g={p.ex.graph} />}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <label className="done-row">
              <button className={`check ${p.progress.done[p.ex.id] ? 'on' : ''} ${p.popped === p.ex.id ? 'pop' : ''}`} aria-label="סימון כהושלם" onClick={() => p.onToggleDone(p.ex.id)}><CheckIcon /></button> סיימתי
            </label>
            <span className="ex-links">
              <CopyButton key={p.ex.id} text={plainText(p.ex.prob)} />
              <a className="src" href={pdfHref(g.pdf, g.page)} target="_blank" rel="noopener">תרגיל {p.ex.num} במקור ↗</a>
            </span>
          </div>
          <SolutionView course={course} ex={p.ex} progress={p.progress} ui={p.sol} setUI={p.setSol} onMode={p.onMode} onRead={p.onRead} onRef={p.onRef} onIdea={p.onIdea} />
          <div className="nav-row">
            <button className="btn" disabled={i === 0} onClick={() => p.onGo(xs[i - 1].id)}>→ הקודם</button>
            <button className="btn" disabled={i === xs.length - 1} onClick={() => p.onGo(xs[i + 1].id)}>הבא ←</button>
          </div>
        </section>
        <aside className="c-col c-help" inert={!p.side}>
          <div className="d-help-in">
            {shows === 'recipe' && course.recipe
              ? <RecipePanel course={course} ex={p.ex} rows={recipeRowsFor(course, p.ex)} onFull={p.onRecipe} onClose={() => p.onSide(null)} />
              : shows === 'glossary' && course.glossary
              ? <GlossaryPanel course={course} onFull={p.onGlossary} onClose={() => p.onSide(null)} />
              : <>
                <div className="c-colh"><b>∑ דף נוסחאות</b><button className="btn ghost" onClick={() => p.onSide(null)}>קיפול ←</button></div>
                <HelpList course={course} prefix="d" />
              </>}
          </div>
        </aside>
      </div>
    </>
  );
}

/** Copies the exercise's text (math as $…$) and says so for a moment. */
function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => { if (!copied) return; const t = setTimeout(() => setCopied(false), 1500); return () => clearTimeout(t); }, [copied]);
  return (
    <button className={`src copy ${copied ? 'on' : ''}`} title="העתקת התרגיל כטקסט" onClick={() => navigator.clipboard.writeText(text).then(() => setCopied(true))}>
      {copied ? 'הועתק ✓' : 'העתקה ⎘'}
    </button>
  );
}

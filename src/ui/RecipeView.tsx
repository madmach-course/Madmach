import { useEffect, useState, type ReactNode } from 'react';
import type { Course, Exercise, ExerciseGroup, Recipe, RecipeRow } from '../content/types';
import { exercisesForRow } from '../domain/course';
import type { Progress } from '../domain/progress';
import { CourseRing } from './CourseRing';
import { Html } from './Html';
import { lookups } from './index';

/** One row of the recipe: the shape of question and what to do, then (when open) how, an example and the pitfall. */
function Row({ row, prefix, open, marked, markText, onToggle, children }: { row: RecipeRow; prefix: string; open: boolean; marked: boolean; markText?: string; onToggle?: () => void; children?: ReactNode }) {
  const more = !!(row.steps?.length || row.example || row.pitfall);
  return (
    <div id={`rc-${prefix}-${row.id}`} className={`rc-row ${marked ? 'on' : ''}`}>
      {marked && markText && <div className="rc-mark">{markText}</div>}
      <div className="rc-when"><Html html={row.when} /></div>
      <div className="rc-then"><Html html={row.then} /></div>
      {more && onToggle && <button className="rc-more" aria-expanded={open} onClick={onToggle}>{open ? 'פחות ▴' : 'איך עושים ▾'}</button>}
      {more && open && <>
        {row.steps && <ol className="mb-steps rc-steps">{row.steps.map((t, i) => <li key={i}><Html as="div" html={t} /></li>)}</ol>}
        {row.example && <div className="sm-box example"><span className="k">דוגמה</span><Html as="div" html={row.example} /></div>}
        {row.pitfall && <div className="sm-box warn"><span className="k">המלכודת</span><Html as="div" html={row.pitfall} /></div>}
      </>}
      {children}
    </div>
  );
}

/** The recipe's stages and rows. On the desk the rows start folded to "when → then", and `marked` rows (the ones that fit the exercise) open. */
function Stages({ recipe, prefix, marked, markText, folding, rowExtra }: { recipe: Recipe; prefix: string; marked: Set<string>; markText?: string; folding: boolean; rowExtra?: (row: RecipeRow) => ReactNode }) {
  const [opened, setOpened] = useState<Record<string, boolean>>({});
  return <>
    {recipe.stages.map(st => (
      <section key={st.id} id={`rc-${prefix}-stage-${st.id}`} className="rc-stage">
        <h2 className="rc-stage-h">{st.title}</h2>
        {st.note && <Html as="div" className="rc-note" html={st.note} />}
        {st.rows.map(row => {
          const open = folding ? opened[row.id] ?? marked.has(row.id) : true;
          return (
            <Row key={row.id} row={row} prefix={prefix} open={open} marked={marked.has(row.id)} markText={markText} onToggle={folding ? () => setOpened({ ...opened, [row.id]: !open }) : undefined}>
              {rowExtra?.(row)}
            </Row>
          );
        })}
      </section>
    ))}
  </>;
}

/** The recipe beside an exercise on the desk: which rows fit it stays hidden until asked, so choosing the way is still the student's. */
export function RecipePanel({ course, ex, rows, onFull, onClose }: { course: Course; ex: Exercise; rows: string[]; onFull: () => void; onClose: () => void }) {
  const recipe = course.recipe!;
  const [shown, setShown] = useState<string | null>(null); // the exercise whose rows are shown
  const revealed = shown === ex.id;
  useEffect(() => { if (revealed && rows[0]) document.getElementById(`rc-d-${rows[0]}`)?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }, [revealed, rows]);
  return <>
    <div className="c-colh"><b>מתכון</b><button className="btn ghost" onClick={onFull}>הדף המלא ←</button><button className="btn ghost" onClick={onClose}>קיפול ←</button></div>
    <div className="rc-reveal">
      {!revealed
        ? <button className="btn" onClick={() => setShown(ex.id)}>איזו שורה מתאימה לתרגיל הזה?</button>
        : rows.length
          ? <span>מסומנות {rows.length === 1 ? 'שורה אחת' : `${rows.length} שורות`}. <button className="rc-hide" onClick={() => setShown(null)}>הסתרה</button></span>
          : <span>לתרגיל הזה אין שורה במתכון. אם חסרה כאן דרך, זה תיקון לגרסה הבאה. <button className="rc-hide" onClick={() => setShown(null)}>הסתרה</button></span>}
    </div>
    <div className="rc rc-panel" key={ex.id}>
      <Stages recipe={recipe} prefix="d" marked={new Set(revealed ? rows : [])} markText="מתאים לתרגיל הזה" folding />
    </div>
  </>;
}

interface Props {
  course: Course;
  row: string | null; // the row to scroll to; null: the top
  jump: number; // bumped when the sidebar asks for the recipe again
  sideToggle: ReactNode;
  progress: Progress;
  onRow: (id: string | null) => void;
  onExercise: (id: string) => void; // opens the exercise with the recipe beside it
}

/** The recipe as a page: every row open, each with the exercises it fits, by group. */
export function RecipeView({ course, row, jump, sideToggle, progress, onRow, onExercise }: Props) {
  const recipe = course.recipe!;
  const { groupOf } = lookups(course);
  useEffect(() => {
    if (row) document.getElementById(`rc-p-${row}`)?.scrollIntoView();
    else document.querySelector('.d-scroll')?.scrollTo({ top: 0 });
  }, [row, jump]);

  const exercises = (r: RecipeRow) => {
    const xs = exercisesForRow(course, r);
    if (!xs.length) return null;
    const byGroup = new Map<ExerciseGroup, Exercise[]>();
    for (const e of xs) { const g = groupOf.get(e.id)!; byGroup.set(g, [...(byGroup.get(g) ?? []), e]); }
    return (
      <details className="rc-ex">
        <summary>מתאים ל־{xs.length} תרגילים</summary>
        {[...byGroup].map(([g, es]) => (
          <div key={g.id} className="rc-ex-g">
            <span className="rc-ex-t">{g.title.split(':')[0]}</span>
            {es.map(e => <button key={e.id} className={`rc-chip ${progress.done[e.id] ? 'done' : ''}`} title={g.title} onClick={() => onExercise(e.id)}>{e.num}</button>)}
          </div>
        ))}
      </details>
    );
  };

  return (
    <>
      <header className="a-bar d-bar material">
        {sideToggle}
        <span className="t">מתכון</span>
        <CourseRing course={course} progress={progress} />
      </header>
      <div className="d-scroll">
        <div className="a-content mb rc">
          <div className="eyebrow">{course.title} · מתכון</div>
          <h1>{recipe.title}</h1>
          <Html as="div" className="sub" html={recipe.intro} />
          <nav className="mb-toc" aria-label="שלבים">
            <div className="mb-toc-ms">{recipe.stages.map(st => <button key={st.id} onClick={() => { onRow(st.rows[0].id); }}>{st.title}</button>)}</div>
          </nav>
          <Stages recipe={recipe} prefix="p" marked={new Set(row ? [row] : [])} folding={false} rowExtra={exercises} />
        </div>
      </div>
    </>
  );
}

import { useEffect, useState } from 'react';
import { course } from '../content/course';
import type { ExerciseGroup, LessonId } from '../content/types';
import { exercisesOf, firstOpenExercise } from '../domain/course';
import { Desk } from './Desk';
import { SidebarIcon } from './Icons';
import { LessonView } from './LessonView';
import { Popover } from './Popover';
import { Sidebar } from './Sidebar';
import type { SolutionUI } from './SolutionView';
import { exerciseById, flash, groupOf, lessonById, reduceMotion, refs } from './index';
import { useProgress } from './useProgress';

export type View = { type: 'lesson'; id: LessonId } | { type: 'desk'; ex: string };

export function App() {
  const { load, progress, saveError, update } = useProgress();
  const [view, setView] = useState<View>({ type: 'lesson', id: course.lessons[0].id });
  const [side, setSide] = useState(true);
  const [help, setHelp] = useState(false);
  const [lessonOpen, setLessonOpen] = useState(true);
  const [col, setCol] = useState<LessonId | null>(null);
  const [sol, setSol] = useState<SolutionUI>({ active: {}, stage: {}, why: {} });
  const [popped, setPopped] = useState<string | null>(null);
  const [pendingFlash, setPendingFlash] = useState<{ id: string; delay: number } | null>(null);

  useEffect(() => {
    if (!pendingFlash) return;
    const t = setTimeout(() => flash(pendingFlash.id), pendingFlash.delay);
    return () => clearTimeout(t);
  }, [pendingFlash]);

  if (load.status === 'loading') return null;
  if (load.status === 'error' || !progress) return <div className="a-content"><h1>ההתקדמות לא נטענה</h1><p className="sub">{load.status === 'error' ? load.message : ''}</p></div>;

  const openExercise = (id: string) => { setView({ type: 'desk', ex: id }); setCol(groupOf.get(id)!.lesson); setPopped(null); };
  const openGroup = (g: ExerciseGroup) => openExercise(firstOpenExercise(g.ex, progress).id);
  const goRef = (id: string) => {
    const r = refs.get(id)!;
    if (r.kind === 'technique') { setCol(r.lesson!.id); setPendingFlash({ id: `d-tech-${id}`, delay: lessonOpen || reduceMotion() ? 0 : 400 }); setLessonOpen(true); }
    else { setPendingFlash({ id: `d-help-${id}`, delay: help || reduceMotion() ? 0 : 400 }); setHelp(true); }
  };

  const sideToggle = <button className="tbtn" title="הצגה / הסתרה של המסלול" onClick={() => setSide(!side)}><SidebarIcon /></button>;
  const toggle = (key: 'done' | 'sections' | 'folded', id: string) => update(p => ({ ...p, [key]: { ...p[key], [id]: !p[key][id] } }));
  const toggleDone = (id: string) => setPopped(toggle('done', id)?.done[id] ? id : null);
  const toggleSection = (id: string) => setPopped(toggle('sections', id)?.sections[id] ? id : null);

  return (
    <div className={`D ${side ? '' : 'noside'}`}>
      <Sidebar view={view} progress={progress} onLesson={id => setView({ type: 'lesson', id })} onGroup={openGroup} onFold={id => toggle('folded', id)} />
      <main className="d-main">
        {view.type === 'lesson' ? (
          <LessonView lesson={lessonById.get(view.id)!} sideToggle={sideToggle} progress={progress} popped={popped}
            onStart={id => openExercise(firstOpenExercise(exercisesOf(course, id), progress).id)} onToggleSection={toggleSection} />
        ) : (
          <Desk
            ex={exerciseById.get(view.ex)!}
            col={col} lessonOpen={lessonOpen} help={help} progress={progress} popped={popped} sol={sol} setSol={setSol}
            sideToggle={sideToggle}
            onGo={openExercise}
            onFullLesson={id => setView({ type: 'lesson', id })}
            onToggleDone={toggleDone}
            onToggleSection={toggleSection}
            onLessonOpen={setLessonOpen}
            onHelp={setHelp}
            onMode={mode => update(p => ({ ...p, mode }))}
            onRead={id => update(p => ({ ...p, read: { ...p.read, [id]: true } }))}
            onRef={goRef}
          />
        )}
        {saveError && <div className="save-error">השמירה נכשלה: {saveError}</div>}
      </main>
      <Popover />
    </div>
  );
}

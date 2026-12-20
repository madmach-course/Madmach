import { useEffect, useRef, useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router';
import type { Course, ExerciseGroup, LessonId } from '../content/types';
import { exercisesOf, firstOpenExercise } from '../domain/course';
import { tickNow, type Progress } from '../domain/progress';
import { defaultPanels, formatRoute, landingRoute, sectionAfter, type Panels, type Route } from '../domain/route';
import { Desk } from './Desk';
import { EmptyCourse } from './EmptyCourse';
import { SidebarIcon } from './Icons';
import { LessonView } from './LessonView';
import { SheetView } from './SheetView';
import { SummaryView } from './SummaryView';
import { RecipeView } from './RecipeView';
import { GlossaryView } from './GlossaryView';
import { Popover } from './Popover';
import { Sidebar } from './Sidebar';
import type { SolutionUI } from './SolutionView';
import { flash, lookups, reduceMotion } from './index';
import { useProgress } from './useProgress';

interface Props { course: Course; route: Route | null } // route null → land wherever the student is up to

/** One course: its learning path in the sidebar and the lesson or exercise the URL names. Every navigation replaces the URL (no history), and a refresh comes back to the same place. */
export function CourseView({ course, route }: Props) {
  const { exerciseById, groupOf, lessonById, refs } = lookups(course);
  const { load, progress, saveError, update } = useProgress(course.slug);
  const location = useLocation();
  const navigate = useNavigate();
  const [side, setSide] = useState(true);
  const [col, setCol] = useState<{ ex: string; lesson: LessonId } | null>(null); // a lesson column opened for a technique from another lesson
  const [sol, setSol] = useState<SolutionUI>({ active: {}, stage: {}, why: {} });
  const [popped, setPopped] = useState<string | null>(null);
  const [jump, setJump] = useState(0); // bumped when the sidebar asks the full lesson to scroll to a section
  const [pendingFlash, setPendingFlash] = useState<{ id: string; delay: number } | null>(null);
  const lastPanels = useRef<Panels>(defaultPanels); // the panels the next exercise opens with

  useEffect(() => { if (route?.type === 'exercise') lastPanels.current = route.panels; });

  useEffect(() => {
    if (!pendingFlash) return;
    const t = setTimeout(() => flash(pendingFlash.id), pendingFlash.delay);
    return () => clearTimeout(t);
  }, [pendingFlash]);

  if (load.status === 'loading') return null;
  if (load.status === 'error' || !progress) return <div className="a-content"><h1>ההתקדמות לא נטענה</h1><p className="sub">{load.status === 'error' ? load.message : ''}</p></div>;

  if (!route) {
    const landing = landingRoute(course, progress, lastPanels.current);
    return landing ? <Navigate replace to={formatRoute(course, landing)} /> : <EmptyCourse course={course} />;
  }
  const url = formatRoute(course, route);
  if (url !== location.pathname + location.search) return <Navigate replace to={url} />; // e.g. a stale lesson segment

  const go = (r: Route) => navigate(formatRoute(course, r), { replace: true });
  // moving to another exercise folds every answer and solution again, so coming back shows nothing until asked
  // (coming from the full lesson keeps them: the exercise's solution may be open in the lesson's practice)
  const openExercise = (id: string, panels: Panels = lastPanels.current) => {
    if (route.type !== 'lesson' && (route.type !== 'exercise' || route.ex !== id)) setSol(u => ({ active: u.active, stage: {}, why: {} }));
    go({ type: 'exercise', ex: id, panels });
    setPopped(null);
  };
  const openLesson = (id: LessonId) => go({ type: 'lesson', lesson: id, section: null });
  const openSection = (id: LessonId, section: string) => { go({ type: 'lesson', lesson: id, section }); setJump(j => j + 1); };
  const openIdea = (id: string | null) => { go({ type: 'sheet', idea: id }); setJump(j => j + 1); };
  const openChapter = (id: string | null) => { go({ type: 'summary', chapter: id }); setJump(j => j + 1); };
  const openRecipe = (row: string | null) => { go({ type: 'recipe', row }); setJump(j => j + 1); };
  const openGlossary = (section: string | null) => { go({ type: 'glossary', section }); setJump(j => j + 1); };
  const openGroup = (g: ExerciseGroup) => openExercise(firstOpenExercise(g.ex, progress).id);
  const setPanels = (change: Partial<Panels>) => { if (route.type === 'exercise') go({ ...route, panels: { ...route.panels, ...change } }); };
  // a solution's reference opens where it lives: a technique of the lesson being read is flashed in place; anything else opens the exercise on the desk with the column that holds it
  const goRef = (exId: string, id: string) => {
    const r = refs.get(id)!, tech = r.kind === 'technique';
    if (route.type === 'lesson' && tech && r.lesson!.id === route.lesson) { flash(`dl-tech-${id}`); return; }
    const panels = route.type === 'exercise' ? route.panels : lastPanels.current, open = tech ? panels.lesson : panels.side === 'help';
    if (tech) setCol({ ex: exId, lesson: r.lesson!.id });
    setPendingFlash({ id: tech ? `d-tech-${id}` : `d-help-${id}`, delay: (open && route.type === 'exercise') || reduceMotion() ? 0 : 400 });
    const change: Partial<Panels> = tech ? { lesson: true } : { side: 'help' };
    if (route.type === 'exercise') setPanels(change); else openExercise(exId, { ...panels, ...change });
  };

  const onMode = (mode: Progress['mode']) => update(p => ({ ...p, mode }));
  const onRead = (id: string) => update(p => ({ ...p, read: { ...p.read, [id]: true } }));

  const sideToggle = <button className="tbtn" title="הצגה / הסתרה של המסלול" onClick={() => setSide(!side)}><SidebarIcon /></button>;
  // a tick records when it was made; folding is just on or off
  const toggle = (key: 'done' | 'sections' | 'folded', id: string) =>
    update(p => ({ ...p, [key]: { ...p[key], [id]: p[key][id] ? false : key === 'folded' ? true : tickNow() } }));
  const toggleDone = (id: string) => setPopped(toggle('done', id)?.done[id] ? id : null);
  const toggleSection = (id: string) => {
    const studied = !!toggle('sections', id)?.sections[id];
    setPopped(studied ? id : null);
    // on the full lesson, ticking a section moves the URL on to the next one, so a refresh resumes there
    if (studied && route.type === 'lesson') {
      const lesson = lessonById.get(route.lesson)!;
      if (lesson.sections.some(s => s.id === id)) go({ ...route, section: sectionAfter(lesson, id) });
    }
  };

  return (
    <div className={`D ${side ? '' : 'noside'}`} dir={course.lang === 'en' ? 'ltr' : undefined}>
      <Sidebar course={course} route={route} progress={progress} onSection={openSection} onGroup={openGroup} onFold={id => toggle('folded', id)} onIdea={openIdea} onChapter={openChapter} onRecipe={openRecipe} onGlossary={openGlossary} />
      <main className="d-main">
        {route.type === 'glossary' ? (
          <GlossaryView course={course} section={route.section} jump={jump} sideToggle={sideToggle} progress={progress} onSection={openGlossary} />
        ) : route.type === 'recipe' ? (
          <RecipeView course={course} row={route.row} jump={jump} sideToggle={sideToggle} progress={progress} onRow={openRecipe}
            onExercise={id => openExercise(id, { lesson: false, side: 'recipe' })} />
        ) : route.type === 'summary' ? (
          <SummaryView course={course} chapter={route.chapter} jump={jump} sideToggle={sideToggle} progress={progress} onChapter={openChapter} />
        ) : route.type === 'sheet' ? (
          <SheetView course={course} idea={route.idea} jump={jump} sideToggle={sideToggle} progress={progress} onIdea={openIdea} onExercise={openExercise} />
        ) : route.type === 'lesson' ? (
          <LessonView lesson={lessonById.get(route.lesson)!} section={route.section} jump={jump} sideToggle={sideToggle} progress={progress} popped={popped}
            onStart={id => openExercise(firstOpenExercise(exercisesOf(course, id), progress).id)} onToggleSection={toggleSection}
            practice={{ course, sol, setSol, onExercise: openExercise, onToggleDone: toggleDone, onMode, onRead, onRef: goRef, onIdea: openIdea }} />
        ) : (
          <Desk
            course={course}
            ex={exerciseById.get(route.ex)!}
            col={col?.ex === route.ex ? col.lesson : groupOf.get(route.ex)!.lesson}
            lessonOpen={route.panels.lesson} side={route.panels.side} progress={progress} popped={popped} sol={sol} setSol={setSol}
            sideToggle={sideToggle}
            onGo={openExercise}
            onFullLesson={id => { const s = lessonById.get(id)!.sections.find(x => x.practice?.includes(route.ex)); if (s) openSection(id, s.id); else openLesson(id); }}
            onToggleDone={toggleDone}
            onToggleSection={toggleSection}
            onLessonOpen={lesson => setPanels({ lesson })}
            onSide={side => setPanels(side === 'recipe' || side === 'glossary' ? { side, lesson: false } : { side })} // the recipe and the glossary take the lesson's room
            onRecipe={() => openRecipe(null)}
            onGlossary={() => openGlossary(null)}
            onMode={onMode}
            onRead={onRead}
            onRef={id => goRef(route.ex, id)}
            onIdea={openIdea}
          />
        )}
        {saveError && <div className="save-error">השמירה נכשלה: {saveError}</div>}
      </main>
      <Popover course={course} />
    </div>
  );
}


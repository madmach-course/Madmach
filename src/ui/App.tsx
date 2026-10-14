import { useEffect, useRef, useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router';
import { course } from '../content/course';
import type { ExerciseGroup, LessonId } from '../content/types';
import { exercisesOf, firstOpenExercise } from '../domain/course';
import { defaultPanels, formatRoute, landingRoute, parseRoute, sectionAfter, type Panels, type Route } from '../domain/route';
import { Desk } from './Desk';
import { SidebarIcon } from './Icons';
import { LessonView } from './LessonView';
import { NotFound } from './NotFound';
import { Popover } from './Popover';
import { Sidebar } from './Sidebar';
import type { SolutionUI } from './SolutionView';
import { exerciseById, flash, groupOf, lessonById, reduceMotion, refs } from './index';
import { useProgress } from './useProgress';

/** The URL is the view: every navigation replaces it (no history), and a refresh comes back to the same place. */
export function App() {
  const { load, progress, saveError, update } = useProgress();
  const location = useLocation();
  const navigate = useNavigate();
  const [side, setSide] = useState(true);
  const [col, setCol] = useState<{ ex: string; lesson: LessonId } | null>(null); // a lesson column opened for a technique from another lesson
  const [sol, setSol] = useState<SolutionUI>({ active: {}, stage: {}, why: {} });
  const [popped, setPopped] = useState<string | null>(null);
  const [jump, setJump] = useState(0); // bumped when the sidebar asks the full lesson to scroll to a section
  const [pendingFlash, setPendingFlash] = useState<{ id: string; delay: number } | null>(null);
  const lastPanels = useRef<Panels>(defaultPanels); // the panels the next exercise opens with

  const parsed = parseRoute(course, location.pathname, location.search);
  useEffect(() => { if (parsed?.type === 'exercise') lastPanels.current = parsed.panels; });

  useEffect(() => {
    if (!pendingFlash) return;
    const t = setTimeout(() => flash(pendingFlash.id), pendingFlash.delay);
    return () => clearTimeout(t);
  }, [pendingFlash]);

  if (load.status === 'loading') return null;
  if (load.status === 'error' || !progress) return <div className="a-content"><h1>ההתקדמות לא נטענה</h1><p className="sub">{load.status === 'error' ? load.message : ''}</p></div>;

  if (parsed?.type === 'home') return <Navigate replace to={formatRoute(course, landingRoute(course, progress, lastPanels.current))} />;
  const route: Route | null = parsed;
  const url = route && formatRoute(course, route);
  if (url && url !== location.pathname + location.search) return <Navigate replace to={url} />; // e.g. a stale lesson segment

  const go = (r: Route) => navigate(formatRoute(course, r), { replace: true });
  const openExercise = (id: string) => { go({ type: 'exercise', ex: id, panels: lastPanels.current }); setPopped(null); };
  const openLesson = (id: LessonId) => go({ type: 'lesson', lesson: id, section: null });
  const openSection = (id: LessonId, section: string) => { go({ type: 'lesson', lesson: id, section }); setJump(j => j + 1); };
  const openGroup = (g: ExerciseGroup) => openExercise(firstOpenExercise(g.ex, progress).id);
  const setPanels = (change: Partial<Panels>) => { if (route?.type === 'exercise') go({ ...route, panels: { ...route.panels, ...change } }); };
  const goRef = (id: string) => {
    if (route?.type !== 'exercise') return;
    const r = refs.get(id)!;
    if (r.kind === 'technique') { setCol({ ex: route.ex, lesson: r.lesson!.id }); setPendingFlash({ id: `d-tech-${id}`, delay: route.panels.lesson || reduceMotion() ? 0 : 400 }); setPanels({ lesson: true }); }
    else { setPendingFlash({ id: `d-help-${id}`, delay: route.panels.help || reduceMotion() ? 0 : 400 }); setPanels({ help: true }); }
  };

  const sideToggle = <button className="tbtn" title="הצגה / הסתרה של המסלול" onClick={() => setSide(!side)}><SidebarIcon /></button>;
  const toggle = (key: 'done' | 'sections' | 'folded', id: string) => update(p => ({ ...p, [key]: { ...p[key], [id]: !p[key][id] } }));
  const toggleDone = (id: string) => setPopped(toggle('done', id)?.done[id] ? id : null);
  const toggleSection = (id: string) => {
    const studied = !!toggle('sections', id)?.sections[id];
    setPopped(studied ? id : null);
    // on the full lesson, ticking a section moves the URL on to the next one, so a refresh resumes there
    if (studied && route?.type === 'lesson') {
      const lesson = lessonById.get(route.lesson)!;
      if (lesson.sections.some(s => s.id === id)) go({ ...route, section: sectionAfter(lesson, id) });
    }
  };

  return (
    <div className={`D ${side ? '' : 'noside'}`}>
      <Sidebar route={route} progress={progress} onSection={openSection} onGroup={openGroup} onFold={id => toggle('folded', id)} />
      <main className="d-main">
        {!route ? (
          <NotFound sideToggle={sideToggle} />
        ) : route.type === 'lesson' ? (
          <LessonView lesson={lessonById.get(route.lesson)!} section={route.section} jump={jump} sideToggle={sideToggle} progress={progress} popped={popped}
            onStart={id => openExercise(firstOpenExercise(exercisesOf(course, id), progress).id)} onToggleSection={toggleSection} />
        ) : (
          <Desk
            ex={exerciseById.get(route.ex)!}
            col={col?.ex === route.ex ? col.lesson : groupOf.get(route.ex)!.lesson}
            lessonOpen={route.panels.lesson} help={route.panels.help} progress={progress} popped={popped} sol={sol} setSol={setSol}
            sideToggle={sideToggle}
            onGo={openExercise}
            onFullLesson={openLesson}
            onToggleDone={toggleDone}
            onToggleSection={toggleSection}
            onLessonOpen={lesson => setPanels({ lesson })}
            onHelp={help => setPanels({ help })}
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

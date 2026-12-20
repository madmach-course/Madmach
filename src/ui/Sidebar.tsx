import { useState, type ReactNode } from 'react';
import { Link } from 'react-router';
import type { Course, ExerciseGroup, Lesson, LessonId } from '../content/types';
import { homeworkProgress, lessonProgress, sectionProgress, unreadCount, unreadIn } from '../domain/course';
import type { Progress } from '../domain/progress';
import type { Route } from '../domain/route';
import { Html } from './Html';
import { BookIcon, CheckIcon, ChevronIcon, FolderIcon, HomeIcon, ListIcon, MoonIcon, PencilIcon, RecipeIcon, Ring, SunIcon } from './Icons';
import { lessonN, lookups } from './index';
import { useTheme } from './useTheme';

interface Props {
  course: Course;
  route: Route;
  progress: Progress;
  onSection: (lesson: LessonId, section: string) => void;
  onGroup: (g: ExerciseGroup) => void;
  onFold: (id: LessonId) => void;
  onIdea: (id: string | null) => void;
  onChapter: (id: string | null) => void;
  onRecipe: (row: string | null) => void;
  onGlossary: (section: string | null) => void;
}

function Row({ on, icon, label, count, dot, tag, onClick }: { on: boolean; icon: ReactNode; label: ReactNode; count?: string; dot?: boolean; tag?: string; onClick: () => void }) {
  return (
    <button className={`a-row ${on ? 'on' : ''}`} onClick={onClick}>
      {icon}<span className="lbl">{label}</span>{tag && <span className="hw" title="שיעורי בית מהמרצה">{tag}</span>}{dot && <span className="dot" />}{count && <span className="cnt">{count}</span>}
    </button>
  );
}

/** A folder of rows inside a lesson: closed by default unless it holds the current page, and remembered once the student opens or closes it. */
function Folder({ icon, label, count, title, open, holdsRoute, dot, onToggle, children }: { icon: ReactNode; label: string; count: string; title?: string; open: boolean | undefined; holdsRoute: boolean; dot?: boolean; onToggle: (open: boolean) => void; children: ReactNode }) {
  const shown = open ?? holdsRoute;
  return (
    <div className={`a-folder ${shown ? '' : 'folded'}`}>
      <button className="a-row a-fh" aria-expanded={shown} title={title} onClick={() => onToggle(!shown)}>
        {icon}<span className="lbl">{label}</span>{dot && <span className="dot" />}<span className="cnt">{count}</span><ChevronIcon />
      </button>
      {shown && <div className="a-fbody">{children}</div>}
    </div>
  );
}

/** The learning path: the recipe, the glossary, the summaries and the techniques sheet when the course has them (its map, then a folder per family of ideas), then each lesson as a header with two folders, its sections and its exercise groups, then the "ללא שיעור" folder. A lesson folds to its header from the header. */
export function Sidebar({ course, route, progress, onSection, onGroup, onFold, onIdea, onChapter, onRecipe, onGlossary }: Props) {
  const { groupOf } = lookups(course);
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const count = (g: ExerciseGroup) => `${g.ex.filter(e => progress.done[e.id]).length}/${g.ex.length}`;
  const groupOn = (g: ExerciseGroup) => route.type === 'exercise' && groupOf.get(route.ex) === g;
  const folder = course.groups.filter(g => g.lesson === null);
  // a group the teacher assigned as homework: "ש״ב" when it was assigned at its own lesson, otherwise with that lesson's number
  const hwTag = (g: ExerciseGroup) => g.homework ? (g.homework === g.lesson ? 'ש״ב' : `ש״ב ${lessonN(course, g.homework)}`) : undefined;
  const { theme, toggle } = useTheme();

  const lessonBody = (l: Lesson) => {
    const sp = sectionProgress(l, progress), p = lessonProgress(course, progress, l.id), hw = homeworkProgress(course, progress, l.id);
    const groups = course.groups.filter(g => g.lesson === l.id);
    const onLesson = route.type === 'lesson' && route.lesson === l.id;
    const onPractice = route.type === 'exercise' && groupOf.get(route.ex)!.lesson === l.id;
    return <>
      <Folder icon={<BookIcon />} label="השיעור" count={`${sp.done}/${sp.total}`} open={open[`${l.id}:lesson`]} holdsRoute={onLesson} onToggle={v => setOpen({ ...open, [`${l.id}:lesson`]: v })}>
        {l.sections.map((s, i) => {
          const studied = !!progress.sections[s.id];
          const on = onLesson && (route.section === s.id || (route.section === null && i === 0));
          return <Row key={s.id} on={on} icon={<span className={`a-tick ${studied ? 'on' : ''}`}>{studied && <CheckIcon size={10} />}</span>} label={<Html html={s.title} />} onClick={() => onSection(l.id, s.id)} />;
        })}
      </Folder>
      {groups.length > 0 && (
        <Folder icon={<PencilIcon />} label="תרגול" count={`${p.done}/${p.total}`} title={hw.total ? `שיעורי בית: ${hw.done}/${hw.total}` : undefined} open={open[`${l.id}:ex`]} holdsRoute={onPractice} dot={groups.some(g => g.ex.some(e => unreadIn(e, progress) > 0))} onToggle={v => setOpen({ ...open, [`${l.id}:ex`]: v })}>
          {groups.map(g => <Row key={g.id} on={groupOn(g)} icon={<PencilIcon />} label={g.title} count={count(g)} tag={hwTag(g)} dot={g.ex.some(e => unreadIn(e, progress) > 0)} onClick={() => onGroup(g)} />)}
        </Folder>
      )}
    </>;
  };

  return (
    <nav className="a-side">
      <div className="a-brand">
        <div className="a-brand-row">
          <Link className="tbtn home" to="/" replace title="לכל הקורסים" aria-label="לכל הקורסים"><HomeIcon /></Link>
          <button className="tbtn theme" title={theme === 'dark' ? 'מצב בהיר' : 'מצב כהה'} aria-label={theme === 'dark' ? 'מצב בהיר' : 'מצב כהה'} onClick={toggle}>
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>
        </div>
        <div className="a-app">{course.title}</div>
        {course.code && <div className="a-sub">{course.code}</div>}
      </div>
      {course.recipe && (
        <div className="a-book">
          <Row on={route.type === 'recipe'} icon={<RecipeIcon />} label="מתכון: איך ניגשים לתרגיל" count={String(course.recipe.stages.reduce((n, st) => n + st.rows.length, 0))} onClick={() => onRecipe(null)} />
        </div>
      )}
      {course.glossary && (() => {
        const { sections } = course.glossary;
        const current = route.type === 'glossary' ? route.section : undefined; // null: the top
        const terms = sections.reduce((n, s) => n + (s.terms?.length ?? 0), 0);
        return (
          <div className="a-book">
            <Folder icon={<BookIcon />} label="מילון מושגים" count={String(terms)} open={open.glossary} holdsRoute={route.type === 'glossary'} onToggle={v => setOpen({ ...open, glossary: v })}>
              <Row on={current === null} icon={null} label="הכול" onClick={() => onGlossary(null)} />
              {sections.map(s => <Row key={s.id} on={current === s.id} icon={null} label={s.title} count={s.terms ? String(s.terms.length) : undefined} onClick={() => onGlossary(s.id)} />)}
            </Folder>
          </div>
        );
      })()}
      {course.summary && (() => {
        const { title, chapters } = course.summary;
        const current = route.type === 'summary' ? route.chapter : undefined; // null: the top
        return (
          <div className="a-book">
            <Folder icon={<BookIcon />} label="דף סיכומים" count="1" open={open.summary} holdsRoute={route.type === 'summary'} onToggle={v => setOpen({ ...open, summary: v })}>
              <Folder icon={null} label={title} count={String(chapters.length)} open={open['summary:main']} holdsRoute={current !== undefined} onToggle={v => setOpen({ ...open, 'summary:main': v })}>
                {chapters.map(c => <Row key={c.id} on={current === c.id} icon={null} label={c.title} onClick={() => onChapter(c.id)} />)}
              </Folder>
            </Folder>
          </div>
        );
      })()}
      {course.sheet && (() => {
        const { map, families } = course.sheet;
        const current = route.type === 'sheet' ? route.idea : undefined; // null: the map
        const count = families.reduce((n, f) => n + f.ideas.length, 0);
        return (
          <div className="a-book">
            <Folder icon={<ListIcon />} label="דף טכניקות" count={String(count)} open={open.sheet} holdsRoute={route.type === 'sheet'} onToggle={v => setOpen({ ...open, sheet: v })}>
              <Row on={current === null} icon={null} label="מפה: מאיפה מתחילים" count={String(map.reduce((n, t) => n + t.rows.length, 0))} onClick={() => onIdea(null)} />
              {families.map(f => (
                // one folder per family, open by default only where the current idea is
                <Folder key={f.id} icon={null} label={f.title} count={String(f.ideas.length)} open={open[`sheet:${f.id}`]} holdsRoute={f.ideas.some(i => i.id === current)} onToggle={v => setOpen({ ...open, [`sheet:${f.id}`]: v })}>
                  {f.ideas.map(i => <Row key={i.id} on={current === i.id} icon={null} label={i.title} onClick={() => onIdea(i.id)} />)}
                </Folder>
              ))}
            </Folder>
          </div>
        );
      })()}
      {course.lessons.map(l => {
        const p = lessonProgress(course, progress, l.id), sp = sectionProgress(l, progress), un = unreadCount(course, progress, l.id);
        const folded = !!progress.folded[l.id];
        return (
          <div className={`a-sec ${folded ? 'folded' : ''}`} key={l.id}>
            <button className="a-sec-h fold" title={folded ? 'פתיחת השיעור במסלול' : 'קיפול השיעור במסלול'} aria-expanded={!folded} onClick={() => onFold(l.id)}>
              <Ring done={p.done + sp.done} total={p.total + sp.total} /><span>שיעור {l.n}</span><span className="t">{l.title}</span>{un > 0 && <span className="badge">{un}</span>}<ChevronIcon />
            </button>
            {!folded && lessonBody(l)}
          </div>
        );
      })}
      {folder.length > 0 && (
        <div className="a-sec a-up">
          <div className="a-sec-h"><FolderIcon /><span>ללא שיעור</span><span className="t">עוד לא נלמד · פתרונות כלליים</span></div>
          {folder.map(g => <Row key={g.id} on={groupOn(g)} icon={<PencilIcon />} label={g.title} count={count(g)} tag={hwTag(g)} onClick={() => onGroup(g)} />)}
        </div>
      )}
    </nav>
  );
}

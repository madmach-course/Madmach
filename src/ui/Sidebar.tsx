import type { ReactNode } from 'react';
import { course } from '../content/course';
import type { ExerciseGroup, LessonId } from '../content/types';
import { lessonProgress, sectionProgress, unreadCount, unreadIn } from '../domain/course';
import type { Progress } from '../domain/progress';
import { BookIcon, ChevronIcon, FolderIcon, MoonIcon, PencilIcon, Ring, SunIcon } from './Icons';
import { useTheme } from './useTheme';
import type { View } from './App';
import { groupOf } from './index';

interface Props { view: View; progress: Progress; onLesson: (id: LessonId) => void; onGroup: (g: ExerciseGroup) => void; onFold: (id: LessonId) => void }

function Row({ on, icon, label, count, dot, onClick }: { on: boolean; icon: ReactNode; label: string; count?: string; dot?: boolean; onClick: () => void }) {
  return (
    <button className={`a-row ${on ? 'on' : ''}`} onClick={onClick}>
      {icon}<span className="lbl">{label}</span>{dot && <span className="dot" />}{count && <span className="cnt">{count}</span>}
    </button>
  );
}

/** The learning path: each lesson (full lesson first, then its exercise groups), then the "ללא שיעור" folder. A lesson folds to its header from the header. */
export function Sidebar({ view, progress, onLesson, onGroup, onFold }: Props) {
  const count = (g: ExerciseGroup) => `${g.ex.filter(e => progress.done[e.id]).length}/${g.ex.length}`;
  const groupOn = (g: ExerciseGroup) => view.type === 'desk' && groupOf.get(view.ex) === g;
  const folder = course.groups.filter(g => g.lesson === null);
  const { theme, toggle } = useTheme();
  return (
    <nav className="a-side">
      <div className="a-brand">
        <div className="a-brand-row">
          <div className="a-app">מתמטיקה</div>
          <button className="tbtn theme" title={theme === 'dark' ? 'מצב בהיר' : 'מצב כהה'} aria-label={theme === 'dark' ? 'מצב בהיר' : 'מצב כהה'} onClick={toggle}>
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>
        </div>
        <div className="a-sub">סדנת רענון · המכללה למנהל</div>
      </div>
      {course.lessons.map(l => {
        const p = lessonProgress(course, progress, l.id), sp = sectionProgress(l, progress), un = unreadCount(course, progress, l.id);
        const folded = !!progress.folded[l.id];
        return (
          <div className={`a-sec ${folded ? 'folded' : ''}`} key={l.id}>
            <button className="a-sec-h fold" title={folded ? 'פתיחת השיעור במסלול' : 'קיפול השיעור במסלול'} aria-expanded={!folded} onClick={() => onFold(l.id)}>
              <Ring done={p.done} total={p.total} /><span>שיעור {l.n}</span><span className="t">{l.title}</span>{un > 0 && <span className="badge">{un}</span>}<ChevronIcon />
            </button>
            {!folded && <>
              <Row on={view.type === 'lesson' && view.id === l.id} icon={<BookIcon />} label="השיעור המלא" count={`${sp.done}/${sp.total}`} onClick={() => onLesson(l.id)} />
              {course.groups.filter(g => g.lesson === l.id).map(g => (
                <Row key={g.id} on={groupOn(g)} icon={<PencilIcon />} label={g.title} count={count(g)} dot={g.ex.some(e => unreadIn(e, progress) > 0)} onClick={() => onGroup(g)} />
              ))}
            </>}
          </div>
        );
      })}
      {folder.length > 0 && (
        <div className="a-sec a-up">
          <div className="a-sec-h"><FolderIcon /><span>ללא שיעור</span><span className="t">עוד לא נלמד · פתרונות כלליים</span></div>
          {folder.map(g => <Row key={g.id} on={groupOn(g)} icon={<PencilIcon />} label={g.title} count={count(g)} onClick={() => onGroup(g)} />)}
        </div>
      )}
    </nav>
  );
}

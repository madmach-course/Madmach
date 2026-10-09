import type { ReactNode } from 'react';
import { course } from '../content/course';
import type { ExerciseGroup, LessonId } from '../content/types';
import { lessonProgress, unreadCount, unreadIn } from '../domain/course';
import type { Progress } from '../domain/progress';
import { BookIcon, FolderIcon, PencilIcon, Ring } from './Icons';
import type { View } from './App';
import { groupOf } from './index';

interface Props { view: View; progress: Progress; onLesson: (id: LessonId) => void; onGroup: (g: ExerciseGroup) => void }

function Row({ on, icon, label, count, dot, onClick }: { on: boolean; icon: ReactNode; label: string; count?: string; dot?: boolean; onClick: () => void }) {
  return (
    <button className={`a-row ${on ? 'on' : ''}`} onClick={onClick}>
      {icon}<span className="lbl">{label}</span>{dot && <span className="dot" />}{count && <span className="cnt">{count}</span>}
    </button>
  );
}

/** The learning path: each lesson (full lesson first, then its exercise groups), then the "ללא שיעור" folder. */
export function Sidebar({ view, progress, onLesson, onGroup }: Props) {
  const count = (g: ExerciseGroup) => `${g.ex.filter(e => progress.done[e.id]).length}/${g.ex.length}`;
  const groupOn = (g: ExerciseGroup) => view.type === 'desk' && groupOf.get(view.ex) === g;
  const folder = course.groups.filter(g => g.lesson === null);
  return (
    <nav className="a-side">
      <div className="a-brand"><div className="a-app">מתמטיקה</div><div className="a-sub">סדנת רענון · המכללה למנהל</div></div>
      {course.lessons.map(l => {
        const p = lessonProgress(course, progress, l.id), un = unreadCount(course, progress, l.id);
        return (
          <div className="a-sec" key={l.id}>
            <div className="a-sec-h"><Ring done={p.done} total={p.total} /><span>שיעור {l.n}</span><span className="t">{l.title}</span>{un > 0 && <span className="badge">{un}</span>}</div>
            <Row on={view.type === 'lesson' && view.id === l.id} icon={<BookIcon />} label="השיעור המלא" onClick={() => onLesson(l.id)} />
            {course.groups.filter(g => g.lesson === l.id).map(g => (
              <Row key={g.id} on={groupOn(g)} icon={<PencilIcon />} label={g.title} count={count(g)} dot={g.ex.some(e => unreadIn(e, progress) > 0)} onClick={() => onGroup(g)} />
            ))}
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

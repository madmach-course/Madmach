import { Link } from 'react-router';
import type { Course } from '../content/types';
import { courseProgress, latestHomework, overdueHomework } from '../domain/course';
import { courseUrl } from '../domain/route';
import { doneThisWeek } from '../domain/week';
import { MoonIcon, Ring, SunIcon } from './Icons';
import { useProgress } from './useProgress';
import { useTheme } from './useTheme';

/** One course on the home: its title, code and how far along its path the student is. Clicking it enters the course where the student is up to. */
function CourseCard({ course }: { course: Course }) {
  const { load, progress } = useProgress(course.slug);
  const c = progress ? courseProgress(course, progress) : null;
  const pct = c && c.total ? Math.round((100 * c.done) / c.total) : 0;
  const hw = progress ? latestHomework(course, progress) : null;
  const overdue = progress ? overdueHomework(course, progress) : [];
  const week = progress ? doneThisWeek(course, progress) : null;
  return (
    <Link className="card" to={courseUrl(course)}>
      <div className="card-head">
        <div className="card-ring" role="img" aria-label={c ? `${pct}% מהמסלול הושלמו` : ''}>
          <Ring done={c?.done ?? 0} total={c?.total ?? 0} size={52} /><span className="pct">{pct}%</span>
        </div>
        <div className="card-titles">
          <div className="eyebrow">{course.code ?? 'מכינה'}</div>
          <h2>{course.title}</h2>
        </div>
      </div>
      <div className="card-lines">
        {load.status === 'error' && <div className="line err">ההתקדמות לא נטענה</div>}
        {c && (c.total ? <div className="line"><span className="k">המסלול</span><span>{c.done} מתוך {c.total} שלבים</span></div> : <div className="line muted">עוד אין שיעורים</div>)}
        {hw && (
          <div className="line">
            <span className="k">שיעורי בית · שיעור {hw.lesson.n}</span>
            {hw.done === hw.total ? <span className="ok">הושלמו ✓</span> : <span>{hw.done} מתוך {hw.total}</span>}
          </div>
        )}
        {overdue.length > 0 && (
          <div className="line">
            <span className="warn" title={overdue.map(h => `שיעור ${h.lesson.n}: ${h.done}/${h.total}`).join(' · ')}>
              {overdue.length === 1 ? `שיעורי בית פתוחים משיעור ${overdue[0].lesson.n}` : `שיעורי בית פתוחים מ־${overdue.length} שיעורים`}
            </span>
          </div>
        )}
        {week && (week.exercises > 0 || week.sections > 0) && (
          <div className="line"><span className="k">השבוע</span><span>{[week.exercises > 0 && `${week.exercises} תרגילים`, week.sections > 0 && `${week.sections} נושאים`].filter(Boolean).join(' · ')}</span></div>
        )}
      </div>
    </Link>
  );
}

/** The root: a card per current course, and the archived ones folded away below them. */
export function Home({ courses }: { courses: Course[] }) {
  const { theme, toggle } = useTheme();
  const current = courses.filter(c => !c.archived);
  const archived = courses.filter(c => c.archived);
  return (
    <div className="page home">
      <div className="d-scroll">
        <div className="home-in">
          <header className="home-head">
            <div>
              <div className="eyebrow">הסמסטר</div>
              <h1>מתמטיקה</h1>
            </div>
            <button className="tbtn theme" title={theme === 'dark' ? 'מצב בהיר' : 'מצב כהה'} aria-label={theme === 'dark' ? 'מצב בהיר' : 'מצב כהה'} onClick={toggle}>
              {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
            </button>
          </header>
          <div className="cards">
            {current.map(c => <CourseCard key={c.slug} course={c} />)}
          </div>
          {archived.length > 0 && (
            <details className="archive">
              <summary>ארכיון · {archived.length}</summary>
              <div className="cards">
                {archived.map(c => <CourseCard key={c.slug} course={c} />)}
              </div>
            </details>
          )}
        </div>
      </div>
    </div>
  );
}

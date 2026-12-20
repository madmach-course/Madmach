import { useEffect, type ReactNode } from 'react';
import type { Course, SummaryBlock } from '../content/types';
import type { Progress } from '../domain/progress';
import { CourseRing } from './CourseRing';
import { Html } from './Html';
import { LimitLab } from './LimitLab';

interface Props {
  course: Course;
  chapter: string | null; // the chapter to scroll to; null: the top
  jump: number; // bumped when the sidebar asks for a chapter again
  sideToggle: ReactNode;
  progress: Progress;
  onChapter: (id: string | null) => void;
}

/** The summaries ("דף סיכומים"): one document in chapters, read top to bottom, with interactive labs between the boxes. */
export function SummaryView({ course, chapter, jump, sideToggle, progress, onChapter }: Props) {
  const summary = course.summary!;
  useEffect(() => {
    if (chapter) document.getElementById(`sm-${chapter}`)?.scrollIntoView();
    else document.querySelector('.d-scroll')?.scrollTo({ top: 0 });
  }, [chapter, jump]);

  const block = (b: SummaryBlock, k: number) => {
    switch (b.kind) {
      case 'text': return <Html key={k} as="div" className="sm-text" html={b.html} />;
      case 'h': return <h3 key={k} className="sm-h"><Html html={b.html} /></h3>;
      case 'box': return <div key={k} className={`sm-box ${b.tone}`}><Html className="k" html={b.label} /><Html as="div" html={b.html} /></div>;
      case 'steps': return <ol key={k} className="mb-steps sm-steps">{b.items.map((t, i) => <li key={i}><Html as="div" html={t} /></li>)}</ol>;
      case 'table': return (
        <div key={k} className="sm-table-wrap">
          <table className="sm-table">
            <thead><tr>{b.head.map((t, i) => <th key={i}><Html html={t} /></th>)}</tr></thead>
            <tbody>{b.rows.map((r, i) => <tr key={i}>{r.map((t, j) => <td key={j}><Html html={t} /></td>)}</tr>)}</tbody>
          </table>
        </div>
      );
      case 'lab': return <LimitLab key={k} labs={summary.labs} start={b.start} />;
    }
  };

  return (
    <>
      <header className="a-bar d-bar material">
        {sideToggle}
        <span className="t">דף סיכומים</span>
        <CourseRing course={course} progress={progress} />
      </header>
      <div className="d-scroll">
        <div className="a-content mb sm">
          <div className="eyebrow">{course.title} · דף סיכומים</div>
          <h1>{summary.title}</h1>
          <Html as="div" className="sub" html={summary.intro} />
          <nav className="mb-toc" aria-label="פרקים">
            <div className="mb-toc-ms">{summary.chapters.map(c => <button key={c.id} className={chapter === c.id ? 'on' : ''} onClick={() => onChapter(c.id)}>{c.title}</button>)}</div>
          </nav>
          {summary.chapters.map(c => (
            <section key={c.id} id={`sm-${c.id}`} className="sm-chapter">
              <h2 className="mb-lesson"><span>{c.title}</span></h2>
              {c.blocks.map(block)}
            </section>
          ))}
        </div>
      </div>
    </>
  );
}

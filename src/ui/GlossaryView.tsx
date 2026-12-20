import { useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Course, GlossarySection, GlossaryTerm } from '../content/types';
import { plainText, renderMathHtml } from '../domain/math';
import type { Progress } from '../domain/progress';
import { CourseRing } from './CourseRing';
import { Html } from './Html';
import { lessonN } from './index';

/** Whether the laws table shows every law or only the recipe's; remembered per browser. */
const KEY = 'glossary-all-laws';
const readAll = () => { try { return localStorage.getItem(KEY) === 'on'; } catch { return false; } };
const saveAll = (on: boolean) => { try { localStorage.setItem(KEY, on ? 'on' : 'off'); } catch { /* private window */ } };

/** A help-sheet law's number and name, from its title ("6.3 הפרש כחיתוך עם משלים"). */
const splitTitle = (title: string) => { const m = /^([\d.]+)\s+(.*)$/.exec(title); return m ? { n: m[1], name: m[2] } : { n: '', name: title }; };

/** The laws of a help-sheet group as a table: the recipe's laws with when to use each, unfolding to all of them. */
function LawsTable({ course, laws }: { course: Course; laws: NonNullable<GlossarySection['laws']> }) {
  const [all, setAll] = useState(readAll);
  const items = course.help.find(g => g.group === laws.group)?.items ?? [];
  const use = new Map(laws.key.map(k => [k.id, k.use]));
  const shown = all ? items : items.filter(i => use.has(i.id));
  const toggle = () => { saveAll(!all); setAll(!all); };
  return (
    <div className="gl-laws">
      <div className="gl-laws-bar">
        <span>{all ? `כל ${items.length} החוקים` : `${shown.length} החוקים של המתכון`}</span>
        <button className="btn" onClick={toggle}>{all ? 'רק החוקים של המתכון ▴' : `כל החוקים (${items.length}) ▾`}</button>
      </div>
      <div className="sm-table-wrap">
        <table className="sm-table gl-laws-t">
          <thead><tr><th>חוק</th><th>שם</th><th>הנוסחה</th><th>מתי משתמשים</th></tr></thead>
          <tbody>
            {shown.map(i => {
              const { n, name } = splitTitle(i.title);
              return (
                <tr key={i.id} className={use.has(i.id) ? 'key' : ''}>
                  <td className="gl-n">{n}</td>
                  <td><Html html={name} /></td>
                  <td className="gl-tex"><Html html={`$${i.tex}$`} /></td>
                  <td>{use.has(i.id) ? <Html html={use.get(i.id)!} /> : <span className="gl-none">—</span>}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Term({ course, t, prefix }: { course: Course; t: GlossaryTerm; prefix: string }) {
  return (
    <div id={`gl-${prefix}-${t.id}`} className="gl-term">
      <div className="gl-head">
        <b><Html html={t.term} /></b>
        {t.sym && <Html className="gl-sym" html={t.sym} />}
        <span className="gl-lesson">שיעור {lessonN(course, t.lesson)}</span>
      </div>
      <Html as="div" className="gl-what" html={t.what} />
      {t.example && <div className="gl-example"><span className="k">דוגמה: </span><Html html={t.example} /></div>}
    </div>
  );
}

/** The words a term can be found by: its name, symbol, explanation and example, with math both as drawn (∪) and as TeX (\\cup). */
const searchText = (t: GlossaryTerm) => renderMathHtml([t.term, t.sym, t.what, t.example].filter(Boolean).join(' ')).replace(/<[^>]+>/g, ' ').toLowerCase();

/** The glossary's sections, with a search box that keeps only the terms that match. */
function Body({ course, prefix }: { course: Course; prefix: string }) {
  const glossary = course.glossary!;
  const [q, setQ] = useState('');
  const index = useMemo(() => new Map(glossary.sections.flatMap(s => (s.terms ?? []).map(t => [t.id, searchText(t)] as const))), [glossary]);
  const query = q.trim().toLowerCase();
  const sections = glossary.sections.map(s => ({ s, terms: (s.terms ?? []).filter(t => !query || index.get(t.id)!.includes(query)) }))
    .filter(({ s, terms }) => !query || terms.length > 0 || plainText(s.title).toLowerCase().includes(query));
  return <>
    <input className="gl-search" type="search" placeholder="חיפוש מושג: הכלה, ∪, טאוטולוגיה…" value={q} onChange={e => setQ(e.target.value)} aria-label="חיפוש במילון" />
    {sections.length === 0 && <p className="gl-empty">אין מושג כזה במילון. אם הוא הופיע בשיעור, זה מושג שצריך להוסיף.</p>}
    {sections.map(({ s, terms }) => (
      <section key={s.id} id={`gl-${prefix}-sec-${s.id}`} className="gl-sec">
        <h2 className="rc-stage-h">{s.title}</h2>
        {s.intro && <Html as="div" className="rc-note" html={s.intro} />}
        {terms.map(t => <Term key={t.id} course={course} t={t} prefix={prefix} />)}
        {s.laws && (!query || terms.length === 0) && <LawsTable course={course} laws={s.laws} />}
        {s.table && (
          <div className="sm-table-wrap">
            <table className="sm-table">
              <thead><tr>{s.table.head.map((h, i) => <th key={i}><Html html={h} /></th>)}</tr></thead>
              <tbody>{s.table.rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}><Html html={c} /></td>)}</tr>)}</tbody>
            </table>
          </div>
        )}
      </section>
    ))}
  </>;
}

/** The glossary beside an exercise on the desk. */
export function GlossaryPanel({ course, onFull, onClose }: { course: Course; onFull: () => void; onClose: () => void }) {
  return <>
    <div className="c-colh"><b>מילון</b><button className="btn ghost" onClick={onFull}>הדף המלא ←</button><button className="btn ghost" onClick={onClose}>קיפול ←</button></div>
    <div className="gl rc-panel"><Body course={course} prefix="d" /></div>
  </>;
}

interface Props {
  course: Course;
  section: string | null; // the section to scroll to; null: the top
  jump: number; // bumped when the sidebar asks for a section again
  sideToggle: ReactNode;
  progress: Progress;
  onSection: (id: string | null) => void;
}

/** The glossary as a page. */
export function GlossaryView({ course, section, jump, sideToggle, progress, onSection }: Props) {
  const glossary = course.glossary!;
  useEffect(() => {
    if (section) document.getElementById(`gl-p-sec-${section}`)?.scrollIntoView();
    else document.querySelector('.d-scroll')?.scrollTo({ top: 0 });
  }, [section, jump]);
  return (
    <>
      <header className="a-bar d-bar material">
        {sideToggle}
        <span className="t">מילון</span>
        <CourseRing course={course} progress={progress} />
      </header>
      <div className="d-scroll">
        <div className="a-content mb gl">
          <div className="eyebrow">{course.title} · מילון</div>
          <h1>מילון מושגים</h1>
          <Html as="div" className="sub" html={glossary.intro} />
          <nav className="mb-toc" aria-label="חלקים">
            <div className="mb-toc-ms">{glossary.sections.map(s => <button key={s.id} className={section === s.id ? 'on' : ''} onClick={() => onSection(s.id)}>{s.title}</button>)}</div>
          </nav>
          <Body course={course} prefix="p" />
        </div>
      </div>
    </>
  );
}

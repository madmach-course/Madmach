import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { HomeIcon } from './Icons';

/** A page outside the course layout (an empty course, not found): a bar with the way home, then content. */
export function PlainPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="page">
      <header className="a-bar d-bar material"><Link className="tbtn home" to="/" replace title="לכל הקורסים" aria-label="לכל הקורסים"><HomeIcon /></Link><span className="t">{title}</span></header>
      <div className="d-scroll">
        <div className="a-content">
          {children}
          <p><Link className="btn" replace to="/">לכל הקורסים ←</Link></p>
        </div>
      </div>
    </div>
  );
}

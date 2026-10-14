import type { ReactNode } from 'react';
import { Link } from 'react-router';

/** Shown for a URL that names nothing in the course; the link goes to wherever the student is up to. */
export function NotFound({ sideToggle }: { sideToggle: ReactNode }) {
  return (
    <>
      <header className="a-bar d-bar material">{sideToggle}<span className="t">הדף לא נמצא</span></header>
      <div className="d-scroll">
        <div className="a-content">
          <h1>אין כאן כלום</h1>
          <p className="sub">הכתובת הזאת לא מצביעה על שיעור או על תרגיל במסלול.</p>
          <Link className="btn" replace to="/">למקום שבו עצרתי ←</Link>
        </div>
      </div>
    </>
  );
}

import { PlainPage } from './PlainPage';

/** Shown for a URL that names nothing in the app. */
export function NotFound() {
  return (
    <PlainPage title="הדף לא נמצא">
      <h1>אין כאן כלום</h1>
      <p className="sub">הכתובת הזאת לא מצביעה על קורס, על שיעור או על תרגיל.</p>
    </PlainPage>
  );
}

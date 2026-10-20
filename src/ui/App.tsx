import { Navigate, useLocation } from 'react-router';
import { courses } from '../content';
import { parsePlace } from '../domain/route';
import { CourseView } from './CourseView';
import { Home } from './Home';
import { NotFound } from './NotFound';

/** The URL is the view: the home at the root, else a course (keyed by slug, so moving between courses starts afresh). */
export function App() {
  const location = useLocation();
  const place = parsePlace(courses, location.pathname, location.search);
  if (!place) return <NotFound />;
  if (place.type === 'home') return <Home courses={courses} />;
  if (place.type === 'redirect') return <Navigate replace to={place.to} />;
  return <CourseView key={place.course.slug} course={place.course} route={place.route} />;
}

import type { Course } from './types';
import { infi1 } from './infi-1/course';
import { bdida1 } from './bdida-1/course';
import { introDs } from './intro-ds/course';
import { mechina } from './mechina/course';

/** Every course in the app, in the order the home shows them: the semester's three, then the prep course that runs alongside them. Each one's content lives in `src/content/<slug>/`. */
export const courses: Course[] = [infi1, bdida1, introDs, mechina];

export const courseBySlug = (slug: string): Course | undefined => courses.find(c => c.slug === slug);

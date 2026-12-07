import type { Course } from './types';
import { infi1 } from './infi-1/course';
import { bdida1 } from './bdida-1/course';
import { introDs } from './intro-ds/course';
import { mechina } from './mechina/course';

/**
 * Courses that live only on this machine: `src/content/private/<slug>/course.ts` is gitignored and found by name here, so
 * nothing tracked has to mention them. Each file exports one `Course` with `private: true`.
 */
const privateCourses: Course[] = Object.values(import.meta.glob<{ default?: Course } & Record<string, Course>>('./private/*/course.ts', { eager: true }))
  .flatMap(m => Object.values(m).filter((v): v is Course => typeof v === 'object' && v !== null && 'slug' in v));

/** Every course in the app, in the order the home shows them (those marked `archived` go under the home's collapsed "ארכיון"): the semester's three, then the prep course, then any private course. Each one's content lives in `src/content/<slug>/`. */
export const courses: Course[] = [infi1, bdida1, introDs, mechina, ...privateCourses];

export const courseBySlug = (slug: string): Course | undefined => courses.find(c => c.slug === slug);

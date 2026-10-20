import type { Course } from '../types';
import { help } from './help';
import { L1 } from './lessons/L1';
import { L2 } from './lessons/L2';
import { L3 } from './lessons/L3';
import { L4 } from './lessons/L4';
import { groups } from './exercises';

/** The prep course (סדנת רענון) that runs before the semester. */
export const mechina: Course = {
  slug: 'mechina',
  title: 'סדנת רענון במתמטיקה',
  lessons: [L1, L2, L3, L4],
  help,
  helpPdfs: ['/data/mechina/help sheets/נוסחאות עזר מכינת אלץ.pdf'],
  groups,
};

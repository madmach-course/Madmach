import type { Course } from './types';
import { help } from './help';
import { L1 } from './lessons/L1';
import { L2 } from './lessons/L2';
import { L3 } from './lessons/L3';
import { groups } from './exercises';

export const course: Course = {
  lessons: [L1, L2, L3],
  help,
  helpPdfs: ['/help sheets/נוסחאות עזר מכינת אלץ.pdf'],
  groups,
};

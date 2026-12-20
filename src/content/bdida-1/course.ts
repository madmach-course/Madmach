import type { Course } from '../types';
import { L1 } from './lessons/L1';
import { L2 } from './lessons/L2';
import { L3 } from './lessons/L3';
import { L4 } from './lessons/L4';
import { L5 } from './lessons/L5';
import { L6 } from './lessons/L6';
import { L7 } from './lessons/L7';
import { groups } from './exercises';
import { help, HELP_PDF } from './help';
import { recipe } from './recipe';
import { glossary } from './glossary';

/** מתמטיקה בדידה 1 (617011). Material goes in data/bdida-1/ and is ingested with `/add-lesson bdida-1`. */
export const bdida1: Course = {
  slug: 'bdida-1',
  code: '617011',
  title: 'מתמטיקה בדידה 1',
  lessons: [L1, L2, L3, L4, L5, L6, L7],
  help,
  helpPdfs: [HELP_PDF],
  groups,
  recipe,
  glossary,
};

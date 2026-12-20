import type { Course } from '../types';
import { L1 } from './lessons/L1';
import { L2 } from './lessons/L2';
import { L3 } from './lessons/L3';
import { L4 } from './lessons/L4';
import { L5 } from './lessons/L5';
import { L6 } from './lessons/L6';
import { groups } from './exercises';
import { sheet } from './sheet';
import { summary } from './summary';

/** חשבון אינפיניטסימלי 1 (612104). Material goes in data/infi-1/ and is ingested with `/add-lesson infi-1`. */
export const infi1: Course = {
  slug: 'infi-1',
  code: '612104',
  title: 'חשבון אינפיניטסימלי 1',
  lessons: [L1, L2, L3, L4, L5, L6],
  help: [],
  helpPdfs: [],
  groups,
  summary,
  sheet,
};

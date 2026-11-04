import type { Course } from '../types';
import { L1 } from './lessons/L1';
import { groups } from './exercises';

/** חשבון אינפיניטסימלי 1 (612104). Material goes in data/infi-1/ and is ingested with `/add-lesson infi-1`. */
export const infi1: Course = {
  slug: 'infi-1',
  code: '612104',
  title: 'חשבון אינפיניטסימלי 1',
  lessons: [L1],
  help: [],
  helpPdfs: [],
  groups,
};

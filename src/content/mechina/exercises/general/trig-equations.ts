import type { ExerciseGroup } from '../../../types';
import { GENERAL_PDF } from './_shared';
import { eq1to25 } from './trig-equations-1';
import { eq26to50 } from './trig-equations-2';
import { eqPage113 } from './trig-equations-3';

const r = String.raw;

/**
 * General booklet, chapter 14: the trigonometric equations on pages 112–113. Lesson 4's homework named the pages but
 * deferred the equations ("תוכלו לחכות עם משוואות לשיעור הבא"); lesson 5's homework assigned them again, so both
 * `lesson` and `homework` are L5. Ids: E7000–E7999, G700–G799. The printed page number equals the PDF page.
 * Page 112 holds the 50 equations (exercises 1–25 in trig-equations-1.ts, 26–50 in trig-equations-2.ts) and page 113
 * their answers plus five more equations with their answers printed beside them (trig-equations-3.ts).
 */
export const trigEquations: ExerciseGroup[] = [
  {
    id: 'G700',
    lesson: 'L5',
    homework: 'L5',
    title: r`פתור את המשוואות הבאות (פיתרון כללי)`,
    pdf: GENERAL_PDF,
    page: 112,
    ex: [...eq1to25, ...eq26to50],
  },
  {
    id: 'G701',
    lesson: 'L5',
    homework: 'L5',
    title: r`פתור את המשוואות הבאות (עמוד התשובות)`,
    pdf: GENERAL_PDF,
    page: 113,
    ex: eqPage113,
  },
];

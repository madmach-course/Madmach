import type { ExerciseGroup } from '../types';
import { alatz } from './alatz';
import { equations } from './general/equations';
import { inequalities } from './general/inequalities';
import { exponential } from './general/exponential';
import { logs } from './general/logs';

/**
 * Every exercise group, in sidebar order: for each lesson the אלצ booklet first, then the general booklet.
 * Each file owns a block of ids (see its header) so files can grow independently.
 */
export const groups: ExerciseGroup[] = [...alatz, ...equations, ...inequalities, ...exponential, ...logs];

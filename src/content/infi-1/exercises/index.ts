import type { ExerciseGroup } from '../../types';
import { intro } from './intro';
import { functions } from './functions';
import { shifts } from './shifts';
import { piecewise, polynomials } from './functions-cont';

/**
 * Every exercise group, in the order of lesson 1's homework table. Each file owns a thousand-block of ids so files can grow
 * independently: intro E1–E999 / G1–G99, functions E1000+ / G100+, shifts E2000+ / G200+, functions-cont E3000+ / G300+.
 */
export const groups: ExerciseGroup[] = [...functions, ...shifts, ...piecewise, ...intro, ...polynomials];

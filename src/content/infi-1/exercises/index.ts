import type { ExerciseGroup } from '../../types';
import { intro } from './intro';
import { functions } from './functions';
import { shifts } from './shifts';
import { piecewise, polynomials } from './functions-cont';
import { composition } from './composition';
import { inverse } from './inverse';
import { limits } from './limits';
import { limitsCont } from './limits-cont';
import { limitsInf } from './limits-inf';

/**
 * Every exercise group, in the order of lesson 1's homework table. Each file owns a thousand-block of ids so files can grow
 * independently: intro E1–E999 / G1–G99, functions E1000+ / G100+, shifts E2000+ / G200+, functions-cont E3000+ / G300+, composition E4000+ / G400+, inverse E5000+ / G500+, limits E6000+ / G600+, limits-cont E7000+ / G700+, limits-inf E8000+ / G800+.
 */
export const groups: ExerciseGroup[] = [...functions, ...shifts, ...piecewise, ...intro, ...polynomials, ...composition, ...inverse, ...limits, ...limitsCont, ...limitsInf];

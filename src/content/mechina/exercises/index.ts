import type { ExerciseGroup } from '../../types';
import { alatz } from './alatz';
import { equations } from './general/equations';
import { higher } from './general/higher';
import { inequalities } from './general/inequalities';
import { exponential } from './general/exponential';
import { logs } from './general/logs';
import { trig } from './general/trig';
import { trigEquations } from './general/trig-equations';

/**
 * Every exercise group, in sidebar order: for each lesson the אלצ booklet first, then the general booklet.
 * Each file owns a thousand-block of ids so files can grow independently: alatz E1–E999 / G1–G99, then
 * equations E1000+ / G100+, higher E2000+ / G200+, inequalities E3000+ / G300+, exponential E4000+ / G400+, logs E5000+ / G500+, trig E6000+ / G600+, trig-equations E7000+ / G700+ (page 112–113 of the same chapter, assigned at lesson 5).
 */
export const groups: ExerciseGroup[] = [...alatz, ...equations, ...higher, ...inequalities, ...exponential, ...logs, ...trig, ...trigEquations];

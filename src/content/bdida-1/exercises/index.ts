import type { ExerciseGroup } from '../../types';
import { set1 } from './set1';
import { set2 } from './set2';
import { set3 } from './set3';
import { set4 } from './set4';
import { set5 } from './set5';
import { set7 } from './set7';
import { set8 } from './set8';
import { set9 } from './set9';
import { lecture4 } from './lecture4';
import { lecture5 } from './lecture5';
import { lecture6 } from './lecture6';
import { lecture7 } from './lecture7';

/**
 * Every exercise group, in the booklet's order. Exercise set N owns the file `set<N>.ts` and the ids E(N−1)·1000+ / G(N−1)·100+:
 * set 1 E1–E999 / G1–G99, set 2 E1000+ / G100+, set 3 E2000+ / G200+, set 4 E3000+ / G300+, set 5 E4000+ / G400+, set 7 E6000+ / G600+, set 8 E7000+ / G700+, set 9 E8000+ / G800+.
 * The practice of lecture N's slides (in-lesson, not homework) owns `lecture<N>.ts` and E(20000+100N)+ / G(2000+10N)+.
 */
export const groups: ExerciseGroup[] = [...set1, ...set2, ...set3, ...set4, ...set5, ...set7, ...set8, ...set9, ...lecture4, ...lecture5, ...lecture6, ...lecture7];

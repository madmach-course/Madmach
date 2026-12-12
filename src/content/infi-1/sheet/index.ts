import type { Sheet } from '../../types';
import { algebra } from './families/algebra';
import { bound } from './families/bound';
import { compose } from './families/compose';
import { continuity } from './families/continuity';
import { derivative } from './families/derivative';
import { definition } from './families/definition';
import { disprove } from './families/disprove';
import { graph } from './families/graph';
import { infinity } from './families/infinity';
import { solve } from './families/solve';
import { special } from './families/special';
import { map } from './map';
import { tags } from './tags';

/** The techniques sheet ("דף טכניקות"): the map of kinds of question, then the ideas in families, then which solution applies which. */
export const sheet: Sheet = {
  map,
  families: [definition, disprove, solve, bound, algebra, graph, compose, infinity, continuity, special, derivative],
  tags,
};

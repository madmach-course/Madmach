import type { Course } from '../src/content/types';

/** A minimal course that passes validation; tests break one thing at a time. */
export function fixture(): Course {
  return {
    slug: 'test', title: 'קורס לדוגמה', code: '000',
    lessons: [
      {
        id: 'L1', n: 1, date: '2026-10-09', title: 'one', teacher: 't', subtitle: '', pdf: '/lessons/lesson 1.pdf',
        sections: [{ id: 'L1.s1', page: 1, title: 'sec', body: '<p>$x>1$</p>' }],
        techniques: [{ id: 'L1.flip', section: 'L1.s1', title: 'flip', rule: '$a>b$' }],
      },
      {
        id: 'L2', n: 2, date: '2026-10-14', title: 'two', teacher: 't', subtitle: '', pdf: '/lessons/lesson 2.pdf',
        sections: [{ id: 'L2.s1', page: 1, title: 'sec', body: '<p>text</p>' }],
        techniques: [{ id: 'L2.domain', section: 'L2.s1', title: 'domain', rule: 'rule' }],
      },
    ],
    help: [{ group: 'algebra', items: [{ id: 'H.quad', title: 'roots', tex: 'x=\\frac{-b}{2a}' }] }],
    helpPdfs: ['/help.pdf'],
    groups: [
      {
        id: 'G1', lesson: 'L1', title: 'g1', pdf: '/ex.pdf', page: 1,
        ex: [{
          id: 'E1', num: '1', prob: '$x^2<1$',
          sols: [{
            id: 'E1.a', kind: 'L1', label: 'way', answer: '$-1<x<1$',
            steps: [{ t: 'step $x$', refs: ['L1.flip', 'H.quad'] }],
            math: ['$$x^2<1$$'],
            graph: {
              x: [-2, 2], y: [-1, 4],
              curves: [{ f: x => x * x, label: 'y=x^2', at: 1.5 }],
              lines: [{ y: 1, label: 'y=1' }],
              points: [{ x: 1, y: 1, label: '(1,1)' }],
              marks: [{ from: -1, to: 1, label: '-1<x<1' }, { from: 1, to: Infinity, tone: 'out' }],
            },
          }],
        }],
      },
      {
        id: 'G2', lesson: null, title: 'folder', pdf: '/ex.pdf', page: 2,
        ex: [{
          id: 'E2', num: '4', prob: '$|x|<1$',
          sols: [{ id: 'E2.g', kind: 'generic', label: 'generic', answer: '$-1<x<1$', steps: [{ t: 'step', refs: [] }], math: ['$$-1<x<1$$'] }],
        }],
      },
    ],
  };
}

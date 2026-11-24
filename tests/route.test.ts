import { describe, expect, test } from 'vitest';
import { emptyProgress } from '../src/domain/progress';
import { courseUrl, formatRoute, landingRoute, parsePlace, parseRoute, sectionAfter, type Route } from '../src/domain/route';
import type { Sheet } from '../src/content/types';
import { fixture } from './fixture';

const panels = { lesson: true, help: false };

describe('URL ↔ route', () => {
  test('the course segment comes first; anything the course does not name is not found', () => {
    const c = fixture();
    expect(parseRoute(c, '/test/lesson/9/content')).toBeNull();
    expect(parseRoute(c, '/test/lesson/1/content/7')).toBeNull();
    expect(parseRoute(c, '/test/lesson/1/exercise/E99')).toBeNull();
    expect(parseRoute(c, '/test/extra/exercise/E99')).toBeNull();
    expect(parseRoute(c, '/test/nope')).toBeNull();
    expect(parseRoute(c, '/other/lesson/1/content')).toBeNull();
    expect(parseRoute(c, '/lesson/1/content')).toBeNull();
  });

  test('a lesson URL names the lesson and, optionally, a section', () => {
    const c = fixture();
    expect(parseRoute(c, '/test/lesson/1/content')).toEqual({ type: 'lesson', lesson: 'L1', section: null });
    expect(parseRoute(c, '/test/lesson/2/content/1')).toEqual({ type: 'lesson', lesson: 'L2', section: 'L2.s1' });
  });

  test('an exercise URL carries the open desk panels in its query', () => {
    const c = fixture();
    expect(parseRoute(c, '/test/lesson/1/exercise/E1')).toEqual({ type: 'exercise', ex: 'E1', panels: { lesson: false, help: false } });
    expect(parseRoute(c, '/test/lesson/1/exercise/E1', '?lesson&help')).toEqual({ type: 'exercise', ex: 'E1', panels: { lesson: true, help: true } });
    expect(parseRoute(c, '/test/extra/exercise/E2', '?help')).toEqual({ type: 'exercise', ex: 'E2', panels: { lesson: false, help: true } });
  });

  test('the exercise decides, not the lesson segment, so a moved exercise keeps its old links', () => {
    const c = fixture();
    expect(parseRoute(c, '/test/lesson/2/exercise/E1')).toMatchObject({ type: 'exercise', ex: 'E1' });
    expect(parseRoute(c, '/test/extra/exercise/E1')).toMatchObject({ type: 'exercise', ex: 'E1' });
    expect(parseRoute(c, '/test/lesson/1/exercise/E2')).toMatchObject({ type: 'exercise', ex: 'E2' });
  });

  test('formatting gives the canonical URL and parsing it gives the route back', () => {
    const c = fixture();
    const routes: [Route, string][] = [
      [{ type: 'lesson', lesson: 'L1', section: null }, '/test/lesson/1/content'],
      [{ type: 'lesson', lesson: 'L2', section: 'L2.s1' }, '/test/lesson/2/content/1'],
      [{ type: 'exercise', ex: 'E1', panels }, '/test/lesson/1/exercise/E1?lesson'],
      [{ type: 'exercise', ex: 'E1', panels: { lesson: true, help: true } }, '/test/lesson/1/exercise/E1?lesson&help'],
      [{ type: 'exercise', ex: 'E2', panels: { lesson: false, help: false } }, '/test/extra/exercise/E2'],
    ];
    for (const [route, url] of routes) {
      expect(formatRoute(c, route)).toBe(url);
      const [pathname, search = ''] = url.split('?');
      expect(parseRoute(c, pathname, search)).toEqual(route);
    }
  });
});

describe('the techniques booklet', () => {
  const sheet: Sheet = {
    map: [],
    families: [{ id: 'algebra', title: 'אלגברה', ideas: [{ id: 'I.root-factor', lesson: 'L1', title: 'שורש', why: '', example: { prob: '', steps: [], answer: '' }, more: [] }] }],
    tags: {},
  };

  test('a course with a sheet has /sheet and /sheet/<slug>, and formatting round-trips', () => {
    const c = { ...fixture(), sheet };
    const routes: [Route, string][] = [
      [{ type: 'sheet', idea: null }, '/test/sheet'],
      [{ type: 'sheet', idea: 'I.root-factor' }, '/test/sheet/root-factor'],
    ];
    for (const [route, url] of routes) {
      expect(formatRoute(c, route)).toBe(url);
      expect(parseRoute(c, url)).toEqual(route);
    }
  });

  test('an unknown idea, or a course without a sheet, is not found', () => {
    expect(parseRoute({ ...fixture(), sheet }, '/test/sheet/nope')).toBeNull();
    expect(parseRoute(fixture(), '/test/sheet')).toBeNull();
  });
});

describe('URL ↔ place', () => {
  const courses = () => [fixture(), { ...fixture(), slug: 'mechina', title: 'מכינה' }];

  test('the bare root is home, a bare course URL is the course, and a course URL with a route is that route', () => {
    const cs = courses();
    expect(parsePlace(cs, '/')).toEqual({ type: 'home' });
    expect(parsePlace(cs, '/test')).toEqual({ type: 'course', course: cs[0], route: null });
    expect(courseUrl(cs[0])).toBe('/test');
    expect(parsePlace(cs, '/mechina/lesson/1/content')).toEqual({ type: 'course', course: cs[1], route: { type: 'lesson', lesson: 'L1', section: null } });
    expect(parsePlace(cs, '/test/lesson/1/exercise/E1', '?help')).toMatchObject({ type: 'course', course: cs[0], route: { type: 'exercise', ex: 'E1' } });
  });

  test('an unknown course, or an unknown place in a known course, is not found', () => {
    const cs = courses();
    expect(parsePlace(cs, '/nope')).toBeNull();
    expect(parsePlace(cs, '/nope/lesson/1/content')).toBeNull();
    expect(parsePlace(cs, '/test/lesson/9/content')).toBeNull();
    expect(parsePlace(cs, '/test/nope')).toBeNull();
  });

  test('a URL from before courses had a segment opens the same place under the prep course', () => {
    const cs = courses();
    expect(parsePlace(cs, '/lesson/1/content/1')).toEqual({ type: 'redirect', to: '/mechina/lesson/1/content/1' });
    expect(parsePlace(cs, '/extra/exercise/E2', '?help')).toEqual({ type: 'redirect', to: '/mechina/extra/exercise/E2?help' });
    expect(parsePlace([fixture()], '/lesson/1/content')).toBeNull();
  });
});

describe('landing', () => {
  test('walks each lesson\'s sections then its exercises, then the folder, and stops at the first unfinished step', () => {
    const c = fixture();
    const p = emptyProgress();
    expect(landingRoute(c, p)).toEqual({ type: 'lesson', lesson: 'L1', section: 'L1.s1' });
    p.sections['L1.s1'] = true;
    expect(landingRoute(c, p)).toEqual({ type: 'exercise', ex: 'E1', panels });
    p.done.E1 = true;
    expect(landingRoute(c, p)).toEqual({ type: 'lesson', lesson: 'L2', section: 'L2.s1' });
    p.sections['L2.s1'] = true;
    expect(landingRoute(c, p)).toEqual({ type: 'exercise', ex: 'E2', panels });
  });

  test('a skipped early step pulls the landing back to it', () => {
    const c = fixture();
    expect(landingRoute(c, { ...emptyProgress(), done: { E1: true, E2: true } })).toEqual({ type: 'lesson', lesson: 'L1', section: 'L1.s1' });
  });

  test('when everything is finished it lands on the last step', () => {
    const c = fixture();
    const p = { ...emptyProgress(), sections: { 'L1.s1': true, 'L2.s1': true }, done: { E1: true, E2: true } };
    expect(landingRoute(c, p)).toEqual({ type: 'exercise', ex: 'E2', panels });
  });

  test('a course with nothing in it yet has nowhere to land', () => {
    expect(landingRoute({ ...fixture(), lessons: [], groups: [] }, emptyProgress())).toBeNull();
  });

  test('ticking a section moves on to the next one, and stays on the last', () => {
    const c = fixture();
    c.lessons[0].sections.push({ id: 'L1.s2', page: 2, title: 'more', body: '<p>text</p>' });
    expect(sectionAfter(c.lessons[0], 'L1.s1')).toBe('L1.s2');
    expect(sectionAfter(c.lessons[0], 'L1.s2')).toBe('L1.s2');
  });
});

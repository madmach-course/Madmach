import { describe, expect, test } from 'vitest';
import { emptyProgress } from '../src/domain/progress';
import { formatRoute, landingRoute, parseRoute, sectionAfter, type Route } from '../src/domain/route';
import { fixture } from './fixture';

const panels = { lesson: true, help: false };

describe('URL ↔ route', () => {
  test('the bare root is home; anything the course does not name is not found', () => {
    const c = fixture();
    expect(parseRoute(c, '/')).toEqual({ type: 'home' });
    expect(parseRoute(c, '/lesson/9/content')).toBeNull();
    expect(parseRoute(c, '/lesson/1/content/7')).toBeNull();
    expect(parseRoute(c, '/lesson/1/exercise/E99')).toBeNull();
    expect(parseRoute(c, '/extra/exercise/E99')).toBeNull();
    expect(parseRoute(c, '/nope')).toBeNull();
  });

  test('a lesson URL names the lesson and, optionally, a section', () => {
    const c = fixture();
    expect(parseRoute(c, '/lesson/1/content')).toEqual({ type: 'lesson', lesson: 'L1', section: null });
    expect(parseRoute(c, '/lesson/2/content/1')).toEqual({ type: 'lesson', lesson: 'L2', section: 'L2.s1' });
  });

  test('an exercise URL carries the open desk panels in its query', () => {
    const c = fixture();
    expect(parseRoute(c, '/lesson/1/exercise/E1')).toEqual({ type: 'exercise', ex: 'E1', panels: { lesson: false, help: false } });
    expect(parseRoute(c, '/lesson/1/exercise/E1', '?lesson&help')).toEqual({ type: 'exercise', ex: 'E1', panels: { lesson: true, help: true } });
    expect(parseRoute(c, '/extra/exercise/E2', '?help')).toEqual({ type: 'exercise', ex: 'E2', panels: { lesson: false, help: true } });
  });

  test('the exercise decides, not the lesson segment, so a moved exercise keeps its old links', () => {
    const c = fixture();
    expect(parseRoute(c, '/lesson/2/exercise/E1')).toMatchObject({ type: 'exercise', ex: 'E1' });
    expect(parseRoute(c, '/extra/exercise/E1')).toMatchObject({ type: 'exercise', ex: 'E1' });
    expect(parseRoute(c, '/lesson/1/exercise/E2')).toMatchObject({ type: 'exercise', ex: 'E2' });
  });

  test('formatting gives the canonical URL and parsing it gives the route back', () => {
    const c = fixture();
    const routes: [Route, string][] = [
      [{ type: 'lesson', lesson: 'L1', section: null }, '/lesson/1/content'],
      [{ type: 'lesson', lesson: 'L2', section: 'L2.s1' }, '/lesson/2/content/1'],
      [{ type: 'exercise', ex: 'E1', panels }, '/lesson/1/exercise/E1?lesson'],
      [{ type: 'exercise', ex: 'E1', panels: { lesson: true, help: true } }, '/lesson/1/exercise/E1?lesson&help'],
      [{ type: 'exercise', ex: 'E2', panels: { lesson: false, help: false } }, '/extra/exercise/E2'],
    ];
    for (const [route, url] of routes) {
      expect(formatRoute(c, route)).toBe(url);
      const [pathname, search = ''] = url.split('?');
      expect(parseRoute(c, pathname, search)).toEqual(route);
    }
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

  test('ticking a section moves on to the next one, and stays on the last', () => {
    const c = fixture();
    c.lessons[0].sections.push({ id: 'L1.s2', page: 2, title: 'more', body: '<p>text</p>' });
    expect(sectionAfter(c.lessons[0], 'L1.s1')).toBe('L1.s2');
    expect(sectionAfter(c.lessons[0], 'L1.s2')).toBe('L1.s2');
  });
});

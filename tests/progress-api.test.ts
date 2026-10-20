import { afterEach, describe, expect, test } from 'vitest';
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import type { AddressInfo } from 'node:net';
import { migrateRootProgress, progressFile, progressMiddleware } from '../server/progress';

const servers: http.Server[] = [];
afterEach(() => { servers.splice(0).forEach(s => s.close()); });

/** A dev-server stand-in that serves only the progress endpoint, with the per-course files in `dir`. */
async function serve(dir: string, slug = 'mechina') {
  const handle = progressMiddleware(dir);
  const server = http.createServer((req, res) => handle(req, res, () => { res.statusCode = 404; res.end(); }));
  servers.push(server);
  await new Promise<void>(ok => server.listen(0, '127.0.0.1', ok));
  return `http://127.0.0.1:${(server.address() as AddressInfo).port}/api/progress/${slug}`;
}
const tmpRoot = () => fs.mkdtempSync(path.join(os.tmpdir(), 'progress-'));
const tmpDir = () => path.join(tmpRoot(), 'progress');
const tmpFile = () => progressFile(tmpDir(), 'mechina');
const put = (url: string, body: string) => fetch(url, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body });

describe('progress API', () => {
  test('before anything is saved, progress is empty', async () => {
    const res = await fetch(await serve(tmpDir()));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ done: {}, read: {}, sections: {}, folded: {}, mode: 'explain' });
  });

  test('saved progress reads back, also after the server restarts, from the course\'s own file', async () => {
    const dir = tmpDir();
    const saved = { done: { E1: true }, read: { 'E9.a': true }, sections: { 'L1.s1': true }, folded: { L1: true }, mode: 'math' };
    const res1 = await put(await serve(dir), JSON.stringify(saved));
    expect(res1.status).toBe(204);
    expect(JSON.parse(fs.readFileSync(path.join(dir, 'mechina.json'), 'utf8'))).toEqual(saved);
    const res = await fetch(await serve(dir));
    expect(await res.json()).toEqual(saved);
  });

  test('each course has its own progress; a course slug that is not a slug is not an endpoint', async () => {
    const dir = tmpDir();
    const saved = { done: { E1: true }, read: {}, sections: {}, folded: {}, mode: 'explain' };
    await put(await serve(dir, 'mechina'), JSON.stringify(saved));
    expect(await (await fetch(await serve(dir, 'infi-1'))).json()).toEqual({ done: {}, read: {}, sections: {}, folded: {}, mode: 'explain' });
    expect(await (await fetch(await serve(dir, 'mechina'))).json()).toEqual(saved);
    expect((await fetch(await serve(dir, '..%2Fother'))).status).toBe(404);
    expect((await fetch((await serve(dir, 'x')).replace('/x', ''))).status).toBe(404);
  });

  test('malformed progress is rejected and the saved progress is kept', async () => {
    const dir = tmpDir();
    const url = await serve(dir);
    const saved = { done: { E1: true }, read: {}, sections: {}, folded: {}, mode: 'explain' };
    await fetch(url, { method: 'PUT', body: JSON.stringify(saved) });
    for (const bad of ['{not json', JSON.stringify({ done: { E1: 'yes' }, read: {}, sections: {}, folded: {}, mode: 'explain' }), JSON.stringify({ done: {}, read: {}, sections: {}, folded: { L1: 'yes' }, mode: 'explain' })]) {
      const put = await fetch(url, { method: 'PUT', body: bad });
      expect(put.status).toBe(400);
    }
    expect(await (await fetch(url)).json()).toEqual(saved);
  });

  test('a dated tick is saved and reads back as it was', async () => {
    const dir = tmpDir();
    const saved = { done: { E1: '2026-10-20T10:00:00.000Z', E2: false }, read: {}, sections: { 'L1.s1': '2026-10-19T08:30:00.000Z' }, folded: {}, mode: 'explain' };
    expect((await put(await serve(dir), JSON.stringify(saved))).status).toBe(204);
    expect(await (await fetch(await serve(dir))).json()).toEqual(saved);
  });

  test('a tick whose date is not an ISO date-time is rejected', async () => {
    const url = await serve(tmpDir());
    for (const date of ['yesterday', '2026-99-99T00:00:00Z', '1760000000000', '']) {
      const bad = JSON.stringify({ done: { E1: date }, read: {}, sections: {}, folded: {}, mode: 'explain' });
      expect((await put(url, bad)).status).toBe(400);
    }
    expect((await put(url, JSON.stringify({ done: {}, read: {}, sections: { 'L1.s1': 'later' }, folded: {}, mode: 'explain' }))).status).toBe(400);
    expect((await put(url, JSON.stringify({ done: {}, read: { 'E1.a': '2026-10-20T10:00:00.000Z' }, sections: {}, folded: {}, mode: 'explain' }))).status).toBe(400);
  });

  test('a file from before ticks were dated reads back unchanged', async () => {
    const file = tmpFile();
    fs.mkdirSync(path.dirname(file));
    const saved = { done: { E1: true, E2: false }, read: {}, sections: { 'L1.s1': true }, folded: { L1: true }, mode: 'math' };
    fs.writeFileSync(file, JSON.stringify(saved));
    expect(await (await fetch(await serve(path.dirname(file)))).json()).toEqual(saved);
  });

  test('a file saved before section progress and lesson folding existed reads back with neither', async () => {
    const file = tmpFile();
    fs.mkdirSync(path.dirname(file));
    fs.writeFileSync(file, JSON.stringify({ done: { E1: true }, read: {}, mode: 'explain' }));
    const res = await fetch(await serve(path.dirname(file)));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ done: { E1: true }, read: {}, sections: {}, folded: {}, mode: 'explain' });
  });

  test('a damaged progress file is reported instead of being treated as empty', async () => {
    const file = tmpFile();
    fs.mkdirSync(path.dirname(file));
    fs.writeFileSync(file, '{"done": {"E1": tr');
    const res = await fetch(await serve(path.dirname(file)));
    expect(res.status).toBe(500);
    expect(fs.readFileSync(file, 'utf8')).toBe('{"done": {"E1": tr');
  });

  test('methods other than reading and saving are refused', async () => {
    const res = await fetch(await serve(tmpDir()), { method: 'DELETE' });
    expect(res.status).toBe(405);
  });
});

describe('progress from before courses', () => {
  test('the root progress.json is moved into the folder as the prep course\'s file, keeping every tick', async () => {
    const root = tmpRoot(), dir = path.join(root, 'progress');
    const saved = { done: { E1: true, E2: false }, read: { 'E9.a': true }, sections: { 'L1.s1': true }, folded: { L1: true }, mode: 'math' };
    fs.writeFileSync(path.join(root, 'progress.json'), JSON.stringify(saved));
    expect(migrateRootProgress(root, dir)).toBe(true);
    expect(fs.existsSync(path.join(root, 'progress.json'))).toBe(false);
    expect(await (await fetch(await serve(dir, 'mechina'))).json()).toEqual(saved);
  });

  test('nothing moves when there is no root file, or when the prep course already has its file', () => {
    const root = tmpRoot(), dir = path.join(root, 'progress');
    expect(migrateRootProgress(root, dir)).toBe(false);
    fs.mkdirSync(dir);
    fs.writeFileSync(path.join(dir, 'mechina.json'), '{"done":{"E5":true},"read":{},"sections":{},"folded":{},"mode":"math"}');
    fs.writeFileSync(path.join(root, 'progress.json'), '{"done":{},"read":{},"sections":{},"folded":{},"mode":"explain"}');
    expect(migrateRootProgress(root, dir)).toBe(false);
    expect(JSON.parse(fs.readFileSync(path.join(dir, 'mechina.json'), 'utf8')).done).toEqual({ E5: true });
    expect(fs.existsSync(path.join(root, 'progress.json'))).toBe(true);
  });
});

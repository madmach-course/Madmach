import { afterEach, describe, expect, test } from 'vitest';
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import type { AddressInfo } from 'node:net';
import { progressMiddleware } from '../server/progress';

const servers: http.Server[] = [];
afterEach(() => { servers.splice(0).forEach(s => s.close()); });

/** A dev-server stand-in that serves only the progress endpoint, backed by `file`. */
async function serve(file: string) {
  const handle = progressMiddleware(file);
  const server = http.createServer((req, res) => handle(req, res, () => { res.statusCode = 404; res.end(); }));
  servers.push(server);
  await new Promise<void>(ok => server.listen(0, '127.0.0.1', ok));
  return `http://127.0.0.1:${(server.address() as AddressInfo).port}/api/progress`;
}
const tmpFile = () => path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'progress-')), 'progress.json');

describe('progress API', () => {
  test('before anything is saved, progress is empty', async () => {
    const res = await fetch(await serve(tmpFile()));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ done: {}, read: {}, sections: {}, folded: {}, mode: 'explain' });
  });

  test('saved progress reads back, also after the server restarts', async () => {
    const file = tmpFile();
    const saved = { done: { E1: true }, read: { 'E9.a': true }, sections: { 'L1.s1': true }, folded: { L1: true }, mode: 'math' };
    const put = await fetch(await serve(file), { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(saved) });
    expect(put.status).toBe(204);
    const res = await fetch(await serve(file));
    expect(await res.json()).toEqual(saved);
  });

  test('malformed progress is rejected and the saved progress is kept', async () => {
    const file = tmpFile();
    const url = await serve(file);
    const saved = { done: { E1: true }, read: {}, sections: {}, folded: {}, mode: 'explain' };
    await fetch(url, { method: 'PUT', body: JSON.stringify(saved) });
    for (const bad of ['{not json', JSON.stringify({ done: { E1: 'yes' }, read: {}, sections: {}, folded: {}, mode: 'explain' }), JSON.stringify({ done: {}, read: {}, sections: {}, folded: { L1: 'yes' }, mode: 'explain' })]) {
      const put = await fetch(url, { method: 'PUT', body: bad });
      expect(put.status).toBe(400);
    }
    expect(await (await fetch(url)).json()).toEqual(saved);
  });

  test('a file saved before section progress and lesson folding existed reads back with neither', async () => {
    const file = tmpFile();
    fs.writeFileSync(file, JSON.stringify({ done: { E1: true }, read: {}, mode: 'explain' }));
    const res = await fetch(await serve(file));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ done: { E1: true }, read: {}, sections: {}, folded: {}, mode: 'explain' });
  });

  test('a damaged progress file is reported instead of being treated as empty', async () => {
    const file = tmpFile();
    fs.writeFileSync(file, '{"done": {"E1": tr');
    const res = await fetch(await serve(file));
    expect(res.status).toBe(500);
    expect(fs.readFileSync(file, 'utf8')).toBe('{"done": {"E1": tr');
  });

  test('methods other than reading and saving are refused', async () => {
    const res = await fetch(await serve(tmpFile()), { method: 'DELETE' });
    expect(res.status).toBe(405);
  });
});

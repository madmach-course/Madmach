import fs from 'node:fs';
import path from 'node:path';
import type { Plugin } from 'vite';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { LEGACY_COURSE, emptyProgress, isProgress, upgradeProgress } from '../src/domain/progress';

type Next = () => void;
const ROUTE = /^\/api\/progress\/([a-z0-9-]+)$/;

/** Where a course's progress is kept: `progress/<slug>.json` under the project root. */
export const progressFile = (dir: string, slug: string) => path.join(dir, `${slug}.json`);

function read(file: string) {
  return fs.existsSync(file) ? upgradeProgress(JSON.parse(fs.readFileSync(file, 'utf8'))) : emptyProgress();
}

function write(file: string, data: unknown) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const tmp = `${file}.tmp`; // write then rename, so a crash never leaves half a file
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2) + '\n');
  fs.renameSync(tmp, file);
}

function body(req: IncomingMessage): Promise<string> {
  return new Promise((ok, fail) => {
    let s = '';
    req.setEncoding('utf8');
    req.on('data', c => { s += c; });
    req.on('end', () => ok(s));
    req.on('error', fail);
  });
}

/**
 * The root `progress.json` from before progress was kept per course becomes the prep course's file, once:
 * it is moved, never copied, so nothing is lost and nothing is read twice. Returns whether a move happened.
 */
export function migrateRootProgress(root: string, dir: string): boolean {
  const old = path.join(root, 'progress.json'), file = progressFile(dir, LEGACY_COURSE);
  if (!fs.existsSync(old) || fs.existsSync(file)) return false;
  fs.mkdirSync(dir, { recursive: true });
  fs.renameSync(old, file);
  return true;
}

/** GET /api/progress/<course> returns that course's saved progress; PUT replaces it. Files live in `dir`. */
export function progressMiddleware(dir: string) {
  return async (req: IncomingMessage, res: ServerResponse, next: Next) => {
    const slug = ROUTE.exec(req.url?.split('?')[0] ?? '')?.[1];
    if (!slug) return next();
    const file = progressFile(dir, slug);
    if (req.method === 'PUT') {
      let data: unknown;
      try { data = JSON.parse(await body(req)); } catch { data = undefined; }
      if (!isProgress(data)) { res.statusCode = 400; return res.end('not a valid progress object'); }
      write(file, data);
      res.statusCode = 204;
      return res.end();
    }
    if (req.method !== 'GET') { res.statusCode = 405; res.setHeader('Allow', 'GET, PUT'); return res.end(); }
    let saved: unknown;
    try { saved = read(file); } catch { saved = undefined; }
    if (!isProgress(saved)) { res.statusCode = 500; return res.end(`${file} is damaged; fix or delete it`); }
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify(saved));
  };
}

/** Vite plugin: serves the progress API from the dev server, one file per course under `dir` (relative to the project root). */
export function progressPlugin(dir: string): Plugin {
  return {
    name: 'progress-json',
    configureServer(server) {
      const root = server.config.root, abs = path.resolve(root, dir);
      if (migrateRootProgress(root, abs)) server.config.logger.info(`moved progress.json to ${path.relative(root, progressFile(abs, LEGACY_COURSE))}`);
      server.middlewares.use(progressMiddleware(abs));
    },
  };
}

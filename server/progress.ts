import fs from 'node:fs';
import path from 'node:path';
import type { Plugin } from 'vite';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { emptyProgress, isProgress, upgradeProgress } from '../src/domain/progress';

type Next = () => void;
const ROUTE = '/api/progress';

function read(file: string) {
  return fs.existsSync(file) ? upgradeProgress(JSON.parse(fs.readFileSync(file, 'utf8'))) : emptyProgress();
}

function write(file: string, data: unknown) {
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

/** GET /api/progress returns the saved progress; PUT replaces it. */
export function progressMiddleware(file: string) {
  return async (req: IncomingMessage, res: ServerResponse, next: Next) => {
    if (req.url?.split('?')[0] !== ROUTE) return next();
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

/** Vite plugin: serves the progress API from the dev server, backed by `file` (relative to the project root). */
export function progressPlugin(file: string): Plugin {
  return {
    name: 'progress-json',
    configureServer(server) {
      server.middlewares.use(progressMiddleware(path.resolve(server.config.root, file)));
    },
  };
}

// Records every content id in src/content/frozen-ids.json (see src/domain/frozen.ts). Run: npm run freeze-ids
import fs from 'node:fs';
import { createServer } from 'vite';

const FILE = 'src/content/frozen-ids.json';
const server = await createServer({ server: { middlewareMode: true }, logLevel: 'error', configFile: false, plugins: [] });
try {
  const { courses } = await server.ssrLoadModule('/src/content/index.ts');
  const { contentIds, freeze } = await server.ssrLoadModule('/src/domain/frozen.ts');
  const before = fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, 'utf8')) : {};
  const after = {};
  let added = 0;
  for (const c of courses) {
    if (c.private) continue; // on this machine only: no clone's progress refers to it
    after[c.slug] = freeze(before[c.slug] ?? {}, contentIds(c));
    added += Object.keys(after[c.slug]).length - Object.keys(before[c.slug] ?? {}).length;
  }
  fs.writeFileSync(FILE, JSON.stringify(after, null, 2) + '\n');
  console.log(`${FILE}: ${added} new id${added === 1 ? '' : 's'} frozen`);
} finally {
  await server.close();
}

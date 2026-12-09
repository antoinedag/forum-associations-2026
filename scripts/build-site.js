import { cp, mkdir, readFile, writeFile } from 'node:fs/promises';
import { assets } from '../lib/assets.js';

const root = new URL('../', import.meta.url);
const target = new URL('dist/', root);
const server = new URL('server/', target);
await mkdir(server, { recursive: true });

const embedded = {};
const payloads = new Map();
for (const [route, [file, type]] of Object.entries(assets)) {
  if (!payloads.has(file)) {
    payloads.set(file, (await readFile(new URL(file, root))).toString('base64'));
  }
  embedded[route] = [type, payloads.get(file)];
}

const [worker, app] = await Promise.all(['lib/worker.js', 'lib/forum.js'].map((file) => readFile(new URL(file, root), 'utf8')));
const standalone = worker.replace(/^import .+;\r?\n/gm, '');
await writeFile(new URL('index.js', server), `const files = ${JSON.stringify(embedded)};\n${app}\n${standalone}`);
await cp(new URL('.openai/', root), new URL('.openai/', target), { recursive: true });
await cp(new URL('drizzle/', root), new URL('drizzle/', target), { recursive: true });
console.log('Bundle Sites construit dans dist/.');

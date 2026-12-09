import { createServer } from 'node:http';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { assets } from './lib/assets.js';
import { createForumApp } from './lib/forum.js';

const port = Number(process.env.PORT ?? 4326);
if (!Number.isInteger(port) || port < 0 || port > 65535) throw new Error('PORT doit être un numéro valide.');
const directory = process.env.FORUM_MESSAGES_DIR || fileURLToPath(new URL('./var/messages/', import.meta.url));

const app = createForumApp({
  async readAsset(pathname) {
    if (!Object.hasOwn(assets, pathname)) return null;
    const [file, type] = assets[pathname];
    return { type, content: await readFile(new URL(`./web/${file}`, import.meta.url)) };
  },
  async saveMessage(message) {
    await mkdir(directory, { recursive: true, mode: 0o700 });
    await writeFile(resolve(directory, `${message.reference}.json`), JSON.stringify(message, null, 2), { flag: 'wx', mode: 0o600 });
  },
});

const server = createServer(async (incoming, outgoing) => {
  try {
    const headers = new Headers();
    for (const [name, value] of Object.entries(incoming.headers)) {
      if (value !== undefined) headers.set(name, Array.isArray(value) ? value.join(', ') : value);
    }
    const options = { method: incoming.method, headers };
    if (!['GET', 'HEAD'].includes(incoming.method)) {
      options.body = incoming;
      options.duplex = 'half';
    }
    const request = new Request(new URL(incoming.url, `http://${incoming.headers.host}`), options);
    const response = await app(request);
    outgoing.writeHead(response.status, Object.fromEntries(response.headers));
    outgoing.end(response.body ? Buffer.from(await response.arrayBuffer()) : undefined);
  } catch {
    if (!outgoing.headersSent) outgoing.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
    outgoing.end('Requête invalide.');
  }
});

server.listen(port, '127.0.0.1', () => {
  console.log(`Forum 2026 · http://127.0.0.1:${server.address().port}/`);
});

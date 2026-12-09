import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdtemp, readdir, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before, test } from 'node:test';

let server;
let directory;
let base;
const fixture = { name: ' Cam Test ', email: 'cam@example.test', topic: 'programme', message: 'Test fictif de la plateforme.' };

before(async () => {
  directory = await mkdtemp(join(tmpdir(), 'forum-contact-'));
  server = spawn(process.execPath, ['serveur.js'], {
    cwd: new URL('../', import.meta.url),
    env: { ...process.env, PORT: '0', FORUM_MESSAGES_DIR: directory },
    stdio: ['ignore', 'pipe', 'inherit'],
  });
  const [chunk] = await once(server.stdout, 'data');
  base = chunk.toString().match(/http:\/\/127\.0\.0\.1:\d+/)?.[0];
  assert.ok(base);
}, { timeout: 5000 });

after(async () => {
  if (server?.exitCode === null) {
    const exit = once(server, 'exit');
    server.kill();
    await exit;
  }
  if (directory) await rm(directory, { recursive: true, force: true });
});

function submit(body, headers = {}) {
  return fetch(`${base}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...headers },
    body,
  });
}

test('sert la page et la photo du forum', async () => {
  const response = await fetch(base);
  assert.equal(response.status, 200);
  assert.match(await response.text(), /Forum des<br>associations/);
  const photo = await fetch(`${base}/assets/forum.jpg`, { method: 'HEAD' });
  assert.equal(photo.headers.get('content-type'), 'image/jpeg');
  assert.equal((await photo.arrayBuffer()).byteLength, 0);
});

test('rejette les coordonnées invalides, les champs courts et le JSON mal formé', async () => {
  for (const data of [{ ...fixture, email: 'pas-un-email' }, { ...fixture, message: 'court' }, { ...fixture, topic: 'inconnu' }, null]) {
    assert.equal((await submit(JSON.stringify(data))).status, 400);
  }
  assert.equal((await submit('{')).status, 400);
});

test('rejette une autre origine, un format non pris en charge et un corps trop grand', async () => {
  assert.equal((await submit(JSON.stringify(fixture), { Origin: 'https://exemple.invalid' })).status, 403);
  assert.equal((await submit('test', { 'Content-Type': 'text/plain' })).status, 415);
  assert.equal((await submit('x'.repeat(16_385))).status, 413);
  assert.deepEqual(await readdir(directory), []);
});

test('enregistre deux messages simultanés et ne rend pas les dossiers privés publics', async () => {
  const submissions = [fixture, { ...fixture, topic: 'accessibilite' }];
  const responses = await Promise.all(submissions.map((entry) => submit(JSON.stringify(entry))));
  const references = [];
  for (const [index, response] of responses.entries()) {
    assert.equal(response.status, 201);
    const { reference } = await response.json();
    const file = `${reference}.json`;
    const recorded = JSON.parse(await readFile(join(directory, file), 'utf8'));
    assert.equal(recorded.reference, reference);
    assert.equal(recorded.name, 'Cam Test');
    assert.equal(recorded.message, fixture.message);
    assert.equal(recorded.topic, submissions[index].topic);
    assert.equal((await fetch(`${base}/var/messages/${file}`)).status, 404);
    references.push(reference);
  }
  assert.notEqual(...references);
  assert.equal((await fetch(`${base}/api/contact`)).status, 405);
});

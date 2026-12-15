// The Topple Lab, retired (site 11.9, 2026-12-15; DESIGN.md "Topple Lab"):
// its new look is Let's Play!'s Topple! now. What's left at topple-lab/ is
// a page saying so (all three of its pages), the clean-up of what it kept
// on a device (goodbye.js: only its own saves), and a sw.js that an
// installed lab picks up as an update: it deletes only the lab's offline
// copies, unregisters itself and opens the page again. Plain data and a
// fake service-worker world; nothing written.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { clearStore, SAVES, CACHES } from '../topple-lab/goodbye.js';
import { siteFiles } from '../tools/offline.js';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const LAB = path.join(root, 'topple-lab');
const read = f => readFile(path.join(LAB, f), 'utf8').then(s => s.replace(/\r\n/g, '\n'));

async function walk(dir, rel = '') {
  const out = [];
  for (const e of await readdir(path.join(dir, rel), { withFileTypes: true })) {
    const r = rel ? `${rel}/${e.name}` : e.name;
    if (e.isDirectory()) out.push(...await walk(dir, r)); else out.push(r);
  }
  return out.sort();
}

test('lab retired: only the page saying where Topple! is, its clean-up, its sw.js, manifest and icons are left', async () => {
  assert.deepEqual(await walk(LAB), ['goodbye.js', 'icons/apple-touch-icon.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon.svg',
    'index.html', 'log.html', 'manifest.webmanifest', 'sw.js', 'topple.html']);
  const page = await read('index.html');
  for (const p of ['topple.html', 'log.html']) assert.equal(await read(p), page, `${p} isn't the same page`);
  assert.match(page, /href="\.\.\/topple\.html"/, 'no way to Topple! on Let’s Play!');
  assert.match(page, /<script type="module" src="goodbye\.js"><\/script>/);
  assert.doesNotMatch(page, /src="\.\.\/src\/|importmap/, 'it loads none of the game');
  const m = JSON.parse(await read('manifest.webmanifest'));
  assert.equal(m.name, 'Topple Lab', 'still its own app (the installed one finds its update)');
  assert.ok(!(await siteFiles(root)).some(f => f.startsWith('topple-lab/')), 'nothing of it in the site’s offline list');
});

// A store like localStorage, from { name: value }.
function store(kept) {
  const m = new Map(Object.entries(kept));
  return { get length() { return m.size; }, key: i => [...m.keys()][i] ?? null, removeItem: k => m.delete(k), has: k => m.has(k), names: () => [...m.keys()].sort() };
}

test('lab retired: its saves go, Let’s Play!’s stay (they share the site’s storage)', () => {
  const s = store({ [`${SAVES}web-games-topple-game`]: '{}', [`${SAVES}web-games-log`]: '[]', 'web-games-topple-game': '{"seed":1}', 'web-games-log': '[]', 'web-games-topple-lab': 'not one of its' });
  assert.deepEqual(clearStore(s).sort(), [`${SAVES}web-games-log`, `${SAVES}web-games-topple-game`]);
  assert.deepEqual(s.names(), ['web-games-log', 'web-games-topple-game', 'web-games-topple-lab']);
  assert.deepEqual(clearStore(s), [], 'nothing more the second time');
  assert.deepEqual(clearStore(store({})), [], 'an empty store');
});

// The lab's sw.js in a fake service-worker world: its caches, the site's,
// the registration and the open windows.
async function runLabSw(caches) {
  const source = await read('sw.js');
  const store = new Map(caches.map(k => [k, new Map()]));
  const handlers = {}, did = { skipWaiting: 0, unregister: 0, navigated: [] };
  const windows = [{ url: 'https://donpark2000.github.io/Web-Games/topple-lab/' }, { url: 'https://donpark2000.github.io/Web-Games/topple-lab/topple.html' }]
    .map(w => ({ ...w, navigate: async u => { did.navigated.push(u); } }));
  const self = {
    addEventListener: (type, fn) => { handlers[type] = fn; },
    skipWaiting: async () => { did.skipWaiting++; },
    registration: { scope: 'https://donpark2000.github.io/Web-Games/topple-lab/', unregister: async () => { did.unregister++; return true; } },
    clients: { matchAll: async o => (o?.type === 'window' ? windows : []) },
  };
  const cacheApi = { keys: async () => [...store.keys()], delete: async k => store.delete(k) };
  vm.runInNewContext(source, { self, caches: cacheApi });
  const wait = type => { const e = { waitUntil(p) { e.p = p; } }; handlers[type](e); return e.p; };
  return { handlers, did, store, wait };
}

test('lab retired: its sw.js, picked up, deletes only the lab’s offline copies, unregisters and opens the page again', async () => {
  assert.equal(CACHES, 'topple-lab-');
  const w = await runLabSw(['topple-lab-v-abc123', 'topple-lab-v-def456', 'lets-play-v-0123', 'other']);
  assert.ok(!w.handlers.fetch, 'it answers no requests: the network does');
  w.handlers.install({});
  assert.equal(w.did.skipWaiting, 1, 'it takes over at once');
  await w.wait('activate');
  assert.deepEqual([...w.store.keys()].sort(), ['lets-play-v-0123', 'other']);
  assert.equal(w.did.unregister, 1);
  assert.deepEqual(w.did.navigated, ['https://donpark2000.github.io/Web-Games/topple-lab/', 'https://donpark2000.github.io/Web-Games/topple-lab/topple.html']);
  const none = await runLabSw(['lets-play-v-0123']);
  await none.wait('activate');
  assert.deepEqual([...none.store.keys()], ['lets-play-v-0123'], 'with no lab copies, the site’s are still untouched');
  assert.equal(none.did.unregister, 1);
});

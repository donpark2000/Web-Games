// Topple!'s testing back door (developer, 2026-12-15: "some sort of back
// door to open up the map. Not just a URL - I want it to work for the PWA
// apps as well"; DESIGN.md "Topple!"): hold the title, Yes, and a test game
// has every level and scene open, kept apart from the real game. The rules
// (openAll) as data; the page's wiring as files. Read-only.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  createGame, openAll, readGame, readProfile, createProfile, isOpen, playableScene, startAtScene, recordStars, MAX_LEVEL, SCENES, MODES,
} from '../src/core/topple.js';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = async f => (await readFile(path.join(root, f), 'utf8')).replace(/\r\n/g, '\n');

const every = g => { const out = []; for (let n = 1; n <= MAX_LEVEL; n++) for (let s = 1; s <= SCENES; s++) out.push(playableScene(g, n, s)); return out; };

test('back door: a test game has every level and every scene open; a real game only level 1’s first scene', () => {
  const real = createGame(12345);
  assert.deepEqual(every(real).filter(Boolean).length, 1, 'a new game: level 1, scene 1');
  const t = openAll(createGame(12345));
  assert.equal(t.allOpen, true);
  assert.equal(t.reached, MAX_LEVEL);
  const all = every(t);
  assert.equal(all.length, MAX_LEVEL * SCENES);
  assert.ok(all.every(Boolean), 'a level or scene still shut');
  for (let n = 1; n <= MAX_LEVEL; n++) assert.ok(isOpen(t, n), `level ${n}`);
  // still only real levels and scenes
  assert.equal(playableScene(t, MAX_LEVEL + 1, 1), false);
  assert.equal(playableScene(t, 1, SCENES + 1), false);
  assert.equal(playableScene(t, 1, 0), false);
  // any scene of any level can be started from the map
  assert.ok(startAtScene(t, MAX_LEVEL, 4));
  assert.deepEqual([t.level, t.scene], [MAX_LEVEL, 4]);
});

test('back door: a test game stays one as it’s kept and read again; nothing else makes one', () => {
  const t = openAll(createGame(777, null, 'hardest'));
  recordStars(t, 3, 2, 5);
  const back = readProfile(JSON.parse(JSON.stringify(createProfile(t))));
  const g = back.games.hardest;
  assert.equal(g.allOpen, true);
  assert.equal(g.reached, MAX_LEVEL);
  assert.ok(every(g).every(Boolean));
  for (const v of ['true', 1, 'yes', {}]) {
    const r = readGame({ ...createGame(5), allOpen: v });
    assert.ok(!r.allOpen && r.reached === 1, `allOpen: ${JSON.stringify(v)} opened the game`);
  }
  assert.ok(!('allOpen' in readGame(createGame(5))), 'a real game has no allOpen');
  for (const m of MODES) assert.ok(!openAll(createGame(9, null, m)).done.length, 'no level is marked done (the map shows no stars won)');
});

test('back door: the page: hold the title, asked first, a test game under its own name, a band to turn it off, logged', async () => {
  const js = await read('src/ui/topple.js'), page = await read('topple.html'), css = await read('css/topple.css');
  // its own names: the real game's is never read or written while it's on
  assert.match(js, /export const TEST_KEY = 'web-games-topple-test';/);
  assert.match(js, /export const TEST_GAME_KEY = 'web-games-topple-game-test';/);
  assert.match(js, /const SAVE_KEY = testing \? TEST_GAME_KEY : GAME_KEY;/);
  assert.equal((js.match(/storage\??\.(get|set)Item\(GAME_KEY/g) ?? []).length, 0, 'the game read or kept under GAME_KEY, not SAVE_KEY');
  assert.equal((js.match(/storage\??\.(get|set)Item\(SAVE_KEY/g) ?? []).length, 3, 'read, read again for the log, kept');
  // the tutorials seen and the free ball's first meeting kept apart too
  assert.match(js, /const testKey = k => \(testing \? `\$\{k\}-test` : k\);/);
  for (const k of ['TAUGHT_KEY', 'BLAST_TAUGHT_KEY']) {
    assert.equal((js.match(new RegExp(`storage\\??\\.(get|set|remove)Item\\(${k}\\b`, 'g')) ?? []).length, 0, `${k} read or kept without testKey`);
    assert.ok((js.match(new RegExp(`Item\\(testKey\\(${k}\\)`, 'g')) ?? []).length >= 2, `${k} through testKey`);
  }
  // every new or switched game is opened while testing
  const made = js.match(/game = [^;\n]*createGame\([^\n]*/g) ?? [];
  assert.ok(made.length >= 5, `${made.length} places a game is made`);
  for (const m of made) assert.match(m, /game = opened\(/, m);
  assert.match(js, /let game = profile \? opened\(profile\.games\[profile\.mode\]\) : null;/);
  // the hold: HOLD_MS (3 s) on the title, cancelled by letting go, leaving or a scroll; no phone menu
  assert.match(js, /export const HOLD_MS = 3000;/);
  assert.match(js, /const title = document\.querySelector\('#setup h1'\);/);
  assert.match(js, /title\.addEventListener\('pointerdown', /);
  assert.match(js, /for \(const ev of \['pointerup', 'pointerleave', 'pointercancel'\]\) title\.addEventListener\(ev, stopHold\);/);
  assert.match(js, /title\.addEventListener\('contextmenu', e => e\.preventDefault\(\)\);/);
  assert.match(css, /#setup h1 \{ user-select: none; -webkit-user-select: none; -webkit-touch-callout: none;/);
  // asked first; Yes turns it on or off and starts the page again
  assert.match(page, /<div class="overask testask" id="testAsk" role="dialog" aria-labelledby="testAskTitle" hidden>/);
  assert.match(page, /id="testYes">Yes<\/button>/);
  assert.match(page, /id="testNo">No<\/button>/);
  assert.match(js, /\$\('testYes'\)\.onclick = \(\) => setTesting\(!testing\);/);
  assert.match(js, /if \(on\) storage\.setItem\(TEST_KEY, '1'\); else storage\.removeItem\(TEST_KEY\);/);
  assert.match(js, /location\.reload\(\);/);
  // the band while it's on, on the setup screen and the map
  assert.match(page, /<p class="testband" id="testBand" hidden>🔓 Testing: every level open <button type="button" class="pill" id="testOff">Turn off<\/button><\/p>/);
  assert.match(js, /\$\('testBand'\)\.hidden = !testing;/);
  assert.match(js, /\$\('testOff'\)\.onclick = \(\) => setTesting\(false\);/);
  assert.match(css, /#setup\.tp-map > :not\(:first-child\):not\(#mapView\):not\(#testAsk\):not\(#testBand\) \{ display: none; \}/);
  // the title and the question come before the map, in the setup section
  const setup = page.match(/<section id="setup"[\s\S]*?<\/section>/)?.[0] ?? '';
  assert.ok(setup.indexOf('<h1>Topple!</h1>') < setup.indexOf('id="testAsk"') && setup.indexOf('id="testBand"') < setup.indexOf('id="mapView"'));
  // logged
  for (const s of ["L('testing: every level open (the back door), a test game'", "L('testing: the title held'", "'testing: turned on, the page starts again'", "'testing: turned off, back to the real game'", "L('testing: no'", "L('testing: not kept on the device'"]) assert.ok(js.includes(s), `not logged: ${s}`);
});

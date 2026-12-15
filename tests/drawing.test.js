// The 3D games' drawing made lighter on a slow device (src/core/drawing.js,
// src/ui/drawcuts.js, src/ui/drawwatch.js; Q99, release 10.6): the levels,
// the frame watcher (fake clocks: no real time read), the level kept with
// the release, the cuts made to a three.js scene (a stand-in renderer), and
// both games wired to it. Nothing written.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as THREE from '../src/vendor/three/three.module.min.js';
import { LEVELS, SLOW_MS, WARM_S, WINDOW_S, GAP_MS, watcher, keptLevel, keepLevel, KEY } from '../src/core/drawing.js';
import { checkRuns, GROUPS } from '../src/core/speedtest.js';
import { applyCuts, PLAIN_METAL } from '../src/ui/drawcuts.js';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = f => readFile(path.join(root, f), 'utf8');

// Frames every `ms` for `secs` s from t0 into watch; what it returned (the
// steps) and `t`, the next frame's time (not yet given: carry on from it).
function play(watch, ms, secs, t0 = 0) {
  const steps = [];
  let t = t0;
  for (; t <= t0 + secs * 1000; t += ms) { const s = watch.frame(t); if (s) steps.push({ ...s, at: t }); }
  return { steps, t };
}

test('drawing: three levels, each lighter; only cuts the speed test measured; smoothing and the sky kept', () => {
  assert.deepEqual(LEVELS.map(l => l.name), ['as drawn', 'light', 'lightest']);
  assert.deepEqual(LEVELS[0].cuts, {});
  assert.equal(LEVELS[1].cuts.shadows, 'basic', 'light keeps shadows, read once a pixel');
  assert.equal(LEVELS[2].cuts.shadows, 'off');
  const { shadows: s1, ...rest1 } = LEVELS[1].cuts, { shadows: s2, ...rest2 } = LEVELS[2].cuts;
  assert.deepEqual(rest2, rest1, 'lightest is light with no shadows');
  for (const l of LEVELS) {
    assert.ok(!('smooth' in l.cuts) && !('sky' in l.cuts), `${l.name}: cuts what cost nothing measurable`);
    // each cut one the speed test's list knows (so its cost was measured)
    assert.deepEqual(checkRuns([...GROUPS.map(g => ({ group: g.id, name: 'as now', cut: {} })), { group: 'site', name: l.name, cut: l.cuts }]), [], l.name);
  }
});

test('drawing: a slow device steps down a level at a time, after the warm-up, and stops at the lightest', () => {
  const w = watcher();
  // 334 ms frames (the tablet's building site): nothing in the warm-up and first window
  const warm = play(w, 334, WARM_S + WINDOW_S - 0.5);
  assert.deepEqual(warm.steps, [], 'judged too soon');
  const a = play(w, 334, 3, warm.t);
  assert.equal(a.steps.length, 1);
  assert.deepEqual({ from: a.steps[0].from, to: a.steps[0].to, medianMs: a.steps[0].medianMs }, { from: 0, to: 1, medianMs: 334 });
  assert.equal(w.level, 1);
  // still slow: warmed up again, then the next level
  const b = play(w, 100, WARM_S + WINDOW_S + 0.5, a.t);
  assert.deepEqual(b.steps.map(s => [s.from, s.to]), [[1, 2]]);
  // the lightest: never further, however slow
  assert.deepEqual(play(w, 200, 20, b.t).steps, []);
  assert.equal(w.level, 2);
});

test('drawing: a device that keeps up never changes; 30 frames a second is fast enough', () => {
  for (const ms of [16.7, 33.4, SLOW_MS]) {
    const w = watcher();
    assert.deepEqual(play(w, ms, 60).steps, [], `${ms} ms frames stepped down`);
    assert.equal(w.level, 0);
  }
  // one hitch in a steady 60: the median doesn't move
  const w = watcher();
  let t = 0;
  for (let i = 0; i < 600; i++) { t += i === 300 ? 450 : 16.7; assert.equal(w.frame(t), null); }
});

test('drawing: a gap (the page hidden) starts again; a restart warms up again', () => {
  // slow frames broken by a long gap every 2 s: never a whole window, so no step
  const w = watcher();
  let t = 0;
  for (let k = 0; k < 10; k++) { const r = play(w, 100, 2, t); assert.deepEqual(r.steps, []); t = r.t + GAP_MS + 1; }
  // restart: the same
  const w2 = watcher();
  t = 0;
  for (let k = 0; k < 10; k++) { const r = play(w2, 100, WARM_S + 1, t); assert.deepEqual(r.steps, []); t = r.t + 100; w2.restart(); }
  // a level given (kept on the device) starts there; nonsense starts at the top
  assert.equal(watcher(2).level, 2);
  assert.equal(watcher(9).level, 2);
  assert.equal(watcher(-1).level, 0);
  assert.equal(watcher('2').level, 0);
});

test('drawing: the level kept per game with the release; another release measures again', () => {
  assert.equal(KEY, 'web-games-3d-drawing');
  const v = keepLevel(null, 'topple', 2, '10.6');
  assert.deepEqual(v, { topple: { level: 2, release: '10.6' } });
  const both = keepLevel(v, 'tin-can-alley', 1, '10.6');
  assert.deepEqual(both, { topple: { level: 2, release: '10.6' }, 'tin-can-alley': { level: 1, release: '10.6' } });
  assert.equal(keptLevel(both, 'topple', '10.6'), 2);
  assert.equal(keptLevel(both, 'tin-can-alley', '10.6'), 1);
  assert.equal(keptLevel(both, 'topple', '10.7'), 0, 'a new release starts as drawn');
  assert.equal(keptLevel(both, 'five-dice-3d', '10.6'), 0);
  for (const junk of [null, 'x', 5, [], { topple: 'x' }, { topple: { level: 'two', release: '10.6' } }]) assert.equal(keptLevel(junk, 'topple', '10.6'), 0);
  assert.deepEqual(keepLevel([1], 'topple', 1, '10.6'), { topple: { level: 1, release: '10.6' } });
});

// A stand-in renderer (applyCuts uses only these) and a scene like the games'.
function fakeThree() {
  let ratio = 1.33;
  const renderer = { getPixelRatio: () => ratio, setPixelRatio(v) { ratio = v; }, shadowMap: { enabled: true, type: THREE.PCFSoftShadowMap } };
  const scene = new THREE.Scene();
  scene.environment = new THREE.Texture();
  scene.background = new THREE.Texture();
  const photo = new THREE.MeshStandardMaterial({ normalMap: new THREE.Texture(), roughnessMap: new THREE.Texture() });
  const plain = new THREE.MeshStandardMaterial({ color: '#888888' });
  const block = new THREE.Mesh(new THREE.BoxGeometry(), photo), lawn = new THREE.Mesh(new THREE.PlaneGeometry(), plain);
  const far = new THREE.Mesh(new THREE.SphereGeometry(), plain); far.userData.far = true;
  scene.add(block, lawn, far);
  const sun = new THREE.DirectionalLight();
  return { three: { renderer, scene, sun }, photo, plain, far, ratio: () => ratio };
}

test('drawing: the light cuts made to a scene: pixels, Basic shadows (shaders remade), no sky light, plain surfaces, no far trees', () => {
  const f = fakeThree(), v0 = f.plain.version, v1 = f.photo.version;
  const did = applyCuts(f.three, LEVELS[1].cuts);
  assert.deepEqual(did.sort(), ['farTrees', 'pixels', 'reflections', 'shadows', 'surfaces']);
  assert.equal(f.ratio(), 0.75);
  assert.equal(f.three.renderer.shadowMap.enabled, true);
  assert.equal(f.three.renderer.shadowMap.type, THREE.BasicShadowMap);
  assert.ok(f.plain.version > v0, 'a material with no maps not remade for the new shadows');
  assert.equal(f.three.scene.environment, null);
  assert.ok(f.three.scene.background.isTexture, 'the sky kept');
  assert.equal(f.photo.normalMap, null); assert.equal(f.photo.roughnessMap, null);
  assert.ok(f.photo.version > v1);
  assert.equal(f.far.visible, false);
  // again: nothing to do (each scene and setting has them made again)
  assert.deepEqual(applyCuts(f.three, LEVELS[1].cuts), []);
  // a new block added later gets its surfaces cut
  const late = new THREE.MeshStandardMaterial({ metalnessMap: new THREE.Texture() });
  f.three.scene.add(new THREE.Mesh(new THREE.BoxGeometry(), late));
  assert.deepEqual(applyCuts(f.three, LEVELS[1].cuts), ['surfaces']);
  assert.equal(late.metalnessMap, null);
  // then lightest: the shadows off, every shader remade
  const v2 = f.plain.version;
  assert.deepEqual(applyCuts(f.three, LEVELS[2].cuts), ['shadows']);
  assert.equal(f.three.renderer.shadowMap.enabled, false);
  assert.ok(f.plain.version > v2);
});

test("drawing: a surface whose metal map is taken away isn't left all metal (Q141: near black, with no sky to reflect)", () => {
  const f = fakeThree(), map = () => new THREE.Texture();
  const mk = o => { const m = new THREE.MeshStandardMaterial(o); f.three.scene.add(new THREE.Mesh(new THREE.BoxGeometry(), m)); return m; };
  const steel = mk({ metalness: 1, metalnessMap: map() }), ball = mk({ metalness: 0.7, metalnessMap: map() }), snow = mk({ metalness: 0, metalnessMap: map() });
  const rail = mk({ metalness: 0.6 }), bumpy = mk({ metalness: 0.5, normalMap: map() });
  applyCuts(f.three, LEVELS[1].cuts);
  assert.deepEqual([steel, ball].map(m => [m.metalnessMap, m.metalness]), [[null, PLAIN_METAL], [null, PLAIN_METAL]]);
  assert.ok(PLAIN_METAL > 0 && PLAIN_METAL <= 0.3, `${PLAIN_METAL} still too dark with nothing to reflect`);
  assert.equal(snow.metalness, 0, 'one not metal left so');
  assert.equal(rail.metalness, 0.6, 'a plain metal colour, with no map, left as made');
  assert.equal(bumpy.metalness, 0.5, 'one that had no metal map left as made');
  // again: not changed further; and the same in the lightest
  assert.deepEqual(applyCuts(f.three, LEVELS[1].cuts), []);
  applyCuts(f.three, LEVELS[2].cuts);
  assert.equal(steel.metalness, PLAIN_METAL);
  // as drawn: the metal and its map kept
  const g = fakeThree(), kept = new THREE.MeshStandardMaterial({ metalness: 1, metalnessMap: map() });
  g.three.scene.add(new THREE.Mesh(new THREE.BoxGeometry(), kept));
  applyCuts(g.three, LEVELS[0].cuts);
  assert.equal(kept.metalness, 1); assert.ok(kept.metalnessMap);
});

test('drawing: as drawn changes nothing', () => {
  const f = fakeThree(), v = f.plain.version;
  assert.deepEqual(applyCuts(f.three, LEVELS[0].cuts), []);
  assert.equal(f.ratio(), 1.33);
  assert.equal(f.three.renderer.shadowMap.type, THREE.PCFSoftShadowMap);
  assert.ok(f.three.scene.environment);
  assert.equal(f.plain.version, v);
  assert.equal(f.far.visible, true);
});

test('drawing: both games watch their frames, start again on a scene or round, log the level; the drawings keep the cuts', async () => {
  // (Topple's startScene only wraps makeTheScene, which makes the scene: its whole body is read, not
  // a fixed 4000 characters, which the world tutorial's lines outgrew, 2026-11-17)
  for (const [f, game, start] of [['src/ui/topple.js', 'topple', 'makeTheScene'], ['src/ui/tin-can-alley.js', 'tin-can-alley', 'startRound']]) {
    const js = await read(f);
    // (Topple's watch is over both its drawings, the park's and the moon's: Q142, site 11.9)
    assert.match(js, game === 'topple' ? /allDrawings = sharedDrawing\(\(\) => \[stage, moon3d\]\);\r?\n  drawing = drawWatch\('topple', allDrawings, / : new RegExp(`drawing = drawWatch\\('${game}', stage, L\\);`), f);
    assert.match(js, /stage\.render\(\);\r?\n  drawing\?\.frame\(performance\.now\(\)\);\r?\n\}/, `${f}: each frame drawn watched`);
    const at = js.indexOf(`function ${start}(`), end = js.slice(at).search(/\r?\n\}\r?\n/);
    assert.ok(at >= 0 && end > 0, `${f}: function ${start} found`);
    const body = js.slice(at, at + end);
    assert.match(body, /drawing\?\.restart\(\);/, `${f}: not restarted in ${start}`);
    assert.match(js, /drawing: drawing\?\.level/, `${f}: the level not in the end's log line`);
    assert.match(js, /const dt = Math\.min\(MAX_FRAME_S, /, `${f}: frame not capped at MAX_FRAME_S`);
    assert.doesNotMatch(js, /Math\.min\(0\.05, /, `${f}: the old 0.05 s cap`);
  }
  const scene = await read('src/ui/topple-scene.js');
  // (no surface left all metal in the light drawing: Q141)
  assert.match(scene, /setDrawing\(c\) \{ cuts = \{ \.\.\.c \}; const did = applyCuts\(three, cuts\); if \(cuts\.surfaces === 'plain'\) plainMetal\(scene\); return did; \}/);
  // (each scene, each setting, and Hardest's thing that moves as it's made: Q106)
  assert.equal((scene.match(/applyCuts\(three, cuts\);/g) ?? []).length, 4, 'topple-scene: cuts made again on each scene, setting and mover');
  assert.match(await read('src/ui/tin-can-alley-stall.js'), /setDrawing\(c\) \{ return applyCuts\(\{ renderer, scene, sun \}, c\); \}/);
  const watch = await read('src/ui/drawwatch.js');
  assert.match(watch, /say\('drawing lighter', \{/);
  assert.match(watch, /keepLevel\(read\(\), game, s\.to, RELEASE\)/);
  // the speed test makes its cuts the same way
  assert.match(await read('src/ui/speedtest.js'), /applyCuts\(stage\.three, cut\);/);
});

test('drawing: a level asked for in the address (?drawing=...): by name or number, anything else none (Q109)', async () => {
  const { levelFromParam } = await import('../src/core/drawing.js');
  assert.equal(levelFromParam('asdrawn'), 0); assert.equal(levelFromParam('as drawn'), 0); assert.equal(levelFromParam('As-Drawn'), 0);
  assert.equal(levelFromParam('light'), 1); assert.equal(levelFromParam('Light'), 1);
  assert.equal(levelFromParam('lightest'), 2); assert.equal(levelFromParam(' LIGHTEST '), 2);
  assert.equal(levelFromParam('0'), 0); assert.equal(levelFromParam('1'), 1); assert.equal(levelFromParam('2'), 2);
  for (const junk of [null, undefined, '', '3', '-1', '12', 'lighter', 'heavy', 2, {}]) assert.equal(levelFromParam(junk), null, String(junk));
  // the watcher: the page keeps the asked level, writes nothing to the device, and says so in the log
  const watch = await readFile(path.join(root, 'src/ui/drawwatch.js'), 'utf8');
  assert.match(watch, /asked = levelFromParam\(new URLSearchParams\(window\.location\.search\)\.get\('drawing'\)\)/);
  assert.match(watch, /const raw = read\(\), level = asked \?\? keptLevel\(raw, game, RELEASE\)/);
  assert.match(watch, /if \(!s \|\| asked !== null\) return;/);
  assert.match(watch, /\.\.\.\(asked !== null \? \{ asked: true \} : \{\}\)/);
});

test('drawing: the log page sets the level the 3D games start at, in the installed app too: kept as the step-down keeps it, logged (Q109)', async () => {
  const page = await readFile(path.join(root, 'log.html'), 'utf8');
  const js = await readFile(path.join(root, 'src/ui/logpage.js'), 'utf8');
  const css = await readFile(path.join(root, 'css/log.css'), 'utf8');
  assert.match(page, /<p class="drawsay" id="drawSay"><\/p>\s*<div class="logbtns" id="drawBtns"><\/div>/);
  assert.match(js, /import \{ LEVELS, KEY as DRAW_KEY, keptLevel, keepLevel \} from '\.\.\/core\/drawing\.js';/);
  assert.match(js, /const GAMES = \['topple', 'tin-can-alley'\];/);
  assert.match(js, /for \(const g of GAMES\) out = keepLevel\(out, g, i, RELEASE\);/, 'kept for this release, as the step-down keeps it');
  assert.match(js, /log\.add\('draw', 'drawing level set by hand'/);
  assert.match(js, /setAttribute\('aria-pressed', String\(levels\.every\(v => v === i\)\)\)/);
  assert.match(css, /\.logbtns \{ display: grid; grid-template-columns: repeat\(3, 1fr\);/, 'three buttons across: the log buttons own grid');
  // every level on offer is one the games know, in order
  assert.deepEqual(LEVELS.map(l => l.name), ['as drawn', 'light', 'lightest']);
  // what it writes, the games read back: a level for this release, none for another
  const out = keepLevel(keepLevel(null, 'topple', 2, '10.18'), 'tin-can-alley', 2, '10.18');
  assert.equal(keptLevel(out, 'topple', '10.18'), 2); assert.equal(keptLevel(out, 'tin-can-alley', '10.18'), 2);
  assert.equal(keptLevel(out, 'topple', '10.19'), 0);
});

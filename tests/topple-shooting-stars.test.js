// The moon's shooting stars (journal Q143; developer, 2026-12-15: "Not a
// continuous storm. Maybe just 1 or two per level"): two scenes of each
// moon level have one, at a time and place of their own, on the screen:
// below the level's name and the hearts, above the base, in the half of the
// sky the Earth isn't in. The plan as data (moonStar); the drawing and the
// log as files. Read-only.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { moonScene, MOON_LEVELS } from '../src/core/topple-moon.js';
import { moonStar, STAR } from '../src/core/topple-moon-star.js';
// a scene with its star, as the page makes it (src/ui/topple.js makeMoonScene)
const withStar = (seed, n, i) => ({ ...moonScene(seed, n, i), star: moonStar(seed, n, i) });

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = async f => (await readFile(path.join(root, f), 'utf8')).replace(/\r\n/g, '\n');
const LEVELS = MOON_LEVELS.map(l => l.n);
const SEEDS = Array.from({ length: 300 }, (_, k) => 1 + ((k * 2654435761) >>> 0) % 2147483646);

test('shooting stars: two scenes of every moon level, every game; the others none; the same each time', () => {
  assert.equal(STAR.perLevel, 2);
  let levels = 0;
  for (const seed of SEEDS) for (const n of LEVELS) {
    const plans = [1, 2, 3, 4, 5].map(i => withStar(seed, n, i).star);
    assert.equal(plans.filter(Boolean).length, 2, `seed ${seed}, level ${n}: ${plans.filter(Boolean).length}`);
    assert.deepEqual(plans, [1, 2, 3, 4, 5].map(i => withStar(seed, n, i).star), 'not the same again');
    levels++;
  }
  assert.equal(levels, SEEDS.length * LEVELS.length);
  // the scenes picked differ from game to game
  const picks = new Set(SEEDS.map(seed => [1, 2, 3, 4, 5].filter(i => moonStar(seed, LEVELS[0], i)).join('')));
  assert.ok(picks.size >= 8, `only ${picks.size} pairs of scenes`);
});

test('shooting stars: each on the screen, below the name and hearts, above the base, in one half of the sky, a few seconds in', () => {
  let n = 0;
  for (const seed of SEEDS) for (const lv of LEVELS) for (let i = 1; i <= 5; i++) {
    const sc = withStar(seed, lv, i), s = sc.star;
    if (!s) continue;
    n++;
    const where = `seed ${seed}, ${lv}.${i}: ${JSON.stringify(s)}`;
    for (const [x, y] of [s.from, s.to]) {
      assert.ok(x >= STAR.margin - 1e-9 && x <= 1 - STAR.margin + 1e-9, `off the side: ${where}`);
      assert.ok(y >= STAR.top - 1e-9 && y <= STAR.bottom + 1e-9, `too high or low: ${where}`);
    }
    assert.ok([s.from, s.to].every(([x]) => x >= 0.5 - 1e-9) || [s.from, s.to].every(([x]) => x <= 0.5 + 1e-9), `across the middle: ${where}`);
    const len = Math.hypot(s.to[0] - s.from[0], s.to[1] - s.from[1]);
    assert.ok(len >= STAR.len[0] - 0.01 && len <= STAR.len[1] + 0.01, `${len.toFixed(3)} long: ${where}`);
    assert.ok(s.to[1] > s.from[1], `going up: ${where}`);
    assert.ok(s.at >= STAR.at[0] && s.at <= STAR.at[1], `at ${s.at} s: ${where}`);
    assert.equal(s.life, STAR.life);
  }
  assert.equal(n, SEEDS.length * LEVELS.length * 2);
  // both halves, about as often
  const right = SEEDS.filter(seed => [1, 2, 3, 4, 5].map(i => moonStar(seed, 6, i)).find(Boolean).from[0] >= 0.5).length;
  assert.ok(right > SEEDS.length * 0.35 && right < SEEDS.length * 0.65, `${right} of ${SEEDS.length} on the right`);
});

test('shooting stars: the drawing shows the scene’s one at its time, once; the page logs it; none by chance any more', async () => {
  const draw = await read('src/ui/topple-moon.js'), js = await read('src/ui/topple.js');
  assert.match(draw, /star = scene\.star \?\? null; starT = 0; starDone = false;/);
  assert.match(draw, /if \(star && !streak && !starDone && S && starT >= star\.at\) startStreak\(\);/);
  assert.match(draw, /if \(u >= 1\) \{ endStreak\(\); starDone = true; \}/, 'once a scene');
  assert.match(draw, /Vector3\(fx \* 2 - 1, 1 - fy \* 2, 0\.5\)\.unproject\(camera\)/, 'placed by where it shows on the canvas');
  assert.match(draw, /api\.onStar\?\.\(/);
  // turned to the other half if the Earth shows in its half (where it is on the screen, not in the world)
  assert.match(draw, /const ex = earth \? \(earth\.position\.clone\(\)\.project\(camera\)\.x \+ 1\) \/ 2 : null;/);
  assert.match(draw, /const turned = ex !== null && \(ex < 0\.5\) === \(\(star\.from\[0\] \+ star\.to\[0\]\) \/ 2 < 0\.5\);/);
  assert.doesNotMatch(draw, /nextStar/);
  assert.match(js, /moon3d\.onStar = s => L\('moon: a shooting star', s\);/);
  assert.match(js, /if \(!kept && !spec\.part\) scene\.star = moonStar\(spec\.seed, spec\.level, spec\.scene\);/, 'planned for a new scene, not the tutorial');
  assert.match(js, /L\('moon: a shooting star planned', /);
  assert.doesNotMatch(await read('src/core/topple-moon.js'), /moonStar|shooting/i, 'the scenes (and the free ball\'s list made from them) know nothing of it');
});

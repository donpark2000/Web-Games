// The moon's shooting stars (DESIGN.md "Topple!", The moon; journal Q143):
// where and when, as data; drawn by src/ui/topple-moon.js, planned for each
// scene by the page (src/ui/topple.js makeMoonScene). Apart from the scenes
// (src/core/topple-moon.js): a look, not part of what's played.

import { rng } from './topple.js';

// The moon's shooting stars (journal Q143; developer, 2026-12-15: "Not a
// continuous storm. Maybe just 1 or two per level"): STAR.perLevel of a
// level's 5 scenes have one, picked by the level's seed, the others none. It
// crosses the top of the view once, `at` seconds into the scene, for `life`
// seconds: `from` and `to` are where on the canvas ([0-1 across, 0-1 down]),
// below the level's name and the hearts (STAR.top) and above the base
// (STAR.bottom), in one half of the sky (the drawing turns it round to the
// other if the Earth shows in that half: it would pass behind it). Before 11.9: one every 8-22 s, mostly above the view (Q143:
// seen about once in 20-40 minutes sideways).
export const STAR = { perLevel: 2, at: [4, 12], life: 1.3, top: 0.1, bottom: 0.3, margin: 0.06, len: [0.22, 0.32], slope: [0.15, 0.4] };
const r3 = v => Math.round(v * 1000) / 1000;
export function moonStar(seed, n, i) {
  const pick = rng((seed ^ Math.imul(n, 0x6F4A7C15) ^ 0x5EED) >>> 0);
  const scenes = new Set();
  while (scenes.size < STAR.perLevel) scenes.add(1 + Math.floor(pick() * 5));
  if (!scenes.has(i)) return null;
  const r = rng((seed ^ Math.imul(n * 8 + i, 0x1B873593)) >>> 0);
  const lerp = ([a, b], t) => a + (b - a) * t;
  const at = lerp(STAR.at, r()), len = lerp(STAR.len, r()), slope = lerp(STAR.slope, r());
  const right = r() < 0.5;   // its half of the sky
  const dir = r() < 0.5 ? -1 : 1;   // which way it goes
  const dx = len * Math.cos(slope), dy = len * Math.sin(slope);
  const [x0, x1] = right ? [0.5, 1 - STAR.margin] : [STAR.margin, 0.5];
  // its start, so the whole of it is in its half: going right, from the half's left part
  const sx = dir > 0 ? lerp([x0, Math.max(x0, x1 - dx)], r()) : lerp([Math.min(x1, x0 + dx), x1], r());
  const sy = lerp([STAR.top, STAR.bottom - dy], r());
  return { at: r3(at), life: STAR.life, from: [r3(sx), r3(sy)], to: [r3(sx + dir * dx), r3(sy + dy)] };
}

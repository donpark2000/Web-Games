// The sound effects (src/ui/sounds.js) with a fake audio context and
// storage: every sound schedules real-looking audio, on/off is remembered,
// and missing Web Audio or blocked storage never breaks a game. Each game's
// sounds are checked in its screen file (the moments agreed 2026-10-09).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createSound, RECIPES, SOUND_KEY, ENGINE } from '../src/ui/sounds.js';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');

// Enough of an AudioContext for the recipes. Like the real one, a ramp to
// 0 or below throws, and so does a stop before its start.
function fakeContext({ state = 'running' } = {}) {
  const ctx = { currentTime: 10, sampleRate: 8000, state, destination: {}, nodes: 0, starts: [], ends: [], peaks: [] };
  const param = () => ({
    value: 0,
    events: [],
    setValueAtTime(v) { if (!Number.isFinite(v)) throw new TypeError(`bad value ${v}`); },
    exponentialRampToValueAtTime(v, t) { if (!(v > 0) || !Number.isFinite(t)) throw new RangeError(`bad ramp ${v} at ${t}`); ctx.peaks.push(v); },
    // (the engine's: like the real one, a time constant of 0 or less throws)
    setTargetAtTime(v, t, tc) { if (!Number.isFinite(v) || !Number.isFinite(t) || !(tc > 0)) throw new RangeError(`bad target ${v} at ${t} (${tc})`); this.events.push({ v, t }); },
    cancelScheduledValues(t) { this.events = this.events.filter(e => e.t < t); },
  });
  const node = extra => { ctx.nodes++; return { connect() {}, ...extra }; };
  const playable = () => {
    let at = null;
    return { start(t) { at = t; ctx.starts.push(t); }, stop(t) { if (t < at) throw new Error('stop before start'); ctx.ends.push(t); } };
  };
  ctx.createGain = () => node({ gain: param() });
  ctx.createOscillator = () => node({ type: '', frequency: param(), ...playable() });
  ctx.createBiquadFilter = () => node({ type: '', Q: param(), frequency: param() });
  ctx.createBufferSource = () => node({ buffer: null, ...playable() });
  ctx.createBuffer = (channels, length) => ({ getChannelData: () => new Float32Array(length) });
  ctx.resume = () => { ctx.state = 'running'; return Promise.resolve(); };
  return ctx;
}
function fakeStorage(init = {}, { failGet = false, failSet = false } = {}) {
  const m = new Map(Object.entries(init));
  return {
    m,
    getItem: k => { if (failGet) throw new Error('blocked'); return m.has(k) ? m.get(k) : null; },
    setItem: (k, v) => { if (failSet) throw new Error('blocked'); m.set(k, v); },
  };
}
function setupSound({ ctx = fakeContext(), storage = fakeStorage(), noAudio = false } = {}) {
  const lines = [];
  let made = 0;
  const s = createSound({
    makeContext: noAudio ? null : () => { made++; return ctx; },
    storage,
    log: (msg, data) => lines.push(data === undefined ? msg : `${msg} ${JSON.stringify(data)}`),
  });
  return { s, ctx, storage, lines, made: () => made };
}

// The developer's picks (sampler v1, 2026-10-09) plus the tie.
// clack: a die landing in Five Dice 3D's tray (2026-11-07, the mockups' click).
// clink and whoosh: a tin can knocked, a throw (Tin Can Alley, 2026-11-09, the stall mockup's).
// knock, rustle and boing: a block knocked, the ball in leaves, off the glass (Topple!, 2026-11-10, the block game mockup's).
// plank ... splash: Topple!'s levels 2-4, a sound for each material, the ball in gravel or snow, ice shattering, a
// barrel bursting (2026-11-11: the building site's the developer's picks from the level 2 mockup v6; the rest Claude's).
// chime and hoot: Star Light's glowing blocks and its owl (2026-11-12, Claude's).
const NAMES = ['tick', 'thud', 'win', 'aww', 'tie', 'swish', 'shake', 'ding', 'uhoh', 'climb', 'wheee', 'ping', 'clack', 'clink', 'whoosh', 'knock', 'rustle', 'boing',
  'plank', 'brick', 'ring', 'crash', 'clonk', 'crunch', 'iceknock', 'shatter', 'poof', 'barrel', 'splash', 'chime', 'hoot',
  // the moon lander's (Q121, 2026-12-15): a thruster's puff on ⇄, the clamp letting the ball go
  'thrust', 'clamp'];

test('sound: the thirty-three sounds, each scheduling audio that starts now and ends within 2 s', () => {
  assert.deepEqual(Object.keys(RECIPES).sort(), [...NAMES].sort());
  for (const name of NAMES) {
    const { s, ctx } = setupSound();
    const before = ctx.nodes;
    assert.equal(s.play(name), true, name);
    assert.ok(ctx.nodes - before >= 2, `${name}: only ${ctx.nodes - before} audio nodes`);
    assert.ok(ctx.starts.length >= 1, `${name}: nothing started`);
    for (const t of ctx.starts) assert.ok(t >= ctx.currentTime && t < ctx.currentTime + 1, `${name}: starts at ${t}`);
    for (const t of ctx.ends) assert.ok(t <= ctx.currentTime + 2, `${name}: still sounding at ${t}`);
  }
});

test('sound: a delay moves the start; the log names each sound', () => {
  const { s, ctx, lines } = setupSound();
  s.play('ding', 0.5);
  assert.ok(Math.min(...ctx.starts) >= ctx.currentTime + 0.5, `starts at ${Math.min(...ctx.starts)}`);
  assert.ok(lines.includes('ding {"delay":0.5}'), lines.join(' | '));
  s.play('thud');
  assert.equal(lines.at(-1), 'thud');
});

// Tin Can Alley (2026-11-09): how hard a can is knocked sets its clink's
// loudness; its many clinks stay out of the log.
test('sound: a level sets the loudness; quiet leaves it out of the log', () => {
  const peakOf = level => {
    const { s, ctx } = setupSound();
    const before = ctx.peaks.length;
    s.play('clink', 0, { level });
    return Math.max(...ctx.peaks.slice(before));
  };
  const soft = peakOf(0), hard = peakOf(1), over = peakOf(5);
  assert.ok(soft > 0 && soft < hard, `soft ${soft}, hard ${hard}`);
  assert.equal(over, hard, 'a level over 1 is louder than 1');
  const { s, lines } = setupSound();
  s.play('tick');   // the audio made ('ready' logged)
  const n = lines.length;
  assert.equal(s.play('clink', 0, { quiet: true }), true);
  assert.equal(lines.length, n, `logged: ${lines.slice(n)}`);
  s.play('whoosh', 0, { level: 0.5 });
  assert.equal(lines.at(-1), 'whoosh');
});

test('sound: on when nothing is kept; "off" kept: silent, and no audio is even made', () => {
  assert.equal(setupSound().s.on, true);
  const off = setupSound({ storage: fakeStorage({ [SOUND_KEY]: 'off' }) });
  assert.equal(off.s.on, false);
  assert.equal(off.s.play('win'), false);
  off.s.unlock();
  assert.equal(off.made(), 0);
});

test('sound: turning it off and on is kept for all the games; turning on ticks', () => {
  const { s, storage, ctx, lines } = setupSound();
  s.setOn(false);
  assert.equal(storage.m.get(SOUND_KEY), 'off');
  assert.equal(s.play('tick'), false);
  const n = ctx.nodes;
  s.setOn(true);
  assert.equal(storage.m.get(SOUND_KEY), 'on');
  assert.ok(ctx.nodes > n, 'no tick when turned on');
  assert.ok(lines.includes('turned off') && lines.includes('turned on'), lines.join(' | '));
  s.follow('off');
  assert.equal(s.on, false);
});

test('sound: blocked storage: on, works, and says it is not kept', () => {
  const { s, lines } = setupSound({ storage: fakeStorage({}, { failGet: true, failSet: true }) });
  assert.equal(s.on, true);
  assert.equal(s.play('tick'), true);
  s.setOn(false);
  assert.equal(s.on, false);
  assert.ok(lines.some(l => l.startsWith('on/off not kept')), lines.join(' | '));
});

test('sound: no Web Audio: every sound quietly does nothing, logged once', () => {
  const { s, lines } = setupSound({ noAudio: true });
  assert.equal(s.play('win'), false);
  assert.equal(s.play('tick'), false);
  s.unlock();
  assert.equal(lines.filter(l => l.startsWith('no sound')).length, 1, lines.join(' | '));
});

test('sound: a pad note: that pitch, at least 0.25 s; off or bad values play nothing', () => {
  const { s, ctx, lines } = setupSound();
  const freqs = [];
  const make = ctx.createOscillator;
  ctx.createOscillator = () => {
    const o = make();
    o.frequency.setValueAtTime = v => freqs.push(v);
    return o;
  };
  assert.equal(s.note(392, 0.1), true);
  assert.deepEqual(freqs, [392, 784], 'the note and its octave');
  assert.ok(Math.max(...ctx.ends) >= ctx.currentTime + 0.25, `ends at ${Math.max(...ctx.ends)}: shorter than 0.25 s`);
  assert.ok(Math.max(...ctx.ends) <= ctx.currentTime + 0.4, `ends at ${Math.max(...ctx.ends)}`);
  assert.ok(lines.includes('note {"freq":392}'), lines.join(' | '));
  assert.equal(s.note(0, 0.5), false);
  assert.equal(s.note(440, -1), false);
  assert.ok(lines.some(l => l.startsWith('bad note')), lines.join(' | '));
  s.setOn(false);
  freqs.length = 0;
  assert.equal(s.note(440, 0.5), false);
  assert.deepEqual(freqs, []);
});

test('sound: an unknown name is logged, not thrown', () => {
  const { s, lines } = setupSound();
  assert.equal(s.play('trumpet'), false);
  assert.ok(lines.includes('unknown sound {"name":"trumpet"}'), lines.join(' | '));
});

test('sound: a suspended context is resumed on a tap; sounds before that log the state', async () => {
  const { s, ctx, lines } = setupSound({ ctx: fakeContext({ state: 'suspended' }) });
  s.play('ping');
  assert.ok(lines.some(l => l.startsWith('ping') && l.includes('"state":"suspended"')), lines.join(' | '));
  s.unlock();
  await new Promise(r => setTimeout(r, 0));
  assert.equal(ctx.state, 'running');
  assert.ok(lines.includes('resumed {"from":"suspended","now":"running"}'), lines.join(' | '));
});

// The moon lander's engine (Q121, 11.10): a hum held up by the game each frame.
test('sound: the engine: made at the first level, its fade always scheduled, level 0 lets it go', () => {
  const { s, ctx, lines } = setupSound();
  assert.equal(s.engine(0), false, 'nothing to stop');
  assert.equal(ctx.nodes, 0, 'level 0 makes nothing');
  const gains = [];
  const make = ctx.createGain;
  ctx.createGain = () => { const g = make(); gains.push(g); return g; };
  assert.equal(s.engine(1), true);
  assert.ok(lines.includes('engine on'), lines.join(' | '));
  assert.ok(ctx.starts.length >= 3, `${ctx.starts.length} sources started: two saws and the noise`);
  // its own gain (the first made for it, after the master): up to the level, then to 0 HOLD s on
  const g = gains.find(x => x.gain.events.length).gain;   // the only gain it schedules: its own
  const at = ctx.currentTime + 0.02;
  assert.deepEqual(g.events.map(e => [+(e.t - at).toFixed(3), +e.v.toFixed(4)]), [[0, ENGINE.gain], [ENGINE.hold, 0]], 'up now, a fade scheduled');
  // the next frame, the same level: nothing new until ENGINE.every has passed
  const n = g.events.length;
  s.engine(1);
  assert.equal(g.events.length, n, 'the same level, at once: nothing scheduled');
  ctx.currentTime += ENGINE.every + 0.01;
  s.engine(1, 1);
  const last = g.events.slice(-2);
  assert.ok(Math.abs(last[0].v - ENGINE.gain * (1 + ENGINE.liftGain)) < 1e-9, `lifted: ${last[0].v}`);
  assert.equal(last[1].v, 0, 'the fade moved on');
  assert.ok(g.events.every((e, i, a) => i === 0 || e.t >= a[i - 1].t), 'the old fade cancelled, not left before the new level');
  // level 0: faded and its sources stopped soon after
  const ends = ctx.ends.length;
  assert.equal(s.engine(0), false);
  assert.ok(ctx.ends.length >= ends + 3, 'its sources stopped');
  for (const t of ctx.ends.slice(ends)) assert.ok(t > ctx.currentTime && t < ctx.currentTime + 1, `stops at ${t}`);
  assert.ok(lines.some(l => l.startsWith('engine off')), lines.join(' | '));
  assert.equal(s.engine(0), false, 'stopping twice is nothing');
  assert.equal(lines.filter(l => l.startsWith('engine off')).length, 1);
});

test('sound: the engine: silent when the sound is off; turning it off stops it; no Web Audio or bad values: nothing thrown', () => {
  const { s, ctx, lines } = setupSound({ storage: fakeStorage({ [SOUND_KEY]: 'off' }) });
  assert.equal(s.engine(1), false, 'off: no hum');
  assert.equal(ctx.nodes, 0);
  s.setOn(true);
  assert.equal(s.engine(1), true);
  const ends = ctx.ends.length;
  s.setOn(false);
  assert.ok(ctx.ends.length >= ends + 3, 'turning the sound off stops the hum');
  assert.ok(lines.some(l => l.startsWith('engine off')), lines.join(' | '));
  assert.equal(s.engine(1), false);
  const none = setupSound({ noAudio: true });
  assert.equal(none.s.engine(1), false);
  const odd = setupSound();
  assert.equal(odd.s.engine(NaN), false, 'NaN is level 0');
  assert.equal(odd.s.engine(1, NaN), true, 'a NaN lift is 0');
  assert.equal(odd.s.engine(5, 9), true, 'clamped');
});

test('sound: the engine: a context that throws is logged, not thrown, and tried again next time', () => {
  const { s, ctx, lines } = setupSound();
  const make = ctx.createOscillator;
  ctx.createOscillator = () => { throw new Error('no oscillators'); };
  assert.equal(s.engine(1), false);
  assert.ok(lines.some(l => l.startsWith('engine failed')), lines.join(' | '));
  ctx.createOscillator = make;
  assert.equal(s.engine(1), true, 'tried again');
});

// Which sounds each game plays (developer, 2026-10-09), besides the
// end-of-round one every game picks with endSound().
const GAME_SOUNDS = {
  'tic-tac-toe': ['thud'],
  'connect-four': ['thud'],
  matching: ['swish', 'ding', 'uhoh'],
  'count-to-9': ['swish', 'ding', 'uhoh', 'ping'],
  'snakes-ladders': ['shake', 'tick', 'climb', 'wheee', 'ping'],
  // Five Dice's (the 2D game's, retired 2026-11-08), the shake as the cup
  // shakes, and a clack as each die lands.
  'five-dice-3d': ['shake', 'tick', 'thud', 'ping', 'clack'],
  nim: ['tick', 'uhoh', 'thud', 'ping'],
  // A tick per line, a ding per box won (2026-10-24, the mockup's).
  'dots-boxes': ['tick', 'ding', 'ping'],
  // A thud as a disc goes down, a tick per disc turning over, "uh-oh" for
  // a square with no dot (2026-10-25, the mockup's).
  reversi: ['thud', 'tick', 'uhoh', 'ping'],
  'rock-paper-scissors': ['tick', 'swish', 'tie', 'ding', 'uhoh'],
  // Not the ping after the robot (developer, Follow Me mockup v1): the
  // robot's notes are the order to count. Each pad's note is sound.note().
  // No ding for a right order either (developer, 2026-10-09): it covered
  // the last note.
  'follow-me': ['uhoh'],
  // A whoosh for a throw, a clink per can knocked, a thud for the ball on
  // wood; 'aww' for a round with cans left (2026-11-09, the stall mockup's).
  'tin-can-alley': ['whoosh', 'clink', 'thud', 'aww'],
  // A whoosh for a throw, a wooden knock per block hit, a rustle in the bush
  // or the leaves, a boing off the glass backboard, a thud on the ground,
  // the trunk or a pole; 'aww' for a scene not cleared (2026-11-10, the block
  // game mockup's).
  topple: ['whoosh', 'knock', 'rustle', 'boing', 'thud', 'aww',
    // levels 2-4 (2026-11-11): each material's, the light's pole, the iron ball on the ground, gravel and snow, breaking
    'plank', 'brick', 'ring', 'crash', 'iceknock', 'barrel', 'clonk', 'crunch', 'shatter', 'splash',
    // 2026-11-12: the snowy rock clonks (no snow's poof); the map after a level: the lock pops, it opens (Q81; 'climb', the walk's, went with the road in Q116)
    'clink', 'ding',
    // Frosty Times' Hardest (2026-11-14): the snowman and a snowball hit, a soft poof (the snowflake iceknock, a hat knocked off boing)
    'poof',
    // Star Light (2026-11-12): a glowing block knocked (it shatters as ice), the owl's hoot
    'chime', 'hoot',
    // the moon's lander (Q121, 11.10): ⇄'s puff, the drop's clamp (its hum is sound.engine)
    'thrust', 'clamp'],
};

test('sound: each game plays its agreed sounds, all real ones, and the end-of-round sound', async () => {
  let checked = 0;
  // A game's screen code: its own file, and Five Dice's shared with Five
  // Dice 3D (2026-11-07).
  const SHARED_UI = { 'five-dice-3d': ['five-dice-game', 'tray3d'] };
  for (const [game, want] of Object.entries(GAME_SOUNDS)) {
    const files = [game, ...(SHARED_UI[game] ?? [])];
    const src = (await Promise.all(files.map(f => readFile(path.join(root, 'src/ui', `${f}.js`), 'utf8')))).join('\n');
    assert.match(src, /import \{ sound \} from '\.\/sound\.js';/, `${game}: no sound`);
    assert.match(src, /sound\.play\([^;]*endSound\(/,`${game}: no end-of-round sound`);
    // The quoted names inside each sound.play(...) call.
    const calls = [...src.matchAll(/sound\.play\(([^;]*)\);/g)].map(m => m[1]);
    // (not one compared with ===, as in r.pending === 'match')
    const used = new Set(calls.flatMap(c => [...c.matchAll(/(?<!===\s)'(\w+)'/g)].map(m => m[1])));
    // and the values of a table of sounds (Topple!'s MAT_SOUND, SOFT_SOUND: a sound for each material or thing)
    for (const m of src.matchAll(/const [A-Z_]+_SOUND = \{([^}]*)\}/g)) for (const v of m[1].matchAll(/:\s*'(\w+)'/g)) used.add(v[1]);
    for (const name of used) assert.ok(NAMES.includes(name), `${game}: plays '${name}', which isn't a sound`);
    assert.deepEqual([...used].sort(), [...want].sort(), `${game}: sounds`);
    checked += want.length;
  }
  assert.equal(checked, 63);   // (62 until Q116 dropped the map road: no "climb" for Topple!; 61 until the lander's two, 11.10)
});

// 3 s: "Yes! 3!" 2 s, then "Watch me!" 1 s (developer, 2026-10-09; was
// 2 s, 1.5 + 0.5, still felt fast).
test('sound: Follow Me leaves 3 s of quiet from your last note to the robot’s first', async () => {
  const src = await readFile(path.join(root, 'src/ui/follow-me.js'), 'utf8');
  const ms = name => Number((src.match(new RegExp(`const ${name} = (\\d+);`)) || [])[1]);
  // A right order waits YES_MS, then "Watch me!" waits LEAD_MS.
  assert.match(src, /later\(nextRound, YES_MS\)/);
  assert.match(src, /later\(\(\) => \{ light\(p, on\); renderDots\(i\); \}, LEAD_MS \+ i \* \(on \+ gap\)\)/);
  assert.deepEqual({ YES_MS: ms('YES_MS'), LEAD_MS: ms('LEAD_MS') }, { YES_MS: 2000, LEAD_MS: 1000 });
});

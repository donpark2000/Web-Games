// Topple!'s page, style and screen code as files (no browser): what the
// developer agreed (DESIGN.md "Topple!"; 2026-11-10: the name, a setup
// screen as Tin Can Alley's, with the one-player games after it, one view
// from behind with the drag pad) is there, and the screen is
// wired to the site's log, game keeping, sound and stats. Read-only.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GAME_PAGES } from '../src/core/resume.js';
import { toppleMini } from '../src/ui/topplepics.js';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
// (line ends as LF, whatever the checkout made them: some patterns span lines)
const read = async f => (await readFile(path.join(root, f), 'utf8')).replace(/\r\n/g, '\n');
const page = await read('topple.html');
const css = await read('css/topple.css');
const js = await read('src/ui/topple.js');
const sceneJs = await read('src/ui/topple-scene.js');
const setsJs = await read('src/ui/topple-sets.js');
const core = await read('src/core/topple.js');
const setupHtml = page.match(/<section id="setup"[\s\S]*?<\/section>/)?.[0] ?? '';
const playHtml = page.match(/<section id="play"[\s\S]*?<\/section>/)?.[0] ?? '';

test('topple page: its name, the home tile after Tin Can Alley, kept one game at a time', async () => {
  assert.match(page, /<title>Topple!<\/title>/);
  assert.match(setupHtml, /<h1>Topple!<\/h1>/);
  assert.match(playHtml, /<div class="gname">Topple!<\/div>/);
  const home = await read('index.html');
  const one = home.match(/<section class="group" id="oneGroup"[\s\S]*?<\/section>/)?.[0] ?? '';
  assert.match(one, /id="tcaLink"[\s\S]*<a class="game" id="tpLink" href="topple.html">\s*<span class="pic shot" id="tpPic"[^>]*><img src="icons\/home\/topple\.webp"[^>]*><\/span>\s*Topple!\s*<\/a>/);
  assert.equal((toppleMini().match(/class="blk"/g) || []).length, 5, 'the rules picture\'s blocks');
  assert.ok(GAME_PAGES.includes('topple.html'), 'not one of the games kept one at a time');
  assert.match(js, /resumable\('topple', 1,/);
});

test('topple page: the setup screen: your face, Play! or Carry on where the game is (no New scenes from scene 1: Q102)', () => {
  assert.match(setupHtml, /<div class="faces" id="p1Faces"><\/div>/);
  assert.match(setupHtml, /id="playBtn">Play!<\/button>/);
  assert.ok(!page.includes('freshBtn') && !js.includes('freshBtn') && !css.includes('freshBtn'), 'New scenes from scene 1 dropped (10.7)');
  assert.match(js, /const setup = \{ p1: 'bear' \};/);
  assert.match(js, /\$\('playBtn'\)\.textContent = fresh \? 'Play!' : 'Carry on';/);
  assert.match(setupHtml, /Knock <b>every block<\/b> down with <b>5 balls<\/b>/);
});

test('topple page: How hard? (Q96, Q117): picked on the setup screen, read-only on the map; a game of its own each; the dots as it says, logged', () => {
  assert.match(setupHtml, /<h2>How hard\?<\/h2>\s*<div class="modes3" id="setupModes" role="group" aria-label="How hard"><\/div>/);
  assert.doesNotMatch(page, /id="mapModes"/, 'no picker on the map (Q117)');
  assert.match(css, /\.modes3 \{ display: grid; grid-template-columns: repeat\(3, 1fr\);/);
  assert.match(js, /b\.setAttribute\('aria-pressed', String\(m === game\.mode\)\)/);
  assert.match(js, /game = opened\(profile\.games\[m\] \?\? createGame\(newSeed\(\), null, m\)\);[\s\S]*?saveGame\(\);\s*L\('how hard picked'/);
  assert.match(js, /createGame\(newSeed\(\), \{ stars: game\.stars \}, game\.mode\)/, 'Start over keeps how hard and the stars');
  assert.match(js, /const secs = dotSeconds\(playMode\(\), round\.used\);/);
  assert.match(js, /const playMode = \(\) => \(tut \? 'normal' : game\.mode\);/, 'the game\'s difficulty, the practice on Normal (Q124)');
  assert.match(js, /secs > 0 \? dotsFor\([^)]*\)[^)]*\), secs\) : null/);
  assert.match(js, /mode: playMode\(\), dotsS: dotSeconds\(playMode\(\), r\.ball - 1\)/, 'each throw logs it');
});

test('topple page: no mockup choices left; no side view (developer, 2026-11-10, Q70: one view, from behind)', () => {
  assert.doesNotMatch(page + js + core, /mockup only|Skip scene|sideAim|Pull back|'pull'|sideFit|Which things/i, 'a mockup choice left');
  assert.doesNotMatch(page + js + core + css, /sideDrag|sideView|sideTarget|dotScaleFor|viewBtn|viewbtn|Side view|setView/, 'the side view left');
  assert.match(js, /const aimFor = \(dx, dy\) => \(current \? frontDrag\(dx, dy, parkSize\(\), current\.layout\.power\) : null\)/);
});

test('topple page: a device that can\'t show 3D is told so; three.js and cannon-es loaded with import()', () => {
  assert.match(setupHtml, /<div class="panel no3d" id="no3d" hidden>\s*<p>This phone or tablet can’t show the 3D park\.<\/p>/);
  assert.match(js, /await Promise\.all\(\[import\('\.\/topple-scene\.js'\), import\('\.\.\/core\/topple-world\.js'\), import\('\.\/topple-moon\.js'\), import\('\.\.\/core\/topple-moon-world\.js'\)\]\)/);
  assert.doesNotMatch(js, /^import .*(topple-scene|topple-world|topple-moon-world|ui\/topple-moon|vendor)/m, 'loaded at the top: a failure would blank the page');
  assert.match(js, /el\.hidden = el\.id !== 'no3d'/);
  assert.match(sceneJs, /from '\.\.\/vendor\/three\/three\.module\.min\.js'/);
  assert.doesNotMatch(page + js + sceneJs, /https?:\/\/(?!github\.com|donpark2000\.goatcounter\.com)/, 'something loaded from another site');
});

test('topple page: the park: no double-tap zoom, the drag is pointer events, no page scroll; it fills the screen either way up', () => {
  assert.match(js, /for \(const cv of \[canvas, \$\('cm'\)\]\) \{[\s\S]*?cv\.addEventListener\('touchend', e => e\.preventDefault\(\), \{ passive: false \}\)/);
  for (const ev of ['pointerdown', 'pointermove', 'pointerup', 'pointercancel']) assert.match(js, new RegExp(`addEventListener\\('${ev}'`), ev);
  assert.match(css, /\.park \{[^}]*touch-action: none/);
  const rule = sel => css.match(new RegExp(`(?:^|\\n)${sel.replace(/[.#]/g, m => `\\${m}`)} \\{([^}]*)\\}`))?.[1] ?? '';
  assert.match(rule('#play'), /position: fixed; inset: 0/);
  assert.match(rule('#play'), /grid-template-areas: "top top" "park park" "tally restart"/);
  const wide = css.match(/@media \(orientation: landscape\) \{([\s\S]*)\}\s*$/)?.[1] ?? '';
  assert.match(wide, /grid-template-areas: "home park" "name park" "tally park" "restart park" "\. park" "sound park"/);
  assert.match(css, /body\.tp-playing \.site-foot \{ display: none; \}/);
  assert.match(css, /\.park canvas \{ position: absolute; inset: 0;/);
  assert.match(js, /new ResizeObserver\(fit\)\.observe\(\$\('park'\)\)/);
});

test('topple page: the level\'s jewels and the hearts over the park; Start again asks and costs a heart', () => {
  assert.match(playHtml, /id="hudLevel"/);
  assert.match(playHtml, /id="hudHearts"/);
  // the level's name with its number (developer, 2026-11-12), the jewels under it when there's no room
  assert.match(playHtml, /id="hudLevel"[^>]*><span class="hudname" id="hudLevelName"><\/span><span class="jewels" id="hudJewels"><\/span>/);
  assert.match(js, /\$\('hudLevelName'\)\.textContent = levelTag\(g\.level\);/);
  assert.match(js, /const levelTag = lv => `\$\{levelInWorld\(lv\)\} · \$\{levelInfo\(lv\)\.name\}`/, 'numbered within its world (Q122)');
  assert.match(css, /\.hudlevel \{[^}]*flex-wrap: wrap/);
});

// Developer, 2026-11-13 (Q103): a block knocked off the screen upright
// ("no longer visible in portrait orientation") counts as down; the log
// says where blocks were.
test('topple page: a block off the screen as held counts as down; the log says where out-of-reach and standing blocks are', () => {
  assert.match(js, /world\.unseen = unseenNow;/);
  // its own corners, as it's turned (Q107), not a box its half-diagonal each way
  assert.match(js, /function unseenNow\(b\) \{[\s\S]*?offScreen\(\[p\.x, p\.y, p\.z\], \[b\.he\.x, b\.he\.y, b\.he\.z\], \[q\.x, q\.y, q\.z, q\.w\], v => stage\.project\(v\)\);/);
  assert.ok(!js.includes('Math.hypot(b.he.x, b.he.y, b.he.z)'), 'the box round the block (its half-diagonal) gone');
  assert.match(js, /if \(b\.away\) L\('block down: out of reach', \{ c: b\.c, t: r2\(round\.t\), why: b\.away, \.\.\.whereIs\(b\) \}\);/);
  assert.match(js, /standing: result\.won \? undefined : onMoon\(\)[\s\S]*?: world\.blocks\.filter\(b => !b\.down && !b\.broken\)\.map\(b => \(\{ c: b\.c, mat: b\.mat, \.\.\.whereIs\(b\) \}\)\)/);
  assert.match(js, /function whereIs\(b\) \{[\s\S]*?deg:[\s\S]*?farM: r2\(world\.far\),[\s\S]*?offScreen: unseenNow\(b\),/);
});

// Developer, 2026-11-13 (Q102): "the ability to start a scene or level again
// is not available everywhere and it is confusing to figure out how to find
// it". One question from the play bar and the map, three answers.
test('topple page: Start again asks one question from play and the map: this scene, the level from scene 1, the whole game', () => {
  const ask = page.match(/<div class="over again" id="ask" hidden>[\s\S]*?<\/div>\s*<\/div>/)?.[0] ?? '';
  assert.ok(ask && !playHtml.includes('id="ask"') && !setupHtml.includes('id="ask"'), 'over the whole screen, outside both screens');
  assert.match(ask, /<p class="overtitle" id="askTitle">Start again\?<\/p>\s*<button type="button" class="pill" id="againScene">This scene <small>you lose a ❤️<\/small><\/button>\s*<button type="button" class="pill" id="againLevel">Level 1 from scene 1 <small>new scenes<\/small><\/button>\s*<button type="button" class="pill" id="againGame">The whole game, from level 1 <small>the other levels lock again<\/small><\/button>\s*<button type="button" class="pill primary" id="againNo">No<\/button>/);
  assert.match(css, /\.over\.again \{ position: fixed; z-index: 20;/);
  assert.match(setupHtml, /<div class="mapbar">\s*<button type="button" class="pill" id="mapBack">◀ Faces<\/button>\s*<span class="modechip" id="mapMode" aria-label="How hard"><\/span>\s*<button type="button" class="pill" id="mapAgain">/);
  // which answers: this scene only in play once a ball is thrown; the whole game only once another level is open
  assert.match(js, /const scene = from === 'play' && !!round && !round\.result && round\.used > 0;\s*\$\('againScene'\)\.hidden = !scene;/);
  assert.match(js, /\$\('againLevel'\)\.firstChild\.textContent = `Level \$\{game\.level\} from scene 1 `;\s*\$\('againGame'\)\.hidden = game\.reached <= 1;/);
  assert.match(js, /\$\('restartBtn'\)\.onclick = \(\) => \{ if \(round && !round\.result\) askAgain\('play'\); \};/);
  assert.match(js, /\$\('mapAgain'\)\.onclick = \(\) => askAgain\('map'\);/);
  // each answer: a heart; the level's new scenes; a new game keeping only how hard; then straight into play
  assert.match(js, /\$\('againScene'\)\.onclick = \(\) => \{[\s\S]*?sceneOver\(game, false\);[\s\S]*?startScene\(\);/);
  assert.match(js, /\$\('againLevel'\)\.onclick = \(\) => \{[\s\S]*?restartLevel\(game\);\s*parked = null;[\s\S]*?startLevel\(game\.level\);/);
  assert.match(js, /\$\('againGame'\)\.onclick = \(\) => \{[\s\S]*?game = opened\(createGame\(newSeed\(\), \{ stars: game\.stars \}, game\.mode\)\);[\s\S]*?parked = null;[\s\S]*?startLevel\(1\);/);
  for (const what of ["'start again?'", "'start again: no'", "'start again: this scene, a heart lost'", "'start again: the level from scene 1'", "'start again: the whole game from level 1'"]) assert.ok(js.includes(`L(${what}`), `not logged: ${what}`);
});

test('topple page: a scene won shows "Cleared!" at once, the card once the blocks are calm; lost: the card at once', () => {
  assert.match(playHtml, /<p class="cleared" id="cleared" role="status" hidden>Cleared! 💎<\/p>/);
  assert.match(css, /\.cleared\[hidden\] \{ display: none; \}/);
  assert.match(js, /const still = world\.still\(\), fx = stage\.fxLive, calm = world\.calm\(\);\s*const \{ downChanged, ended: result, card \} = update\(round, dt, \{ down, still: still && fx === 0, calm \}\)/);
  assert.match(js, /if \(result\) endScene\(result\);\s*if \(card && ended && \$\('over'\)\.hidden\) \{ L\('the card'[^\n]*showEnd\(\); \}/);
  assert.match(js, /if \(result\.won\) showCleared\(\); else showEnd\(\);/);
  // hidden as the card shows and as each scene starts
  assert.match(js, /function showEnd\(\) \{[\s\S]*?\$\('cleared'\)\.hidden = true;/);
  assert.match(js, /async function startScene[\s\S]*?\$\('cleared'\)\.hidden = true;/);
});

test('topple page: a new level never shows the old one (the canvas hidden until drawn); out of balls only once the shards and spray are down too', () => {
  // hidden as the play screen opens on a level not drawn yet, and as the setting changes
  assert.match(js, /function showPlay\(\) \{[\s\S]*?if \(!current \|\| stage\.level !== game\.level\) hideCanvas\(true\);[\s\S]*?\n\}/);
  // a kept scene in its own level's setting (a level's last scene kept with the game on the next level: 10.0-10.2 failed)
  assert.match(js, /const lv = kept \? \(kept\.layout\.level \?\? 1\) : spec\.level;\s*if \(isMoonLevel\(lv\)\) return makeMoonScene\(lv, kept, spec\);[^\n]*\n[^\n]*\n[^\n]*\n\s*if \(stage\.level !== lv \|\| !stage\.hasSetting\(lv\)\) \{\s*hideCanvas\(true\);\s*const r = await stage\.setLevel\(lv\)/);
  // shown only after the new scene is drawn
  assert.match(js, /stage\.setScene\(current\.parts\);[\s\S]*?stage\.render\(\);\s*hideCanvas\(false\);/);
  // still: the blocks and the effects; the effects move on every step, drawn or not
  assert.match(js, /stage\.tick\(dt\);[\s\S]{0,160}const still = world\.still\(\), fx = stage\.fxLive[\s\S]{0,120}update\(round, dt, \{ down, still: still && fx === 0/);
  assert.match(sceneJs, /get fxLive\(\) \{ return set\?\.fxLive\?\.\(\) \?\? 0; \}/);
});

// Q104 (developer, 2026-11-13): "a bigger notice in the middle", "a little
// progress bar or rotating icon".
test('topple page: a scene being set up: a notice in the middle of the park over the old scene dimmed, a spinner, gone once drawn; logged', () => {
  assert.match(playHtml, /<div class="settingup" id="settingUp" role="status" hidden><span class="spin" aria-hidden="true"><\/span><span class="waitwords">Setting up the scene…<\/span><\/div>/);
  // the whole park, washed, in the middle, over the pills
  const wait = css.match(/\n\.settingup \{([^}]*)\}/)?.[1] ?? '';
  assert.match(wait, /inset: 0;/);
  assert.match(wait, /align-items: center; justify-content: center;/);
  assert.match(wait, /background: rgba\(228, 241, 238, \.72\);/);
  assert.match(wait, /z-index: 4;/);
  assert.match(css, /\.settingup\[hidden\] \{ display: none; \}/);
  // the spinner turns by transform alone, and still turns (slower) with less motion asked for
  assert.match(css, /\.settingup \.spin \{[^}]*animation: tpspin \.9s linear infinite;/);
  assert.match(css, /@keyframes tpspin \{ to \{ transform: rotate\(360deg\); \} \}/);
  assert.match(css, /prefers-reduced-motion: reduce\) \{ \.settingup \.spin \{ animation-duration: 2\.4s; \} \}/);
  assert.match(css, /\.settingup \.waitwords \{[^}]*font-size: 22px;/);
  // shown before the scene's made, with a frame drawn first; gone once the scene is drawn
  assert.match(js, /\$\('hint'\)\.hidden = true;\s*showWait\(true\);[\s\S]{0,700}requestAnimationFrame\(\(\) => setTimeout\(r, 0\)\); setTimeout\(r, 100\);[\s\S]*?world\.makeScene\(/);
  assert.match(js, /stage\.render\(\);\s*hideCanvas\(false\);[\s\S]{0,700}showWait\(false\);/);
  assert.ok(!/textContent = 'Setting up the scene…'/.test(js), 'the hint no longer says it');
  // logged, how long it was up
  assert.ok(js.includes("L('setting up: the notice shown'") && js.includes("L('setting up: the notice gone'"));
  assert.match(js, /'setting up: the notice gone', \{[^}]*ms: Math\.round\(performance\.now\(\) - waitAt\)/);
});

test('topple page: the game kept on the device for every visit, the scene under way for this one', () => {
  assert.match(js, /export const GAME_KEY = 'web-games-topple-game';/);
  assert.doesNotMatch(js, /GAME_KEY = 'web-games-resume-/, 'a key the old-games cleanup removes');
  assert.match(js, /readProfile\(JSON\.parse\(storage\?\.getItem\(SAVE_KEY\)/);
  // one game for each difficulty (Q116), saved with the one being played
  assert.match(js, /profile\.games\[game\.mode\] = game;\s*profile\.mode = game\.mode;\s*try \{ storage\?\.setItem\(SAVE_KEY, JSON\.stringify\(profile\)\)/);
  // a level opened as the game is read (one finished in 10.0, which had four): in the log
  assert.match(js, /if \(game && game\.reached > was\) L\('level opened: the one after a level done'/);
  // kept as each scene ends, before its card shows
  assert.match(js, /const outcome = sceneOver\(game, result\.won\)[,;][\s\S]*?saveGame\(\);[\s\S]*?showCleared\(\); else showEnd\(\);/);
});

test('topple page: logged: 3D start, the fit, each scene, throw, touch, block down (and a post up again), the end', () => {
  for (const what of ["'3D started'", "'fit'", "kept ? 'scene picked up again' : tut ? 'tutorial: a part' : 'scene'", "'layout thrown away'", "'throw'", "'ball touched'", "'block down'", "'block up again: a post leaning, not lying'", "'blocks down'", "'blocks drawn'", "'blocks drawn: 3 s on'", "'scene over'", "'start again: this scene, a heart lost'", "'no 3D: told this device can’t show it'", "'resumed'", "'the game on this device'"]) {
    assert.ok(js.includes(`L(${what}`), `not logged: ${what}`);
  }
  assert.match(js, /startLog\('topple'\)/);
  // what was drawn (Q109): the log's 'blocks drawn' comes from the stage's diagnose(), which reports each block's mesh, the frame and the chip
  assert.match(js, /L\('blocks drawn', stage\.diagnose\(\)\);/);
  // a material the chip can't build (three.js says so only in the console): told to the log at once, counted in diagnose()
  assert.match(sceneJs, /renderer\.debug\.onShaderError = \(gl, program, vs, fs\) => \{/);
  assert.match(sceneJs, /shaderErrors: shaderErrors\.length/);
  assert.match(js, /stage\.onError = e => L\('shader error: its objects are not drawn', e\);/);
  assert.match(js, /addEventListener\('webglcontextlost', \(\) => L\('webgl context lost'\)\)/);
  assert.match(js, /glow > 0\.6 && glowPeak !== glows\) \{ glowPeak = glows; L\('glow at its brightest', \{ \.\.\.drawn\.glowState\(\)/, 'the glow at its brightest, once a pulse');
  assert.match(sceneJs, /glowState: \(\) => \(\{ shown: blockMeshes\.filter\(m => m\.userData\.glow\.visible\)\.length/);
  assert.match(sceneJs, /diagnose\(\) \{[\s\S]*?getError\(\)[\s\S]*?isContextLost\(\)/);
});

// The drag pad (journal, "9.2 on the phone; home pictures and aiming", Q67).
test('topple page: the drag pad and its show (the park\'s tutorial only, Q123): over the park, the touch going through to it, placed by padSpot; where a drag starts logged', () => {
  assert.match(playHtml, /<div class="pad" id="pad" aria-hidden="true" hidden><span>👆<\/span><\/div>/);
  assert.match(playHtml, /<div class="ghost" id="ghost" aria-hidden="true" hidden>👆<\/div>/);
  // Q123 (developer, 2026-11-18: "Drop it"): no hint's line at all (only a scene that did not load says so there)
  assert.match(playHtml, /<p class="hint" id="hint" aria-live="polite" hidden><\/p>/);
  assert.doesNotMatch(js + playHtml, /'Drag from 👆, then let go'|>Drag from 👆|const HINT\b/);
  for (const sel of ['.pad', '.ghost']) {
    const rule = css.match(new RegExp('\\n\\' + sel + ' \\{[^}]*\\}'))?.[0] ?? '';
    assert.match(rule, /pointer-events: none/, `${sel} would take the touch from the park`);
  }
  assert.match(js, /pad = padSpot\(box\.width, box\.height\)/);
  // a throw starts only on the pad: a press elsewhere makes it pulse, and is logged
  assert.match(js, /const p = padPress\(e\.clientX - box\.left, e\.clientY - box\.top, pad, onMoon\(\) \? \{ x: -9999, y: -9999 \} : ballPx\(\)\);\s*if \(!p\.on\) \{\s*L\('press off the pad', \{ from: p\.from, offPx: p\.offPx,[^\n]*\n\s*pulsePad\(\);\s*return;/);
  assert.match(css, /\n\.pad\.pulse \{ animation: tp-pad-pulse [^}]*\}/);
  assert.match(css, /@keyframes tp-pad-pulse/);
  assert.doesNotMatch(js + css, /\.wait\b|'wait'/, 'the pad never goes faint (it\'s the one control)');
  // no press, no dots: a mouse moving over the park only follows a drag
  // (the moon's drag steers the lander too: Q119)
  assert.match(js, /function onMove\(e\) \{\s*if \(drag && e\.pointerId === drag\.id\) \{\s*drag\.x = e\.clientX; drag\.y = e\.clientY;\s*\/\/[^\n]*\n\s*if \(onMoon\(\)\) \{ const z = steerTo\(mo\.f, mo\.z0 \+ \(drag\.y - drag\.y0\) \/ STEER_PX \* STEER_M\);/);
  assert.match(js, /const dragNow = \(\) => \(drag \? /);
  assert.match(js, /const d = dragNow\(\) \?\? \(ok \? demoFrame\(\) : null\);/, 'the dots come from a drag or the show, nothing else');
  // the show runs on the clock, stops at a press on the pad, and aims at a block
  assert.match(js, /demo\.t = \(performance\.now\(\) - demo\.t0\) \/ 1000/);
  assert.match(js, /pulsePad\(\);\s*return;\s*\}\s*stopDemo\('a finger'\);/);
  assert.match(js, /if \(first === 'block'\)/);
  // Q123 (developer, 2026-11-17: "remove the existing 'aiming tip' that starts at the beginning of each scene"): the show only in the
  // tutorial's first part (Q129), again until a ball is thrown; and no hint's line as a scene starts (developer, 2026-11-18: "drop it")
  assert.match(js, /if \(tut\?\.world === 'park' && part === 'ahead'\) demo = \{ t: 0, t0: performance\.now\(\), to: null \};/);
  assert.match(js, /if \(tut && !tut\.thrown\) \{ demo\.t0 = performance\.now\(\); return null; \}/);
  assert.equal((js.match(/\n  \$\('hint'\)\.hidden = true;\n/g) ?? []).length >= 3, true, 'hidden as a scene is made, and as the park\'s and the moon\'s start');
  assert.doesNotMatch(js, /\$\('hint'\)\.hidden = round\.used > 0/, 'no hint before a scene\'s first ball');
  assert.doesNotMatch(js, /MOON_HINT/, 'nor on the moon');
  assert.equal((js.match(/\$\('hint'\)\.hidden = false;/g) ?? []).length, 1, 'shown only for a scene that did not load (not after a drag too short)');
  assert.doesNotMatch(js, /if \(!round\.used && !round\.result\) demo = /, 'no show before every scene');
  for (const what of ["'pad show'", "'pad show done'", "'pad show stopped'", "'drag too short: no throw'", "'press off the pad'"]) {
    assert.ok(js.includes(`L(${what}`), `not logged: ${what}`);
  }
});

// Developer, 2026-11-12 (Q80): "Just 'balls left' (and draw the balls as
// they appear in the scene)"; no count of blocks down.
test('topple page: the score bar is your face and the balls left, drawn as the level\'s ball', () => {
  assert.doesNotMatch(playHtml, /downN|downWho|of \d+ down/);
  assert.match(playHtml, /<span class="balls" id="balls" role="img" aria-label="5 balls left"><\/span>\s*<span class="who">balls left<\/span>/);
  assert.match(js, /\$\('balls'\)\.classList\.toggle\('iron', \['iron', 'moon'\]\.includes\(levelInfo\(current\?\.id\.level \?\? game\.level\)\.ball\)\)/);
  assert.match(css, /\.balls\.iron i \{[^}]*radial-gradient/);
  assert.match(css, /\.balls i\.used, \.balls\.iron i\.used \{[^}]*outline: 2px dashed/);
});

// Developer, 2026-11-12 (Q81): after a level, the map: the next level
// unlocking, your face walking there; started from the map.
test('topple page: a level done shows the map, the next level unlocking; its card opens with Play (Q81, Q116)', () => {
  // the end card's button: the map and the unlocking (not the next level's screen)
  assert.match(js, /if \(o === 'level'\) \{\s*const unlock = ended\.unlocked \? game\.level : 0;[\s\S]*?showMap\(unlock\);/);
  assert.match(js, /unlocked: game\.reached > was\.reached/);
  // the unlocking: the card shakes, the lock pops, the level's card opens (its own Play button)
  for (const what of ["classList.add('shake')", "<span class=\"lock pop\">🔒</span>", "w.popped = true;", "sound.play('clink')", "sound.play('ding')"]) assert.ok(js.includes(what), `the unlocking lacks ${what}`);
  assert.doesNotMatch(js, /placeFace|roadAt|mapGo|mapFace/, 'the 10.x road names are not reused (Q117 draws its own)');
  // reduced motion: all at once
  assert.match(js, /const quick = matchMedia\('\(prefers-reduced-motion: reduce\)'\)\.matches;/);
  // logged
  for (const what of ["'map: unlocking'", "'map: unlocked'", "'map: arrived'"]) assert.ok(js.includes(`L(${what}`), `not logged: ${what}`);
  // your face on the scene you're on (Q117: the road is back, the face on it)
  assert.doesNotMatch(js, /class="you"/);
  assert.match(js, /<span class="rface" id="rface"/);
});

// Developer, 2026-11-12 (Q90): "I have to "start" 3 times before
// starting": a level on the map starts it, no Level screen.
test('topple page: a level on the map goes straight into play; no Level screen', () => {
  assert.doesNotMatch(page, /id="levelView"|id="lvGo"|class="panel lvcard"/);
  assert.doesNotMatch(js, /showLevelCard|\$\('lv[A-Z]/);
  assert.doesNotMatch(css, /\.lvcard|tp-level/);
  // a scene open: logged and started (locked ones still shake)
  assert.match(js, /L\('map: a scene, straight into play', \{[^}]*\}\);\s*startLevel\(lv, sc\);\s*\}/);
  assert.match(js, /if \(!isOpen\(game, lv\)\) \{[\s\S]*?\$\('mapToast'\)\.textContent = shutWords\(lv\);/);
  assert.match(js, /const shutWords = lv => \(firstOfWorld\(lv\) \? \(isMoonLevel\(lv\) \? `Finish \$\{worldOf\(lv - 1\)\.name\} to fly to the moon`/, 'a world shut: the world before it to finish (Q122)');
});

// Developer, 2026-11-12 (Q92): "no way to start the whole game over with
// no memory of levels ... locking everything but level 1".
test('topple page: Start over from level 1 asks first, then a new game with only level 1 open', () => {
  assert.match(setupHtml, /<button type="button" class="pill" id="overBtn" hidden>Start over from level 1<\/button>/);
  assert.match(setupHtml, /<div class="overask" id="overAsk" role="dialog" aria-labelledby="overAskTitle" hidden>\s*<p id="overAskTitle">Start over from level 1\? The other levels lock again\.<\/p>\s*<button type="button" class="pill primary" id="overYes">Yes<\/button>\s*<button type="button" class="pill" id="overNo">No<\/button>/);
  // shown only once another level is open; the question hidden behind the map
  assert.match(js, /\$\('overBtn'\)\.hidden = game\.reached <= 1 \|\| !\$\('overAsk'\)\.hidden;/);
  assert.match(js, /if \(v !== 'faces'\) \$\('overAsk'\)\.hidden = true;/);
  // Yes: a new game keeping nothing but how hard (Q96: a setting)
  assert.match(js, /\$\('overYes'\)\.onclick = \(\) => \{[\s\S]*?game = opened\(createGame\(newSeed\(\), \{ stars: game\.stars \}, game\.mode\)\);[\s\S]*?saveGame\(\);/);
  for (const what of ["'start over: asked'", "'start over: no'", "'start over: a new game, level 1 only'"]) assert.ok(js.includes(`L(${what}`), `not logged: ${what}`);
});

// Developer, 2026-11-12: "there seems to be no way to get to the map";
// Start again was cut off and did nothing (before the first ball).
test('topple page: a Map button on the play screen keeps the scene; Start again shown until the scene is over', () => {
  assert.match(playHtml, /<div class="restart">\s*<button type="button" class="pill" id="restartBtn"><span class="ic" aria-hidden="true">↺<\/span> <span>Start again<\/span><\/button>\s*<button type="button" class="pill" id="mapBtn"><span class="ic" aria-hidden="true">🗺️<\/span> <span>Map<\/span><\/button>/);
  // before the first ball too (Q102: the level or the whole game), not once the scene is over
  assert.match(js, /\$\('restartBtn'\)\.disabled = !!r\.result \|\| !!tut;\s*\$\('restartBtn'\)\.classList\.toggle\('notyet', \$\('restartBtn'\)\.disabled\);/);
  assert.match(css, /\.restart \.pill\.notyet \{ visibility: hidden; \}/);
  // the map from a scene: parked, and carried on when it's played again
  assert.match(js, /\$\('mapBtn'\)\.onclick = \(\) => \{[\s\S]*?parked = current && !ended \? \{ id: current\.id, layout: current\.layout, settled \} : null;[\s\S]*?showMap\(\);/);
  assert.match(js, /if \(!kept && !tut && parked && JSON\.stringify\(parked\.id\) === JSON\.stringify\(sceneId\(\)\)\) \{ kept = parked;/);
  assert.ok(js.includes("L('map from the scene'"), 'not logged');
});

// Developer, 2026-11-12: the snow on the rock didn't look like snow ("just
// make it a rock"); the animals "less active and more subtle ... hopped
// across a scene once".
test('topple page: level 3\'s rock is plain; each animal crosses once a scene, from out of sight to out of sight', () => {
  assert.doesNotMatch(setsJs, /snowCapGeo/);
  assert.match(setsJs, /rock\(p\) \{[\s\S]*?mesh\(boulderGeo\(p\.seed\), photoMat\(maps\.concrete/);
  // no animal roams back and forth any more
  assert.doesNotMatch(setsJs, /function roamer/);
  for (const a of ['snake', 'rat', 'bunny', 'birds']) assert.match(setsJs, new RegExp(String.raw`function ${a}\(group\) \{[\s\S]*?crossing\(\d+,`), `${a}: not a crossing`);
  // a new scene: each crosses again; the view's edges from the scene's camera
  assert.match(setsJs, /out\.newScene = edges => \{ for \(const d of decor\) d\.reset\?\.\(edges\); \};/);
  assert.match(sceneJs, /if \(set\) set\.newScene\?\.\(viewEdges\); else parkBirds\.reset\(viewEdges\);/);
});

// Developer, 2026-11-12: "it would be cool if the animals 'acted
// frightened' when blocks fall and reverse direction and run off" (the
// walk itself: tests/topple-animals.test.js).
test('topple page: every animal takes fright when a block falls; logged', () => {
  assert.match(setsJs, /import \{ crossing, perched \} from '\.\.\/core\/topple-animals\.js';/);
  assert.doesNotMatch(setsJs, /^function crossing/m, 'a second copy of the walk');
  for (const a of ['snake', 'rat', 'bunny', 'birds']) {
    const body = setsJs.match(new RegExp(String.raw`function ${a}\(group\) \{[\s\S]*?\n\}`))?.[0] ?? '';
    assert.match(body, /fright: x => go\.fright\(x\)/, `${a}: no fright`);
    assert.match(body, /go\.advance\([^;]*go\.pace|hop \+= dt \* go\.pace/, `${a}: not faster running off`);
  }
  assert.match(setsJs, /out\.fright = x => decor\.map\(d => d\.fright\?\.\(x\)\)\.filter\(Boolean\);/);
  // (a bare park, the tutorial's: no birds to take fright, Q129)
  assert.match(sceneJs, /fright\(x\) \{ return set \? set\.fright\(x\) : bare \? \[\] : \[parkBirds\.fright\(x\)\]\.filter\(Boolean\); \}/);
  // a block falling, or shattering / bursting (ice down first by shattering: seen in the browser)
  assert.match(js, /const fx0 = fell\[0\]\?\.body\.position\.x \?\? broke\[0\]\?\.at\[0\];/);
  assert.match(js, /if \(fx0 !== undefined\) \{ const scared = stage\.fright\(fx0\); if \(scared\.length\) L\('animal frightened'/);
});

// Star Light (developer, 2026-11-12, Q87: night, a moon and stars, blocks
// and balls that glow, shards their colour, an owl that says "who" once in
// a while, or a cloud passing the moon, not frightened: "both"). The owl's
// sitting, hooting and flying off: tests/topple-animals.test.js; the look:
// seen in the browser (journal).
test('topple page: Star Light: the night sky, glowing blocks and ball, coloured shards, the owl and the cloud; on the map', async () => {
  // the snowy field's photo made night once, by a script (Topple Lab 0.9, site 11.9), with its skyline and the
  // picture of what is sky; the night's own lights; no sky light on the shiny parts
  assert.match(setsJs, /5: \{ name: 'night', sky: 'snowy_night', skyDir: LEVELS_DIR, .*night: true,/);
  assert.match(setsJs, /if \(S\.night\) night = \{ rows: skyline\.rows, H: skyline\.H, matte: matteTex,/);
  assert.match(setsJs, /environment: S\.night \? null : env/);
  assert.match(sceneJs, /const li = set\?\.lights;/);
  // each glowing block a halo and its colour; the light among them dims as they break
  assert.match(setsJs, /out\.decorate = \(m, b\) => \{ if \(b\.mat === 'glow'\) m\.add\(halo\(b\.c,/);
  assert.match(sceneJs, /set\?\.decorate\?\.\(m, b, i\);/);
  assert.match(sceneJs, /set\?\.placed\?\.\(blockMeshes, parts\);/);
  assert.match(setsJs, /glowLight\.intensity = lit\.length \? 7 \* on \/ lit\.length : 0;/);
  // the ball glows, no lifting ring
  assert.match(setsJs, /out\.ballRing = false;/);
  assert.match(sceneJs, /if \(set\?\.ballRing === false\) return m;/);
  // shards the block's colour
  assert.match(setsJs, /if \(b\.mat === 'ice' \|\| b\.mat === 'glow'\)/);
  assert.match(setsJs, /sparks\.setColorAt\(nk\+\+, spark\.set\(e\.c\)\)/);
  // the moon and the cloud (no fright); the owl a perched(), with a fright and its hoot through the page's sound
  const skyFn = setsJs.match(/function sky\(group, camera, night, covers\) \{[\s\S]*?\n\}/)?.[0] ?? '';
  assert.ok(skyFn, 'no sky()');
  assert.doesNotMatch(skyFn, /fright/, 'the cloud takes fright');
  // behind the photo's land (developer, 2026-11-12: they showed in front of the mountains): a mask
  // from the skyline writes depth only, nearer than the moon and cloud, inside the camera's far plane
  assert.match(setsJs, /const MASK_R = 150, CLOUD_D = 153, MOON_D = 156;/);
  assert.match(sceneJs, /new THREE\.PerspectiveCamera\(50, 0\.75, 0\.05, 160\)/, 'the far plane moved: check MOON_D');
  assert.match(skyFn, /colorWrite: false, depthWrite: true/);
  assert.match(skyFn, /else if \(r < texture2D\(line, vec2\(u, 0\.5\)\)\.r\) discard;/);   // (or, at night, the picture of what is sky: Topple Lab 0.9)
  assert.match(setsJs, /const skyline = S\.skyline \? await fetch\(`\$\{LEVELS_DIR\}\$\{S\.skyline\}\.json`\)/, "the night photo's skyline, worked out once by the script");
  // the moon where the view shows sky, below the level's name and hearts; worked out again when the view changes
  assert.match(skyFn, /spot = moonSpot\(skyline\(\), \{ x: MOON\.r \/ camera\.aspect, y: MOON\.r \}, \{ covers: cv \}\)/);
  assert.match(skyFn, /camera\.fov, camera\.aspect\]/);
  assert.match(sceneJs, /querySelectorAll\('\.hudpill'\)/);
  assert.match(await read('topple.html'), /class="hudpill hudlevel"[\s\S]*class="hudpill"/);
  // the cloud from cloudAt (a fifth of the speed), a wisp, not puffs
  assert.match(skyFn, /const c = cloudAt\(t\);/);
  assert.doesNotMatch(setsJs, /for \(let i = 0; i < 26; i\+\+\)/, 'the puffs are back');
  // the moon's place in the log at each scene's end
  assert.match(js, /moon: onMoon\(\) \? undefined : stage\.animals\?\.\(\)\.find\(a => a\.moon\)\?\.moon \}\);/);
  const owlFn = setsJs.match(/function owl\(group, bark, sound\) \{[\s\S]*?\n\}/)?.[0] ?? '';
  assert.match(owlFn, /const go = perched\(\d+\);/);
  assert.match(owlFn, /fright: x => go\.fright\(x\)/);
  assert.match(owlFn, /if \(go\.tick\(dt\)\) \{ hoot = 1; sound\('hoot'\); \}/);
  assert.match(setsJs, /decor\.push\(sky\(group, ctx\.camera, night, ctx\.covers \?\? \(\(\) => \[\]\)\)\);/);
  assert.match(sceneJs, /makeSetting\(n, \{ renderer, leafy, LEAF, camera, covers: hudCovers, sound: name => onSound\?\.\(name\) \}\)/);
  assert.match(js, /stage\.onSound = name => \{ if \(!SET_SOUND\[name\] \|\| !playing\) return; sound\.play\(SET_SOUND\[name\], 0, \{ quiet: true \}\); L\('owl hoots'/);
  assert.match(js, /glow: 'chime' \}/);
  // its sign on the map; the map a road of scenes that scrolls (Q117)
  assert.match(js, /5: \{ pic: \(\) => '🌙'/);
  assert.match(await read('css/topple.css'), /\.road \{ display: flex; justify-content: center; \}/);
});

// Q138 (11.5): where one world ends and the next begins stands out on the map.
test('topple page: the map\'s worlds stand apart (Q138): the gate a picture with hard edges, a plaque for its sign, each moon level its own colour', () => {
  // each level's band colour, from the map's LOOKS
  const tint = lv => js.match(new RegExp(`\\n  ${lv}: \\{ pic: [^\\n]*tint: '(#[0-9A-F]{6})'`))?.[1];
  const tints = Array.from({ length: 10 }, (_, k) => tint(k + 1));
  assert.ok(tints.every(Boolean), `every level's colour found: ${tints}`);
  const moon = tints.slice(5);
  assert.equal(new Set(moon).size, 5, `the moon's five levels each their own: ${moon}`);
  assert.ok(!moon.includes(tints[4]), 'none the same as Star Light\'s');
  // far enough from Star Light's (the last of Earth's) that the step between worlds shows: RGB distance
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const dist = (a, b) => Math.hypot(...rgb(a).map((v, i) => v - rgb(b)[i]));
  assert.ok(dist(tints[5], tints[4]) > 40, `Landing Zone ${tints[5]} vs Star Light ${tints[4]}: ${dist(tints[5], tints[4]).toFixed(0)}`);
  // the world's sign a plaque, not the level banner's white pill
  assert.match(js, /<span class="wplaque \$\{w\.id\}" role="img" aria-label="World \$\{w\.n\}: \$\{w\.name\}"><span class="wnum">WORLD \$\{w\.n\}<\/span><span class="wname">\$\{w\.sign\} \$\{w\.name\}<\/span><\/span>/);
  assert.match(css, /\.wplaque\.moon \{ background: #F08A24;/);
  assert.match(css, /\.wplaque\.park \{ background: #2E8B57;/);
  // hard edges; the moon's gate Earth at its foot, the moon's ground at its top
  assert.match(css, /\.rgate \{[^}]*border-top: 4px solid #F4F6F9; border-bottom: 4px solid #F4F6F9; \}/);
  assert.match(css, /radial-gradient\(62% 58px at 50% 0, #BFC3CA/);
  assert.match(css, /radial-gradient\(60% 56px at 50% 100%, #2F6FD0/);
});

test('topple page: the blocks left glow (Q101): counted while waiting, the standing blocks lit, each glow logged', () => {
  // one step for both worlds (Q133): the park's still counts its shards and spray; a drag or the pad's show is aiming
  assert.match(js, /glowIdle = glowWait\(glowIdle, round, still, aiming, dt\);/);
  assert.match(js, /const \{ glow, glows \} = glowStep\(dt, still && fx === 0, !!drag \|\| !!demo\);/);
  assert.match(js, /stage\.setGlow\(glow, glow > 0 \? world\.blocks\.map\(b => !\(b\.down \|\| b\.broken \|\| b\.away\)\) : null\);\n  glowDrawn\(glow, glows, stage\);/);
  assert.match(js, /L\('blocks left glow', \{ \.\.\.\(onMoon\(\) \? \{ moon: true \} : \{\}\), left: round\.total - round\.down,/);
  assert.match(js, /gameS: r2\(round\.since\), realS: r2\(\(performance\.now\(\) - thrownAt\) \/ 1000\) \}\);/, 'the log tells a slow frame rate from things still moving');
  assert.match(js, /\n  thrownAt = performance\.now\(\);/, 'the throw starts the real time');
  assert.match(js, /glowIdle = 0; glowsSaid = 0;/, 'a new scene starts the count');
  // the count started though something still moves (Q105): what's moving, logged once a throw
  assert.match(js, /if \(glowIdle > 0 && glowIdle <= dt && !\(still && fx === 0\)\) \{\s*L\('glow: counting though not still', \{ gameS: r2\(round\.since\), fx, moving: world\.moving\(\)/);
  assert.match(sceneJs, /blending: THREE\.AdditiveBlending, depthWrite: false/);
  assert.match(sceneJs, /m\.add\(over\); m\.userData\.glow = over;/, 'every block its glow');
  assert.match(sceneJs, /m\.userData\.glow\.visible = glowing && m\.visible && !!standing\?\.\[i\];/);
});

// Q105: the scene's log says how far the soft thing was moved aside (so it hides
// no block's front) and the fewest of a block's 5 points seen past the things.
test('topple page: the scene log tells the barrow moved aside and the fewest points of a block seen', () => {
  assert.match(js, /\.\.\.\(t\.aside \? \{ asideCm: Math\.round\(t\.aside \* 100\) \} : \{\}\)/);
  assert.match(js, /seen: current\.check\.seen, fewestSeen: current\.check\.fewestSeen, \.\.\.\(current\.check\.mover \? \{ mover: current\.check\.mover \} : \{\}\) \}/);
});

test('topple page: Hardest\'s mover (Q106, the build) in the real game: the scene made on how hard the game is, the mover from its layout\'s deal and seed; no mockup flag', () => {
  assert.doesNotMatch(js, /TOPPLE_MOCKUP \?\?|\bMOCK\b/, 'the mockup\'s flag gone');
  assert.match(js, /world\.makeScene\(spec\.seed, spec\.level, spec\.scene, null, playMode\(\)\)/, 'the scene made on how hard the game is');
  assert.match(js, /: \{ seed: seedOf\(game\), level: game\.level, scene: game\.scene, id: sceneId\(\) \};/, 'the game\'s scene (not the practice\'s)');
  assert.match(js, /const dealt = current\?\.layout\.hardest\?\.mover \?\? null;/, 'the mover the layout was dealt (a scene picked up again too)');
  assert.match(js, /moverFor\(current\.parts, choice, current\.layout\.seed\)/, 'the plan from the scene\'s seed');
  assert.match(js, /moverOverride = undefined;\s+placeMover\(\);/, 'each scene starts with its own deal, not the checking hook\'s change');
  assert.match(js, /hardest: L0\.hardest\.spread \? \{ spread: L0\.hardest\.spread \}/, 'the scene log says what Hardest dealt');
  // every way into a level (the map's buttons, Start again) goes through startLevel
  assert.equal((js.match(/switchLevel\(game, /g) ?? []).length, 2, 'switchLevel only in startLevel and the checking hook');
});

const worldJs = await read('src/core/topple-world.js');
// The things in the way (Q97; a nest, a pane, a lantern, a pot, a telescope) were dropped on 2026-11-16 (Q112; developer:
// a hit costing a heart "seems too much", a ball only "maybe not", "I'm ok to drop them"): nothing of them is left
test('topple page: the things in the way are dropped (Q112): no module, no ring, no notice, no hit, nothing in the layout', async () => {
  const { access } = await import('node:fs/promises');
  for (const f of ['src/core/topple-keepout.js', 'src/ui/topple-keepout.js']) await assert.rejects(access(new URL(`../${f}`, import.meta.url)), f);
  for (const [name, src] of [['page', js], ['scene', sceneJs], ['world', worldJs]]) assert.doesNotMatch(src, /keepout|keepStruck|keepHit|keepNotice|hitKeep/i, `${name} says nothing of them`);
  assert.doesNotMatch(playHtml, /keepLine|keepring|keepemoji|keepWords/);
  assert.doesNotMatch(css, /keepline|keepring|keepemoji|\.broke|tpbroke/);
  // the scenes 2 and 4 of every level's Hardest: the spread-out structures, with nothing stood in the way
  const { createWorld } = await import('../src/core/topple-world.js');
  const w = createWorld();
  for (let level = 1; level <= 5; level++) for (const i of [2, 4]) {
    const s = w.makeScene(555, level, i, null, 'hardest');
    assert.equal(s.layout.keepout, undefined, `level ${level} scene ${i}`);
    assert.ok(!s.parts.bodies.some(b => b.kind === 'keepout') && !s.parts.props.some(p => p.part === 'keepout'), `level ${level} scene ${i}: no body or prop`);
  }
});

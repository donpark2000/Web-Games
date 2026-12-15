// Releases (tools/release.js; DESIGN.md "Releases"): RELEASES.md read, and
// what stops a release being published. Plain data; nothing written. The
// repository's own number and notes are checked to agree.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseReleases, problems, isRelease, after, unwrap, NOTES_FILE, LAB_HEADING } from '../tools/release.js';
import { RELEASE } from '../src/core/release.js';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const V = 'f4c8e57d3a6d', W = '720f7406cc4a';
const MD = `# Releases\r\n\r\nIntro.\r\n\r\n## 1.1 (2026-10-20, version ${W})\r\n\r\n- A fix.\r\n\r\n## 1.0 (2026-10-16, version ${V})\r\n\r\n- Everything.\r\n`;

test('release: RELEASES.md is read newest first, Windows line ends or not', () => {
  const r = parseReleases(MD);
  assert.deepEqual(r.map(x => [x.release, x.made, x.version, x.notes]), [['1.1', '2026-10-20', W, '- A fix.'], ['1.0', '2026-10-16', V, '- Everything.']]);
  assert.deepEqual(parseReleases('# Releases\n\nnone yet\n'), []);
  const bad = parseReleases('## 1.2 soon\n\n- x\n')[0];
  assert.deepEqual([bad.release, bad.version, bad.head], [null, null, '1.2 soon']);
});

test('release: numbers are x.y and compare by part', () => {
  for (const r of ['1.0', '2.13', '10.0']) assert.ok(isRelease(r), r);
  for (const r of ['1', '1.0.1', 'v1.0', '', undefined, '1.a']) assert.ok(!isRelease(r), String(r));
  assert.ok(after('1.10', '1.9'), '1.10 after 1.9');
  assert.ok(after('2.0', '1.12'));
  assert.ok(!after('1.0', '1.0'));
  assert.ok(!after('1.2', '1.10'));
});

test('release: ready when the number, notes, version and tags agree', () => {
  const ok = { release: '1.1', releases: parseReleases(MD), version: W, tags: ['v1.0'] };
  assert.deepEqual(problems(ok), []);
  assert.deepEqual(problems({ ...ok, release: '1.0', releases: parseReleases(MD).slice(1), version: V, tags: [] }), [], 'the first release');
});

test('release: each thing that stops a release is reported', () => {
  const ok = { release: '1.1', releases: parseReleases(MD), version: W, tags: ['v1.0'] };
  const one = (change, re) => {
    const p = problems({ ...ok, ...change });
    assert.equal(p.length, 1, `${JSON.stringify(change)}: ${p.join(' | ')}`);
    assert.match(p[0], re);
  };
  one({ tags: ['v1.0', 'v1.1'] }, /v1\.1 is already a release: every publish needs a new number/);
  one({ tags: ['v1.0', 'v1.3'] }, /1\.1 doesn't come after the last release, 1\.3/);
  one({ version: 'aaaaaaaaaaaa' }, /RELEASES\.md: 1\.1 says version 720f7406cc4a, the site's is aaaaaaaaaaaa/);
  one({ offline: ['version x, the files make y'] }, /^tools\/offline\.js: version x/);
  one({ releases: parseReleases(MD.replace('- A fix.', '')) }, /no notes for 1\.1/);
  one({ releases: parseReleases(MD.replace(`## 1.1 (2026-10-20, version ${W})`, '## 1.1 soon')) }, /the newest heading isn't/);
  one({ releases: [] }, /RELEASES\.md: no releases/);
  const p = problems({ ...ok, release: '1.2' });
  assert.ok(p.some(x => /the newest release is 1\.1, src\/core\/release\.js says 1\.2/.test(x)), p.join(' | '));
  assert.ok(problems({ ...ok, release: 'one' }).some(x => /"one" is not a release number/.test(x)));
});

test('release: the site’s number is x.y and is RELEASES.md’s newest', async () => {
  assert.ok(isRelease(RELEASE), RELEASE);
  const releases = parseReleases(await readFile(path.join(root, NOTES_FILE), 'utf8'));
  assert.equal(releases[0]?.release, RELEASE, `${NOTES_FILE}'s newest release is not src/core/release.js's ${RELEASE}`);
  assert.ok(releases.every(r => r.release && r.notes), 'a release with a bad heading or no notes');
});

// GitHub shows every line break in a release's text (2026-10-16: 1.0's
// notes broke mid-sentence), so the notes are joined a paragraph or list
// item per line.
test('release: notes for GitHub: one line per paragraph or list item', () => {
  const notes = 'The first\nrelease.\n\n- **One** thing,\n  wrapped.\n- Two.\n* Three\n  more.\n1. Four\n   lines.\n\n## A heading\nAfter it.';
  assert.equal(unwrap(notes), 'The first release.\n\n- **One** thing, wrapped.\n- Two.\n* Three more.\n1. Four lines.\n\n## A heading\nAfter it.');
  assert.equal(unwrap('a\r\nb'), 'a b', 'Windows line ends');
  assert.equal(unwrap(''), '');
});

// The Topple Lab (DESIGN.md "Topple Lab") had release numbers and notes
// (under "# Topple Lab") of its own until it was retired in site 11.9;
// its notes stay there, apart from the site's.
const L = 'f1d2483cac9d';
const BOTH = `${MD}\r\n${LAB_HEADING}\r\n\r\nThe lab.\r\n\r\n## 0.2 (2026-11-22, version ${V})\r\n\r\n- Tone mapping.\r\n\r\n## 0.1 (2026-11-20, version ${L})\r\n\r\n- First.\r\n`;

test('release: the lab’s releases are the ones under "# Topple Lab", the site’s the ones before', () => {
  assert.deepEqual(parseReleases(BOTH).map(x => x.release), ['1.1', '1.0'], 'the site’s');
  assert.equal(parseReleases(BOTH)[1].notes, '- Everything.', 'the site’s last notes stop at the lab’s heading');
  assert.deepEqual(parseReleases(BOTH, { lab: true }).map(x => [x.release, x.version, x.notes]), [['0.2', V, '- Tone mapping.'], ['0.1', L, '- First.']]);
  assert.deepEqual(parseReleases(MD, { lab: true }), [], 'no lab heading: no lab releases');
  assert.deepEqual(parseReleases(BOTH.replace(LAB_HEADING, '# Topple Lab notes'), { lab: true }), [], 'only the exact heading');
});


test('release: the lab’s notes stay under "# Topple Lab", 0.1 to 0.11, its last', async () => {
  const releases = parseReleases(await readFile(path.join(root, NOTES_FILE), 'utf8'), { lab: true });
  assert.equal(releases[0]?.release, '0.11');
  assert.equal(releases.length, 11);
  assert.ok(releases.every(r => r.release && r.notes), 'a lab release with a bad heading or no notes');
});

// The app's name (APP: the start of its version line, on its home page and in
// the log) is its installed name (2026-11-21).
test('release: the app’s name is its manifest’s', async () => {
  const { APP } = await import('../src/core/release.js');
  const name = async f => JSON.parse(await readFile(path.join(root, f), 'utf8')).name;
  assert.equal(APP, await name('manifest.webmanifest'));
});

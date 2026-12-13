# Notes for Claude

## Starting a session

Do this at the start of every session, before anything else, without
being asked (the developer's first message may just be "start"):

1. Load the `software-project-standards` skill.
2. Read `DESIGN.md` (decisions). In `DEV_JOURNAL.md` (reasoning, findings),
   read the "Open questions" section and the **latest "Status (start here
   next session)" entry** (or the latest entry, until there is one); read
   older entries only when a task needs them.
3. Check `git status` and that the branch matches GitHub (`git fetch`).
4. Reply with a short summary: where things stand, why we're doing the
   current work (a line or two; the developer works across days with no
   easy way to look back at past sessions), any rules that changed since
   the last session, the next step, and anything needed from the
   developer. Then wait for the go-ahead.
5. Name the session in the sidebar as `<Mon D> · <topic>` (e.g. "Oct 4 ·
   Web games kickoff"), once the developer's go-ahead makes the topic
   clear, so sessions can be told apart. Rename it if the work changes a
   lot.

## Working standards

Follow the `software-project-standards` skill if it's available. If not,
this is the short version:

1. **Debug output with every feature.** Hook it into the site's debug log
   (kept on the device; `log.html` shows it and saves it to a file with
   browser/device details).
2. **A test with every feature**, covering the normal case and at least one
   failure or edge case.
3. **One command runs the whole regression suite** with a single pass/fail
   verdict. Tests are hermetic: temp dirs only, no hardcoded paths, nothing
   left behind.
4. **Keep `DEV_JOURNAL.md` current as you go.** Record evidence, not just
   conclusions. Move open questions to "Resolved" with the evidence that
   settled them.
5. **Propose generalizable lessons** as additions to the standards skill.
   Keep project-specific ones in the journal.

## Project rules

- Keep `src/core/` free of DOM/UI code.
- Plain JavaScript ES modules, no build step.
- Nothing loaded from other sites; no ads or sign-in. The one exception
  to "no tracking": the anonymous stats counter (DESIGN.md "Stats").
- Publishing is merging to `main` (once GitHub Pages is on); only with the
  developer's OK. Work happens on branches.
- Every publish is a release (DESIGN.md "Releases"): propose its number
  (x.0 a new game, x.y fixes and changes) when asking to publish; set it
  in `src/core/release.js`, run `node tools/offline.js`, add its notes to
  `RELEASES.md` with the site's version, and `node tools/release.js` must
  say ready. After the merge: tag `vX.Y` on `main`, push the tag, and make
  the GitHub release with `node tools/release.js notes`.
- A publish that changes only the Topple Lab is a lab release (0.x) in
  the same way: `topple-lab/src/core/release.js`, notes under
  `RELEASES.md`'s "# Topple Lab", `node tools/release.js lab` must say
  ready; tag `lab-vX.Y`, and a GitHub pre-release from
  `node tools/release.js lab notes`. The site's release stays as it was.
- Topple Lab work (DESIGN.md "Topple Lab") never edits a main-site
  file: copy it into the lab first (`node tools/topple-lab.js copy
  <file>`) and change the copy. Before each lab commit,
  `node tools/topple-lab.js check` must say "main-site files changed
  since main: none".
- Once a publish is live on github.io, stop the localhost servers
  (`tools/serve.js`, the developer's and Claude's) and say so; they
  aren't needed any more and leftovers clash on ports.

## Files: repo vs. test output

| Place | Holds | Lifetime |
|---|---|---|
| `C:\Users\dpark\Documents\SW-Projects\Web-Games\` (this repo) | code, tests, docs, journal only | permanent (git) |
| `C:\Users\dpark\Documents\SW-Projects\Web-Games-testing\<date>_<topic>\` | one device test session: screenshots, logs | disposable |

- Never put test output in the repo folder. Claude's own helper scripts
  stay in its scratchpad.
- Purge: once a session's results are in `DEV_JOURNAL.md`, ask "OK to
  purge `<folder>`?"; on a yes, send the folder to the Recycle Bin (not a
  permanent delete) and note the purge in the journal.

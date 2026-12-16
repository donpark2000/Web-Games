# Design

The agreed direction for Web Games. This file records **decisions**; the
reasoning, evidence, and anything still open live in
[`DEV_JOURNAL.md`](DEV_JOURNAL.md).

*Status (2026-11-19, latest): **Topple! 11.5: each moon level looks like its name and has its own target (fuel drums that burst, glass panels and ore crystals that shatter once down, boulders that roll, oxygen tanks that fly off venting); on the map each world's start stands out (a picture with hard edges, a plaque for its sign) and each moon level has its own colour** (Q125, Q138; developer: built from the mockups "Topple Moon Levels" and "Topple Map Worlds"; see "Topple!", The moon). Earlier (2026-11-18): **Topple! 11.3: the moon's blocks left glow after a pause, as the park's; the map always opens with your scene in view** (Q133, Q134; see "Topple!", The blocks left glow, The map). Earlier the same day: **Topple! 11.2: the moon's ring keeps its speed through a turn and is always on, Space drops; each world's tutorial in three bare parts as its first level is entered; the next world closed off on the map behind a barrier that opens when the world before is won; no hint's line** (developer, trying 11.1; release 11.2; see "Topple!", The moon, A world's tutorial, The map, Worlds). Earlier (2026-11-17): **Topple!: worlds on the map and a tutorial for each world** (developer, after 11.0: a gate for each world on the road, the road broken between them, levels numbered 1-5 within a world; each world's aiming taught in a practice scene before its first scene, and again from its gate; the pad's show at every park scene removed; on `block-game`, not yet published; see "Topple!", The map, Worlds, and A world's tutorial). Earlier: **Topple!: a second world, the moon base, levels 6-10** (a lander drops the ball: hold to aim, drag to steer, let go to drop, ⇄ to turn; release 11.0; see "Topple!", The moon). Earlier the same day: **Topple!: a scene won with fewer than 3 stars has Try again for more stars on its card** (developer, trying 10.25; for release 10.26; see "Topple!", The map, Stars). Earlier (2026-11-16): **Topple!: the map is a scrolling road of its 25 scenes with the stars under each, the difficulty back on the setup screen and shown on the map to read only** (developer, after trying 10.24; for release 10.25; see "Topple!", The map, Q117). Earlier: **Topple!: Frosty Times' machine now stands in view, lobbing its three snowman heads** (on `block-game`, not yet published; the developer saw heads floating by with no machine). Earlier: **Topple!: the Hardest movers that looked like big balls changed: Cactus Canyon's tumbleweed is a tumbling cowboy hat, Frosty Times' snowball a rolling snowman's head with a top hat** (developer, after the tablet; on `block-game`, not yet published). Earlier: **Topple!: the things not to hit are dropped** (developer, after the tablet: a hit costing a heart "seems too much", the ring "looks like an obstacle ... can hide targets", then "maybe not ... I'm ok to drop them": nothing of them is left, scenes 2 and 4 of Hardest are the spread-out structures alone; on `block-game`, not yet published; see "Topple!", Things not to hit: dropped). Earlier: **Topple! Hardest in Star Light: a paper lantern
swinging on its chain, a sled sliding by on the snow, a star falling at a
slant (a ball can pass between its points), each once in scenes 1, 3, 5; 2
and 4 spread out, with a telescope not to hit** (on `block-game`, for
release 10.19 with Cactus Canyon's: all five levels' Hardest are built; see
"Topple!", Hardest's scenes). Earlier the same day: **Topple! Hardest in Cactus Canyon: tumbleweeds
rolling across (a ball can pass between the spokes), a mine cart on its
rails, a vulture diving in, each once in scenes 1, 3, 5; 2 and 4 spread
out, with a clay pot not to hit** (on `block-game`, for release 10.19; see
"Topple!", Hardest's scenes). Earlier: **Topple! Hardest: a thing not to hit in scenes
2 and 4 of the park, the building site and Frosty Times (a bird's nest, a
window pane, a lantern): a red slashed ring over it, a line in the setup
notice, and a hit turns the ball into a heart that pops, a ❤️ breaks and the
scene is lost** (on `block-game`, for release 10.14; see "Topple!", Things
not to hit). Earlier the same day: **Topple!: a block off the screen as it's
held judged by its own corners, as it's turned** (not a box round it; on
`block-game`, for release 10.13; see "Topple!", Q107). Earlier the same
day: **Topple! Hardest in Frosty Times: a
snowman on skates (a ball at his head knocks his hat off), the snowball
machine (a snowball hit bursts), a giant snowflake falling (a fifth way;
a ball can pass between its arms), each once in scenes 1, 3, 5, crossing
where they go through neither the rock nor the pine; 2 and 4 spread
out** (on `block-game`, for release 10.12; see "Topple!", Hardest's
scenes). Earlier the same day: **Topple! Hardest at the building site:
scenes 1, 3, 5 a crane's load moving in the way (slide, swing, stream or
a new drop, each scene its own), 2 and 4 spread out** (on `block-game`,
for release 10.10; see "Topple!", Hardest's scenes). 2026-11-13: **Topple!: the glow by about 8 s after a
throw, moving or not; a notice in the middle while a scene is set up**
(on `block-game`, for release 10.8; see "Topple!"). Earlier the same day:
**Topple!: a block knocked further out than
any throw reaches, or off the screen as it's held, counts as down**. Earlier
the same day: **Topple!: Start again asks one question,
from play and the map: this scene, the level from scene 1, or the whole
game**; New scenes from scene 1 dropped; **the blocks left glow after 4
s** (was 6) (on `block-game`, for release 10.7; see "Topple!"). Earlier the same day: **the 3D games keep to real time on a slow
device, and draw lighter there** (the physics may use half of each frame;
a slow device steps down to a light drawing, then a lightest; see "3D
games", Drawing lighter); **Topple!: Hardest has Harder's dots for now;
the blocks left glow after a pause** (for release 10.6; see "Topple!").
Earlier the same day: a speed test on the log page (10.5). 2026-11-12:
**Topple!: How hard? Normal (the game as it was), Harder (half the
dots), Hardest (those for a scene's first ball only)** (release 10.4;
see "Topple!"). Earlier the
same day: **Topple!: a scene won shows "Cleared!" at
once, its card once the blocks are calm; levels 2-5 deal their scenes
from eight structures each; a done level played again has new scenes**
(release 10.3; see "Topple!"). Earlier the same day: **Topple!: a level on the map starts it
(no Level screen); Start over from level 1; a post leaning past 30°
counts as down** (release 10.2). Earlier the same day:
Star Light, level 5 (10.1); levels 2-4, the map and the animals taking
fright (10.0). 2026-11-11: **the 3D games' home pictures are stills
from the games** (motion lines, Topple!'s tower falling, the dice cup
over the tray; see "3D games", Home pictures), with Topple!'s 2026-11-10/11
changes below, for release 9.3. 2026-11-10: **Topple!: a throw starts only on the
drag pad; a press elsewhere makes it pulse** (on `block-game`, not yet
published; see "Topple!"). Earlier the same day: **Topple!: the drag pad and its show
every scene; one view (the side view dropped); no backboards in level 1;
a post down only while it lies** (on `block-game`, not yet published;
see "Topple!"). Earlier: **Topple!**, the block game (knock
structures down with a slingshot in a 3D park; level 1, 5 scenes,
hearts and jewels), built from the Block Game Mockup v8 on `block-game`,
for release 9.0 (see "Topple!"). 2026-11-09: **Tin Can Alley: the view from behind
fitted to each lot of cans** (release 8.1; see "Tin Can Alley"). Earlier the same day: **Tin Can Alley** (knock the cans off a
fairground stall's shelf, 3D) published as release 8.0 (see "Tin Can Alley"); agreed from mockup v4
earlier the same day. 2026-11-08: **the 2D Five Dice retired**, Five Dice 3D
the only one (release 7.6, published; see "Five Dice" and "3D games").
Earlier the same day: **Five Dice 3D: no double-tap zoom on the tray**
(release 7.5). Earlier the same day: **Five Dice 3D: a full house shows
its smaller number first** (release 7.4; see "3D games"). Earlier
the same day: **Five Dice 3D: the rolled dice go into
order in one step** (release 7.3; see "3D games"). Earlier the
same day: **Five Dice 3D: Roll off the tray (over
it, or beside it on an upright phone), the dice centred along the front
and in order, smallest to highest; new turn-line words** (release 7.2;
see "3D games"). Earlier the same day: the dice line up and show the
score (7.1). 2026-11-07: **Five Dice 3D built** from the agreed
tray and play screen mockups, with three.js in the repo, and published
(release 7.0; see "3D games"). Earlier the same day: **3D games** started:
Five Dice 3D's dice
tray agreed from mockup v2 (a cup that pours the dice, kept dice moved
to the back), and its whole play screen from play screen mockups v1-v2,
with a dice colour choice on setup. 2026-10-29: **the game's name on every play screen**,
at the top centre; **Matching cards 6×6, Five Dice and Laser Lab fit a
sideways phone** (release 6.3; see "Sideways screens"). Earlier the same
day: **sideways screens in every game**: each
play screen in three columns when that gives a bigger board (release
6.2). Earlier the same day: the same on Reversi,
and the home page with more games a row (release 6.1, liked on the phone
and tablet).
2026-10-25: **Reversi** built from mockup v1 with the
discs seen at an angle (sample C), in 👥 Two players after Dots and
Boxes (release 6.0; see "Reversi"). 2026-10-24: **Bridges** (the Hashi puzzle) built from
mockup v1 with Give up added, in 👤 One player, Small preselected
(release 5.0; see "Bridges"). Earlier the same day: Bridges designed
(mockup v1 liked); the physics idea dropped. Earlier: Dots and Boxes: the Easy robot always
takes every box it can (release 4.2, published). Earlier: the robot's latest turn stays
marked until the person draws (release 4.1, published). Earlier the same
day: **Dots and Boxes**, a new game for the kids (two players, or
against the robot), agreed from mockups v1-v2, built and published
(release 4.0; see "Dots and Boxes"). 2026-10-23: Laser Lab boosters (bombs
that point; releases 3.9-3.10) and a fresh start after the home page, a
restart or a new version (3.11), published. Earlier: Laser Lab: a gem pops big at once as
its beam lights it, and only once (release 3.8, published). Earlier: a tap with the other piece
picked swaps it, a gem lights as its last beam line starts, and a double
tap on a piece no longer zooms (nor on Colour Sudoku's redrawn squares)
(release 3.7, published). Earlier 2026-10-23: Laser Lab's end says pieces and coins, yours and
the best way's, with **See best**; its setup words are the developer's;
**no zooming in** on any game page (release 3.5; 3.6: no double-tap
zoom anywhere on the page, a zoomed page can be pinched back out, gems
light as the beam reaches them, no "the best ✓"). 2026-10-22: a new grown-ups' puzzle, **Laser Lab** (called
Mirror Light until 2026-10-22; buy mirrors and splitters so a laser's
beam reaches every gem), built from mockup v7 on the branch
`light-puzzle` (see "Laser Lab"), to try on the phone once published
(release 3.0). Release 2.1 live. 2026-10-19: **Colour
Sudoku** built from mockup v3.1 and published (releases 2.0, 2.1; see
below). Earlier: Colour Sudoku designed
(mockups v1-v3.1). Find the Stars: no Same size after a 10 x 10 win
(published, release 1.3). Earlier 2026-10-19: a puzzle counts as used as it
starts (only Try again plays one again), and the puzzles are shuffled
once into a new order (published, release 1.2). 2026-10-18: Find the Stars: Give up asks how, and **Show me
how** walks through the rest a step at a time; the spotlight fades only
the squares' colour and lifts the lit ones; hint ✕s have a thicker black
edge (published 2026-10-18, release 1.1). 2026-10-15, later: Find the Stars: a look where there's known
to be no star costs nothing, and the last hint's words stay in the bar,
greyed; hints take their own step, with white hint ✕s (published
2026-10-15). Earlier 2026-10-15: every game carries on where it was left, and the
installed app's icon goes back to the game left (published
2026-10-15). 2026-10-14: Hidden Faces renamed **Find the Stars** (one white
star hides, no faces), bigger ✕s, no wait on a double tap, the end in
the hint bar; the 🏠 one size (80 px) in every game, drawn by the site;
Nim's and Matching's setup pictures fixed (published 2026-10-14).
2026-10-13: Hidden Faces, a logic puzzle for the developer (not the
kids), agreed from mockup v2, built and published, in a third home-page
group; Undo takes back a wrong look. Until then (2026-10-11): all nine games published, the home page grouped
by players. The offline app ("Let's Play!", happy bear icon) published
2026-10-10; a version line on the home page and no counts sent offline
published 2026-10-11, and the app checked on an iPhone and an Android
tablet. Stats (GoatCounter, "Stats" in every footer) published
2026-10-10. Follow Me added 2026-10-09 (the same day: no ding for a
right order, Easy at Hard's starting pace, a 3 s pause before the robot's
next order, a "Game over" banner; all published). Nim added 2026-10-08 (checked by the developer on the live
site). Sound published 2026-10-09 (heard by the developer). Face names
published 2026-10-09.*

## Goal

Simple web games for the developer's grandkids, all reached from one home
page. So far:

- **Tic-tac-toe**
- **Matching cards** (turn cards over two at a time to find the pairs)
- **Connect Four** (drop pieces into columns; 4 in a row wins)
- **Count to 9** (turn over numbered cards in order, 1 to 9)
- **Snakes and Ladders** (roll the die, climb ladders, slide down snakes)
- **Five Dice 3D** (2026-11-07; Five Dice, Yahtzee-style: roll five dice
  up to 3 times, fill the boxes, with its dice in a 3D tray, poured from
  a cup; see "3D games"; the 2D **Five Dice** retired 2026-11-08)
- **Nim** (take matches from one row; whoever takes the last one wins)
- **Dots and Boxes** (2026-10-24; draw lines between dots, close a box
  to win it and go again)
- **Reversi** (2026-10-25; trap the other colour's discs to flip them;
  most discs wins)
- **Rock paper scissors** (against the robot)
- **Follow Me** (repeat the robot's order of faces, Simon-style)
- **Bridges** (2026-10-24; the Hashi puzzle: join numbered islands with
  bridges; Small for the kids, Medium and Large for grown-ups)

And one for the developer (2026-10-13: "I wanted it for me"):

- **Find the Stars** (called Hidden Faces until 2026-10-14; a logic
  puzzle: one star per row, column and colour, none touching)
- **Colour Sudoku** (2026-10-19; a Sudoku whose squares are also split
  into nine coloured shapes, each holding 1-9 once)
- **Laser Lab** (2026-10-22; buy mirrors and splitters so a laser's beam
  reaches every gem, for as little as you can)

## Players

- **Ages 5-7** (early readers): mostly pictures, a few short words.
  Cheerful feedback on a win; losing is gentle.
- **Tablets and phones first** (iPad, Android, iPhone): touch only, big
  tap targets, works upright and sideways. A computer works too.

## Platform

- **A static web site on GitHub Pages**, from the public repo
  `donpark2000/Web-Games`. Nothing to install; the kids open a link.
  **Installing is optional**, for play with no connection (see "Offline
  app").
- **Plain JavaScript (ES modules), no build step.** What's in the repo is
  what's served. Tests run under Node.
- **Works in Safari** (iPad, iPhone) as well as Chrome and Edge.
- **No ads, no sign-in, nothing loaded from other sites** (no web fonts,
  no outside scripts). **One anonymous counter** for the site's stats (see
  "Stats"; developer, 2026-10-10: until then "no tracking").

## Licence

GPL-3.0 (developer, 2026-10-04), same as GP-200 Patch Manager Web.

## Structure

- **One home page** with a big picture button per game, so a third game
  is just another button. **Grouped by who can play** (developer,
  2026-10-04): **👥 Two players** first (a game with a two-player choice,
  the second player a person or the robot: tic-tac-toe, matching cards,
  Connect Four, Count to 9, Snakes and Ladders, Five Dice, Five Dice 3D,
  Nim, Dots and Boxes, Reversi), then **👤 One player** (no way to play
  another person: rock paper scissors, Follow Me, Tin Can Alley, Bridges), then **🧩 Puzzles for
  grown-ups** (Find the Stars, Colour Sudoku, Laser Lab; developer, 2026-10-13: one
  site, kept apart). Each game in one group only (developer, 2026-10-24,
  of Bridges, for the kids and grown-ups alike: "I do not want to list
  the same game twice"); a group's only game is one column wide, centred.
- **A 🏠 button top-left on every game screen** (setup and play), back to
  the home page to change games, **80 px in every game** (developer,
  2026-10-14: it changed size a lot from game to game; the bigger sizes
  of tic-tac-toe and matching cards were the ones liked; from 2026-10-04
  until then it was one of the game's grid squares). **The house is drawn
  by the site**, not the 🏠 emoji: Chrome on a Linux VM with no colour
  emoji font drew a purple building (developer, 2026-10-14).
- **Every play screen fits the screen with no scrolling**, footer
  included (developer, 2026-10-04, on an iPhone 16): the grid squares
  shrink as far as needed (tic-tac-toe down to 56 px,
  Connect Four holes to 30 px, matching cards and Count to 9 cards to
  56 px; below that the
  page scrolls). Big screens keep big pieces. The setup screens scroll.
- **No zooming in on the game pages** (developer, 2026-10-23: the board
  "seems to zoom in", from a two-finger touch by accident; release 3.5):
  `src/ui/nozoom.js` cancels Safari's gesture events and any touch move
  with two fingers or more (iOS ignores the viewport's
  `user-scalable=no`), **only while the page is at its normal size**: a
  page zoomed in somehow can always be pinched back out (3.6; with 3.5
  the iPhone still zoomed, and the developer pinched it back out). **No
  double-tap zoom anywhere on the page** (3.6: touch-action
  manipulation on the whole page; until then only the boards). The
  boards also cancel each touch's end (iOS still zooms on a quick double
  tap otherwise), **caught where the touch's element can't have been
  redrawn** (3.7: a tap on a Laser Lab piece redrew it, its touch's end
  reached nothing, and a double tap zoomed): a Laser Lab square's
  picture takes no touches and its shop's buttons are kept; Colour
  Sudoku, which redraws its squares and digits on a tap, catches the end
  on the touched element itself. One
  finger still scrolls. The home page and log.html keep zoom. Logged
  ("zoom"): each pinch blocked or that couldn't be cancelled, and every
  change of zoom with the touches just before it and whether the element
  touched had been redrawn.
- **A small footer on every page:** "© 2026 Donald Parker · Free software
  under the GPL-3.0 · Source code · Stats" (links to the GitHub repo and
  the stats; developer, 2026-10-04, "Stats" 2026-10-10). **At the bottom of the screen** when the page is shorter
  than the screen, under everything when it's longer; "Source code"
  **opens in a new tab**, so the game stays open (developer, 2026-10-04).
  Little space around it (16 px above, 12 px below the page), so the play
  screens fit a phone.
- **Shared styles**: `css/site.css` (every page), `css/game.css` (the
  game screens' setup panels, including the three-way "Who's playing?"
  and the two-choice "How hard?" / "How long?", turn line, buttons),
  `css/cards.css` (the
  flipping cards of matching cards and Count to 9), then each game's own.
- **Game rules kept apart from the screen code**: rules in `src/core/`
  (no DOM or UI code, unit-tested in Node), screens in `src/ui/`.
- **A debug log** (standards §1), **never on the game screens**
  (developer, 2026-10-07). Every page logs all the time; the lines are
  kept on the device (the browser's localStorage, the newest 3000 lines,
  each page's under a heading with the date, time and screen size) and
  never sent anywhere. **`log.html`** shows them, with **Save log** (a
  file with browser and device details), **Copy** and **Clear** (asks
  first). **Reached by its address, or by tapping the home page's version
  line** ("sort of hidden": it looks like plain text; developer,
  2026-10-11: the installed app has no address bar). (Until 2026-10-07: a
  panel on screen with `?dev`; until 2026-10-11 nothing linked to it.)
- **A speed test on `log.html`** (Q99, 2026-11-13: measure what the 3D
  games' drawing costs on a slow device before cutting it): **Speed
  test** draws Topple!'s building site, its park and Tin Can Alley's
  stall still, 19 ways (as now, then one cut at a time: fewer pixels, no
  antialiasing, simpler or no shadows, plain surfaces, no reflections,
  plain sky, no far trees; then all of them), 1 s, then 4 s of frames
  counted, each on a new canvas let go of after it; about 3 minutes. Each
  run's frame rate, median and worst frame, draw-call time, draw calls
  and triangles go in the log as they come (`src/core/speedtest.js`,
  `src/ui/speedtest.js`). A device faster than its screen's frame rate
  shows that rate for every run: the test tells the cuts apart only on a
  slow one. Its cuts are the games' own (`src/ui/drawcuts.js`), so what
  a game cuts on a slow device is what the test measured (see "3D games",
  Drawing lighter).

## Sideways screens

A tablet or phone held sideways (developer, 2026-10-29: on the Android
tablet "Boards are quite a bit smaller and there is a lot of unused
space beside the game board"; journal Q44, "Landscape: measured; three
columns proposed"). Tried first on Reversi and the home page (release
6.1; developer: "publish one game, let me test the new layout and the
responsiveness to orientation"), then **every game** (release 6.2;
developer, after 6.1 on the phone and tablet: "The new layout option is
great and the responsiveness to changing layout when I turn the device
is great ... I don't feel we need to go just one game at a time").

- **A play screen's wide layout:** on a screen wider than tall, three
  columns: the 🏠 at the top and the 🔊 at the bottom on the left, the
  board in the middle at the screen's full height, and on the right the
  turn line, the scorecards, the buttons and the footer at its foot
  (300 px wide; 340 px on a screen at least 600 px tall). From the
  [Landscape Layout Mockup](https://claude.ai/artifact/KL1NyspH9Zgd7Th4PdKq2m)
  (private Claude artifact, version 1). A 🏠 at the top of the right
  column didn't fit a sideways phone (the column needed 342 px of 316).
  The right column is slimmer than one column's pieces: 8 px under each
  piece, a 48 px turn line with 44 px faces, the footer's lines closer
  (6.2: Nim, Dots and Boxes, Bridges and Find the Stars were 4-6 px too
  tall for a sideways phone). A board at its biggest leaves room: the
  play screen sits in the middle of the screen's height.
- **The middle column** is each game's `.stage`: its board's wrapper
  (`.boardwrap stage`), or a `stage stack` wrapping the board, which
  upright is `display: contents` so nothing changes there. A stack can
  hold what belongs with the board: **Five Dice** the dice and Roll
  standing in a column beside the score sheet, a picked-up die lifted
  sideways, away from the sheet (6.3, option B of the
  [Sideways Phone Fixes](https://claude.ai/artifact/VodMXAPmjzrVMp9H26Tqka)
  mockup, version 1; until then the dice row over the sheet, too tall
  for a sideways phone; the dice 1.3 rows tall, the sheet at least
  240 px wide, the column at most 600 px), **Rock paper scissors**
  the cards over the picks (at most 640 px), **Follow Me** the pads over
  the row of dots. **Nim**'s Take button, **Snakes and Ladders**' die
  (at most 64 px) and the puzzles' status, hint bar and tools go in the
  right column, except **Laser Lab**'s shop: its two buttons stand
  in a column of their own between the board and the right column, each
  its picture over its words (70 px wide, 12 px gaps between the
  columns), and its tools (6 px less padding) and hint words (14 px) are
  a little smaller (6.3; in 6.2 its right column was about 70 px too tall
  for a sideways phone). **Tic-tac-toe**'s scoreboard faces are 60 px there (sized
  from the squares, the column grew as tall as the board); **matching
  cards**' "Games won" has no names there (on two lines it was too
  tall). Wide, a game's biggest board or pieces go up to 1.5 times one
  column's biggest, and **matching cards** may be as small as 40 px
  (one column keeps 56; 6.3: a 6×6 grid on a sideways phone fits wide
  with 43 px cards, where one column had 40 px cards and scrolled); its
  setup screen greys only the sizes that fit neither way (6.2 greyed
  every size on a sideways phone: only one column was sized). The
  puzzles fit their tools' and turn line's words for each layout (6.3:
  fitted once per screen width, the wide layout kept one column's
  sizes, and Bridges' and Find the Stars' tools had words cut).
- **The game's name on every play screen** (developer, 2026-10-29:
  "once you are playing a game, the name of the game is not visible
  anywhere"; journal Q45), the setup screen's heading, in small muted
  capitals (13 px) **at the top centre of the screen**, both ways (not
  under the 🏠, which "seems to imply that it is related to the home
  icon"). Upright, in the 🏠's row over the turn line, across the whole
  row so it is centred on the screen; the row stays the 🏠's 80 px, so it
  costs no board anything (Snakes and Ladders' row, three lines of words
  beside its die, is 85 px, its board limited by the width). Sideways,
  over the middle column, the board moved down 18 px (`--gname-room`):
  most boards 18 px smaller on a sideways phone (e.g. Reversi 310 → 297
  px at 780 × 340), none where the board is limited by the width
  (Connect Four, Nim, Rock paper scissors, Laser Lab).
- **The bigger board wins:** the play screen is fitted both ways
  (`fitEitherWay` in `src/ui/fit.js`, `pickLayout` in
  `src/core/fit.js`) and keeps the layout with the bigger board. **Wide
  only when it fits** (6.2: Five Dice on a sideways phone fitted neither
  way, and wide was wider than the screen); then over one column that
  scrolls, or with the bigger board; a tie keeps one column. So an
  upright phone or tablet looks as before. Fitted again whenever the
  screen turns or changes size.
- **Measured** (the built-in browser, release 6.2): a sideways tablet
  (1280 × 720): all 15 games wide, boards 650-780 px (Reversi 693, 350
  before; Rock paper scissors' cards 225 px each, its column 640 wide);
  a sideways phone (780 × 340): 12 wide with no scrolling, boards
  288-327 px (before, every game's smallest and every page scrolled);
  Five Dice, Colour Sudoku and Laser Lab stay one column (their right
  column is too tall, or Five Dice's sheet too wide for the room); a
  small phone sideways (667 × 375): 7 wide (tic-tac-toe, Count to 9,
  Dots and Boxes, Reversi, Follow Me, Bridges, Find the Stars), the
  rest one column. Upright (393 × 760, 800 × 1280): every game as
  before.
- **Measured again** (the built-in browser, release 6.3, the name in):
  a sideways phone (780 × 340): 14 wide with no scrolling, Matching 6×6
  (43 px cards), Five Dice (rows 34 px, dice 44) and Laser Lab 6×6 (34 px
  squares) now among them; Colour Sudoku still one column (judged fine
  by the developer). 852 × 393: all 15 wide, Five Dice rows 41 and dice
  53, Laser Lab 44 px squares. 667 × 375: 8 wide (Matching now too),
  Five Dice and Laser Lab still one column (the room beside the column,
  about 215 px, is too narrow for them). 1280 × 720: all 15 wide, boards
  650-782 px (most 17-20 px smaller for the name). Upright: every board
  as in 6.2.
- **The home page,** on a screen wider than tall and at least 700 px
  wide: the game buttons 220 px wide, as many a row as fit, the rows
  centred (developer: "a horizontal homepage option with more games per
  row"): 3 a row on a sideways phone, 5 and 4 on a sideways tablet.
- **The setup screens** scroll in one column, as before.
- Logged: each fit's layout and both ways' sizes (`fit`, e.g.
  `"layout":"wide","tall":30,"wide":47`; Five Dice's with its die, Laser
  Lab's with its shop's width, `shopW`); the puzzles' word fits with the
  layout they were made for (`tools fit`, `turn line fit`: `"for":"780/wide"`);
  Matching's greyed sizes with the wide room estimated
  (`sizes greyed`, `wideArea`); the home page's games in its
  first row with its scroll room (`perRow`).

## The games (first version)

### Tic-tac-toe

Agreed 2026-10-04 from mockups v1-v2 (journal). The mockups are private
Claude artifacts: [Tic-Tac-Toe Mockup](https://claude.ai/artifact/Y4LgG7JDqk9KBzH3wngEWY)
(version 2) and [Tic-Tac-Toe Faces](https://claude.ai/artifact/DizY1LaW5xgCiXzBbfWxaa).

- **Faces instead of X and O.** Each player picks a face; it fills the
  squares they take. **Drawn faces** (our own SVG, not emoji): bear, cat,
  dog, bunny, fox, panda, pig, frog, lion, mouse, monkey, chick,
  grandma, grandpa, plus the robot (computer only), each with a fixed
  name (see "Face names"; girl and boy dropped 2026-10-09). Each has a
  **normal**, a **winner** and an **"aww"** version (worried eyebrows, a
  small frown, no tears; added 2026-10-04, developer). The winner's
  squares and the "wins!" line show the winner version.
  Emoji were dropped: no smiling version for most animals, and they look
  different on each device.
- **Setup screen** ("New game"): "Who's playing?" first: **Me and the
  robot** (the robot is preselected) or **Two players**. Then the face
  pickers: against the robot only your own (no player 2 panel; developer,
  2026-10-04). **Both players can never have the same face** (the other
  player's face is greyed out). Then **who goes first**: take turns,
  winner goes first, or loser goes first. After a tie, the other player
  starts next. Player 1 (the child, against the robot) starts the first
  round. "Play!" stays greyed, with the reason, until the faces are
  picked.
- **Game screen**, top to bottom: whose turn it is ("<face>'s turn"; the
  robot "is thinking..." for 0.8 s), the grid, a **scoreboard** (a dark,
  flat strip, unlike the grid; wins per face, ties in the middle; outlines
  whose turn it is; one grid square of space above it, and its faces as
  big as on the grid, developer 2026-10-04), then the buttons **Play again** (same faces, grid
  cleared; mid-round it restarts the round unscored) and **New game**
  (back to setup, last picks kept). Scores start at 0-0 on Play!.
- **Each player's squares are tinted** their colour (orange / blue).
- **Scorecard cheer at the end of a round** (from matching cards,
  developer 2026-10-04): the winner's scorecard face shows its winner
  version, grows (1.4x; the faces are already big) and wiggles; the
  loser's shows its "aww" version; a tie: both cheer. The growing and
  wiggling lasts about 2.8 s; the **smiling and "aww" faces stay until
  the next round** (Play again or New game) (2026-10-04: the developer
  didn't see the aww face when it lasted only 2.8 s).
- **Win:** the squares that didn't win are blurred out; the 3 winning
  squares are highlighted and show the winner face. A tie dims the grid:
  "It's a tie!".
- **The robot is beatable** ("not too aggressive"): one level; takes a
  win 75% of the time, blocks 55%, likes the centre, otherwise random.
  Tunable.
- The rules are written so that a networked mode (each player on their
  own device) could be added later without rewriting them (journal, Q1;
  that mode was dropped 2026-10-04: GitHub Pages can't pass moves
  between devices).

### Matching cards

Agreed 2026-10-04 from mockup v1 (journal):
[Matching Cards Mockup](https://claude.ai/artifact/HNSrgzfwREctAqTTJZ7t4A)
(private Claude artifact, version 3).

- **Cards face down in a grid**, all with the same back (a yellow star on
  teal-blue dots). Each turn a player turns over two. A match stays face
  up, tinted the finder's colour, and scores a pair ("A match!", 0.6 s);
  a mismatch shows "Not a match" for 1.5 s, then turns back. **The turn
  passes either way.** The round ends when the last pair is found.
- **Setup screen** like tic-tac-toe's: **Just me** or **Two players**
  (no robot for now), face pickers (two players never share a face),
  **How many cards?** (3x4, **4x4 default**, 4x5, 4x6, 5x6, 6x6; sizes
  whose cards would be under 56 px on the screen are greyed, with a
  note; on a screen wider than tall only those that don't fit the wide
  layout either, with cards of 40 px: see "Sideways screens"), who goes first (two players only; same three choices).
- **Pictures: the drawn faces** (the 15, robot included) less the
  players' picks; when a grid needs more pairs than that, some faces
  appear 4 times. No timer.
- **Play screen**: 🏠, the turn line, the grid (sized so the whole page fits the screen,
  turned sideways when that gives bigger cards; grids too big for that
  with cards of at least 56 px keep bigger cards and the page scrolls),
  then **two scorecards**: **This game** (dark
  strip, pairs per player, outlines whose turn it is) and **Games won**
  (light, smaller; wins and ties; reset on New game). Then Play again /
  New game, as in tic-tac-toe.
- **Just me**: "Find the pairs!"; the first card shows pairs found of
  the total and turns taken; the second shows the **best** (fewest
  turns) for that grid size; the end says "All found in N turns!".
- **Cheers on the scorecard**: on each pair, the finder's face shows its
  winner version, grows to 1.35x and wiggles; at the end the winner's
  (both for a tie) grows to 1.8x for about 3 s and the loser's shows its
  "aww" version; those smiling and "aww" faces stay until the next round,
  as in tic-tac-toe.
  The turn line says "<face> wins!" / "It's a tie!".
- The developer's own photos (family, pets) may come later.

### Connect Four

Agreed 2026-10-04 (journal, "Connect Four built"): Claude's proposal,
accepted as is ("Sounds good"); no mockup, since the setup, faces and
scoreboard are tic-tac-toe's (the developer).

- **Everything but the board is tic-tac-toe's**: the setup screen (Me and
  the robot / Two players, face pickers, who goes first), the turn line,
  the dark scoreboard with ties, the end-of-round scorecard cheer and
  "aww" face, Play again / New game, the robot "is thinking..." 0.8 s.
- **The board: 7 columns by 6 rows**, a yellow frame with round holes.
  Each player's pieces are discs showing their face, tinted their colour
  (orange / blue). **Tap anywhere in a column**: the piece falls to the
  lowest empty hole (a short falling animation with a small bounce).
  A full column can't be tapped.
- **4 in a row wins**: across, down or diagonal. The winning pieces (all
  of them, if one move makes two lines) are ringed, grow a little, show
  the winner face and wiggle; the rest are blurred out, as in
  tic-tac-toe. A full board with no 4 is a tie: the board dims.
- **Sized to the screen**: the board is the page width (at most 520 px),
  smaller when needed so the whole page fits the screen.
- **Against the robot**, the setup screen has no player 2 panel, as in
  tic-tac-toe.
- **The robot is beatable**, like tic-tac-toe's: takes a win 75% of the
  time, blocks 55%, half the time avoids a column that would let the
  other player win on top of it, otherwise plays at random, leaning
  towards the middle columns. Tunable (`ROBOT_TUNING`).

### Count to 9

The developer's own game, agreed 2026-10-04 (journal, "Count to 9: the
developer's game"); no mockup (the screens are matching cards' with
numbered cards).

- **9 cards face down in a 3x3 grid**, numbered 1 to 9 in a random order,
  with matching cards' back. A player turns cards over one at a time: as
  long as each is the next number, they keep going. A wrong number
  **flashes red for 1.5 s** ("Oops!"), turns back, and the turn passes.
- **Two levels** ("How hard?"): **⭐ Easy** ("Numbers stay up"): the
  numbers already counted stay face up and the next player carries on
  from the next number (the count is shared). **⭐⭐⭐ Hard** ("A miss: back
  to 1"): a miss turns every card back and the next player starts at 1.
  Easy is preselected.
- **Whoever turns over the 9 wins**, in either level. No ties.
- **Who's playing?**: **Just me**, **Me and the robot** (preselected) or
  **Two players**; face pickers (player 2's only for two players), who
  goes first (not alone), as in the other games.
- **Cards**: a big number with that many dots under it, laid out like a
  die (for a child not sure of 7 vs 8). Counted cards are tinted the
  colour of whoever counted them.
- **Turn line**: "<face> <name>, find <n>" (alone: "Find <n>"); the robot "is
  thinking..." 0.8 s before each card it turns over.
- **Scoreboard** (dark strip): games won per player. **Just me**: the
  turns this round and the best (fewest turns) per level, with a 🏆;
  the end says "1 to 9 in N turns!". The end-of-round scorecard cheer and
  "aww" face, Play again / New game and the 🏠 as in the other
  games; the page fits the screen with no scrolling.
- **The robot never peeks**: it only knows cards it has seen turned over,
  each remembered with a **40% chance in easy, 30% in hard**
  (`ROBOT_TUNING.remember`, tunable; was 60% in both, too strong,
  "especially in hard mode", developer 2026-10-04).
  It takes the next number when it remembers where it is, otherwise it
  guesses among the face-down cards it doesn't remember.
- Later, maybe: a "How many cards?" choice (count to 6, 9, 12 or 16).

### Snakes and Ladders

Agreed 2026-10-05 from mockup v3 (journal):
[Snakes and Ladders Mockup](https://claude.ai/artifact/6zYeLSTePYJ2A295izWTM5)
(private Claude artifact, version 4). Board size 6 x 6: Claude's
recommendation, left to Claude ("Perfect. Please build the game").

- **Everything but the board and die is Connect Four's**: the setup
  screen (Me and the robot / Two players, face pickers, who goes first),
  the dark scoreboard (games won; no ties), the end-of-round scorecard
  cheer and "aww" face, Play again (a new board; mid-round not scored) /
  New game, 🏠, footer, debug log.
- **Board: 6 x 6, squares 1 to 36** winding back and forth from the
  bottom left; 36 (top left) has a 🏆. Drawn wooden ladders and friendly
  green snakes. Both pieces start on 1. Pieces are the players' faces,
  ringed in their colour; two on one square sit side by side.
- **A new board every game**, made by rules: 4 ladders and 4 snakes; never
  on 1 or 36; each moves you at least 5 squares and spans 1 or 2 rows,
  never more columns sideways than rows; no square used twice; no snake in
  the last row; none crossing; the snakes together take away 60-90% of
  what the ladders give (the developer: snakes looked longer than
  ladders). `BOARD_RULES` in `src/core/snakes-ladders.js`.
- **Top row: 🏠, the words, the die.** The die waits as a 3D cube (no face
  toward you) outlined in the colour of whose turn it is; tap it to roll.
  It tumbles, then shows one flat face, a dot going with each hop, until
  the turn is over (the developer: a face on the die didn't look like a
  die).
- **A turn:** "<face> rolled 4", the piece hops one square per dot; on a
  ladder's foot "Up the ladder!" and it climbs (happy face, normal at the
  top); on a snake's head "Wheee! Down the snake." and it slides along the
  snake ("aww" face until that player's next turn). The robot "is
  thinking..." 0.8 s and rolls by itself.
- **Exact roll to finish:** extra dots hop back from 36 ("Too many! Back
  5"). Whoever lands on 36 wins.
- **Sized to the screen:** the squares are the biggest that let the page
  fit with no scrolling (56 px on an iPhone 16, at most 520 px of board);
  the die is one square, at least 48 px.

### Five Dice

Yahtzee-style, agreed 2026-10-06 from mockup v5 (journal):
[Five Dice Mockup](https://claude.ai/artifact/JJKuS2fc4kpTo7YDdDDWKk)
(private Claude artifact, version 5). Not called "Yahtzee" (Hasbro's
trademark); "Five Dice" agreed by the developer (2026-10-06).

**Retired 2026-11-08** (Q58, Q59; developer: "removing access to the 2D
version is fine for now ... if it becomes one, we could revisit the
approach or just restore the 2D version"): **Five Dice 3D** (see "3D
games") is the only one. Its rules, robot, setup, sheet and scoreboard
are this game's, as below; only the flat row of dice and its fit went
(`five-dice.html`, `src/ui/five-dice.js`; kept in tag `v7.5` to restore).

- **Setup:** Count to 9's **Who's playing?** (Just me / Me and the robot,
  preselected / Two players) and face pickers, then **How long?**: 🎲
  **Short** (7 boxes: 1s-6s and 5 the same; preselected) or 🎲🎲🎲
  **Long** (all 13 boxes plus the bonus). **No "Who goes first?"**
  (developer: not relevant to a dice game): players take turns starting
  each game, player 1 the first.
- **Play screen**, top to bottom: 🏠 and the words; five dice and a
  yellow **Roll** button (three dots: rolls left); the score sheet; the
  dark scoreboard (points this game, games won; "Short"/"Long"; Just me:
  points and the best per length 🏆); Play again / New game. Sized so
  the page fits the screen (rows and dice grow together; 40 px rows and
  48 px dice on an iPhone 16).
- **One score card at a time** (developer, 2026-10-07: on a phone the
  long game's two columns were small, and which was whose was confusing):
  during a game the sheet shows only the card of whose turn it is, the
  robot's too; it **switches when the turn passes** (after the 3 s Undo),
  so the next player sees their own card before rolling. **When the game
  is over, both cards side by side.** The player's face, on their colour,
  heads each column; during a long game, **one face across the sheet**
  instead of one per panel (developer, 2026-10-07: both halves are one
  player's, one turn). Short and long alike (developer: the same look in
  both).
- **A turn, up to 3 rolls:** the dice wait as Snakes and Ladders' cube in
  the player's colour; the first Roll rolls all five. After that, **tap a
  die to pick it up and roll it again** (it lifts, tilts, turns the
  player's colour; tap again to put it back); dice not tapped stay put
  (developer: like real dice). **Roll with none picked up lifts all five**
  and asks "Roll them all?"; a second Roll rolls them.
- **Scoring: one tap on a box** (developer: two taps were tedious). After
  a roll, each empty box in that player's column shows what it would
  score, faded. After scoring, the Roll button is **↩ Undo for 3 s** (a
  bar running out), then the turn passes. No undo for a roll (undoing
  after seeing the new dice would be a free extra roll).
- **The screen does all the adding.** Pictures, not words: a die for
  1s-6s; 3 dice (3 the same), 4 dice (4 the same), 3 + 2 dice under a roof
  (full house, 25), dice as stairs (4 in a row 30, 5 in a row 40), 5 dice
  and a star (5 the same, 50), a "?" die (anything, the total). Long: two
  panels side by side, the 1s-6s plus a **bonus** row (a bar filling to
  63, then ⭐35) on the left, the other 7 on the right; short: one panel.
  No extra 5-the-same bonuses or "joker" rules.
- **Tap a picture: a pop-up** with the picture, its name, the rule in a
  few words, an example roll and its score, and on your turn "Your dice
  now: N" (the bonus: each player's 1s-6s "of 63"). **Only the ✕ closes
  it** (developer, 2026-10-06; "tap anywhere to close" dropped). Another
  picture shows that one; taps elsewhere work as usual.
- **The robot** shows what it does at a person's pace: thinks before its
  first roll, looks at each roll, **picks up the dice to roll again one at
  a time** (all five at once, as a person's "Roll them all", developer
  2026-10-06), shows its box pulsing before scoring (`ROBOT_WAIT` in
  `src/ui/five-dice.js`: 1.2 s, 1.6 s, 0.5 s per die, 0.9 s, 1.6 s,
  1.5 s). **It plays its best** (developer, 2026-10-06: to show good
  play): the most points on average over the rest of the game, worked out
  exactly (`src/core/five-dice-best.js`). Short game: worked out on the
  spot. Long game: a 1 MB file of values (`data/five-dice-long.bin`, made
  by `tools/five-dice-table.js`), loaded when a long game against the
  robot starts. Its average: 70.4 points short, 245.9 long (the published
  best, James Glenn). Against a simple player it wins about 70% short,
  93% long (journal, "Five Dice: the robot plays its best").
- 🏠, footer, end-of-game scorecard cheer and "aww" face, debug log as in
  the other games. Ties possible ("It's a tie!").

### Nim

The developer's game, agreed 2026-10-08 from mockup v1 (journal):
[Nim Mockup](https://claude.ai/artifact/3sRohn5n7h6VaGBU394722)
(private Claude artifact, version 1).

- **Three rows of drawn matchsticks: 3, 5 and 7**, centred on a wooden
  tray. On your turn take **one or more matches from one row** (the whole
  row too). **Whoever takes the last match wins** (developer; the other
  way round works too, and switching mid-game was left out: "might just
  make it more confusing").
- **Setup:** a rules panel ("Take 1 or more matches from one row. Take
  the last match to win!" under a small 3-5-7 picture); **Who's
  playing?** (Me and the robot, preselected / Two players), face pickers,
  **How hard?** (robot only; just "⭐ Easy" and "⭐⭐⭐ Hard", no line
  under them: developer, 2026-10-08, "robot doesn't know the trick" won't
  inspire anyone to play), **Who goes first?** (the usual three).
- **Taking: tap each match, then Take** (developer). A tapped match lifts
  and tilts, on the player's colour; tap again to put it back. The button
  says how many ("Take 2"), greyed until one is picked. A tap in another
  row drops the first row's picks, and the turn line says "One row at a
  time!" for 2 s. Taken matches fly off and leave their places empty; no
  row numbers or counts.
- **The end:** the last match (or matches) stays, in the winner's colour,
  and wiggles; "<face> wins!"; the scorecard cheer and "aww" face as in
  the other games. No ties. The dark scoreboard counts games won.
- **The robot** thinks 0.8 s, lifts its matches one at a time (0.45 s
  each, the rightmost first), waits 0.7 s, then takes them (`ROBOT_WAIT`
  in `src/ui/nim.js`). **⭐ Easy** ("not stupid or random", developer):
  looks one move ahead: takes the win when it can, never leaves just one
  row, otherwise any move (a child who plays sensibly wins about half the
  time). **⭐⭐⭐ Hard** (plays its best, to learn from): the
  exact method (leaves the rows' XOR at 0), Easy's move when it can't.
  From 3-5-7 whoever goes first can always win, so a child who has
  worked it out beats Hard by going first.
- **Sized to the screen:** the matches are the biggest that let the page
  fit with no scrolling (43 px on an iPhone 16, at most 64 px). 🏠,
  footer, debug log as in the other
  games.

### Dots and Boxes

The developer's game, agreed 2026-10-24 (journal, "Dots and Boxes: the
rules agreed; mockup v1"):
[Dots and Boxes Mockup](https://claude.ai/artifact/33uKDtf4RKA7pcEdVxkiya)
(private Claude artifact, version 2). **Built 2026-10-24** from the
mockup's own files (release 4.0), so the developer can try it with a
finger on the phone. Files and storage: `dots-boxes` (`dots-boxes.html`,
`src/core/dots-boxes.js`, the board's drawing `src/ui/dbboard.js`,
shared with the home page's button).

- **In 👥 Two players**: **Me and the robot** or **Two players**, face
  pickers, as Nim.
- **The rules** (developer): take turns drawing a line between two dots
  next to each other; a line that closes a box wins it, **shows the
  owner's face**, and **that player goes again**; with no box closed the
  turn passes. Most boxes wins.
- **How big?** **5×5** (preselected) or **7×7** boxes (developer). Both
  odd, so no ties.
- **A running tally under the grid** (developer): the dark strip, each
  player's face, name and boxes this game, outlining whose turn it is;
  under it the light **Games won** strip, as in matching cards.
- **Drawing a line** (Claude's suggestion, agreed): tap anywhere between
  two dots and the nearest line not yet drawn is drawn; while the finger
  is down it shows faintly and follows the finger; drawn when it lifts.
  No confirm, no Undo.
- **The robot** (Claude's suggestion, agreed): **⭐ Easy / ⭐⭐⭐ Hard**, as
  in Nim. **Both always take every box they can** (developer, after
  4.1: Easy left a box 1 time in 5, and the person who took it then had
  to open a new run for the robot, a trick the kids wouldn't see;
  release 4.2). Easy sometimes draws a box's third side; Hard never
  gives a box away while it has a safe line, and then gives away the
  fewest. No "leave the last two"
  trick (to add if Hard is too easy).
- **Who goes first?** the usual three (agreed).
- **The robot's line is shown first, then blinks** (developer, after
  v1: "useful so it is easy to know where his last move was"): it shows
  faintly for a moment, is drawn, and blinks a few times. **A person's
  line is just drawn** ("I don't think it is needed for the play. Just
  draw the line."; mockup version 2). The faint line under a finger
  held down stays, to judge on a touch screen (only seen with a finger:
  a mouse click draws at once).
- **The robot's latest turn stays marked until the person draws**
  (developer, after 4.0 on the phone: "there was one time the robot
  played and I did not notice where ... my finger was hovering over the
  screen and blocked visibility of the move"; release 4.1): every line
  of that turn (several when it won boxes and went again) has a pale
  band of its colour under it, over the boxes' fill; it goes when the
  person draws, and isn't shown at the end. The blink stays. Not in two
  players' games (both watch every move). Kept through a reload
  (`turnBy`, `turnLines` in the match).

Claude's choices in the mockup, to be judged on the phone: lines in the
player's colour (orange / blue), faint dashes where a line can go; a won box fills with the owner's light colour and
its face pops in, with a ding; the turn line says **"Another turn!"**;
the robot thinks 0.8 s (0.6 s when it goes again), shows its line
faintly, then draws it; the end: "<face> wins!", the winner's boxes
smile and wiggle, the scorecard cheer and "aww" face; Play again / New
game; the board as big as fits with no scrolling (63 px boxes at 5×5 and
46 px at 7×7 on a 393 × 760 phone; at least 30 px, below which the page
scrolls); the home page's button a 3 × 3 corner of a game under way (the
setup screen's picture). Sounds: a tick per line, a ding per box, a ping
when the turn comes back from the robot, and the end-of-round sound.

### Reversi

The developer's game, agreed 2026-10-25 (journal, "Reversi: the rules
agreed; mockup v1"): Othello's game under its old free name ("Othello"
is a trademark, as Yahtzee became Five Dice).
[Reversi Mockup](https://claude.ai/artifact/NYMiWjNSCNGvvSYtWRxTHv)
(private Claude artifact, version 3; developer: "Reversi mockup is
great"), the discs from
[Reversi Disc Samples](https://claude.ai/artifact/Dc8RZpsbdj96L8U67W4a9f)
(version 1). **Built 2026-10-25** from the mockup's files (release 6.0),
for the developer to try on the phone. Files and storage: `reversi`
(`reversi.html`, `src/core/reversi.js`, the board's drawing
`src/ui/rvboard.js`, shared with the home page's button).

Agreed with the developer:
- **In 👥 Two players**, after Dots and Boxes: **Me and the robot** or
  **Two players**, face pickers, as Dots and Boxes.
- **The rules:** put down a disc so that one or more straight lines of
  the other colour are trapped between it and one of yours; they flip.
  No such square: you pass ("No move for Teddy, so Robot goes again.").
  Neither can move: most discs wins; a tie is possible.
- **Classic black and white discs**, no faces on them (developer: "just
  classic black and white"), **drawn as 3D playing pieces** ("make the
  discs look like 3d playing pieces instead of just circles"), **seen at
  an angle** (developer, 2026-10-25: mockup v1's black disc "looks more
  like a ball than a disc"; of four samples, C: "It looks more like real
  pieces"): the top an oval with a flat face, the side a band of its own
  colour over one of the other.
- **The tally** (the dark strip): each player's face, a disc of their
  colour, the count and the name ("the tally of pieces for each player
  can show up beside their avatar"); **Games won** under it.
- **How big?** **6×6** (preselected, for the kids) / **8×8**; **How
  hard?** ⭐ Easy / ⭐⭐⭐ Hard (robot only); **Who goes first?** the usual
  three; **whoever goes first plays black** (black moves first).
- **Dots where you can play** (a person's turn only); **a finger held
  down** shows the disc faintly and spots the discs it would flip; played
  as it lifts. No confirm, no Undo.
- **The robot's disc** shows faintly, then goes down; its discs flip one
  after another; **its latest disc stays ringed until the person plays**
  (Dots and Boxes 4.1's lesson).
- **The end:** "<face> wins!" or "It's a tie!", the scorecard cheer and
  "aww" face, the winner's discs bob; Play again / New game.

Claude's choices in the mockup, to be judged on the phone:
- **The robot** (`robotMove`, `ROBOT_TUNING`): **Easy** takes a corner
  it can half the time, otherwise the move that flips the most 40% of the
  time, else any move; **Hard** looks 4 moves ahead on square weights
  (corners best, the squares next to them worst, edges good) plus its
  moves open, and plays the last 8 empty squares out exactly. Hard beat
  Easy in 40 of 40 games at both sizes; Hard's move 4 ms on average at
  6×6, 23 ms at 8×8 (slowest 290 ms) on the developer's PC.
- **The board:** green felt in a wooden rim with the four small dots; as
  big as fits with no scrolling (54 px squares at 6×6 and 41 px at 8×8 on
  a 393 × 760 phone; at least 30 px, below which the page scrolls).
- **A flip:** the old colour narrows to nothing and the new one widens,
  90 ms apart out from the disc put down, a tick each; the disc put down
  drops in with a thud. The robot thinks 0.8 s (or until the last move's
  discs have turned, plus 0.35 s), shows its disc 0.5 s, then plays; a
  ping when the turn comes back. A tap where no disc can go: "Put it on a
  dot!" for 2 s and "uh-oh".
- **The setup's picture:** a disc put down and two discs flipping over
  and over; the home page's button a 4 × 4 corner of a game under way.

### Rock paper scissors

The developer's design, agreed 2026-10-04 from mockup v2 (journal):
[Rock Paper Scissors Mockup](https://claude.ai/artifact/KpNrFFah3PDgt3xhs8VgTX)
(private Claude artifact, version 2). Built and published 2026-10-04.

- **You against the robot only**: no "Who's playing?" choice and no "who
  goes first". The setup screen is the face picker, "You play the robot.
  First to 3 wins!" and Play!.
- **A round:** the robot picks first, at random, on a face-down card (the
  matching cards' back): "🤖 has picked!". A countdown **1, 2, 3** (0.7 s
  each; the robot's card bobs on each number); the three picture buttons
  (drawn rock, paper, scissors, not emoji) are greyed until "3" ("Pick
  one!"), then wait as long as needed. **The moment you tap**, your pick
  shows and the robot's card turns over. Waiting gains nothing: the
  robot's pick was fixed first.
- **The result is acted out:** the winning card lunges at the other,
  which shakes and greys; "Rock smashes scissors!" / "Paper covers rock!"
  / "Scissors cut paper!". The same pick: "Same! Go again.", not counted.
- **Rounds start by themselves**: "Ready?" 1 s before a game's first
  round; the result shows 2.5 s (1.5 s after "Same!"), then the next
  countdown. No button between rounds.
- **First to 3 wins the game**: the dark scoreboard shows 3 stars each.
  At 3 the game stops on "<face> wins!", with the scorecard cheer and
  "aww" face, until **Play again** (a new game; mid-game it restarts the
  game, not counted) or **New game** (back to setup).
- **Games won**: a light second strip, as in matching cards; Play again
  keeps it, New game resets it.
- 🏠, footer, no scrolling, debug log as in the other games.

### Follow Me

Simon-style, one player. Agreed 2026-10-09 from mockup v2 (journal):
[Follow Me Mockup](https://claude.ai/artifact/CYBaCqBjipGMo88xYWr8tJ)
(private Claude artifact, version 2), plus "How many faces?", agreed for
a v3 that was skipped (developer: "go straight to publish").

- **Setup:** a rules panel (the four pads in small: "Watch the robot.
  Then tap the same faces in the same order!"), **Pick your face**, **How
  many faces?** (**4**, 2x2, preselected; **6**; **9**, 3x3; each button
  a small grid), **How hard?** (⭐ Easy ❤️❤️❤️ / ⭐⭐⭐ Hard ❤️: the hearts
  only, no "faster" or other words: developer, 2026-10-09), Play!.
- **The pads:** each its own face, colour and note: frog (green), chick
  (yellow), pig (pink), bunny (blue), then fox, panda, lion, mouse,
  monkey, cat (`PAD_FACES` in `src/core/follow-me.js`), **never your own
  face** (the next one comes in). Notes from one pentatonic scale, low to
  high in reading order (4 pads: G4 C5 E5 G5, as in the mockup).
- **A round:** "Ready?" 1 s; the robot: "Watch me!" (1 s), each pad lights
  (bright colour, smiling face, its note) in turn. Then the turn line says
  "Leo's turn!", **with no sound** (developer: a ping after the robot's
  notes is one sound more than the faces shown). Each tap lights the pad
  and plays its note; a row of dots fills, one per step. All right:
  "Yes! 3!", **with no sound** (developer, 2026-10-09: a ding covered
  the last note), then **3 s of quiet** from your last note to the
  robot's first ("Yes! 3!" 2 s, "Watch me!" 1 s; developer, 2026-10-09:
  2 s still felt fast), and it shows the order again with one more step.
  Never the same pad three times running. No time limit.
- **A miss:** "uh-oh", the tapped pad shakes, the right one blinks twice,
  a heart is lost. Hearts left (Easy): "Oops! Watch again." and the same
  order is shown again. None left (Hard: the first miss): "Leo got 5!
  New best!", the sparkle and the scorecard cheer (the smiling face stays
  until the next game); a game that ends at 0: "Try again!", no sparkle.
- **Game over** (agreed 2026-10-09 from mockup v3): 2 s after the last
  miss (after the right pad's blink) the pads dim and a **"Game over"
  banner** sits over them with **Play again** (big, yellow) and **New
  game** (developer: not during a game, so a stray tap can't restart
  it). The 🏠 stays outside the banner and works while it shows.
- **Give up** (built 2026-10-15, journal Q23; developer: "Every game
  should have a 'give up' or 'start again' option"): a small 🏳 Give up
  under the scoreboard all through a game (kept in its place, only
  hidden, at the end, so the pads don't move). It **asks first**, in a
  card over the dimmed pads like the banner: "Give up this game?" **Yes**
  / **No**, with the robot stopped. Yes ends the game as the last miss
  does: "Leo got 3!" (the score counts for the best), then the Game over
  banner. No carries on: "Ready?" and the robot shows the order again
  from the start (or adds its next step if the last order was right).
- **Speed:** both start with each step lit 0.45 s and 0.17 s between.
  Easy stays at that all game; Hard gets 6% quicker each round, down to
  0.26 s lit (`LEVELS`). (Easy was slower, 0.65 s and 0.28 s, until
  2026-10-09: the developer found it harder to remember.)
- **Scoreboard** (dark strip): your face and name, steps in a row this
  game; the hearts and the level; 🏆 the **best for this size and level**
  ("best (9, Hard)"), kept for the visit, across New game (7 on 9 faces is
  much harder than 7 on 4).
- **Sized to the screen:** the pads are the biggest that let the page fit
  with no scrolling, at most 200 px (on a 393 x 760 phone: 174 px for 4,
  132 px for 6, 112 px for 9). 6 is 2 across and 3 down on an upright
  phone, 3x2 when that gives bigger pads (wide screens); a phone held
  sideways can't fit them, so it scrolls, 3x2 at 56 px. A long order makes the dots smaller, never a second
  line.

### Find the Stars

(Called **Hidden Faces** until 2026-10-14. The developer: a coloured face
over a square can hide that square's colour, which the logic needs; the
white faces worked best, and for a grown-ups' game the cute faces matter
less, so one fixed symbol. The files and code keep the old name:
`hidden-faces.html`, `src/core/hidden-faces.js`, a found star is a
'face' mark; renaming the page would break bookmarks and installed
copies, reset its stats and lose the kept progress.)

A logic puzzle for the developer (like the "Zoodoko" / "Meowdoku" phone
games; the puzzle is Star Battle with one star). Agreed 2026-10-13 from
mockup v2 (journal):
[Hidden Faces Mockup](https://claude.ai/artifact/HiQ1FiMsGUMRxGfoYfNXRs)
(private Claude artifact, version 2). Name, hearts, hint counts and
Auto ✕ on by default accepted as proposed; rubbing out kept (developer).

- **The rules:** an N x N grid in N joined colour regions hides N stars:
  **one per row, one per column, one per colour**, and **no two stars
  touch, not even at a corner** (developer: "a key part to the logic").
  Sizes **6 x 6 to 10 x 10**. Every puzzle has exactly one answer,
  reachable by reasoning alone (no guessing).
- **Home:** the only game in **🧩 Puzzles for grown-ups**, below the
  other two groups; its picture a 5 x 5 puzzle under way.
- **The star:** white with a dark edge, the same everywhere, so it
  stands out on every square colour and is never taken for one
  (developer, 2026-10-14). No face picker.
- **Setup:** the rules beside a solved 5 x 5; **Size** (6 x 6 to 10 x
  10); **When you find a star:** **Auto ✕** (default: its row, column, colour and
  neighbours get ✕s) or I'll do it; Play!.
- **Play:** 🏠, the star and "8×8 · puzzle 1" (one line), 🔊; hearts ❤️❤️❤️, "3 of
  8 found", a clock; the board as big as fits with no scrolling (thick
  lines between colours, thin inside one); a **hint bar always 5 lines
  high** (a hint never moves the board; 3 for the words, and since
  2026-10-16 a greyed hint's blank line and "tap to light this hint
  again"), **empty and hidden until the
  first hint** (developer, 2026-10-13: "Tap 💡 for the next step, explained"
  wasn't needed, and stayed with no hints left), then the last hint's
  words, greyed (see "Hints"); **Undo**, **💡 Hint** (3 per
  puzzle), **👁 Show** (uncovers a star; 1 per puzzle), **🏳 Give up**
  (2026-10-15, Q23: one row on phones from 320 px wide, the words a
  little smaller under 386 px, and smaller still if the phone's fonts
  need it: the screen shrinks them until none is cut; developer,
  2026-10-16: on the iPhone the row, wider in Safari's fonts, pushed
  the whole play screen right. No row of buttons can widen the page: a
  button too wide is cut instead). Give up **asks first**, in the tools'
  place: "Give up?" **Show me how** / **Just end it** / **No** (a touch
  on the board is No; 2026-10-18, before that "Give up this game?" Yes /
  No); Just end it ends the game (see "The end"); Show me how walks
  through the rest (see "Show me how").
- **✕s are drawn lines**, nearly black, about 60% of a square (developer,
  2026-10-14: the first ✕s, 40% and see-through grey, were hard to see
  on a phone at 10 x 10); a wrong look's red ✕ is bigger (84%). **A
  hint's ✕** is the same ✕, white with a dark edge like the star
  (developer, 2026-10-15, option B of the
  [Hint Colour Mockup](https://claude.ai/artifact/UHCmnZzkkCyGmscpWyDNxK),
  version 1: the lines dark at 23 under white at 13); since 2026-10-18
  the edge is **black and thicker**, 33 under the white 13 (developer:
  edge 3 of the
  [Give Up Walkthrough Mockup](https://claude.ai/artifact/PmNc95i5mPVZVPmtnUkDEH),
  version 5; the old edge was about 1 px on a 10 x 10).
- **Taps:** an empty square: ✕; a ✕: look under it. A star pops in (with
  Auto ✕, the ✕s around it); a wrong look is a red ✕ that stays, shakes
  and costs a heart; the third ends the game. **Drag** from an empty
  square: ✕ every square passed; **drag from a ✕: rub ✕s out**. **Undo
  takes back ✕s, rub-outs and wrong looks, one square at a time, last
  first** (a drag is one step per square: developer, 2026-10-14, a long
  drag easily went a square too far and Undo took back all of it)
  (developer, 2026-10-13:
  "being able to undo errors is kind of the whole point of undo"; until
  then never a look): the red ✕ is a ✕ again and the heart comes back,
  but the mistake still counts in the result. A found star and a hint's
  step (its star, its ✕s) are never taken back, and no drag changes a
  hint's ✕ (developer, 2026-10-15: they're certain, like a found star);
  a step with nothing left to change is skipped, and Undo is
  greyed when nothing would change. **A double tap is a ✕ and a look**
  (developer, 2026-10-14: the 0.4 s wait for a slip, built 2026-10-13,
  was too long, and Undo takes back a wrong look); a double tap on the
  last heart still ends the game (developer, 2026-10-14: OK).
  **A look where there's known to be no star costs nothing** (developer,
  2026-10-15: after a hint, a double tap on a square it crossed out cost
  a heart, and Undo kept the mistake): a square a found star rules out
  (its row, column, colour or a neighbour, Auto ✕ or not) or a hint
  crossed out (a hint's ✕: a tap on one looks).
  The ✕ stays and wiggles, a tick, and the hint bar says why for 2.5 s
  ("No star here: row 3 already has its star.", "No star here: a hint
  crossed it out."); no heart, no mistake. Such a look tells nothing new,
  so it's no free guess; anywhere else a wrong look counts as before.
  **Two quick taps never zoom
  the page** (developer, 2026-10-13: the iPhone zoomed in on a ✕-then-look
  and there was no way back): the board cancels each touch's end.
- **Hints** say the next step in words **and take it** (developer,
  2026-10-15: "It seems unlikely that if one asks for a hint they would
  chose to ignore it"): a hint that points at a star (one square left, a
  wrong ✕) places the star, and hint ✕s go on the empty squares it rules
  out, Auto ✕ or not; any other puts hint ✕s on the squares it crosses
  out. The player's own ✕s stay theirs. A star placed by a hint can win
  the game. The order: a
  wrong ✕ first, then ✕s a found star already implies, then the solver's
  next step (one square left; a unit's squares all inside another; a
  star here would rule out all of a unit's squares; k colours in k rows
  or columns; try-a-star). **Spotlight:** squares the hint isn't about
  fade, **only their colour** (since 2026-10-18, fade E of the Give Up
  Walkthrough Mockup; developer: the whole square faded and white ✕s
  were hard to see, "Being able to see the whole grid is important to
  understanding"): their ✕s, stars and the lines between colours stay at
  full strength, their colour as the old fade showed it (the colour at
  30% of its chroma, 35% of it over the page's sky; worked out in the
  script, `fadedColor`, as CSS's `oklch(from ...)` needs Safari 16.4+);
  those it is about keep their colour with a dark edge, **lifted by a
  shadow** above their neighbours (the same size, so no neighbour's
  edges are covered); the square
  it means has a thick black ring in a white one, named in the text
  ("the ringed square (row 3, column 1)") (developer, 2026-10-13: in v1
  "it is not clear where 'here' is"). The squares it crossed out carry
  its hint ✕s (until 2026-10-15, before hints took their step, a
  blinking ✕ over each).
- **While a hint is lit, the tools row is its own** (developer,
  2026-10-16, Q25: "not clear how to accept it and get back to game
  play"): **❓ Why?** (when it has one) and **✓ Got it**, each half the
  row (Got it the whole row for a hint with no Why?). Got it puts the
  hint out, as a touch on the board does; Undo, Hint, Show and Give up
  come back.
- **The last hint's words stay** (developer, 2026-10-15: to check it was
  understood after following it): ✓ Got it or a touch on the board takes
  the hint off the board, but its words stay in the bar, greyed, until
  the next hint, 👁 Show or the end, with a blank line and then a
  centred line under them, the words' size: **"(tap to light this hint
  again)"**
  (developer, 2026-10-16: the words speak of "lit squares" with none
  lit; a passing note and a ↻, tried first, went too soon and looked
  like a browser's refresh; then "Add a blank line ... and center
  justify it"; "keeping the same font size as the hint text"). The bar
  is two lines taller for them (on a 393 x 760 iPhone the board keeps its
  size: the screen's width limits it there; on a 375 x 667 phone the
  squares give up 3-4 px, and a 10 x 10, already at the smallest
  squares, scrolls 4 px). **A tap on the greyed
  words lights it again** (free: the same hint), with its ❓ Why?. Kept
  with the game, greyed or lit.
- **❓ Why?** (developer, 2026-10-14, from the agreed
  [Why Hint Mockup](https://claude.ai/artifact/1ogeXejM7WRrnBtGFKqXq5),
  version 1: where to put a star or a ✕ was clear, "but the reasoning is
  not always clear"): while a hint shows, **❓ Why?** is in its row
  (above), free (no hint used); in the Why? it reads **💡 The hint** and
  goes back. ✓ Got it or a tap on the board ends both. The deeper reason, on the
  board and in one line of words in the hint bar:
  - **"would rule out":** a pale pretend star in the ring; on each lit
    square a label saying why it would go (**touch**, **row**, **col**,
    **colour**); the row, column or colour that would run out outlined
    in red dashes, and the pretend star's colour dotted when a square
    goes for being that colour. "A star on the ringed square would rule
    out row 6's last 4 squares (lit): 3 touching it, 1 Pink like it. No
    star left for row 6!"
  - **"all inside"**, **"k in k rows"** and **"only one left":** the
    units outlined in blue (solid: the ones whose squares are left;
    dashed: the ones they lie in), and the reason in words ("Row 1's
    star is on a lit square, and they're all in Brown. So Brown's one
    star is row 1's: no star in the rest of Brown.").
  - None for a wrong ✕ or ✕s a found star implies: their words are the
    reason.
- **Show me how** (Give up's walk-through; developer, 2026-10-18: giving
  up was "very unsatisfying since I learn nothing from it"; agreed from
  the [Give Up Walkthrough Mockup](https://claude.ai/artifact/PmNc95i5mPVZVPmtnUkDEH),
  versions 1-5): the rest of the puzzle **from the player's board**, a
  step at a time, each **shown and taken as a hint is** (its words, the
  squares lit, ❓ Why?, its star or hint ✕s), with no hint used
  (`walkStep` in `src/core/hidden-faces.js`). A wrong ✕ comes first, as
  with hints; ✕s a found star implies go on with the next step, not as
  steps of their own; each "only one left" is its own step. With no step
  it can explain (it shouldn't happen) it shows the next star. The tools
  row is its own: **❓ Why?** (💡 The step in the Why?), **⏩ The rest**
  (all the steps at once, then the end) and **Next ▸** ("Finish ▸" after
  the last). **"Step 3 of 18"** in place of "3 of 10 found"; **the clock
  stops**; the board takes no taps. Kept with the game: a reload comes
  back on the same step. A whole 10 x 10 takes 16-34 steps.
- **The end:** the result in the hint bar beside **one big star**, and
  three buttons in place of the tools, so the board stays in view and
  nothing on it moves (developer, 2026-10-14: faces smiling and wiggling
  on a big board were hard to see). Solved: the bar turns pale yellow,
  a gold star pops in, bobs and throws sparkles; "Solved in 4:12!" over
  "1 mistake · 0 hints · Best 3:50" ("· 1 shown" after a Show; "New
  best!" for a best time per size); **Next** (one size up, to 10 x 10) /
  Same size / New game; **after a 10 x 10, Next / New game**, each half
  the row (developer, 2026-10-19: Next and Same size are the same thing
  there; "leave the next button and remove the same size button"). Out of hearts: a big grey star, "Out of hearts /
  The pale stars show where they were", the stars not found pale on the
  board; Try again / Another / New game. Two more ends, the same but for
  the words (2026-10-15, Q23): **given up** ("You gave up") and **no
  squares left** ("No squares left"): once no square is empty (a hint's
  ✕s count) with stars still hidden, the game ends, after 0.4 s (Claude's
  choice: a double tap's look on the last ✕ still comes first). Not
  sooner: a row, column or colour all crossed out can still be put right
  with Undo or a rub-out (developer: "OK"). The rule is `isFull` in
  `src/core/hidden-faces.js`; a full grid kept in that 0.4 s ends when
  picked up again. **Shown step by step** (2026-10-18, after Show me
  how): "Shown step by step / 18 steps · you found 3 of 10" beside a
  white star, the bar edged blue; Try again (to solve it yourself, now
  you've seen how) / Another / New game. It counts as given up: no best
  time, the puzzle not moved on.
- **Puzzles: 200 per size, made ahead of time** by
  `tools/hidden-faces-puzzles.js` into `data/hidden-faces.json` (works
  offline; 103 KB). One difficulty for now (built 2026-10-13; levels
  later): the bar mockup v2's puzzles were picked by, steps needing more
  than "one square left" in at least 60% as many as the size (about 1 in
  3 made puzzles passes). Each is stored with the seed it was made from;
  the first 200 passing seeds from n x 10000 on, so the tool always makes
  the same file. None needs "try it" (that rule is for hints). **Played
  in a shuffled order** (developer, 2026-10-19: "shuffle the existing
  order once so I start off seeing new puzzles"; until then seed order):
  shuffled with a fixed seed (`stockOrder`), the first 50 of the old
  order last, as a device may have played some of them.
- **Kept on the device** (built 2026-10-13, Claude's choice): the next
  puzzle per size ("puzzle 3") and the best time per size. **A puzzle
  counts as used as it starts** (developer, 2026-10-19, Q28: "It is less
  interesting to have to keep going through the same puzzles before
  getting to something new"): Play, Next, Same size and Another each
  bring the next one not yet started; only **Try again** plays one again
  (and a reload or another app picks up the one under way). Until then
  only a win or Another moved on, so leaving mid-puzzle, Give up or
  running out of hearts brought the same puzzle back. **After the 200th
  they come round again, in the same order** (developer: "By the time I
  get to the 200th puzzle I will have long forgotten what came first"),
  the number counting on ("puzzle 201"). **The clock stops** while the page is hidden (another app,
  the phone locked).
- **Sounds:** a tick per ✕, a ding for a star, "uh-oh" for a wrong look,
  a ping for a hint, the sparkle when solved, "aww" when out of hearts.

### Colour Sudoku

A second puzzle for the developer (2026-10-19), in 🧩 Puzzles for
grown-ups. **Built 2026-10-19 from
[Colour Sudoku Mockup](https://claude.ai/artifact/D53EsTrxeFeaFpFKwzr7wF)**
(private Claude artifact, version 4 = mockup v3.1) as it stood
(developer: "I can't try it on my phone until you build and publish
it"); what isn't marked as decided below is Claude's choice from the
mockup, to be judged on the phone (journal, "Colour Sudoku mockup v1" to
"Colour Sudoku built").

- **The rules (Extra Regions):** a 9 x 9 Sudoku (1 to 9 once in every
  row, column and 3 x 3 box) whose squares are also split into **nine
  coloured shapes of 9 squares**, each also holding 1 to 9 once
  (developer, 2026-10-19, journal Q29). Every puzzle has exactly one
  answer, reachable by reasoning alone.
- **Two rows of digits** under the board: big digits put a digit in the
  selected square, a row of smaller dashed ones write notes (developer:
  "I always found online games that have the toggle feature
  annoying"). No Notes button.
- **Digits the same as the selected square's are ringed** (a ring, not
  a disc, so the square's colour shows; developer: "The ring shows up
  better on light colors like yellow"); a note that matches is ringed
  too, and only a note that is there.
- **Notes** as big and dark as a 3 x 3 place allows (37% of a square,
  near-black), **with a white edge** to start with (N2; developer: to
  judge N1 against N2 on a phone).
- **The selected square: a ring outside it**, over the lines round it,
  so it covers none of the square's notes (developer, 2026-10-19, after
  2.0 on the phone: the band inside the square "obscures the note";
  option C of four, journal "Colour Sudoku on the phone: the selected
  square's ring").
- **No repeats when you start again** (developer, 2026-10-19, the lesson
  of Find the Stars, journal Q28): the puzzles of each level made ahead
  of time, played in an order shuffled once, **each counting as used as
  it starts**, the next one per level kept on the device, and the stock
  coming round again only after the last.
- **Easy starts with 30 digits** (developer, 2026-10-22, journal Q31:
  "yess", as in other Sudoku games, where the level mostly sets how many
  are filled in; release 3.4): the maker's puzzle with digits from its
  answer added, so it keeps its one answer and only gets easier. Harder
  starts with what the maker leaves (12-20).

As built (Claude's choices from the mockup, unless marked):
- **Setup:** the rules beside a solved puzzle; **How hard?** Easy
  ("starts with 30 digits; each digit can be found from one row, column,
  box or colour") / Harder ("starts with 12 to 20; some digits need two
  of those looked at together": "all inside", a unit's digit confined to
  another unit; words agreed with the developer 2026-10-19, after 2.0:
  the first ones' "meaning ... is not clear"; the counts in front added
  2026-10-22 with Easy's 30 digits, journal Q31, Claude's words);
  **Your notes:** Auto tidy (a digit placed comes out of
  the notes it rules out; default) / I'll do it; Play!.
- **Play:** 🏠, "Easy · puzzle 3" over ❤️❤️❤️, "52 to go" and the
  clock (beside the 🏠, so the board gets their row; as big as fit,
  smaller on narrow phones: about 12 px at 320 px wide), 🔊; the board
  as big as fits with no scrolling (38 px squares on a 393 x 760 phone,
  at least 24 px), colour fills, thick lines round the boxes; the hint
  bar (3 lines, hidden until a hint); the two rows of digits; **Undo**,
  **💡 Hint** (3 per puzzle), **🏳 Give up**.
- **Entering:** tap a square (any: one with a digit rings the same
  digits), then a digit; a digit all nine of which are placed is
  greyed. A wrong digit is red, shakes and costs a heart (the third ends
  the game); the same wrong digit again costs nothing. **Undo** takes
  back notes and wrong digits (the heart back, the mistake counted),
  never a right digit (certain, like a found star). Digits typed on a
  keyboard work too (Shift: a note).
- **Hints, as Find the Stars':** a wrong digit first (the hint takes it
  out; its heart stays lost), then the solver's next digit, with any
  "all inside" steps it needs first (their squares dashed); the hint
  **puts the digit in**, white with a black edge. The spotlight, the
  ringed square named in the words, ❓ Why? (each other empty square of
  the unit labelled with what rules the digit out, those digits ringed
  in red dots; for "the only digit left", what its row, column, box and
  colour have), ✓ Got it; a lit hint's words take the digits' rows too,
  so the board never moves; put out, its words stay greyed, "(tap to
  light it again)".
- **Give up:** Show me how / Just end it / No, as Find the Stars; Show
  me how walks the rest a step at a time ("Step 3 of 62"), with ❓ Why?,
  ⏩ The rest, Next ▸; no best time.
- **The end:** the result in the hint bar beside one big star ("Solved
  in 4:12!" over "1 mistake · 0 hints · Best 3:50" or "New best!"; "Out
  of hearts" / "You gave up" with the rest of the answer pale; "Shown
  step by step"); **Next** / **Try again** / **New game**.
- **Puzzles:** 200 per level, made ahead of time by
  `tools/colour-sudoku-puzzles.js` into `data/colour-sudoku.json` (71 KB),
  each with one answer the level's steps reach; Harder ones need "all
  inside" at least once. The first 200 kept seeds from 100000 (Easy) and
  200000 (Harder), shuffled once with a fixed seed. The maker leaves
  12-20 givens; **Easy's then get digits from the answer up to 30**
  (`EASY_GIVENS`, `addGivens`), each in a box with the fewest (at random
  among those, from a stream of the seed's own), so at least 3 in a box
  (199 of 200; one has a box with 2; 3.3's Easy had a box with none in
  121 of 200).
- **Kept on the device:** the next puzzle and the best time per level.
- **Sounds:** a tick per note, a thud per right digit, "uh-oh" for a
  wrong one, a ping for a hint or step, the sparkle when solved, "aww"
  when out of hearts.

### Laser Lab

A third puzzle for the developer (2026-10-21, "Physics Sudoku": physics
on a grid, so it stays logical), in 🧩 Puzzles for grown-ups. Called
**Mirror Light** until 2026-10-22 (developer: "Laser Lab is good").
Designed in mockups v1-v7 (journal, "A physics-and-logic puzzle" to
"Laser Lab mockup v7"):
[Laser Lab Mockup](https://claude.ai/artifact/9ydP14hwMYEm6zAfwgNtiN)
(private Claude artifact, version 7). **Built from v7 as it stood**, so
the developer can try it on the phone (a mockup can't be opened there);
what isn't marked as agreed below is Claude's choice, to be judged on
the phone. Files and storage: `laser-lab` (`laser-lab.html`,
`src/core/laser-lab.js`, `web-games-laser-lab`); the code says "lamp"
where the words say "laser".

Agreed with the developer:
- **The board:** a square grid, night-dark so the beams show, with walls
  and gems (💎). **Lasers stand beside the board**, at most one per side,
  each shining in along its row or column. **Mirrors** (white, `/` or `\`,
  both sides) turn a beam a quarter turn; **splitters** (green with dark
  stripes) let it through and turn a copy. Walls and gems stop a beam;
  **open edges** (a beam leaving the board is gone; mirrored edges were
  tried in v3-v4 and dropped: "not needed"). **A beam shining into a
  laser breaks it** (any colour; it costs as a wrong laser does, and a
  piece moved mends it).
- **Size** 6×6, 7×7 or 8×8 and **Lasers** One (yellow) or Two (red and
  blue), picked on the setup screen. With two, gems are red, blue or
  **purple** (purple wants both): each beam must reach every gem of its
  colour and no other. The two beams pass through each other. **The
  purple gem is half red, half blue**, its outline in two halves at the
  red gem's thickness (developer, v5). Lasers bright: the body always
  its full colour, on/off shown in the nozzle's aperture.
- **Each laser is an on/off switch** (developer, v4, in place of a
  ▶ Shine button): tapped on, its beam runs out square by square. Right
  (every gem of its colour lit by it, none other, no laser hit) it stays
  on; the last one right solves the puzzle. Not right: it **costs**, goes
  off, and its beam stays faint with the misses ringed. **Moving a
  piece switches every laser off.** Tapping a laser that's on switches
  it off, free.
- **A budget in place of a fixed tray** (developer, v6): pieces are
  bought, **mirror 1 coin, splitter 2 coins**, as many as you like, **paid for
  only while on the board** (taking one off gives its price back). **A
  wrong laser costs 1 coin. Hints cost 1, then 2, then 3...** in one
  puzzle (no limit but the price). **Show answer (Give up until 3.2)
  costs the puzzle's whole budget.** What's left of the budget when the puzzle is solved goes
  into the **savings**, kept over **a run of 10 puzzles**; spending past
  the budget comes out of the savings, which **may go below 0** (red).
  The savings at the end of a run are the score. No fixed tray, so no
  "use every piece"; a piece the beams don't touch is only money
  wasted. The puzzles need no single answer: a cheapest way is enough.
- **Hints and Show answer follow the cheapest way closest to the player's
  board** (fewest pieces to take off, turn or put down, keeping every
  hint's piece). A hint takes off a piece not in it (price back), turns
  one facing the wrong way, or puts down the next piece along the beam;
  a piece a hint leaves is fixed there. Show answer shows a cheapest way
  with its beams.
- **Prices read as prices:** each piece button shows the piece over "1
  coin each" / "2 coins each" (developer, v7: v6's big "1" read as a
  count; the word since 3.2).

Agreed after 3.0 on the phone (release 3.2; journal "3.0 on the phone;
release 3.1" and "Laser Lab 3.2"):
- **Words, not 🪙 and 🏦** (developer: the coin "looks like a ball - not
  meaningful", the bank "a house with a number beside it - not idea
  what that means"): **"Budget 4 of 9 left · Savings 12"** on a row of
  its own under the top, at a steady 17 px (not shrunk with the top
  line); "Budget 2 over" past it, "over" and minus amounts in red. Prices
  and costs say "coin": "1 coin each", "Hint 1 coin", "Saved 3 coins".
- **The top line just "Puzzle 4 of 10"**, at full size (no board size;
  developer: the turn line was very small, shrunk beside the 🏠 and 🔊).
- **No Quit button** (developer: "New game is the quit"); **New game
  during play** goes back to setup with the run kept, and **the puzzle
  left comes back as it was left** (developer: "Option 1: the puzzle
  comes back as it was left: pieces, coins spent, hints and clock"; a
  fresh start would be a free Try again).
- **🏳 Give up renamed Show answer**, working as before (developer:
  "give up" sounded like a retry): it asks first, "Show answer: −9
  coins?" / No; then a cheapest way with its beams, the whole budget
  off the savings, and Next ▸.
- **❤️ Try again, 3 hearts per run** (developer: "lets try per run
  first"): the board cleared, hint pieces too, and everything spent on
  the puzzle given back (pieces, wrong lasers, hints, so the next hint
  costs 1 again): the budget and savings as at the puzzle's start. It
  uses a heart; the hearts show in the status row beside the 🏠 and are
  kept with the run (a new run has 3 again).
- **↺ Clear stays free**: the pieces off but a hint's, their prices back;
  wrong lasers and hints already paid stay paid.

Agreed after 3.2 (release 3.3; journal "Purple gems spread"):
- **Purple gems in about 1 in 3 two-laser puzzles** (developer: "Keep
  the two-colour gems: about 1 in 3 two-laser puzzles at 6x6 and 7x7,
  spread through each run, and 8x8's three spread out"; 3.0-3.2 had 14
  and 15 of 100, as the seeds fell, and none in some runs). 6×6 and 7×7:
  33 of 100, 3 or 4 in every run of 10, never two side by side. 8×8: its
  3 of 50 (not remade: about 30 minutes of one core a puzzle), each in a
  run of its own.

Agreed after 3.4 (release 3.5; journal "Laser Lab 3.5"):
- **The setup's words are the developer's** (Claude added "Go over the
  budget and the rest comes out of your savings.", a rule theirs left
  out, and fixed "You goal").
- **The end says pieces and coins** (developer: "Pieces 7, cheapest 6"
  read as pieces, though both were coins; "something like 'You used 7
  pieces and 9 coins. Best solution used 6 pieces and 7 coins'"):
  "You used 7 pieces (8 coins) · hints 1 coin · lasers 1 coin" over
  "Best: 6 pieces (7 coins)"; matching the cheapest, just the first line
  (3.6, developer: "It is obvious if there is no second line"; 3.5 added
  ": the best ✓"). The coins are the pieces' (hints and
  wrong lasers after them). After Show answer: "Best: 6 pieces (7
  coins)". At a run's end the best line stays under "This one: ...".
- **See best** (developer: "an option to show the best solution if your
  solution was not the best"): at the end of a puzzle solved for more
  than the cheapest, **See best / Next ▸ / New game**; See best (free)
  shows on the board the cheapest way closest to the player's board, its
  lasers on; **Your way** goes back. The best line counts that way's
  pieces (two cheapest ways can differ: 2 of 10 7×7 two-laser puzzles
  tried). The cheapest ways are worked out 0.4 s after the sparkle starts
  (up to 0.3 s on a computer), the puzzle's stored way counted until
  then.

Agreed after 3.5 (release 3.6):
- **A gem lights as the beam reaches it** (developer: "the jewels light
  up before the laser beam hits them"): by its beam line's animation,
  not by a timer of its own; a laser broken when its line has grown (the
  animation's end). **3.7:** the gem lights as its last line **starts**
  (developer, of 3.6's lighting at the line's end: "the lag could be a
  bit shorter", lit "at the same time as the last line of the laser was
  drawn").
  **3.8:** as it lights, the gem **pops big at once** and settles
  (from 1.3× its size; 3.7's bounce from 0.6× was still small as the
  tip got there), once: a lit gem doesn't bounce again when the board
  is redrawn (developer, of 3.7: "a momentary delay lighting up").

Agreed after 3.6 (release 3.7):
- **A tap with the other piece picked swaps it** (developer: changing
  between mirror and splitter took two taps to take the old piece off
  first): a mirror becomes a splitter (or back), **facing the same
  way**, its price changing to the new piece's; then taps turn it and
  take it off as before. A hint's piece stays as it is.

Claude's choices from the mockup, to be judged on the phone:
- **The budget is the cheapest cost + 3**, so a best solve saves 3.
- **The cheapest cost is at least 6 (6×6), 7 (7×7) or 8 (8×8)**: the
  maker walls off cheaper ways until none is left under that floor.
- **No Try again at the end** (it would let a solved puzzle be played
  again for more savings, and a shown answer be copied): the end's
  buttons are **Next ▸** (**New run** after the 10th) and **New game**
  (and See best first, 3.5, when it shows).
  ❤️ Try again (3.2) is for a puzzle under way.
- **The end's words**, in the hint bar beside one big star: "Solved!
  Saved 3 coins" ("Solved, 2 coins over" when it cost more than the
  budget) over the pieces and coins (3.5, above; until then "Pieces 6,
  cheapest 6 ✓ · hints 1 · lasers 1"); "Answer
  shown: −9 coins" (3.0-3.1: "You gave
  up"); after the
  10th, "Run over! Savings 17 coins" over "This one: saved 3 coins · Best
  run!" (or "This one: −9 coins"). The budget row says what the puzzle
  did: "Saved 3 · Savings 15", "Over 2 · Savings 10", "Answer −9 ·
  Savings 6". **The end's words shrink to fit the bar's 3 lines** (3.2:
  at 320 px wide, to about 80%; 3.1's were cut there).
- **The laser drawing:** an emitter box in its colour with three vents
  and a highlight, a dark nozzle and a small aperture, dark when off,
  glowing when on; a small burst and a crack when broken.
- **Setup:** the rules beside a solved 6×6 with one laser (not one of
  the run's puzzles); the pieces explained, with prices; **Size**;
  **Lasers**; Play!, and under it "Puzzle 4 of 10 · savings 7 coins ·
  ❤️❤️🤍 · best run 17 coins" (or "A run of 10 puzzles").
- **Play** (as 3.2): 🏠, "Puzzle 4 of 10" over the hearts (❤️ left, 🤍
  used) and a clock; under them the budget row, "Budget 3 of 10 left ·
  Savings 12" (red "Budget 4 over", the overspend shown coming out of the
  savings as it happens); the board with its lasers, as big
  as fits with no scrolling; the two piece buttons (the one picked
  lights; tap a square to put it there, again to turn it, once more to
  take it off; a tap on the other kind of piece swaps it for the one
  picked, 3.7); the hint bar (3 lines, hidden until needed); the tools
  in two rows: **↺ Clear**, **💡 Hint** with its price, **❤️ Try
  again**; **🔑 Show answer**, **New game**. Once a piece is on, the
  lasers that can be switched on pulse.
- **Try again asks first**, as Show answer does ("Try again: uses a ❤️?"
  / No), since a heart is worth more than a tap; with nothing to give
  back (no piece on, nothing paid) it uses no heart and says so; with no
  hearts left it is greyed. **The clock keeps running** through it (the
  clock is the puzzle's time, not a cost).
- **A laser tapped again with nothing moved** since it wasn't right
  says "Nothing has moved since that beam: move a piece first" and costs
  nothing; a broken one says "Move a piece and it's mended".
- **The tap area** for a laser: at least 44 px along the edge (1.5
  squares when bigger), from the board's edge out past the rim.

As built (Claude's, not in the mockup):
- **A puzzle left unfinished waits, in the same visit:** the run keeps
  it on the device as it was left (pieces, coins spent, hints, clock),
  and Play! (after New game) brings it back. A reload or a trip to
  another app also comes back to the lasers that were on and the bar's
  words. **After the home page, a restart or a new version** (3.11;
  developer: "Same puzzle, clean board, coins back") Play! starts the
  same puzzle on a clean board, nothing it cost counted (logged "puzzle
  under way dropped"); the run's place, savings and hearts stay.
  (3.0-3.10 it came back as left even after a restart.)
- **Puzzles made ahead of time** by `tools/laser-lab-puzzles.js` into
  `data/laser-lab.json`: **100 per size and lasers, 50 for 8×8 with two**
  (about 30 minutes of one core each; more can follow), the first made from a
  fixed seed on (with two lasers, the first 33 with a purple gem and the
  first 67 without, 3.3; 8×8: its first 50, 3 purple); each stored with
  its seed, board, lasers, cheapest cost and one cheapest way. **With two lasers, both beams pass through a
  piece** of that way (the mockup's first pick rule; at 8×8 it turns
  most puzzles away). The cheapest ways that hints
  and Show answer choose from (up to 50) are worked out on the device at the
  first hint or Show answer. Run k's puzzles are the stock's from 10k on, in
  an order shuffled once with a fixed seed, the purple ones then spaced
  evenly through it (3.3; one laser: 3.0's order); after the last they
  come round again. **A run kept over 3.3's new stock** keeps its place,
  savings and hearts; a puzzle under way that is no longer at its place
  is dropped (logged "puzzle under way not picked up"), and that place's
  new puzzle starts fresh. Nothing spent on it had reached the savings.
- **Kept on the device** (`web-games-laser-lab`): per size and lasers,
  the run under way (its number, the next puzzle, the savings, the
  hearts left (3.2; a run kept before 3.2 has 3), the puzzle under way
  and its visit (3.11))
  and the best run. The code keeps its 3.0 names for Show answer
  (`giveUp`, result `'gaveup'`), so puzzles kept under 3.1 still read.
- (3.0-3.1: the status beside the 🏠 stacked when one row would be under
  15 px. Gone in 3.2: the budget has its own row.)
- **Sounds:** a tick per piece put down, turned or taken off; a ding
  for a beam that's right, "uh-oh" for one that isn't (or breaks a
  laser), a ping for a hint, the sparkle when solved.

**Boosters (directional bombs until 3.10; 3.9, from mockups v8-v9,
2026-10-23).** The player's word since 3.10 is **booster** (developer:
"Call them boosters"; Q38), the code keeps `bombs`. Agreed
with the developer (the name: "I think bomb is ok. Maybe 'directional
bomb'"): placed by the puzzle, never bought; **in about 2 in 3
puzzles** (3.10; developer, after playing 3.9's half: "Choosing the
order of lighting the lasers adds a dimension to the game ... more
puzzles with bombs is better. Maybe 2 out of 3"): 6 or 7 in each run of
10, never two without a bomb side by side, at places picked with a
fixed seed (`stockSlots`; 3.9: half, 5 a run, never three of a kind in
a row); none yet at 8×8 with two lasers (30
minutes a puzzle without bombs); with two lasers **always red or blue**,
only that colour setting one off; **a bomb points at its wall** (v9;
developer: "I like B best"; v8's round bomb with a fuse "look[s] a bit
strange"): only a beam of its colour coming in from behind sets it off,
and any other beam stops at it; drawn (3.9) with riveted armour plates on its
sides and a lens at its back (developer: "something that looks
more like armor on the sides"; Claude's pick of three drawn, C; then
"The visual aspect of an armored bomb does not show up on a small phone
screen"; 3.10: **a funnel**, its wide open back pale, tapering to the
point: "I think the funnel version of the bomb is best"); **the order
the lasers go on can matter** ("a good feature - not a limitation").
Gameplay as in v9 ("Gameplay is good"): the beam carries on through the
gap; a beam of the other colour stops at a bomb and carries on once it
goes; a laser switched on must leave all that's on right; a wrong laser
can be tried again once the lasers on change; a blown wall comes back
when the laser that blew it goes off or a piece moves; one bomb a
puzzle, which must save coins. Bomb puzzles come from their own seeds
(`bombSeed`: firstSeed + 500,000); the others are the first of 3.8's
stock in seed order. With two lasers, a puzzle without a bomb is kept
when both beams use a piece; **a bomb puzzle only when the order
matters** (3.10: one order works, the other doesn't; 3.9 had 10 of 50 at
7×7 that worked either way). Colour mirrors parked, more lasers and placing
them dropped (Q35); a two-colour bomb parked (Q36); an omnidirectional
bomb not wanted (Q37: "Keep directional bombs only"); a wrong-colour beam
putting one out of action left out (Q39: "leave the wrong-colour rule
out").

### Bridges

The Hashi puzzle (2026-10-24), for the developer and the kids
(developer: "a game like bridges would be good for both kids and
adults"; after mockup v1: "Thats a really good game"). Designed in
[Bridges Mockup](https://claude.ai/artifact/4YnTGtVUwRmwsYsSiAmB7W)
(private Claude artifact; version 2 = mockup v1 plus its scratch tools).
Chosen over a ball-run physics puzzle (developer: "Not sounding very
interesting") and over Bridg-It ("I'm not wild about a game that
guarantees first player wins"). **Built from v1 with Give up added, no
mockup v2** (developer: "Build and publish"; release 5.0). Files and
storage: `bridges` (`bridges.html`, `src/core/bridges.js`, the board's
drawing `src/ui/brboard.js`, shared with the home page's button,
`web-games-bridges`).

Agreed with the developer:
- **The rules:** islands with a number; join them with bridges straight
  across or down, at most two between two islands, never crossing, so
  each has its number and all are joined. **Every puzzle has exactly
  one answer**, reachable by reasoning alone.
- **Home: in 👤 One player, listed once, Small preselected** (developer,
  2026-10-24, Q41: "I do not want to list the same game twice. I
  suggest we put it in the kids section and make the smaller grid the
  default"). After Follow Me.
- **Give up shows the solution** (developer, after v1: "it would be good
  to have a 'give up' option to show the solution"; Q42, built as
  Claude suggested): it asks first, in place of the tools, "Give up?"
  **Show me how** / **Just show it** / **No** (a touch on the board is
  No). Show me how walks the rest from the player's board a step at a
  time, each shown and taken as a hint is (a wrong bridge first), with
  **⏩ The rest** and **Next ▸** ("Finish ▸" after the last step), "Step
  3 of 20" in place of the islands done, the clock stopped, the board
  taking no taps; its end: "Shown step by step / 20 steps". Just show it
  puts the rest of the answer on the board, **pale**, the player's own
  bridges as they were: "You gave up / The pale bridges are the rest of
  the answer." Either way no best time.

Claude's choices from mockup v1 (liked as a whole, to judge on the
phone):
- **Sizes:** **Small** 5×5, 6 islands, each wanting 1 to 4, **shown as
  a die's dots** (the kids); **Medium** 7×7, 12 islands; **Large**
  10×10, 24 islands (1 to 8).
- **Setup:** the rules beside a solved Small puzzle (also the home
  page's button); **Size**; Play!.
- **Play:** 🏠, "Small · puzzle 3", 🔊; a status row (💡 and the hints
  used, "2 of 6 islands", the clock); the board as big as fits with no
  scrolling (a sea-blue square with faint dots where islands could be;
  361 px on a 393 × 760 phone: 72 px squares Small, 36 px Large; at least
  180 px, 188 px for Medium at 320 × 568); the hint bar (Find the Stars',
  hidden until needed); **↩ Undo**, **💡 Hint**, **↺ Clear**, **🏳 Give
  up**.
- **Laying bridges:** a tap between two islands (the nearest line within
  half a square, as Dots and Boxes) cycles that bridge 0, 1, 2, 0; a drag
  from an island lays one toward the island that way, shown faintly
  while dragging. A bridge that would cross another is refused: the
  board shakes, "uh-oh", "That bridge would cross another one." An
  island with its number turns yellow, one with too many pale red. Every
  island right but not all joined: "Every island has its bridges, but
  they aren't all joined up." Undo takes back each change (Clear too).
  No hearts: a mistake shows itself.
- **Hints, no limit** (counted at the end) say the next step **and take
  it**: a bridge not in the answer comes off first ("A bridge there
  isn't part of the answer, so it came off."); otherwise the next island
  whose bridges are forced is ringed, its forced bridges drawn and
  blinking, with the reason: "The ringed island needs 4. It can take at
  most 1 right (the 1 there has room for no more), 2 down, 2 up: 5 in
  all. So even with the most everywhere else, it needs one down and one
  up." Limits named: a bridge in the way, a neighbour with no more room,
  islands that would be cut off. Small's words are short ("Here is a
  bridge for the ringed island."). The hint's ring and words go with the
  next change to the board (not greyed and kept, as in Find the Stars:
  mockup v1's way).
- **The end:** the result in the hint bar beside one big star, the
  tools replaced by **Next** / **Try again** / **New game**. Solved:
  every island wiggles, "Solved in 0:39! / 1 hint · New best!" (best
  time per size), the sparkle.
- **Puzzles: 200 per size, made ahead of time** by
  `tools/bridges-puzzles.js` into `data/bridges.json` (41 KB, about 8 s
  to make): the first kept seeds from 100,000 (Small), 200,000 (Medium),
  300,000 (Large) on, **no two the same shape turned or flipped**
  (Small has only about 630 in all), shuffled once with a fixed seed.
  The maker (mockup v1's): islands only where some rows meet some
  columns (so they see each other), none side by side, one on each edge,
  never two empty rows or columns together; a random network of
  non-crossing bridges (a spanning tree, then a few more); kept only
  with exactly one answer (a solver counts up to 2) that the hints'
  step-by-step reasoning reaches, and enough possible bridges per island
  (Small 1.0, Medium 1.2, Large 1.38). Large keeps about 1 seed in 600.
- **Kept on the device** (`web-games-bridges`): the next puzzle and the
  best time per size (see "Puzzle order"). **Kept for a reload** (as
  every game): the puzzle, its bridges and Undo, the hints, the clock,
  the hint on show, Show me how's step, the result.
- **Sounds:** a tick per bridge, "uh-oh" for a refused crossing, a ping
  for a hint or step, the sparkle when solved.

## Face names

Each face has a **fixed name** (developer, 2026-10-08), with **no
renaming** ("not sure optional rename is worth the complexity"). The
names (agreed 2026-10-09): bear **Teddy**, cat **Kitty**, dog **Buddy**,
bunny **Hoppy**, fox **Foxy**, panda **Ping**, pig **Piggy**, frog
**Froggy**, lion **Leo**, mouse **Squeak**, monkey **Coco**, chick
**Peep**, **Grandma**, **Grandpa**, **Robot** (`NAMES` in
`src/core/players.js`).

- **No girl or boy faces** (developer, 2026-10-09): a fixed name can't
  fit a real child, and two brothers couldn't both be "the boy" (two
  players never share a face). Children pick an animal.
- **Where the names show:** under each face in the pickers; on every
  scoreboard (instead of "You" / "Player 1" / "Player 2"; in Matching
  cards and Five Dice above "pairs" / "points" / "won N"; under the face
  in Rock paper scissors) and on the "Games won" strips (its label on two
  lines, to keep one row on a phone); beside the face at the top of Five
  Dice's score card (left out when both long cards show at the end: the
  columns are 48 px on a phone); under your card in Rock paper scissors
  instead of "You"; and in the turn lines: "<face>
  Leo's turn" (also against the robot, instead of "your turn"), "Leo
  wins!", "Robot is thinking…", "Leo, find 3" (Count to 9), "Leo rolled
  4" (Snakes and Ladders), "Leo's turn. Roll!" (Five Dice).

## Sound

Small effects in every game, picked by the developer from a sampler
(2026-10-09; journal, "Sounds picked from sampler v1"):
[Game Sound Sampler](https://claude.ai/artifact/TfxCqWQnvPEfxg4iwX5d8c)
(private Claude artifact, version 1).

- **Made in the page** (Web Audio, `src/ui/sounds.js`): no sound files,
  nothing from other sites.
- **On by default** (developer). A **🔊/🔇 button top-right** on every
  game screen (setup and play), 48 px, turns sound off or on for all the
  games, **remembered on the device**.
- **On iPhone and iPad the sounds follow the silent switch** (developer),
  and leave any music playing alone.
- **The sounds:** a wood tick for setup choices, picking a match or a die,
  and each hop; a thud when a move lands (tic-tac-toe, Connect Four as the
  disc reaches its hole, Nim's Take, a Five Dice score); a swish when a
  card turns (Matching cards, Count to 9, the robot's card in Rock paper
  scissors); a soft dice shake (Five Dice 3D: as the cup shakes); a
  clack as each die lands in Five Dice 3D's tray, with two softer bounces
  (2026-11-07, the mockups' click); a ding for a pair, the right number, or a
  round of Rock paper scissors won; "uh-oh" for no match, a wrong number,
  a round lost, or "One row at a time!"; a climb up a ladder and a
  "wheee" down a snake; a ping for "your turn" after the robot's turn
  where it takes several steps (Count to 9, Snakes and Ladders, Five Dice,
  Nim), but **not in Follow Me**, where the robot's notes are the order to
  count. Follow Me's pads each play **their own note** (`sound.note()`);
  **while you play, the notes are its only sounds** (no ding for a right
  order; developer, 2026-10-09: sound matters more in this game than in
  the others, and extra sounds distract), only "uh-oh" for a miss and the
  end-of-game sound.
- **At the end of a round:** a sparkle when a person wins; a gentle
  wobble-down "aww" when the robot wins; two players, only the sparkle;
  playing alone, the sparkle when you finish; a tie (and "Same!" in Rock
  paper scissors), "ding ding".

## Stats

Which games are opened and played, from where, over time (developer,
2026-10-10; journal, Q12). No paid service.

- **GoatCounter** (goatcounter.com, free, donation-supported): no
  cookies, nothing personal kept; country from the visitor's address,
  which isn't stored. The site `donpark2000` (`GOATCOUNTER` in
  `src/core/stats.js`), domain donpark2000.github.io.
- **Our own few lines send the counts** (`src/ui/stats.js`, on every page
  but log.html), one small request each, no script from another site:
  each **page opened** (its full path, e.g. `/Web-Games/nim.html`; the
  home page `/Web-Games/`), with its title, the screen size and the
  referrer when another site sent the visitor; and each **game started**
  (Play! or Play again) as an event, `play-<game>` (e.g. `play-nim`);
  in Find the Stars also "Same size" and "Another", in Colour Sudoku,
  Laser Lab and Bridges "Next" (`data-play`; Laser Lab's is "New run" after a
  run's 10th puzzle).
- **Only the live site counts** (donpark2000.github.io), not localhost or
  an automated browser, so testing doesn't add to the numbers. **Nothing
  is sent with no connection** (2026-10-11: an iPhone in airplane mode
  shows an alert when the app tries the network); **the page count waits
  2 s** after the page opens and checks then (the iPhone's app can say
  it's online as it opens; see "Offline app"). Each count (sent or
  not, and why) goes in the debug log.
- **The dashboard is public**, linked as "Stats" in every footer (a new
  tab, like "Source code").

## Offline app

The kids' phones have no cellular plan, only home wifi; the games must
work in the car too (developer, 2026-10-10; journal, Q13).

- **An installable web app** (a PWA): no app store, no developer account
  or fee. Opened once with a connection, it can be installed from the
  browser (iPhone and iPad: Safari, Share, Add to Home Screen; Android,
  Windows, Mac, Linux: the browser's Install button) and then plays with
  none. On a computer, a bookmark plays offline too.
- **Named "Let's Play!"** (developer, 2026-10-10; "Web Games" was dull),
  also the home page's tab title. **Icon: the happy bear** on sunny
  yellow (mockup v1, idea A), drawn from the site's own bear by
  `tools/make-icons.js` (`icons/`: SVG, and PNGs at 192, 512 (also
  Android's trimmed "maskable" one) and 180 for iPhone and iPad).
  `manifest.webmanifest` holds the name, icons and colours; every page
  links it.
- **`sw.js` saves the whole site** (every page, style, script, the Five
  Dice robot's data and the icons, about 1.5 MB) on the first visit, so
  every game plays offline, not just the ones opened. It serves the
  saved files first (instant, online or not); other sites (the stats
  counter) are left alone, so **offline plays aren't counted**.
- **Updates:** the saved files carry a version made from their contents
  (`tools/offline.js` writes the list and version into `sw.js`, and the
  version into `src/core/version.js` for the pages; the tests fail until
  it's run after a change). A device that opens the app
  online gets the new version in the background; the next page opened
  uses it, and the old copy is deleted. **The home page loads again by
  itself** once a new version is running (3.11; developer: new versions
  weren't "happening right away. Even if I fully close the app"), so a
  new version shows a few seconds after the app opens; once per version
  (no loop), never on a game page (the next page opened has it), not on
  localhost (`reloadFor`, `src/core/appversion.js`). **The page asks
  for a check** after registering (`update()`; registering again
  doesn't check, 3.11).
- **On localhost the network comes first**, so the local server still
  shows edits on a reload; 127.0.0.1 behaves like the live site, for
  testing it.
- **`src/ui/offline.js`** (every page) registers `sw.js` and logs
  ("offline"): opened as the installed app or in the browser, the saved
  version and file count, a new version taking over, or why there's
  none; what's on the device at opening, each new version's steps
  (found, installed, activated), the check asked for, and the home
  page's reload or why not (3.11). **It registers 2 s after the page opens, and only with a
  connection** (nothing to fetch; 2026-10-11, the iPhone's airplane-mode
  alert; the installed app said `navigator.onLine` true as it opened in
  airplane mode). `src/core/net.js` (`SETTLE_MS`) does the waiting, and
  logs ("net") each online/offline event (until 2026-10-11 also
  `navigator.onLine` 0.5, 1, 2 and 4 s after opening). The browser may still
  check for a new `sw.js` by itself when a page opens; that can't be
  turned off from the page.
- **A version line on the home page**, under the footer (developer,
  2026-10-11: to see on a phone whether a new version has arrived):
  "Version 1.0 · Oct 16, 2026 · 720f74": the release number (see
  "Releases"), the day `tools/offline.js` made that version and its first
  6 characters. **Always the version of the page's
  own files** (`src/core/version.js`), however it was loaded (developer,
  2026-10-11: "The version should always be the version"; until then it
  was asked of the running `sw.js`, and a first visit or a hard reload
  showed "Not saved for offline yet"). When a new version takes over
  while the page is open: "(new version next time: …)". **Tapping it
  opens the log page** (see "Structure").
- **The app's name starts it, and the log has the same line** (developer,
  2026-11-21: "it makes sense to me that the version info on the home
  page matches the version in the logs"; each app keeps its own numbers):
  "Let's Play! 11.7 · Nov 21, 2026 · a73ff6" on the site, "Topple Lab
  0.4 · …" in the lab (`APP` in each app's `release.js`, its installed
  name, checked against its manifest by a test). Each page's heading in
  the log ends with it: "=== 2026-11-21 13:27:38 index.html, 1024x768 ·
  Let's Play! 11.7 · … ===" (`pageTitle` in `src/core/log.js`), so a
  saved log says which version wrote each page's lines.

## Releases

A release number for people (developer, 2026-10-16: "a more human
meaningful version number"): **x.0 for a new game, x.1, x.2 ... for
fixes and changes**, starting at **1.0** (2026-10-16: everything on the
site until then). The site's version stays the files' fingerprint
(`tools/offline.js`), which is what makes devices fetch a new copy; the
release number goes in front of it on the version line.

- **Set by hand at each publish** in `src/core/release.js` (whether a
  change is a fix or a new game is a judgement): Claude proposes the
  number when asking to publish ("Publish as 1.1?"), the developer
  confirms or changes it. `tools/offline.js` copies it into `sw.js`, so a
  new version taking over says its release too.
- **Release notes** in `RELEASES.md`, newest first, under "## X.Y
  (YYYY-MM-DD, version <the site's version>)": what changed, in a few
  lines for the developer (no "What's new" in the app: developer,
  2026-10-16).
- **Visible on GitHub:** each release is a git tag `vX.Y` on `main` and a
  GitHub release with its notes.
- **Every publish is a new release.** `node tools/release.js` checks
  before a publish: the number is x.y, newer than the last tag and not
  one already made; `RELEASES.md`'s newest release is that number, with
  notes and the site's current version; `tools/offline.js` is up to
  date. `node tools/release.js notes` gives the notes for the GitHub
  release, a paragraph or list item per line (GitHub shows every line
  break in a release's text). `npm test` checks the number's form and that `RELEASES.md`'s
  newest is it.

## Topple Lab

**Retired in site 11.9** (developer, 2026-12-15: "Yes move it"): its new
look (lab 0.1-0.11) is Let's Play!'s Topple! now, its code and pictures
moved into the site (`src/`, `data/topple/levels/`, `models/`, `moon/`,
`park/`), `tools/topple-lab.js` and the lab's release checks gone. What's
left at `topple-lab/` is for the devices that have it installed: its three
pages are one page saying where Topple! is now, with a way there and how
to uninstall; `goodbye.js` clears its saves (only names starting
`web-games-topple-lab-`) and its offline copies; its `sw.js`, picked up
by an installed lab as an update, deletes only the lab's caches
(`topple-lab-...`), unregisters itself and opens the page again. Its
manifest and icons stay, so the installed app finds that update. Its
release notes stay under RELEASES.md's "# Topple Lab". Tested:
`tests/topple-lab-retired.test.js`. What follows is how it was.

A copy of Topple! for trying bigger changes apart from the live game
(developer, 2026-11-20, journal Q139: a more realistic look, the moon's
sounds), without "any risk of accidentally corrupting the current game".

- **Its own address and installed app**, not on the home page:
  `…/Web-Games/topple-lab/`. Named **"Topple Lab"**, with the bear on lab
  purple for its icon (`node tools/make-icons.js lab`). Its home page
  (`topple-lab/index.html`, its own) has a button to its Topple!, a
  "Being tried" list and the version line, which opens **its own log
  page**. No visit counter.
- **An app identity of its own** (journal Q140, lab 0.5): a manifest's
  `id` is read from the site's origin, not from the manifest's folder,
  so `"id": "./"` in both gave one app, and Chrome on Android took the
  lab for an update of the installed Let's Play!. The lab's manifest has
  **no `id`**, so it's its own address; Let's Play!'s stays `"./"`
  (`https://donpark2000.github.io/`): changing it would make installed
  copies another app. A test works out both and fails if they match.
- **On Android, install the lab before Let's Play!** (developer's
  tablet, 2026-11-22): the lab's address is inside Let's Play!'s, so
  with Let's Play! installed Chrome calls the lab "already installed".
  To put the lab on later: uninstall Let's Play! (keeping its data),
  install the lab, then Let's Play! again. For now only: no address of
  its own for the lab, since **in the end it replaces Let's Play!'s
  Topple!** rather than living on (developer, 2026-11-22).
- **Release numbers of its own** (developer, 2026-11-20: "Own lab
  numbers"): 0.1, 0.2 ... in `topple-lab/src/core/release.js`, notes under
  `RELEASES.md`'s "# Topple Lab" heading, each a git tag `lab-vX.Y` on
  `main` and a GitHub pre-release (so the site's stays the latest). A
  publish that changes only the lab is a lab release and leaves the
  site's release and version as they were; `node tools/release.js lab`
  checks it (`lab notes` gives its notes), as "Releases" says for the
  site's.
- **It runs the main site's code, except the files it has its own copy
  of.** Its pages are made from the main site's by `tools/topple-lab.js`
  (`topple.html`, `log.html`: the main site's styles and scripts from
  `../`, the lab's name, manifest and icons), so a fix to Topple! reaches
  the lab too. Each lab page's **import map** sends the main site's
  imports of a copied file to the lab's copy, and a copy's own imports
  back to the main site's files (one three.js). **A main-site file is
  changed for the lab only by copying it first:** `node tools/topple-lab.js
  copy src/ui/…` copies it to `topple-lab/src/ui/…` (scripts and styles
  only), where it's changed. Its first copy: `topple-sets.js`, its
  pictures one folder up (`../data/topple/`).
  `node tools/topple-lab.js check` lists the main-site files that differ
  from `main` (git): none while working on the lab.
- **Its saves are its own.** The main site's code keeps the game, the
  tutorials seen, the sound and drawing settings and the log under names
  like `web-games-topple-game`; the lab and the main site share
  `donpark2000.github.io`'s storage. Every lab page starts with
  `topple-lab/lab/start.js`, which swaps the page's two stores
  (localStorage, sessionStorage) for a view that puts
  `web-games-topple-lab-` in front of every name, before any other code
  runs: the lab's game is `web-games-topple-lab-web-games-topple-game`,
  and it never reads, writes or clears a main-site name. **If a browser
  won't let the stores be swapped, the lab doesn't start** and says so.
  (Code that reached the store another way, through a frame, would get
  the real one; the main site's code doesn't.)
- **Its own offline files.** `topple-lab/sw.js` is the main site's
  sw.js with the lab's cache names (`topple-lab-…`, not `lets-play-…`),
  made by the tool, so each app's clean-up of old copies touches only
  its own. It saves the lab's files and the main-site files Topple!
  uses (scripts, styles, Topple!'s pictures): 184 files, 8.6 MB, a
  download of its own the first time (it keeps nothing from the main
  site's cache), then only what changed. The main site never lists,
  links or loads anything of the lab.
- **Looks, level by level** (developer, 2026-11-22: "do all the rest of the
  levels ... and just publish it when you are done"; journal "Topple Lab,
  levels 2-10"; releases 0.6-0.10): looks only, the play and the physics' shapes as in
  Topple!. A level whose 360° photo has flat open ground takes it for its
  ground (`photoGround`, `SETTINGS.photo`: levels 1-5; level 3 in a new
  photo, a snowy field, the mountains' having no flat snow close up; a
  plane filling only the depth hides what is under it; level 5 is level 3's
  photo made into night once, by a script, with a picture of what is sky, and
  pools of coloured light under the glowing blocks). Firs of needle sprays
  round the physics' tiers (`src/core/fir.js`, `src/ui/topple-fir.js`), stone
  in a photo from three sides (`src/ui/topple-tri.js`). Photographed
  models for the scenery (`topple-lab/src/ui/topple-models.js`,
  `data/models/`): Poly Haven's, cut down to at most 1,500 triangles each,
  a small JSON and three pictures; with a soft shade under what stands
  outside the sun's shadow. All CC0 (NASA's public domain where said), all
  the lab's own photos and models together under 12 MB (tested).
- **The lab's moon** (`src/ui/topple-moon-photos.js`, lab 0.10): a photo of
  dust over a map of craters, hills past 22 m (flat wherever anything
  stands: `src/core/moon-ground.js`), panelled metal and rock laid from
  three sides (each block's own copy of a material keeps its shader:
  `copyMaterial`), NASA's Earth. Its photos load before the first moon
  scene; without them it's drawn as Topple!'s. **One lighter drawing for
  both worlds** (developer, 2026-11-22: "retain the need for lighter drawing
  on the same device at all levels and worlds"; Q142, lab 0.11): one watch,
  whichever world is shown, its cuts made to both worlds' drawings and to
  one made later (`src/core/shared-drawing.js`); kept for the release, as
  Topple!'s. In the light drawings nothing is left all metal (`plainMetal`:
  Topple!'s steel and brick go dark there).
- (Until 11.9) **`node tools/offline.js` brought both up to date**, the main site and
  then the lab (its pages, sw.js, file list and version), since the lab
  is made from the main site's files; the tests fail while either is
  out of date.

## Coming back to a game

**At most one game in progress, kept only for a reload or a trip to
another app** (2026-10-15, journal Q22; developer: "A restart should
always start clean. In fact I would suggest that starting any new game
clears out any in-progress games. It is one app." and "clicking Home
should also wipe out current state of any one game"). This replaced
Q20's rule of the same day (every game kept on the device until
finished, and the app's icon going back to the last game).

- **Kept in the browser's per-session storage** (`sessionStorage`,
  `src/core/resume.js` and `src/ui/resume.js`), after every change and
  as the page is hidden or left, and **picked up when the page opens
  again in the same visit**: a reload, or back from another app. A
  restart of the app (or a new browser tab) is a new session, with
  nothing kept: the home page, a clean slate. (Whether iOS closing the
  app in the background on its own keeps the game is to be measured on
  the iPhone; either fits the rule.)
- **Cleared by:** 🏠 (and nothing kept after it), **the home page**
  (also back to it, from the browser's memory or not), and **opening a
  different game** (any other game's kept state is cleared). A game page
  shown again from the browser's memory after its state was cleared
  starts fresh (it reloads). The app's icon no longer goes back into a
  game.
- **A new version clears it too** (3.11; developer: "any version update
  and any time I go to the home page should clear previous state"): a
  kept game carries the site's version and isn't used by another.
- **The visit** (3.11): what a game keeps on the device for the puzzle
  under way (Laser Lab's) is tagged with the visit and version
  (`visitTag`, in the per-session storage) and picked up only in the
  same one. The home page ends the visit; a restart is a new one; a new
  version a new tag. Progress chosen to be kept stays: Laser Lab runs
  (place, savings, hearts) and best runs, Find the Stars', Colour
  Sudoku's and Bridges' next puzzles and best times, sound on/off, the debug log.
- **As it was left**, with what was moving finished or done again: a
  robot's turn starts again; two cards left showing settle; a roll or a
  move being shown is done (Snakes and Ladders: the pieces where they
  landed); a Five Dice box just scored keeps its 3 s Undo; Nim's matches
  picked up stay picked up; Rock paper scissors and Follow Me say
  "Ready?" and play the round again (Follow Me shows the same order
  again); a finished round shows its end, without the sound or cheer.
  Find the Stars: the same puzzle, board, hearts, hints and Show left,
  Undo, the clock and the hint on show (with its Why?); a finished
  puzzle shows its result.
- **Find the Stars' progress stays on the device** (`web-games-hidden-faces`:
  the next puzzle per size and the best times), as before; Colour
  Sudoku's too (`web-games-colour-sudoku`: per level), and Laser Lab's
  (`web-games-laser-lab`: the run per size and lasers, with the puzzle
  under way). Colour Sudoku
  comes back with its puzzle, board, notes, hearts, hints, the selected
  square, Undo, the clock, the hint on show (with its Why?) and Show me
  how's step.
- **Old keys removed:** on the first load after the update, the games
  kept on the device before (`web-games-resume-<game>` in localStorage)
  and the last page (`web-games-last-page`) are removed.
- A kept game that can't be read (an older format after an update, or a
  Find the Stars puzzle no longer in the stock) is dropped, logged, and
  the game starts at its setup screen.
- Logged ("resume"): a kept game found (its screen, how long ago) or not
  used and why; each game's "resumed" with what it picked up; another
  game's state cleared on opening one; "🏠: the game cleared"; "home
  page" with what it cleared; the old keys removed; a cleared page
  shown again from memory, starting fresh.
- **The home page logs its scroll room** (journal Q24: once on the
  iPhone it wouldn't scroll to its footer): the page's height, the
  screen's (`innerHeight` and the visible viewport's), how far it can
  scroll and where it is, when it opens, changes size or turns, is shown
  again from memory, and when a scroll stops at its end
  (`src/ui/scrolllog.js`).

## Puzzle order

Every puzzle game (developer, 2026-10-23, confirming Q28 of 2026-10-19):
**no puzzle comes again until every puzzle of its kind has been
played.** Each size or level keeps one count on the device; a puzzle
is used as it starts (Play, Next, a new game, a new run), and only Try
again plays one again. The stock is shuffled once into a fixed order;
after the last puzzle the order comes round again. As built: Find the
Stars 200 a size, Colour Sudoku 200 a level, Laser Lab 100 a setup (50
for 8×8 with two lasers), its runs taking the next 10 each, Bridges 200
a size. A new
puzzle game follows the same rule.

## 3D games

Started 2026-11-07 (developer: "I wanted to explore 3D games"). Q46 and
Q48-Q50 closed 2026-11-07 as below (developer: "agreed"); Q47, the
oldest device, retired 2026-11-10 (journal; developer: the kids' devices
not known, "I'll just wait until I hear a complaint"). **Five Dice 3D built** 2026-11-07 (journal,
"Five Dice 3D built") and published as release 7.0 the same day.

- **In this repo, on a branch**, not a new repo: the 3D version reuses
  the 2D game's rules (`src/core/`) and tests, the debug log, sound and
  the release tools.
- **Published as new games beside the 2D ones until proven** (the
  phone and tablet can only try what's published): first **Five Dice
  3D**, next to Five Dice, as release 7.0. Whether it later replaces the
  2D game is the developer's call. **Five Dice 3D replaced it**
  (2026-11-08, Q58, Q59): the 2D page is gone, fallback included; the
  name stays "Five Dice 3D" (developer: "so it is clear which version of
  the game I want feedback on once my grandkids try it").
- **three.js**, one pinned copy in the repo (MIT), cached by the offline
  app like any other file (about 0.7 MB, downloaded by every install).
  No model or image files: shapes and dots are made in code. A device
  without WebGL is told it can't show it (until 2026-11-08 pointed to
  the 2D game). **A fixed camera**: no
  turning or zooming; tap to pick.
- **Five Dice 3D's dice tray**, agreed from mockup v2
  ([Five Dice 3D Tray](https://claude.ai/artifact/XsCVMyHvGaGVmaSqq3oHqR),
  private, version 4; developer: "The cup is great. And the movement of
  the dice that are not rolled again work well."): a wooden tray with
  green felt seen from a fixed camera (no turning or zooming); tap a die
  to pick it up (it lifts over a ring; tap again to put it back), as in
  Five Dice; on **Roll**, the dice kept are lifted to a **row along the
  back**, in their left-to-right order, turned square to the front; the
  picked dice hop into **a leather cup** that shakes, tips and pours them
  onto the felt, about 2.5 s in all; normal speed only. **The rules pick
  the numbers and each tumble is steered to land on them.** Colour, dots
  and corners not chosen yet (the mockup's white, pressed-in dots, a
  little round, unless the developer says otherwise).
- **The whole play screen**, agreed from play screen mockup v1
  ([Five Dice 3D Play Screen](https://claude.ai/artifact/JbXs6Vn444DcXPrYoHaXjL),
  private, version 1; developer, 2026-11-07: "I like it all except phone
  sideways"): Five Dice's play screen with the tray in the dice row's
  place, over the sheet; **Roll on the tray's front right corner**, where
  the cup comes (no die lands under it; it fades while the cup is out and
  is ↩ Undo there after scoring; off the tray since 7.2, see below); the dice waiting along the back at a
  turn's start (in the cup since 7.6, see below); the tray's shape following the room; the play screen up
  to 680 px wide; a sideways tablet with the tray over the sheet in the
  middle column. **A sideways phone: option A** of version 2 (developer,
  2026-11-07: "A"): Play again and New game in the left column between
  the 🏠 and the 🔊, the scoreboard upright beside the sheet, the tray in
  the right column under the turn line; nothing to scroll (dice 34 px,
  rows 34 at 780 × 340).
- **Dice colour picked on the setup screen** (developer, 2026-11-07:
  "when we do the set up for the game, can we keep the option of
  selecting dice color?"): white, red, blue or black, as in tray mockup
  v1; white preselected, kept with the other picks.
- **The dice line up, and show the score** (Q53, Q54; agreed from the
  [Five Dice 3D Dice Moves](https://claude.ai/artifact/FZvYxrkGijE5quRBPSH9vW)
  mockup, version 1; developer, 2026-11-08: "Q53 - line up at front. Q54
  Dice show score"; built the same day): once a roll has landed, the dice
  just rolled slide into **one row along the front**, left to right as
  they landed, square to the front; the kept dice stay along the back.
  When a box is picked, **the dice that score it stand forward** in that
  row, grouped like the box's picture (the number's dice for 1s-6s; the
  dice the same; the 3 and the 2 with a wider gap for a full house, the
  smaller number first (since 2026-11-08, after 7.3; until then the 3
  first, as the picture); one of each
  number low to high for a run, 4 for the small run; all five low to high
  for "?"), and hop once; the rest step back to the back row; a box
  scoring 0 moves nothing; **Undo** puts every die back. The robot's
  boxes too, its turn passing after 2.4 s (1.5 s in Five Dice). (Until
  7.2, where Roll left no room at the front, the row moved left or stepped
  back towards the back row.) A game picked up again shows its dice lined
  up along the front.
- **Roll off the tray, the rows centred and in order, new words**
  (release 7.2; Q55-Q57; developer, 2026-11-08, after 7.1 on the phone:
  the row was sometimes left, sometimes centred, once mid-tray; no
  mockup: "part of what we need to verify is spacing on the phone"):
  **Roll in its own row just over the tray** ("Maybe above the board"),
  or **beside it at its right where that gives bigger dice** (an upright
  phone: over it, dice 22 px; beside, 33; developer: "Beside"); greyed
  while the dice roll. So **every row is centred along the front**.
  **Both rows in order, smallest to highest** (developer's suggestion;
  the kept row too, agreed): once a roll lands, **in one step** (developer,
  2026-11-08, after 7.2: "they move into their sorted order instead of
  'jumping' around"; until then they lined up as they landed, then
  sorted) each rolled die goes from where it landed straight to its
  place in order, at the lowest height where it meets no other die
  (`intoRow`), and the kept row puts itself in order where it stands at
  the same time, dice passing others going over them (`sortRow`); 0.7 s
  in all. The kept dice move only then, never on their own. **The turn line** (Five Dice 3D only; the 2D
  game "very close to" being replaced): "Tap dice to roll again, or pick
  your score", "Pick your score" after the third roll, "Five the same!
  Pick your score" ("tap", not "select"; the sheet "does not really look
  like boxes"). Sizes (the built-in browser): upright phone 393 × 760,
  Roll beside, dice 33, rows 28; sideways phone 780 × 340, dice 34, rows
  34; upright tablet 800 × 1280, dice 76, rows 64; sideways tablet 1280 ×
  720, dice 49, rows 42 (55 and 48 in 7.1); a small phone upright 375 ×
  667 still scrolls (as in 7.1, by 59 px more).
- **A turn starts with the dice in the cup** (release 7.6; Q60; agreed
  from the [Five Dice 3D Cup Start](https://claude.ai/artifact/HBjnrfUnApYoMHNDTZnvkD)
  mockup, version 3; developer, 2026-11-08: "show no dice on the board,
  and maybe the cup that clearly has some dice in it before roll is
  pressed", then "v3 is good"): when the turn passes, the cup stands on
  the felt under where it pours from and all five dice hop into it, the
  nearest first; the cup comes once no die is in its way (on an upright
  phone's shallow tray 0.32 s; all in by 1.0 s). **A tap on the waiting
  cup rolls**, as Roll does (refused on the robot's turn, as Roll is). On
  Roll the cup lifts to where it pours in the time the dice used to hop
  in, so a roll takes as long. **The cup shows the dice in it on every
  roll, full size, heaped** as real dice would be (developer: "you could
  not count them without turning the cup over"; mockup v2's half-size
  dice, one heap per count, were dropped): two on the bottom, the 3rd and
  4th on them, the 5th on top, so 1-2 show inside it and 3+ over the rim;
  on a 2nd or 3rd roll the picked-up dice stay lifted on the felt until
  Roll (their numbers in sight, one can be tapped back), then each shows
  in the cup as it hops in. **The cup** 1.7 times as wide and 1.6 tall
  (was 1.4), the same size waiting and pouring. A game picked up at a
  turn's start shows the dice in the cup. Logged: `dice into the cup`
  (the order, when the cup comes, when all are in), `dice placed in the
  cup`, `roll from the cup`, `cup tapped: roll`.
- **As built** (2026-11-07): `five-dice-3d.html`, in 👥 Two players after
  Five Dice, its home picture five dice seen at an angle on green felt
  (until 9.3; see "Home pictures" below).
  **The game is Five Dice's**, shared: `src/ui/five-dice-game.js` (setup,
  turns, the robot, the sheet, pop-ups, coming back to a game) with each
  page's own dice, `src/ui/five-dice.js` (the flat row) and
  `src/ui/tray3d.js` (the 3D tray, three.js); the tray's maths with no
  DOM or three.js in `src/core/dice3d.js` (tested under Node), and which
  dice show a box in `src/core/showbox.js`. three.js
  r160 in `src/vendor/three/` (the minified build, the rounded box, the
  MIT licence; its README says where from), saved for offline with the
  rest. **Dice never touch where they land** (the mockup could overlap
  two at its tightest spacing): on an upright phone's shallow tray, 4
  dice thrown beside 1 kept nearly always need the whole tray, so they
  may land beside the kept one in the back row. **Fitted with the longest
  turn line** ("Tap dice to roll again, or pick your score"; until 7.2
  "Five the same! Pick a box, or tap dice to roll again"),
  so no words make the page scroll. Sizes (the built-in browser): an
  upright phone 393 × 760, dice 35 px and rows 28; a sideways phone 780 ×
  340, option A, dice 34 and rows 34; 667 × 375 and 852 × 393, option A,
  dice 35; a sideways tablet 1280 × 720, the tray over the sheet in the
  middle, dice 55 and rows 48; an upright tablet 800 × 1280, dice 77 and
  rows 64; fitted in 40-270 ms (the mockup's 0.9-1.6 s). **A device that
  can't show 3D** (no WebGL, or three.js won't load) sees only "This phone
  or tablet can't show the 3D dice" (until 2026-11-08 with a **Play Five
  Dice** button to the 2D game).
  Logged: the fit (layout, sizes, tries, ms), each roll's spots (where:
  front, tray or rows; how far apart), each landing (the rules' numbers
  and the faces seen), the dice colour, taps on the tray, and why 3D
  couldn't start. **No double-tap zoom on the tray** (2026-11-08, after
  7.4; developer: the screen zoomed in "a couple of times"): its canvas
  cancels each touch's end, as every other game's board does (its taps
  are pointer events, so they still come); a quick second tap is logged.

- **Drawing lighter on a slow device** (Q99, release 10.6; developer,
  2026-11-13: "responsiveness when aiming and hitting targets is more
  important than cosmetic details"; taking a few seconds to load a scene
  "is not that bad"): Tin Can Alley and Topple! watch their frames while
  they play. Three levels (`src/core/drawing.js`): **as drawn**; **light**
  (0.75 pixels, Basic shadows (one read a pixel instead of 16-17), no
  reflections, plain surfaces (one whose metal map is taken away is left
  little metal, not all: 11.8), the park's far trees hidden); **lightest**
  (light with no shadows). Antialiasing and the photo skies stay (the
  speed test found they cost nothing measurable). After 1.5 s of play
  (and after each scene or round starts, or a level changes), the
  frames of each 3 s are judged: a median over 40 ms (under 25 a second)
  steps to the next level; gaps over 0.5 s (the page hidden) start again.
  Never back up within a release: the level is **kept on the device with
  the release** (`web-games-3d-drawing`, per game), so a new release
  measures again from as drawn. A device that keeps up never changes.
  The cuts are made again on every scene and setting (their new
  materials). The speed test's numbers on the tablet: as drawn 3.5 frames
  a second on the building site, every cut 60 (journal, "The speed test
  on the old tablet"). Logged: `drawing` (the level at the start, kept or
  measured again), `drawing lighter` (from, to, the median frame and
  frame rate, what changed), and each round's or scene's end with its
  level.
- **Home pictures** (2026-11-11, release 9.3; Q66: the flat drawings
  "do not seem to suggest a 3D experience"): each 3D game's home tile is
  a still from the game itself, `icons/home/<game>.webp`, 300 x 300 (the
  tile is 150 px), under 40 KB, made by `node tools/home-pics.js` (it
  plays each game in headless Edge to a set moment and cuts the picture
  out; run it again when a game's look changes, then `node
  tools/offline.js`). The moments (developer, after mockup v1): **Tin
  Can Alley** the ball just reaching the top can, cut close round the
  cans and the ball (9.4); **Topple!** the two-storey tower 0.2 s after a
  ball hit its top, leaning over, the ball held where it hit (9.4; 9.3's
  second ball flying at a tower already falling looked as if it fell
  before the ball hit); both with light **motion lines** behind the ball
  (drawn by the tool, from the ball's path in);
  **Five Dice 3D** the cup lifted over the tray with the dice in it, seen
  from lower than the game's camera (the tool moves the camera; the game
  is unchanged). The games' rules pictures stay drawn (`stallMini`,
  `toppleMini`). A still that fails to load is logged (`picture
  missing`).

### Tin Can Alley

The second 3D game (named by the developer, 2026-11-09), agreed from the
[Fairground Stall Mockup](https://claude.ai/artifact/DTqc3rqnWY2juJ2SsR188X)
(private, version 4; journal, "Fairground stall mockup v1" to "Stall
mockup v4 tried"). Built 2026-11-09 (journal, "Tin Can Alley built"); release 8.0.

- **A fairground stall** seen from behind the thrower, a fixed camera: a
  wooden counter in front, a shelf of stacked cans on a red cabinet ("KNOCK
  THEM ALL OFF!"), a curtain behind, striped walls and roof. The scene in
  metres as the mockup (the shelf 2.4 away, 1.0 high, 1.7 wide, 0.26
  deep; cans 0.15 across and 0.22 tall).
- **Knock every can off the shelf with 3 balls.** A can counts once it's
  off the shelf (below its top, or its middle past an edge). All off:
  "All 6 off with 2 balls! 🎉"; out of balls once the cans are still: "4
  of 6 off"; tap for the next round.
- **The cans:** Pyramid 6, Pyramid 10, Pyramid 15 or Wall 9 (the wall
  harder; developer: "nice to have the option of the pyramids or the
  wall"). **Medium**, 0.14 kg each, against a 0.2 kg ball; no weight
  choice. **They stand still until hit** (asleep until the ball touches
  one; awake from the start they creep and jitter).
- **One control: drag back and let go**, as a catapult: how far down sets
  the speed (3-12 m/s), and so how high on the stack it hits, every throw
  leaving at 20° up; sideways aims the other way (up to 22°). **A ring
  where it will hit** (where the path crosses the shelf's front, or flat
  on the ground if short), moving as you drag; no path dots. Separate
  angle and speed (a slingshot) is for the block game, not this one
  (developer, 2026-11-09).
- **After each throw the camera cuts to the side** (outside the stall,
  the near wall cut away), holds 1.8 s, glides back behind in 0.6 s; the
  next ball then. No slow motion.
- **The gap behind the shelf 0.45** (the curtain's face; twice a can's
  height), so a tipped can always falls (v3's 0.22 left cans leaning on
  the curtain).
- **Physics: cannon-es 0.20.0** (MIT), one pinned copy in the repo beside
  three.js, cached for offline.
- **Stepped by our own fixed-step loop** (`src/core/fixed-step.js`, Q65;
  both 3D games): steps of 1/120 s. **Real time on a slow device** (Q99,
  release 10.6): a frame moves the game on up to 0.1 s (`MAX_FRAME_S`; at
  most 12 steps), and the steps may use up to half of the frame's own time
  (at least one step's), so the game keeps to real time down to 10 frames
  a second while the physics needs under half of each frame. (Until 10.6,
  as cannon-es's own `world.step`: at most 0.05 s and 8 steps a frame,
  given up after one step's real time, 8.3 ms; on the 2019 Galaxy Tab A
  that played the games at 0.15-0.43 times real speed.) The game hands it
  the clock, so a device too slow even for that still gives up catching
  up and drops steps (logged as `stepsDropped` at a round's or scene's
  end); the tests hand it none, so every step is taken and a throw comes
  out the same on any machine.
- Sound as the mockup: a tin clink for each can hit, a thud for the ball,
  a whoosh for a throw, a tune at the end.

**As built** (2026-11-09; developer: "Set up screen: Can config, and
avatar. Place with other one player games. It should work in either
orientation but the buttons and score can move so we maximize the
actually game play area for each orientation"):

- **Setup:** the rules line with the stall in small, **Pick your face**
  (the 14 faces, the bear first), **Which cans?** (Pyramid 6 preselected,
  10, 15, Wall 9, each drawn), Play!. **Home:** 👤 One player, after
  Follow Me; its picture the stall in small, the top can falling off.
- **Play: the stall fills the screen**, the footer hidden while playing.
  Upright: the 🏠, the name and the 🔊 in a row over it; your face, "N of
  6 off" and the 3 balls (white with the orange band, used ones faint)
  in a bar under it, with **↺ Start again**. Sideways: all of that in one
  column at its left (the 🔊 at its foot), fitting a phone 320 px tall.
  The stall takes 67 % of a 320 × 568 screen, 75 % of 393 × 760, 80-84 %
  of sideways phones, 85-90 % of tablets. No fitting search: the canvas
  takes its grid cell. **The view from behind is fitted to the cans**
  (2026-11-09, Q62; developer: "a big part of the screen is just
  decoration"): from the ball in the hand (its foot) to the pile's top,
  3° spare over the pile and 1° under the ball, upright wide enough for
  the pile with 3° spare each side (the shelf's ends may be cut off);
  the camera stays where it was, tilted to their middle. Pyramid 6 and
  Wall 9 31.5°, Pyramid 10 36°, Pyramid 15 40° on a phone either way
  (were 53° upright, 44° sideways): the pile about 1.6× bigger upright
  and 1.35× sideways (Pyramid 15 1.3× and 1.1×). **The side view keeps
  the whole stall**: its field of view follows the stall's shape as
  before (upright at least 50°, wider on a narrow stall; sideways down
  to 44°), and the glide back blends the two.
- **Over the stall:** "Drag back, then let go to throw" until the first
  throw, just over the ball in the hand (placed from where the ball
  shows; the pile now reaches the stall's top); the round's end in a card: your face (smiling or sad), "Teddy
  knocked all 6 off with 2 balls! 🎉", "Teddy knocked 4 of 6 off" or
  "None off this time", **Play again** (the same cans) and **New game**.
  Start again asks first ("Start this round again?" Yes / No).
- **Code:** the rules, the stall's measurements and the camera in
  `src/core/tin-can-alley.js`; the physics in
  `src/core/tin-can-alley-physics.js` (tested under Node); the drawing in
  `src/ui/tin-can-alley-stall.js`; the screens in `src/ui/tin-can-alley.js`.
  A device that can't run three.js, cannon-es or WebGL sees only "This
  phone or tablet can't show the 3D stall".
- **Sounds:** `clink` (louder the harder the knock) and `whoosh` (louder
  the harder the throw), new; `thud` for the ball on wood; `win` when
  all are off, `aww` when some are left. The clinks stay out of the log.
- **Coming back:** the round as it last stood still is kept (the cans'
  poses, the balls used); a ball in flight comes back to the hand.
- **Logged:** 3D started (WebGL, versions), the fit (the stall's size,
  the field of view, upright or sideways), each throw, the first can
  hit, cans off, the camera's moves, the round's end (with fps and the
  physics' ms), Start again, resumed, why 3D couldn't start.

### Topple!

The third 3D game (named by the developer, 2026-11-10; "the block game"
until then), agreed from the
[Block Game Mockup](https://claude.ai/artifact/BM1XFGo1q8gkX7dYqaAzrT)
(private, versions 1-8; journal, "Block game mockup v1" to "Mockup v8
tried"). Built 2026-11-10 (journal, "Topple! built"); release 9.0.

- **Knock every block of a structure down with 5 balls from a
  slingshot**, in a park (a mown lawn whose stripes are 1 m apart, trees
  far off), seen over the thrower's right shoulder. The structures stand
  on the ground: an arch, two posts, a pyramid, a bench, a pair, a row
  (scenes 1-4), a two-storey tower, a fence or a trio (scene 5); every
  block on the ground is upright, so a hit can tip it. **Some structures
  fall whole, some in parts** (developer, 2026-11-11, Q72: "it would be
  better if some shots just knocked some posts down"; "use both in
  different scenes"): the arch, posts, pyramid and tower are posts
  carrying the rest, so a post hit drops it all (the "strategic point");
  the bench is a plank on four posts, so one knocked leaves it up; the
  pair, the row and the trio are separate pieces slanting away to the
  right, close enough that one falling can knock the next ("falling
  pieces from one target could still knock down pieces from another").
  Scenes 1-4 are four different structures, at least two of the bench,
  pair and row. A structure with depth is set back so its front stands
  where a one-row structure's does. **A block is down** once tipped more than 45° or
  dropped 0.6 of its smallest side, and stays counted down; but **a
  post** (taller than wide and deep) only while it lies tipped past 30°,
  however far it fell, and up again under 25° (developer, 2026-11-10,
  Q69: two posts leaning on each other were counted down, so 45°;
  2026-11-12, Q91: posts leaning on the debris left it unclear what was
  left to hit: "relax the rule a bit (say 60 degrees instead of 45)",
  60° above the ground). A block
  knocked further sideways than a throw can aim (22° and 2° more) counts
  as down (developer, 2026-11-12, Q85: a cube slid out of reach); so, once
  it has slowed (under 0.3 m/s), does one **further out than any throw
  reaches** (the scene's strength at the best lift, `throwRange`, and 0.2
  m) or **off the screen as it's held** (every corner of the block itself,
  as it's turned, past one edge; upright, the view's right side is nearer
  than the aim's; 2026-11-14, Q107: its own corners, not a box round it)
  (developer, 2026-11-13, Q103: "too far to reach = down"; out of sight,
  "Making things smaller to fit is only going to make a hard situation
  much harder"; pushing blocks further is play, as long as it can't make
  the scene impossible). Logged: `block down: out of reach` (why: aim,
  range or sight; where), and a lost scene's blocks left, where. **All
  down for 0.35 s: cleared at once**, the win shown (its sound, the 💎,
  "Cleared! 💎" under the pills, clear of the blocks) as the last pieces
  finish falling; **the card once every block is calm** (slower than 0.3
  m/s) for 0.35 s, or 4 s after the win (developer, 2026-11-12: "a long
  pause before calling it complete"; until 10.3 the win waited for every
  block, shard and splash to be still: 2.8 s at the median, up to 8 s;
  before that, the card came "before the final blocks have fallen").
  Out of balls: over 2 s after the last throw once the
  blocks are still (at most 9.9 s).
- **The blocks left glow after a pause** (developer, 2026-11-13, Q101:
  on the phone the building site "looked like all blocks were down ...
  but there was clearly something left I was supposed to hit"; "make
  them glow or get brighter for a few seconds"; a marker over them was
  "visually noisy", Q91): once a scene has waited 4 s for the next ball
  (a ball thrown already, balls left, nothing moving, no finger aiming,
  the pad's show over), the blocks still standing brighten and fade back
  twice, 1 s each, a warm white added over each block's own shape (hidden
  blocks stay hidden); then only after another 4 s (6 s in 10.6;
  developer, 2026-11-13: "I think a delay of 4 seconds is plenty"). The
  wait counts from when nothing moves, or at the latest 3 s after the next
  ball is ready, moving or not (Q105: on the old tablet a pile kept moving
  and the glow came 26.6 s after the throw), so the glow comes by about 8 s
  after a throw. A throw or a drag starts the wait again. Star Light's
  glowing blocks pulse the same way. **The moon's blocks glow the same way**
  (Q133, 11.3, developer, 2026-11-18: "I would like that same feature"): the
  same rule, timing and look; aiming there is the pad held or ↑ ↓ steering. The
  moon's ball rolls on in the dust until it is taken away at 12 s, so the moon's
  glow comes at the most it waits, about 8 s after a drop. (`glowAt`,
  `waitingOn`, `glowWait`, `GLOW_STILL_MAX` in `src/core/topple.js`.) Logged:
  `blocks left glow` (how many left, the wait, the game's and the real time
  since the throw; `moon: true` on the moon); `glow: counting though not
  still` (what was moving, the park).
- **A scene being set up** (developer, 2026-11-13, Q104: "a bigger notice
  in the middle", "a little progress bar or rotating icon"): the park is
  washed with the sky's colour, over the last scene, or over the park's
  own colour for a new level (whose old scene is never shown); a turning
  spinner and "Setting up the scene…" in the middle, over the pills,
  until the scene is drawn. No blur, no progress bar.
- **Things in the way:** one in scenes 1-4, two in scene 5: a **bush**
  between (a ball that touches it keeps 0.1 of its speed and drops
  through it to the ground; developer: "if a ball hit a bush it would
  just fall to the ground"), a **tree** to the left (its trunk in the
  way of a straight throw, its leaf clumps of a lob; only on the left,
  as first made for the side view, since dropped). **No backboards in
  level 1** (developer, 2026-11-10, Q70: not useful "unless they need to
  be part of the solution"; perhaps in a level of 3D frames): the glass
  backboard (lively: 0.7, beside or hung behind) is still made when a
  layout asks for it (`ALL_KINDS`). **Nothing on the ground within a falling
  block's reach** (the tallest block plus 10 cm, in plan view; mockup
  v6: a block came to rest upright against a pole).
- **Leafy** (the [Bush Looks](https://claude.ai/artifact/7yYyVzSf7Cdd4BfPvoaco8)
  mockup, private, v2; developer, 2026-11-10: "B - leafy bush"): small
  leaves at odd angles over a dark core, darker low down. The **tree's
  trunk splits** at 1.3-1.5 m (developer: "a few big main branches
  coming off the trunk"): it goes on up to a clump over the middle, and
  three branches go out and up, each to a clump, spread round so the
  branches show. Each clump is drawn as a **little bush** (mockup v3;
  developer: "just use 'bush shapes' at the ends of the branches"): a
  leafy ball in the middle and 6 smaller ones round it, within about the
  clump's sphere, which the ball touches (not the branches: drawn only).
  The far-off trees one little bush each, their leaves 4 times as big.
  **Every trunk and branch runs into its leaves** (developer,
  2026-11-11: "a gap between the trunk part and the bush part"; the
  far-off trunks stopped at 1.6 m): each into its clump's middle.
- **Every scene is checked before it's shown** (the mockup's check):
  **every block can be seen and hit from the front with a straight
  throw** (developer, 2026-11-10: bouncing and curving "are challenging
  concepts", so "forget about obstacles that hide things completely"):
  every block that can be hit first with nothing in the way is still hit
  first by at least 5 straight throws of a scan, and seen from behind (every
  block at least partly, a third wholly). The things matter; at least 15
  straight throws hit a block (a backboard, when there is one, at least 3
  bank shots). A layout that fails is thrown away and the next tried (25
  at most, else the best). **From level 2, each block's front shows past
  the things** (developer, 2026-11-13, Q105: a wall brick behind the
  wheelbarrow showed only a strip of its top and looked like something
  lying flat; "Stricter scene check"): at least 3 of the 5 points the
  check looks at (its top's middle, three across its front, its side),
  not just one. Before the check, the soft thing (the barrow, the rock,
  the scrub) is moved aside in 10 cm steps (1 m at most) till every block
  shows that well: the nearest step on each side, the one the view needn't
  widen for, else the nearer; never onto another thing. (Only the twin
  towers' barrow needs it, in about half of games.)
- **Levels** (developer, 2026-11-10): a level is **5 scenes**, the 5th
  harder. **From level 2 on, the 5th is the challenge** (developer,
  2026-11-11): the level's theme kept, a bigger challenge than scenes
  1-4 before the next level, but always possible and playable (checked
  as every scene is). Scenes 1-4 vary and get harder too. **Level 1 is
  the way in** and stays as it is: "Making it too hard to reach level 2
  could destroy game interest"; getting there should encourage going on.
  A scene cleared wins a **💎** and the next scene; one not
  cleared loses one of **3 ❤️** and is played again; the last heart lost
  goes back to scene 1, **the same scenes** ("to help kids proceed up
  levels"); 5 💎 finish the level and open the next ("Level 1 done!",
  **Level 2 ▸**: the map, the next level's lock shaking and popping off,
  your face walking the road to it as the dots turn orange, then **Play
  level 2 ▸** or a tap on it starts it; developer, 2026-11-12, Q81:
  instead of the next level's screen). **Five levels** (Star Light the
  fifth, 2026-11-12; the first four 2026-11-11, the
  developer's outline: "level 3 ... the winter theme with ice blocks ...
  snow and mountains ... Frosty Times. [Level] 4 ... the desert ... sand,
  cactus, maybe some snakes, and rock formations similar to deserts in
  the US ... water barrels (that spew water when broken) and wooden
  beams"): the last done, "All levels done! 💎" / **Play again** (new
  scenes, the levels kept open). Later themes, discussed before:
  dynamite, ropes, structures on curved surfaces, balls that roll down a
  ramp once something blocking them is knocked away. **When designing new levels, discuss
  whether they need other views** (developer, 2026-11-10: "keep a
  placeholder for discussing the need for different views when we start
  designing new levels"): level 1 has one, from behind (Q70).
- **The map** (level 2 mockup v1: "The map and level starting screen
  look good"): **Play!** (or **Carry on**) opens it, on the setup
  screen: a node per level up a path of dots, orange as far as you've
  got; done levels ✔, the one you're on lit with your face on it
  (2026-11-12; was "You"), higher ones 🔒
  ("Finish level N first"). **A node starts its level** straight away:
  carried on where it was, or played again once done (developer,
  2026-11-12, Q90: Play!, the map and a Level screen were "start" 3
  times; the Level screen dropped). **Each level keeps its own place**; **a
  done level started again from its start has new scenes** (its own seed
  each time: developer, 2026-11-12, "preserve the theme of the scene but
  be presented with different target arrangements"), while a heart lost,
  or all of them, or a level carried on, plays the same ones. **The level after a done one is always open**,
  so a level added later opens for a game that had finished them all
  (developer, 2026-11-12: level 4 done in 10.0, level 5 locked until
  level 4 was played through again). Under the map, **◀ Faces** and
  **↺ Start again** (the play screen's question, for the level you're
  on: see Play). (**New scenes from scene 1**, on the setup screen, new
  scenes for every level, the levels kept open: dropped in 10.7, Q102.) The
  pictures are a sign of each setting for now (level 1's drawing, 🏗️,
  ❄️, 🌵, 🌙; the mockup's were drawn by the 3D; developer, 2026-11-14,
  Q78 dropped: the signs stay).
  **The testing back door** (developer, 2026-12-15: "some sort of back door
  to open up the map. Not just a URL - I want it to work for the PWA apps as
  well"; 11.9): hold the title **Topple!** (setup screen or map) for 3 s; a
  question, then Yes starts the page again with **a test game**: every level
  and scene open (`openAll`; no level marked done, no stars given), kept
  under its own names (`web-games-topple-game-test`, and `-test` on the
  tutorials seen and the free ball's first meeting), so the real game is
  never read or changed while it's on. A band "🔓 Testing: every level
  open" with **Turn off** shows on the setup screen and the map; holding
  the title again asks to turn it off. On or off is kept on the device
  (`web-games-topple-test`). Logged.
  The map was 140 px a level (at most 700 px tall for five), until Q116, then a
  list of five cards (10.24). **Q117 (release 10.25, developer, 2026-11-16: "the
  map no longer looks like a map ... mixing scorecard, navigation, and game
  settings") made it a road of scenes again, with the stars kept:**
  - **A road winding up the screen**, the 25 scenes (5 levels of 5) as circles,
    level 1 at the bottom, each level a band of its own colour with a banner
    (its sign, number and name) under its first scene. Under each circle its
    **3 stars**, grey until won; **no totals and no "out of"** (the stars are
    all anyone needs to decide what to play again). A circle is at least 46 px
    across; the road is 280-460 px wide and the page scrolls ("scrolling just
    makes the game feel bigger"; smooth, no jump aid). It shows everything
    when it fits (it does not, on a phone). `src/core/topple-road.js`.
  - **Opens scrolled to the scene last played**, your face on it in place of
    its number; after a scene is won the face walks to the next one when the
    map is opened (from where it was last drawn). **The scene you are on is
    always in view** (Q134, developer, 2026-11-18: "your current scene should
    always be visible when you open map"): a walk only when both ends fit
    (at most 0.6 of the window's height apart, the view centred between them);
    a longer way (a scene of another level picked on the map) is not walked,
    the face put on its scene and the view centred there (`mapView`). Drawn
    again for a new width, it is centred on that scene again. **The map shows what can be
    reached:** a scene won, and any up to the **furthest** (the one after the
    last won, or the place if that is further: `furthestScene`), is open;
    the rest show a lock ("Win scene N first"; a level not open: "Finish level
    N first"); playing an old scene again **never shuts a later one**. A level
    done: every scene open.
  - **Where you go:** a tap on a scene you can reach starts it (a won one with
    new scenes, to win more stars). **Winning a scene moves you to the next
    scene on the road** (even one already won, so you can play them through
    for more stars). **Play! / Carry on on the setup screen follows the scene
    last played** (it opens the map there; one tap on your face starts it), not
    the furthest; going elsewhere by hand moves nothing but the place you
    start. A last heart lost still goes back to scene 1 of the level; the
    stars stay. A level done: the next level's first scene shakes and its lock
    pops.
  - **The difficulty is picked on the setup screen** ("How hard?", Normal,
    Harder, Hardest, with its line under it), and **each is a game of its own**
    ("I regard the different hardness levels more like different games"): its
    own levels reached and done, place in each level, hearts, jewels, scenes
    and stars; levels unlock per difficulty. **The map shows the one being
    played and cannot change it:** a small label ("Hardest") at the top, with
    **◀ Faces** and **↺ Start again** (the play screen's question) that stay in
    view as the road scrolls. A game kept before became the one for the
    difficulty it was set to (the other two start at level 1, no stars).
  - **Stars:** a scene won in 3 balls or fewer earns 3, 4 balls 2, 5 balls 1; a
    scene lost none. The **best ever** for each scene of each level on each
    difficulty is kept; it only goes up. **Nothing on the play screen**; the
    card of a scene won shows its stars (popping in one at a time) and "New!
    Your first stars here", "Your best was N", or "The best there is!". Start
    over and Start again keep the stars. The button in play says Map.
    **Try again for more stars** (Q118, release 10.26, developer, 2026-11-17: "it
    is natural to want to try that scene again ... right from the screen that
    tells you the scene is complete"): a button under Next on that card, **only
    while the best kept for the scene is under 3 stars**. It plays the scene
    just won as a scene tapped on the map does (new scenes, 3 hearts and the
    balls again; the game had gone on to the next scene or level, and this puts
    it back); also on a level's last scene. Logged: `try again for more stars`.
    **Every scene should be winnable with 3 stars by a good player** (Q130, Q132):
    checked by `node tools/topple-stars.js` (a search player for each world, its
    throws judged a little off with `--miss`; the balls it needs are the scene's par,
    never shown in the game). The scenes it can't win in 3 get **the blast ball**
    (below; developer, 2026-11-18: the blast ball, not easier scenes).
  - **The blast ball** (Q130, release 11.4; mockups v1-v2.3, developer's tests of
    v2.3: "clear: Yes, size: About right, time: Enough"): **only in the scenes
    that can't be won in 3 balls without it**, by structure (every deal of it),
    on the difficulties where that's so: `src/core/topple-blast-scenes.js`,
    written by `node tools/topple-stars.js --list-from run.json` from a whole run
    judged a little off (a test fails when the files the scenes are made from
    change; run it again after a change to the physics or the balls too).
    - **The 💥** shows once **2 of your own balls** are thrown and the scene is
      still (or 5 s after the ball), over the part with the most blocks standing
      (the moon: a structure; the park: a group across), with a chime.
      **Knock over a block under it, or pass a ball through it**, before its ring
      runs out: **the park 10 s; the moon 3 passes** of the lander (a pass: the
      ring's sweep one way across; ⇄ costs nothing). The ring drains (orange in
      its last 30%), the 💥 blinks for its last 3 s or last pass and fades as it
      goes. A ball already on its way still counts. Won: "💥 You won a blast
      ball! Your next ball is free".
    - **The blast ball** is the next ball: **free** (the stars count only your
      own balls; developer, 2026-11-19, as shown: "3 balls + 💥 free = 3 stars"
      on the card, "+💥 free" after the balls left; no ⚡ Aced it! with its
      help). Red and glowing, in the slingshot or under the lander and all the
      way down, with an orange circle of its reach where it would go off. It
      goes off where it first touches anything (the park: also as it passes
      within 15 cm of a standing block) and kicks the blocks in its reach
      outward and up. **Its reach is set by what's left** (v2.3, developer:
      "the power has to be dynamic"): if it catches a block standing within its
      least reach (the moon 1.8 m, the park 0.6 m), it reaches every block
      standing (up to 6 m, 4 m); if not, only its least. A scene isn't lost
      while a blast ball won is left.
    - **Its first meeting is taught**, once a device: a card over the scene as
      the 💥 first shows ("💥 New: the blast ball! ..." , Got it ▸); its clock
      waits and no ball goes meanwhile. After that a line: "A 💥! Knock it down
      before its ring runs out".
    - Kept in the round, so a scene picked up again has the 💥 as it was.
      Logged: `blast: offered here` / `not offered here`, `the 💥 shows`,
      `taught`, `won`, `the 💥 gone, not won`, `blast ball: on its way`, `blast`
      (where, the blocks standing it knocked, its reach).
  - **Worlds** (Q122, developer, 2026-11-17: "a more dramatic separation, and within a
    'world' scenes should always be numbered from 1 to 5"; one road, not a map per
    world): **World 1 · Earth 🌍** (levels 1-5, the slingshot) and **World 2 · The
    Moon 🌕** (the lander) (names agreed, 2026-11-17). Each open world has a **gate**
    under its first level: its sign and "World N · its name" (11.1: its tutorial's
    button too, gone in 11.2). Earth's gate is green at the road's foot; the Moon's goes from Star
    Light's night to black space with stars and a rocket. **The road is broken across
    a gate.** **Levels are numbered within their world** everywhere: the banners ("1 ·
    Landing Zone"), the play screen's pill, the setup screen's line ("Normal: The Moon
    level 1 · scene 2 of 5"), Start again ("Level 1 from scene 1"), a level shut
    ("Finish level 2 first") and a level's end ("Level 5 done!", "On to The Moon",
    **The Moon ▸**). `WORLDS`, `worldOf`, `levelInWorld` in
    `src/core/topple-levels.js`; the gates in `src/core/topple-road.js` (`GATE_H` 150
    px, `roadJoins`).
  - **The next world closed off** (Q128, 11.2, developer, 2026-11-18: "a teaser is OK but
    don't show the levels. When a previous world is won and you move to the next world,
    a view of the map with an animation of the gate opening or barrier coming down,
    showing the new levels would be cool"): until a world's first level is open, the
    road ends at its **barrier** (230 px: the world in the sky behind, striped gates
    across, 🔒, "World 2 · The Moon 🌕" and "Finish Earth to fly to the moon"), none of
    its levels drawn (11.1 showed them locked). **As it opens** (the map after the
    world before's last card, **The Moon ▸**: the unlock, so once a game per
    difficulty): the barrier shakes (0.6 s), its gates slide apart (1.3 s), the road is
    drawn again with the new world (2.4 s), the page kept in place as the road grows
    above (its gate where the barrier was), the new scenes rolling out one after
    another from its first, the face walking on to it, the map going up to it (3.4 s);
    all at once with reduced motion. `roadGeom(w, open)`, `openWorlds`, `BARRIER_H`.
    Logged: `map: a world opening`, `map: the barrier opens`, `map: the new road rolls
    out`, and in `map: shown` the worlds open and the barrier.
  - Logged: `map: shown` (difficulty, level, scene, road height, circle),
    `map: the face walks`, `map: too far to walk, the face put on its scene`, `map: a
    scene, straight into play`, `map: a scene shut`, `map: a locked level`, `map: drawn
    again` (the width changed). `map: shown` and `map: drawn again` give the scroll.
- **A world's tutorial** (Q124, developer, 2026-11-17: "a 'world launching' screen
  that is not part of game play or scoring but explains the aiming and firing
  controls for the world you are about to enter. A mini interactive tutorial"; the
  park too. Remade in 11.2, Q129, developer, 2026-11-18: "bare bones scenes with no
  distractions like complex targets and landscapes ... clear one and a second
  appears ... Each part of the tutorial and end with a 'next' or 'skip'"; "once per
  device the first time you enter the first level of a world you have never played
  before. Skip means end the tutorial and proceed to game play on scene 1 of level
  1."): **as a world's first level is entered, once on a device** (whatever the
  difficulty: the controls are the same; a new key in 11.2,
  `web-games-topple-taught-2`, so everyone sees the new tutorials once; 11.1's let go
  of). **Not on the map.** **Three parts, each a bare scene** (the park: the lawn and
  the sky, no trees far off, birds, bush or tree; the moon: the ground, the stars and
  the Earth, no base or rocks), one stack a part, **each needing one more control**:
  - the park (How to throw), a short stack of 3 blocks, the throw's strength the same
    in all three (the park's rule for the farthest), the view the same: **straight
    ahead** (a straight drag, under 20° up); **off to the side** (18° left: only an
    aimed drag hits it); **farther away** (a flat throw falls short: at least 10° more
    up). The pad's show in the first part.
  - the moon (How to drop), the arch (two posts and a beam: it comes down from a drop
    over its middle at any lander speed; a tower of 3 crates could hold the ball on
    its top just after a turn, the lander slow): **on the line** the lander flies
    (tap 👆, or Space, as the ring reaches it); **farther away** (never under the ring
    unless steered); **turning round** (the ring starts 1.5 m past it, going away, and
    at the end of the run the lander waits instead of turning until ⇄ or ← → turns
    it).
  A bar over the park: "How to throw 1 of 3", the part's words (on a computer the
  moon's keys too: "or press Space"), **Skip**. A part cleared: a card, **Well done!
  🎯**, "Next: one off to the side", **Next ▸** and **Skip**; the last, **You've got
  it! 🎯**, "Now for Earth", **Let's go ▸** (into the scene that was asked for). Balls
  free, no hearts, jewels or stars; nothing of the game kept (a reload in it comes
  back to the setup screen). Done or skipped: the world is taught; **Map** leaves it
  untaught. `src/core/topple-tutorial.js`. Logged: `tutorial first: the world not
  taught yet`, `tutorial: start`, `tutorial: a part`, `tutorial: a part cleared`,
  `tutorial: next part`, `tutorial: done` / `skipped` / `left`, `lander waits at the
  end for ⇄ (the tutorial)`. (11.1: one practice scene of the world's own, with the
  park's trees or the moon's base, steps that waited for a press, a drag, a turn; also
  from a 🎯 button on the map.)
- **Anything new is taught the first time it's met** (developer, 2026-11-18, on the
  blast ball's first scene: "any scene that introduces a new aspect of game play never
  seen before should have a small tutorial or at least explanation"): a new control,
  power-up, material or rule gets a small tutorial part or at least a line of
  explanation the first time a player meets it, as a world's aiming does (above).
- **Levels 2-5: eight structures each, dealt** (10.3; until then five in
  a fixed order; developer, 2026-11-12: "every time I play the game from
  the beginning I am presented with exactly the same set up"): scenes 1-4
  are four of the level's six, played in the six's order, easiest first,
  so the climb in difficulty stays sure; the 5th one of its two
  challenges (as level 1 deals its scenes 1-4 from six). The deal and the
  small sizes and where things stand come from the level's seed. Scenes 1 and 3 have
  the level's soft thing in the way, 2 and 4 its tall one, the 5th both.
  The structures are frames of posts and slabs (falling whole to a hit
  on a bottom post), or pieces apart (falling in parts); blocks may hide
  behind other blocks until they fall, **never behind a thing for the
  whole scene** (developer, Q73; the check as level 1's). The things
  stand out of reach of the **whole structure falling** (0.6 of its
  height), not only its tallest block. The throw is fast enough for the
  top (+8%). The **iron ball** (mockup v3: 0.07 m, 3 kg, a lifting
  ring). How hard (journal, "Levels 2-4 balanced"): players throwing at
  a random block they can see win scenes 1-4 at least 75% of the time
  and the 5th 30-80%, and every scene of the games tried can be won.
- **Materials** (mockup v3; `src/core/topple-levels.js` MATS): each
  its own weight, bounce off the ball, grip and sound: wood lightest,
  then brick, concrete, steel heaviest (closer together than real, so
  the ball can still tip steel); **ice** slippery, and it **shatters**
  at a knock of 2.2 m/s or more (the ball's, a fall), its shards flying;
  a **water barrel** bursts at 3 m/s, water spraying out, a dark wet
  patch on the sand and staves flying. A broken block is gone, down for
  good (and still broken when a scene is picked up again).
- **Level 2, "The building site"** (journal Q73, Q75): Two storeys,
  Scaffold (one wide storey, two bricks on it; 10.3), Three storeys,
  Bridge, Brick stacks (three steel posts with a brick each, falling in
  parts; 10.3), Steps, and the challenges, a three-storey tower
  behind a low wall of two upright bricks (four storeys behind five
  bricks, then three, were won 31% of the time) or **twin towers** (two
  two-storey towers behind a low brick wall; 10.3). In the way: a
  **wheelbarrow of gravel** (a ball that lands in it keeps 0.1 of its
  speed and stays) and a **site light** on a pole. Sounds (mockup v6,
  the developer's picks): wood "Hollow plank", brick "Clack and grit",
  steel "Ring", concrete "Thunderous crash", the ball "Clonk and roll".
  **The photo look** (developer, 2026-11-11, from the
  [Topple! Level 2 Mockup](https://claude.ai/artifact/D5Z6BjfKGhRedxJXLVK1Hc)
  v7: "Photo look"): the blocks and the pad in photographed surfaces,
  a 360° photo of a building site for the sky and the ground beyond the
  pad, all CC0 from Poly Haven, kept in the repo (not loaded from other
  sites) with each file's source and licence on record. The things in
  the scene that are still drawn (the wheelbarrow, the site light,
  cones, pipes, the slingshot, the ball) get photo surfaces too, and a
  Poly Haven model only where that isn't enough (developer, 2026-11-11,
  Q76; tried in the mockup first). The game uses 512 px copies, listed
  for offline; the phone's frame rate is measured before release.
  **Level 1's park stays drawn** for now (Q76). As built: the light's
  pole in galvanised steel, the wheelbarrow's tray in green painted
  metal, the slingshot in planks' wood, the iron ball in rusty steel
  darkened; cones and a pallet of bricks by the yard's edge; no models.
- **Level 3, "Frosty Times"** (the developer's name): ice blocks; snowy
  mountains and a frozen lake ahead (Poly Haven's "Lago d'Isola",
  turned so they're ahead), snow all round fading into the photo's
  land. Structures (Claude's picks, to review): an ice gate, ice steps
  (columns of 1, 2 and 3 cubes; 10.3), an ice
  tower, an ice pyramid (cubes 4-3-2-1), ice pillars (three, a cube on
  each, falling in parts; 10.3), an ice wall of two pairs of
  pillars with slabs and cubes, and the challenges, an **ice castle**:
  two two-storey towers joined by a bridge behind two upright slabs, or
  an **ice keep** (a tower of two gates behind a low ice gate; 10.3). In
  the way: a **grey rock**, half buried (developer, 2026-11-12: a round
  heap of snow, then a wind-blown drift, then snow on the rock didn't
  look real: "just make it a rock"; soft: the ball stays against it,
  with a clonk) and a **snowy
  pine** (tall: its trunk, its tiers of branches from 1.15 m). A snowman
  and young pines off to the side, and a white **snow bunny** hopping
  across once a scene (frightened by a fall: see "The animals"). **Ice slides** (friction 0.15: a cube pushed at
  1 m/s slides a third of a metre; developer, 2026-11-12, Q84). **Ice down shatters**: a block counted down (fallen or tipped)
  shatters at its next knock or once it rests (developer, 2026-11-12,
  Q83: a cube that fell whole looked like one still to knock down), so
  whole ice is always ice still standing. Sounds: ice knocked (a glassy
  clink), shattering (a crack and tinkles), the ball against the rock
  (a clonk).
- **Level 4, "Cactus Canyon"** (Claude's name, to review): wooden beams
  and water barrels; the desert of Poly Haven's "Goegap" (sand and rock
  outcrops) all round, sand underfoot, boulders off to the sides and a
  **rattlesnake** sliding along in S-curves behind the structure, out of
  the ball's way (no part in the play). Structures (Claude's picks): a
  **water tower** (four legs, a deck, a big barrel tank: burst the tank
  and the legs come down), a signboard (two tall posts, a board, a small
  barrel at each end; 10.3), a trestle, a stack of barrels 3-2-1 with
  beams, a row of barrels (four, two with a small one on top, falling in
  parts; 10.3), a hitching rail with barrels behind, and the challenges, a
  two-storey **timber frame** with a barrel on each floor behind a row
  of three barrels, or a **mine's head frame** (two storeys, a barrel on
  each, behind a trestle carrying a barrel; 10.3). In the way: **desert scrub** (soft: level 1's bush,
  lower and sage-grey) and a **saguaro cactus** (tall: its ribbed trunk
  and two arms). Sounds: a barrel knocked (a hollow thunk), bursting (a
  crack, a gush, drips).
- **Level 5, "Star Light"** (the developer's idea and name, 2026-11-12,
  Q87: "Night time with a moon and stars in the sky. Similar vista to the
  winter level but low light. Blocks and balls glow. When a block is hit
  it breaks similar to ice blocks but with the fragments matching the
  color of the glow"; built without a mockup, the developer's pick).
  **The night**: level 3's photo made night in the page (no new
  download): its sky found column by column (blue well over red) and
  swapped for a dark blue sky with stars, its land kept in moonlight (its
  brightness in blues); the moonlight dim and blue, no sky light on the
  shiny parts, the snow tinted. **The moon** and **a cloud** drifting
  slowly past it, not frightened (developer: owl or cloud, "both"),
  **behind the photo's land** (a depth mask from its skyline: the
  mountains hide them) and **high in the sky**: the moon where the view
  shows the most sky, below the level's name and the hearts; with no
  sky over the land there, it glows from behind the ridge (developer,
  2026-11-12: first drawn on the screen's top right, they showed "low in
  the sky and between the mountains in the back and the trees"). The
  cloud a wisp (streaky noise, see-through where thin; "looks a lot like
  a pile of spheres" when made of puffs), at a fifth of the first speed
  (developer: "about 20%"): about 3 minutes across a phone's view. **Glowing blocks** (`glow`): each a colour (cyan,
  pink, lime, amber, violet, given round so neighbours differ), lit from
  inside, brighter at the edges, a soft halo each, and a light among them
  that dims as they break; they break as ice does (at a knock of 2.2 m/s,
  or once down) but grip; **the shards are the block's colour**. **The
  ball glows** pale gold (no lifting ring). Structures (Claude's picks, to
  review): a crystal stack (four cubes, each smaller; 10.3: always
  scene 1, as the pine hides it), a lantern arch, a lighthouse (four
  drums and a lamp), candles
  (four columns with a cube each, falling in parts), a star gate (a gate,
  three cubes 2-1 on it; 10.3), twin lanterns (two
  gates and a slab), and the challenges, a **star palace** (two storeys of
  columns and slabs behind a low wall of three cubes) or a **moon
  temple** (four columns, a slab, three cubes, behind a low gate; 10.3). In the way: level
  3's rock and snowy pine, at night. **The owl** on a bare tree at the
  view's right: it sits from the start of each scene, turns its head now
  and then and **hoots** ("who"; the first 3-6 s in, then every 8-16 s);
  a fall startles it and it flies off away from the block, out of sight;
  back next scene (`perched()` in `src/core/topple-animals.js`). Sounds: a
  glowing block knocked (a crystal chime), shattering (ice's), the hoot.
- **The animals** (decor, out of play: two birds over the park, a rat on
  the building site, the snow bunny, the rattlesnake; Star Light's owl
  sits instead: see level 5): each **crosses the
  view once a scene**, 3-10 s in, from just out of sight to just out of
  sight (developer, 2026-11-12: "If it just hopped across a scene once
  that should be plenty"). **Frightened by a fall** (developer,
  2026-11-12: "acted frightened when blocks fall and reverse direction
  and run off. Right now they are oblivious to it, which is unnatural"):
  the first block to fall, shatter or burst while one is crossing
  startles it for 0.3 s (the rat jumps, the bunny sits up with its ears
  up, the snake rears; the birds, in the air, don't stop), then it runs
  off **away from the block**, turning back if it was heading that way,
  2.5 times as fast and without stopping, out of sight (the bunny's ears
  laid back, the birds flapping hard and climbing; the snake turns in a
  U, its body following its head's path). Once a crossing; calm again
  next scene. The walk and the fright: `src/core/topple-animals.js`.
- **The scenes are made from the game's seed**, so they're the same
  each time; a new game makes new ones, and so does a done level started
  again (its own seed: the game's and how many times). **The game is kept on the
  device** (`web-games-topple-game`: the seed, level, scene, hearts,
  jewels) for every visit, saved as it's made and as each scene ends;
  the scene under way only for the visit, as every game (its layout,
  the balls used and the blocks as they last stood still; a ball in
  flight comes back to the pouch; an ended scene shows its card again).
- **One drag aims** (mockups v3-v4: "D"; no slider, no numbers: "Kids do
  not even know what a degree is"): drag where to throw: up aims higher
  (flat to 70°), sideways the same way (up to 22°); how hard is the
  scene's (a 45° throw reaches about 1.35 times as far as the
  structure). **The dots:** one for every 0.05 s of flight, for 0.3 s
  (about half the way to the structure; ½ s until 2026-11-11, Q71:
  "pretty hard to miss"),
  stopping where the ball would touch something, the last one orange.
- **How hard?** (developer, 2026-11-12, Q96: "selectable levels (keeping
  the current games and calling them ... normal, and then move to harder
  and hardest"): on the setup screen after Pick your face, three choices:
  **Normal** (the game as it was: 0.3 s of dots), **Harder** (0.15 s:
  "sure - for harder level"), **Hardest** (Harder's dots for now, every
  ball, "shorter dots; harder scenes to come": developer, 2026-11-13,
  Q98, "Use Harder's dots for now"; 10.4's dots for a scene's first ball
  only were "unplayable", "a wild guess"; its challenge is to come from
  harder scenes, not other controls). Kept with the game on the
  device; changed any time, the levels and places as they are; Start
  again and Start over keep it. The pad's show is the same in all three.
- **Hardest's scenes** (developer, 2026-11-14: "The moving obstacles
  introduces a timing element"; mockups v1-v2, journal Q106; then "change
  the obstacle from scene to scene. Maybe moving things every other
  scene and then use space ... for the scenes that don't have moving
  obstacles. And maybe sometimes the obstacle can be something falling
  from the sky"). Built one level at a time (the build plan, agreed
  2026-11-14): **the building site** first, then **the park**, then the
  levels in order (developer, 2026-11-14: "I suggest we just tackle them
  in order"); then **Frosty Times** (2026-11-14), **Cactus Canyon** and
  **Star Light** (2026-11-15: all five levels are built); in a level not
  built yet Hardest is as before (Harder's
  dots, the usual scenes). In a built level, dealt once per game and
  level (`hardestDeal`):
  - **Scenes 1, 3 and 5: a thing that moves in the way**, each its own
    way (three of slide, swing, stream and drop) and look, scenes 1 and
    3 varied timing, the 5th (the challenge) tricky. The building
    site's is the crane's load: **girders** (an orange bundle of
    I-beams) or **bricks** (a strapped pallet), in turn. It crosses the
    throw's line at 0.55 of the way to the structure, its middle 1.5 m
    up, a crossing about 2 s (each 0.45-1.8 times that: "more variance
    in the speed"). **Slide**: across and back, stops at the ends;
    **swing**: on its cable, fast in the middle; **stream**: three
    loads one way; **drop**: let fall from out of sight above, braked
    where it hangs with a bounce, held, hauled back up. Tricky: now and
    then a slide stops part way (on or back), a stream stops, a drop is
    hauled only part way and dropped again. **The park's** (developer,
    2026-11-14: the tyre swing, the zip-line seat, the kite; "skip the
    roundabout"): three things, each once, each its own way, in a dealt
    order: a **tyre swing** (a car tyre on a rope from a branch out of
    sight; **a ball can go through its hole**: "being able to shoot
    through the hole would be cool"; logged `ball through the tyre`), a
    black rubber **bucket seat on a zip line** (slide; the cable across
    the park in sight, 2.7 m up; drawn only, so a lob may pass through
    it), a red and yellow **kite** (drop: it dives in, flutters, is
    pulled back up; its string to someone behind you, off the right).
    **Frosty Times'** (developer, 2026-11-14: "a moving snowman or a
    snowball machine", then "a giant snowflake that falls from the
    sky"; "Yes, build those three"): three things, each once, each its
    own way, in a dealt order: a **snowman on skates** (slide, on the
    snow: 2 m tall at Far, so he takes the low and middle throws, not the
    lobs; leaning as he skates; **a ball at his head knocks his top hat
    off**, once, it tumbles to the snow), the **snowball machine** (a
    stream of three **snowmen's heads** (0.6 m, a face, a carrot nose and a
    little top hat: since 2026-11-16, Q114, developer: the snowball "did
    not look like a snowball ... the snowman is unmistakably a snowman";
    the physics is still a sphere), lobbed from its muzzle over the line
    at 1.5 m and down to the snow, **rolling** (the face turns round as they
    go; **the machine stands in view** at the left, its muzzle 0.2 m short
    of the structure's side at their depth, not 2.5 m out of sight as
    first built: the developer, 2026-11-16, "I did not see a machine
    lobbing snowman heads - just heads floating by. If I had seen the
    machine, it would not have seemed so strange for them to be floating in
    the air"; the arc runs from the muzzle over the line to the snow 2.5 m
    past the structure's right side); **a snowball hit bursts** in a
    puff, gone till it comes round again), a **giant snowflake** (a fifth
    way, **fall**: no rope, so it drifts down from just out of sight at
    its own steady speed, swaying from side to side so it crosses the
    line at a slant, turning slowly, and breaks up in sparkles on what it
    comes down on; the next after a wait; tricky: now and then a gust
    holds it up; icy blue with a darker blue edge, 1.4 m across, six arms
    with branches; **a ball can pass between its arms**, logged `ball
    through the snowflake`). The rock stands on the line where the
    others cross, so these cross where they go through neither the rock
    nor the pine (0.55 of the way, else 0.6, 0.65, 0.5, 0.7, 0.75, 0.45,
    0.4: further first, as nearer the hand they loom), the snowman stopping
    short of a thing at either end, the snowballs bursting on the first
    thing in their path (never before the line), the snowflakes coming
    down on a thing at most 30% of the time; else the layout is thrown
    away. Sounds: the snowman and a snowball a soft `poof`, the snowflake
    `iceknock`, the hat `boing`. A ball that touches it stops
    and drops; it never touches a block; the dots ignore it (the timing
    is the player's). A layout whose mover leaves the way open under 40%
    of the time, or shuts it over 3.5 s at once, is thrown away (the
    scene check).
    **Cactus Canyon's** (the build's session 4; developer, 2026-11-15:
    "Yes, build those picks"): three things, each once, each its own way,
    in a dealt order: **tumbleweeds** (stream: three rolling one way along
    the sand, each a **cowboy hat** 1.3 m across (since 2026-11-16, Q114,
    developer: "the tumbleweed ... just look[s] too much like big balls"; a
    ring of twigs before), tumbling end over end, turning as far as it
    goes, hopping twice a turn, one in brown felt, one tan, one grey; a
    brim and a crown to the physics, **a ball can pass round them**,
    logged `ball through the tumbleweed`; a ball at the brim or the crown
    stops and drops), a
    **mine cart** (slide: 1.95 m long and 1.1 m tall on rails drawn across
    the sand, iron-bound planks, four spoked wheels that turn as it goes,
    rocks heaped in it; across and back, stopping short of a thing at
    either end, as the snowman does), a **vulture** (drop: dives in from
    out of sight with its wings folded up, hovers at the throws' height
    with them flapping, climbs away; a body and two wings to the physics,
    the flap drawn only; it dives over the scrub and cactus). **Sized by
    measurement** (2026-11-15): a straight throw that hits a block passes
    the mover's depth 0.9-1.7 m up (804-2413 throws over four scenes: none
    under 0.9 m), so the first try's tumbleweed (0.84 m) and cart (0.75 m)
    were never in any throw's way: the tumbleweed is 1.3 m (hopping up to
    1.5 m) and the cart 1.1 m. They cross where they go through neither the
    scrub nor the cactus, **no nearer than 0.5 of the way** (at 0.4 the
    cart filled the screen), the layout thrown away if none is clear
    (measured, 18 scenes of 6 games: one needed 5 tries, the others 1).
    Sounds: a tumbleweed a dry `rustle`, the cart's iron a `clonk`, the
    vulture a soft `thud`.
    **Star Light's** (the build's session 5; developer, 2026-11-15, of
    Claude's proposals: "I like it all except for the owl. I don't want to
    be hitting a creature with the balls. Something inanimate but moving.
    It could be a tumbleweed or maybe a sled going by"): three things, each
    once, each its own way, in a dealt order, **nothing alive**: a **paper
    lantern** (swing: red paper with ribs, gold caps and a tassel, glowing
    from inside, 0.9 m across and 1.2 m tall, on a chain up out of sight;
    one box to the physics), a **sled** (slide: an empty red sleigh on two
    steel runners that curl up at both ends, so it has no front and goes
    either way, a fir tree and two sacks lashed in it; 1.7 m long, 0.7 m
    deep, 1.3 m tall, on the snow; across and back, stopping short of a
    thing at either end; to the physics a body, a board up each end and the
    tree in three tiers, so a throw over the body that misses the tree goes
    on), a **falling star** (fall: five points, gold, a glowing tail behind
    it, 1.3 m across, coming down at a slant either way, 0.35-0.8 m over
    for each metre it falls, not turning and not rocking as the snowflake
    does, breaking up in gold sparkles where it lands; **a ball can pass
    between the points**, logged `ball through the star`). **Sized by
    measurement** (2026-11-15; 13,395 straight throws that hit a block, 12
    scenes of 4 games): they pass the mover's depth 0.90-1.65 m up (median
    1.30); **under 1.0 m 6.4% of them, 1.125 m 22.9%, 1.3 m 51.4%**. The
    sled was 1.0 m tall at first, in the way of 1 throw in 16, so it stands
    1.3 m. It crosses where it goes through neither the rock nor the pine,
    further first, **down to 0.4 of the way as a last resort**: 0.9 m deep
    and no nearer than 0.5 (as the cart), a rock on the throw line (0.63 m
    across, 0.5-0.75 of the way) left no depth clear and the check passed 10
    of 24 scenes; 0.7 m deep and 0.4 allowed, all of 240 moving scenes (80
    games) passed, 1.2 tries a scene, at most 4, the sled crossing at 0.4
    in 24 of 40 scenes (43% of the view's width at 2.0 m long, so it is
    1.7 m: 36%). The star comes down on the rock at most 30% of the time.
    Sounds: the sled a `thud`, the lantern a `rustle`, the star a crystal
    `chime`.
  - **Scenes 2 and 4: spread out**: the level's small pieces set well
    apart, left and right, nearer and further (the building site: three
    posts with bricks; two small frames; a frame and two posts; the park:
    three posts with cubes, two small gates, a gate and two posts, the
    tree beside them, not in front; Frosty Times: three ice pillars with
    cubes, two small ice gates, an ice gate and two pillars; Cactus
    Canyon: three wood posts with small barrels, two small trestles, a
    trestle and two posts; Star Light: three glowing columns with cubes,
    two small glowing gates, a gate and two columns), each its
    own throw.
  **Things not to hit: dropped** (Q97, Q112; built 2026-11-14 for release
  10.14 in scenes 2 and 4 of Hardest, one a level: a bird's nest, a window
  pane, a lantern, a clay pot, a telescope; a hit lost the scene and a ❤️,
  with a red slashed ring over each and a line in the setup notice). The
  developer after the tablet, 2026-11-15: "Adding objects to the scene that
  waste a ball is fine but losing a heart seems too much. And the bobbing
  red circle ... looks like an obstacle ... it can hide targets." Changed
  the same day so that a hit only wasted the ball (no ring, no notice, the
  thing fell and was gone from the physics), then, asked whether they were
  still worth having: "maybe not. I'm ok to drop them" (2026-11-16).
  **Nothing of them is left**: scenes 2 and 4 of Hardest are the spread-out
  structures alone (`src/core/topple-keepout.js`, `src/ui/topple-keepout.js`
  and their test are gone; git has them, release 10.19's code is the last
  to have the heart-losing ones). Not wanted either way: fewer
  balls (scenes must stay winnable), wind, a smaller ball or another
  camera (developer, 2026-11-14: "hard to see on a small screen as it gets
  farther away"; smaller balls again "no", the same day).
- **The drag pad** (developer, 2026-11-10, Q67: a finger that starts on
  the ball covers the dots; "The drag pad idea helps a lot"; a concept
  to "anchor" play across levels, whatever they throw): a round pad with
  a 👆, low on the right of the park (0.24 of its shorter side in, 0.27
  up), away from the dots, which go up the middle from the ball on the
  left. **A throw starts only on the pad** (developer, 2026-11-10: "only
  starting from the guide is more intuitive ... a game control they can
  learn and always works as they expect"): a press within 1.5 times its
  radius counts; a press anywhere else aims nothing and **the pad
  pulses** (grows and turns yellow for ½ s) to show where to start. No
  press, no dots (a mouse moving over the park shows nothing). The pad
  is never faint (it's the one control). **Its show, in the park tutorial's first
  part only** (Q123, developer, 2026-11-17: "remove the existing 'aiming tip' that starts
  at the beginning of each scene"; from 9.x until then "Every scene"): a see-through
  👆 drags from the pad as a throw would, the dots and slingshot following, again
  and again until a ball is thrown; it stops at a press on the pad.
  **No hint's line as a scene starts** (Q123, developer, 2026-11-18: "drop it"; until
  11.2 "Drag from 👆, then let go" before a scene's first ball, and on the moon "Hold
  👆 to aim, let go to drop"); the park's still comes up after a drag too short to
  throw. Its throw reaches a block first (the first of 30, 25, 35...°
  that does). [Topple Drag Pad](https://claude.ai/artifact/C3PbCEsxig4pZ1y15eSDxe)
  mockup (private), v1-v2.
- **One view, from behind** (developer, 2026-11-10, Q70: "Maybe side view
  was a bad idea?"; every block can be hit with a straight throw from
  the front), fitted to the scene: from the slingshot to the structure's
  top with room for a lob, 3° spare. The camera stays put after a throw.
  (The side view, 9.0-9.2, dropped: journal, "Mockup v1 tried".)
- **Sizes:** made at "Near" and shown at **Far**: everything twice as
  big and twice as far from the hand, the ball its own size, weighing 8
  times as much (2 kg) and thrown √2 times as fast. Blocks 27 kg/m³.
- **Physics: cannon-es 0.20.0**, stepped as Tin Can Alley; the blocks asleep
  until the ball touches one; every body's collision box refreshed as
  it's placed (Q63's cause).
- **Setup** (developer: "as Tin Can Alley"): the rules line with the
  park in small, **Pick your face**, **Play!** (or **Carry on** with
  where the game is: "Level 1 · scene 3 of 5 · ❤️❤️🤍 · 💎💎").
  **Start over from level 1** once another level is open (developer,
  2026-11-12, Q92): it asks first ("Start over from level 1? The other
  levels lock again."), then a new game with only level 1 open. **Home:** 👤 One
  player, after Tin Can Alley; its picture an arch in a park, the top
  cube knocked off.
- **Play: the park fills the screen** (as Tin Can Alley's stall):
  upright, the 🏠, name and 🔊 over it and a bar under it (your face and
  the 5 balls, "balls left" under them, each drawn as the level's ball,
  a thrown one an empty dashed place; developer, 2026-11-12, Q80: no
  count of blocks down, "you either get them all or you don't") with
  **↺ Start again** (until the scene is over) and **🗺️ Map** (the
  scene under way kept: played again, it carries on; developer,
  2026-11-12: "no way to get to the map"); sideways,
  a column at its left. Over the park: **1 · The park 💎○○○○** (the
  level's number and name, developer 2026-11-12; the jewels under the
  name when there isn't room) and the
  hearts at its top, the hint's line (only after a drag too short to throw) and the drag
  pad at its foot. **Start again asks one question** (developer,
  2026-11-13, Q102: "the ability to start a scene or level again is not
  available everywhere and it is confusing to figure out how to find
  it"; the same from the map), over the whole screen: "Start again?" /
  **This scene** ("you lose a ❤️", else it would be a way round losing
  one; in play once a ball is thrown), **Level N from scene 1** ("new
  scenes": 3 ❤️, the level's 💎 gone, free, as losing the last heart;
  the levels open and done kept), **The whole game, from level 1** ("the
  other levels lock again", as Start over; once another level is open),
  **No**. Each answer goes straight into play. The scene's end in
  a card: your face, "Teddy cleared it! 💎" / **Next ▸** (developer,
  2026-11-11: the button said "Scene 2 of 5", not clear as a button; "the
  jewels make it clear where you are"); "Out of
  balls 💔", "2 hearts left" / **Try again**; "No hearts left", "Back to
  scene 1" / **Start again**; "Level 1 done! 💎💎💎💎💎" / **Play
  again**; and **New game** (the setup screen).
- **Sounds** (levels 2-4 above; each gain set from its measured
  loudness, level 1's knock the yardstick, the crash, shatter and splash
  a little louder): `whoosh` (a throw), `knock` (a wooden block knocked,
  louder the harder; new), `rustle` (the bush or leaves; new), `boing`
  (the glass, when there is a backboard; new), `thud` (the ground, trunk
  or a pole), `win` / `aww`.
- **Code:** levels 2-4's names, materials and structures in
  `src/core/topple-levels.js` (data only); their settings, things and
  effects drawn by `src/ui/topple-sets.js` (the photos:
  `data/topple/`, sources and licence in `data/topple/CREDITS.md`);
  the rules, scenes and camera in `src/core/topple.js`; the
  physics, the path ahead and the scene check in
  `src/core/topple-world.js` (both tested under Node); the drawing in
  `src/ui/topple-scene.js`; the screens in `src/ui/topple.js`. A device
  that can't run three.js, cannon-es or WebGL sees only "This phone or
  tablet can't show the 3D park".
- **Logged** (levels 2-4 too): the setting drawn (its photos, ms, or why
  not), the map (a level picked and started, with new scenes or not; a locked one), Start over
  (asked, no, done), how hard picked (and each throw's mode and seconds of dots), a block broken (its material, speed), each knock's material in
  the sound; an animal frightened (where it was, the block's x, whether
  it turned back, by a fall or a break); the owl's hoots; the night sky (ms to make, the skyline found); 3D started (with the far-off trees' leaves), the game on
  the device, the fit (with the pad's spot), each scene (its layout, the
  check, how long it took to make, its leaves and how long they took to
  draw), layouts thrown away, the pad's show (the angle picked; done, or
  stopped by a finger), a press off the pad (by the ball or elsewhere,
  how many px outside it), each throw (speed, angle, the path's touches) and where the ball touched
  against the path, blocks down, a post up again, the card after a win (how long after, calm or not), the scene's end (with
  fps and the physics' ms), Start again, resumed; how deep the trunks
  reach into their leaves (the far-off trees' at 3D started, the scene's
  with each scene).

#### The moon (levels 6-10)

Topple!'s second world (journal Q119; developer, 2026-11-17: "a new world
opens only once the previous ones are completed"; mockups v1-v6 in
[Topple New Worlds](https://claude.ai/artifact/WunSJ1qzQBdVKNWEbgPw1j),
private; the toy house with bounce shots rejected). Release 11.0.
`src/core/topple-moon.js` (rules, scenes), `src/core/topple-moon-world.js`
(physics), `src/ui/topple-moon.js` (drawing).

- **The same game, a new way to aim:** levels 6-10 on the same map, with the
  same hearts, 💎, stars, difficulties (each its own game) and Start again.
  **Level 6 opens once level 5 is done** on that difficulty (all 25 park
  scenes won), as any level opens after the one before; a game kept with the
  park's five done opens it at once.
- **A lander flies to and fro over the base** at 4.3 m, the moon's gravity
  (1.62 m/s²), turning by itself once the ring is 0.8 m past the last
  structure (developer, v2: not "flying off the screen"). **The ring always
  moves at the lander's speed** (Q126, 11.2, developer, 2026-11-18: "If I use the
  change direction, the speed of the target light should not change"): a turn
  (⇄, or at the ends) sends the ring the other way at once, at the same speed, and
  the lander swings round behind it (its pull (ring speed − its speed) / the 2.09 s
  fall: at most 0.96 m/s² on Normal; it drifts on 0.64 m and is back to 95% of its
  speed after 7.7 s). Until 11.2 the lander turned and the ring followed, racing
  at up to 7.3 m/s through ⇄. **The ring shows whenever a ball is ready** (Q131,
  11.2; until then only while the pad or Space was held), Hardest's first ball only
  as before: the orange ring where the ball would land and, on Normal, the
  block it would hit glowing (developer, v6: "the target light on the ground is
  enough", no dots). **Hold the pad and drag up to fly farther away, down to come nearer**
  (110 px = 2.2 m, 3.0 to 7.6 m out; developer, v3: move the craft, not the
  aim). **Let go to drop:** the ball falls straight down from under it, with
  its speed. **⇄ on the left** (for the other thumb, level with the pad) turns
  it round, the ring at once (Q126, 11.2; until then in about ⅔ s) (developer, v4: "option A is better"; flying it
  yourself, B, "allows precise placement with no room for missing"). Keys on
  a computer: ↑ ↓ steer (a tap 0.25 m, held 2.5 m/s), ← → fly that way, **Space
  drops at once** (Q131, developer, 2026-11-18: "more natural for me to use the space
  bar down event to drop the ball"; 11.0-11.1: hold Space to aim, let go to drop, v6).
- **How hard:** Normal 1.0 m/s, the ring and the glowing block; Harder 1.35
  m/s, the ring only; Hardest 1.7 m/s, the ring for a scene's first ball only
  (Claude's pick, as the park's Hardest first had the dots for the first ball;
  developer, v2: "keep speed as a tool for making levels harder").
- **Five places** (names Claude's pick, to review): 6 Landing Zone (every
  structure on one line: timing only, the way in), 7 Solar Farm (rows of
  panels that fall into each other; two distances), 8 Crater Rim (three
  distances, some on rock ledges), 9 Mining Site (ore carts on trestles,
  tanks), 10 Launch Pad (two-storey gantries, beacons). Scenes 1-4 dealt 4 of
  6 in order (the first always), scene 5 one of 2 challenges, the biggest;
  each deal's x's shift a little and half are mirrored; a done level played
  again deals again (`seedOf`, as the park's).
- **A block is down** as in the park (`isDown`), or knocked 2.5 m away and
  slowed, or slowed where no drop reaches (past the ring's turning points, or
  nearer or farther than the lander flies: as the park's Q103).
- **The blocks left glow after a pause**, as the park's (Q133, 11.3; see "Topple!",
  The blocks left glow).
- **Every scene can be won:** the test player (tests/topple-moon-player.js)
  steers to a block's distance and lets go as the ring crosses it, aiming at a
  block's edge after a miss; at least 93% of 200 scenes won (each difficulty,
  and with drops 15 cm off), level 6's first scenes always.
- **Each level looks like its name** (Q125, 11.5; developer, 2026-11-18: "the moon
  world seems much less so" than Earth's; mockup v1, Topple Moon Levels;
  `src/ui/topple-moon-looks.js`, scenery only, behind the blocks):
  - Landing Zone: the base (domes, greenhouse, habitat, mast, rocket, arrays, a
    rover: until 11.5 in every level), two pads with chasing edge lights, a parked
    cargo lander, a lander coming down and lifting off again, a control tower with
    a turning beacon, cargo, fuel drums, guide lines.
  - Solar Farm: rows of panels to the skyline, a substation, a cleaning robot.
  - Crater Rim: the ground ends at the rim, the crater's bowl and its far wall
    behind, lit by a low warm sun (long shadows); rocks, boulders, a survey dome, a
    flag. The ledges drawn as rock.
  - Mining Site: darker, three work lights, a drill derrick, a conveyor carrying ore
    to a hopper, ore heaps with crystals, an ore cart on rails.
  - Launch Pad: the big rocket on its gantry venting steam, the flame trench, the
    oxygen tank farm, floodlights, lightning masts.
  **The Earth** in a slightly different place and turn each scene, turning slowly;
  **a shooting star in two scenes of each level** (developer, 2026-12-15: "Not a
  continuous storm. Maybe just 1 or two per level"; Q143, 11.9; until then one
  every 8-22 s, mostly above the view): picked by the level's seed
  (`src/core/topple-moon-star.js`, apart from the scenes), 4-12 s into the scene,
  1.3 s across the top of the view (10-30% down: below the level's name and
  the hearts, above the horizon), in the half of the sky the Earth isn't in
  (the drawing turns it round if the Earth shows there), a bright head and a
  fading tail; logged as planned and as shown. The view from
  in front and above, fitted to each scene's run.
- **Each level its own target** (Q125, 11.5; `LEVEL_TARGETS` in
  `src/core/topple-moon.js`: some of a level's structures, or a material, swapped
  for its own; physics in `topple-moon-world.js`), in its first scene on every deal:
  - Landing Zone, **fuel drums** (in place of crate towers): a ball at 1.6 m/s or
    more bursts one: gone, a puff and bits, the blocks within 1 m pushed (up to
    2.2 m/s at its middle, less further out). A drop from the lander always comes
    faster, so a direct hit bursts it, and the one under it often bursts in turn.
  - Solar Farm, **glass panels** (all its panels): once down, the next knock (0.4
    m/s) or coming to rest shatters it (as the park's ice); one standing never.
  - Crater Rim, **boulders** (in place of crate towers and tanks): down once rolled
    0.6 m or dropped 0.25 m (not by how it's turned: it's round); damped harder once
    down, so a scene isn't held up while one rolls on. Light (density 4, the mockup's
    12): heavier, a drop near a lone big boulder's middle hardly moved it, and Crater
    Rim's scenes 4-5 couldn't always be won in 3 even with the blast ball.
  - Mining Site, **ore crystals** (glowing pointed prisms, in place of tanks and
    crates; scene 1 a trestle and crystals): shatter as glass does.
  - Launch Pad, **oxygen tanks** (in place of tanks and beacons; scene 1 a gantry
    and a tank): a ball at 1.2 m/s or more sets one venting: a kick up and away, a
    spin, then 0.9 s of a 5 m/s² jet along it.
  The spins a burst or a pop gives are seeded with the scene, so a run plays out the
  same each time (the tests, the star tool). A block burst or shattered is gone (kept
  so when a scene is picked up again). Each target its own knock: glass, a crystal's
  chime, a boulder's crunch, a drum's thunk; a burst, a shatter and a pop their own
  sounds.
- **The lander's sounds** (Q121, site 11.10; developer, 2026-12-15: the moon's sounds
  "seem fine", what would be useful to add; the lander was the one thing silent): **its
  engine hums** while a scene is played, low and soft under the other sounds, a little
  higher and louder while it's steered or turning (`sound.engine(level, lift)` each
  frame; the lift from `src/core/topple-moon-engine.js`); it stops when the scene is won
  or lost, off the moon, on the setup screen, and fades by itself 0.35 s after the
  frames stop (a hidden page). **⇄ puffs** (`thrust`), and **the drop clunks** (`clamp`:
  the clamp letting go) with the whoosh after it. No background hum the whole time
  (Claude: tiresome over many scenes). Measured (loudest 50 ms RMS, as SITE_GAIN): the
  hum 0.015 (0.023 lifted; 0.011 above 200 Hz, a phone's speaker), the puff 0.038, the
  clamp 0.034; the owl 0.037, a clonk 0.045.
- **The map:** levels 6-10 continue the road past the Moon's gate, numbered 1-5 (see
  The map, Worlds), **each in its own colour, matched to its look** (Q138, 11.5;
  until then two dark navies in turn, hard to tell from Star Light's): Landing Zone
  slate `#4E586B`, Solar Farm teal `#1E5D66`, Crater Rim warm grey `#625649`, Mining
  Site ochre `#7A5420`, Launch Pad rust `#73342A`, the road's dots white .6. **Each
  world's gate stands out** (Q138, 11.5; mockup v1, Topple Map Worlds; developer: "the
  mockup looks great"): 190 px (was 150) with hard white edges; the moon's a picture
  of its own, Earth's curve at its foot (its air glowing, two lands), the moon's grey
  ground with craters at its top, black space and stars between, a rocket; **its sign
  a plaque**, "WORLD 2" small over "🌕 The Moon", white on orange (Earth's "WORLD 1 /
  🌍 Earth" on green), not the white pill a level's banner is. Shut, "Finish Earth to
  fly to the moon" (11.2: behind its barrier, none of its levels shown: see The map).
  Its tutorial: How to drop (see A world's tutorial).
- Logged: `moon scene` (structures, span, the Earth, speed), `lander: steer`,
  `lander: turn`, `lander turns at the end`, `drop would hit block`, `drop`
  (where, the ring, what it's heading for), `drop refused`, `block down`,
  `key`; `moon: burst`, `moon: shatter`, `moon: pop` (block, material, where,
  speed: Q125); the sound log's `engine on`, `engine off` (seconds it ran: Q121).

## Later

- Matching cards with the developer's own photos.
- Rock paper scissors: a difficulty setting to make the robot better or
  worse (developer, 2026-10-04). Its pick is made before yours, so it
  can't cheat; a "better" robot would have to learn from your earlier
  picks.
- Tin Can Alley: different cans worth different points (developer,
  2026-11-09: "in case we ever revisit the game"; not now).
- Topple!'s next levels: discuss whether a level needs another view (a
  side view, as 9.0-9.2 had) or bank shots off a backboard (developer,
  2026-11-10; see "Topple!" Levels).
- Topple!: the developer's ideas for new levels (journal Q87,
  2026-11-12): **Water world** (hoops, a fish and a dolphin), **Tubular
  Bells** (bells, curved tubes), a **chain-reaction** level.
- Topple!: **several targets at different distances**, walking forward
  to each (journal Q88, 2026-11-12, the developer's idea): the same
  play, more balls; a level of its own, or scenes in one.
- Topple!: **worlds of five levels** (journal Q93, 2026-11-12, the
  developer's idea): after 5 levels, 5 new ones in a new world (the
  moon, Mars, something quite different), instead of adding levels; "a
  lot of symmetry - 5 balls, 5 scenes per level, 5 levels".
- More games.

## Process

This project follows the `software-project-standards` practices: debug
output per feature, a test per feature, a one-command regression suite,
and a running journal (`DEV_JOURNAL.md`). See `CLAUDE.md`.

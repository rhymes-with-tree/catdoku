# To do

Things to come back to, kept here so any chat can pick them up. Add an item when something is put aside; take it out
(in the same PR) once it's done. Game ideas go in `IDEAS.md`, and work on Apple's guidelines in `HIG.md` ("Still to do").

The list is grouped by who moves next (reorganized 2026-12-04):
1. **Your calls:** waiting on the owner to play something or decide.
2. **Ready to build:** Claude can do these without waiting on anyone.
3. **Watch the numbers:** look again once GoatCounter has more weeks of data.
4. **Waiting on pictures:** waiting for the owner's drawings or photos.
5. **Later:** put aside on purpose, with what would bring each one back.

When an item moves (the owner decides, say, and it becomes ready to build), move it to its new section. Finished work
is described in `README.md`, not here; git keeps the history.

## 1. Your calls

### Betas: play them and say what's not there yet

Seven games are in beta (`BETA` in `games.js`). Each joins `GAMES` (with the date it joins) once it's ready, and its
Beta label and `noindex` line come out.

- [ ] **Moving Day** (in beta again since 2026-11-24 while it's reworked; README "Moving Day", simulated players in
  `tools/movingday/`). The owner and the tester play the rework and say what's not quite there yet. Open questions:
  - level 12 (the whole flat): a careless player wins only about 5% of rooms; more food if it feels unfair;
  - level 8: a label a cat wrote can be wrong with no way to tell, so it's more luck than skill; maybe a wrong one
    gives a hint (a crossed-out word);
  - the hallway (levels 1 and 2) may be too easy: a little energy there, or one level instead of two;
  - running out of room never loses a room. A player said so on 29 Nov ("there never was a challenge to find space").
    If it should be a real risk, later rooms need more kinds of thing so odd ones pile up;
  - the finished room could come to life before the win card (a rug unrolls, the cats curl up somewhere cosy);
    offered, not built;
  - a walkthrough on the real room in place of the How to play card (now just the owner's four lines, 2026-11-27).
  Tried and dropped: carrying from further away costing more; running out of room as a way to lose.
- [ ] **Case Clawsed** (in beta again since 2026-11-24): the house (2026-11-30, from the owner's mock-up), on a phone.
  Does dragging feel right? Are the notes (22 pixels) big enough to tap? Should the crime open full screen first and
  shrink on a tap? Do the five colours (with Initials on) read well, ideally checked by a colour-blind tester? Do the
  unlit rooms in the dollhouse read as nobody's, and how do the stretched walls look on a small phone? Is the click
  that sent the page back to the top on the owner's computer (2026-12-01) gone? Preview:
  https://claude.ai/artifact/GF9XSnSjJgp5reLhgQPuqs (private to the owner). Later: its own pictures for a case (the
  knocked-over mug, `c17-11` or `gus-7`; cats peeking round a corner, `c16-14`, `c19-21`, `c20-8`, `fred-6`) and more
  kinds of case (a time of day as a third thing, cats who saw each other).
- [ ] **Under the Blanket** (in beta since 2026-11-16): the owner (2026-11-22) thinks it needs re-imagining, perhaps
  as Under the Bed. Roll a ball under the bed where sleepy cats lie still: a cat grabs the ball if it rolls into her
  and bats it away if it passes close by, which makes more sense than the feather's bends. The current first levels
  are hard to learn. Art: cats curled up in beds, baskets and boxes (`ferguson-basket`, `rayla-basket`, `peanut-7`,
  `willow-kitten-6` and `-7`, `bowtie-7`, `bowtie-tunnel`, `kitten-6`, `marmalade-kitten-6`), and the 32 round toy
  balls in `toys/`. Decide whether to rebuild it that way.
- [ ] **Tape Trap** (in beta since 2026-11-20): it isn't fun yet (the owner, 2026-11-22). Find what would make it fun.
- [ ] **Boing!** (in beta since 2026-11-20): it isn't fun yet (the owner, 2026-11-22). Ideas offered: a faint preview
  of where the ball would go from each spring, a faster replay of a go, or making Spring Toss (`IDEAS.md`) instead.
  Then tune the levels from the owner's play and how many goes and hints each level takes (it can't be lost, so the
  simulated-player calibration doesn't fit). Unused so far: the arc pose on the spring sheet. The cut springs
  (`boing/springs/`) show a faint light edge in Dark Mode; if it shows, cut them again from `springs-grey.webp`.
- [ ] **Swap-a-Pom** (in beta since 2026-11-13): the owner (2026-11-22) found it wild: people take a while to find a
  swap, then the game finds lots of words at once and cascades. Rethink the pace (fewer chain reactions, or none, so
  the words are the player's own). Then tune the goals from the owner's play (the simulated players never swap without
  making a word, which the rules now allow), and re-run the ladder calibration. On a phone: is the soft purr too loud
  or too quiet (`purring.base`), and should Moonpie tremble a little while it's on (offered)?
- [ ] **Pawstcards** (in beta since 2026-11-11, 42 countries): see whether the easier start of 2026-12-01 (Pick, three
  untimed warm-ups of the 20 most famous places, wrong names from other continents) is enough, or too much. The
  owner's calls still open:
  - words left showing: England, Scotland, Wales, English, Welsh and Scottish (United Kingdom); "Kim" (North Korea, 15
    times); Soviet and Siberia (Russia); Africa, Afrikaans and the Cape (South Africa); Iberian and Castile (Spain);
    Rus' (Ukraine); Mecca and Arab (Saudi Arabia); de Gaulle (France); Java (Indonesia); Almaty (Kazakhstan); Prussia
    and Reichstag (Germany); Macedonia (Greece). Covering one is a line in `EXTRA` in `tools/pawstcards/build.py`, then
    `cands.py` and `make.py`;
  - 5 postcards a place, 20 a trip for the gold paw, and whether the first hint shows the region on the postmark.
  Its build work is under "Ready to build".

### Games on the site: play the new levels

- [ ] **Toy Box levels 22 to 27** (built 2026-11-15; README "Toy Box"). Level 23's picture baskets sometimes take a few
  seconds to deal, hidden by dealing the next level ahead.
- [ ] **Twirl levels 21 to 28 and Endless** on a phone (README "Twirl"): do the knots and crossings show well at Fit on
  the big mats, and how hard are 24 and 26? Endless could later take in crossings, knots and both-ended ribbons, or
  speed up as it goes.
- [ ] **Wind Up levels 13 to 22 and Endless** (README "Wind Up"): do springs tangle too often or too seldom (`TANGLE`,
  one in eight)? How fast should yarn unravel (`UNRAVEL`, 7 seconds a size), and how far should the basket tip
  (`TIP`)? Is 3 seconds the right hurry? In Endless, is one Shake a run right, and should the basket be deeper?
- [ ] **Pounce Up's goals** (`TASKS` in `pounceup/index.html`) were set from an autopilot, which is clumsier than a
  person; tune them from the owner's play and feedback. The race went from 90 to 120 seconds on 2026-11-28. The levels
  were reordered on 2026-11-20, so the counts may want a look on their new levels.
- [ ] **Kit-Ten:** Fred's one kitten picture (`kitten-star`) could make him a fifth kitten.
- [ ] **The status line's fraction goals** (`G.tally`, 2026-11-08): look them over on a phone.

### Sounds on a phone

- [ ] Hear it all on an iPhone: the length (`LENGTH` in `games.js`, 55%; the listening page's Length slider tries
  others), the loudness (`VOLUME`, .47), and whether Pawlinko gets too busy with several things falling.
- [ ] Hear the better sounds on the listening page (Better sounds to hear):
  https://claude.ai/artifact/AiHXuVwvwB5CJSBPvgGNKS.
- [ ] Pick moments for Cat rub and Fabric grab 4 (the owner wants both used somewhere). Still each game's own: a cat
  waking (a chirp or a mew; Yawn and snore plays nowhere yet), L-M-N-O-Pom's soft plop, Unravel's Undo blip.
- [ ] **A sound for tape:** `tape` is silent since 2026-11-17 (the owner hates the sticky thhp). Pick something better
  (perhaps a recording in `sounds/` or `tools/sounds/kept/`).
- [ ] **Moonpie's purr in more places:** the owner is thinking about it (2026-11-22); not decided where.
- [ ] **Shared tap, put-down and not-allowed sounds** (`tap`, `put`, `wrong`) for the games still without their own:
  a shelf at a time, quick and action games first, the owner picking on the listening page as before.

### Questions to answer

- [ ] **Settings page** (from the grid redesign, 2026-11-12): keep Window Ledges' Show sets (on by default; the owner
  never asked for it)? What would "Other Settings" in the Every game row and "Check" on the Cat Logic shelf do? Auto
  grade (Catdoku, Toydoku, Fridge Magnets) is a heart among each game's own settings, not under Check; the grid had
  Catdoku's under Check.
- [ ] **Feedback:** should the card also send whether GoatCounter loaded ("counted: yes/no"), to see how many senders a
  blocker hides (offered 2026-11-16)? Should a beta's win and miss cards ask a one-tap "How was that level?" (a
  GoatCounter event, no words)?
- [ ] **Tail Chase:** few play it (12 starts in November, 45th of 63). Replace it with Number Snake (`IDEAS.md`), or
  add that as a mode?
- [ ] **Cat Burglar: more paintings.** Another of the owner's chats has 100+ more for the owner to look over and add.
- [ ] **Mastered and Endless** (see "Endless as level 99" under "Ready to build"): move the gold paws saved at Pounce
  Up's 12 and Twirl's 100 to 99, or leave them where they are on purpose?

## 2. Ready to build

- [ ] **Endless as level 99 everywhere** (the owner, 2026-12-02). Wind Up's is 99; Pounce Up's is 12 (`ENDLESS = 12`)
  and Twirl's is 100 (`ROLL`). Make both 99, in the game and in what it sends GoatCounter, and move a player's saved
  place with it (each saves the Endless number as `settings.level`; Twirl keeps `lastLevel` while you play Endless).
  Endless must never count as the top level for Mastered (`G.mastered`, the `top` in `games.js`; Pounce Up's Mastered
  is a gold paw at 11). Pawprints already leaves out level 99 (`pull.py`, `ENDLESS_LEVEL`).
- [ ] **Hints: do they explain?** (the owner, 2026-11-24; not started). Go through every game's Hint (55 pages use
  `G.hinter`): does it point at a step that can be worked out from the board as it stands, and say why in the game's
  own terms? The model is Open the Door!'s `nextStep` (2026-11-23): it glows the square to work out next by the same
  steps the puzzle maker checks with, says why, and gives the answer only when pressed again. List the games that only
  reveal, then pick which to fix first (likely Catdoku, Toydoku, High Perch, Window Ledges, Treat Time, Scratch That,
  Cross Stitch, Zoomies).
- [ ] **Something to play next on the win card.** It offers another puzzle in the same game (`G.ANOTHER`) and today's
  challenge only on the win that did it (`dailyLine` in `games.js`). Add a second game to try: today's challenge if
  it isn't done yet, else one often played next (Catdoku, Cross Stitch, Toydoku) or one on the same shelf. Count its
  taps so it shows in Played next. (From the visit tally, 2026-12-01: 95 of 117 visits play one game.)
- [ ] **Make more of today's challenge.** It's the first game in about 8 of 188 visits, though it's the wide tile at
  the top of the front page. Perhaps a line in a game's menu or win card when it isn't today's challenge ("Today's
  challenge: Twirl"), or the streak on the front-page tile.
- [ ] **Catlas: Safari's AutoFill Contact bar** above the keyboard in Type answers. Already tried (still shows,
  2026-11-02): `autocomplete="off"` on the box and form, a new placeholder and name, `type="search"`. Still to try:
  take the box out of its `<form>`; `autocomplete` set to something Safari doesn't recognise; `readonly` until
  tapped; a `contenteditable` box. Each needs checking on a real iPhone (it doesn't show in the headless browser).
- [ ] **Calibrate level ladders with a simulated player**, as Mew Hue's were (the new-game skill, "Calibrating
  difficulty"):
  - L-M-N-O-Pom: the points goals (40 to 260) and speeds are by hand; the simulated player needs a fixed thinking time
    per piece;
  - Toy Box: a solver checks every level can be won, but the order of 1 to 27 is by hand; a plain player tapping the
    obvious basket would show whether it gets harder in order (22 to 27 especially);
  - Pounce on Three, Bubbles, Cat Pile: tuned only at the two ends; check the levels between for jumps and order;
  - Swap-a-Pom: once the owner has played it (under "Your calls").
- [ ] **One new move a level.** Each early level brings in one new thing, rather than the walkthrough telling every
  rule up front. Already this way: Knock It Off, High Perch, Laser Pointer, Unravel, Open the Door!, Pounce on Three,
  Fair Play, Under the Blanket, Night Light, Day Light. Next: find which other games teach everything up front.
- [ ] **Zen:** look for more games that could have one (Pounce on Three and Bubbles do).
- [ ] **Knock It Off past level 20** (the owner's picks, 2026-11-15), one new thing a level: the lazy Susan (its four
  squares turn a quarter each time the cat steps on it), a spray bottle that watches a row (the cat can't end a move
  in its line) and a robot vacuum that moves each turn. Still being considered: the tray (it carries what's on it).
  Not picked: the puddle, laundry basket, sleeping dog, stack of cups, the human coming home. (Ezer as a second cat is
  under "Waiting on pictures".)
- [ ] **Somewhere to go past the top level** in the games most players reach the top of (Pawprints, to 2026-11-23):
  Fair Play's level 6 (59 started, 53 won), Cat Mat's 10 (16 → 16), If It Fits' 4 (10 → 10), Toe Beans' 10 and
  Pawlette's 5.
- [ ] **Pawstcards' build work:** more places in batches, until it has as many of Catlas's 245 as have good postcards
  (`tools/pawstcards/NOTES.md`; the owner wants them picked on Fable), the Easy list first; then Easy, Medium and Hard
  trips from Catlas's lists, with Catlas's nearer and look-alike wrong names on Medium and Hard; then the rest of the
  new-game skill's port (README section, front-page icon with `tools/make-icons.py`, its Answer setting on the
  Settings page, an interactive walkthrough step, the full test list).
- [ ] **Lose any words you can lose, site-wide** (the owner, 2026-11-08): the lines under switches and settings,
  walkthrough and card text, notes and labels.
- [ ] **README fix:** it says Mew Hue has 33 levels in a few places; it has 103 (chapters 2 to 9 built 2026-11-27 and
  28).
- [ ] **Shelves:** a colour-games shelf only if the colour games crowd a shelf (Cat Mat on Curious Cat; Shelf Life,
  Pawlette and Mew Hue on Kitten Play). Cat Spells stays one shelf (the owner's call).

### New things for games already on the site (the owner's puzzle-app screenshots, 2026-12-01)

Not asked for yet; pick one when there's room. New games from the same screenshots are in `IDEAS.md`.
- **Meowbile: long arms:** rods with arms of different lengths, marked on the rod; a toy counts for weight × distance.
- **Meowbile: hang them up:** a second mode, a handful of toys of known weight to hang until every rod is level.
- **Catdoku: two cats** in every row, column and region, still never touching, on bigger grids.
- **Yarn on a cube:** one strand through every square of a cube's faces, crossing the edges.
- **Twirl on a 3D object:** ribbons wrapped round a solid shape, sliding off over its edges.
- **Pawlinko: build as you go:** move the pegs and perches before each drop to steer the toy (the owner liked it: "it
  feels like a game, not a lottery").
- Not taken up: Fair Play stays as it is.

## 3. Watch the numbers

From GoatCounter in Pawprints (the dashboard skill). Most counts here are to 2026-11-23, and the samples are small, so
they're signs, not rates. Look again with a few more weeks of data; update the numbers or take the item out.

- [ ] **Did the easier starts help?** Level 1 in Open the Door!, Toe Beans, High Perch, Knock It Off (levels 1 and 2),
  Night Light, and the smaller first sizes in Catdoku, Patches, Yarn and Sunbeams (all 2026-11-12).
- [ ] **Moving up and down** (`G.ladder`, 2026-11-20): a level people drop back from a lot is too hard a step.
- [ ] **Weak level 1s:** Pounce 23 → 12 (running out of moves is counted from 2026-11-12, "Pounce out of moves on
  level N"); Cat Pile 16 → 7; Scratch That 17 → 8; Kitten Caboodle 10 → 5; Window Ledges' new gentle level 1
  (2026-11-20; no one had started it by 2026-11-23).
- [ ] **Open the Door!: levels 2 and 6 to 8:** level 2 8 → 2, 6 30 → 13, 7 12 → 5, 8 7 → 0. Since 2026-11-23 Hint
  walks through level 7 step by step; see whether that lifts 6 to 8.
- [ ] **Hide & Seek: the first size:** 9 × 9 has 44 floors started, 19 cleared, 16 out of lives. Perhaps a gentler
  first floor (fewer cats, or a first tap that always opens a patch).
- [ ] **Fish Bones: levels 5 to 7:** 7 → 3, 6 → 2 and 5 → 2.
- [ ] **Toe Beans: levels 9 and 10:** level 9 12 → 3, level 10 22 → 12. Close enough is the game working as meant;
  leave them unless the owner finds them too hard.
- [ ] **Wind Up, Pawlinko and L-M-N-O-Pom:** judge their levels once a few weeks of starts are counted. In Wind Up,
  watch overflows on levels 7 to 22 against the bot's calibration, and level 19 (hurry), which the bot can't feel.
- [ ] **Kit-Ten:** how often a game reaches 1,280 (scores are counted in bands); move the kitten's steps if growing up
  is too rare or too easy (simulated: about 35 of 40 games).
- [ ] **Day Light:** whether the windows and blinds read at a glance on a 7 × 7 building at phone size. Level 1 6 → 4.
- [ ] Leave GoatCounter's separate `/weather` page out of totals.

## 4. Waiting on pictures

- [ ] **Pangur Bán (Pangur)** for Cat Burglar and **Fitzwilliam Darcy (Fitz)** for Pawlette (the owner, 2026-11-12;
  `ARTWORK.md`, "Stars decided"): put each into its game once their pictures are in `cats/`.
- [ ] **Ezer** as Knock It Off's second cat (the owner, 2026-11-21): he likes to play on beds, so perhaps a bed to
  knock things off.
- [ ] **Crow** stars in Crow's Drawers (`IDEAS.md`); add Crow's poses to `ARTWORK.md` when they come.
- [ ] **Pinecone** (she/her) for Pawstcards: beside the title, on the win and gold-paw cards, and the front-page icon.
  A general black cat (`c18-27`, `c19-15`) stands in.
- [ ] **A star for Cross Stitch:** the owner picks one (or draws one); its samplers are mostly Gus, Peanut, Marmalade
  and Willow. Put them beside the title, in `ARTWORK.md`, and perhaps on the gold-paw card.
- [ ] **Stars for Zoomies and Bed Hog.** Unused sheets that could each become one (2026-11-22): the black-and-white cat
  with a blue collar (`c17-…`, about 15 pictures in no game), the grey tabby (`c20-…`, about 20 in no game) and the
  brown tabby Zoomies already borrows (`c19-…`).
- [ ] **Moving Day's drawings** are first drafts: cushions, socks, pillows, teddy, frames, pens, notebooks, planks,
  the kit, the box cutter, the glue, and the sofa, window, drawers, bed and desk.
- [ ] **If It Fits:** more cat shapes welcome. No other whole lying-down Bowtie in `cats/` (checked 2026-11-08), so
  Bowtie keeps `bowtie-2` until there's a new picture.

## 5. Later

- [ ] **The old address:** once all the testers have moved to lapcatpuzzles.com (a few weeks from 2026-11-17), make
  the repository private, which turns GitHub Pages off and stops the old address for good. Until then keep it public.
- [ ] **A preview link for each pull request:** the Worker's Builds for preview branches failed on every branch from
  about 2026-11-23, so the owner turned them off on 2026-12-01. To bring them back, turn them on and read the first
  failed build's log (Deployments, View build history); the session's Cloudflare token can't read build logs. A
  guess: the "lapcatpuzzles build token" lacks a permission Worker Previews need.
- [ ] **Count levels through the site itself** (the owner, 2026-12-02): worth doing if GoatCounter's share of
  Cloudflare's likely players (55 to 72%) drops, or to stop depending on a counter blockers block. The games would
  also send their moments to a small Worker route such as `/count` (the site's first Worker code), kept in Workers
  Analytics Engine or D1 (check the free plan); it obeys Lend a paw exactly as GoatCounter does; `pull.py` reads it
  into Pawprints.
- [ ] **Toy Box: a sound while toys go round the track** (the owner, 2026-11-19). A music-box waltz was tried
  (https://claude.ai/artifact/MvyMY1LTpCW5gvqH4Ljz7S) and put aside: not now. Find something else, or come back to it.
- [ ] **Twirl:** not now (the owner, 2026-11-15): the sleeping cat that moves and the kitten who bats a ribbon.

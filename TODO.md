# To do

Things to come back to, kept here so any chat can pick them up. Add an item when something is put aside; take it out
(in the same PR) once it's done. Game ideas go in `IDEAS.md`, and work on Apple's guidelines in `HIG.md` ("Still to do").

## The move to lapcatpuzzles.com

The site is moving from GitHub Pages (`rhymes-with-tree.github.io/catdoku/`) to Cloudflare Workers at lapcatpuzzles.com,
and taking its name, Lap Cat Puzzles, from the domain (2026-11-17). `move.js` carries players' progress across (see
README, Hosting and the move). It waits for the new site to answer, so it's on `main` already. In order:
- [x] Cloudflare Workers project `lapcatpuzzles` on this repository, with lapcatpuzzles.com and www; live 2026-11-17
- [x] check on an iPhone: from Safari at the old address, and from an old Home Screen icon (the code and Settings);
  and on Android and in DuckDuckGo, which testers use too; all checked by the owner, 2026-11-20
- [ ] testers moved: keep the old address up (the repository public, GitHub Pages on) until they all have, a few weeks
- [ ] then make the repository private, which turns GitHub Pages off; the old address stops working for good
- [x] Email Routing for lapcatpuzzles.com in Cloudflare (Compute, Email Service): domain onboarded 2026-11-17; the
  destination address and a hello@ rule set up by the owner (2026-11-20)
- [x] after the switch, the Pawprints numbers carry on in one line (the paths keep `/catdoku`); checked 2026-11-23:
  every page counted since 2026-11-17 is under `/catdoku/`, with no gap in the days

## Junk Drawer: checks not yet run

The new-game skill's tests that weren't run when Junk Drawer was built (rhymes-with-tree/catdoku#234):
- [ ] open a share link, fresh and with progress
- [ ] play Fridge Magnets through on the shared magnet style (`.fmag`, `G.MAGNET`)
- [ ] hint marks with reduce motion on
- [ ] the 44-point touch-target probe on every control outside the board
- [ ] VoiceOver: every button's label, the board's description
- [ ] sideways: the walkthrough lines up, cards cover the column, turning the phone mid-puzzle lays out as a fresh load,
  and the check at 932 × 430
- [ ] the 6 × 6 drawer at 320 wide (magnets big enough to tap)
- [ ] the colours the page and its icon use, against the palette

## Catlas: Safari still offers AutoFill Contact in the answer box

On an iPhone, typing an answer in Catlas (Type answers) brings up Safari's AutoFill Contact bar above the keyboard,
offering the player's contacts. Safari ignores `autocomplete="off"` when it decides a box belongs to a contact or
address form.

Tried (still shows, checked on the owner's iPhone after rhymes-with-tree/catdoku#216, 2026-11-02):
- `autocomplete="off"` on the box and on its form
- the placeholder changed from "Type the name" to "Your guess", and the box's name from `answer` to `guess`
- `type="search"` in place of `type="text"`

Still to try:
- take the box out of its `<form>` (handle Enter and the Go button in script); Safari looks for contact fields in forms
- `autocomplete` set to something Safari doesn't recognise (such as `autocomplete="nope"`) rather than `off`
- make the box read-only until it's tapped, then drop `readonly` on focus
- if none of that works, a `contenteditable` box styled like the input
Test each on a real iPhone: Safari's AutoFill doesn't show in the headless browser the tests use.

## Shelves: what's left after the Kitten Play split

Kitten Play was split on 2026-11-12: it keeps match, pop and merge (Pounce on Three, Bubbles, Cat Pile, Wind Up, Mew
Hue, and Copycat: matching, not prowling; Pawlette and Shelf Life joined it from Curious Cat the same day, the owner's call), and On the Prowl (the owner's name) has the action and looking games (Tail Chase, Bird Watch, Pawlinko, Pounce
Up, Cat Burglar, Catlas, and Pawstcards in beta). Its colour is coral.

Still open from the earlier notes: Cat Spells stays one shelf (the owner's call), and a colour-games shelf only if
the colour games crowd a shelf (Cat Mat on Curious Cat; Shelf Life, Pawlette and Mew Hue on Kitten Play).

## On-ramps and pacing, from the GoatCounter numbers (2026-11-12)

From GoatCounter's counts, 2026-10-05 to 2026-11-12 ("27 → 11" is a level started 27 times and solved 11). The samples
are small (10 to 40 a level) and a start includes pressing New, so these are signs, not rates. In order (done so far,
2026-11-12: Open the Door's and Toe Beans' easier level 1, Tunnel Run's Hint, starts counted in Wind Up, Pawlinko
and L-M-N-O-Pom, High Perch's trees left standing, smaller first sizes in Catdoku, Patches, Yarn and Sunbeams, 
Knock It Off's forgiving first two levels, Pounce saving while toys fall, and Window Ledges' two gentle levels):

- [ ] **Toe Beans: levels 9 and 10?** 0 solves in 9 starts, but five of those ended with Close enough, 1 to 6 away,
  which is the game working as meant. Leave unless the owner finds them too hard. (By 2026-11-23: level 9 12 → 3,
  level 10 22 → 12; Close enough no longer counts as a solve in Pawprints since that day.)
- [ ] **Pounce: check level 1.** 23 → 12, though the move limits were tuned for a near-certain win. Running out of
  moves wasn't counted, so that may be people looking in and leaving; it's counted from 2026-11-12 ("Pounce out of
  moves on level N"). Look again with a few weeks of it.
- [ ] **Weak level 1s to watch** (small samples): Cat Pile 16 → 7, Scratch That 17 → 8, Kitten Caboodle 10 → 5. (Window
  Ledges, 11 → 5, got two gentle levels 1 and 2 on 2026-11-20; see how the new level 1 does: no one has started it
  yet, by 2026-11-23.)
- [ ] **Open the Door!: levels 2 and 6** (Pawprints, to 2026-11-23, with the levels before 2026-11-12 moved to their
  new numbers): level 2 8 → 2, level 6 (7 × 7) 30 → 13, level 7 (8 × 8) 12 → 5, level 8 (9 × 9, may need a guess)
  7 → 0. Level 7 can be worked out without a guess (12 houses checked, 2026-11-23), and since that day Hint walks
  through it the same way, saying why each square is what it is; see whether that lifts levels 6 to 8.
- [ ] **Hide & Seek: the first size** (Pawprints, to 2026-11-23): 9 × 9 has 44 floors started, 19 cleared and 16 out
  of lives. Perhaps a gentler first floor (fewer cats, or a first tap that always opens a patch).
- [ ] **Fish Bones: levels 5 to 7** (small samples, to 2026-11-23): 7 → 3, 6 → 2 and 5 → 2. Watch.
- [ ] **Case Clawsed: out of beta again.** Moved back to beta on 2026-11-24 (the owner's call), two days after it
  returned to the front page as a case file; the owner's notes below are what it's waiting on.
- [ ] **Under the Blanket: out of beta again.** Moved to beta on 2026-11-16 (the owner's call) after its first week on
  the front page: 11 starts at level 1, 6 solves. Still to settle what makes level 1 easier to get into.
  The owner (2026-11-22): it needs re-imagining, perhaps as Under the Bed. Roll a ball under the bed where sleepy cats
  lie still: a cat grabs the ball if it rolls into her, and bats it away if it passes close by, which makes more sense
  physically than the feather's bends. The current first levels ("training wheels") are hard to learn.
  Art for it (2026-11-22): cats curled up in beds, baskets and boxes (`ferguson-basket`, `rayla-basket`, `peanut-7`,
  `willow-kitten-6` and `-7`, `bowtie-7`, `bowtie-tunnel`, `kitten-6`, `marmalade-kitten-6`), and the 32 round toy balls
  in `toys/` to roll.
- [ ] **Tape Trap: out of beta.** In beta since 2026-11-20. The owner (2026-11-22): it isn't fun yet. Find what would
  make it fun before it moves out.
- [ ] **Watch the three games launched on 2026-11-22** (Kit-Ten, Case Clawsed, Day Light; the owner hadn't played the
  new versions yet). Kit-Ten: how often a game reaches 1,280 (scores are counted in bands), and move the kitten's
  steps if growing up is too rare or too easy (simulated, 2026-11-22: playing the owner's way, or following Hint since
  it took that up, the kitten grows up in about 35 of 40 games, so 1,280 stays); Fred's one kitten picture (`kitten-star`) could make him a fifth.
  Case Clawsed: solved against started at each level; its own pictures for a case (the knocked-over mug, `c17-11` or
  `gus-7`; cats peeking round a corner, `c16-14`, `c19-21`, `c20-8`, `fred-6`); more kinds of case (a time of day as a
  third thing, cats who saw each other). Day Light: whether the windows and blinds read at a glance on a 7 × 7
  building at phone size (flats about 33 pixels there).
  First numbers (to 2026-11-23): Kit-Ten 5 games started and 6 scores sent: 4,000+ twice, 8,000+ twice, 16,000+ and 32,000+. Case Clawsed 8 cases started, 7
  solved. Day Light level 1 6 → 4, and 1 of those 4 went on to level 2.
- [ ] **Moonpie's purr in more places.** The owner loves the purr in Swap-a-Pom and is thinking of using it in other
  games (2026-11-22). Not decided where yet.
- [ ] **Somewhere to go past the hardest level.** (Twirl has levels 21 to 24 since 2026-11-15.) Toy Box's level 21 is a fifth of its starts; Twirl and Knock It Off
  at 20 are the same. Others reaching their top level (Pawprints, to 2026-11-23): Fair Play's level 6 most of all
  (59 started, 53 won), Cat Mat's 10 (16 → 16), If It Fits' 4 (10 → 10),
  Toe Beans' 10 (22 → 12) and Pawlette's 5 (13 → 9).

### The owner's notes on the list, and what was decided (2026-11-12)

Done the same day: Tunnel Run is turning only, with its sliding rugs behind a Tracks switch; Pounce is Pounce on Three; Night Light is plain rooms only, 15 levels from one tap; its rooms with
cats that point their own way are Day Light (`daylight/`, in beta).

- [ ] **Star cats from the big unnamed sets.** Zoomies and Bed Hog have no star cat yet (Moving Day uses the named cats since its rework). The general cats
  include whole sheets that could each become one, mostly unused (2026-11-22): the black-and-white cat with a blue
  collar (`c17-…`, about 25 pictures, about 15 in no game), the grey tabby (`c20-…`, about 20 in no game) and the brown
  tabby Zoomies already borrows (`c19-…`).
- [ ] **Moving up and down: watch GoatCounter.** Every game with levels or sizes has `G.ladder` since 2026-11-20
  (README, "Moving up and down"). A level that people now drop back from a lot is too hard a step.
- [ ] **One new move a level.** The how-to and the on-ramp are divided in a way that isn't ideal: the walkthrough
  tells the rules up front, and then the levels get harder. Better: each early level brings in one new move, and a
  win on it is the reward. Night Light's and Day Light's new first levels (one tap, then two) are a first go at it.
  Already this way: Knock It Off, High Perch, Laser Pointer, Unravel. Done 2026-11-12: Open the Door! (× and ÷ each
  get a level, so 8 levels, and each new sign gets a spotlight the first time it turns up; GoatCounter's level 3 and
  up are the old levels before then). Also done 2026-11-12: Pounce on Three (each special toy
  shown the first time it's made), Fair Play (no signs at level 1; = and × arrive at level 2 with a spotlight) and
  Under the Blanket (a one-cat level 1, so 11 levels; the U-turn between two cats is a short lesson on the first
  two-cat blanket). Next to look at: which other games teach everything up front.
- [ ] **Toy Box, Twirl and Knock It Off need more** past their hardest level. The owner's picks (2026-11-15), and more
  ideas of the same kind to choose from; each would be one new thing a level, from the level after the top one:
  - Knock It Off, picked (2026-11-15): a second cat to switch to (Ezer, the owner, 2026-11-21: he likes to play on
    beds especially, so perhaps a bed to knock things off; his pictures are still to come), the lazy Susan (its four squares turn a quarter
    each time the cat steps on it), a spray bottle that watches a row (the cat can't end a move in its line), and the
    robot vacuum that moves each turn. The tray (it carries what's on it) is still being considered. Not picked: the
    puddle, laundry basket, sleeping dog, stack of cups, the human coming home.
  - Toy Box: levels 22 to 27 built 2026-11-15 (catnip mice, picture baskets, a fork, a basket on wheels, gifts, a
    waiting basket; README, Toy Box). The owner to play them; level 23's picture baskets sometimes take a few seconds
    to deal (the solver searches longer), which the page hides by dealing the next level ahead.
  - Twirl: levels 21 to 28 and Endless built 2026-11-15: ribbons pointed at both ends, crossing over and under, knots,
    all three, a mat bigger than the screen (level 25; Fit shows it all since 2026-11-16), one colour, thin ribbons
    (level 27), very long ribbons with crossings and knots (level 28), and a mat that keeps unrolling (README, Twirl).
    The tiny-ribbons level went on 2026-11-16 (the owner's call), and a Grid switch came in the same day.
    The owner to play them on a phone: whether the knots and crossings show well enough at Fit on the big mats, and
    how hard 24 and 26 are. Endless could later take in crossings,
    knots and both-ended ribbons, or speed up as it goes. Not now (the owner, 2026-11-15): the sleeping cat that moves and the
    kitten who bats a ribbon. Not picked: bows, shaped mats.
- [ ] **Wind Up: levels 13 to 21** built 2026-11-15 (catnip, rubber balls, loose yarn, springs, sticky tape, a tipping
  basket, no peeking, hurry, a basket that leans with the weight; README, Wind Up). The owner to play them: whether springs tangle too often or too seldom
  (`TANGLE`, one in eight), how fast yarn unravels (`UNRAVEL`, 7 seconds a size), how far the basket tips (`TIP`), and
  whether 3 seconds is the right hurry. Balanced so far only with a bot that never uses helpers. Also Endless (zoom
  out each time the top size is wound): whether one Shake a run is right, and whether its basket should be deeper.
- [ ] **Zen:** look for more games that could have one (Pounce on Three and Bubbles do).

## Moving Day: the rework

Moving Day went back in beta on 2026-11-24 (the owner's call: "we're on to something with all of this but I'm not
quite there yet"). The owner's tester found it plain and static (two kinds of thing, plenty of moves) and wanted
strategy, motion and chances to feel clever, not stress; the on-ramp was too slow and the levels too alike. The rework was
built with the owner as a playable preview (2026-11-24) and has been the beta game at `movingday/` since 2026-11-27
(README, "Moving Day"); the simulated players are in `tools/movingday/`. What it does, all decided with the owner:
- **The goal is to move in:** unpack every box and put everything away; clear the floor to win. Tapping a box spills
  what's inside onto the nearest free floor. Two of the same make the next one along, and a finished thing goes to its
  place: furniture standing on the board itself (shoe rack, bookcase, cupboard, counter, sofa, bed, desk…), which shows
  what's been put away on it. The front door sits in the bottom wall, flush with the outline. Empty boxes stay: flatten
  two together and take them out the front door. The last odd ones of a kind go away as they are.
- **Rooms in colour:** each room its own walls and floor (hallway boards and a runner, kitchen tiles, living room,
  bedroom carpet, study, the whole flat), painted furniture, box labels in each kind's colour (MISC with a rainbow stripe), confetti
  when something's put away. The owner found the first look bleak; this was the answer.
- **Energy (the owner: "moving is hard work"):** from level 3, unpacking, merging, moving a thing and putting it away
  each cost 1; food dragged onto the mug gives it back (two biscuits make a plate, worth more). Run out and you nap.
- **Naps are the fun:** the owner, "chaotic and fun", and wants them even for careful players, who avoid the cat
  madness. Cats sit on cushions on the board, hungry again after every nap; feed one what it asks for and it naps with
  you; any you haven't fed get up to mischief, in Case Clawsed's words where it has them ("knocked the set of mugs out
  of the cupboard", "pushed the pile of cushions off the sofa", tipping a box out, hiding a sock in a box, curling up in an
  empty box, licking the butter). A fourth nap is bedtime and the room is lost. The gold paw is no mischief, hints or
  restarts. The culprits are any named cat (the owner: not only a kitten). A nod to a cat's own game shows only when
  what it did here is what it does there (the owner: Bowtie curling up in a box has nothing to do with Bird Watch).
  Cats are finicky: they only take what they ask for, but a treat no cat is asking for, any cat will take (so it never
  sticks on the floor).
- **Twelve levels, one new thing each:** hallway (1 basics; 2 labels, empty boxes, the door), kitchen (3 energy, naps
  and hungry cats; 4 things that go together, kettle and mug for tea, bread and butter for toast; 5 fish treats; 6 a bigger
  kitchen, three cats, two mischiefs a nap), living room (7 flat-pack: four planks make a bookcase kit, built on its
  pencilled outline; 8 labels a cat wrote, with a paw print, that may be wrong), bedroom (9 the box cutter is packed, and
  until it's out unpacking costs 2; 10 breakages, mended with the glue), study (11 boxes stacked two high, and the box cutter hidden among another box's things from here on), 12 the whole
  flat. Every room is dealt only if a careful simulated player clears it with a nap or two and no mischief; a careless
  one (snacks at once, feeds whoever) loses more to bedtime as the levels go on (about 100% won to level 5, 82%, 70%,
  42%, 78%, 50%, 40%, 5% at level 12).
- **Tried and dropped:** carrying from further away costing more (it made no difference to clever play); running out
  of room as a way to lose (with three or four kinds of thing, something can always merge or go away).
- **Still to do:**
  - [ ] the owner and the tester play the beta and say what's not quite there yet;
  - [ ] level 12 (the whole flat): a careless player wins only about 5% of rooms; more food if it feels unfair;
  - [ ] level 8: a label a cat wrote can be wrong with no way to tell, so it's more luck than skill; maybe a wrong one
    gives a hint instead (a crossed-out word);
  - [ ] the hallway (levels 1 and 2) may still be too easy: a little energy there, or one level instead of two;
  - [ ] running out of room never loses a room (with three or four kinds of thing, something can always merge or go
    away); if it should be a real risk, later rooms need more kinds of thing, so odd ones pile up. A player said the
    same on 29 Nov ("there never was a challenge to find space"); a box that only half fits already stays open with
    the rest inside, it just never comes to that;
  - [ ] the new drawings are first drafts (cushions, socks, pillows, teddy, frames, pens, notebooks, planks, the kit,
    the box cutter, the glue, and the sofa, window, drawers, bed and desk);
  - [ ] the finished room could come to life before the win card (a rug unrolls, the cats curl up somewhere cosy),
    offered as colour for the reward and not built;
  - [ ] a walkthrough on the real room in place of the How to play card, which is now just the owner's four lines
    (2026-11-27), so the later levels' rules are only in each level's tip;
  - [ ] then move its row from `BETA` back to `GAMES` (with the date it joins), and take out the Beta label and the
    `noindex` line.

## Case Clawsed: the owner's notes (2026-11-24)

- [ ] **Never the same crime twice in a row.** The crime is a room's deed (`crime()` in `stash/index.html`:
  `ROOMS[cs.rooms[cs.scene]][3][cs.deed]`), picked from the case's seed; keep the last one played and deal again (or
  step to the next deed) when it comes up the same. A shared case keeps its own crime.
- [ ] **Try the house** (2026-11-30, from the owner's mock-up): the notebook's grids gave way to a house, cats and toys
  dropped into rooms, notes in each room, a spare room for a cat and toy together. That also settled the grids as a
  carousel and dragging ✗s (no grids now), and the story now leads large and says it's every cat to work out. Still to
  see on a phone: whether dragging feels right (a drag starting on a cat or toy doesn't scroll the page), whether the
  notes (22 pixels) are big enough to tap, and whether the crime should open full screen first and shrink on a tap
  (the owner's note of 2026-11-24). The front-page icon is still a notebook grid: a little house would fit now.
  A click in the house sent the page back to the top on the owner's computer (2026-12-01; not seen in Chrome here):
  a redraw now holds the page's height, gives focus back without scrolling and puts the scroll back; check it's gone.
  Colour blindness (2026-12-01): new colours and an Initials switch are in; see whether the five colours read well
  on a phone, and ask a colour-blind tester if one's handy.
  The dollhouse (2026-12-01, the owner's picture): see whether the unlit rooms read as nobody's, and how the stretched
  walls look on a small phone.
  Preview (2026-12-01, the dollhouse picture, the bedroom rule and Notes):
  https://claude.ai/artifact/GF9XSnSjJgp5reLhgQPuqs (private to the owner).
- [ ] **The gold-paw card shows the culprit** (the owner, 2026-11-24). `finishCard` in `stash/index.html` gives the
  plain win card the culprit (`culpritPic`) but the gold-paw card always the same picture (`goldPic`, `c17-18`, a black
  and white cat pouncing on a ball). Use the culprit there too; the gold paw itself marks it out. (Each cat has one
  sitting-up picture in `CATS`; a pleased-with-themselves pose per cat could come later, from `ARTWORK.md`.)
- [ ] **No clue sets that just say it the long way round** (the owner, 2026-11-24: "too bad"). Laya said "I was in the
  🧺 laundry or the 🛏️ bedroom." and "I was in the 📺 living room or the 🧺 laundry.": together that's only "I was in
  the laundry", in two lines. `makeSaid` in `stash/index.html` picks statements at random until one answer fits, and
  nothing stops two of one cat's `either`s sharing a room. Keep a case from having two things about the same cat's room
  (or toy) that together leave only one: two `either`s with a room in common, an `either` and a `notin` of one of its
  two rooms, a `floor` that leaves one of an `either`'s rooms. It matters more than looks: on level 6 (cagey cats)
  no cat is meant to say outright where she was, and a pair like this does; and an `either` can name the room the
  crime was done in, which `in` never does, so a pair could have the culprit owning up.

## Hints: are they explanatory? (the owner, 2026-11-24; not started)

Go through every game's Hint (55 pages use `G.hinter`) and see whether each one explains, or only reveals. README's
"Hints" sets the rule: a hint shows, it never plays for you, and it says what to do there. The model is Open the Door!'s
since 2026-11-23 (`nextStep`): it glows the square to work out next by the same steps the puzzle maker checks with,
says why (its row and column leave one number; the only place left in a row or column; of all the ways its room can
make its sign, only one number fits), and gives the answer only when pressed again. Before that it lit a square in the
room nearest full and mostly gave the number with no reason.

For each game, note: does the hint point at a step that can be worked out from the board as it stands (not just
the answer's next square), and does it say why in the game's own terms? Where a game has a solver, the hint could
follow the solver's steps, as Open the Door!'s does. List the games that only reveal, then pick which to fix first
(the logic games with big boards most likely: Catdoku, Toydoku, High Perch, Window Ledges, Treat Time, Scratch That,
Cross Stitch, Zoomies).

## Star cats decided, waiting for pictures

Pangur Bán (Pangur) for Cat Burglar and Fitzwilliam Darcy (Fitz) for Pawlette (the owner, 2026-11-12; `ARTWORK.md`,
"Stars decided"). Once their pictures are in `cats/`, put each into its game. Crow (like Ferguson, only much sleeker)
will star in Crow's Drawers, not made yet (`IDEAS.md`); add Crow's poses to `ARTWORK.md` when they come. Ezer will be
Knock It Off's second cat (the owner, 2026-11-21; under "Toy Box, Twirl and Knock It Off need more").

## Pounce Up: tune the goals

Pounce Up joined the front page on 2026-11-12. Its level goals (`TASKS` in `pounceup/index.html`: the counts, the
race's seconds, the candle level's share of candles) were set from an autopilot's play, which is clumsier than a
person; tune them from the owner's play and the Send feedback notes. The race went from 90 to 120 seconds on
2026-11-28 (the owner found it a little hard). The levels were put in a new order on
2026-11-20 (README, "Pounce Up"), so the goals' counts may want a look on their new levels: the tidy climb is now
level 3, with nothing but things to knock off around, and catnip is the last level.

Also to check from play (raised 2026-11-11, not decided):
- a warning on the other don't-touch levels (candles, tape, cracked shelves), as the lemon level has: the first touch
  drops her safely to a shelf below instead of ending the climb;
- candles catch her flying past a flame on a shelf she's skipping, not only landing beside one (an autopilot got
  "Too hot!" on 11 of 15 runs): perhaps only the shelf she lands on should count;
- a tap on a shelf only a little above her (under 35 units) counts as a tap on her own shelf, so she walks instead of
  pouncing, and can knock something off on the tidy level.

## Mew Hue: new pieces and chapters 2 to 9 (the owner, 2026-11-27)

Worked out with the owner on a page of drawings, https://claude.ai/artifact/XMivySnEz7RtvtVcMhLxrx (private to the
owner): every piece drawn on a Mew Hue board with what it does, and the 108 levels. Mew Hue grows from 33 levels to 108
in nine chapters; today's 33 stay as chapter 1, unchanged, so saves, share links and best times carry on.

What was settled:
- **Three layers, three looks.** Paint is what a block is made of (a whole block with a mark). Charms change how a block
  moves, and a charmed block shows the charm's glyph in place of its mark, on every colour (a mix keeps its pale inner
  ring). The tray is the board itself: pieces between squares, where they meet, across a row like light, or on the
  frame. Nothing new may look like a colour.
- **Teaching:** each new thing comes in on a calm board with one colour left out (two colours and their mix, in the
  player's own order, as levels 1 to 3 do), then with all three, then in goal levels. Black and white come back only
  for each chapter's last levels. Each chapter starts easier than the last one ended, and the simulated player places
  the levels inside it.
- **Sandstone** (2026-11-28) is the only stone that takes paint, so grey stone never changes partway through the game.
- **Painted sandstone has two layers:** a colour that slides up against sandstone soaks in as its coat; a line of the
  colour takes the coat and leaves bare sandstone, and a line of stone takes the stone and leaves the coat as a plain block.
  From chapter 2, a line of stone still clears but counts only towards stone goals.
- **The sleepy cat and ice both stay.** They happen to a block already on the board (a cat curls up, preferring a
  sunbeam; a draught frosts one over, never in a sunbeam), rather than falling in.
- **Catnip** is the site's catnip, a leaf in each of the six colours in a ring; it counts as any colour with a leaf left,
  drops a leaf at random each move, and on its last leaf the leaf grows until it becomes that colour's tile.
- **Two charms meeting start a mood** (2026-11-28), the same from chapter 2 to the end: kitten + kitten silvervine,
  kitten + paw zoomies, paw + paw valerian root, kitten + yarn spook hop, paw + yarn honeysuckle wood, yarn + yarn
  knocked over (built 2026-11-28). Laser pointer is left for a helper. The magnet stays after a pull.
- **Helpers** you earn (basking in a sunbeam, a plus, finishing a row and column in one move, a clean board) wait on a
  shelf under the board, as Mix it up does.

The chapters (the page has every level's colours, pieces and goal):
- [x] **2 · Turning the tray** (34 to 43): carousel row, kitten, cat flaps; a carousel row has Purrmutation's Shift arrows, so the look is the same across games (built 2026-11-27; README "Mew Hue")
- [x] **3 · Catnip and stone** (44 to 53): catnip, painted stone, paw (built 2026-11-27; README "Mew Hue")
- [x] **4 · Sun and springs** (54 to 62): sunbeam and basking, spring (the site's `toys/spring-up.webp`, tinted gold as
  Wind Up does), scratching post (built 2026-11-27; README "Mew Hue")
- [x] **5 · Water, boxes and yarn** (63 to 72): water, the helper shelf, cardboard box (`boxes.js`), yarn ball, tape
  (`tablethings.js`) (built 2026-11-27; README "Mew Hue")
- [x] **6 · Surprises** (73 to 82): turn knob (Purrmutation's, unchanged), gift wrap, wet paint, sleepy cat, ice, and the
  fish treat and hot water bottle helpers (built 2026-11-28; README "Mew Hue")
- [x] **7 · Pull and paint** (83 to 88): magnet, paint arrow (built 2026-11-28; README "Mew Hue")
- [x] **8 · All the moods** (89 to 95): boards where charms come often so moods meet, mood goals, and the laser pointer
  helper (built 2026-11-28; README "Mew Hue")
- [x] **9 · Shapes** (96 to 103): box, diagonal and plus mats on the tray; a shape clears only on its mat, and a plus
  brings a charm. Crossing lines was dropped: almost never possible, and it would have changed earlier chapters (built
  2026-11-28; README "Mew Hue")

## Calibrate level ladders with a simulated player, as Mew Hue's were

Mew Hue's 33 levels are in order of how often a simple player (the best-looking slide each time) won each one, with
no step between neighbours of more than about 10 points and a breather where something new comes in (README,
"Mew Hue"). How to do it is in the new-game skill, "Calibrating difficulty" (Moving Day was the
first new game set that way, 2026-11-20). The same is worth doing for games that can be lost through luck plus your own choices (2026-11-20):
- **Wind Up:** levels 1 to 22 done (2026-11-20, 21 and 27, README "Wind Up"; the bot is `tools/windup/bot.js`). 13 to 21
  were reordered (old 15 to 20 moved; saves moved with them). Watch GoatCounter's overflows on 7 to 22 against it,
  and level 19 (hurry), which the bot can't feel.
- **L-M-N-O-Pom:** the points goals (40 to 260) and speeds are by hand. The simulated player needs a fixed thinking
  time per piece, since speed is part of it.
- **Toy Box:** a solver checks every level can be won with perfect timing, but the order of 1 to 27 is by hand. A
  plain player tapping the obvious basket would show whether it gets harder in order (22 to 27 especially).
- **Pounce on Three, Bubbles, Cat Pile:** simulated already, but tuned only at the two ends. Check the levels between
  for jumps and order. Ties in with Pounce's and Cat Pile's weak level 1s above.
- **Swap-a-Pom:** re-run once the owner has played it (under "Swap-a-Pom: finish the beta").

Not needed: Pawlinko and Cat Mat already set each board's target from simulated play; Pounce Up is tuned from the
owner's play (above); Bird Watch, Tail Chase and Twirl are about reactions or spotting; the logic puzzles have one
answer and solver-graded levels.

## Pawstcards: finish the beta

Pawstcards went up as an unlisted beta on 2026-11-11 (`pawstcards/`, in `BETA` in `games.js`) with 22 countries; it has 42 since the third batch. Before
it joins `GAMES` (and the front page):
- first, make it much easier (the owner, 2026-11-22): a friend with an MA in History needed "Pick from 4 countries" on
  to have a chance. Look at an easier start (fewer, better-known countries first, more telling postcards early,
  picking from four as the way in) before adding more places;
- more places, in batches, until it has as many of Catlas's 245 as have good postcards (`tools/pawstcards/NOTES.md`
  says how a batch is made; the owner wants them picked on Fable). The Easy list first, then Medium and Hard;
  territories may have too little written about them;
- then levels: Easy, Medium and Hard trips from Catlas's lists (there's one level until there are enough places);
- Pinecone's own pictures, when the owner has drawn her (she/her): beside the title, on the win and gold-paw cards,
  and the front-page icon. A general black cat (`c18-27`, `c19-15`) stands in;
- the owner's calls on words left showing (not covered by paw prints): England, Scotland, Wales, English, Welsh and
  Scottish in the United Kingdom's postcards; "Kim" in North Korea's (15 times, nearly a giveaway); and near-names
  such as Soviet and Siberia (Russia), Africa, Afrikaans and the Cape (South Africa), Iberian and Castile (Spain), Rus'
  (Ukraine), Mecca and Arab (Saudi Arabia), de Gaulle (France), Java (Indonesia), Almaty (Kazakhstan), Prussia and
  Reichstag (Germany), Macedonia (Greece). Covering one is a line in `EXTRA` in `tools/pawstcards/build.py`, then
  `cands.py` and `make.py` (check the picks still resolve);
- the postcards' file is one script of every place (295 KB for 42): split it by place, loaded as a trip is dealt,
  before it grows past a few hundred KB;
- `places.js` is a copy of Catlas's names (written by `tools/pawstcards/make.py`): move them to one shared file
  that both pages load;
- Pick's wrong names are any three from the same continent: use Catlas's nearer and look-alike names per level;
- the owner's calls still open: 5 postcards a place, 20 a trip for the gold paw, and the first hint showing the
  region on the postmark;
- the rest of the new-game skill's port: the README section, a front-page icon (`tools/make-icons.py`), its Answer
  setting on the Settings page, an interactive step in the walkthrough, full screen (probably not: it's reading),
  and the full test list;
- then move its row from `BETA` to `GAMES` (with the date it joins) and take the beta label off the page.

## Swap-a-Pom: finish the beta

Swap-a-Pom went up as an unlisted beta on 2026-11-13 (`swapapom/`, in `BETA` in `games.js`). Before it joins `GAMES` (and
the front page):
- the owner plays it, and the level goals are tuned from that (they were set with simulated players, who never make a
  swap with no word, which the owner's rule now allows);
- the owner (2026-11-22): it's wild. People don't see many words and take a while to find a swap, and once they do the
  game finds a lot of words at once and it cascades. Rethink the pace: fewer chain reactions (or none) so the words a
  swap makes are the player's own, and the board kept quieter between swaps;
- the owner hears the purr on a phone: whether the soft purr while playing is too loud or too quiet (`purring.base`), and
  whether Moonpie should tremble a little the whole time it's on (offered, not asked for yet). On an iPhone the silent
  switch mutes it. She purrs softly the whole time you play, unless sound is off: the owner's call (2026-11-15);
- then move its row from `BETA` to `GAMES` (with the date it joins) and take out its `noindex` line.

## Boing!: finish the beta

Boing! went up as an unlisted beta on 2026-11-20 (`boing/`, in `BETA` in `games.js`), from the preview made on 2026-11-13
and changed the same day on the owner's notes (README, its section). The owner had found it fun but wasn't sure about it.
Before it joins `GAMES` (and the front page):
- it isn't fun yet (the owner, 2026-11-22). Find what would make it fun before tuning levels. Ideas offered if it needs more: a faint preview of where the ball would
  go from each spring, a faster replay of a go, or making Spring Toss (`IDEAS.md`) instead;
- tune the levels from the owner's play and the dashboard's started-against-solved counts. It can't be lost (you keep
  trying until the ball lands), so the new-game skill's simulated-player calibration doesn't fit it; what's worth
  watching is how many goes and hints a level takes;
- unused so far: the arc pose on the spring sheet (a curved rebound in `IDEAS.md`);
- the cut springs (`boing/springs/`) show a faint light edge on a dark background, as in the tray's buttons in Dark
  Mode; clean on the room's pale walls. If it shows, cut them again from `springs-grey.webp` and tint them;
- then move its row from `BETA` to `GAMES` (with the date it joins) and take out its `noindex` line.

## From the owner's puzzle-app screenshots (2026-12-01)

The owner shared screenshots of 27 games from another puzzle app and went through them. New games went into
`IDEAS.md` (Kaleidocat, Claw Marks, Pile of Cat Toys, Cushion Stack, Number Crossword, Find the Twins and the wild-cat map are on the
shortlist). These are the additions to games already on the site:
- **Meowbile: long arms.** Later levels with rods whose two arms are different lengths, marked on the rod, so a toy
  counts for its weight × its distance; the solver multiplies by the arm lengths.
- **Meowbile: hang them up.** A second mode the other way round: a handful of toys of known weight (3, 4, 8…), and you
  hang each on a hook until every rod is level.
- **Catdoku: two cats.** Two cats in every row, column and region, still never touching (Star Battle's two-star
  puzzles); bigger grids than one-cat Catdoku.
- **Yarn on a cube.** One strand through every square of a cube's faces (the PDF's was 4 × 4 a face), balls of yarn in
  order, crossing from face to face over the edges.
- **Twirl on a 3D object.** Ribbons wrapped round a solid shape (a cube, or a cat's toy), sliding off over its edges.
- **Pawlinko: build as you go.** The PDF's Marble Drop: move the pegs and perches about before each drop and steer the
  toy where you want it. The owner liked it because it feels like a game, not a lottery (2026-12-01). For Pawlinko,
  not Boing!
- **Tail Chase:** few play it (12 starts in November, 45th of 63 games). Number Snake (`IDEAS.md`) might be better:
  replace it, or make it a mode.
- **Cat Burglar: more work.** The owner says it still needs work (2026-12-01). The list is in another chat of the
  owner's, not written here yet; ask for it, or copy it in when that chat is picked up. Pawstcards' list is under
  "Pawstcards: finish the beta" below.
- Not taken up: Fair Play stays as it is (no "no two lines the same" rule).

## The shape of a visit: read it in a week or two

The visit tally went in on 2026-11-17 (README, "Play counts"): "Visit opened on: …", "First game: …" and "… in a row: N"
on the GoatCounter dashboard. Read them after a week or two: what visits open on, which game comes first (and whether
it's the daily challenge), and which games are played again and again. GoatCounter's own export came back empty
(2026-11-16: it keeps only totals), so this is the only way to see it.

## Pawprints: connect Cloudflare's numbers (the owner, 2026-12-01)

The site is served by Cloudflare Workers (README), so Cloudflare counts every visit too, including ones GoatCounter
misses (blocked by a content blocker, or no script run). Add them to Pawprints alongside GoatCounter's:

- [ ] find what the account has: Web Analytics for lapcatpuzzles.com, or the zone's own analytics (GraphQL at
  api.cloudflare.com, which the dashboard skill's environment can reach); how many days back it keeps
- [ ] pull it in `pull.py` (or a script beside it) into a dataset of its own, a row a day: visits, page views, countries,
  referrers
- [ ] show it on the page: probably beside the Days chart, and a note of how far GoatCounter's count falls short
- [ ] update the dashboard skill (`.claude/skills/dashboard/SKILL.md`) to say what's pulled and from where

## Feedback: what's left

Send feedback went into every game's menu on 2026-11-11 (the card in `games.js`, to the owner's Google Form; README,
"Feedback"). Left for later:
- a link to the puzzle in play: only Pounce Up gives one (`G.feedbackFor`); the other games send their level (from the
  level picker) and the page's address. Each game's Share already knows its puzzle, so each can pass the same data;
- the front page, which has no menu row for it;
- whether the card should also send if GoatCounter loaded on the page ("counted: yes/no"), to see roughly how many
  feedback senders a blocker hides from the counts, and on which platforms (offered 2026-11-16, not picked yet);
- whether a beta's win and miss cards should ask a one-tap "How was that level?" (sent as a GoatCounter event: no
  words, so nothing new leaves the device, and it shows how hard each level feels).

## Sound effects: what's left

Sound went in on 2026-11-14 (README, "Sound"): `G.sound` in `games.js`, on by default, a Sound column on the Settings
page and a Sound switch in every game's menu, the shared win, gold-paw, lose and hint sounds, Pawlinko's and Pounce Up's
own, Swap-a-Pom's purr moved onto it, and a new What's new card. Every sound is the owner's pick from the listening page,
https://claude.ai/artifact/AiHXuVwvwB5CJSBPvgGNKS (the owner's own; its source is the page itself). Still to do:
- **Recordings** (2026-11-15): the owner found CC0 sounds on Freesound (the site refuses this cloud session, API key or
  not, so the owner downloads them), sorted and cut them on Clip Bench (https://claude.ai/artifact/2tqPsC8VEQdJu67RDYZDzE;
  its cuts live in the page's database), and the Keeps (98) went to the listening page as Your recordings. The 19 the
  games use are in `sounds/` (`G.sound.kit.rec(name, vol)`; `ARTWORK.md` lists each); the rest wait in
  `tools/sounds/kept/`. Picked for no moment yet: Cat rub and Fabric grab 4 (the owner wants both used somewhere; Hard
  slide up, meh; Knitting stitch deleted). Each game fetches only the recordings it plays, once sound starts (64 kbps; the most
  any game loads is under 100 KB).
- **Every shelf is done** (2026-11-14), Cat Spells and Curious Cat last; Undo, Bookmark and a life lost sound in every
  game that has them.
- **Objects and actions** (2026-11-15): the shared sounds are in `games.js` (`spring`, `yarnLand`, `glassOver`, `tape`,
  `lemon`, `bell`, `shake`, `catWakes`…), and a game's moment points at one with `G.sound.get`. The owner settled the
  differences: every hiss is Hiss 2 at 15% (`lemon`: Pounce Up's and Tail Chase's lemon, Hide & Seek's woken cat), tape
  is the sticky thhp everywhere, Pounce Up's candle the fwoomp, every bell Toy jingle 8, and every Shake the swish back
  and forth (the universal pick). "Off a table" isn't one thing (a swipe in Pounce Up, a whoosh in Pawlinko, a crash in
  Knock It Off), so it's off the page and each game keeps its own. Still each game's own: a cat waking (a chirp or a
  mew; Yawn and snore, the object row's pick, plays nowhere yet), L-M-N-O-Pom's soft plop, Unravel's Undo blip.
- **The better sounds** (hiss, scratching, chirps, water, meow, big yawn, fabric rustle, crinkle; 2026-11-14) are in the
  games wherever those sounds were picked; the owner is to hear them on the listening page (Better sounds to hear).
- **Per-row volume and length:** `ADJ` in `games.js` holds the owner's own (cat settles: 200%, 130%; Shake: 90%,
  200%), and a recording takes its volume in `rec` (the lemon's hiss at a tenth, Twirl's swish at a fifth).
- **Testers:** the listening page can go to testers (shared from its Share menu); Send opens the site's feedback form
  with their picks in its last field (the link field) and their name in the contact field. The shared tap, put-down and not-allowed sounds (`tap`, `put`,
  `wrong`) are for the rest. Add them a shelf at a time, quick and action games first, each game's own sounds where the
  shared ones don't fit (the listening page can be extended for each shelf, so the owner picks as before).
- **On a phone:** the owner hears it all on an iPhone: the length (`LENGTH` in `games.js`, 55% since the sounds went on too long; the listening page's Length slider tries others), the loudness (`VOLUME` in `games.js`, .47, matching the
  listening page at the 59 the owner last used), and whether Pawlinko gets too busy with several things falling.
- **Toy Box: a fun sound while toys go round the track** (the owner, 2026-11-19). The basket tipped (Fabric grab 7)
  is at 30% now and the rolling ticks are gone, so nothing plays while toys roll. A music-box carousel waltz, a note a
  beat while toys are on the track, was tried on https://claude.ai/artifact/MvyMY1LTpCW5gvqH4Ljz7S (the owner's own)
  and put aside: not now (the owner, 2026-11-19). Find something else, or come back to it.
- **The Settings page's Every game Sound** sets the games on the front page; a beta game (Swap-a-Pom now) has only its
  menu's switch until it joins.

## Cross Stitch: a star cat

Cross Stitch (2026-11-06) went on the site with general cats for now (one of Purrfect Square's sitting cats beside the
title). Its samplers are mostly Gus, Peanut, Marmalade and Willow. Once the owner picks a star (or draws one), put
them beside the title and in `ARTWORK.md`, and perhaps on the gold-paw card.

## Play-testing notes, 2026-11-08: themes across the games

The owner's notes on games 1–42 (43–52 not yet looked at), grouped by theme. Checked against the plan approved on
2026-11-07 and the PRs that built it (rhymes-with-tree/catdoku#236 to #240), so nothing here quietly undoes them.
Items marked **Changes the 2026-11-07 plan** say where it differs; each says whether the owner has decided. The owner
will recheck this list, and add games 43–52, before any of it is built.

### Status line (every game)
- Goals as a fraction with a small icon: done through `G.tally` for every game counting "N of M": Tangle, Pounce,
  Copycat, Tunnel Run, Treat Time, Window Ledges, and (build .19) Cross Stitch, High Perch, If It Fits, Junk Drawer,
  Knit Pick, Kitten Caboodle, Laser Pointer, Open the Door!, Tail Chase, Toydoku, Mew Hue's lines and Bird Watch, each
  with an icon from its own board; wins and special lines stay in words. For the owner to look over on a phone.
- Tall boards: checked on 390 × 844 and 375 × 667. Tunnel Run's and Catdoku's biggest boards leave the status line well
  on screen; Bubbles' note line dips just under on a 390 × 844 phone, with its goal and time still showing.

### Symbols that read wrong
- Toy Box: done (build .22): what read wrong was the win screen, which showed empty baskets: the baskets a level
  empties along the way stayed on the floor behind the win card and Admire Laya. Now, once every toy is put away,
  they're carried off too, and Laya has the rug to herself.
- Up a Tree: done (build .21): the owner chose `dottie-14` (stretched out, tongue poking out) for the gold-paw card,
  in place of `dottie-12`; the plain win card keeps the random cat photo.

### Comfort settings, one place for every game (a Settings page; decided 2026-11-08)
- Done: `settings/`, with the five three-way rows, a section per game, All settings in every ☰ Menu and a link on the
  front page; timers hidden per game; Junk Drawer's Junk switch (more junk, grey once you start); Auto grade changed
  mid-puzzle waits for the next game. Wording of the rows settled (build .23): no line under a row; Timer (Show · By
  game · Hide), Action game speed (Regular · By game · Slower), Reduce visual clutter, Auto check and Auto Notes (On ·
  By game · Off), On or Show first; Timer's own switch lost its line too. Saved choices carried over
  (`catdoku.comfort.v2`). Next (owner, 2026-11-08): "Lose any words you can lose anywhere": the
  lines under switches and settings, walkthrough and card text, notes and labels, site-wide.

### Menu and Settings (every game)

### Win card and sharing
- Toy Box's Admire Laya shows `laya-9` on the rug. She isn't asleep, she's relaxing: the Admire line says so now
  (2026-11-08), so no new picture is needed.

### More to play
- Done 2026-11-08: Keyboard Cat's fully found starts come off the Starts strip, and its walkthrough teaches the real
  keyboard on a computer; Spelling String's cards look the word up; Fridge Magnets' Auto-Audit switch and Fill one
  helper (three a fridge, costing the gold paw); Up a Tree's ⌫ steps back down a perch (extra perches already grow
  past par, which only decides the gold paw, so nothing else was needed); If It Fits' Bugsy can lie on his back
  (`bugsy-1`), and every picture gets a turn; Tunnel Run's levels 11–16, turning only, 8 × 8 up to 13 × 13, with full
  screen from 9 × 9.
- Done 2026-11-08: Tunnel Run's page-shaped rugs, levels 17 (8 × 14) and 18 (10 × 18), on their side on a screen
  wider than tall; the game is W × H throughout, and share links and saves carry the shape.
- If It Fits: more cat shapes still welcome. Checked `cats/` on 2026-11-08 (build .22): no other whole lying-down
  Bowtie. `bowtie-6` is whole but lies facing you (Tunnel Run's), the rolling Bowtie in `bowtie-7` shares one picture
  with the tunnel, and `bowtie-4` is cut off at the right; `bowtie-8` and `bowtie-9` are faces. So Bowtie keeps
  `bowtie-2` until the owner adds a new picture or picks one of these.

### Questions still to answer
- Answered 2026-11-08 (build .20), for the owner to look over: Laser Pointer's cats never need the dot again once
  it's passed them, as a cat stays awake and only its first sighting counts for the order. Mirrors do, but only on
  the moving levels, 11–15, and there by design: every moving room has a mirror the dot meets twice that must be
  tipped between the two visits (Hint says when to wait; the walkthrough no longer says so, since 2026-11-27, as
  it's the players' to find). In levels 1–10 a mirror is set once; the dot sometimes bounces off both
  its faces, with the same slant both times. Checked by making 12 rooms a level through the page's own
  `makeRoom`: every moving room had such a mirror, and no still room did. README now says so for levels 1–10.

## Settings page: questions left from the grid redesign (2026-11-12)

The owner's grid for the new Settings page differed from the games in a few places; asked, not yet answered:
- Window Ledges' Show sets (on by default): the owner never asked for it and isn't sure about it. Keep or take out?
- The grid had "Other Settings" in the Every game row and "Check" on the Cat Logic shelf's row: left out until it's
  clear what they'd do.
- Auto grade (Catdoku, Toydoku, Fridge Magnets) is a heart among each game's own settings, not under Check, so the
  Every game Check never turns lives on; the grid had Catdoku's under Check.

## A sound for tape

The shared `tape` sound (a sticky thhp, in Wind Up, Pounce Up and Tail Chase) was made silent on 2026-11-17: the owner
hates it. Find something better (perhaps a recording in `sounds/`) and put it back in `games.js`.

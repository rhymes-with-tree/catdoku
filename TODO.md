# To do

Things to come back to, kept here so any chat can pick them up. Add an item when something is put aside; take it out
(in the same PR) once it's done. New game ideas are here too (section 6), with their long notes in `IDEAS.md`; work on
Apple's guidelines is in `HIG.md` ("Still to do").

The list is grouped by who moves next (reorganized 2026-12-04):
1. **Your calls:** waiting on the owner to play something or decide.
2. **Ready to build:** Claude can do these without waiting on anyone.
3. **Watch the numbers:** look again once GoatCounter has more weeks of data.
4. **Waiting on pictures:** waiting for the owner's drawings or photos.
5. **Later:** put aside on purpose, with what would bring each one back.
6. **New games:** every game idea still open, the owner's shortlist first.

When an item moves (the owner decides, say, and it becomes ready to build), move it to its new section. Finished work
is described in `README.md`, not here; git keeps the history.

## 1. Your calls

### The Retirement home

- [ ] **Around 2027-01-10, look again at the Retirement home** (`RETIRING` in `games.js`; Catwalk, Kitten Caboodle and
  Bird Watch moved in on 2026-12-13): in Pawprints, has anyone played them? Any that were played go back on their shelf
  (take them out of `RETIRING`); the owner decides whether the rest retire fully (out of `GAMES`, their pages kept or
  pointed at the front page).

### Betas: play them and say what's not there yet

Nine games are in beta (`BETA` in `games.js`). Each joins `GAMES` (with the date it joins) once it's ready, and its
Beta label and `noindex` line come out.

- [ ] **Moving Day** (in beta again since 2026-11-24 while it's reworked; README "Moving Day", simulated players in
  `tools/movingday/`). Getting ready to leave beta (the owner, 2026-12-13): sounds and the walkthrough are in; what's
  left below is the owner's call after playing. The owner and the tester play the rework and say what's not quite there yet. Open questions:
  - level 12 (the whole flat): a careless player wins only about 5% of rooms; more food if it feels unfair;
  - level 8: a label a cat wrote can be wrong with no way to tell, so it's more luck than skill; maybe a wrong one
    gives a hint (a crossed-out word);
  - the hallway (levels 1 and 2) may be too easy: a little energy there, or one level instead of two;
  - running out of room never loses a room. A player said so on 29 Nov ("there never was a challenge to find space").
    If it should be a real risk, later rooms need more kinds of thing so odd ones pile up;
  - the finished room could come to life before the win card (a rug unrolls, the cats curl up somewhere cosy);
    offered, not built;
  Tried and dropped: carrying from further away costing more; running out of room as a way to lose.
- [ ] **Case Clawsed** (in beta again since 2026-11-24): getting ready to leave beta (the owner, 2026-12-13): its sounds
  are in; what's left is the owner's play on a phone. The house (2026-11-30, from the owner's mock-up), on a phone.
  Does dragging feel right? Are the notes (28 pixels, too close together for 44-pixel tap areas) big enough to tap? Should the crime open full screen first and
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
  of where the ball would go from each spring, a faster replay of a go, or making Spring Toss ("New games") instead.
  Then tune the levels from the owner's play and how many goes and hints each level takes (it can't be lost, so the
  simulated-player calibration doesn't fit). Unused so far: the arc pose on the spring sheet. The cut springs
  (`boing/springs/`) show a faint light edge in Dark Mode; if it shows, cut them again from `springs-grey.webp`.
- [ ] **Yarn Golf** (in beta since 2026-12-07; README "Yarn Golf"): play a round on a phone and say what's not there yet.
  Open questions from the preview: does dragging back from anywhere feel right, or from the ball? Is showing the yarn's
  first roll (up to its first bounce) too much help? Is par and three before Lady Nimbus fetches it right? Are the
  courses about right (a careless player is 2 under on the Cottage, 3 over on the Town house, 10 over on the Manor;
  Manor's Rug, Springs and Whole house are the hardest)? Ideas offered: things that move (a cat flap, a rocking chair).
- [ ] **L-M-N-O-Pom's Swap mode** (Swap-a-Pom, in beta from 2026-11-13 until it joined L-M-N-O-Pom on 2026-12-06): the owner (2026-11-22) found it wild: people take a while to find a
  swap, then the game finds lots of words at once and cascades. Rethink the pace (fewer chain reactions, or none, so
  the words are the player's own). Then tune the goals from the owner's play (the simulated players never swap without
  making a word, which the rules now allow), and re-run the ladder calibration. On a phone: is the soft purr too loud
  or too quiet (`purring.base`), and should Moonpie tremble a little while it's on (offered)?
- [ ] **Lucky 9** (in beta since 2026-12-12; README "Lucky 9"; Willow picked at random as its star; built from the owner's screenshot of a number pair-clearing puzzle, then reworked with the owner the same day: a 9 clears on its own, emptied rows and columns close up, Spotlight and Colours switches): play it. Are the eight levels (rows and Adds; level 8 has no Adds) too easy or hard (the plain player left 81% of Adds unused at level 1, and finishes only half of undealt level-8 piles), is Add (copying what's left) fun, should a score or coins come back, and are 29 to 37 pixel tiles big enough to tap?
- [ ] **Paw-ball** (in beta since 2026-12-13; README "Paw-ball"; Rayla its star, the owner's call, with Ezer the other choice once his pictures are in): play it. Do the paws feel right (speed, how far up they go, tapping the halves of the table on a phone), is the table too plain or too busy, and are the targets right (1,000 to 6,000 points, set by a plain player that never aims)? Ideas: ramps, multiball, a nudge, a second table. Then it joins `GAMES`.
- [ ] **Scent Trail** (in beta since 2026-12-13; README "Scent Trail"; Higgins picked at random as his star): play it. Are the trails fair (some words join through senses people may not know, like FAST and OBSCENE, or REGULAR and SOLDIER: should rarer senses be left out, or is tapping a word for its meaning enough), is the level shape right (par 2 to 6, 8 to 18 words to choose from), and should over par count as a slip? Ideas: pairs of same-meaning words as a second mode. Then it joins `GAMES`.
- [ ] **Wild Country** (in beta since 2026-12-13; README "Wild Country"; Willow picked at random as her star): play it. Is naming the countries (from a list with neighbours mixed in, since 2026-12-13) the right amount of challenge, and how many wrong names should there be? Are three wrong names the right line for a slip, and are the ranges right? They're the IUCN's maps as best known, checked against GBIF; an IUCN Red List API key (a network secret for `api.iucnredlist.org`) would let a session check them country by country. Ideas: Odd One Out rounds, a world level with several cats. Then it joins `GAMES`.
- [ ] **Kaleidocat** (in beta since 2026-12-13; README "Kaleidocat"; Marmalade picked at random as its star): play it. Are the colours easy to tell apart (especially green from teal, and the deep blue), is turning only clockwise right (or should there be a way back), and is the level shape right (2 to 6 panes)? Ideas: panes that flip as well as turn. Then it joins `GAMES`.
- [ ] **Claw Marks** (in beta since 2026-12-13; README "Claw Marks"; Ferguson picked at random as its star): play it. Do the fold pictures read well on a phone (dashed line, arrow, darker paper where it's thicker), is checking once every hole is marked right (or should there be an Unfold button), and is the level shape right? Ideas: diagonal folds, or the other way round (fold it so the claws make these holes). Then it joins `GAMES`.
- [ ] **Cushion Stack** (in beta since 2026-12-13; README "Cushion Stack"; Pinecone its star, the owner's call): play it. Is the level shape right (4 to 8 cushions, then 4 to 7 with patterned sides from level 6), is par too strict for the gold paw on the bigger stacks, and does the flip read well on a phone? Then it joins `GAMES`.
- [ ] **Morning Stretch** (in beta since 2026-12-11; README "Morning Stretch"; Gus picked at random as its star): play a few levels online (clues come from Wiktionary). Do the clues read well, is the level shape right (3 to 6 words, the new letter marked on levels 1 to 4, rarer words from 5 to 8), and is the tray big enough to tap? Ideas: a free second clue as a hint, a Daily mode. Then it joins `GAMES`.
- [ ] **Pawstcards** (in beta since 2026-11-11, 60 countries): see whether the easier start of 2026-12-01 (Pick, three
  untimed warm-ups of the 20 most famous places, wrong names from other continents) and the postcards picked again for
  things people have heard of (2026-12-07, after "way, way, way too hard") are enough, or too much. The
  owner's calls still open:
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
- [ ] **Tail Chase:** few play it (12 starts in November, 45th of 63). Replace it with Number Snake ("New games"), or
  add that as a mode?
- [ ] **Cat Burglar: more paintings.** Another of the owner's chats has 100+ more for the owner to look over and add.

## 2. Ready to build

- [ ] **Hints: do they explain?** (the owner, 2026-11-24). Every game's Hint should point at a step that can be worked
  out from the board as it stands and say why in the game's own terms, giving the answer only when pressed again (the
  model is Open the Door!'s `nextStep`). Gone through on 2026-12-04; High Perch, Catdoku, Treat Time and Catwalk were done then, Toydoku, Patches and Sunbeams on 2026-12-10, and Yarn, Unravel, Night Light, Day Light and
  Laser Pointer say why their step is the one (Yarn's in about three hints in four; the rest of the time it shows
  the next square without a reason). Where the
  rest stand:
  - **Explain already:** Open the Door!, Window Ledges, Fair Play (a square its whole row or column settles, or one
    where the other toy would leave a row or column no way to finish, since 2026-12-10; past that, about one 10 × 10
    or 12 × 12 box in 15, the first press says nothing can be worked out and costs nothing), Toydoku (to its second tier; past that, on levels
    8 to 11, it can still fall back on "the fewest toys"), Patches (two patches sharing a seam with the same two
    fabrics left, or a fabric that would leave a patch near it with none; past that, now and then on the biggest quilts,
    it can still fall back on "the fewest"), Sunbeams (a cat with one way, a square only one cat can reach, squares
    a cat always covers, or a way that would leave a cat no room; past that, now and then on the bigger floors, "the
    fewest ways"), Scratch That, Cross Stitch,
    Zoomies, Tape Trap, Case Clawsed, Fridge Magnets, Purrfect Square, Meowbile, Twirl (a ribbon that's free), Hide & Seek (a number with all its cats
    found, two numbers' boxes one inside the other, or every cat placed; 2026-12-11).
  - **Only reveal, in logic puzzles:** Tunnel Run, Cat Shuffle, Knock It Off, Bed Hog, If It Fits and Cat Pile (the
    solver's next move: for the sliding and packing puzzles that may be right, as the why is the whole plan).
  - **Revealing is the point** (word, memory, luck and action games): Kitten Caboodle, Fish Bones (the letter a place wants, then the swap, as in
    Waffle), Knit Pick, Junk Drawer,
    Spelling String, Up a Tree, Catlas, Pawstcards, Cat Burglar, Copycat, Pounce on Three, Swap-a-Pom, Pick of the
    Pile, Kit-Ten, Pawlinko, Boing!, Yarn Golf, Shelf Life, Pawlette, Mew Hue, Toe Beans, Tangle, Cat Mat, Under the Blanket.
- [ ] **Catlas: Safari's AutoFill Contact bar** above the keyboard in Type answers: **check on an iPhone.** Since
  2026-12-05 the answer box is an editable line of text (`contenteditable`), not an input, which Safari doesn't fill
  in. Tried before (the bar still showed, 2026-11-02): `autocomplete="off"` on the box and form, a new placeholder and
  name, `type="search"`. If it's gone, take this out; if the keyboard or typing feels wrong now, say how.
- [ ] **Calibrate level ladders with a simulated player**, as Mew Hue's were (the new-game skill, "Calibrating
  difficulty"):
  - Toy Box: measured 2026-12-05 (README): 22 to 27 reordered easiest first, and the track's drop to 7 moved from 13
    to 15. Still to look at: picture baskets (level 27) are nearly impossible for a plain player (0 to 2%, 8% with
    one picture basket), and 14 to 15 is still a jump of about 20 points;
  - L-M-N-O-Pom's Swap mode (was Swap-a-Pom): once the owner has played it (under "Your calls").
- [ ] **Knock It Off past level 23** (the owner's picks, 2026-11-15), one new thing a level: the spray bottle is level
  21, the lazy Susan 22 and the robot vacuum 23 (all 2026-12-05). Still being considered: the tray (it carries what's on it). Not picked: the puddle, laundry basket,
  sleeping dog, stack of cups, the human coming home. (Ezer as a second cat is under "Waiting on pictures".)
- [ ] **Pawstcards' build work:** more places in batches, until it has as many of Catlas's 245 as have good postcards
  (`tools/pawstcards/NOTES.md`; picked on Fable when it's available, on Opus when it isn't), the Easy list first; then Easy, Medium and Hard
  trips from Catlas's lists, with Catlas's nearer and look-alike wrong names on Medium and Hard; then the rest of the
  new-game skill's port (README section, front-page icon with `tools/make-icons.py`, its Answer setting on the
  Settings page, an interactive walkthrough step, the full test list).
- [ ] **Lose any words you can lose, site-wide** (the owner, 2026-11-08): the lines under switches and settings,
  walkthrough and card text, notes and labels. Lines under switches only show where a switch costs a life or the gold paw. Cat Math
  went first as a sample (2026-12-05: win, restart, hint and moving-down lines); the other shelves once the owner has
  looked at it.
- [ ] **Shelves:** a colour-games shelf only if the colour games crowd a shelf (Cat Mat on Curious Cat; Shelf Life,
  Pawlette and Mew Hue on Kitten Play). Cat Spells stays one shelf (the owner's call).

### New things for games already on the site (the owner's puzzle-app screenshots, 2026-12-01)

Not asked for yet; pick one when there's room. New games from the same screenshots are under "New games".
- **Meowbile: hang them up:** a second mode, a handful of toys of known weight to hang until every rod is level.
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

- [ ] **Pangur and Fitz**: they now sit beside Cat Burglar's and Pawlette's titles; still to do: gold-paw cards, taglines, front-page icons, and re-cutting the poses left out (`ARTWORK.md`).
- [ ] **Ezer** as Knock It Off's second cat (the owner, 2026-11-21): he likes to play on beds, so perhaps a bed to
  knock things off.
- [ ] **Ezer** stars in Warm Spot (the owner, 2026-12-06; Ezer or Eezer, to check): swap him in for Smudge (`c14-30`,
  `STAR` and the words in `warmspot/index.html`) beside the title, on the gold blanket and on the gold-paw card.
- [ ] **Crow** stars in Crow's Drawers ("New games"); add Crow's poses to `ARTWORK.md` when they come.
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

## 6. New games

Every game idea still open, so this one list holds everything to come. A new game is made only when the owner asks
for it; nothing here is a request until then. `IDEAS.md` keeps the long notes on each idea (what it's close to, themes
talked about, the art it could use) and the games already built or ruled out. When the owner asks for a game, use the
new-game skill and take its line out of here in the same PR (and set its `IDEAS.md` row to Built). When the owner
wants an idea, put it on the shortlist without asking; a new idea gets a line here and a row in `IDEAS.md`.

### Shortlist: the ones the owner most wants

Each has its cat theme picked, so the new-game skill can start from it. The star cats aren't picked: ask about the cat
when the game is made. In the build order the owner agreed on 2026-11-02 (games reusing code or art first; shelves
taking turns so the New badge doesn't show one shelf twice in a row; new physics or new data last). It's a plan, not
a request, and it can bend round which new cats are drawn.

1. [ ] **Cat Flap** (Fliptogram, Cat Spells): every letter is paired with another; flip the tiles, each a little cat
   flap swinging to its partner letter, until every row spells a word, in few flips. The puzzle maker has to pair the
   letters so every row can spell a word.
2. [ ] **Special Delivery** (Curious Cat): the cat carries each gift to the right person's shoes by the shortest
   route, avoiding the dog. The rules for gifts, routes and dog still need working out.

Shortlisted, not yet in the order:
- [ ] **Crow's Drawers** (a working name; hot and cold, Cat Logic): Crow, the shop cat at a witch's supply shop (The
  Raven's Wing, which wants the game to name and link it), hid things overnight; open apothecary drawers one at a
  time, dowsing with a pendulum that swings harder the nearer you are, in as few drawers as you can. Waits on Crow's
  pictures ("Waiting on pictures").
- [ ] **Number Crossword** (Cat Math): number tiles into the gaps of a grid of sums until every line is true. Theme
  not picked: perhaps number magnets on Fridge Magnets' fridge.
- [ ] **Pile of Cat Toys** (a working name; pick-up sticks, Curious Cat): wands, pipe cleaners and straws tipped out
  of the toy basket; take off one with nothing on it, until the heap's gone.
- [ ] **Moonpurrs** (rhythm game, On the Prowl): Moonpie hops cloud to cloud in dreamland in time with her purr,
  gathering purrs, until it sputters into snores.
- [ ] **Find the Twins** (Dobble, Spot It; Kitten Play): bowls of toys; find the two that match.

### Other ideas, by shelf

A cat theme is noted where one is picked.
- **Cat Logic:** Tents (a bed beside each cushion, never touching: Cat Nap), Mosaic (muddy paw prints counted round
  each number: Paw Prints), Dominosa, Fillomino, Galaxies, Magnets, Palisade, Range, Hitori, Slant, Undead (needs
  monster and mirror art), Keep the Lights On (flip switches till the bulb lights; theme not picked).
- **Cat Math:** Box Fort (count the stacked boxes, hidden ones too; the owner isn't sure).
- **Cat Trails:** Cat-stellations (join stars into a cat constellation, with a zen mode to name and share your own),
  Flow-style paths, Slitherlink, Masyu, Tracks.
- **Cat Spells:** 7 Little Words (Nine Lives: nine clues, one per life), Word Blast (letter blocks from a tray: Snow
  Day), PlayFour!, Hex words (Lexigo and Hex 10 as two ways to play), Anagram, Letter Boxed, Word Be-Gone,
  meaning-guessing (Contexto; needs a big word-meaning file).
- **Curious Cat:** Purrpetual Motion (a chain-reaction sandbox of everything the site has drawn), Inertia, Cube, Peg
  solitaire, Solitaire and FreeCell, Cross the River.
- **Kitten Play:** Same Game, tile match (Triple Tile), Kolori-style pairing.
- **On the Prowl:** Spring Toss (toss a spring and it boings about the room; offered for Boing!), Number Snake and
  Stepping Stones (eat multiples or hop on primes; offered for Tail Chase), Fruit Ninja- and Angry Birds-style, a
  music-making game.

### Saved for later

- **For games already on the site:** more medium-sized cats and bigger sunbeams in Sunbeams, zoom in Hide & Seek, and
  sound to replace the buzzing and purring that were taken out.
- **Art:** the coil-spring sheets (`toys/sheets/springs.webp`, and the cleaner `springs-grey.webp` to tint; README's
  Toy library), for any game that wants bouncy springs.
- **Effects:** Pawlette's old catnip haze, a soft breathing glow in the last colour made (the owner has something in
  mind for it).
- **Names:** kindle (a group of kittens) and clowder (a group of cats), the owner's favourites, and Kaleidocat.

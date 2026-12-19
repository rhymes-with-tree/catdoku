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

## High priority

- [ ] **Show, don't tell** (the owner, 2026-12-13: high priority): the rules plan,
  https://claude.ai/artifact/RgD36222RENGcSR76JhuV6 (a Claude Doc, read with the Docs tools). Every game teaches its
  rules on a practice board: the smallest board that still holds the rule, set up so the right move is the only move;
  one glow at a time, the next only after the glowing move; the board itself teaches (a line lights, a cat wakes); a
  rule about what can't happen gets a deliberate wrong move that shakes, flashes red and undoes itself; words only as a
  goal label of a few words; each new piece glows the first time it shows up; it ends with the game's own win effect.
  The Doc has a row for every game, shelf by shelf. Go through it a shelf at a time.
  **Done so far (2026-12-15):** Cat Logic (all, Case Clawsed too: its two practice cases are made by hand, the second keeping a cat and toy together in a spare room by tapping, not dragging the pair): Catdoku, Toydoku, Patches, High Perch, Hide & Seek, Scratch That, Sunbeams, Fair Play, Cross Stitch; and all of Cat Trails (Laser Pointer, Tangle, Tunnel Run, Unravel, Yarn, Zoomies); and all of Cat Spells (Fish Bones, Fridge Magnets, Keyboard Cat, Knit Pick, and L-M-N-O-Pom's Drop, Fit, Swap and Trace, Spelling String, Up a Tree); and all of Cat Math but none of it checked at iPhone SE size: Open the Door!, Purrfect Square, Toe Beans, Treat Time, Meowbile, Window Ledges. The pattern: swap a practice game into the page's own
  `game` for the walkthrough and put the player's back afterwards (`practiceOn` stops saving, grading and counting),
  every step a `try` step lighting the only move, a deliberate wrong move with `try.tone: "bad"` and `try.after` (shake,
  red mark; the step's `leave` undoes it), the win effect as the last step (`try.wait` holds it), and `say: ""` for a
  glow with no words. Cat Trails left out, for now: Tunnel Run's two visuals (an end facing the edge stays grey; the bed wiggles and stays put), and Yarn's faint dotted path. Laser Pointer's later tips: the moving-laser tip is "Tip the mirrors before the laser arrives." and the numbered-cats tip is gone (the owner, 2026-12-15). Tangle's practice mat has 4 balls (a crossing needs two strands), and Yarn's and Zoomies' are 2 × 2 (their boards are square). Only the labels the owner approved in the Doc's tables stay: no tool tips (Hint, Notes, Bookmark…) and no other wording (the owner, 2026-12-14). See `catdoku/index.html`'s "how to play". Cat Spells left out: Fish Bones' gold-and-grey bone visual. The L-M-N-O-Pom later lessons: only "Fluffball is a wild card!" (Drop, Fit, Swap) and Swap's level-4 "Five letters? Fluffball!" stay; the pompoms-already-down, gold and brick lines were deleted (the owner, 2026-12-15). Swap's practice tray is a 7 × 7 tray with just C, T and A on it; Spelling String's and Up a Tree's practice boards are made at level 0 / by hand. All of Curious Cat: Bed Hog, Cat Mat, Day Light, If It Fits, Knock It Off, Night Light, Pick of the Pile, Purrmutation (Slide, Shift and Turn), Toy Box, Twirl and Warm Spot. Curious Cat left out, for now: the Doc's wrong-move visuals for Pick of the Pile (a blocked block wiggles), Twirl (a blocked ribbon bumps and slides back) and Warm Spot (a cat dragged across its width wiggles; lavender cats). Warm Spot's practice star is still Smudge under the label "Get Ezer to the warm spot", as Ezer's poses aren't cut. If It Fits' practice box is the real puzzle with five pieces already in (turn one, drag two); Toy Box's is one kind of toy in two baskets, so the small basket's toys fill the other; Day Light and Night Light are rows of three, all dark, one tap. All of Kitten Play (9) and On the Prowl (5) and Up for adoption (Boing!, Claw Marks, Cushion Stack, Kaleidocat, Lucky 9, Morning Stretch, Moving Day, Paw-ball, Scent Trail, Tape Trap, Under the Blanket, Wild Country, Yarn Golf, Pawstcards) and the Retirement home (Bird Watch, Catwalk, Kitten Caboodle). Left out of those, for now: Wind Up's red-flash stack, Tail Chase's yarn flash, Cat Pile's "one square short" cushion, Cat Burglar's wiggle, Bubbles' second-board details, Mew Hue's per-level `LEVELS[n].intro` steps, Pounce on Three's `SPECIAL_SAYS` tips, Boing!'s and Yarn Golf's `meet()` "New: …" tips and Mew Hue's intros (wording the owner hasn't approved; to cut or approve), Paw-ball's Launch step, Catwalk's "a catwalk across another flashes red and lifts off" visual (its practice tower has only two perches), Moving Day's leftover empty box on the practice floor, Tape Trap's second board (a demonstration that can't be solved), and Under the Blanket's old toy and explanatory steps (gone). Practice boards at the real fixed size where the game has only one (Cat Pile 9 × 9, Pounce on Three 8 × 8, Mew Hue 5 × 5, Catlas: any drag of the map); Wild Country's practice is one country (Spain) via a temporary range. Pawstcards' practice (one postcard, France) was the last, built 2026-12-15: every shelf now has its practice boards, so what's left of this item is the "left out" list above, to check at iPhone SE size, and the owner's OK on the words and visuals marked there.
  Ezer (the owner's name for the cat on `cats/sheets/ezer-sheet.webp`, 2026-12-14): the pose sheet isn't cut yet; **send a transparent copy** and the poses get cut, then Warm Spot's star can be Ezer. Still to look at on
  a phone: Hide & Seek's practice floor sideways, and Sunbeams' and Patches' at iPhone SE size.

## 1. Your calls

### The Retirement home

- [ ] **Around 2027-01-10, look again at the Retirement home** (`RETIRING` in `games.js`; Catwalk, Kitten Caboodle,
  Bird Watch and Tail Chase moved in on 2026-12-13): in Pawprints, has anyone played them? Any that were played go back on their shelf
  (take them out of `RETIRING`); the owner decides whether the rest retire fully (out of `GAMES`, their pages kept or
  pointed at the front page).

### Betas: play them and say what's not there yet

- [ ] **The 2026-12-13 betas** (Lucky 9, Paw-ball, Scent Trail, Wild Country, Kaleidocat, Claw Marks, Cushion Stack,
  Morning Stretch): the owner played them and they look good (2026-12-13). Still the owner's: when each moves out of
  beta into `GAMES`. Cushion Stack's win card asks which way players expected a tap to flip; the answers are in
  Pawprints' Beta answers (if many expected the other way, think about a switch or turning it round).
  **Sound first (the owner, 2026-12-17): none of them goes live without its own sounds.** So far they have only the
  shared ones (a tap, the win, sometimes "wrong" or "put"); Lucky 9 also has its own clear. Each needs sounds for its
  own moves (a flip of cushions, a pane turning, a fold and a claw, a paw-ball bounce, a sniff along the trail, a
  stretch) before it moves into `GAMES`.

### Games on the site: play the new levels


- [ ] **Pounce Up's "don't knock anything over" round** (level 3, the owner found it impossible, 2026-12-14): made kinder on 2026-12-15 without playtesting (things on three shelves in ten, not six, only on shelves 90 wide or more, and she must land within 20 of one to swat it, not 26). Play it; if it still feels impossible, the next step is making the first knock a fright (a wobble) rather than the end.

- [ ] **Toy Box levels 22 to 27** (built 2026-11-15; README "Toy Box"). Level 23's picture baskets sometimes take a few
  seconds to deal, hidden by dealing the next level ahead.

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

- [ ] **Cat Burglar: more paintings.** Another of the owner's chats has 100+ more for the owner to look over and add.

### Last on the list (the owner, 2026-12-14)

- [ ] **Pawstcards** (in beta since 2026-11-11, 60 countries): see whether the easier start of 2026-12-01 (Pick, three
  untimed warm-ups of the 20 most famous places, wrong names from other continents) and the postcards picked again for
  things people have heard of (2026-12-07, after "way, way, way too hard") are enough, or too much. The
  owner's calls still open:
  - 5 postcards a place, 20 a trip for the gold paw, and whether the first hint shows the region on the postmark.
  Its build work is under "Ready to build".

## 2. Ready to build

The owner (2026-12-13): do all of it; Pawstcards' build work last.

- [ ] **Claw Marks' diagonal levels 10 to 12** (built 2026-12-15 from the owner's 2026-12-13 wish, not yet played by the owner): fold corner to corner (10 on 4 × 4, 11 on 8 × 8), and 12 folds the triangle again along its middle. A square on the fold counts as one layer (its two halves as one), and since 2026-12-17 (the owner: a solid diagonal line, not stairs) the folded paper is drawn as a true triangle, the squares on the fold cut in half along it. Play them again: does the picture of the fold make the layers clear?
- [ ] **Under the Bed** (the owner, 2026-12-14: yes, rebuild Under the Blanket this way; it's in beta since 2026-11-16):
  roll a ball under the bed where sleepy cats lie still: a cat grabs the ball if it rolls into her and bats it away if
  it passes close by. Art: cats curled up in beds, baskets and boxes (`ferguson-basket`, `rayla-basket`, `peanut-7`,
  `willow-kitten-6` and `-7`, `bowtie-7`, `bowtie-tunnel`, `kitten-6`, `marmalade-kitten-6`), and the 32 round toy
  balls in `toys/`. Make the first levels easy to learn (the old ones weren't).
  Paw flicks (the owner asked what one would look like, 2026-12-17): in the preview, once the bed's off, each cat
  that turns or bats a ball flicks a pink paw at it as its line is drawn. Not while playing: it would give the cat away.
- [ ] **Cushion Stack: twins and two stacks** (the owner, 2026-12-14). Levels 10 and 11 (bigger stacks) and 12 to 15 (Pinecone naps, match a picture, all one width, par or nothing) are built. Still to build: twin cushions (two the same size, one stripe up, one down) as part of a pattern, and two stacks that work together (a blanket bridging both at the same height, and swapping cushions between them). Both change the rules and the solver, so settle the design first.
- [ ] **The 2026-12-15 rule levels** (Cushion Stack 12–15, Claw Marks 13–17, Kaleidocat 13–16; not yet all played by the owner): play them, and check the message-line wording, which is new and not yet approved. Kaleidocat's are seen (the owner, 2026-12-17): the smoky pane is now called a shadow, and Fitz's shadow over the nap spot was dropped as the same idea. The cushions' number colours are the owner's own rule: every game colours its numbered things the same way (`G.numbers`). Also: is level 14's all-one-width stack fair to colour-blind players (in Style 1, lavender and periwinkle are close), is the little picture big enough, and does the walkthrough need a step for any of the new rules?
- [ ] **Yarn Golf looks blah** (the owner, 2026-12-14; it plays fine): give the courses more life (rooms that look like
  rooms, the cats, the yarn). Ideas offered before: things that move (a cat flap, a rocking chair).
- [ ] **Case Clawsed: more** (the owner likes it, 2026-12-14): its own pictures for a case (the knocked-over mug,
  `c17-11` or `gus-7`; cats peeking round a corner, `c16-14`, `c19-21`, `c20-8`, `fred-6`) and more kinds of case (a
  time of day as a third thing). Cats who saw each other are level 7, nosy neighbours (2026-12-19, with a peeking cat on
  its story card): play it.
- [ ] **Moving Day's cards' questions** (flat12, crossed, hall1, room7) say whether the 2026-12-13 changes land:
  read the answers in Pawprints. (The room coming to life before the win card is built, 2026-12-19.)
- [ ] **Pangur and Fitz: what's left** (2026-12-15): their front-page icons now have them (Cat Burglar's hiding cat is Pangur's face; Fitz peeks into Kaleidocat's and Pawlette's), Fitz sits on Pawlette's gold-paw card (`fitz-3`) and Kaleidocat's has `fitz-12`, and since 2026-12-17 (the owner: yes) Pangur stands beside the caught cat on Cat Burglar's gold-paw card (`pangur-4`). The poses left out as badly cut still need re-cutting or a transparent copy.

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
  Settings page, the full test list; its interactive walkthrough was built 2026-12-15). Not done in the 2026-12-15 stretch: it needs Wikipedia and the Fable or Opus models for the postcards, which Sonnet shouldn't pick.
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

From GoatCounter in Pawprints (the dashboard skill). The owner (2026-12-13): pull fresh numbers for each item (it needs
the GoatCounter key, which the dashboard's sessions have). Most counts here are to 2026-11-23, and the samples are small, so
they're signs, not rates. Look again with a few more weeks of data; update the numbers or take the item out.

- [ ] **Tape Trap, Boing! and L-M-N-O-Pom's Swap mode** (the owner, 2026-12-14): wait and see how they do. Tape Trap and
  Boing! in beta (both "not fun yet", 2026-11-22); the Swap mode's pace (the owner found it wild) only if anyone plays it.
  The old notes:
  - **Tape Trap** (in beta since 2026-11-20): it isn't fun yet (the owner, 2026-11-22). Find what would make it fun.
  - **Boing!** (in beta since 2026-11-20): it isn't fun yet (the owner, 2026-11-22). Ideas offered: a faint preview
    of where the ball would go from each spring, a faster replay of a go, or making Spring Toss ("New games") instead.
    Then tune the levels from the owner's play and how many goes and hints each level takes (it can't be lost, so the
    simulated-player calibration doesn't fit). Unused so far: the arc pose on the spring sheet. The cut springs
    (`boing/springs/`) show a faint light edge in Dark Mode; if it shows, cut them again from `springs-grey.webp`.
  - **L-M-N-O-Pom's Swap mode** (Swap-a-Pom, in beta from 2026-11-13 until it joined L-M-N-O-Pom on 2026-12-06): the owner (2026-11-22) found it wild: people take a while to find a
    swap, then the game finds lots of words at once and cascades. Rethink the pace (fewer chain reactions, or none, so
    the words are the player's own). Then tune the goals from the owner's play (the simulated players never swap without
    making a word, which the rules now allow), and re-run the ladder calibration. On a phone: is the soft purr too loud
    or too quiet (`purring.base`), and should Moonpie tremble a little while it's on (offered)?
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

- [ ] **Ezer** (spelling confirmed, 2026-12-14): his sheet of 16 poses came on 2026-12-14 (`cats/sheets/ezer-sheet.webp`, uncut: dark background, so ask the owner for a transparent copy before cutting). Then: Knock It Off's second
  cat (the owner, 2026-11-21: he likes to play on beds, so perhaps a bed to knock things off), and Warm Spot's star.
- [ ] **Ezer** stars in Warm Spot (the owner, 2026-12-06): swap him in for Smudge (`c14-30`,
  `STAR` and the words in `warmspot/index.html`) beside the title, on the gold blanket and on the gold-paw card.
- [ ] **Crow** stars in Crow's Drawers ("New games"); add Crow's poses to `ARTWORK.md` when they come.
- [ ] **A star for Cross Stitch:** the owner picks one (or draws one); its samplers are mostly Gus, Peanut, Marmalade
  and Willow. Put them beside the title, in `ARTWORK.md`, and perhaps on the gold-paw card.
- [ ] **A star for Zoomies.** (Bed Hog's is Lady Nimbus, 2026-12-17.) Zoomies' brown tabby (`c19-31`, `c20-6`,
  `c19-13`, `c20-26`) is lean, but it's drawn in Higgins's colours and `c20-…` came on Higgins's sheet: the owner to
  say whether it's Higgins, another named cat or a new one. Unused sheets that could become one (2026-11-22): the
  black-and-white cat with a blue collar (`c17-…`, about 15 pictures in no game) and the grey tabby (`c20-…`).
- [ ] **If It Fits:** more cat shapes welcome. No other whole lying-down Bowtie in `cats/` (checked 2026-11-08), so
  Bowtie keeps `bowtie-2` until there's a new picture.

## 5. Later

- [ ] **The old address:** the owner (2026-12-13) asks whether anyone still visits `rhymes-with-tree.github.io/catdoku/`
  (in Pawprints: GoatCounter's referrers from that host, since the old pages send people straight on). Once all the
  testers have moved to lapcatpuzzles.com (a few weeks from 2026-11-17), make the repository private, which turns GitHub Pages off and stops the old address for good. Until then keep it public.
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
- [ ] **Purrpetual Motion** (a Rube Goldberg machine, Curious Cat; the owner, 2026-12-14: "I'm most interested in
  Purrpetual Motion"): a chain-reaction sandbox of everything the site has drawn.

### Other ideas, by shelf

Gone over with the owner on 2026-12-14 (dropped ones are marked No in `IDEAS.md`). The owner: "a lot of the logic ones
seem redundant." A cat theme is noted where one is picked.
- **Cat Logic:** Tents (a bed beside each cushion, never touching: Cat Nap), Mosaic (muddy paw prints counted round
  each number: Paw Prints), Dominosa, Fillomino, Galaxies, Magnets, Palisade, Range, Hitori, Slant, Keep the Lights On
  (flip switches till the bulb lights; theme not picked).
- **Cat Trails:** Cat-stellations (join stars into a cat constellation; the owner: "fun as an idea but in practice
  kind of nonsense and I'm not sure how that happens"), Slitherlink, Masyu, Tracks.
- **Cat Spells:** 7 Little Words (Nine Lives: nine clues, one per life), PlayFour!, Hex words (Lexigo and Hex 10 as two
  ways to play), Letter Boxed, Word Be-Gone.
- **Curious Cat:** Inertia (the owner: "the cat could be on a roomba"), Cube, Peg solitaire, Solitaire and FreeCell,
  Cross the River, and a Jenga or Don't Break the Ice style game (new, in place of Box Fort; theme not picked).
- **Kitten Play:** Same Game, tile match (Toy Drawer).
- **On the Prowl:** Fruit Ninja- and Angry Birds-style, and music: no purring rhythm game worked out yet, but "a cat
  walking across a piano/guess the notes game seems fun" (the owner).

### Saved for later

- **For games already on the site:** more medium-sized cats and bigger sunbeams in Sunbeams, zoom in Hide & Seek, and
  sound to replace the buzzing and purring that were taken out.
- **Art:** the coil-spring sheets (`toys/sheets/springs.webp`, and the cleaner `springs-grey.webp` to tint; README's
  Toy library), for any game that wants bouncy springs.
- **Effects:** Pawlette's old catnip haze, a soft breathing glow in the last colour made (the owner has something in
  mind for it).
- **Names:** kindle (a group of kittens) and clowder (a group of cats), the owner's favourites, and Kaleidocat.

/* Shared helpers for the Catdoku family of games: links between games,
   saved progress, background puzzle building, and the win card. */
const G = (() => {
  // What's new (whatsNew, below): anything saved on this device before this page loaded means they've played before.
  const NEWS = "catdoku.news.v3";
  const RETURNING = (() => { try { for (let i = 0; i < localStorage.length; i++) if (localStorage.key(i) !== NEWS) return true; } catch (e) {} return false; })();
  // Every game: name, folder, one line about it, its colour in the games menu, its shelf (see GROUPS),
  // words to find it by in search (the puzzle it's based on and what it's like), and for games added from
  // 2026-10-18 on, the date it was added (so the daily challenge gives it a few days first; see daily).
  const GAMES = [
    ["Catdoku", "catdoku", "Help Higgins give every cat its own territory", "#BD5538", "logic", "queens star battle"],
    ["Yarn", "yarn", "Lead one strand through every ball", "#E16A4A", "lines", "zip path"],
    ["Patches", "patches", "Sew a four-fabric quilt", "#73A7AE", "logic", "map four colour color quilt"],
    ["Sunbeams", "sunbeams", "Every cat gets a warm spot", "#ECA818", "logic", "shikaku rectangles"],
    ["Toy Box", "toybox", "Help Laya put every toy back in its basket", "#B3B94B", "teasers", "sort ball sort"],
    ["Pounce on Three", "pounce", "Line up three of a kind for Crunch to pounce on", "#6AA673", "quick", "match 3 match-3 three in a row"],
    ["Twirl", "twirl", "Clear every ribbon off the mat so Bugsy can nap", "#B94588", "teasers", "ribbons unblock"],
    ["Toe Beans", "toebeans", "Make the number on the big pad", "#DD9DAD", "numbers", "countdown 24 sums arithmetic maths math"],
    ["Knock It Off", "knockitoff", "Help Fred push everything off the table", "#7885BA", "teasers", "push sokoban table"],
    ["Hide & Seek", "hideseek", "Find Jan Brady and friends hiding in the boxes", "#C9A26B", "logic", "minesweeper mines boxes"],
    ["Pawlette", "pawlette", "Mix paint to dye the yarn", "#9874CA", "quick", "colour color mixing paint mix to order match colourway colorway dye yarn skein"],
    ["Tangle", "tangle", "Untangle the yarn the cat got into", "#3C8681", "lines", "untangle planarity knots"],
    ["Catwalk", "catwalk", "Link the perches of a giant cat tower", "#A98663", "lines", "bridges hashi"],
    ["Fair Play", "tango", "Share two toys out fairly", "#B94588", "logic", "tango binary takuzu unruly"],
    ["Bubbles", "bubbles", "Bat bubbles up and pop three of a kind", "#5FA0C8", "quick", "bubble shooter pop"],
    ["Open the Door!", "opendoor", "Solve the puzzle so the cat can get through!", "#4E577D", "numbers", "kenken calcudoku keen sums sudoku"],
    ["Tunnel Run", "tunnelrun", "Assemble the tunnels for Bowtie to run through", "#7E63B8", "lines", "net pipes netslide"],
    ["Copycat", "copycat", "Find the boxes with matching toys", "#D08A4E", "quick", "memory pairs concentration"],
    ["Night Light", "nightlight", "Help Dottie get every cat to close its eyes", "#3A3358", "teasers", "lights out flip"],
    ["Unravel", "unravel", "Cover every line with one strand of yarn", "#E16A4A", "lines", "one line euler draw"],
    ["Tail Chase", "tailchase", "Help Jan Brady catch the toys without getting tangled", "#C9773F", "prowl", "snake action"],
    ["Keyboard Cat", "keyboardcat", "Make words from the keys that still work", "#8D78AD", "words", "spelling bee"],
    ["If It Fits", "iffits", "Build the box, and Bugsy comes to sit in it", "#C4925C", "teasers", "tangram shapes"],
    ["High Perch", "highperch", "Raise every cat tree to just the right height", "#8E5E3E", "logic", "skyscrapers towers futoshiki sudoku latin square"],
    ["Spelling String", "fuzzyspelling", "Slide the letters until the bar spells a word", "#B94588", "words", "thruline fuzzy spelling pompoms"],
    ["Cat Mat", "catastrophe", "Help Crunch dye the whole mat one colour", "#73A7AE", "teasers", "flood fill colour color rug catastrophe"],
    ["Laser Pointer", "laserpointer", "Bounce the dot past every cat", "#E16A4A", "lines", "mirrors laser light"],
    ["Treat Time", "treattime", "Help Higgins give every cat just enough treats", "#ECA818", "numbers", "sumplete sums"],
    ["Up a Tree", "upatree", "Help Dottie climb the cat tree, one letter at a time", "#6AA673", "words", "word ladder weaver doublets"],
    ["Toydoku", "toydoku", "Help Laya give every row, column and box one of each toy", "#B3B94B", "logic", "sudoku solo number place latin square"],
    ["Scratch That", "scratchthat", "Save the sofa from Dottie!", "#8D78AD", "logic", "light up akari lamps lighting scratching posts"],
    ["Pick of the Pile", "pickpile", "Help Fred put the toy blocks away in pairs", "#7885BA", "teasers", "mahjong solitaire mahjongg shanghai tile match pairs"],
    ["Fridge Magnets", "magnets", "Help Crunch put every letter back on the fridge", "#BD5538", "words", "unolingo crossword alphabet letters", "2026-10-19"],
    ["Purrfect Square", "purrfect", "Make every row, column and diagonal add up the same", "#ECA818", "numbers", "magic square sums arithmetic maths math", "2026-10-20"],
    ["Catlas", "atlas", "Name the country where each cat is hiding", "#5FA0C8", "prowl", "geography countries world map quiz seterra flags places territories wild cats", "2026-10-22"],
    ["Cat Burglar", "catburglar", "Catch the cat that's sneaked into the painting", "#4E577D", "prowl", "hidden object find spot seek paintings art museum met where's waldo wally", "2026-10-22"],
    ["Cat Pile", "catpile", "Pile napping cats on the blanket and clear the lines", "#E16A4A", "quick", "blockudoku block blast woodoku 1010 blocks shapes tetris polyomino sudoku lines", "2026-10-23"],
    ["Fish Bones", "fishbones", "Swap the bones until Bowtie's fish spells words again", "#73A7AE", "words", "waffle swap letters crossword word puzzle fish skeleton", "2026-10-25"],
    ["Knit Pick", "knitpick", "Help Laya find the words knitted into her blanket", "#8D78AD", "words", "word search wordsearch wonderword find a word hidden word puzzle", "2026-10-26"],
    ["Bird Watch", "birdwatch", "Help Bugsy and Bowtie spot the birds without waking the human", "#73A7AE", "prowl", "whack-a-mole whack a mole birds window tapping action reflexes", "2026-10-26"],
    ["Shelf Life", "shelflife", "Help Fred put the yarn back in order", "#B94588", "quick", "i love hue gradient colour color sort shades swap yarn", "2026-10-26"],
    ["Meowbile", "meowbile", "Weigh the toys on the cat's mobile", "#7885BA", "numbers", "solveme mobiles mobile balance scales weights weigh algebra equations maths math", "2026-10-27"],
    ["Kitten Caboodle", "kittencaboodle", "Wake the kittens. Spell the words made from the mother's root word.", "#B3B94B", "words", "rootonym word roots prefixes suffixes etymology greek latin vocabulary definitions clues kittens", "2026-10-29"],
    ["Wind Up", "windup", "Drop yarn for Gus and wind two of a kind into a bigger ball", "#B94588", "quick", "suika watermelon game merge drop physics 2048 yarn balls fluffballs pompoms", "2026-10-30"],
    ["L-M-N-O-Pom", "lmnopom", "Spell words with Marmalade's pompoms: drop them, fit them, swap them or trace them", "#B94588", "words", "tetris letris falling letters words scrabble blocks drop pompoms pom poms alphabet lmnop blockdoku block puzzle fit gram jam match 3 swap boggle squaredle word hunt word grid trace junk drawer swap-a-pom", "2026-10-31"],
    ["Window Ledges", "windowledges", "Add up the windows to match every total", "#B3B94B", "numbers", "kakuro cross sums sums arithmetic maths math", "2026-10-31"],
    ["Purrmutation", "catshuffle", "Put the cat's picture back together", "#9874CA", "teasers", "cat shuffle fifteen 15 puzzle sixteen twiddle sliding tiles slide puzzle picture shuffle scramble rotate turn", "2026-11-01"],
    ["Mew Hue", "mewhue", "Slide paint together and line up the colours", "#B94588", "quick", "colour color mixing paint swipe slide merge lines rows columns 2048 hue pawlette", "2026-11-01"],
    ["Pawlinko", "pawlinko", "Take turns with Gus and Peanut knocking toys down the climbing wall into the cat beds", "#7885BA", "prowl", "plinko pachinko pegs pegboard galton board drop balls bounce plinko physics yarn toys cat climbing wall tree beds springs action", "2026-11-02"],
    ["Cross Stitch", "crossstitch", "Stitch the sampler by the counts to see the picture", "#BD5538", "logic", "nonogram nonograms picross griddlers paint by numbers hanjie pattern pic-a-pix logic pictures cross stitch sampler embroidery", "2026-11-06"],
    ["Zoomies", "zoomies", "Retrace the cat's 3 a.m. zoomies around the house", "#4E577D", "lines", "signpost arrows path numbers jumps queen chain link zoomies", "2026-11-08"],
    ["Bed Hog", "bedhog", "Slide the sprawled cats until there's room for you", "#E16A4A", "teasers", "klotski rush hour sliding block puzzle unblock slide bed hog huarong sleeping cats", "2026-11-09"],
    ["Pounce Up", "pounceup", "Help Rayla pounce up the tallest bookcase in the house", "#7885BA", "prowl", "doodle jump platform jumping climbing bookcase shelves action springs", "2026-11-12"],
    ["Day Light", "daylight", "Get the sun into every flat, through the windows and blinds", "#ECA818", "teasers", "lights out flip switch spots night light sun sunshine flats building windows blinds walls white cat lady nimbus", "2026-11-22"],
    ["Kit-Ten", "kitten", "Make 10s, then pair them up into 20, 40, 80…", "#ECA818", "quick", "make ten make 10 merge game merge 2 kitten kittens grow up tens add up sums chain join merge 2048 number tiles arithmetic maths math", "2026-11-22"],
    ["Warm Spot", "warmspot", "Shuffle the cats along to claim your warm spot before it cools", "#ECA818", "teasers", "rush hour unblock me traffic jam parking lot sliding block puzzle slide warm seat warm spot bed sleeping cats", "2026-12-06"],
    ["Case Clawsed", "stash", "Hear what the cats say, and work out who did it", "#7885BA", "logic", "clue cluedo whodunnit mystery logic grid puzzle einstein zebra deduction elimination notebook case detective toys rooms cats", "2026-12-13"],
    ["Moving Day", "movingday", "Unpack the boxes and put everything away", "#ECA818", "quick", "merge game merge mansion travel town gossip harbor merge 2 combine moving boxes unpack put away tidy energy nap cats mischief", "2026-12-13"],
  ];
  // Games in beta: their pages work (open them by their address), but they're left off the front page, the games menu,
  // search, favorites and the daily challenge until they're finished. Same fields as GAMES.
  const BETA = [
    ["Under the Bed", "blanket", "Roll balls under the bed and find the cats", "#8D78AD", "logic", "black box blackbox rays atoms deflection reflection hidden balls ball wand bed blanket bugsy under the blanket", "2026-11-09"],
    ["Tape Trap", "tapetrap", "Lay a square of tape for every cat to sit in", "#ECA818", "logic", "cat trap tape masking tape nearest distance steps voronoi marmalade", "2026-11-20"],
    ["Boing!", "boing", "Place springs to bounce the ball to Ferguson", "#7885BA", "teasers", "incredible machine physics springs bounce ball boing trajectory ferguson", "2026-11-20"],
    ["Yarn Golf", "yarngolf", "Roll the yarn round the house into Lady Nimbus's basket", "#6AA673", "teasers", "mini golf minigolf putt putt crazy golf golf par hole in one bank shot physics yarn ball lady nimbus", "2026-12-07"],
    ["Pawstcards", "pawstcards", "Guess where Pinecone is from her postcards", "#73A7AE", "prowl", "geography countries wikipedia postcards guess the country clues redacted trivia travel pinecone", "2026-11-11"],
    ["Morning Stretch", "morningstretch", "Wake Gus, one longer word at a time", "#E16A4A", "words", "upwordly unscramble anagram jumble words clue letters longer", "2026-12-11"],
    ["Lucky 9", "luckynine", "Match, make nine, or tap a 9", "#8D78AD", "quick", "number match take ten pairs clear matching numbers add sum nine lives pair solitaire tile lucky willow", "2026-12-12"],
    ["Cushion Stack", "cushionstack", "Flip the cushions into a stack for Pinecone", "#73A7AE", "teasers", "pancake sorting flipping burnt pancakes stack order flip pinecone", "2026-12-13"],
    ["Claw Marks", "clawmarks", "Ferguson claws through folded paper: where are the claw marks?", "#BD5538", "teasers", "fold and punch paper folding hole punch spatial reasoning claw ferguson", "2026-12-13"],
    ["Kaleidocat", "kaleidocat", "Turn the coloured glass to light Fitz's nap spot", "#B94588", "teasers", "colorscope glass layers stained glass colour mixing rotate panes kaleidoscope marmalade", "2026-12-13"],
    ["Wild Country", "wildcatmap", "Name the countries where Willow's wild cousins live", "#6AA673", "prowl", "map jigsaw wild-cat map wildcat geography countries wild cats range snow leopard tiger lynx jaguar willow", "2026-12-13"],
    ["Scent Trail", "scenttrail", "Help Higgins follow his nose from one word to another. Every word of the chain means almost the same as the next word but Higgins can sniff out the difference!", "#B3B94B", "words", "synonym trail thesaurus synonyms same meaning word chain word ladder higgins", "2026-12-13"],
    ["Paw-ball", "pawball", "Rayla's paws are the flippers: keep the ball in play and score the treats", "#7885BA", "prowl", "pinball flippers bumpers arcade ball rayla", "2026-12-13"],
  ];
  // A game in modes (L-M-N-O-Pom, 2026-12-06, the owner's call: it took in Swap-a-Pom and Junk Drawer and gained Fit):
  // each mode is a page of its own with its own saves, levels and best times, switched by a row of tabs under the
  // title (modeBar). Only the first mode's page is on the shelves, as the game; the others are in MODE_PAGES (same
  // fields as GAMES; the names are the ones each page sends to GoatCounter, so Pawprints keeps them apart), and show
  // the game's name. [slug, mode, what kind of game it is].
  const MODES = {lmnopom: [["lmnopom", "Drop", "falling blocks"], ["lmnofit", "Fit", "block puzzle"], ["swapapom", "Swap", "match-3"], ["junkdrawer", "Trace", "word hunt"]]};
  const MODE_OF = {}; for (const [game, list] of Object.entries(MODES)) for (const [slug] of list) MODE_OF[slug] = game;
  const MODE_PAGES = [
    ["L-M-N-O-Pom Fit", "lmnofit", "Fit the pompoms into the tray to spell words", "#B94588", "words", "blockdoku block puzzle", "2026-12-06"],
    ["Swap-a-Pom", "swapapom", "Swap the pompoms to spell words, with Moonpie for company", "#B94588", "words", "gram jam match 3 three words swap letters scrabble pompoms pom poms moonpie purr", "2026-11-13"],
    ["Junk Drawer", "junkdrawer", "Connect the pompoms on Dottie's tray to spell words", "#E16A4A", "words", "boggle squaredle word grid word hunt find words letter grid", "2026-11-06"],
  ];
  const rowOf = slug => GAMES.find(g => g[1] === slug) || BETA.find(g => g[1] === slug) || MODE_PAGES.find(g => g[1] === slug);
  // The name a page goes by: a mode's is its game's, with the mode ("L-M-N-O-Pom · Swap") where it says which.
  const shownName = (slug, withMode) => {
    const game = MODE_OF[slug]; if (!game) return (rowOf(slug) || [slug])[0];
    const m = MODES[game].find(x => x[0] === slug);
    return (rowOf(game) || [game])[0] + (withMode ? ` · ${m[1]}` : "");
  };
  // The shelves the front page and the games menu sort the games onto, in order: key (also a plain name for it,
  // for search), heading, one line.
  const GROUPS = [
    ["logic", "Cat Logic", "Work it out by the rules; every puzzle has one answer"],
    ["numbers", "Cat Math", "Sums and arithmetic"],
    ["lines", "Cat Trails", "Join, link and route things"],
    ["words", "Cat Spells", "Spell, find and climb words"],
    ["teasers", "Curious Cat", "Moves to plan and shapes to fit"],
    ["quick", "Kitten Play", "Match, pop and merge"],
    // the action and looking games, split off Kitten Play on 2026-11-12 once Pawlinko and Pounce Up had arrived (the owner's name)
    ["prowl", "On the Prowl", "Chase, spot and pounce"],
  ];
  // A shelf's games, A to Z by name (ignoring punctuation, so L-M-N-O-Pom sits among the Ls). GAMES itself keeps its own
  // order, which today's challenge takes its turns from.
  // The Retirement home (the owner, 2026-12-13): launched games on their way out, taken off their own shelves and shown
  // together after the others. If people take them up, they go back; if not, about four weeks after moving in
  // (RETIRE_DAYS) the owner decides whether they retire fully. [slug]: the day it moved in. Today's challenge still
  // includes them (taking them out would change every day's challenge from here on).
  const RETIRING = {catwalk: "2026-12-13", kittencaboodle: "2026-12-13", birdwatch: "2026-12-13", tailchase: "2026-12-13"};
  const RETIRE_DAYS = 28;
  const RETIRE_SHELF = ["retiring", "Retirement home", "On their way out: play them while they're here!"];
  // Up for adoption: the games in beta as a shelf of their own (the front page and the Settings page), A to Z
  const ADOPTION_SHELF = ["adoption", "Up for adoption", "In beta and may still change: play one and send feedback!"];
  const retiring = slug => !!RETIRING[slug];
  const onShelf = key => (key === "adoption" ? [...BETA] : GAMES.filter(g => key === "retiring" ? RETIRING[g[1]] : g[4] === key && !RETIRING[g[1]]))
    .sort((a, b) => a[0].replace(/[^A-Za-z0-9 ]/g, "").localeCompare(b[0].replace(/[^A-Za-z0-9 ]/g, ""), "en", {sensitivity: "base"}));
  // Each shelf's colour: its games' tiles on the front page and in the games menu, and its label and shortcut.
  const SHELF_COLOUR = {logic: "#BD5538", numbers: "#ECA818", lines: "#73A7AE", words: "#B94588", teasers: "#7885BA", quick: "#6AA673", prowl: "#E16A4A", adoption: "#4E577D", retiring: "#8A8590"};
  const $ = id => document.getElementById(id);
  // Fridge Magnets' alphabet magnets (shared with Junk Drawer, styled by .fmag in games.css): pacific blue, each letter
  // lying at its own tilt
  const MAGNET = {colour: "#73A7AE", tilt: ch => [-9, 6, -4, 10, -7, 3, 8, -5, 0][(ch.toLowerCase().charCodeAt(0) - 97) % 9],
    // one magnet on a canvas, centred at x, y in a square s across, as .fmag draws them: a chunky capital in its colour,
    // at its letter's tilt, with a soft shadow down and to the right (L-M-N-O-Pom with Pompoms off)
    draw(c, text, x, y, s, colour) {
      c.save(); c.translate(x, y); c.rotate(MAGNET.tilt(text) * Math.PI / 180);
      c.font = `800 ${s * (text.length > 1 ? .62 : .8)}px "Baloo 2", sans-serif`; c.textAlign = "center"; c.textBaseline = "middle";
      c.fillStyle = "rgba(42,37,48,.3)"; c.fillText(text, s * .04, s * .1);
      c.fillStyle = colour; c.fillText(text, 0, s * .06); c.restore();
    }};

  /* ---------- text size ---------- */
  // On an iPhone or iPad, the text follows the size set in Settings (Display & Brightness, Text Size, and
  // Accessibility's Larger Text), as Apple's apps do: games.css multiplies its text sizes by --ts. The system's body
  // text is 17 points at the standard setting, so --ts is how far it is from that: from a little smaller (14 points)
  // up to 2.4 times (41 points, about Apple's third larger accessibility size, AX3); titles grow less (--ts-big). Elsewhere, the browser's own zoom does this.
  function textSize() {
    if (!(window.CSS && CSS.supports("font", "-apple-system-body"))) return;
    const probe = document.createElement("span");
    probe.style.cssText = "font:-apple-system-body;position:absolute;visibility:hidden";
    document.body.append(probe);
    const px = parseFloat(getComputedStyle(probe).fontSize) || 17;
    probe.remove();
    const ts = Math.min(2.4, Math.max(0.88, px / 17));
    document.documentElement.style.setProperty("--ts", ts.toFixed(3));
    // at the larger accessibility sizes some layouts change (games.css, .bigText): fewer tiles across, switches one
    // under another, Games as its icon alone; then the title is fitted again
    document.documentElement.classList.toggle("bigText", ts >= 1.6);
    dispatchEvent(new Event("resize"));
  }
  if (document.body) textSize(); else document.addEventListener("DOMContentLoaded", textSize);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) textSize(); });

  /* ---------- the daily challenge ---------- */
  // One game a day is today's challenge, the same game for everyone on a given date: win any puzzle in it that
  // day (in Pawlette, dye a whole skein) to do it. The games come round in cycles: the first, from
  // DAILY_START, begins with Catdoku and then takes the rest in a shuffled order; each later cycle is shuffled
  // afresh, never the same game two days running. A new game (one with an added date) joins the first cycle
  // that starts at least DAILY_WAIT days after it was added, so it has a few days on the site first.
  const DAILY_START = "2026-10-18", DAILY_WAIT = 3, DAILY = "catdoku.daily.v1";
  const dayNum = ymd => { const [y, m, d] = ymd.split("-").map(Number); return Math.round(Date.UTC(y, m - 1, d) / 864e5); };
  const today = () => { const t = new Date(); return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`; };
  const ymdOf = n => new Date(n * 864e5).toISOString().slice(0, 10);
  function seeded(seed) { return () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  // The slug of the challenge on a date (today if none given).
  function daily(ymd = today()) {
    const day = dayNum(ymd) - dayNum(DAILY_START);
    if (day < 0) return GAMES[0][1];
    let start = 0, last = null;
    for (let c = 0; ; c++) {
      const joined = GAMES.filter(g => !g[6] || dayNum(g[6]) + DAILY_WAIT <= dayNum(DAILY_START) + start).map(g => g[1]);
      const rnd = seeded(c + 1), order = joined.slice();
      for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
      if (c === 0) { order.splice(order.indexOf(GAMES[0][1]), 1); order.unshift(GAMES[0][1]); }
      else if (order[0] === last) order.push(order.shift());
      if (day < start + order.length) return order[day - start];
      start += order.length; last = order[order.length - 1];
    }
  }
  // The dates the challenge was done on this device, and the streak: days in a row up to today, or up to
  // yesterday while today's is still to do.
  const dailyDates = () => { const d = load(DAILY).done; return Array.isArray(d) ? d : []; };
  function dailyStreak() {
    const done = new Set(dailyDates());
    let n = dayNum(today());
    if (!done.has(ymdOf(n))) n--;
    let k = 0; while (done.has(ymdOf(n - k))) k++;
    return k;
  }
  const dailyDoneToday = () => dailyDates().includes(today());
  let CURRENT = null;   // the game on this page, from nav
  let HOME = "../";     // the front page, from nav's base
  // A win just now on this page (in Pawlette, a whole skein dyed): if it's today's challenge, mark
  // it done. Called at the moment of winning (finishClock), never when a solved puzzle is reopened, so an old
  // win doesn't count for today. Returns the line for the win card, or "".
  let justDone = false;   // whether the latest win on this page is the one that did today's challenge
  function dailyWon() {
    justDone = false;
    if (!CURRENT || CURRENT !== daily() || dailyDoneToday()) return "";
    save(DAILY, {done: dailyDates().concat(today()).slice(-400)}); track(`Daily challenge done: ${CURRENT}`);
    const b = $("dailyBadge"); if (b) b.refresh();
    justDone = true;
    return dailyLine();
  }
  // The win card's line, only for the win that did today's challenge (later wins that day leave it to the badge).
  function dailyLine() {
    if (!justDone) return "";
    const k = dailyStreak();
    return `Today's challenge solved! ${k > 1 ? `${k}-day streak!` : "Come back tomorrow for a new challenge!"}`;
  }

  // Favorite games, picked with a star and kept on this device in the order they were picked, for the Favorites
  // row on the front page and in the menu.
  const FAVS = "catdoku.favorites.v1";
  const favorites = () => { const f = load(FAVS).games; return Array.isArray(f) ? f.filter(s => GAMES.some(g => g[1] === s)) : []; };
  function toggleFavorite(slug) {
    const f = favorites(), on = !f.includes(slug);
    save(FAVS, {games: on ? [...f, slug] : f.filter(s => s !== slug)});
    track(`${on ? "Favorited" : "Unfavorited"} ${slug}`);
    return on;
  }
  // A star button that adds a game to the favorites or takes it off; every star for that game on the page follows,
  // and `onChange` runs after (to redraw a Favorites row). `withLabel` adds a word, for a game's own page.
  function favStar(slug, onChange, withLabel, say = withLabel) {
    const b = document.createElement("button"), name = (rowOf(slug) || [slug])[0];
    b.type = "button"; b.className = "favStar" + (withLabel ? " labelled" : ""); b.dataset.slug = slug;
    b.onclick = e => {
      e.preventDefault(); e.stopPropagation();
      const on = toggleFavorite(slug);
      document.querySelectorAll(".favStar").forEach(x => x.dataset.slug === slug && x.refresh());
      if (onChange) onChange();
      if (say) note(on ? `${name} is in your favorites, at the top of the front page.` : `${name} is out of your favorites.`, 3500);
    };
    b.refresh = () => {
      const on = favorites().includes(slug);
      b.innerHTML = `<span class="st">${on ? "★" : "☆"}</span>` + (withLabel ? "<span>Favorite</span>" : "");
      b.setAttribute("aria-pressed", String(on));
      b.setAttribute("aria-label", on ? `${name} is a favorite. Tap to take it off.` : `Add ${name} to favorites`);
      b.title = on ? "In your favorites" : "Add to favorites";
    };
    b.refresh(); return b;
  }
  // Whether a game matches what's typed in a search box: every word typed is found in its name, line, shelf (its
  // heading, plain name or line) or search words.
  const matches = (g, q) => {
    const hay = [g[0], g[2], g[5], ...(GROUPS.find(x => x[0] === g[4]) || [])].join(" ").toLowerCase().replace(/[^a-z0-9 ]/g, "");
    return q.toLowerCase().replace(/[^a-z0-9 ]/g, " ").split(/\s+/).filter(Boolean).every(w => hay.includes(w));
  };

  // The toy library as the menu's Toy chest shows it, the same from every game (the choice is one for every game): every
  // toy any game uses (Pick of the Pile uses them all), by colour. A game with fewer toys uses the ones it has.
  const CHEST = [
    {c: "#BD5538", looks: [["wiffle-red", "red wiffle balls"], ["swirl-red", "red swirl balls"], ["crochet-stars", "star balls"], ["tinsel", "tinsel balls"]]},
    {c: "#ECA818", looks: [["wiffle-yellow", "yellow wiffle balls"], ["tennis", "tennis balls"]]},
    {c: "#73A7AE", looks: [["wiffle-teal", "teal wiffle balls"], ["fish", "fish"], ["cage-blue", "teal cage balls"], ["crochet-stripe", "striped crochet balls"]]},
    {c: "#6AA673", looks: [["lattice", "lattice balls"]]},
    {c: "#B3B94B", looks: [["spiky-lime", "spiky pom-poms"]]},
    {c: "#B94588", looks: [["swirl-purple", "plum swirl balls"], ["bell-purple", "bell balls"], ["nubby-pink", "pink nubby balls"], ["polka-dot", "polka-dot balls"]]},
    {c: "#7885BA", looks: [["spring", "springs"], ["rope-blue", "rope balls"]]},
    {c: "#825840", looks: [["cork-paw", "cork paw balls"], ["burlap-paws", "burlap balls"], ["rattan", "rattan balls"], ["fluffy-bell", "fluffy bell balls"]]},
    {c: "#5E5866", looks: [["mouse", "mice"]]},
    {c: "#E16A4A", looks: [["felt-rainbow", "rainbow balls"], ["ribbon-tail", "ribbon balls"], ["spiky-rainbow", "spiky balls"], ["feather-orange", "orange feather balls"],
      ["feather-rainbow", "rainbow feather balls"], ["nubby-orange", "orange nubby balls"], ["sisal-stripe", "striped sisal balls"], ["sisal-rainbow", "rainbow sisal balls"], ["wave-stripe", "wavy striped balls"]]},
  ];
  // The win streak's flame at the right of a game's title, with the count in it, from the first win on. A tap shows the
  // streak and the best, and today's challenge. (Catdoku had it first, beside its title.)
  const FLAME = '<span class="flame"><svg viewBox="0 0 34 40" aria-hidden="true"><path d="M17 1.5c1.6 6.4 9.5 10.6 11.5 18.7C30.6 29.2 25 38.5 17 38.5S3.4 31 4.6 22.8c.8-5.2 3.9-8.2 5.6-10 .1 3 .9 5.4 2.9 6.6C12 12.6 14.4 6.4 17 1.5z" fill="#E16A4A"/><path d="M17 15c1.4 4 6.4 6.6 6.6 13 .2 5.4-3 9-6.6 9s-7.1-3.4-6.6-8.4c.3-3 2-4.8 3-5.9.3 1.6.9 2.8 2 3.4-.6-3.6.4-7.6 1.6-11.1z" fill="#ECA818"/></svg><b id="streakN"></b></span><small>Streak</small>';
  function refreshFlame() {
    const el = $("streak"); if (!el || !CURRENT) return;
    const st = streak(CURRENT); el.hidden = !st.best;
    $("streakN").textContent = st.streak;
    el.setAttribute("aria-label", `Win streak ${st.streak}, best ${st.best}`); el.title = `Best streak: ${st.best}`;
  }
  function streakCard() {
    const st = streak(CURRENT), dslug = daily(), dg = GAMES.find(g => g[1] === dslug), k = dailyStreak();
    const lines = [st.streak ? `${st.streak} ${st.streak === 1 ? "win" : "wins"} in a row here.` : "No wins in a row here just now.", `Your best: ${st.best}.`];
    const today = dailyDoneToday() ? `Today's challenge (${dg[0]}) is done${k > 1 ? `: a ${k}-day streak` : ""}.` : `Today's challenge is ${dg[0]}${k ? ` (keep your ${k}-day streak going)` : ""}.`;
    const btns = [["Close", closeCard, true]];
    if (dslug !== CURRENT) btns.unshift([`Play ${dg[0]}`, () => { location.href = `${HOME}${dslug}/`; }]);
    openCard("Win streak", `${lines.join(" ")} ${today}`, btns);
  }

  // A game's menu (☰ Menu, at the left of its title): Home, All games, Today's challenge and the Toy chest, then the
  // game's own things: Favorite, Share, Best times, How to play, Keys (on a computer) and Settings, which opens the
  // game's switches and pickers (moved here from under the board). Share, Best times and How to play are the page's
  // own buttons, kept out of sight (pageTools), so a row here just presses one.
  // A game in modes: a row of tabs under the title, one for each mode (its name, and the kind of game it is, small
  // under it), the one you're on lit. Each is a link to that mode's page.
  function modeBar(head, current, base) {
    const game = MODE_OF[current]; if (!game) return;
    const bar = document.createElement("nav"); bar.className = "modeBar"; bar.setAttribute("aria-label", `${shownName(current)} modes`);
    for (const [slug, mode, kind] of MODES[game]) {
      const a = document.createElement("a"); a.className = "modeTab"; a.href = `${base}${slug}/`;
      if (slug === current) { a.setAttribute("aria-current", "page"); a.classList.add("on"); }
      const b = document.createElement("b"), sm = document.createElement("small"); b.textContent = mode; sm.textContent = kind;
      a.append(b, sm); bar.append(a);
    }
    // under the cat and the game's line (which gameMenu moves under the title)
    setTimeout(() => { const after = head.nextElementSibling && head.nextElementSibling.classList.contains("blurb") ? head.nextElementSibling : head; after.after(bar); });
  }
  function gameMenu(head, current, base, o) {
    const name = shownName(current), beta = BETA.some(g => g[1] === current), favSlug = MODE_OF[current] || current;
    head.classList.add("withMenu");
    // the cat (or cats) beside the title and the game's line go on a row of their own under the title, and scroll
    const title = head.querySelector(".title"), pics = title ? [...title.querySelectorAll(":scope > img")] : [];
    const line = head.querySelector(".tagline"), stripe = head.querySelector(".stripe");
    if (pics.length || line) {
      const blurb = document.createElement("div"); blurb.className = "blurb";
      if (pics.length) { const p = document.createElement("div"); p.className = "blurbPics"; p.append(...pics); blurb.append(p); }
      if (line) blurb.append(line);
      head.after(blurb);
    }
    const btn = document.createElement("button");
    btn.type = "button"; btn.id = "menuBtn"; btn.className = "tool menuBtn";
    btn.setAttribute("aria-expanded", "false"); btn.setAttribute("aria-controls", "menuPanel"); btn.setAttribute("aria-haspopup", "true");
    btn.innerHTML = iconSVG("menu") + '<span class="lbl">Menu</span>';
    const flame = $("streak") || Object.assign(document.createElement("button"), {id: "streak", type: "button", innerHTML: FLAME});
    flame.classList.add("streak"); flame.onclick = streakCard;
    head.prepend(btn); head.append(flame);
    if (stripe) head.append(stripe);   // the stripe runs under the whole row
    refreshFlame();

    const menu = document.createElement("div");
    menu.id = "menuPanel"; menu.className = "gameMenu"; menu.setAttribute("role", "menu"); menu.setAttribute("aria-label", "Menu"); menu.hidden = true;
    const item = (icon, text, act, sub) => {
      const b = document.createElement(typeof act === "string" ? "a" : "button");
      if (typeof act === "string") b.href = act; else { b.type = "button"; b.onclick = e => { e.stopPropagation(); show(false); act(e); }; }
      b.className = "menuItem"; b.setAttribute("role", "menuitem");
      b.innerHTML = iconSVG(icon) + '<span class="mtext"><span class="mname"></span><small></small></span>';
      b.querySelector(".mname").textContent = text; b.querySelector("small").textContent = sub || "";
      menu.append(b); return b;
    };
    const set = (b, text, sub) => { b.querySelector(".mname").textContent = text; b.querySelector("small").textContent = sub || ""; };
    const heading = text => { const h = document.createElement("p"); h.className = "menuHead"; h.textContent = text; menu.append(h); };
    item("home", "Home", base || "./");
    item("games", "All games", () => o.open());
    const daily = o.dslug === current ? item("today", "Today's challenge", () => {}) : item("today", "Today's challenge", `${base}${o.dslug}/`);
    const toys = item("toys", "Toy chest", () => {
      if ($("toysBtn")) $("toysBtn").click();   // the game's own picker: the same toys (toyPicker always shows CHEST), and its save swaps them in now
      else toyPicker({kinds: CHEST, off: toysOff(), min: 1, src: f => `${HOME}toys/${f}.webp`,
        save: off => { saveToys(off); note("Saved. The toy games use them from their next board.", 3500); }});
    }, "The toys every game uses");
    heading(beta ? `${name} (beta)` : name);
    const fav = item("star", "", () => {
      const on = toggleFavorite(favSlug);
      document.querySelectorAll(".favStar").forEach(x => x.dataset.slug === favSlug && x.refresh());
      o.drawFavs(); note(on ? `${name} is in your favorites, at the top of the front page.` : `${name} is out of your favorites.`, 3500);
    });
    // the page's own buttons, pressed from here (and kept in step with them: hidden or not, ready or not)
    const page = [["linkBtn", "share", "Share"], ["bestBtn", "best", "Best times"], ["helpBtn", "help", "How to play"], ["lexBtn", "book", "What's what"]]
      .map(([id, icon, text]) => [id, item(icon, $(id) ? ($(id).querySelector(".lbl") || $(id)).textContent.trim() || text : text, () => $(id) && $(id).click())]);
    const keys = item("keyboard", "Keyboard Shortcuts", () => keysCard(), "Press ? for these");
    const setRow = item("sliders", `${name} Settings`, () => {});
    setRow.onclick = e => { e.stopPropagation(); const open = setList.hidden; setList.hidden = !open; setRow.setAttribute("aria-expanded", String(open)); if (open) setList.scrollIntoView({block: "nearest"}); };
    setRow.setAttribute("aria-expanded", "false"); setRow.classList.add("more");
    const setList = document.createElement("div"); setList.className = "toggles menuSettings"; setList.id = "menuSettings"; setList.hidden = true;
    const allSet = document.createElement("a"); allSet.className = "menuItem allSettings"; allSet.setAttribute("role", "menuitem"); allSet.href = `${base || "../"}settings/#${MODE_OF[current] || current}`;
    allSet.innerHTML = iconSVG("sliders") + '<span class="mtext"><span class="mname">All settings</span><small>Every game\'s, on one page</small></span>';
    setRow.setAttribute("aria-controls", "menuSettings");
    for (const opt of document.querySelectorAll("main .bar .opt")) if (!opt.closest(".card,.overlay")) setList.append(opt);
    for (const bar of document.querySelectorAll("main .bar.toggles")) if (!bar.children.length) bar.remove();
    menu.append(setList, allSet);
    if (feedbackHere(current)) item("chat", "Send feedback", () => feedbackCard(), beta ? "It's in beta: tell us what you think" : "Tell us what you think");
    const betaTag = beta && head.querySelector(".title .beta");
    if (betaTag) {   // the Beta label beside the title opens the feedback card too
      const b = document.createElement("button"); b.type = "button"; b.className = "beta betaBtn"; b.textContent = betaTag.textContent;
      b.title = "In beta: things may change. Tap to tell us what you think"; b.setAttribute("aria-label", "Beta: send feedback");
      b.onclick = () => feedbackCard(); betaTag.replaceWith(b);
    }
    head.append(menu);
    setTimeout(soundSwitch);   // after the page's own switches

    function sync() {
      const done = dailyDoneToday(), k = dailyStreak();
      set(daily, o.dslug === current ? "Today's challenge: this one" : `Today's challenge: ${o.dgame[0]}`,
        done ? `Done today${k > 1 ? `: a ${k}-day streak` : ""}` : k ? `Solve one for a ${k + 1}-day streak` : "Can you solve one today?");
      daily.classList.toggle("done", done);
      const on = favorites().includes(favSlug);
      set(fav, on ? "In your favorites" : "Add to favorites", on ? "Tap to take it off" : "");
      fav.hidden = beta;   // a beta game can't be a favorite yet: it isn't on the front page
      fav.querySelector(".ic").classList.toggle("on", on);
      for (const [id, row] of page) { const b = $(id); row.hidden = !b || b.hidden; row.disabled = !!(b && b.disabled); }
      keys.hidden = !(KEYS[current] && keyboardish());
      setRow.hidden = ![...setList.children].some(x => !x.hidden);
    }
    function show(open) {
      if (open) sync();
      menu.hidden = !open; btn.setAttribute("aria-expanded", String(open)); head.classList.toggle("menuOpen", open);
      if (open) (menu.querySelector(".menuItem:not([hidden])") || menu).focus({preventScroll: true});
    }
    btn.onclick = e => { e.stopPropagation(); if (o.shut && o.shut()) return; show(menu.hidden); };   // with All games open, ☰ closes it
    document.addEventListener("click", e => { if (!menu.hidden && !menu.contains(e.target) && !btn.contains(e.target)) show(false); });
    document.addEventListener("keydown", e => {
      if (menu.hidden) return;
      if (e.key === "Escape") { show(false); btn.focus(); }
      else if (e.key === "ArrowDown" || e.key === "ArrowUp") {   // up and down go through the rows, as in a menu
        const rows = [...menu.querySelectorAll(".menuItem:not([hidden]), #menuSettings:not([hidden]) input, #menuSettings:not([hidden]) select")];
        const i = rows.indexOf(document.activeElement), n = rows.length;
        if (n) { e.preventDefault(); rows[(i + (e.key === "ArrowDown" ? 1 : n - 1) + (i < 0 ? n : 0)) % n].focus(); }
      }
    });
  }

  // The games menu: an "All games" button that opens a grid of every game, with this one marked.
  // Game pages sit one folder below the front page, so links start with ../ unless `base` says otherwise.
  function nav(current, base = "../") {
    CURRENT = current || null; HOME = base || "./";
    if (CURRENT) fetchPlayedNext();
    // golden whiskers already earned (every level's gold paw won before they were a thing, or on a level added since):
    // given as the page settles, once its level picker is filled
    if (CURRENT) setTimeout(() => {
      const d = load(GOLD);
      if (earnWhiskers(d)) { save(GOLD, d); note(`Golden whiskers! A gold paw on every level of ${shownName(CURRENT)}.`, 8000); }
    }, 1500);
    // a game in the Retirement home says so, once on each device
    if (CURRENT && RETIRING[CURRENT]) setTimeout(() => {
      const seen = load("catdoku.retiring.v1");
      if (seen[CURRENT]) return;
      save("catdoku.retiring.v1", {...seen, [CURRENT]: true});
      note(`${shownName(CURRENT)} is in the Retirement home. If you'd like it to stay, play it and send feedback!`, 8000);
    }, 2200);
    const el = $("games"); el.innerHTML = "";
    const btn = document.createElement("button");
    btn.className = "gamesBtn"; btn.type = "button";
    btn.setAttribute("aria-expanded", "false"); btn.setAttribute("aria-controls", "gamesPanel");
    btn.innerHTML = `<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="1" y="1" width="6" height="6" rx="1.5"/><rect x="9" y="1" width="6" height="6" rx="1.5"/><rect x="1" y="9" width="6" height="6" rx="1.5"/><rect x="9" y="9" width="6" height="6" rx="1.5"/></svg>All ${GAMES.length} games<span class="caret" aria-hidden="true">▾</span>`;
    const panel = document.createElement("div");
    panel.className = "gamesPanel"; panel.id = "gamesPanel"; panel.hidden = true;
    const home = document.createElement("a");
    home.className = "gameTile home"; home.href = base || "./";
    home.innerHTML = "<b>Front page</b><small>Every game at a glance</small>";
    // a search box, then your favorites, then every game on its shelf
    const search = document.createElement("input");
    search.type = "search"; search.className = "gamesSearch"; search.placeholder = "Search games (try “word” or “sudoku”)";
    search.setAttribute("aria-label", "Search games");
    const tile = g => {
      const [name, slug, blurb, color] = g, a = document.createElement("a");
      a.className = "gameTile"; a.style.setProperty("--tile", SHELF_COLOUR[g[4]] || color);
      a.href = `${base}${slug}/`; a.dataset.slug = slug;
      if (slug === (MODE_OF[current] || current)) a.setAttribute("aria-current", "page");
      const b = document.createElement("b"); b.textContent = name;
      const sm = document.createElement("small"); sm.textContent = slug === (MODE_OF[current] || current) ? "You're here" : blurb;
      a.append(b, sm);   // (Mastered shows on the front page only)
      // the star sits beside the link, not in it, so tapping it doesn't open the game
      const w = document.createElement("div"); w.className = "favWrap"; w.dataset.slug = slug;
      w.append(a, favStar(slug, drawFavs)); return w;
    };
    const section = (title, games, key) => {
      const sec = document.createElement("section"); sec.className = "gamesGroup";
      const h = document.createElement("h3"); h.textContent = title; if (key) h.style.setProperty("--dot", SHELF_COLOUR[key]);
      const grid = document.createElement("div"); grid.className = "gamesGrid";
      grid.append(...games.map(tile)); sec.append(h, grid); return sec;
    };
    const favs = section("Favorites", []);
    function drawFavs() {
      const list = favorites().map(s => GAMES.find(g => g[1] === s));
      favs.querySelector(".gamesGrid").replaceChildren(...list.map(tile));
      favs.hidden = !list.length || !!search.value.trim();
    }
    const shelves = [...GROUPS, RETIRE_SHELF].filter(([key]) => onShelf(key).length).map(([key, title]) => section(title, onShelf(key), key));
    const none = document.createElement("p"); none.className = "gamesNone"; none.hidden = true; none.textContent = "No games match that.";
    const dslug = daily(), dgame = GAMES.find(g => g[1] === dslug);
    const todays = section(dailyDoneToday() ? "Today's challenge: done" : "Today's challenge", [dgame]);
    if (dailyDoneToday()) todays.querySelector(".gameTile").classList.add("gold", "done");   // gold once it's solved, as on the front page
    // a way out at the top, as the panel can fill the screen and leave nothing outside it to tap
    const shut = document.createElement("button");
    shut.type = "button"; shut.className = "gamesClose"; shut.textContent = "Close"; shut.setAttribute("aria-label", "Close all games");
    shut.onclick = e => { e.stopPropagation(); show(false); };
    panel.append(shut, home, todays, search, favs, ...shelves, none);
    drawFavs();
    search.oninput = () => {
      const q = search.value.trim();
      favs.hidden = !!q || !favorites().length;
      todays.hidden = !!q;
      for (const sec of shelves) {
        let any = false;
        for (const w of sec.querySelectorAll(".favWrap")) { const hit = !q || matches(GAMES.find(g => g[1] === w.dataset.slug), q); w.hidden = !hit; any = any || hit; }
        sec.hidden = !any;
      }
      none.hidden = !q || shelves.some(sec => !sec.hidden);
    };
    const show = open => { panel.hidden = !open; btn.setAttribute("aria-expanded", String(open)); };
    btn.onclick = e => { e.stopPropagation(); show(panel.hidden); };
    document.addEventListener("click", e => { if (!panel.hidden && !el.contains(e.target)) show(false); });
    document.addEventListener("keydown", e => { if (e.key === "Escape" && !panel.hidden) { show(false); btn.focus(); } });
    // On a game's page the title row is: ☰ Menu at the left, the name in the middle, the win streak's flame at the
    // right, and the rainbow stripe under them, all pinned at the top while the page scrolls under it. The games panel
    // opens from the menu's All games row (see gameMenu); the game's cat and its line come under the title, and scroll.
    const row = document.createElement("div"); row.className = "gamesRow";
    const head = current && document.querySelector("main header");
    if (head) {
      modeBar(head, current, base);
      gameMenu(head, current, base, {shut: () => { const was = !panel.hidden; show(false); return was; }, open: () => { show(true); el.scrollIntoView({block: "nearest"}); search.focus({preventScroll: true}); }, drawFavs, dslug, dgame});
      // a long name gets a little smaller rather than going onto two lines, unless even that won't do
      const h1 = head.querySelector("h1"), fit = () => {
        h1.style.fontSize = ""; let fs = parseFloat(getComputedStyle(h1).fontSize);
        const one = () => h1.getBoundingClientRect().height < fs * 1.5 && h1.scrollWidth <= h1.clientWidth + 1;
        // never smaller than a little over the body text (at the larger text sizes that's big): past that, two lines
        const floor = Math.max(20, parseFloat(getComputedStyle(document.body).fontSize) * 1.15);
        while (!one() && fs > floor) { fs -= 1; h1.style.fontSize = fs + "px"; }
        if (!one()) {   // too long even then: two lines at a size that reads...
          fs = Math.max(24, floor); h1.style.fontSize = fs + "px";
          // ...unless one word on its own is too wide for the room (Caboodle on a small phone): then smaller, till it fits
          while (h1.scrollWidth > h1.clientWidth + 1 && fs > 16) { fs -= 1; h1.style.fontSize = fs + "px"; }
        }
      };
      if (h1) { fit(); addEventListener("resize", fit); document.fonts?.ready.then(fit); }
    } else { row.append(btn); if (current) row.append(favStar(current, drawFavs, true)); }
    if (row.children.length) el.append(row);
    el.append(panel);
    // on today's challenge, a badge under the menu button says so
    if (current && current === dslug) {
      const badge = document.createElement("span"); badge.className = "dailyBadge"; badge.id = "dailyBadge";
      const set = () => { const done = dailyDoneToday(), k = dailyStreak(); badge.textContent = done ? `Today's challenge: solved!${k > 1 ? ` ${k}-day streak!` : ""}` : current === "pawlette" ? "Today's challenge: can you dye a skein?" : "Today's challenge: can you solve one?"; badge.classList.toggle("done", done); };
      set(); badge.refresh = set; el.append(badge);
    } else if (current && dslug && !dailyDoneToday() && !BETA.some(g => g[1] === current)) {
      // on any other game, while today's isn't done, the same place has a link to it (2026-12-05: today's challenge was
      // the first game in about 8 of 188 visits, and the menu's row is out of sight); a tap counts "Daily link: Twirl"
      const dg = GAMES.find(g => g[1] === dslug), a = document.createElement("a");
      a.className = "dailyBadge dailyLink hit44"; a.href = `${base}${dslug}/`;
      const k = dailyStreak();
      a.textContent = `Today's challenge: ${dg[0]}${k ? ` (keep your ${k}-day streak)` : ""} →`;
      a.onclick = e => { e.preventDefault(); send(`Daily link: ${dg[0]}`); setTimeout(() => { location.href = a.href; }, 250); };
      el.append(a);
    }
  }


  function load(key) { try { return JSON.parse(localStorage.getItem(key)) || {}; } catch (e) { return {}; } }
  // (not on a page left open while progress was brought over from another device, which would undo it: move.js)
  const stale = () => !!(window.LCP && LCP.move && LCP.move.stale());
  function save(key, data) { if (stale()) return; try { localStorage.setItem(key, JSON.stringify(data)); } catch (e) {} setTimeout(checkPaw); }

  // Build puzzles off the main thread. `fns` are plain functions; `entry` is the one to call with the size.
  function builder(fns, entry) {
    let worker = null, id = 0;
    const pending = new Map();
    try {
      const src = fns.map(f => f.toString()).join("\n") +
        `\nonmessage = e => postMessage({id: e.data.id, p: ${entry}(e.data.n)});`;
      worker = new Worker(URL.createObjectURL(new Blob([src], {type: "text/javascript"})));
      worker.onmessage = e => { const r = pending.get(e.data.id); pending.delete(e.data.id); r && r.res(e.data.p); };
      // If the worker can't run (some pages block them), build waiting puzzles here instead of hanging.
      worker.onerror = () => {
        worker = null;
        for (const {res, n} of pending.values()) setTimeout(() => res(self[entry](n)), 0);
        pending.clear();
      };
    } catch (e) { worker = null; }
    const make = self[entry];
    const generate = n => new Promise(res => {
      if (worker) { const k = ++id; pending.set(k, {res, n}); worker.postMessage({id: k, n}); }
      else setTimeout(() => res(make(n)), 30);
    }).then(p => p || generate(n));
    let spare = null;
    return {
      take(n) { const p = spare && spare.n === n ? spare.p : generate(n); spare = null; return p; },
      prefetch(n) { if (!spare || spare.n !== n) spare = {n, p: generate(n)}; },
    };
  }

  function openCard(title, text, btns, media, after) {
    if (reopening && btns.some(b => b && b[0] === HOME_LABEL) && $("newBtn") && $("newBtn").onclick) {   // a lost puzzle reopened (see reopen)
      reopening = false; setTimeout(() => $("newBtn").onclick()); return false;   // New's own deal (a tap on it opens the levels)
    }
    const card = $("card"); card.innerHTML = "";
    const h = document.createElement("h2"); h.textContent = title; card.append(h);
    const s = document.createElement("div"); s.className = "stripe"; card.append(s);
    if (text) { const p = document.createElement("p"); emoText(p, text); card.append(p); }
    if (media) card.append(media);
    // a game in beta asks one question on its win and lose cards (the cards with Back to the front page)
    if (btns.some(b => b && b[0] === HOME_LABEL)) { const q = betaQuestion(title); if (q) card.append(q); }
    const row = document.createElement("div"); row.className = "btns";
    for (const [label, fn, primary] of btns) {
      const b = document.createElement("button"); b.textContent = label; if (primary) b.className = "primary";
      b.onclick = fn; row.append(b);
    }
    card.append(row); if (after) card.append(after);
    // a dialog to VoiceOver, named by its title
    h.id = "cardTitle"; card.setAttribute("role", "dialog"); card.setAttribute("aria-modal", "true"); card.setAttribute("aria-labelledby", "cardTitle");
    // the card opens at its top, title first: focusing the first button would scroll a tall card (a win card with its
    // photo, on a phone) down to it and push the title off the screen
    $("overlay").classList.add("show"); $("overlay").scrollTop = 0;
    const first = row.querySelector("button"); if (first) first.focus({preventScroll: true});
    return true;
  }
  function closeCard() { $("overlay").classList.remove("show"); }
  // One question on a beta game's win or lose card (the owner, 2026-12-13), at most one a card, the answer counted on
  // GoatCounter as "<Game> beta: <question key> <answer> (level N)". The first win asks whether the rules were clear and
  // the second whether you'd play it again (each once on a device); every other win asks how hard it was. The first
  // loss asks whether it felt fair, later ones how hard. Kept: catdoku.betaq.v1, {slug: {clear, again, fair, n}}.
  const BETAQ = "catdoku.betaq.v1";
  const BETA_QS = {
    clear: ["Were the rules clear?", ["Yes", "Mostly", "Not really"]],
    learn: ["Was it easy to learn?", ["Yes", "Took a while", "No"]],
    again: ["Would you play this again?", ["Yes!", "Maybe", "No"]],
    level: ["How was this one?", ["Too easy", "Just right", "Too hard"]],
    fair: ["Did losing feel fair?", ["Yes", "Sort of", "No"]],
    hard: ["How hard was that?", ["About right", "A bit hard", "Too hard"]],
  };
  let winning = false;   // set by winCard while it opens its card: any other card with Back to the front page ends a game unwon
  // A game can ask its own question about something still undecided (the owner, 2026-12-13: "properly target things"):
  // G.betaAsk((level, won) => ({key, ask, answers}) or null). Its question comes first, once on a device for each key
  // (a key can name the level: "flat12"); otherwise the questions above.
  let betaAsk = null;
  function betaQuestion(title) {
    const beta = !!CURRENT && BETA.some(g => g[1] === CURRENT);
    if (!CURRENT || (!beta && !betaAsk)) return null;
    const all = load(BETAQ), d = all[CURRENT] || {}, win = winning, sel = $("levelSel") || $("size"), lv = sel && sel.value ? ` (level ${sel.value})` : "";
    let own = null; try { own = betaAsk && betaAsk(sel ? +sel.value : 0, win); } catch (e) {}
    if (own && d[own.key]) own = null;
    if (!own && !beta) return null;   // a game out of beta asks only its own questions
    const key = own ? own.key : win ? (!d.clear ? "clear" : !d.learn ? "learn" : !d.again ? "again" : "level") : (!d.fair ? "fair" : "hard");
    const [ask, answers] = own ? [own.ask, own.answers] : BETA_QS[key];
    const box = document.createElement("div"); box.className = "betaQ"; box.setAttribute("role", "group"); box.setAttribute("aria-label", ask);
    const p = document.createElement("p"); p.innerHTML = `<b>${beta ? "Beta" : "Quick"} question:</b> ${ask}`; box.append(p);
    const row = document.createElement("div"); row.className = "betaA";
    for (const a of answers) {
      const b = document.createElement("button"); b.type = "button"; b.textContent = a;
      b.onclick = () => {
        const now = load(BETAQ), me = now[CURRENT] || {}; me[key] = a; me.n = (me.n || 0) + 1; now[CURRENT] = me; save(BETAQ, now);
        // to the feedback form's Sheet (the owner, 2026-12-13: easier to read than GoatCounter), as a row starting "Question:";
        // a tap sends only the game, level, build and answer, not the device or a link (a note added below does, as Send feedback does)
        { const info = feedbackInfo(); sendFeedback({message: `Question: ${ask} ${a}`, game: info.name, details: info.details, build: info.build}).catch(() => {}); }
        row.remove(); p.textContent = "Thanks! That helps.";
        // room to say more, if they like: it goes with Send feedback's notes (the Google Sheet), the question and answer with it
        const more = document.createElement("div"); more.className = "betaMore";
        const t = Object.assign(document.createElement("textarea"), {rows: 2, maxLength: 4000, placeholder: "Anything to add? (optional)"});
        t.setAttribute("aria-label", "Anything to add?");
        const go = document.createElement("button"); go.type = "button"; go.textContent = "Send";
        go.onclick = async () => {
          if (!t.value.trim()) { t.focus(); return; }
          const info = feedbackInfo(); go.disabled = true; go.textContent = "Sending…";
          try {
            await sendFeedback({message: `Question: ${ask} ${a} (added)\n\n${t.value.trim()}`, game: info.name, details: info.details, build: info.build, device: info.device, link: info.link});
            track(`${info.name} feedback sent: answer`);
            more.remove(); p.textContent = "Thanks! It's on its way.";
          } catch (e) { go.disabled = false; go.textContent = "Try again"; }
        };
        more.append(t, go); box.append(more);
      };
      row.append(b);
    }
    box.append(row); return box;
  }
  // Escape takes a card's way out where it has one (Close, Cancel, Keep playing, Done, or a look at the board), as
  // Escape cancels on Apple's platforms; a card that needs a choice (out of lives) stays.
  document.addEventListener("keydown", e => {
    const ov = $("overlay"); if (e.key !== "Escape" || !ov || !ov.classList.contains("show") || document.querySelector(".spot")) return;
    const out = [...ov.querySelectorAll(".btns button, .smallbtns button")].find(b => /^(Close|Cancel|Keep playing|Done|Admire|Look at)/.test(b.textContent.trim()));
    if (out) { e.preventDefault(); out.click(); }
  });

  // Moving up and down by threes (the owner's call, 2026-11-12, so nobody is carried to a level they can't win): three
  // wins at a level move you up one, and three losses move you down one; one win changes nothing. A loss is a lost game,
  // or, in a puzzle that can't be lost, a hint or a Restart after working on it (once a puzzle). The tally is kept on
  // this device by game (`name`, with a suffix for a second mode) and starts again whenever the level changes, by
  // itself or by the player's own pick. G.ladder(name, max) gives won(level) and lost(level), each returning
  // {level, next, up, down, wins, losses, top}, and say(r, what) for the card's line (what: "misses", "hints or restarts").
  // The win card's main button is G.ANOTHER and its level picker's words are G.CHANGE, in the games that use it:
  // Night Light, Day Light, Open the Door!, Toe Beans, all of Cat Math and twenty more so far (TODO.md has the rest).
  const LADDER = "catdoku.ladder.v1", ANOTHER = "Give me another!", CHANGE = "Change the difficulty:";
  // label(n) names a step on the card ("level 4", or a size such as "8 × 8" where the game goes by sizes). wins is how
  // many clean wins move you up: 1 in a game whose levels are already a fine ramp (Mew Hue), where three at each of
  // dozens of small steps would only slow the climb.
  function ladder(name, max, min = 1, label = n => `level ${n}`, {wins: need = 3} = {}) {
    const step = (level, win) => {
      const all = load(LADDER), was = all[name], t = was && was.l === level ? was : {l: level, w: 0, x: 0};
      if (win) t.w++; else t.x++;
      const up = win && t.w >= need && level < max, down = !win && t.x >= 3 && level > min, next = level + (up ? 1 : down ? -1 : 0);
      all[name] = up || down ? {l: next, w: 0, x: 0} : t; save(LADDER, all);
      return {level, next, up, down, wins: t.w, losses: t.x, top: level >= max};
    };
    const at = n => label(n);
    const say = (r, what = "misses") => r.up ? (need === 1 ? `Up to ${at(r.next)}!` : `That's ${need} wins at ${at(r.level)}: up to ${at(r.next)}!`)
      : r.down ? `That's 3 ${what} at ${at(r.level)}, so next comes ${at(r.next)}.`
      : r.top ? `That's the hardest ${/^level/.test(at(r.level)) ? "level" : /×/.test(at(r.level)) ? "size" : "one"}.` : need > 1 && r.wins === need - 1 ? `${r.wins} of ${need} wins at ${at(r.level)}: one more moves you up.`
      : r.wins ? `${Math.min(need, r.wins)} of ${need} wins at ${at(r.level)}.` : "";
    // end(state, level, missed): for a game that counts a puzzle once, when it ends (a win, a win with help or a loss),
    // rather than at each hint. Kept on the state, so a loss, a revive and then a win count once. Gives {next, up,
    // down, missed, line}: line is the card's words, `none` when a missed puzzle didn't move you down.
    const end = (state, level, missed, {what = "misses", none = ""} = {}) => {
      if (!state.climbed) { const r = step(level, !missed); state.climbed = {next: r.next, up: r.up, down: r.down, missed: !!missed, line: r.down || !missed ? say(r, what) : none}; }
      else if (state.climbed.missed && !state.climbed.line && none) state.climbed.line = none;   // a win after a counted loss says why it didn't count
      return state.climbed;
    };
    return {won: level => step(level, true), lost: level => step(level, false), say, end};
  }

  // Moving up: after a clean win the next puzzle is one size bigger, up to the largest the page's size
  // list offers. The finishing cards also offer every other size, so players can always choose.
  const sizeUp = (N, sel) => Math.min(Math.max(...[...sel.options].map(o => +o.value)), N + 1);
  function otherSize(sel, current, choose, text = "Or play a different size:") {
    // A select's own text can't wrap (not on an iPhone, anyway), so the chosen level is shown as plain text that can
    // run onto two lines, and the select is laid over it, see-through, so a tap still opens the usual menu.
    const wrap = document.createElement("label"); wrap.className = "pick";
    const box = document.createElement("span"); box.className = "pickbox";
    const shown = document.createElement("span"); shown.className = "pickshown";
    const pick = document.createElement("select"); pick.setAttribute("aria-label", text);
    // the page's groups (Mew Hue's chapters) come too
    let grp = null;
    for (const o of sel.options) {
      const c = new Option(o.textContent, o.value); c.selected = +o.value === current;
      const g = o.parentElement.tagName === "OPTGROUP" ? o.parentElement : null;
      if (g && (!grp || grp.label !== g.label)) { grp = document.createElement("optgroup"); grp.label = g.label; pick.append(grp); }
      (g ? grp : pick).append(c);
    }
    const show = () => { shown.textContent = pick.selectedIndex >= 0 ? pick.options[pick.selectedIndex].textContent : ""; };
    pick.onchange = () => { show(); closeCard(); choose(+pick.value); };
    show(); box.append(shown, pick); wrap.append(text, box);
    return wrap;
  }

  // New with the levels in it (every game with a Level or Size picker beside New; toolify sets it up): one tap on New
  // opens a menu of the levels, from the select `sel` (kept hidden, for otherSize and the page's own bookkeeping), and
  // picking one sets the select and fires its change, so the page deals at that level as it always has; a second tap
  // straight after (a double tap) shuts the menu and lets the tap through to New, which deals again at the same level.
  // o: {btn, sel, word ("Level", "Size"…)}.
  function levelMenu(o) {
    const btn = o.btn, sel = o.sel, word = o.word || "Level", wrap = document.createElement("span"), menu = document.createElement("div");
    wrap.className = "newpick"; btn.before(wrap); wrap.append(btn, menu);
    menu.className = "levelmenu"; menu.id = btn.id + "Menu"; menu.setAttribute("role", "menu"); menu.setAttribute("aria-label", word); menu.hidden = true;
    btn.setAttribute("aria-haspopup", "menu"); btn.setAttribute("aria-expanded", "false"); btn.setAttribute("aria-controls", menu.id);
    let opened = -1e9;
    const items = () => [...menu.querySelectorAll("button:not(:disabled)")];
    const close = refocus => { if (menu.hidden) return; menu.hidden = true; btn.setAttribute("aria-expanded", "false"); if (refocus) btn.focus(); };
    const open = focus => {
      menu.innerHTML = "";
      const name = ((btn.querySelector(".lbl") || btn).textContent || "New").trim();
      const tip = document.createElement("p"); tip.className = "menutip"; tip.textContent = sel.id === "newSel" ? `Double-tap ${name} for random keys` : `Double-tap ${name} for the same ${word.toLowerCase()}`; menu.append(tip);
      // leaving a started, unsolved puzzle ends the win streak (freshClock), so say so before it's dealt
      const g = T && T.game(), st = T ? streak(T.name).streak : 0;
      if (g && g.started && !g.result && st) { const w = document.createElement("p"); w.className = "menutip warn"; w.textContent = `A new one ends your ${st}-win streak`; menu.append(w); }
      let group = null;
      const paws = sel.id !== "newSel" && sel.dataset.nopaws == null, goldLevels = (load(GOLD).levels || {})[CURRENT];
      for (const op of sel.options) {
        // a heading for each of the select's groups (Mew Hue's chapters)
        const og = op.parentElement.tagName === "OPTGROUP" ? op.parentElement.label : null;
        if (og && og !== group) { const h = document.createElement("p"); h.className = "menutip menuhead"; h.setAttribute("role", "presentation"); h.textContent = og; menu.append(h); }
        group = og;
        const b = document.createElement("button"), on = op.value === sel.value, text = op.textContent.trim();
        b.type = "button"; b.setAttribute("role", "menuitemradio"); b.setAttribute("aria-checked", String(on)); b.disabled = op.disabled;
        b.textContent = /^\d/.test(text) ? `${word} ${text}` : text;   // "1 · 4 × 4" reads "Level 1 · 4 × 4"
        // every game's picker shows which levels or sizes have their gold paw already (the owner, 2026-12-23, after
        // Catdoku's); not Keyboard Cat's keys (no levels) or a picker marked data-nopaws, whose values aren't the levels
        // its gold paws are kept under (Catlas)
        if (paws && goldOn(goldLevels, isNaN(+op.value) ? op.value : +op.value)) b.append(smallPaw());
        b.onclick = () => { close(); sel.value = op.value; sel.dispatchEvent(new Event("change", {bubbles: true})); };
        menu.append(b);
      }
      menu.hidden = false; btn.setAttribute("aria-expanded", "true");
      // under the button's middle where it fits, kept 8px inside the screen's sides
      menu.style.left = "0px";
      const w = wrap.getBoundingClientRect(), mw = menu.offsetWidth, want = w.left + w.width / 2 - mw / 2;
      menu.style.left = `${Math.round(Math.max(8, Math.min(want, document.documentElement.clientWidth - 8 - mw)) - w.left)}px`;
      const cur = menu.querySelector('[aria-checked="true"]');
      if (cur) cur.scrollIntoView({block: "nearest"});
      if (focus) (cur && !cur.disabled ? cur : items()[0]).focus();
    };
    // caught on the way down, before the page's own click on New
    wrap.addEventListener("click", e => {
      if (!btn.contains(e.target)) return;
      const now = performance.now();
      if (!menu.hidden) { close(); if (now - opened < 450) return; e.stopImmediatePropagation(); e.preventDefault(); return; }
      e.stopImmediatePropagation(); e.preventDefault();
      if (btn.disabled) return;
      opened = now; open(e.detail === 0);   // detail 0: pressed with a key, so the menu takes the focus
    }, true);
    menu.addEventListener("keydown", e => {
      const list = items(), k = list.indexOf(document.activeElement);
      if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); close(true); }
      else if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); e.stopPropagation(); list[(k + (e.key === "ArrowDown" ? 1 : list.length - 1)) % list.length].focus(); }
      else if (e.key === "Home" || e.key === "End") { e.preventDefault(); list[e.key === "Home" ? 0 : list.length - 1].focus(); }
      else if (e.key === "Tab") close();
    });
    document.addEventListener("pointerdown", e => { if (!wrap.contains(e.target)) close(); }, true);
    return {close};
  }

  // Names for the cat in the win card's photo (from Catdoku, which had the longest list).
  const CAT_NAMES = {
    classic: ["Oliver","Luna","Milo","Chloe","Leo","Bella","Simon","Tilly","Felix","Daisy","Oscar","Pearl","Jasper","Hazel","Gus","Mabel","Otis","Rosie","Arlo","Winnie",
              "Walter","Ruby","Frank","Ivy","Theo","June","Murray","Poppy","Edith","Patches"],
    // every name from T. S. Eliot's "The Naming of Cats"
    eliot: ["Peter","Augustus","Alonzo","James","Victor","Jonathan","George","Bill Bailey","Plato","Admetus","Electra","Demeter",
            "Munkustrap","Quaxo","Coricopat","Bombalurina","Jellylorum"],
    food: ["Biscuit","Mochi","Pickles","Nacho","Waffles","Dumpling","Pepper","Olive","Nutmeg","Muffin","Tofu","Pumpkin","Clementine","Toast","Paprika","Gnocchi","Butterbean","Cannoli","Pretzel","Sesame",
           "Crouton","Bagel"],
    whimsical: ["Pounce","Sprocket","Doodle","Noodle","Wiggles","Zigzag","Bumble","Pipsqueak","Fidget","Scooter","Ruckus","Jellybean","Tumble","Skedaddle","Kerfuffle","Snickerdoodle","Hullabaloo","Flapjack","Whiskerdoodle","Rascal",
                "Bamboozle","Shenanigans"],
    fancy: ["Sir Pounce-a-Lot","Lady Marmalade","Duke Fluffington","Baroness Von Whiskers","Captain Mittens","Professor Paws","Dame Purrington","Lord Nibbleton","Countess Crumpet","Admiral Snuggles","Madame Meow","Sir Reginald Floof","Princess Pudding","General Tso","Major Tom","Judge Biscuit","Doctor Snooze","Reverend Tuna","Count Catula","Mayor McWhiskers",
            "Captain Whiskerbottom"],
    nature: ["Willow","Juniper","Basil","Clover","Maple","Sage","Fern","Pebble","Aspen","Thistle","Moss","Hickory","Briar","Rain","Ember","Cedar","Birch","Marigold","Acorn","Sparrow",
             "Wren","Laurel","Heather"],
    literary: ["Merlin","Ophelia","Pip","Hermes","Juno","Atticus","Beatrix","Figaro","Gatsby","Ramona","Puck","Minerva","Sherlock","Matilda","Loki","Persephone","Watson","Hamlet","Freya","Tolstoy",
               "Ishmael","Portia","Dorian","Brontë","Galahad","Hermia","Ovid"],
    puns: ["Catrick Swayze","Cat Benatar","Chairman Meow","Purrlock Holmes","Meowzart","Leonardo DiCatprio","Santa Claws","Fuzz Aldrin","Kitty Purry","Cleocatra","Catniss Everdeen","Pablo Picatso","Pawl McCatney","Sir Isaac Mewton","Albert Meowstein","Bob Meowley","Salvador Catli","William Shakespaw","Jennifur Aniston","Furrdinand Magellan",
           "Meowrilyn Monroe","Brad Kitt","Clawdia Schiffer","Ernest Hemingpaw","Catsanova","Purrcy Bysshe Shelley","Vincent van Meow","Frida Catlo","Andy Furhol","Paw Revere","Winston Purrchill","Napawleon","Catalina Wine Mixer","Meowly Ringwald","Dolly Purrton","Elvis Pawsley","Mister Meowgi","Katharine Hepburrn","Amelia Furhart","Jane Pawsten"]
  };
  // Whimsical, fancy, and pun names come up twice as often as the rest.
  const NAMES = [...Object.values(CAT_NAMES).flat(), ...CAT_NAMES.whimsical, ...CAT_NAMES.fancy, ...CAT_NAMES.puns];
  const bust = () => "t=" + Date.now();
  function catPhoto() {
    const img = document.createElement("img"), backup = "https://cataas.com/cat?width=500&" + bust();
    img.className = "catpic"; img.alt = "A random cat";
    img.onerror = () => { if (img.src !== backup) img.src = backup; else img.remove(); };
    const ctl = new AbortController(); setTimeout(() => ctl.abort(), 5000);
    fetch("https://api.thecatapi.com/v1/images/search", {signal: ctl.signal})
      .then(r => r.json()).then(d => { img.src = d[0].url; }).catch(() => { img.src = backup; });
    return img;
  }
  // "Solved!" card: message, cat photo, cat name, then the next-puzzle button and a button
  // that closes the card to leave the finished board on screen. `o` can change the title and
  // next button and add something below the buttons (`after`); passing admire as null leaves out
  // the admire button. Last comes a way back to the front page.
  // After admiring, point to the page's own new-puzzle button (New floor, New table…), or the level list.
  const admireNote = () => $("newBtn") ? `Done! Tap ${$("newBtn").textContent.trim()} when you're ready for another.` : "Done! Pick a level when you're ready for another.";
  // o.lines adds lines of the game's own under the text.
  // A perfect clear (no help, nothing lost, no restart; Undo is free) earns a gold paw: o.gold puts one on the win card,
  // with o.goldWhy saying what earned it, o.goldTitle in place of "Gold paw!", and o.goldPic (a picture
  // and its caption) in place of the random cat photo and name. o.pic does the same on every win (Cross Stitch shows
  // the finished sampler).
  const PAW = "M100 6 C126 6 141 28 153 46 C172 50 197 70 195 101 C193 133 166 147 140 141 C125 138 112 131 100 131 C88 131 75 138 60 141 C34 147 7 133 5 101 C3 70 28 50 47 46 C59 28 74 6 100 6Z";
  function goldPaw() {
    const box = document.createElement("div");
    box.innerHTML = `<svg class="goldpaw" viewBox="-3 -3 106 92" aria-hidden="true"><g fill="#E0A526" stroke="#2A2530" stroke-width="2.5">
      ${[[16.5, 30.5, -24], [38.5, 15, -8], [61.5, 15, 8], [83.5, 30.5, 24]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="9.5" ry="10.75" transform="rotate(${r} ${x} ${y})" vector-effect="non-scaling-stroke"/>`).join("")}
      <path d="${PAW}" transform="translate(19 35.3) scale(.31 .298)" vector-effect="non-scaling-stroke"/></g></svg>`;
    return box.firstChild;
  }
  // the same paw small, in a line of text, saying what it means
  function smallPaw() {
    const p = goldPaw(); p.setAttribute("class", "smallpaw"); p.removeAttribute("aria-hidden");
    p.setAttribute("role", "img"); p.setAttribute("aria-label", "gold paw won"); return p;
  }
  // Gold paws earned on this device, counted per game by the win card. A win card shown again (a finished puzzle reopened) isn't
  // counted twice: the last few wins counted are remembered by game, result and text. A gold paw on a game's top level or
  // size masters it, and its tile gets a gold Mastered label (`top`; a game whose levels aren't its picker's values, like Catlas, says
  // whether a win was on its top one).
  const GOLD = "catdoku.goldpaws.v1";
  const goldPaws = slug => (load(GOLD).counts || {})[slug] || 0;
  // gold paws at each level or size (kept since 2026-11; earlier ones were counted for the game only)
  const goldAt = (slug, n) => ((load(GOLD).levels || {})[slug] || {})[n] || 0;
  const mastered = slug => !!(load(GOLD).top || {})[slug];
  // Golden whiskers (the owner, 2026-12-13): a gold paw on every level (or size) of a game, Endless left out. Kept as
  // whiskers[slug], the day they were earned, since the front page has no level pickers to work it out from. A game
  // with only one level, or none, has none to earn.
  const whiskers = slug => !!(load(GOLD).whiskers || {})[slug];
  const pickerLevels = () => { const sel = $("levelSel") || $("size"); return sel ? [...new Set([...sel.options].map(o => +o.value).filter(v => !isNaN(v) && v !== ENDLESS_AT))] : []; };
  // A level that's kept under more than one number counts as one for whiskers: Toe Beans' Reverse level N is kept as
  // 100 + N, and a gold paw on either counts for level N (the owner, 2026-12-13: "it's the same level either way").
  const SAME_LEVEL = {toebeans: v => [v, 100 + v]};
  const asOne = (slug, v) => (SAME_LEVEL[slug] || (x => [x]))(v);
  const goldOn = (l, v, slug = CURRENT) => !!l && asOne(slug, v).some(x => l[x] > 0);
  const allGold = l => { const vals = pickerLevels(); return vals.length > 1 && !!l && vals.every(v => goldOn(l, v)); };
  function earnWhiskers(d) {   // marks them in d (saved by the caller) and says whether they're new
    if (!CURRENT || (d.whiskers || {})[CURRENT] || !allGold((d.levels || {})[CURRENT])) return false;
    d.whiskers = {...d.whiskers, [CURRENT]: new Date().toISOString().slice(0, 10)};
    track(`${shownName(CURRENT)} golden whiskers`);
    return true;
  }
  // gold whiskers, for the win card that earns them: a little gold nose with three whiskers each side
  function goldWhiskers() {
    const box = document.createElement("div");
    const ws = [[-8, -17], [0, 0], [8, 17]].map(([y0, y1]) => [`M38 ${50 + y0 / 2} Q20 ${48 + y0} 3 ${48 + y1}`, `M62 ${50 + y0 / 2} Q80 ${48 + y0} 97 ${48 + y1}`]).flat();
    box.innerHTML = `<svg class="goldwhiskers" viewBox="0 20 100 56" aria-hidden="true"><g fill="none" stroke-linecap="round">
      ${ws.map(d => `<path d="${d}" stroke="#2A2530" stroke-width="6.5"/><path d="${d}" stroke="#ECA818" stroke-width="3.5"/>`).join("")}</g>
      <path d="M41 40 L59 40 L50 53 Z" fill="#E0A526" stroke="#2A2530" stroke-width="2.5" stroke-linejoin="round"/></svg>`;
    return box.firstChild;
  }
  // A game made over into a new game at the same address starts its gold paws afresh: Mastered, and the gold paws
  // counted at each level and in all, on each device once (the owner, 2026-11-22, when Case Clawsed showed Mastered
  // from Mewstermind; Moving Day, made over into the move-in game, too). [slug]: the day it was made over.
  const MADE_OVER = {stash: "2026-11-22", movingday: "2026-11-27"};
  (() => {
    const d = load(GOLD), fresh = d.fresh || {};
    if (Object.keys(MADE_OVER).every(k => fresh[k] === MADE_OVER[k])) return;
    for (const [k, day] of Object.entries(MADE_OVER)) if (fresh[k] !== day) {
      for (const part of ["top", "levels", "counts"]) if (d[part]) delete d[part][k];
      fresh[k] = day;
    }
    save(GOLD, {...d, fresh});
  })();
  // Endless is level 99 in every game that has one (2026-12-04); Pounce Up's was 12 and Twirl's 100 before. Gold paws
  // counted there move to 99, on each device once (the owner's call, 2026-12-04). Endless never masters a game.
  const ENDLESS_AT = 99, ENDLESS_WAS = {pounceup: 12, twirl: 100};
  (() => {
    const d = load(GOLD);
    if (d.endless99) return;
    const levels = d.levels || {};
    for (const [k, was] of Object.entries(ENDLESS_WAS)) {
      const l = levels[k];
      if (l && l[was]) { l[ENDLESS_AT] = (l[ENDLESS_AT] || 0) + l[was]; delete l[was]; }
    }
    save(GOLD, {...d, levels, endless99: true});
  })();
  // Pounce Up and Twirl have Endless last in their level pickers, and it's never won, so until 2026-11-29 a gold paw at
  // their real top level (Pounce Up's 11, Twirl's 28) didn't master them (the owner, when Pounce Up's level 11 didn't).
  // Their pages now say so on the win card; gold paws already counted there, on each device, master them now.
  // [slug]: [top level, Endless]
  const MISSED_TOP = {pounceup: [11, ENDLESS_AT], twirl: [28, ENDLESS_AT]};
  (() => {
    const d = load(GOLD), tops = d.top || {}, levels = d.levels || {};
    const owed = Object.entries(MISSED_TOP).filter(([k, [top, endless]]) => !tops[k] && Object.keys(levels[k] || {}).some(n => +n >= top && +n < endless && levels[k][n] > 0));
    if (owed.length) { for (const [k] of owed) tops[k] = true; save(GOLD, {...d, top: tops}); }
  })();
  // Where a game keeps its best times (and so its solved count), when it isn't under the game's own address: Case
  // Clawsed's started afresh as stash4 (stash and stash3 were the games before it), and Moving Day's as movingday2 when
  // it became the move-in game (2026-11-27).
  const BEST_NAME = {stash: "stash4", movingday: "movingday2"};
  const bestName = slug => BEST_NAME[slug] || slug;
  // A mastered game's tile keeps its shelf's colour and gets a small gold Mastered label; extra (the front page's "12 solved")
  // joins it as "Mastered · 12 solved", and a phone, short of room, shows just "Mastered" in the gold label.
  // Golden whiskers (whisk true) take Mastered's place: "Golden whiskers · 12 solved".
  const masterPill = (extra = "", whisk = false) => {
    const m = document.createElement("span"), word = whisk ? "Golden whiskers" : "Mastered";
    m.className = "masterPill" + (whisk ? " whiskers" : ""); m.setAttribute("aria-label", word + (extra ? ` · ${extra}` : "")); m.title = whisk ? "Golden whiskers: a gold paw on every level" : "Mastered: a gold paw at the top level";
    if (!extra && !whisk) m.textContent = word;
    else {   // "Mastered · 12 solved"; a phone tile, short of room, shows just "Mastered" (index.html)
      const w = document.createElement("span"); w.className = "masterWord";
      if (whisk) w.innerHTML = '<span class="wGolden">Golden </span>whiskers';   // a phone tile shows just "Whiskers" (index.html)
      else w.textContent = word;
      const c = document.createElement("span"); c.className = "masterCount"; c.textContent = ` · ${extra}`;
      m.append(w); if (extra) m.append(c);
    }
    return m;
  };
  // the highest level or size in the page's picker, leaving out Endless, which is level 99 in every game that has one
  // (the owner, 2026-12-02) and is never the top level for Mastered
  const topLevel = () => { const sel = $("levelSel") || $("size"); return sel ? Math.max(...[...sel.options].map(o => +o.value).filter(v => !isNaN(v) && v !== ENDLESS_AT)) : null; };
  function countGold(result, text, top) {
    if (!CURRENT) return;
    const d = load(GOLD), sig = `${CURRENT}|${JSON.stringify(result || null)}|${text}`, seen = d.seen || [];
    if (seen.includes(sig)) return;
    const counts = d.counts || {}, tops = d.top || {}, levels = d.levels || {};
    counts[CURRENT] = (counts[CURRENT] || 0) + 1;
    if (result && result.n != null) { const l = levels[CURRENT] || (levels[CURRENT] = {}); l[result.n] = (l[result.n] || 0) + 1; }
    if (top ?? (result && result.n != null && result.n === topLevel())) tops[CURRENT] = true;
    const all = {...d, counts, top: tops, levels, seen: [...seen, sig].slice(-30)}, whisk = earnWhiskers(all);
    save(GOLD, all);   // ...d keeps the rest (fresh: see MADE_OVER)
    return whisk;
  }
  // The owner's Buy Me a Coffee page (2026-11-18): a link at the foot of the front page and a quiet line at the foot of
  // every win card, never in the way of play. A tap opens it in a new tab and counts "Buy me a coffee: front page" or
  // "Buy me a coffee: win card (tangle)" on GoatCounter, so the game stays as it was.
  const COFFEE = "https://buymeacoffee.com/lapcatpuzzles";
  function coffeeLink(where) {
    const a = document.createElement("a");
    a.href = COFFEE; a.target = "_blank"; a.rel = "noopener"; a.textContent = "☕ Buy me a coffee";
    a.onclick = () => track(`Buy me a coffee: ${where}`);
    return a;
  }
  // The win cards' way out to every game.
  const HOME_LABEL = "Back to the front page", SHARE_LABEL = "Share my result", homeBtn = () => [HOME_LABEL, () => { location.href = HOME; }];
  // A win reopened (coming back to a game after winning, however you left it) isn't shown again: the game deals the
  // next puzzle, as the win card's next-puzzle button does. See reopen.
  function winCard(text, onNext, admire = "Admire my board", result, o = {}) {
    if (reopening) { reopening = false; setTimeout(onNext); return; }
    if (o.sound !== false) sound.play(o.gold ? "gold" : "win");
    const media = document.createElement("div"); media.className = "winmedia";
    // what earned the gold paw ("No hints or restarts!"), under the paw
    const whisk = o.gold && countGold(result, text, o.top);
    if (whisk) {   // golden whiskers, just earned: said first, with the whiskers above the paw
      const w = document.createElement("p"); w.className = "goldwhy"; w.textContent = `A gold paw on every level of ${shownName(CURRENT)}: golden whiskers!`;
      media.append(goldWhiskers(), w);
    }
    if (o.gold) { media.append(goldPaw()); if (o.goldWhy) { const g = document.createElement("p"); g.className = "goldwhy"; g.textContent = o.goldWhy; media.append(g); } }
    const p = document.createElement("p"); p.textContent = text;
    const name = document.createElement("p"); name.className = "catname";
    name.textContent = `Meet ${NAMES[Math.floor(Math.random() * NAMES.length)]}!`;
    const tl = timeLineEl(result); if (tl) media.append(tl);
    media.append(p);
    // the win streak, then a game's own extra lines
    const st = T ? streak(T.name).streak : 0;
    if (st > 1) { const x = document.createElement("p"); x.className = "streakline"; x.textContent = `🔥 ${st} wins in a row`; media.append(x); }
    for (const line of o.lines || []) { const x = document.createElement("p"); x.textContent = line; media.append(x); }
    const dl = dailyLine();
    if (dl) { const d = document.createElement("p"); d.className = "dailyline"; d.textContent = dl; media.append(d); }
    // the picture on its own, so a phone held sideways can set it beside the rest (games.css)
    const pic = document.createElement("div"); pic.className = "winpic";
    if (o.gold && o.goldPic) pic.append(...o.goldPic); else if (o.pic) pic.append(...o.pic); else pic.append(catPhoto(), name);
    media.append(pic);
    const btns = [[o.next || "New puzzle", onNext, true], ...(o.more || [])];   // o.more: a game's own small buttons ([words, fn])
    if (admire !== null) btns.push([admire, () => { closeCard(); if (o.onAdmire) o.onAdmire(); else note(admireNote(), 0); if (admiring) admiring.set(true); }]);
    btns.push([SHARE_LABEL, e => shareResult(result, o.gold, e.currentTarget)],
      homeBtn());
    winning = true;
    try { openCard(whisk ? "Golden whiskers!" : o.gold ? o.goldTitle || "Gold paw!" : o.title || "Solved!", "", btns, media, o.after); } finally { winning = false; }
    // one big Next, and the rest as small icon buttons in a row under it, each with its word small underneath
    // (decided 2026-11-08); the other sizes (o.after, G.otherSize) show as a small link under them (games.css)
    smallButtons((b, i) => i > 0);
    const nx = nextGameLine(); if (nx) $("card").append(nx);
    const cf = document.createElement("p"); cf.className = "coffee";
    const ask = pawAsk();
    if (ask) cf.append(...ask); else cf.append("Enjoying these? ", coffeeLink(`win card (${CURRENT || "?"})`));
    $("card").append(cf);
  }
  // Something to play next, under the win card's buttons (2026-12-04; from the visit tally, 2026-12-01: 95 of 117
  // visits played one game): today's challenge while it's still to do, else, by chance, one of the games people most
  // often go on to from this one or one on the same shelf, leaving out this game and any played already this visit.
  // "Most often" comes from Pawprints (playednext.json, written by the dashboard skill's played_next.py from the
  // visit tally's "After …" moments): the games played after this one, then the most played next over all, the first
  // three left of those to pick from. It's fetched as a game page opens and kept on the device, so a win card uses the
  // last copy it got (NEXT_OFTEN until the first). A tap counts "Win card next: Catdoku: Toydoku", which Pawprints
  // shows in Played next beside the "After …" moments.
  const NEXT_OFTEN = ["crossstitch", "catdoku", "toydoku"], PLAYED_NEXT = "catdoku.playednext.v1";
  let playedNextFetched = false;
  function fetchPlayedNext() {
    if (playedNextFetched || !window.fetch || location.protocol === "file:") return;
    playedNextFetched = true;
    fetch(`${HOME}playednext.json`, {cache: "no-cache"}).then(r => r.ok ? r.json() : null)
      .then(d => { if (d && Array.isArray(d.top)) save(PLAYED_NEXT, {top: d.top, after: d.after || {}}); }).catch(() => {});
  }
  function oftenAfter(slug) {
    const d = load(PLAYED_NEXT), top = Array.isArray(d.top) && d.top.length ? d.top : NEXT_OFTEN;
    const mine = d.after && Array.isArray(d.after[slug]) ? d.after[slug] : [];
    return [...new Set([...mine, ...top])];
  }
  function nextGame() {
    const here = CURRENT, row = here && rowOf(here);
    if (!row) return null;
    const d = daily();
    if (d !== here && !dailyDoneToday()) return {slug: d, daily: true};
    const played = load(VISIT).games || [], live = new Set(GAMES.map(g => g[1]));
    const fresh = s => s !== here && s !== d && live.has(s) && !played.includes(s);
    const often = oftenAfter(here).filter(fresh).slice(0, 3), shelf = onShelf(row[4]).map(g => g[1]).filter(fresh);
    const pool = shelf.length && (!often.length || Math.random() < .5) ? shelf : often;
    return pool.length ? {slug: pool[Math.floor(Math.random() * pool.length)]} : null;
  }
  function nextGameLine() {
    const n = nextGame(); if (!n) return null;
    const row = rowOf(n.slug), p = document.createElement("p"), a = document.createElement("a");
    p.className = "nextgame";
    a.href = `${HOME}${n.slug}/`; a.textContent = row[0];
    a.style.setProperty("--c", SHELF_COLOUR[row[4]] || "var(--line)");
    a.onclick = e => {
      e.preventDefault();
      send(`Win card next: ${gameName(CURRENT)}: ${row[0]}`);
      setTimeout(() => { location.href = a.href; }, 250);   // a moment for the count to go
    };
    p.append(n.daily ? "Today's challenge: " : "Try next: ", a);
    return p;
  }
  // Lend a paw, asked once (the owner's call, 2026-11-29): when the counter never loaded on this page (a content
  // blocker, most likely) the third win seen that way on this device puts one line in the coffee line's place, linking
  // to Settings' Lend a paw box, which says how to let the site through. Never again after that, tapped or not, and
  // never for a device switched off there (skipgc) or offline: notice and ask, never get round a blocker. Nothing is
  // counted about it (it can't be: the blocker stops that too).
  const PAW_ASK = "catdoku.pawask.v1";
  function pawAsk() {
    try { if (localStorage.getItem("skipgc") === "t") return null; } catch (e) { return null; }
    if (!navigator.onLine || performance.now() < 8000 || (window.goatcounter && window.goatcounter.count)) return null;
    const d = load(PAW_ASK);
    if (d.asked) return null;
    const wins = (d.wins || 0) + 1;
    if (wins < 3) { save(PAW_ASK, {wins}); return null; }
    save(PAW_ASK, {wins, asked: true});
    const a = document.createElement("a"); a.href = `${HOME}settings/#counts`; a.textContent = "🐾 Here's how";
    return ["Lend a paw? Something on this device stops your plays being counted (anonymously), so we can't see which puzzles people enjoy. ", a];
  }
  // The open card's buttons that pass test(button, i) move to a row of small icon buttons under the big ones.
  function smallButtons(test) {
    const row = $("card").querySelector(".btns"), small = document.createElement("div");
    small.className = "smallbtns";
    for (const b of [...row.children].filter(test)) {
      const w = b.textContent, [icon, word] = smallLook(w);
      b.setAttribute("aria-label", w); b.title = w; b.classList.add("tool");
      b.innerHTML = iconSVG(icon) + `<span class="lbl">${word}</span>`;
      small.append(b);
    }
    if (small.children.length) row.after(small);
  }
  // A small button's icon and short word, from its full words (which stay its name for VoiceOver and its tooltip).
  const AGAIN = /^(Restart|Try (this \w+ )?again)/, FRESH = /^New /, BACK = /^Undo/;
  function smallLook(w) {
    if (w === HOME_LABEL) return ["home", "Front page"];
    if (w === SHARE_LABEL) return ["share", "Share"];
    if (AGAIN.test(w)) return ["restart", /^Restart/.test(w) ? "Restart" : "Try again"];
    if (FRESH.test(w)) return ["plus", w.replace(/\s*\(.*\)$/, "")];   // "New puzzle (8 × 8)" → "New puzzle"
    if (BACK.test(w)) return ["undo", "Undo"];
    return [/^Keep/.test(w) ? "play" : "peek", w];
  }
  // A lost puzzle's card (out of lives, stuck, tangled…), laid out like the win card (decided 2026-11-09): the main way
  // on (the primary button) and any way to keep this game going (a revive, a helper, Mix it up, 5 more moves) stay big;
  // starting again (Restart, Try again), a new puzzle, Undo, a look at the board ("Admire…", "Look at…"), Share and the
  // front page are small icon buttons in a row under them; and the other levels (after, G.otherSize) sit under that.
  // Share sends the level and the card's title. o: {result: {n: the level or size played}; the page's picker's value
  // when it's left out}.
  function loseCard(title, text, btns, media, after, o = {}) {
    const sel = $("levelSel") || $("size"), r = o.result || (sel ? {n: +sel.value} : null);
    const own = btns.filter(b => b && b[0] !== HOME_LABEL);
    if (!openCard(title, text, [...own, [SHARE_LABEL, e => shareResult(r, false, e.currentTarget, title)], homeBtn()], media, after)) return;
    if (o.sound !== false) sound.play("lose");
    const small = w => w === HOME_LABEL || w === SHARE_LABEL || [AGAIN, FRESH, BACK, /^(Admire|Look at)/].some(re => re.test(w));
    smallButtons(b => !b.classList.contains("primary") && small(b.textContent));
  }


  // Count a moment in the game (a puzzle started or solved) on the GoatCounter dashboard.
  // Nothing about the player is sent. Waits a few seconds for the counter script to load.
  function track(name) {
    send(name);
    if (START_RE.test(name)) puzzleStarted();
  }
  function send(name) {
    let tries = 0;
    (function go() {
      const gc = window.goatcounter;
      if (gc && gc.count) gc.count({path: name, title: name, event: true});
      else if (tries++ < 20) setTimeout(go, 500);
    })();
  }

  /* ---------- the shape of a visit ---------- */
  // GoatCounter counts each page or moment once a visit and keeps only the totals, so it can't say what a visit
  // opened on, which game came first or how many puzzles were played in a row (the owner's questions, 2026-11-16).
  // The page keeps that tally itself on the device (catdoku.visit.v1) and sends it as more kinds of moment:
  //   "Visit opened on: Front page" (or a game, Settings, Launch history), as a visit's first page opens;
  //   "First game: Tangle", at the visit's first puzzle;
  //   "Tangle in a row: 3", once that run ends: the next puzzle is another game's, or the next visit starts (so a
  //   visit's last run is counted when the device comes back);
  //   "After Tangle: Yarn", as a run ends because the next puzzle is another game's (what's played next, 2026-11-17);
  //   "Visit length: 5-15 min" and "Games in a visit: 3", once the visit is over, so also when the device comes back
  //   (2026-11-17). A visit's length runs from its first page to the last page opened or puzzle started in it, so the
  //   time on its last puzzle isn't in it; a visit of one page is "under 1 min".
  // A visit ends after 30 minutes with no page opened and no puzzle started. A puzzle "started" is any moment a game
  // already counts as one (a name with "new …" or "started"). Nothing about the player goes with it.
  const VISIT = "catdoku.visit.v1", VISIT_GAP = 30 * 60e3;
  const START_RE = /\b(started|new (puzzle|tangle|table|trip|board|floor|tower|round|skein|keyboard|game|case))\b/i;
  const gameName = slug => shownName(slug);
  const runs = n => n >= 10 ? "10+" : n >= 6 ? "6-9" : String(n);
  const lasted = ms => { const m = ms / 60e3; return m < 1 ? "under 1 min" : m < 5 ? "1-5 min" : m < 15 ? "5-15 min" : m < 30 ? "15-30 min" : m < 60 ? "30-60 min" : "1 hour or more"; };
  function visit() {   // this visit's record, starting a new one (and sending what's left of the last one) after a gap
    const v = load(VISIT), now = Date.now();
    if (v.at && now - v.at < VISIT_GAP) { v.at = now; return v; }
    if (v.run) send(`${gameName(v.run.slug)} in a row: ${runs(v.run.n)}`);
    if (v.at && v.from) send(`Visit length: ${lasted(v.at - v.from)}`);   // a record from before 2026-11-17 has no from
    if (v.games && v.games.length) send(`Games in a visit: ${v.games.length >= 5 ? "5+" : v.games.length}`);
    return {at: now, from: now, games: [], fresh: true};
  }
  function puzzleStarted() {
    const slug = CURRENT; if (!slug) return;
    const v = visit(); opened(v);
    if (!v.first) { v.first = slug; send(`First game: ${gameName(slug)}`); }
    if (v.games && !v.games.includes(slug)) v.games.push(slug);
    if (v.run && v.run.slug === slug) v.run.n++;
    else {
      if (v.run) { send(`${gameName(v.run.slug)} in a row: ${runs(v.run.n)}`); send(`After ${gameName(v.run.slug)}: ${gameName(slug)}`); }
      v.run = {slug, n: 1};
    }
    save(VISIT, v);
  }
  // the page this visit opened on, once the page's own script has said which game it is (nav)
  // (a game that deals its first puzzle as the page loads gets here first, from puzzleStarted)
  function opened(v) {
    if (!v.fresh) return;
    delete v.fresh;
    const slug = CURRENT, p = location.pathname;
    send(`Visit opened on: ${slug ? gameName(slug) : /\/settings\/?$/.test(p) ? "Settings" : /\/calendar\/?$/.test(p) ? "Launch history" : "Front page"}`);
  }
  addEventListener("DOMContentLoaded", () => { const v = visit(); opened(v); save(VISIT, v); });


  /* ---------- timer and personal best times ---------- */
  // Times and bests stay on this device. The clock starts on the first move, runs only
  // while the page is showing with no card over the board, and stops when the puzzle is solved.
  const BESTS = "catdoku.bests.v1", PREFS = "catdoku.prefs.v1", KEEP = 10;
  const clock = ms => {
    const s = Math.floor(ms / 1000), h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, ss = String(s % 60).padStart(2, "0");
    return h ? `${h}:${String(m).padStart(2, "0")}:${ss}` : `${m}:${ss}`;
  };
  const style = document.createElement("style");
  style.textContent = `
    .timer{background:none;border:none;border-radius:8px;padding:0 6px;font:inherit;font-weight:600;color:var(--ink-soft);font-variant-numeric:tabular-nums;cursor:pointer;white-space:nowrap}
    .timer:hover{background:none;color:var(--ink)}
    .card .goldpaw{width:84px;height:84px;margin:0 auto 10px;display:block}
    .card .goldwhiskers{width:120px;height:67px;margin:0 auto 4px;display:block}
    .card p.goldwhy{margin:-4px 0 12px;font-weight:800;color:var(--gold-text)}
    .card .timeline{font-weight:800;color:var(--ink);margin:0 0 12px}
    .bests{width:100%;border-collapse:collapse;margin:0 0 14px;font-variant-numeric:tabular-nums;color:var(--ink)}
    .bests th,.bests td{padding:4px 6px;text-align:left;border-bottom:1px solid var(--line)}
    .bests th{font-size:calc(13px*var(--ts));color:var(--ink-soft);font-weight:600}
    .bests .bestnum{text-align:right}
    .bests tr.now td{font-weight:800}
    .whiskline{display:flex;align-items:center;gap:10px;margin:0 0 12px;color:var(--ink)}
    .card .whiskline .goldwhiskers{width:64px;height:36px;margin:0;flex:none}
    .whiskline.todo .goldwhiskers{opacity:.35;filter:grayscale(1)}
    .whiskline p{margin:0;text-align:left}
    .card h3{margin:4px 0 6px;font-size:calc(18px*var(--ts))}
    .spot{position:fixed;inset:0;z-index:35;overflow:hidden;cursor:pointer;animation:spotIn .35s ease-out;-webkit-tap-highlight-color:transparent;touch-action:none}
    .spot:focus{outline:none}
    .spot svg{position:absolute;inset:0;display:block}
    .spot .dim{fill:rgba(42,37,48,.66)}
    .spot .edge{fill:none;stroke:#E23B3B;stroke-linecap:round}
    .spot .edge.ok{stroke:#4FB35F}
    .spot .arrowLine{fill:none;stroke:#FFF4D2;stroke-linecap:round}
    .spot .arrowLine.back{stroke:var(--ink)}
    .spot .arrowHead{fill:#FFF4D2;stroke:var(--ink);stroke-linejoin:round;paint-order:stroke fill}
    .spot .say{position:absolute;left:4%;right:4%;max-width:100vw;display:flex;flex-direction:column;align-items:center;gap:4px;text-align:center;pointer-events:none}
    /* the words sit on a card of their own (the owner, 2026-11-12: outlined letters over the board were hard to read) */
    .spot .say .card{display:flex;flex-direction:column;align-items:center;gap:4px;max-width:100%;box-sizing:border-box;padding:10px 18px 11px;border-radius:18px;
      background:#2A2530;border:2px solid #FFF4D2;box-shadow:0 6px 20px rgba(0,0,0,.35)}
    .spot .say b{font-size:calc(clamp(21px,5.8vw,28px)*var(--ts-big,1));font-weight:700;line-height:1.2;letter-spacing:.01em;color:#FFF4D2;text-wrap:balance}
    .spot .say small{font-size:calc(15px*var(--ts-big,1));font-weight:600;color:#FFF4D2;opacity:.85;animation:spotTap 1.6s ease-in-out infinite}
    .spot .say b .w{white-space:nowrap}
    .spot .say b .emo img{display:inline-block;width:1.15em;height:1.15em;vertical-align:-.2em}
    .spot .say b .emo{display:inline-block;background:#FFF4D2;border:2px solid #FFF4D2;border-radius:999px;padding:0 .12em;margin:0 .04em;line-height:1.15;font-size:.85em;vertical-align:.06em}
    /* the walkthrough's own bar, centred at the bottom of the screen: a dot for each step (Apple's page control) and Skip */
    .spot .spotBar{position:fixed;left:50%;transform:translateX(-50%);max-width:calc(100vw - 24px);bottom:max(14px,env(safe-area-inset-bottom));display:flex;align-items:center;gap:14px;
      padding:4px 6px 4px 16px;border-radius:999px;background:rgba(42,37,48,.82);pointer-events:auto;cursor:default}
    .spot .dots{display:flex;gap:7px}
    .spot .dots i{width:8px;height:8px;border-radius:50%;background:rgba(255,244,210,.35)}
    .spot .dots i.on{background:#FFF4D2}
    .spot .spotBar button{min-height:44px;min-width:64px;padding:0 16px;border:none;border-radius:999px;background:none;color:#FFF4D2;font:inherit;font-weight:800;font-size:calc(16px*var(--ts));cursor:pointer}
    .spot .spotBar button:hover,.spot .spotBar button:focus-visible{background:rgba(255,244,210,.16)}
    .spot.trying{pointer-events:none}   /* an interactive step: taps go through to what it lights (and nowhere else) */
    .spot.trying .spotBar{pointer-events:auto}
    .spotGo{position:absolute;inset:0;z-index:5;display:flex;align-items:center;justify-content:center;pointer-events:none;animation:spotGo 1.3s ease-out forwards}
    .spotGo b{font-size:clamp(30px,9vw,46px);font-weight:800;color:#FFF4D2;padding:8px 24px 10px;border-radius:20px;background:#2A2530;border:2px solid #FFF4D2;box-shadow:0 6px 20px rgba(0,0,0,.35)}
    @keyframes spotGo{0%{opacity:0;transform:scale(.7)}18%{opacity:1;transform:scale(1.06)}30%{transform:scale(1)}70%{opacity:1}100%{opacity:0;transform:scale(1.08)}}
    @keyframes spotIn{from{opacity:0}}
    @keyframes spotTap{50%{opacity:.45}}
    @media (prefers-reduced-motion:reduce){.spot,.spot .say small{animation:none}.spotGo{animation:spotGoFade 1.3s forwards}@keyframes spotGoFade{70%{opacity:1}100%{opacity:0}}}`;
  document.head.append(style);

  // {name, game(), playing(game), save(), and optionally label(n) and noun for what bests are kept by,
  //  and emptyText for the Best times card before anything is finished}
  let T = null;
  const label = n => T.label ? T.label(n) : `${n} × ${n}`, noun = () => T.noun || "size";
  function setupTimer(opts) {
    T = opts;
    const board = $("board"), start = () => { const g = T.game(); if (g && g.timed && T.playing(g) && !$("overlay").classList.contains("show")) g.started = true; };
    board.addEventListener("pointerdown", start, true);
    board.addEventListener("keydown", start, true);
    const btn = $("timer");
    btn.onclick = () => { const all = load(TIMERS); all[T.name] = !timerHidden(T.name); save(TIMERS, all); byGame(T.name, "timer"); showTime(); };   // this game's, as on the Settings page
    let last = Date.now();
    setInterval(() => {
      const now = Date.now(), g = T.game(), dt = Math.min(now - last, 1500); last = now;
      if (g && g.timed && g.started && T.playing(g) && !document.hidden && !$("overlay").classList.contains("show") && !document.querySelector(".spot")) g.ms = (g.ms || 0) + dt;
      showTime();
    }, 500);
    document.addEventListener("visibilitychange", () => { if (document.hidden) T.save(); });
    showTime();
  }
  function showTime() {
    const g = T && T.game(), btn = $("timer"); if (!btn) return;
    if (!g || !g.timed) { btn.textContent = ""; btn.hidden = true; return; }
    // A timer switched off (here or on the Settings page) leaves nothing on screen: a stopwatch reading –:–– still
    // looked like a clock (the owner, 2026-11-12). It comes back from Timers on the Settings page.
    const hide = timerHidden(T.name);
    btn.hidden = hide; if (hide) { btn.textContent = ""; return; }
    btn.textContent = "⏱ " + clock(g.ms || 0);
    btn.setAttribute("aria-label", `Time ${clock(g.ms || 0)}. Tap to hide the time.`);
  }
  // Fields a new puzzle starts with. Leaving a puzzle you'd started (and not solved) for a new one ends your win streak.
  const freshClock = () => { takePending(); const g = T && T.game(); if (g && g.started && !g.result) breakStreak(); return {ms: 0, timed: true, started: false}; };
  // Win streaks, per game: puzzles won in a row, kept on this device. A win (finishClock) adds one, and the win card
  // says so from two on. Leaving a started puzzle for a new one ends it (freshClock), and so does losing: a game
  // calls breakStreak when you run out of lives, moves or toys, give up, or get tangled.
  const STREAKS = "catdoku.streaks.v1";
  const streak = name => Object.assign({streak: 0, best: 0}, load(STREAKS)[name || (T && T.name)]);
  function setStreak(name, n) {
    const all = load(STREAKS), s = Object.assign({streak: 0, best: 0}, all[name]);
    s.streak = n; s.best = Math.max(s.best, n); all[name] = s; save(STREAKS, all);
    refreshFlame();
  }
  function breakStreak() { if (T && streak(T.name).streak) setStreak(T.name, 0); }
  // A puzzle saved before the timer existed can't set a best time.
  function checkClock(g) { if (g && g.timed === undefined) g.timed = false; }

  // Call once when a puzzle is solved: records the time and returns what the card shows.
  function finishClock(g) {
    dailyWon();
    if (T) setStreak(T.name, streak(T.name).streak + 1);
    const n = g.level ?? g.N;   // bests are kept by level where a game has levels, else by size
    if (!g.timed) return (g.result = {ms: null, n});
    const all = load(BESTS), mine = (all[T.name] = all[T.name] || {}), row = (mine[n] = mine[n] || {solves: 0, times: []});
    const before = row.times.length ? row.times[0].ms : null;
    row.solves++;
    row.times.push({ms: g.ms, d: new Date().toISOString().slice(0, 10)});
    row.times.sort((a, b) => a.ms - b.ms); row.times = row.times.slice(0, KEEP);
    save(BESTS, all);
    return (g.result = {ms: g.ms, n, best: before, isBest: before === null || g.ms < before});
  }
  function timeLine(r) {
    if (!r || r.ms == null) return "";
    // which level (or size) the best is for, by name: "Level 4 · 6 × 6"
    const at = T && r.n != null ? ` at ${/^[A-Z]/.test(label(r.n)) ? label(r.n) : `${noun()} ${label(r.n)}`}` : "";
    if (r.isBest && r.best !== null) return `Time ${clock(r.ms)}. New personal best${at}! (was ${clock(r.best)})`;
    if (r.isBest) return `Time ${clock(r.ms)}. Your first time${at}.`;
    return `Time ${clock(r.ms)}. Your best${at} is ${clock(r.best)}.`;
  }
  function timeLineEl(r) { const t = timeLine(r); if (!t) return null; const p = document.createElement("p"); p.className = "timeline"; p.textContent = t; return p; }

  // The "Best times" card: every size played, then the top times at the current size.
  function showBests(title, N) {
    const mine = load(BESTS)[T.name] || {}, sizes = Object.keys(mine).map(Number).sort((a, b) => a - b);
    const media = document.createElement("div");
    // Golden whiskers: the day they were earned, or how many levels have a gold paw so far (once there's one)
    const vals = pickerLevels(), got = vals.filter(v => asOne(CURRENT, v).some(x => goldAt(CURRENT, x))).length, won = (load(GOLD).whiskers || {})[CURRENT];
    if (won || (vals.length > 1 && got)) {
      const line = document.createElement("div"); line.className = "whiskline" + (won ? "" : " todo");
      const p = document.createElement("p"), each = noun() === "size" ? "sizes" : noun() === "level" ? "levels" : noun() + "s";
      if (won) { const day = new Date(won + "T12:00"); p.innerHTML = `<b>Golden whiskers!</b> A gold paw on every ${noun()}, since ${isNaN(day) ? won : day.toLocaleDateString(undefined, {day: "numeric", month: "long", year: "numeric"})}.`; }
      else {   // name the ones still to go, as runs ("levels 6 to 10"), since the table above only lists those played
        const miss = vals.filter(v => !asOne(CURRENT, v).some(x => goldAt(CURRENT, x))), runs = [];
        for (const v of miss) { const r = runs[runs.length - 1]; if (r && vals.indexOf(v) === vals.indexOf(r[1]) + 1) r[1] = v; else runs.push([v, v]); }
        const lv = noun() === "level", say = runs.map(([a, z]) => lv ? (a === z ? `${a}` : `${a} to ${z}`) : a === z ? label(a) : `${label(a)} to ${label(z)}`);
        const go = lv ? `${miss.length > 1 ? "levels" : "level"} ${listed(say)}` : listed(say);
        p.innerHTML = `<b>Golden whiskers:</b> gold paws on ${got} of ${vals.length} ${each}. Still to go: ${go}.`;
      }
      line.append(goldWhiskers(), p); media.append(line);
    }
    if (!sizes.length) {
      const p = document.createElement("p"); p.textContent = T.emptyText || "Solve a puzzle and your times will show up here. They're kept on this device only."; media.append(p);
    } else {
      const t = document.createElement("table"); t.className = "bests";
      const golds = sizes.some(n => goldAt(CURRENT, n));   // a gold paws column once there's one at any level
      t.innerHTML = `<tr><th>${noun()[0].toUpperCase() + noun().slice(1)}</th><th class="bestnum">Best</th><th class="bestnum">Solved</th>${golds ? '<th class="bestnum">Gold paws</th>' : ""}</tr>`;
      for (const n of sizes) {
        const r = t.insertRow(); if (n === N) r.className = "now";
        r.insertCell().textContent = label(n);
        const b = r.insertCell(); b.className = "bestnum"; b.textContent = mine[n].times.length ? clock(mine[n].times[0].ms) : "–";
        const c = r.insertCell(); c.className = "bestnum"; c.textContent = mine[n].solves;
        if (golds) { const g = r.insertCell(); g.className = "bestnum"; g.textContent = goldAt(CURRENT, n) ? `🐾 ${goldAt(CURRENT, n)}` : "–"; }
      }
      media.append(t);
      const top = (mine[N] || {times: []}).times;
      if (top.length) {
        const h = document.createElement("h3"); h.textContent = `Fastest at ${label(N)}`; media.append(h);
        const t2 = document.createElement("table"); t2.className = "bests";
        top.forEach((x, i) => { const r = t2.insertRow(); r.insertCell().textContent = `${i + 1}.`; const c = r.insertCell(); c.className = "bestnum"; c.textContent = clock(x.ms); r.insertCell().textContent = x.d; });
        media.append(t2);
      }
      const p = document.createElement("p"); p.textContent = "Times are kept on this device only."; media.append(p);
    }
    openCard(title, "", [["Close", closeCard, true]], media);
  }


  /* ---------- sharing a puzzle by link ---------- */
  // The whole puzzle (and, if wanted, the moves so far) is packed into the link after "#share=",
  // so no server is involved and nothing about the player is included.
  const toB64 = str => btoa(unescape(encodeURIComponent(str))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  const fromB64 = str => decodeURIComponent(escape(atob(str.replace(/-/g, "+").replace(/_/g, "/"))));
  const shareUrl = data => location.origin + location.pathname + "#share=" + toB64(JSON.stringify(data));
  // how every game's note starts when a link can't be used (offerShare looks for it)
  const BAD_LINK = "That share link didn't work";

  // A share link this page was opened with, or null. The link is then tidied off the address.
  function readShare(slug) {
    const m = location.hash.match(/^#share=([\w-]+)/);
    if (!m) return null;
    history.replaceState(null, "", location.pathname + location.search);
    try { const d = JSON.parse(fromB64(m[1])); if (d && d.g === slug && d.N) return d; } catch (e) {}
    setTimeout(() => note(BAD_LINK + ". It may have been cut off.", 6000), 0);
    return null;
  }
  // Open a shared puzzle, checking first if it would replace a puzzle in progress.
  // A game turns down a link it can't use by saying so in the note line (a note starting BAD_LINK) and leaving its
  // puzzle as it was; o.open throwing counts the same. Then that note stays up in place of the welcome, and
  // o.fresh(why), when given, starts a puzzle (for a page that opened with the link and had none of its own).
  function offerShare(d, o) {
    const go = () => {
      closeCard(); note("");
      try { o.open(d); } catch (e) { note(BAD_LINK + ".", 5000); }
      const why = $("msg").textContent;
      if (why.startsWith(BAD_LINK)) { track(`${o.name} share link didn't work`); if (o.fresh) o.fresh(why); return; }
      track(`${o.name} shared puzzle opened`);
      note(d.p ? "Here's the shared puzzle, with its progress so far. It isn't timed." : "Here's the shared puzzle. Good luck!", 6000);
      if (o.after) o.after();
    };
    if (o.inProgress) openCard("Open the shared puzzle?", "Your puzzle in progress will be replaced.", [["Open it", go, true], ["Keep mine", closeCard]]);
    else go();
  }
  // Send text and a link: the share sheet, else the clipboard, else a box to copy from by hand.
  // o.btn: the button that was pressed, which says what happened ("Copied!") and keeps the card that's up
  // (the win card) open; without it, the card closes and the note line says so.
  async function sendLink(title, text, url, o = {}) {
    const all = text + (/\n/.test(text) ? "\n" : " ") + url;
    const done = msg => {
      if (!o.btn) { closeCard(); if (msg) note(msg, 5000); return; }
      if (!msg) return;
      const w = o.btn.querySelector(".lbl") || o.btn;   // an icon button (the win card's Share) keeps its icon
      const was = o.btn.dataset.label || w.textContent; o.btn.dataset.label = was;
      w.textContent = msg; setTimeout(() => { w.textContent = was; }, 2500);
    };
    if (navigator.share) {
      // One piece of text with the link at the end: given text and a link separately, Messages on an
      // iPhone keeps only the link (or a preview card of it) and the text is lost.
      try { await navigator.share({text: text + "\n" + url}); done(); return; }
      catch (e) { if (e.name === "AbortError") return; }
    }
    try { await navigator.clipboard.writeText(all); done(o.btn ? "Copied! Paste it into a message." : "Copied. Paste it into a message."); return; } catch (e) {}
    // No share sheet and no clipboard: a box to copy from, under the button (or on a card of its own)
    const box = document.createElement("textarea"); box.value = all; box.readOnly = true; box.rows = 3;
    box.style.cssText = "width:100%;font:inherit;font-size:calc(13px*var(--ts));margin:0;border:2px solid var(--line);border-radius:8px;padding:6px";
    const at = o.btn && (o.btn.closest(".smallbtns") || o.btn);   // under the win card's row of small buttons, not inside it
    if (at) { if (!at.nextElementSibling || at.nextElementSibling.tagName !== "TEXTAREA") at.after(box); else { at.nextElementSibling.select(); return; } }
    else openCard("Copy this", "Select it and copy it into a message.", [["Done", closeCard, true]], box);
    box.focus(); box.select();
  }
  // A finished puzzle's result to share: the game, level or size, time, and gold paw, with a link to the game.
  // Share my result, kept short (decided 2026-11-08): the game, then one line (the level as a fraction of the levels,
  // or the size, the time, the win streak and the gold paw), then the link. Long level names are left out.
  function shareResult(r, gold, btn, lost) {
    const name = document.querySelector("header h1").textContent.replace(/\u00AD/g, ""), bits = [];
    if (r && r.n != null && T) {
      const sel = $("levelSel") || $("size"), l = label(r.n), vals = sel ? [...sel.options].map(o => o.value) : [], i = vals.indexOf(String(r.n));
      bits.push(/^\d+ × \d+$/.test(l) ? l.replace(/ /g, "") : i >= 0 && vals.length > 1 ? `Level ${i + 1}/${vals.length}` : l.split(" · ")[0]);
    }
    if (!lost && r && r.ms != null && !timerHidden(T && T.name)) bits.push("⏱ " + clock(r.ms));
    const st = T ? streak(T.name).streak : 0;
    if (st > 1) bits.push(`🔥 ${st}`);
    if (gold) bits.push("🐾 Gold paw");
    if (lost) bits.push("😿 " + lost.replace(/!$/, ""));   // a lost puzzle's card title: "Out of lives", "Tangled"
    track(`${name} ${lost ? "loss" : "result"} shared`);
    sendLink(name, bits.length ? `${name}\n${bits.join(" · ")}` : name, location.origin + location.pathname, {btn});
  }
  // The Share card: a fresh copy of the puzzle, or the puzzle with the moves so far (when o.progress is given;
  // a game played against the clock, like Pounce, shares only the fresh level).
  // a link to the game's own page, with no puzzle in it: whoever opens it gets a puzzle of their own
  function shareGame(name) {
    track(`${name} shared the game`);
    sendLink(name, `Come and play ${name}!`, location.origin + location.pathname);
  }
  function shareCard(o) {
    if (sharePeek) { sharePeek.o = o; return; }   // the feedback card asking what Share would send (see sharedNow)
    const send = (data, what) => {
      track(`${o.name} shared${what ? " " + what : ""}`);
      const text = !data.p ? `Try this ${o.name} ${o.what || "puzzle"}!` : o.won ? `Here's my finished ${o.name} puzzle!` : `Can you help me with this ${o.name} puzzle?`;
      sendLink(o.name, text, shareUrl(data));
    };
    const won = o.won;
    const what = o.what || "puzzle";
    // two kinds of link (the owner, 2026-12-13): this exact puzzle (with progress, where the game can), or just the game
    openCard("Share", `Send a link to this exact ${what}, or just to ${o.name}.`, [
      [`Share this exact ${what}`, () => send(o.puzzle(), ""), true],
      ...(o.progress ? [[won ? "Share my solved board" : "Share with my progress", () => send(Object.assign(o.puzzle(), {p: o.progress()}), "with progress")]] : []),
      ["Share just the game", () => shareGame(o.name)],
      ["Cancel", closeCard],
    ]);
  }

  /* ---------- feedback ---------- */
  // Send feedback (2026-11-11: the beta games first, then every game the same day): a card to tell us what you think,
  // from the game's menu (and the Beta label beside a beta game's title). It's sent from the page to the owner's Google Form, whose
  // answers land in a Google Sheet, so the player stays in the game. Sent with it, to help put things right: the game,
  // the build, what the page says about the game in play (feedbackFor), a link to this puzzle, the screen and the
  // browser. Nothing else about the player, and nothing at all until they press Send. The form's questions are all
  // text and none is required; the Extra ones carry the build, the device and the link.
  const FEEDBACK_FORM = "https://docs.google.com/forms/d/e/1FAIpQLSd8Jj91hpbI2jH0R23oWbV-CZLogoxftmUdeb25Qmqe8cLryQ/";
  const FEEDBACK_FIELD = {kind: "entry.1677249528", message: "entry.353537297", game: "entry.278349968", details: "entry.1788484241",
    contact: "entry.1215492194", build: "entry.1018258034", device: "entry.1596067276", link: "entry.1931990482"};
  const FEEDBACK_KINDS = ["Love it", "Too hard", "Too easy", "Confusing", "Something's broken", "An idea"];
  // where it's offered: every game (false would keep it to the games in beta)
  const FEEDBACK_EVERYWHERE = true;
  const feedbackHere = slug => FEEDBACK_EVERYWHERE || BETA.some(g => g[1] === slug);
  // the page's part: {details() (a line about the game in play: level, settings…), share() (the share link's data for
  // this puzzle, or null), pause()}. Without share(), the link is the one the page's Share button would send (sharedNow).
  let feedbackPage = {};
  const feedbackFor = o => { feedbackPage = o || {}; };
  const feedbackDraft = {kind: "", message: "", contact: ""};
  // Try again (the owner, 2026-12-13): a puzzle finished over par offers the same puzzle again on its win card, to try for
  // par. puzzleNow() is the puzzle as dealt, as the page's Share would send it (the page deals it again with its own
  // openShared); retry(g, next, what, par) marks the new go: a Restart, so no gold paw, and as the puzzle's win already
  // counted, not counted again for moving up or down (g.retried holds the level that comes next, as the first win set it).
  function puzzleNow() {
    const b = $("linkBtn"); if (!b || typeof b.onclick !== "function") return null;
    const peek = sharePeek = {};
    try { b.onclick(); } catch (e) {} finally { sharePeek = null; }
    return peek.o && peek.o.puzzle ? peek.o.puzzle() : null;
  }
  const RETRIED = "This one already counted toward moving up.";
  function retry(g, next, what, par) {
    Object.assign(g, {restarted: true, slipped: true, retried: next, climbed: {next, line: RETRIED}});   // climbed: for a page using ladder.end
    closeCard(); note(`The same ${what} again: can you do it in ${par}?`, 4000);
    track(`${shownName(CURRENT)} tried again`);
  }
  const againBtn = (what, fn) => [`Try this ${what} again`, fn];
  // What the page's Share button would send, without opening its card: every game's Share calls shareCard with the
  // puzzle (and its progress, when it can share that), so it's pressed with sharePeek set and shareCard hands its o
  // here instead. The link carries the board as it is (with progress) when it fits the form's field, else the puzzle
  // as dealt; null when the page has nothing to share right now (no Share button, it's busy, or there's no puzzle yet:
  // Hide & Seek before the first box, whose Share says so in the note line, kept quiet here).
  let sharePeek = null;
  function sharedNow() {
    const b = $("linkBtn"); if (!b || typeof b.onclick !== "function") return null;
    const peek = sharePeek = {};
    try { b.onclick(); } catch (e) {} finally { sharePeek = null; }
    const o = peek.o;
    if (!o || !o.puzzle) return null;
    const puzzle = o.puzzle();
    if (o.progress) try { const url = shareUrl(Object.assign({}, puzzle, {p: o.progress()})); if (url.length <= 4000) return {url, progress: true}; } catch (e) {}
    return {url: shareUrl(puzzle)};
  }
  function feedbackInfo() {
    const slug = CURRENT, name = MODE_OF[slug] ? shownName(slug, true) : (rowOf(slug) || [document.querySelector("header h1") ? document.querySelector("header h1").textContent.replace(/\u00AD/g, "") : slug])[0];
    const sel = $("levelSel") || $("size");
    let details = "";
    try {   // the page's own line, else its level or size picker's choice
      details = feedbackPage.details ? feedbackPage.details() : sel && sel.selectedOptions[0] ? `${sel.id === "size" ? "Size" : "Level"} ${sel.selectedOptions[0].textContent.replace(/^(Level|Size)\s*/i, "")}` : "";
    } catch (e) {}
    let link = location.origin + location.pathname, puzzle = false;
    try {
      const s = feedbackPage.share ? (d => d && {url: shareUrl(d)})(feedbackPage.share()) : sharedNow();
      if (s && s.url.length <= 4000) { link = s.url; puzzle = s.progress ? "as it is" : true; }   // a longer one would be cut off in the form
    } catch (e) {}
    const mm = q => matchMedia(q).matches;
    const device = [`${innerWidth} × ${innerHeight}`, `${devicePixelRatio}×`, mm("(prefers-color-scheme: dark)") ? "dark" : "light",
      mm("(pointer: coarse)") ? "touch" : "mouse", document.documentElement.classList.contains("bigText") ? "big text" : "",
      sideways() ? "sideways" : "", `counted: ${window.goatcounter && window.goatcounter.count ? "yes" : "no"}`, navigator.userAgent].filter(Boolean).join(" · ");
    // the build: the page's BUILD, or (on the older pages, which don't share it) the ?v= that loaded games.js
    const v = document.querySelector('script[src*="games.js?v="]'), build = window.SITE_BUILD || (v ? v.getAttribute("src").split("?v=")[1] : "");
    return {slug, name: BETA.some(g => g[1] === slug) ? `${name} (beta)` : name, details, link, puzzle, device, build};
  }
  // post it to the form; resolves once it's gone (the form doesn't say whether it took it), rejects if it couldn't go
  async function sendFeedback(f) {
    const body = new URLSearchParams();
    for (const [k, v] of Object.entries(f)) if (FEEDBACK_FIELD[k] && v) body.append(FEEDBACK_FIELD[k], String(v).slice(0, 4000));
    const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 12000);
    try { await fetch(FEEDBACK_FORM + "formResponse", {method: "POST", mode: "no-cors", body, signal: ctl.signal}); }
    finally { clearTimeout(t); }
  }
  function feedbackCard() {
    if (feedbackPage.pause) try { feedbackPage.pause(); } catch (e) {}
    const info = feedbackInfo(), d = feedbackDraft;
    const box = document.createElement("div"); box.className = "feedback";
    const kinds = document.createElement("div"); kinds.className = "fbKinds"; kinds.setAttribute("role", "group"); kinds.setAttribute("aria-label", "What kind of feedback");
    for (const k of FEEDBACK_KINDS) {
      const b = document.createElement("button"); b.type = "button"; b.textContent = k; b.setAttribute("aria-pressed", String(d.kind === k));
      b.onclick = () => { d.kind = d.kind === k ? "" : k; for (const x of kinds.children) x.setAttribute("aria-pressed", String(x.textContent === d.kind)); };
      kinds.append(b);
    }
    const field = (label, el, hint) => {
      const l = document.createElement("label"); l.className = "fbField";
      const t = document.createElement("span"); t.textContent = label; l.append(t, el);
      if (hint) { const h = document.createElement("small"); h.textContent = hint; l.append(h); }
      return l;
    };
    const msg = Object.assign(document.createElement("textarea"), {rows: 4, maxLength: 4000, value: d.message, placeholder: "What happened, what you liked, what you'd change…"});
    msg.oninput = () => { d.message = msg.value; };
    const contact = Object.assign(document.createElement("input"), {type: "text", maxLength: 200, value: d.contact, autocomplete: "email", placeholder: "Email or name"});
    contact.oninput = () => { d.contact = contact.value; };
    const sent = document.createElement("p"); sent.className = "fbSent";
    sent.textContent = `Sent with it: ${info.name}, build ${info.build || "?"}${info.details ? ", " + info.details : ""}, ${info.puzzle ? `a link to this puzzle${info.puzzle === "as it is" ? " as you have it" : ""}` : "the page's address"}, your screen size, your browser's name and whether the visit counter loaded.`;
    box.append(kinds, field("Tell us more", msg), field("How can we reach you?", contact, "Only if you'd like a reply."), sent);
    const send = async () => {
      if (!d.kind && !d.message.trim()) { msg.focus(); msg.placeholder = "Pick one above, or write a few words here"; return; }
      const f = {kind: d.kind, message: d.message.trim(), contact: d.contact.trim(), game: info.name, details: info.details, build: info.build, device: info.device, link: info.link};
      const btn = $("card").querySelector(".btns button.primary"); if (btn) { btn.disabled = true; btn.textContent = "Sending…"; }
      try {
        await sendFeedback(f);
        track(`${info.name} feedback sent${d.kind ? ": " + d.kind : ""}`);
        Object.assign(d, {kind: "", message: "", contact: ""});
        openCard("Thank you!", f.contact ? "It's on its way. We'll write back if we can." : "It's on its way. Every note helps make the games better.", [["Close", closeCard, true]]);
      } catch (e) {
        // the note stays in feedbackDraft, so Try again (or Send feedback later) has it all back
        openCard("It didn't send", window.PREVIEW ? "This preview can't send it: on the site it goes straight to us. Your note is kept."
          : "It may be the connection. Your note is kept, so you can try again in a moment.", [["Try again", feedbackCard, true], ["Cancel", closeCard]]);
      }
    };
    openCard("Send feedback", `What do you think of ${info.name.replace(/ \(beta\)$/, "")}? Tell us anything: we read every note.`, [["Send", send, true], ["Cancel", closeCard]], box);
  }

  /* ---------- choosing toys ---------- */
  // The toy pictures a game uses, in colour order (each colour is one kind of toy). Tap one to leave it
  // out. o: {kinds (each {looks: [[picture, name]…]}), off (picture names left out), min (colours that
  // must keep a picture), src(picture) for its address, save(off)}.
  // o.why, when given, says what the game needs (shown when the toys picked aren't enough for it).
  function toyPicker(o) {
    const off = new Set(o.off), media = document.createElement("div"), grid = document.createElement("div");
    const tip = document.createElement("p"); tip.className = "tip"; tip.textContent = o.why || "Tap a toy to leave it out.";
    grid.className = "toypick";
    // every picker shows the whole library (CHEST), so the Toy chest looks the same from every game; a game counts its
    // colours from its own kinds (o.kinds), and leaves out the toys it doesn't have
    for (const k of CHEST) for (const [f, name] of k.looks) {
      const b = document.createElement("button"), img = document.createElement("img");
      img.src = o.src(f); img.alt = "";
      b.append(img); b.title = name[0].toUpperCase() + name.slice(1);
      b.setAttribute("aria-label", b.title); b.setAttribute("aria-pressed", String(!off.has(f)));
      b.onclick = () => { off.has(f) ? off.delete(f) : off.add(f); b.setAttribute("aria-pressed", String(!off.has(f))); check(); };
      grid.append(b);
    }
    const count = document.createElement("p"); count.className = "pickNote"; count.setAttribute("aria-live", "polite");
    media.append(tip, grid, count);
    openCard("Toy chest", "", [["Save", () => { closeCard(); o.save(off); }, true], ["Cancel", closeCard]], media);
    const save = $("card").querySelector(".btns button");
    function check() {
      const n = o.kinds.filter(k => k.looks.some(([f]) => !off.has(f))).length, short = n < o.min;
      const all = CHEST.filter(k => k.looks.some(([f]) => !off.has(f))).length;
      save.disabled = short; count.classList.toggle("bad", short);
      count.textContent = short ? `Keep toys in at least ${o.min} colours (${n} now).` : `${all} of ${CHEST.length} colours in play.`;
    }
    check();
  }
  // The toys left out are one choice for every game. Each game used to keep its own: the first
  // game opened since then brings its choice along. legacy: that game's old storage key.
  const TOYS = "catdoku.toys.v1";
  function toysOff(legacy) {
    let s = load(TOYS);
    if (!Array.isArray(s.off)) { s = {off: (legacy && load(legacy).off) || []}; save(TOYS, s); }
    return new Set(s.off);
  }
  function saveToys(off) { save(TOYS, {off: [...off]}); }
  // Colours that still have a toy in play.
  const toyColours = (kinds, off) => kinds.filter(k => k.looks.some(([f]) => !off.has(f))).length;
  // A game needing toys in more colours than are picked opens the toy chest, saying what it needs,
  // once nothing else (a walkthrough or a card) is up. o: as toyPicker, plus game (its name).
  function needToys(o, tries = 0) {
    if (!tries) { setTimeout(() => needToys(o, 1), 1200); return; }  // give a first-visit walkthrough time to start
    const n = toyColours(o.kinds, o.off());
    if (n >= o.min) return;
    if (document.querySelector(".spot") || $("overlay").classList.contains("show")) { if (tries < 200) setTimeout(() => needToys(o, tries + 1), 1500); return; }
    toyPicker({...o, off: o.off(), why: `${o.game} needs toys in at least ${o.min} colours. You have ${n}, so put some back in.`});
  }
  // Which of a kind's pictures to show, picked from those not left out (any, if all are).
  function pickLook(k, off) {
    const ok = k.looks.map((_, j) => j).filter(j => !off.has(k.looks[j][0])), from = ok.length ? ok : k.looks.map((_, j) => j);
    return from[Math.floor(Math.random() * from.length)];
  }

  /* ---------- number colours ---------- */
  // Games whose numbers each have a colour (Kit-Ten's tiles, Wind Up's balls of yarn, High Perch's and Open the
  // Door's squares and pads, Treat Time's treats, Catwalk's badges,
  // Scratch That's furniture, Hide & Seek's marker numbers) take them from here, in the
  // order the player picked, one choice for every game (the owner's call, 2026-11-23). Style 1, the rainbow, is
  // Kit-Ten's order round the colour wheel (the owner's chart, 2026-11-22), and every player starts on it; Style 2 is
  // Wind Up's, which jumps about so neighbouring numbers differ in colour and lightness. Each list is 1 to 10; past 10
  // a game goes round again or tints them, as it likes. The first time a player meets coloured numbers (after this
  // came in), a card asks which they prefer; Settings has the same choice. Kept in catdoku.numbers.v1: {style, asked}.
  const numbers = (() => {
    const KEY = "catdoku.numbers.v1", DARK = "#4E577D", INK = "#2A2530";
    const STYLES = {
      1: ["#8D78AD", "#7885BA", "#73A7AE", "#6AA673", "#B3B94B", "#ECA818", "#E16A4A", "#BD5538", "#B94588", DARK],
      2: ["#ECA818", DARK, "#E16A4A", "#73A7AE", "#B94588", "#B3B94B", "#7885BA", "#BD5538", "#8D78AD", "#6AA673"],
    };
    const LINE = "Style 1 is more intuitive for some people; Style 2 makes it easier to tell numbers apart.";
    const style = () => load(KEY).style === 2 ? 2 : 1;
    const colours = (s = style()) => STYLES[s];
    // n's colour and the ink for a number on it: dark, or white on spring blue (as Kit-Ten's 10 has always been)
    const look = (n, s) => { const bg = colours(s)[(n - 1) % 10]; return [bg, bg === DARK ? "#fff" : INK]; };
    const watchers = [];
    function set(s) { save(KEY, {...load(KEY), style: s, asked: true}); for (const f of watchers) f(); }
    // 1 to 10 in a row of squares, in one style (the same shape and numbers for both, so only the colours differ)
    function strip(s) {
      const el = document.createElement("span"); el.className = "numStrip"; el.setAttribute("aria-hidden", "true");
      for (let n = 1; n <= 10; n++) { const [bg, ink] = look(n, s), q = document.createElement("span"); q.style.background = bg; q.style.color = ink; q.textContent = n; el.append(q); }
      return el;
    }
    // the choice: the line, then the two styles as radio buttons, each its name over its strip. A tap picks it at once.
    function picker() {
      const box = document.createElement("div"); box.className = "numPick";
      const p = document.createElement("p"); p.className = "numLine"; p.textContent = LINE;
      const row = document.createElement("div"); row.className = "numWays"; row.setAttribute("role", "radiogroup"); row.setAttribute("aria-label", "Number colours");
      const btns = [1, 2].map(s => {
        const b = document.createElement("button"); b.type = "button"; b.className = "numWay"; b.setAttribute("role", "radio");
        b.setAttribute("aria-label", s === 1 ? "Style 1: the rainbow, in order round the colour wheel" : "Style 2: mixed, so neighbouring numbers look different");
        const name = document.createElement("span"); name.className = "numName"; name.textContent = `Style ${s}`;
        b.append(name, strip(s)); b.onclick = () => { set(s); sync(); }; row.append(b); return b;
      });
      const sync = () => btns.forEach((b, k) => b.setAttribute("aria-checked", String(style() === k + 1)));
      sync(); box.append(p, row); box.sync = sync;
      return box;
    }
    // Once, when nothing else (a walkthrough or a card) is up, a card asks which the player prefers.
    function ask(tries = 0) {
      if (load(KEY).asked || !$("overlay")) return;
      if (!tries) { setTimeout(() => ask(1), 1200); return; }   // give a first-visit walkthrough time to start
      if (document.querySelector(".spot") || $("overlay").classList.contains("show")) { if (tries < 400) setTimeout(() => ask(tries + 1), 1500); return; }
      save(KEY, {...load(KEY), asked: true});   // asked once, whatever they do with it
      const media = picker(), more = document.createElement("p"); more.className = "pickNote"; more.textContent = "You can change this any time in Settings.";
      media.append(more);
      openCard("Which do you prefer?", "", [["Done", closeCard, true]], media);
    }
    // A game with coloured numbers: redraw (called when the style changes, here or in Settings in another tab or
    // before coming back) and, the first time, ask.
    function watch(redraw) {
      watchers.push(redraw);
      let was = style();
      const back = () => { if (style() !== was) { was = style(); redraw(); } };
      watchers.push(() => { was = style(); });
      addEventListener("pageshow", back); addEventListener("focus", back);
      ask();
    }
    return {STYLES, style, colours, look, set, strip, picker, watch};
  })();

  /* ---------- first-time spotlight ---------- */
  // Teach a game on its own board: each step dims the whole screen except some squares (and, if it
  // names them, other things on the page such as a key above the board), outlines them in red, can
  // put marks on squares (a 🐱, ❌…, or a picture's file; a list of marks takes turns), and says one line over the board.
  // A tap or Space shows the next step; after the last, "Let's Play!" shows and `done` runs.
  // `pics` ({"🐱": "file.webp"}) shows a picture in place of that emoji in what the steps say.
  // `grid` is the element the squares fill, `w` × `h` squares; each step is
  // {say, lit: [[x, y]…], outline (default: lit), tone ("ok" outlines green, not red), marks: [[x, y, mark, size]…],
  // arrows: [{to: [x, y] (a corner between squares), from: [dx, dy] (the way the arrow comes in), size}],
  // els: [element, [elements] or a function returning either…], lines: [{edges: [[x1, y1, x2, y2]…], tone}], enter() and leave() to show
  // something on the board just while the step is up}.
  // shapes: [{poly}|{path, width}|{arrow, from}] in page pixels, or a function returning them (see show).
  // map: () => ({ox, oy, cw, ch}) in page pixels, when the squares don't simply fill `grid`.
  // finish: false leaves out "Let's Play!" (for a one-off tip in the middle of a game).
  // It covers the screen, so taps on it never reach the game (or start its timer), and the timer waits.
  // How to play plays the whole walkthrough. A first visit (the walkthrough starting by itself) keeps to the board and
  // its rules, as Apple's onboarding guidance asks (brief, interactive, optional): steps that only point at a tool or a
  // setting (Erase, Guess, Hint, Auto grade…) are kept back as tips, shown one at a time later, in context (tips, below).
  let helpTappedAt = 0;
  document.addEventListener("click", e => { if (e.target.closest && e.target.closest("#helpBtn")) helpTappedAt = Date.now(); }, true);
  const TIPS = "catdoku.tips.v1", SLUG = location.pathname.split("/").filter(Boolean).pop() || "";
  const resolveEls = els => (els || []).map(e => typeof e === "function" ? e() : e).flat().filter(Boolean);
  // where something a step points at shows: a switch, Share or the like lives in the game's menu, so while the menu's
  // shut the step points at ☰ Menu instead
  const onScreen = x => { const m = $("menuBtn"), p = $("menuPanel"); return m && x && x.closest && x.closest("#pageTools") || (m && p && p.hidden && x && x.closest && x.closest("#menuPanel")) ? m : x; };
  // where a page element can be found again on a later visit: its id, or the id of something in it and its class
  function findable(el) {
    if (el.id) return {id: el.id};
    const inner = el.querySelector && el.querySelector("[id]");
    return inner && el.classList[0] ? {id: inner.id, up: "." + el.classList[0]} : null;
  }
  function findEl(f) { const e = document.getElementById(f.id); return e && f.up ? e.closest(f.up) : e; }
  const isToolStep = st => !st.try && !st.enter && !(st.lit && st.lit.length) && !st.marks && !st.shapes && !st.lines && !st.arrows &&
    resolveEls(st.els).length && resolveEls(st.els).every(e => e.closest && e.closest(".actions,.bar,.toggles,main > .tools,#pageTools,#menuPanel") && findable(e));
  // A step about an on/off switch (Auto grade, Auto check…) isn't in the walkthrough at all: it's shown once, by
  // itself, the first time the player turns that switch on, which is when it means something (tips, below).
  const isSwitchStep = st => isToolStep(st) && resolveEls(st.els).every(e => e.closest(".toggles") && e.querySelector && e.querySelector("input[type=checkbox]"));
  function keepSwitchTips(steps) {
    if (!steps.length) return;
    const d = load(TIPS), shown = d[SLUG + ":shown"] || [];   // each is shown once ever, even if How to play runs again
    const left = steps.map(st => ({say: st.say, els: resolveEls(st.els).map(findable)})).filter(t => !shown.includes(t.say));
    if (left.length) d[SLUG + ":on"] = left; else delete d[SLUG + ":on"];
    save(TIPS, d);
  }
  function keepTips(steps) {
    const d = load(TIPS);
    d[SLUG] = steps.map(st => ({say: st.say, els: resolveEls(st.els).map(findable)}));
    d._at = Date.now();   // and the first tip waits a day: the walkthrough is enough for one visit
    save(TIPS, d);
  }


  /* ---------- keys ---------- */
  // Each game's keys, for the Keys card: press ? (on a computer, How to play ends by saying so). Undo (⌘Z or Ctrl+Z)
  // and full screen (F) are added where the page has them.
  const KEYS = {
    catdoku: ["Arrow keys: pick a square", "Space or Enter: a paw, then a cat"],
    yarn: ["Arrow keys: move, and lead the strand along from its end", "Space or Enter: start the strand on a ball, or cut it back"],
    patches: ["Arrow keys: pick a patch", "1 to 4: pick a fabric and sew it there", "Space or Enter: sew with the fabric picked", "Backspace: unpick the patch"],
    sunbeams: ["Arrow keys: move; while a sunbeam's started, stretch it", "Space or Enter: start a sunbeam, then let the light in", "Backspace: take away the sunbeam there", "Escape: drop one half made"],
    toybox: ["Arrow keys: pick a basket", "Space or Enter: send its front toys", "Shift+Space: send the other front toy"],
    pounce: ["Arrow keys: move", "Space or Enter: pick a toy, then swap it"],
    twirl: ["Arrow keys: move over the mat", "Space or Enter: tap the ribbon there"],
    toebeans: ["Arrow keys: move between the numbers and toe beans", "Space or Enter: tap the one picked"],
    knockitoff: ["Arrow keys or WASD: step"],
    hideseek: ["Arrow keys: pick a box", "Space or Enter: check it", "M: doodle a cat on it"],
    pawlette: ["Left and right: pick a pot", "Space: add a drop of it", "D: dye", "Backspace: empty the cup"],
    tangle: ["Arrow keys: pick a ball", "Space or Enter: pick it up; the arrows move it (Shift for big steps)", "Space, Enter or Escape: put it down"],
    catwalk: ["Arrow keys: pick a perch", "Space or Enter: tap it"],
    bubbles: ["Left and right: aim", "Space: bat", "Down: swap in the next bubble"],
    opendoor: ["Arrow keys: pick a square", "1 to 9: put in a number (Shift: a note)", "Backspace or 0: take it out", "N: notes on or off", "Escape: let go of the square"],
    tunnelrun: ["Arrow keys: pick a piece", "Space or Enter: turn it (Shift turns it back)", "Shift with an arrow: slide its track"],
    copycat: ["Arrow keys: pick a box", "Space or Enter: open it"],
    nightlight: ["Arrow keys: pick a cat", "Space or Enter: tap it"],
    daylight: ["Arrow keys: pick a cat", "Space or Enter: tap it"],
    unravel: ["Arrow keys: go from peg to peg", "Space or Enter: start there, go on to it, or wind back to it"],
    tailchase: ["Arrow keys or WASD: steer", "Space: pause"],
    keyboardcat: ["Letters: type a word", "Enter: try it", "Backspace: take a letter off", "Space: mix the keys"],
    iffits: ["Tab: pick a piece", "Arrow keys: move it", "R or Space: turn it (Shift turns it back)", "F: flip it"],
    highperch: ["Arrow keys: pick a square", "1 to 9: put in a height (Shift: a note)", "Backspace or 0: take it out", "N: notes on or off", "Escape: let go of the square"],
    fuzzyspelling: ["Left and right: pick a toy", "Up and down: slide it"],
    catastrophe: ["1 to 9: knock over that pot"],
    laserpointer: ["Arrow keys: pick a mirror", "Space or Enter: tip it"],
    blanket: ["Arrow keys: move over the bed and round its edge", "Space or Enter: a slot rolls a ball in; a square gets a cat mark", "D, X or .: a dot"],
    boing: ["Arrow keys: along a surface, or up and down to another", "Space or Enter: put a spring there, or turn the one there", "Delete or Backspace: take it back", "G: go"],
    yarngolf: ["Left and right arrows: aim (with Shift, further)", "Up and down arrows: harder or softer (with Shift, more)", "Space or Enter: hit", "Escape: stop aiming"],
    tapetrap: ["Arrow keys: pick a square", "Space or Enter: lay tape or take it up (on a cat: show its reach)", "X or .: a dot, for a square that stays bare", "Backspace: clear the square"],
    treattime: ["Arrow keys: pick a pile", "Space: put it back or take it out", "K or Enter: mark it to stay"],
    luckynine: ["Arrow keys: move round the pile", "Space or Enter: pick a number, then its partner (a 9 clears on its own)", "Escape: put the pick down"],
    cushionstack: ["Arrow keys: move up and down the stack", "Space or Enter: flip that cushion and everything above it"],
    clawmarks: ["Arrow keys: move over the open sheet", "Space or Enter: mark a square with a claw mark, or take the mark off", "S: swap the slant, on the swipe level"],
    kaleidocat: ["Left and right arrows: pick a pane", "Space or Enter: turn it a quarter clockwise"],
    wildcatmap: ["Pick: Tab or the arrow keys move between the names, Space or Enter picks one", "List and Type: type a name and press Enter (List: the up and down arrows pick from the list)"],
    scenttrail: ["Left and right arrows: pick a word to sniff", "Space or Enter: follow it"],
    pawball: ["Left arrow or Z: left paw", "Right arrow or M: right paw", "Space or Down: launch the ball"],
    morningstretch: ["Letters: put them in the word", "Backspace: take the last letter back", "Tap a letter in the word to take it back"],
    upatree: ["Letters: change the letter picked, or type a whole word", "Enter: climb with the word typed", "Backspace: take a letter off, or with none typed, step back down a perch"],
    toydoku: ["Arrow keys: pick a square", "1 to 9: put in a toy", "Backspace or 0: take it out", "N: notes on or off", "Escape: let go of the square"],
    pickpile: ["Arrow keys: pick a block that's free", "Space or Enter: take it"],
    scratchthat: ["Arrow keys: move round the room", "Space or Enter: tap", "P: a post", "X or .: a dot", "Backspace: clear"],
    magnets: ["Arrow keys: pick a square", "Letters: put one up", "Backspace: take a letter down", "Space: turn to the other word"],
    purrfect: ["Arrow keys: pick a square", "Digits: type a number (two quickly for 10 and up)", "Backspace: take it out"],
    atlas: ["Arrow keys: move round the map", "Type your answer and press Enter"],
    pawstcards: ["1 to 7: ask Pinecone about that kind", "Left and Right arrows: go through her postcards", "Type your answer and press Enter"],
    catburglar: ["Arrow keys: move the crosshair", "Space or Enter: tap there"],
    catpile: ["1 to 3: pick a clump", "Arrow keys: move it", "R: turn it", "Space: put it down"],
    fishbones: ["Arrow keys: go from bone to bone", "Space or Enter: pick one up, then put it down on another", "Escape: let go"],
    stash: ["Tab: move between the cats, toys, rooms and notes", "Space or Enter on a cat or toy: pick it up; on a room's name: put it there", "Space or Enter on a note: cross it off, or back"],
    knitpick: ["Arrow keys: pick a letter", "Space or Enter: the first letter, then the last"],
    junkdrawer: ["Letters: type a word", "Backspace: take a letter off", "Arrow keys: move round the tray", "Enter: add the letter there to your word", "Space (or Enter after typing): try the word", "Escape: let go"],
    birdwatch: ["1 to 9: tap that pane (laid out like a keypad)", "Arrow keys and Space: pick a pane and tap it", "P: pause"],
    shelflife: ["Arrow keys: pick a cubby", "Space: pick a ball, swap, or spin"],
    meowbile: ["Arrow keys: pick a kind of toy", "1 to 9: weigh it", "Backspace or 0: take the weight away", "Escape: let go"],
    kittencaboodle: ["Letters: type the word", "Backspace: take a letter off", "Enter, Tab or Down: the next kitten still asleep", "Up or Shift+Tab: back one"],
    windup: ["Arrow keys: move", "Down, Space or Enter: drop", "P: pause", "S: shake", "L: de-fluff", "N: drop the floor"],
    lmnopom: ["Left and right: move", "Up or X: turn", "Down: fall faster", "Space or Enter: drop", "P: pause", "S: swat"],
    lmnofit: ["1, 2, 3: pick a piece", "X: turn it", "Arrow keys: move it", "Enter: put it in", "S: swat"],
    windowledges: ["Arrow keys: pick a window", "1 to 9: put in a digit (Shift: a note)", "Backspace or 0: take it out", "N or P: notes on or off", "Escape: let go"],
    bedhog: ["Arrow keys: pick a square", "Space or Enter: pick up the cat there, then put it down", "Arrow keys, holding a cat: slide it", "Escape: put it back"],
    warmspot: ["Arrow keys: pick a square", "Space or Enter: pick up the cat there, then put it down", "Arrow keys, holding a cat: shuffle it along", "Escape: put it back"],
    movingday: ["Arrow keys: move round the room", "Space or Enter: unpack a box, pick a thing up, then put it down on another", "A: put the thing picked up away", "E: eat it", "1 to 3: give it to a cat", "Escape: let go"],
    catshuffle: ["Arrow keys: pick a square", "Space: slide the piece there, or turn the knob (Shift turns it back)", "Shift with an arrow: shift its row or column"],
    mewhue: ["Arrow keys: pick a square", "Shift with an arrow: slide its row or column that way"],
    kitten: ["Arrow keys: pick a tile", "Space or Enter: add it to the chain (on the chain's last tile: join it)", "Escape: let go"],
    zoomies: ["Arrow keys: pick a square", "Space or Enter: pick a square, then another to join the pair (or part it)", "C: the next line colour", "Escape: let go"],
    crossstitch: ["Arrow keys: pick a square", "Space or Enter: stitch it, or take the stitch out", "X or .: a dot, for a square that stays empty", "Backspace: clear the square", "Shift with an arrow: carry what you put down along the row or column"],
    tango: ["Arrow keys: pick a square", "Space or Enter: tap it (one toy, then the other, then empty)"],
    pounceup: ["Left and right (or tap): steer, or walk along a shelf", "Up, W or Space: pounce (unless Pounce by herself is on)", "P (or Space): pause"],
    pawlinko: ["Setting up: arrows move the next piece, Enter places it, R flips a perch, Space throws", "Left and right: aim (Shift for big steps)", "Down, Space or Enter: knock it off", "X: swap in the next thing", "Placing a perch: arrows move it, R flips it, Enter puts it there", "Winding a strand: arrows pick one, Enter winds it", "Escape: put a helper away"],
  };
  const keyboardish = () => matchMedia("(hover: hover) and (pointer: fine)").matches;
  function keysCard() {
    const list = [...(KEYS[CURRENT] || [])];
    if ($("undoBtn")) list.push("⌘Z or Ctrl+Z: undo");
    if (document.querySelector(".zoombox")) list.push("+ and −: zoom");
    if (document.querySelector(".fsBtn")) list.push("F: full screen");
    list.push("?: these keys");
    const ul = document.createElement("ul"); ul.className = "keysList";
    for (const k of list) { const li = document.createElement("li"), i = k.indexOf(": "); const b = document.createElement("b"); b.textContent = k.slice(0, i); li.append(b, k.slice(i)); ul.append(li); }
    openCard("Keyboard Shortcuts", "", [["Close", closeCard, true]], ul);
  }
  document.addEventListener("keydown", e => {
    if (e.key !== "?" || e.ctrlKey || e.metaKey || e.altKey || !CURRENT || !KEYS[CURRENT] || $("overlay").classList.contains("show")) return;
    if (/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName) || e.target.isContentEditable) return;
    // during a walkthrough (whose last step says "Press ? for the keys"), ? ends it, as Skip does, and opens them
    if (document.querySelector(".spot")) { if (!endSpot) return; endSpot(); }
    e.preventDefault(); keysCard();
  });

  let endSpot = null;   // the walkthrough that's up: how to end it, as Skip does
  function spotlight(o) {
    const tip = o.finish === false;
    // on a computer, the whole walkthrough ends by pointing to the keys (not a short lesson on one new thing, o.lesson)
    if (!tip && !o.lesson && CURRENT && KEYS[CURRENT] && keyboardish() && !o.steps.some(st => st.keysStep))
      o = {...o, steps: [...o.steps, {say: "Keyboard instructions, press “?”", keysStep: true, els: [o.grid]}]};
    if (!tip) {   // switches are taught when they're turned on, never in the walkthrough
      const sw = o.steps.filter(isSwitchStep);
      if (sw.length && sw.length < o.steps.length) { o = {...o, steps: o.steps.filter(st => !isSwitchStep(st))}; keepSwitchTips(sw); }
    }
    if (!tip && Date.now() - helpTappedAt > 2000) {   // a first visit: tools and settings wait for later
      // a step marked later: true waits too (for How to play, or as a tip if what it points at can be found again)
      const isLater = st => isToolStep(st) || (st.later && !st.try);
      const later = o.steps.filter(isLater);
      if (later.length && later.length < o.steps.length) {
        o = {...o, steps: o.steps.filter(st => !isLater(st))};
        keepTips(later.filter(st => resolveEls(st.els).length && resolveEls(st.els).every(findable)));
      }
    }
    else if (!tip) { const d = load(TIPS); if (d[SLUG]) { delete d[SLUG]; save(TIPS, d); } }   // the whole walkthrough covers them
    const wrap = o.grid.parentElement, layer = document.createElement("div"), ns = "http://www.w3.org/2000/svg";
    layer.className = "spot"; layer.tabIndex = 0; layer.setAttribute("role", "dialog"); layer.setAttribute("aria-live", "polite");
    document.body.append(layer);
    let k = -1, frame = 0, ticker = null, holes = [];
    // while an interactive step is up, a tap outside what it lights (and the bar) goes nowhere
    const guard = e => {
      if (!holes.length || e.target.closest && e.target.closest(".spotBar")) return;
      const x = e.clientX, y = e.clientY;
      if (!holes.some(([x1, y1, x2, y2]) => x >= x1 && x <= x2 && y >= y1 && y <= y2)) { e.preventDefault(); e.stopPropagation(); }
    };
    for (const ev of ["pointerdown", "click"]) window.addEventListener(ev, guard, true);
    const steps = () => o.steps;
    const svgEl = (t, a) => { const e = document.createElementNS(ns, t); for (const n in a) e.setAttribute(n, a[n]); return e; };
    // Bring the board (and anything else the steps light) into view first.
    {
      const tops = [wrap, ...o.steps.flatMap(st => (st.els || []).map(e => typeof e === "function" ? e() : e).flat().map(onScreen))].map(e => e.getBoundingClientRect());
      const top = Math.min(...tops.map(r => r.top)), bottom = Math.max(...tops.map(r => r.bottom));
      if (top < 0 || bottom > innerHeight) scrollBy(0, bottom - top < innerHeight ? (top + bottom - innerHeight) / 2 : top - 8);
    }
    function show() {
      const st = o.steps[k], g = o.grid.getBoundingClientRect(), b = wrap.getBoundingClientRect(), W = innerWidth, H = innerHeight;
      // where the squares are: worked out from the grid element, or given by the game (o.map) when its
      // squares don't fill the element (a margin round the mat, zoom…)
      const m = o.map ? o.map() : {ox: g.left + o.grid.clientLeft, oy: g.top + o.grid.clientTop, cw: o.grid.clientWidth / o.w, ch: o.grid.clientHeight / o.h};
      const {cw, ch, ox, oy} = m;
      const X = x => ox + x * cw, Y = y => oy + y * ch, lit = st.lit || [];
      // each thing to light is an element, or a list of elements lit together as one box
      const els = (st.els || []).map(e => {
        if (typeof e === "function") e = e();   // for things the game redraws while the step is up
        const rs = [...new Set((Array.isArray(e) ? e : [e]).map(onScreen))].map(x => x.getBoundingClientRect()), p = 5;
        const l = Math.min(...rs.map(r => r.left)), t = Math.min(...rs.map(r => r.top)), r = Math.max(...rs.map(r => r.right)), btm = Math.max(...rs.map(r => r.bottom));
        return {x: l - p, y: t - p, w: r - l + 2 * p, h: btm - t + 2 * p};
      });
      layer.innerHTML = "";
      layer.classList.toggle("trying", !!(st.try && !st.tried));
      const svg = svgEl("svg", {viewBox: `0 0 ${W} ${H}`, width: W, height: H, "aria-hidden": "true"});
      // Shapes in page pixels (for boards that aren't squares): {poly: [[x, y]…]} is lit and outlined,
      // {path: [[x, y]…], width} is a lit band along a line (a track), {arrow: [x, y], from: [dx, dy]}.
      const shapes = (typeof st.shapes === "function" ? st.shapes() : st.shapes) || [];
      // everything dims except the holes cut in a mask
      const mask = svgEl("mask", {id: "spotMask", maskUnits: "userSpaceOnUse", x: 0, y: 0, width: W, height: H});
      mask.append(svgEl("rect", {x: 0, y: 0, width: W, height: H, fill: "#fff"}));
      for (const [x, y] of lit) mask.append(svgEl("rect", {x: X(x) - 0.5, y: Y(y) - 0.5, width: cw + 1, height: ch + 1, fill: "#000"}));
      for (const r of els) mask.append(svgEl("rect", {x: r.x, y: r.y, width: r.w, height: r.h, rx: 6, fill: "#000"}));
      const ptsOf = pts => pts.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join("");
      for (const sh of shapes) {
        if (sh.poly) mask.append(svgEl("path", {d: ptsOf(sh.poly) + "Z", fill: "#000"}));
        if (sh.path) mask.append(svgEl("path", {d: ptsOf(sh.path) + (sh.closed ? "Z" : ""), fill: "none", stroke: "#000", "stroke-width": sh.width, "stroke-linejoin": "round", "stroke-linecap": "round"}));
      }
      const defs = svgEl("defs", {}); defs.append(mask); svg.append(defs);
      svg.append(svgEl("rect", {x: 0, y: 0, width: W, height: H, class: "dim", mask: "url(#spotMask)"}));
      const sw = Math.max(3, cw * 0.07);
      for (const group of st.outline || [lit]) {   // red lines where the outlined squares meet the rest
        const set = new Set(group.map(([x, y]) => y * o.w + x)), has = (x, y) => x >= 0 && y >= 0 && x < o.w && y < o.h && set.has(y * o.w + x);
        let e = "";
        for (const [x, y] of group) {
          if (!has(x, y - 1)) e += `M${X(x)} ${Y(y)}H${X(x + 1)}`;
          if (!has(x, y + 1)) e += `M${X(x)} ${Y(y + 1)}H${X(x + 1)}`;
          if (!has(x - 1, y)) e += `M${X(x)} ${Y(y)}V${Y(y + 1)}`;
          if (!has(x + 1, y)) e += `M${X(x + 1)} ${Y(y)}V${Y(y + 1)}`;
        }
        svg.append(svgEl("path", {d: e, class: "edge" + (st.tone === "ok" ? " ok" : ""), "stroke-width": sw}));
      }
      // outlines round page elements and shapes keep one thickness (the squares' depends on their size)
      for (const r of els) svg.append(svgEl("rect", {x: r.x, y: r.y, width: r.w, height: r.h, rx: 6, class: "edge", "stroke-width": 3.5}));
      for (const ln of st.lines || []) {   // lines along chosen square edges, [x1, y1, x2, y2] in squares
        const e = ln.edges.map(([x1, y1, x2, y2]) => `M${X(x1)} ${Y(y1)}L${X(x2)} ${Y(y2)}`).join("");
        svg.append(svgEl("path", {d: e, class: "edge" + (ln.tone === "ok" ? " ok" : ""), "stroke-width": sw * 1.4}));
      }
      for (const [x, y, m, size] of st.marks || []) {   // x, y can fall between squares; size is in squares
        const v = Array.isArray(m) ? m[frame % m.length] : m;
        if (/\.(webp|png|svg)$/.test(v)) {   // a picture, such as Catdoku's Higgins
          const d = cw * (size || 0.72);
          svg.append(svgEl("image", {href: v, x: X(x + 0.5) - d / 2, y: Y(y + 0.5) - d / 2, width: d, height: d}));
          continue;
        }
        const t = svgEl("text", {x: X(x + 0.5), y: Y(y + 0.56), "text-anchor": "middle", "dominant-baseline": "middle",
          "font-size": cw * (size || (v === "❌" ? 0.42 : 0.56))});
        t.textContent = v; svg.append(t);
      }
      // a bold arrow with its tip at (ax, ay), coming in from direction (dx, dy); size is a square's width
      const arrow = (ax, ay, dx, dy, size) => {
        const n = Math.hypot(dx, dy), ux = dx / n, uy = dy / n, tx = ax + ux * 3, ty = ay + uy * 3, len = Math.max(34, size * 0.95), hd = Math.max(13, size * 0.32);
        const tail = [tx + ux * len, ty + uy * len], base = [tx + ux * hd, ty + uy * hd], px = -uy * hd * 0.62, py = ux * hd * 0.62;
        const shaft = `M${tail[0]} ${tail[1]}L${base[0]} ${base[1]}`, head = `M${tx} ${ty}L${base[0] + px} ${base[1] + py}L${base[0] - px} ${base[1] - py}Z`;
        for (const [cls, w] of [["arrowLine back", Math.max(10, size * 0.2)], ["arrowLine", Math.max(5, size * 0.1)]]) svg.append(svgEl("path", {d: shaft, class: cls, "stroke-width": w}));
        svg.append(svgEl("path", {d: head, class: "arrowHead", "stroke-width": Math.max(3, size * 0.06)}));
      };
      for (const {to: [gx, gy], from: [dx, dy], size} of st.arrows || []) arrow(X(gx), Y(gy), dx, dy, (size || 1) * cw);   // pointing at a point between squares; size in squares
      for (const sh of shapes) {
        if (sh.poly) svg.append(svgEl("path", {d: ptsOf(sh.poly) + "Z", class: "edge" + (st.tone === "ok" ? " ok" : ""), "stroke-width": 3.5, "stroke-linejoin": "round"}));
        if (sh.arrow) arrow(sh.arrow[0], sh.arrow[1], sh.from[0], sh.from[1], sh.size || 40);
      }
      layer.append(svg);
      // An interactive step (st.try): the player does it on the real board. Only its lit squares and lit page elements
      // (a button to press first, say) take taps; a tap anywhere else does nothing (see guard, below).
      holes = st.try && !st.tried ? [
        ...(lit.length ? [[Math.min(...lit.map(([x]) => X(x))), Math.min(...lit.map(([, y]) => Y(y))), Math.max(...lit.map(([x]) => X(x + 1))), Math.max(...lit.map(([, y]) => Y(y + 1)))]] : []),
        ...els.map(r => [r.x, r.y, r.x + r.w, r.y + r.h]),
        ...shapes.filter(sh => sh.poly).map(sh => { const xs = sh.poly.map(p => p[0]), ys = sh.poly.map(p => p[1]); return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]; })] : [];
      layer.dataset.holes = JSON.stringify(holes.map(h => h.map(Math.round)));   // where taps go through (handy for tests)
      // the bar: a dot for each step, and Skip (or, for a single tip, Got it)
      const bar = document.createElement("div"); bar.className = "spotBar";
      if (steps().length > 1) {
        const dots = document.createElement("span"); dots.className = "dots"; dots.setAttribute("aria-hidden", "true");
        steps().forEach((_, i) => { const d = document.createElement("i"); if (i === k) d.className = "on"; dots.append(d); });
        bar.append(dots);
      }
      else bar.style.paddingLeft = "6px";
      const skip = document.createElement("button"); skip.type = "button"; skip.textContent = steps().length > 1 ? "Skip" : "Got it";
      skip.addEventListener("pointerdown", e => e.stopPropagation()); skip.addEventListener("click", e => { e.stopPropagation(); end(); });
      bar.append(skip); bar.addEventListener("pointerdown", e => e.stopPropagation()); layer.append(bar);
      // the bar goes to the top when what the step lights is down by the bottom, so it never covers it
      if (els.some(r => r.y + r.h > H - 90) || lit.some(([, y]) => Y(y + 1) > H - 90)) { bar.style.bottom = "auto"; bar.style.top = "max(14px, env(safe-area-inset-top))"; }
      const say = document.createElement("div"); say.className = "say";
      say.style.left = `${b.left + b.width * 0.04}px`; say.style.width = `${b.width * 0.92}px`;
      const bw = document.createElement("b"); sayWith(bw, st.say);
      const tap = document.createElement("small");
      // "Tap to go on" only on the first step: after that the dots say there's more, and the fewer words the better
      tap.textContent = st.try ? (st.tried ? "" : st.try.tip || "") : k === 0 && steps().length > 1 ? "Tap to go on" : "";
      if (!tap.textContent) tap.hidden = true;
      const card = document.createElement("span"); card.className = "card"; card.append(bw, tap);
      if (!st.say && !tap.textContent) card.style.display = "none";   // a practice board's glow can go without words
      say.append(card); layer.append(say);
      // The words go over the board where they cover the least of the lit squares (and, among those,
      // nearest the middle), so they never sit on what the step is pointing at if they can help it.
      const sh = say.offsetHeight, l = say.offsetLeft, r = l + say.offsetWidth;
      // things to keep clear of: the lit squares and page elements, and any arrows
      const keep = lit.map(([x, y]) => [X(x), Y(y), X(x + 1), Y(y + 1)]);
      for (const r of els) keep.push([r.x, r.y, r.x + r.w, r.y + r.h]);
      const arrowBox = (ax, ay, dx, dy, size) => {
        const n = Math.hypot(dx, dy), len = Math.max(34, size * 0.95) + 8, bx = ax + dx / n * len, by = ay + dy / n * len;
        keep.push([Math.min(ax, bx) - 8, Math.min(ay, by) - 8, Math.max(ax, bx) + 8, Math.max(ay, by) + 8]);
      };
      for (const {to: [gx, gy], from: [dx, dy], size} of st.arrows || []) arrowBox(X(gx), Y(gy), dx, dy, (size || 1) * cw);
      for (const sh of shapes) {
        if (sh.arrow) arrowBox(sh.arrow[0], sh.arrow[1], sh.from[0], sh.from[1], sh.size || 40);
        if (sh.poly) { const xs = sh.poly.map(p => p[0]), ys = sh.poly.map(p => p[1]); keep.push([Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]); }
        // a band along a line counts only lightly: words may cross a track, but not sit on what's lit
        if (sh.path) for (let i = 0; i < sh.path.length; i += 4) { const [x, y] = sh.path[i]; keep.push([x - sh.width / 2, y - sh.width / 2, x + sh.width / 2, y + sh.width / 2, 0.02]); }
      }
      let best = b.top + b.height / 2 - sh / 2, bestCost = Infinity;
      for (let t = b.top + 4; t <= b.bottom - sh - 4; t += 4) {
        let cover = 0;
        for (const [x1, y1, x2, y2, weight = 1] of keep) {
          const w = Math.min(r, x2) - Math.max(l, x1), h = Math.min(t + sh, y2) - Math.max(t, y1);
          if (w > 0 && h > 0) cover += w * h * weight;
        }
        const cost = cover * 1000 + Math.abs(t + sh / 2 - (b.top + b.height / 2));
        if (cost < bestCost) { bestCost = cost; best = t; }
      }
      say.style.top = `${best}px`;
      layer.setAttribute("aria-label", `${steps().length > 1 ? `Step ${k + 1} of ${steps().length}. ` : ""}${st.say}.${tap.textContent ? ` ${tap.textContent}.` : ""}`);
    }
    // Emoji in the words keep their own colours (no outline) on a pale chip, and never start a line
    // on their own: each sticks to the word before it.
    function sayWith(el, text) {
      for (const part of text.split(" ")) {
        const w = document.createElement("span"); w.className = "w";
        for (const bit of part.split(/(\p{Extended_Pictographic}(?:\uFE0F)?)/u)) {
          if (!bit) continue;
          if (/\p{Extended_Pictographic}/u.test(bit)) {
            const e = document.createElement("span"); e.className = "emo";
            if (o.pics && o.pics[bit]) { const im = document.createElement("img"); im.src = o.pics[bit]; im.alt = bit; e.append(im); }   // a picture in place of this emoji
            else e.textContent = bit;
            w.append(e);
          }
          else w.append(bit);
        }
        if (el.childNodes.length) {
          const prev = el.lastChild;   // an emoji word sticks to the word before it
          if (/^\p{Extended_Pictographic}/u.test(part)) { prev.append(" ", ...w.childNodes); continue; }
          el.append(" ");
        }
        el.append(w);
      }
    }
    const redraw = () => k >= 0 && k < o.steps.length && show();
    function close() {
      clearInterval(ticker); removeEventListener("resize", redraw); removeEventListener("scroll", redraw); document.removeEventListener("pointerup", onUp, true); document.removeEventListener("keyup", onUp, true);
      for (const ev of ["pointerdown", "click"]) window.removeEventListener(ev, guard, true);
      for (const f of new Set(o.steps.map(st => st.restore).filter(Boolean))) f();   // Your turn steps: the board as it was
      holes = []; layer.remove(); if (endSpot === end) endSpot = null; if (o.done) o.done();
    }
    // Skip (or Escape): the walkthrough ends here, and counts as seen; How to play has it all again.
    function end() { const was = o.steps[k]; if (was && was.leave) was.leave(); k = o.steps.length; close(); }
    endSpot = end;
    // after a tap on an interactive step's squares: once it's done, say so in green and go on
    // (checked for a moment after each tap, as a move can finish after a short slide or animation)
    function tried(n = 0) {
      setTimeout(() => {
        const st = o.steps[k];
        if (!st || !st.try || st.tried) return;
        if (!st.try.done()) { if (n < 15) tried(n + 1); return; }
        st.tried = true; st.tone = st.try.tone || "ok"; if (st.try.yes != null) st.say = st.try.yes;   // tone: "bad" for a deliberate wrong move (red)
        if (st.try.after) st.try.after();   // what the board shows once the move is made (a shake, a flash)
        show(); setTimeout(() => { if (o.steps[k] === st) next(); }, st.try.wait ?? (st.try.yes ? 1400 : st.try.after ? 1100 : 350));   // wait: how long the result shows (a win effect)   // a quick step needs no pause
      }, 60);
    }
    const onUp = () => tried(0);
    document.addEventListener("pointerup", onUp, true);
    document.addEventListener("keyup", onUp, true);   // a step done on the real keyboard (Keyboard Cat's gold key)
    function next(e) {
      if (e) { e.preventDefault(); e.stopPropagation(); }
      const was = o.steps[k]; if (was && was.leave) was.leave();
      if (++k >= o.steps.length) {   // all done: "Let's Play!" shows over the board and fades by itself
        close();
        if (o.finish === false) return;   // a one-off tip in the middle of a game just goes away
        const go = document.createElement("div"); go.className = "spotGo"; go.setAttribute("aria-hidden", "true");
        const b = document.createElement("b"); b.textContent = "Let's Play!"; go.append(b); wrap.append(go);
        setTimeout(() => go.remove(), 1300);
        return;
      }
      frame = 0; if (o.steps[k].enter) o.steps[k].enter();
      // bring what this step lights into view if it's off the screen
      const rs = (o.steps[k].els || []).map(e => typeof e === "function" ? e() : e).flat().map(onScreen).map(x => x.getBoundingClientRect());
      if (rs.length) {
        const top = Math.min(...rs.map(r => r.top)), bottom = Math.max(...rs.map(r => r.bottom));
        if (bottom > innerHeight - 8) scrollBy(0, bottom - innerHeight + 24); else if (top < 8) scrollBy(0, top - 24);
      }
      show();
      setTimeout(redraw, 350);   // and again once the page has settled (a message line can shift things)
      const here = o.steps[k]; if (here.auto) setTimeout(() => { if (o.steps[k] === here) next(); }, here.auto);   // auto: ms, a step that goes on by itself (a picture to look at)
    }
    addEventListener("resize", redraw); addEventListener("scroll", redraw, {passive: true});
    // The page can also shift under the layer with no scroll or resize (a message line coming or
    // going above the board), so follow the grid wherever it goes while the layer is up.
    let was = "";
    (function follow() {
      if (!layer.isConnected) return;
      const g = o.grid.getBoundingClientRect(), now = `${g.left} ${g.top} ${g.width} ${g.height}`;
      if (was && now !== was) redraw();
      was = now; requestAnimationFrame(follow);
    })();
    layer.addEventListener("pointerdown", next);
    layer.addEventListener("keydown", e => {
      if (e.key === "Escape") { e.preventDefault(); end(); }   // Escape cancels, as everywhere on Apple's platforms
      else if (e.key === " " || e.key === "Enter") next(e);   // on an interactive step too, so the keyboard never gets stuck
    });
    ticker = setInterval(() => { const st = o.steps[k]; if (st && (st.marks || []).some(m => Array.isArray(m[2]))) { frame++; show(); } }, 900);
    next(); layer.focus({preventScroll: true});
  }

  /* ---------- switches ---------- */
  // A setting that's on or off (Auto check, Numbers, Slower…), written once. G.switch({id, label, line, key, of, save,
  // change, can, tip, warn}) draws it in the menu's Settings (or, before the menu is made, in a row of switches in the page,
  // which the menu then takes), its name with its line under it. key names the setting in of (the page's settings, or
  // a function giving them), kept with save(); change(on) runs after. can() false leaves it as it was (Toe Beans,
  // mid-move). tip is shown once, pointing at the switch, the first time it's turned on. Gives back the box, whose
  // .sync() shows the setting again when the page changed it itself.
  const SWITCH_TIPS = {}, SWITCHES = [];
  // A setting changed on the Settings page mid-puzzle (one that can cost a life or the gold paw) waits for the next
  // game: freshClock calls this as a new one starts, and it's put in then, once the new puzzle is set up.
  function takePending() {
    const all = load(PENDING), mine = CURRENT && all[CURRENT]; if (!mine || !Object.keys(mine).length) return;
    setTimeout(() => {
      for (const {o, box, of} of SWITCHES) if (o.key in mine) {
        const v = !!mine[o.key]; delete mine[o.key];
        if (!!of()[o.key] !== v) { of()[o.key] = v; if (o.save) o.save(); box.sync(); if (o.change) o.change(v); }
      }
      save(PENDING, all);
    });
  }
  function makeSwitch(o) {
    const of = () => typeof o.of === "function" ? o.of() : o.of;
    const opt = document.createElement("div"); opt.className = "opt";
    opt.innerHTML = '<label class="toggle"><input type="checkbox"><span class="sw"></span><span class="swName"></span></label>';
    const box = opt.querySelector("input"); box.id = o.id;
    emoText(opt.querySelector(".swName"), o.label);
    // a switch that can cost the gold paw (paw in SETTINGS) is drawn as the games draw such tools: its name in brick
    // red with a small crossed-out paw (the owner, 2026-11-12), as on the Settings page
    if ((SETTINGS[MODE_OF[CURRENT || SLUG] || CURRENT || SLUG] || []).some(e => e.key === o.key && e.paw)) {
      opt.classList.add("costsPaw"); const m = document.createElement("span"); m.className = "pawMark"; m.title = "Costs the gold paw";
      m.setAttribute("aria-hidden", "true"); opt.querySelector(".swName").append(m);
    }
    // the line shows only on a switch that can cost a life or the gold paw (o.warn); on the rest it's read out, not shown
    if (o.line) {
      const s = document.createElement("span"); s.className = o.warn ? "hint" : "hint quiet"; s.id = o.id + "Line"; emoText(s, o.line);
      opt.append(s); box.setAttribute("aria-describedby", s.id);
    }
    box.sync = () => { box.checked = !!of()[o.key]; };
    box.sync();
    SWITCHES.push({o, box, of});
    box.addEventListener("change", () => {
      if (o.can && !o.can()) { box.sync(); return; }
      of()[o.key] = box.checked; if (o.save) o.save();
      if (CURRENT) { byGame(CURRENT, o.key); const all = load(PENDING); if (all[CURRENT] && o.key in all[CURRENT]) { delete all[CURRENT][o.key]; save(PENDING, all); } }
      if (o.change) o.change(box.checked);
    });
    if (o.tip) SWITCH_TIPS[o.id] = o.tip;
    let list = $("menuSettings");
    if (!list) {
      list = document.querySelector("main .bar.toggles.switches");
      if (!list) { list = document.createElement("div"); list.className = "bar toggles switches"; (document.querySelector("main") || document.body).append(list); }
    }
    list.append(opt);
    return box;
  }

  // Pompoms (L-M-N-O-Pom, all four modes): on, the letters are fuzzy pompoms; off (Reduce visual clutter), plain fridge
  // magnets (the owner, 2026-12-06). One setting for the game, kept in POMS; change(on) redraws.
  function pomSwitch(change) {
    const d = {poms: load(POMS).poms !== false};
    return makeSwitch({id: "pomTgl", label: "Pompoms", line: "Fuzzy pompoms; off, plain fridge magnets", key: "poms", of: d,
      save: () => { const all = load(POMS); all.poms = d.poms; save(POMS, all); }, change});
  }

  // Slower (Apple asks games to offer difficulty accommodations, such as more time to react): a switch, #slowTgl, in an
  // action game's settings, kept on this device for each game; while it's on the game runs at two-thirds speed.
  // Returns a function giving the factor to stretch the game's times by (1, or 1.5 with Slower on).
  const SLOWER = "catdoku.slower.v1";
  function slower(slug) {
    const d = {[slug]: !!load(SLOWER)[slug]};
    makeSwitch({id: "slowTgl", label: "Slower", line: "Everything moves at two-thirds speed", key: slug, of: d,
      save: () => { const all = load(SLOWER); all[slug] = d[slug]; save(SLOWER, all); byGame(slug, "slower"); }});
    return () => d[slug] ? 1.5 : 1;
  }

  /* ---------- sound ---------- */
  // Sound effects (the owner's call, 2026-11-14: on by default; turned off on the Settings page, for every game at once
  // or game by game, or with Sound in a game's own ☰ Menu). Every sound is made as it plays (Web Audio: oscillators,
  // noise and filters), each the owner's pick from a listening page of candidates. A game can also play a recording
  // (G.sound.clip, kept for the Moonpie games), loaded once the sound has started. A browser plays nothing
  // until the first tap or key, so the sound starts then. The page tells Safari it's background sound ("ambient"), so it
  // plays alongside someone's music and an iPhone's silent switch mutes it.
  // G.sound.play(name, o) plays one: the shared ones below (tap, put, wrong, hint, win, gold, lose; the win, gold-paw and
  // lose cards and the hint play theirs themselves) or a game's own, added with G.sound.define({name: (t, o) => ...})
  // from the pieces in G.sound.kit. Kept on this device: catdoku.sound.v2, {slug: false} for a game turned off.
  const SOUND = "catdoku.sound.v2";
  const soundOn = slug => load(SOUND)[slug] !== false;
  const sound = (() => {
    let ctx = null, master = null, noiseBuf = null;
    const clips = {}, wanted = {};   // recordings: name -> decoded sound, and name -> file (from the site's top folder)
    const VOLUME = .47;   // as loud as the listening page was when the owner picked (59 of 100)
    // How long each note, thump or swoosh lasts, as a share of how long it was when the owner picked it: they went on
    // too long (the owner, 2026-11-14). A sound's notes still start when they did; each one is shorter (its attack,
    // hold, glide and fade together). The shortest, 0.06 s or less (clicks, ticks), stay as they are.
    const LENGTH = .55;
    // gV, gL: the sound playing now's own volume and length, when the owner set one on its row (ADJ, below)
    let gV = 1, gL = 1;
    const shorter = dur => dur <= .06 ? 1 : (.06 + (dur - .06) * LENGTH * gL) / dur;
    const squeeze = (r, fs) => fs && fs.map(([x, v]) => [x * r, v]);
    const subs = [], Z = .0001;
    const here = () => CURRENT || SLUG;
    const on = () => soundOn(here());
    let stuck = null, remade = 0;
    function context() {
      if (!ctx) {
        const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
        try { if (navigator.audioSession) navigator.audioSession.type = "ambient"; } catch (e) {}
        try { ctx = new AC(); } catch (e) { return null; }
        const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -12; comp.knee.value = 8; comp.ratio.value = 4;
        master = ctx.createGain(); master.gain.value = VOLUME; master.connect(comp); comp.connect(ctx.destination);
        noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
        const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
        for (const name in wanted) if (!clips[name]) fetchClip(name);   // (a recording already in works in any context)
      }
      if (ctx.state !== "running" && !document.hidden) {
        ctx.resume().catch(() => {});
        // An iPhone can leave the sound stuck after a call, Siri or another app's sound ("interrupted", or suspended
        // for good), and then it stays silent whatever's tapped (Twirl's feedback, 2026-11-16). If a tap hasn't
        // got it going within a moment, start afresh (no more than once in 5 seconds).
        if (!stuck) stuck = setTimeout(() => {
          stuck = null;
          if (!ctx || ctx.state === "running" || document.hidden || !on() || Date.now() - remade < 5000) return;
          remade = Date.now(); drop(); context();
        }, 600);
      } else if (!document.hidden && !ticking) {
        // An iPhone can also say the sound is running when it's silent, its clock stopped: after going back to a
        // page it kept in memory, or after the feedback card's keyboard (Bed Hog's feedback, 2026-11-17). If the clock
        // hasn't moved a moment after a tap, start afresh too.
        const c = ctx, was = c.currentTime;
        ticking = setTimeout(() => {
          ticking = null;
          if (c !== ctx || c.state !== "running" || c.currentTime !== was || document.hidden || !on() || Date.now() - remade < 5000) return;
          remade = Date.now(); drop(); context();
        }, 400);
      }
      return ctx;
    }
    let ticking = null;
    function drop() { const old = ctx; ctx = null; if (old) try { old.close(); } catch (e) {} }   // the next tap makes a new one
    // the first tap or key (and every one after, in case the phone suspended it) starts the sound, if it's on
    const wake = () => { if (on()) context(); };
    addEventListener("pointerdown", wake, true); addEventListener("keydown", wake, true); addEventListener("touchend", wake, true);
    document.addEventListener("visibilitychange", () => { if (!ctx) return; if (document.hidden) ctx.suspend().catch(() => {}); else if (on()) ctx.resume().catch(() => {}); });
    // Leaving the page (to the front page, Settings or another game) lets the sound go altogether: a page an iPhone
    // keeps in memory and brings back with Back otherwise came back with its sound silent for good (Bed Hog's feedback,
    // 2026-11-17). The first tap back makes it afresh.
    addEventListener("pagehide", () => drop());

    /* the pieces every sound is made of (t: when, in the context's seconds) */
    const rnd = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.floor(Math.random() * a.length)];
    function path(param, t, fs) { param.setValueAtTime(fs[0][1], t + fs[0][0]); for (let i = 1; i < fs.length; i++) param.exponentialRampToValueAtTime(fs[i][1], t + fs[i][0]); }
    function env(param, t, a, peak, dur, hold = 0) {
      peak *= gV;
      param.setValueAtTime(Z, t); param.exponentialRampToValueAtTime(Math.max(peak, Z * 2), t + a);
      if (hold) param.setValueAtTime(Math.max(peak, Z * 2), t + a + hold);
      param.exponentialRampToValueAtTime(Z, t + Math.max(dur, a + hold + .01));
    }
    function vibrato(param, t, dur, rate, depth, depthEnd) {
      const l = ctx.createOscillator(), lg = ctx.createGain(); l.frequency.value = rate;
      lg.gain.setValueAtTime(depth, t); if (depthEnd !== undefined) lg.gain.linearRampToValueAtTime(depthEnd, t + dur);
      l.connect(lg); lg.connect(param); l.start(t); l.stop(t + dur + .05);
    }
    function filt(type, f, q = 1, to = master) { const b = ctx.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; b.connect(to); return b; }
    function tone({f, fs, type = "sine", t, dur, vol = .3, a = .005, hold = 0, out = master, vib}) {
      const r = shorter(dur); dur *= r; a *= r; hold *= r; fs = squeeze(r, fs);
      const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type;
      if (fs) path(o.frequency, t, fs); else o.frequency.setValueAtTime(f, t);
      if (vib) vibrato(o.frequency, t, dur, vib[0], vib[1], vib[2]);
      env(g.gain, t, a, vol, dur, hold); o.connect(g); g.connect(out); o.start(t); o.stop(t + dur + .05);
    }
    function noise({t, dur, vol = .3, a = .003, hold = 0, type = "bandpass", f = 1000, fs, q = 1, out = master, trem}) {
      const r = shorter(dur); dur *= r; a *= r; hold *= r; fs = squeeze(r, fs);
      const s = ctx.createBufferSource(), b = ctx.createBiquadFilter(), g = ctx.createGain();
      s.buffer = noiseBuf; b.type = type; b.Q.value = q;
      if (fs) path(b.frequency, t, fs); else b.frequency.setValueAtTime(f, t);
      env(g.gain, t, a, vol, dur, hold); s.connect(b); b.connect(g);
      if (trem) { const tg = ctx.createGain(); tg.gain.value = 1 - trem[1]; vibrato(tg.gain, t, dur, trem[0], trem[1], trem[2]); g.connect(tg); tg.connect(out); }   // a flutter: [rate, depth, depth at the end]
      else g.connect(out);
      s.start(t, rnd(0, 1.5)); s.stop(t + dur + .05);
    }
    // something struck: a few partials, each dying away at its own rate, and a tick of noise for the hit
    function modal({t, parts, vol = .3, click = 2500, clickVol = .25}) {
      for (const [f, amp, decay] of parts) tone({f, t, dur: decay, vol: vol * amp, a: .002});
      if (click) noise({t, dur: .012, vol: clickVol * vol * 2, f: click, q: 1.2, a: .001});
    }
    function bell({f, t, dur = 1.2, vol = .15, ratio = 3.5, index = 2}) {
      dur *= shorter(dur);
      const c = ctx.createOscillator(), m = ctx.createOscillator(), mg = ctx.createGain(), g = ctx.createGain();
      c.frequency.value = f; m.frequency.value = f * ratio;
      mg.gain.setValueAtTime(f * index, t); mg.gain.exponentialRampToValueAtTime(f * .02, t + dur);
      m.connect(mg); mg.connect(c.frequency); env(g.gain, t, .003, vol, dur); c.connect(g); g.connect(master);
      c.start(t); m.start(t); c.stop(t + dur + .05); m.stop(t + dur + .05);
    }
    function mallet({f, t, dur = .5, vol = .2}) {   // a marimba's note
      tone({f, t, dur, vol, a: .003}); tone({f: f * 3.93, t, dur: dur * .22, vol: vol * .3, a: .002});
      noise({t, dur: .01, vol: vol * .3, f: f * 6, q: 2, a: .001});
    }
    function musicBox({f, t, dur = 1, vol = .14}) {
      tone({f, t, dur, vol, a: .002}); tone({f: f * 2, t, dur: dur * .5, vol: vol * .35, a: .002}); tone({f: f * 5.04, t, dur: .12, vol: vol * .2, a: .001});
    }
    // a cat-ish voice: a buzzy tone through two vowel filters, with a rolled "rr" (trem: [rate, depth])
    function voice({t, fs, dur, vol = .5, formants = [[700, 5], [1250, 6]], trem, type = "sawtooth", a = .02}) {
      const r = shorter(dur); dur *= r; a *= r; fs = squeeze(r, fs);
      const o = ctx.createOscillator(), sum = ctx.createGain(), g = ctx.createGain(); o.type = type; path(o.frequency, t, fs);
      // each vowel filter [f, q], or [f, q, f1] gliding from f to f1 (a meow's "mi-ow")
      for (const [f, q, f1] of formants) { const b = ctx.createBiquadFilter(); b.type = "bandpass"; b.frequency.setValueAtTime(f, t); if (f1) b.frequency.exponentialRampToValueAtTime(f1, t + dur); b.Q.value = q; o.connect(b); b.connect(sum); }
      env(g.gain, t, a, vol, dur);
      if (trem) { const tg = ctx.createGain(); tg.gain.value = 1 - trem[1]; vibrato(tg.gain, t, dur, trem[0], trem[1]); sum.connect(tg); tg.connect(g); }
      else sum.connect(g);
      g.connect(master); o.start(t); o.stop(t + dur + .05);
    }
    const whoosh = (t, f0, f1, dur, vol) => noise({t, dur, vol, a: dur * .35, fs: [[0, f0], [dur, f1]], q: 1.3});
    const thump = (t, vol = .45, f = 130) => { tone({fs: [[0, f], [.08, f * .55]], t, dur: .1, vol}); noise({t, dur: .06, vol: vol * .6, type: "lowpass", f: 500}); };
    const tick = (t, vol = .2, f = 3000) => noise({t, dur: .015, vol, f, q: 3, a: .001});
    const boing = (t, low = 140, high = 420, dur = .55, vol = .3) => tone({fs: [[0, low], [.05, high], [dur, high * .9]], t, dur, vol, vib: [11, high * .2, 0]});
    // a voice more alive (the owner's call for a better chirp, meow and yawn, 2026-11-14): the pitch follows a path with a
    // little wobble, each vowel filter its own path ({fs, q, g}), breath (noise through the same filters) mixes in, and a
    // rolled "rr" (trem [rate, depth, depth at the end]) can fade as the sound opens up
    function voice2({t, fs, dur, vol = .5, formants, breath = 0, trem, vib, a = .03}) {
      const r = shorter(dur); dur *= r; a *= r; fs = squeeze(r, fs);
      const o = ctx.createOscillator(), sum = ctx.createGain(), g = ctx.createGain(); o.type = "sawtooth"; path(o.frequency, t, fs);
      if (vib) vibrato(o.frequency, t, dur, vib[0], vib[1]);
      const src = [o];
      if (breath) { const s = ctx.createBufferSource(), bg = ctx.createGain(); s.buffer = noiseBuf; bg.gain.value = breath * 6; s.connect(bg); src.push(bg); s.start(t, rnd(0, 1.5)); s.stop(t + dur + .05); }
      for (const fm of formants) {
        const b = ctx.createBiquadFilter(), fg = ctx.createGain(); b.type = "bandpass"; b.Q.value = fm.q; fg.gain.value = fm.g ?? 1;
        path(b.frequency, t, squeeze(r, fm.fs)); for (const x of src) x.connect(b); b.connect(fg); fg.connect(sum);
      }
      env(g.gain, t, a, vol, dur);
      if (trem) { const tg = ctx.createGain(); tg.gain.value = 1 - trem[1]; vibrato(tg.gain, t, dur, trem[0], trem[1], trem[2]); sum.connect(tg); tg.connect(g); }
      else sum.connect(g);
      g.connect(master); o.start(t); o.stop(t + dur + .05);
    }
    // the better sounds of 2026-11-14, as on the listening page: a cat's chirp ("brrp"), a hiss, water (a bubble is a little
    // sine that rises as it closes; drops, splashes, pours and dunks are made of them), a meow, a big yawn (low < 1 for a
    // person's), scratching on sisal, a fabric rustle and a crinkle
    const chirp = (t, vol = .45, up = 1) => voice2({t, dur: .22, vol, a: .012, fs: [[0, 520 * up], [.08, 800 * up], [.22, 640 * up]],
      formants: [{fs: [[0, 650], [.22, 950]], q: 4}, {fs: [[0, 1500], [.22, 1950]], q: 6, g: .7}], trem: [34, .75, .1], breath: .06});
    const hiss = (t, dur = .6, vol = .38) => {
      noise({t, dur: .05, vol: vol * 1.2, type: "highpass", f: 3500, a: .002});
      noise({t: t + .01, dur, vol, a: .02, hold: dur * .45, f: 4200, q: .8, trem: [13, .25]});
      noise({t: t + .01, dur, vol: vol * .5, a: .02, hold: dur * .45, type: "highpass", f: 6500, trem: [17, .2]});
      noise({t: t + .01, dur: dur * .6, vol: vol * .25, a: .02, f: 1400, q: 1.5}); };
    const bubble = (t, f, vol = .12) => tone({fs: [[0, f], [.03, f * 2.2]], t, dur: .045, vol, a: .002});
    const plip = (t, vol = .22) => { bubble(t, 650, vol); bubble(t + .06, 1300, vol * .3); };
    const splash = (t, size = 1) => {
      noise({t, dur: .32 * size, vol: .35 * size, type: "lowpass", fs: [[0, 3500], [.32 * size, 800]], a: .004});
      noise({t, dur: .16, vol: .12 * size, type: "highpass", f: 3200, a: .003});
      for (let i = 0; i < 10 * size; i++) bubble(t + rnd(.02, .45 * size), rnd(600, 1800), .1); };
    const pour = (t, dur = .9) => { noise({t, dur, vol: .2, type: "lowpass", f: 900, a: .08, hold: dur * .5, trem: [8, .3]}); for (let i = 0; i < 28; i++) bubble(t + rnd(.03, dur * .9), rnd(500, 1500), .07); };
    const dunk = (t, size = 1) => {
      tone({fs: [[0, 180], [.12, 420]], t, dur: .14, vol: .3 * size, a: .005});
      noise({t, dur: .18, vol: .2 * size, type: "lowpass", fs: [[0, 1600], [.18, 500]], a: .004});
      for (let i = 0; i < 6; i++) bubble(t + rnd(.06, .35), rnd(500, 1300), .08); };
    const meow = (t, vol = .5) => voice2({t, dur: .62, vol, a: .05, fs: [[0, 420], [.1, 620], [.3, 700], [.62, 430]], vib: [6, 10],
      formants: [{fs: [[0, 350], [.15, 800], [.4, 900], [.62, 450]], q: 5}, {fs: [[0, 1900], [.15, 1700], [.4, 1300], [.62, 900]], q: 7}, {fs: [[0, 3000], [.62, 2600]], q: 8, g: .4}], breath: .12});
    const yawn = (t, vol = .45, low = 1) => voice2({t, dur: 1.2, vol, a: .12, fs: [[0, 560 * low], [.25, 640 * low], [.8, 330 * low], [1.2, 250 * low]], vib: [5, 8],
      formants: [{fs: [[0, 500], [.35, 950], [.9, 700], [1.2, 400]], q: 4}, {fs: [[0, 1600], [.35, 1350], [1.2, 900]], q: 5}], breath: .25});
    const scratching = t => { for (let i = 0; i < 7; i++) { const at = t + i * .16 + rnd(0, .03), up = i % 2;
      noise({t: at, dur: .12, vol: .3, a: .01, fs: [[0, up ? 1400 : 2600], [.12, up ? 2600 : 1300]], q: 1.2, trem: [70 + rnd(0, 30), .7]});
      noise({t: at, dur: .1, vol: .08, type: "lowpass", f: 500}); } };
    const rustle = t => { for (let i = 0; i < 3; i++) { const at = t + i * .035 + rnd(0, .015);
      noise({t: at, dur: .06, vol: .12, a: .012, fs: [[0, rnd(2200, 3200)], [.06, rnd(1400, 2000)]], q: .9, trem: [55 + rnd(0, 25), .55]}); } };
    const crinkle = (t, n = 9, span = .14) => { for (let i = 0; i < n; i++) noise({t: t + rnd(0, span), dur: .008, vol: rnd(.06, .16), type: "highpass", f: rnd(3500, 6500), a: .001}); };
    const purr = t => noise({t, dur: 1.2, vol: .3, type: "lowpass", f: 220, a: .15, hold: .6, trem: [26, .8]});   // a soft purr (made, not Moonpie's)
    const slideDown = (t, f0 = 1100, f1 = 330, dur = .65, vol = .18) => tone({fs: [[0, f0], [dur, f1]], t, dur, vol, a: .03, hold: dur * .6, vib: [6, 14]});
    // recordings: G.sound.clip(name, file) to have one ready (fetched once the sound starts), kit.clip(name, t, vol) to play
    // it as it is (not shortened); kit.clip says false if it isn't there yet
    function fetchClip(name) {
      fetch(HOME + wanted[name]).then(r => r.ok ? r.arrayBuffer() : Promise.reject(r.status))
        .then(b => new Promise((ok, bad) => ctx.decodeAudioData(b, ok, bad))).then(buf => { clips[name] = buf; }).catch(() => {});
    }
    function clip(name, t, vol = 1) {
      const buf = clips[name]; if (!buf) return false;
      const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = buf; g.gain.value = vol * gV; s.connect(g); g.connect(master); s.start(t); return true;
    }
    // rec(name, vol): a recording from sounds/ (the owner's Keeps from Clip Bench, CC0 from Freesound: ARTWORK.md), as a
    // sound; it's fetched once sound starts, and the first play before it's in is silent
    const want = name => { if (wanted[name]) return; wanted[name] = `sounds/${name}.mp3`; if (ctx) fetchClip(name); };
    const rec = (name, vol = 1) => { want(name); return later(name, vol); };
    // later(): a shared sound that's a recording, fetched only in a game that uses it (G.sound.get, or play by its name)
    const later = (name, vol = 1) => Object.assign((t, o = {}) => { want(name); clip(name, t, vol * (o.k ?? 1)); }, {need: name});
    const PENTA = [523, 587, 659, 784, 880, 1047, 1175, 1319, 1568, 1760, 2093, 2349, 2637, 3136];
    const kit = {rec, clip, tone, noise, modal, bell, mallet, musicBox, voice, voice2, whoosh, thump, tick, boing, chirp, hiss, bubble, plip, splash, pour, dunk, meow, yawn, scratching, rustle, crinkle, purr, slideDown, filt, vibrato, rnd, pick, PENTA};

    // the moments every game shares (the owner's picks)
    const SOUNDS = {
      tap: t => modal({t, parts: [[880, 1, .05], [2200, .4, .03]], vol: .3, click: 3000}),   // wood block
      put: t => thump(t, .4, 200),   // felt thump
      wrong: t => tone({f: 110, type: "square", t, dur: .2, vol: .12, out: filt("lowpass", 650)}),   // a low buzz
      hint: t => [1319, 1568, 1976].forEach((f, i) => bell({f, t: t + i * .06, dur: .45, vol: .08, ratio: 2.01, index: .6})),   // sparkle
      win: t => [1047, 1319, 1568, 2093].forEach((f, i) => musicBox({f, t: t + i * .13, dur: i === 3 ? 1.6 : .8})),   // music box (the marimba ta-da until 2026-11-14)
      gold: t => [523, 784, 1047, 1319].forEach((f, i) => bell({f, t: t + i * .02, dur: 2.6, vol: .08, ratio: 3.5, index: 1.6})),   // big bells
      lose: t => { mallet({f: 659, t, dur: .4, vol: .18}); mallet({f: 523, t: t + .22, dur: .7, vol: .18}); },   // oh well
      // the logic games' moments (the owner's picks for Cat Logic, 2026-11-14), for any game that has them: putting
      // something in is put (above), a rule broken (Auto check's red) is wrong
      mark: t => { noise({t, dur: .02, vol: .12, type: "highpass", f: 4000}); noise({t: t + .01, dur: .03, vol: .08, f: 2500, q: 2}); },   // a pencil tick: a note, a dot, a paw
      erase: t => tone({fs: [[0, 900], [.05, 500]], t, dur: .05, vol: .15}),   // a soft pop out
      life: t => { tone({f: 330, type: "triangle", t, dur: .14, vol: .25}); tone({f: 247, type: "triangle", t: t + .13, dur: .24, vol: .25}); },   // a soft bonk: a life lost (G.lives)
      undo: t => tone({fs: [[0, 900], [.08, 500]], type: "triangle", t, dur: .08, vol: .12}),   // a rewind blip (G.history)
      bookmark: t => noise({t, dur: .08, vol: .2, fs: [[0, 2000], [.08, 3500]], q: .8, a: .01}),   // a page flick (G.guesser)
      back: t => whoosh(t, 2400, 600, .3, .2),   // a rewind swoosh: Return to Bookmark
      line: t => mallet({f: pick(PENTA.slice(5, 10)), t, dur: .35, vol: .1}),   // a soft note: a row, column or region done
      // Objects and actions (the owner's picks, 2026-11-14): one thing doing one thing sounds the same in every game; a
      // game points its own moment at one of these (G.sound.get). o.k scales the loudness (Pawlinko's harder hits).
      spring: (t, o = {}) => boing(t, 140, 420, .55, .3 * (o.k ?? 1)),   // something bounces off a spring: a cartoon boing
      springSet: t => boing(t, 300, 520, .3, .16),   // a spring put down: a little sproing
      yarnLand: (t, o = {}) => thump(t, .3 * (o.k ?? 1), 130),   // yarn lands or bumps: a soft thump
      yarnGrow: (t, o = {}) => noise({t, dur: .04, vol: .14 * (o.k ?? 1), f: 600, q: 1, a: .005}),   // a strand of yarn grows: a yarn tick
      yarnWind: later("fabric-grab-07"),   // yarn wound back: a fabric grab (a recording)
      pompomLand: (t, o = {}) => noise({t, dur: .08, vol: .4 * (o.k ?? 1), f: 350, q: 1, a: .01}),   // a pompom or fluffball lands: a fluffy thup
      glassKnock: (t, o = {}) => modal({t, parts: [[1500, 1, .15], [2600, .4, .08]], vol: .14 * (o.k ?? 1)}),   // dull glass
      glassOver: later("splash-01"),   // a glass of water knocked over, a spill: a splash (a recording)
      mugKnock: (t, o = {}) => { modal({t, parts: [[260, 1, .1], [700, .5, .06], [1800, .2, .03]], vol: .32 * (o.k ?? 1)}); thump(t, .25 * (o.k ?? 1), 100); },   // a heavy clunk
      tape: () => {},   // a paw or yarn on tape: silent since 2026-11-17 (the owner hated the sticky thhp) until a better one's found
      lemon: later("hiss-2", .15),   // a lemon: a hiss (a recording, at 15%: every hiss is this one, the owner, 2026-11-15)
      candle: t => noise({t, dur: .4, vol: .4, type: "lowpass", fs: [[0, 400], [.25, 1500], [.4, 800]], a: .12}),   // too close to a candle: a fwoomp
      catnip: t => tone({f: 600, t, dur: 1.0, vol: .12, a: .1, hold: .5, vib: [7, 80]}),   // rolling in catnip: a wobbly slide
      bell: later("toy-jingle-08", .6),   // a bell knocked: a toy jingle (a recording)
      fish: t => { tone({f: 1319, type: "triangle", t, dur: .08, vol: .15}); tone({f: 1976, type: "triangle", t: t + .07, dur: .14, vol: .15}); },   // a fish treat: two notes up
      box: (t, o = {}) => { const p = o.p ?? 1; noise({t, dur: .07, vol: .35, f: 420 * p, q: 1, a: .005}); thump(t, .12, 140 * p); },   // a cardboard box opened: a flap
      mirror: t => modal({t, parts: [[2600, 1, .08], [5200, .3, .05]], vol: .12, click: 0}),   // a mirror tipped: a tink
      magnet: t => { tick(t, .3, 1800); tone({fs: [[0, 140], [.1, 70]], t, dur: .12, vol: .1}); noise({t, dur: .08, vol: .05, type: "lowpass", f: 400}); },   // a magnet put on: a click
      catWakes: later("yawn-snore"),   // a cat wakes up: a yawn and a snore (a recording; the made big yawn is out: the owner hates it)
      catSettles: t => purr(t),   // a cat settles in to nap: a soft purr
      catCheers: later("chirp-purr-02"),   // a cat cheers: Chirp-purr 2 (a recording; Chirp-purr 4 until the owner swapped it, 2026-11-15)
      catFound: later("chirp-06"),   // a cat found or freed: a chirp (a recording)
      catRuns: t => { for (let i = 0; i < 10; i++) thump(t + i * .07, .1, 170 + (i % 2) * 25); },   // a pitter-patter run
      catPounce: t => tone({fs: [[0, 260], [.14, 620]], t, dur: .14, vol: .2, a: .01}),   // a soft boing
      catLands: t => thump(t, .4, 140),   // soft paws
      shake: t => { for (let i = 0; i < 4; i++) whoosh(t + i * .1, i % 2 ? 2200 : 1200, i % 2 ? 1200 : 2200, .08, .14); },   // a swish back and forth (90%, twice as long: ADJ)
      wipe: t => noise({t, dur: .5, vol: .3, fs: [[0, 800], [.25, 2400], [.5, 900]], q: 3, a: .05, hold: .25}),   // squeegee
      // the word games' moments (Cat Spells and Curious Cat, 2026-11-14)
      key: t => modal({t, parts: [[1800, 1, .03], [4000, .3, .02]], vol: .2, click: 3500}),   // a letter typed or changed: a key tap
      word: t => [1047, 1319, 1568].forEach((f, i) => mallet({f, t: t + i * .07, dur: .3, vol: .12})),   // a word found: a run of notes
      chime: t => bell({f: 1568, t, dur: .5, vol: .07, ratio: 2.01, index: .6}),   // a piece in its place: a soft chime
      swish: t => whoosh(t, 1200, 2200, .1, .15),   // a soft swish
    };
    // the owner's own volume and length for a sound, from its row on the listening page: [volume, length]
    const ADJ = {catSettles: [2, 1.3], shake: [.9, 2]};
    function play(name, o = {}, delay = 0) {
      const f = SOUNDS[name]; if (f && f.need) want(f.need);
      if (!f || !on() || document.hidden || !ctx) return;
      if (ctx.state !== "running") {   // still waking (the tap that wakes it plays its sound once it's up, if that's soon)
        const asked = Date.now(), c = ctx;
        c.resume().then(() => { if (c === ctx && c.state === "running" && Date.now() - asked < 400) play(name, o, delay); }).catch(() => {});
        return;
      }
      const [v, l] = ADJ[name] || [1, 1]; gV = v; gL = l;
      try { f(ctx.currentTime + .01 + delay, o); } catch (e) { console.error("sound", name, e); } finally { gV = 1; gL = 1; }
    }
    function set(v) {
      const slug = here(), all = load(SOUND); if (v) delete all[slug]; else all[slug] = false; save(SOUND, all);
      if (v) { context(); play("tap"); }
      subs.forEach(f => f(v));
    }
    return {play, set, on, kit, context, define: map => Object.assign(SOUNDS, map), adjust: map => Object.assign(ADJ, map), get: name => SOUNDS[name] && (SOUNDS[name].need && want(SOUNDS[name].need), (t, o) => {   // a shared sound for a game's own name, with its own volume and length
        const [v, l] = ADJ[name] || [1, 1], pv = gV, pl = gL; gV = pv * v; gL = pl * l;
        try { SOUNDS[name](t, o); } finally { gV = pv; gL = pl; } }),
      clip: (name, file) => { wanted[name] = file; if (ctx) fetchClip(name); },
      out: () => master, onChange: f => subs.push(f), get ctx() { return ctx; }};
  })();
  // Sound in a game's own ☰ Menu (added after the page's own switches)
  function soundSwitch() {
    const d = {sound: sound.on()};
    makeSwitch({id: "soundTgl", label: "Sound", line: "Sound effects (Settings turns them off for every game)", key: "sound", of: d,
      save: () => sound.set(d.sound)});
    sound.onChange(v => { d.sound = v; const b = $("soundTgl"); if (b) b.checked = v; });
  }

  /* ---------- every game's settings, for the Settings page ---------- */
  // The Settings page (settings/) doesn't run the games' scripts, so this says where each game keeps each setting:
  // SETTINGS[slug] is a list of {key, name, line, def (its value when nothing's saved), row (one of ROWS, for a setting
  // the page's top rows set for every game at once), warn (it can cost a life or the gold paw, so changed on the page
  // mid-puzzle it waits for the next game), at ([storage key, field]; else the game's own store, field settings.key),
  // inv (a row setting that's on when the row's on end isn't: dimming in the Reduce visual clutter row, where the
  // other switches add things, so On turns them off and turns the dimming on),
  // opts ([value, name] for a choice of several), and for the Settings page's grid: icon (its name there), words
  // ([off, on]: what an on/off setting's button says either way), short (a shorter name, or {value: name} for opts), get/set (where games.js keeps it itself: Timer, Slower)}.
  const TIMERS = "catdoku.timers.v1", COMFORT = "catdoku.comfort.v2", PENDING = "catdoku.pending.v1";
  // Rows at the top of the page, three ways each: words[0] · By game · words[2]; on is the end that turns every switch on.
  // v1 (until build .23) had Decorations' Show all, and Auto check's and Auto Notes' Off, first: v2 turns those three round.
  try {
    const v1 = load("catdoku.comfort.v1");
    if (Object.keys(v1).length && !Object.keys(load(COMFORT)).length) {
      for (const id of ["decor", "check", "notes"]) if (id in v1 && v1[id] !== 1) v1[id] = 2 - v1[id];
      save(COMFORT, v1);
    }
  } catch (e) {}
  const ROWS = [   // no line under a row: its name and three words say it all; On (or Show) comes first
    {id: "timers", name: "Timer", words: ["Show", "By game", "Hide"], on: 0},
    {id: "speed", name: "Action game speed", words: ["Regular", "By game", "Slow"], on: 2},
    {id: "decor", name: "Reduce visual clutter", words: ["On", "By game", "Off"], on: 2},   // on: the games' own switches (Fabric patterns, Junk…) off
    {id: "check", name: "Auto check", words: ["On", "By game", "Off"], on: 0},
    {id: "notes", name: "Auto Notes", words: ["On", "By game", "Off"], on: 0},
    {id: "sound", name: "Sound", words: ["On", "By game", "Off"], on: 0},
  ];
  const POMS = "catdoku.lmnopom.prefs.v1";   // {poms}: L-M-N-O-Pom's look, shared by its four modes
  const STORES = {catdoku: "catdoku.v1", atlas: "catdoku.catlas.v1", stash: "catdoku.stash.v4"};
  const storeOf = slug => STORES[slug] || `catdoku.${slug}.v1`;
  const CHECK = ["autoCheck", "Auto check", "Rule breaks turn red as you play", true, {row: "check"}];
  const NOTES = ["autoNotes", "Auto Notes 🔢", "Every maybe filled in for you", false, {row: "notes"}];
  const NUMBERS = line => ["numbers", "Numbers", line, false, {icon: "digits", words: ["Hide numbers", "Show numbers"]}];
  // paw: the setting can cost the gold paw (a life lost costs it too), so the Settings page draws it as the games draw such tools
  const GRADE = what => ["autoGrade", "Auto grade", `A wrong ${what} turns red and costs a life`, false, {warn: true, paw: true, icon: "heart"}];
  const SET_LIST = {
    catdoku: [GRADE("🐱"),
      ["autoExclude", "Auto Notes 🐾", "🐾 go round each 🐱 for you", false, {row: "notes"}]],
    yarn: [NUMBERS("Each ball shows its place in the run")],
    patches: [["fabric", "Fabric patterns", "Each fabric has a pattern as well as a color", true, {row: "decor"}], CHECK],
    sunbeams: [CHECK, ["cats", "Cats", "Cats nap in the sunbeams", true, {row: "decor"}], ["glass", "Stained glass", "Off, every sunbeam is plain gold sunlight", true, {icon: "palette"}]], tango: [CHECK],
    scratchthat: [CHECK],
    highperch: [CHECK, NOTES], opendoor: [NOTES], windowledges: [["house", "Building", "Brick, roof and sky round the windows", true, {row: "decor"}], NOTES],
    toydoku: [GRADE("toy"), CHECK, ["numbers", "Numbers", "Digits in place of toys", false, {icon: "digits", words: ["Show toys", "Show numbers"]}], NOTES],
    // L-M-N-O-Pom's modes have their settings here, with the game (MODE_OF): Pompoms for all four (off, fridge magnets:
    // the owner, 2026-12-06), and Trace's Dim used-up letters, kept in its page's store
    lmnopom: [["poms", "Pompoms", "Fuzzy pompoms; off, plain fridge magnets", true, {row: "decor", at: [POMS, "poms"]}],
      ["autoNotes", "Dim used-up letters", "In Trace, letters no word left to find needs fade", false, {row: "decor", inv: true, at: ["catdoku.junkdrawer.v1", "settings.autoNotes"]}]],
    blanket: [["autoCheck", "Auto check", "Slots that don't fit your cat marks turn red", true, {row: "check"}],
      ["autoNotes", "Auto Notes 🔢", "A dot on every square the balls prove has no cat; costs the gold paw", false, {row: "notes", warn: true, paw: true}]],
    stash: [["faces", "Faces", "Each cat's face on its colour dot", true, {row: "decor"}],
      ["initials", "Initials", "Each cat's initials on its dot, for telling them apart without colour", true, {icon: "letters", words: ["Hide initials", "Show initials"]}],
      ["autoNotes", "Auto Notes 🔢", "A cat or toy put in a room comes off the other rooms' notes", false, {row: "notes"}]],
    crossstitch: [CHECK],
    magnets: [["autoAudit", "Auto grade", "A wrong letter turns red and costs a life", false, {warn: true, paw: true, icon: "heart"}]],   // (named Auto-Audit until 2026-11)
    shelflife: [["shelf", "Shelf", "The pots stand on a shelf", true, {row: "decor"}]],
    catpile: [["cats", "Cats", "Cats nap on the blanket", true, {row: "decor", at: ["catdoku.catpile.prefs.v1", "cats"]}],
      ["turns", "Turning", "Toys can be turned as well as moved; a turn costs the gold paw", false, {warn: true, paw: true, short: "Rotation OK", icon: "rotate", at: ["catdoku.catpile.prefs.v1", "turns"]}]],
    bedhog: [["cats", "Cats", "Cats nap on the bed", true, {row: "decor"}]],
    warmspot: [["cats", "Cats", "Cats nap on the bed", true, {row: "decor"}]],
    catshuffle: [["picture", "Picture", "A cat on a patchwork quilt; off, plain numbered pieces", true, {row: "decor"}], NUMBERS("Each piece shows where it goes"),
      ["slide", "Slide", "Slide pieces into the gap", true, {icon: "slide"}], ["turn", "Turn", "Turn blocks of four round a knob", true, {icon: "rotate"}],
      ["shift", "Shift", "Shift whole rows and columns round", true, {icon: "shift"}]],
    windup: [NUMBERS("Each toy shows a number too")], movingday: [NUMBERS("Each thing shows its step")],
    pickpile: [["dim", "Dim stuck blocks", "Blocks that can't come off yet are dimmed", true, {row: "decor", inv: true}]],
    tunnelrun: [["tracks", "Tracks", "Rugs where whole rows and columns slide", false, {icon: "swap", words: ["Turning rugs", "Sliding tracks"]}]],
    boing: [["stripes", "Stripes", "Striped wallpaper", true, {row: "decor", at: ["catdoku.boing.prefs.v1", "stripes"]}],
      ["autoNotes", "Auto Notes 🔢", "Dots show where the ball went last go", true, {row: "notes", at: ["catdoku.boing.prefs.v1", "autoNotes"]}]],
    luckynine: [["colours", "Colours", "Each number on its own colour", true, {icon: "palette"}], ["spotlight", "Spotlight", "Shows potential matches", true, {icon: "spotlight"}]],
    knockitoff: [["gingham", "Gingham", "A checked tablecloth", true, {row: "decor"}]],
    toebeans: [["pattern", "Pattern", "Dots on the mat", true, {row: "decor"}], ["rev", "Reverse", "Count back down from the total to the start", false, {icon: "swap", words: ["Match the Paw", "Paw = 0"]}]],
    twirl: [["twisty", "Twisty ribbons", "Off, every ribbon is drawn flat", true, {row: "decor", at: ["catdoku.twirl.prefs.v1", "twisty"]}],
      ["grid", "Grid", "Faint lines mark out the mat's squares", false, {at: ["catdoku.twirl.prefs.v1", "grid"]}]],
    pounceup: [["stripes", "Stripes", "Striped wallpaper behind the shelves", true, {row: "decor"}], ["autoPounce", "Pounce by herself", "Rayla pounces again each time she lands, without waiting for a tap", false]],
    atlas: [["style", "Answer", "How you answer", "list", {icon: "chat", opts: [["pick", "Pick from 4 names"], ["list", "Type, with a list to choose from"], ["type", "Type it, no help"]],
      short: {pick: "4 Choices", list: "Full List", type: "Just Type"}}]],
    pawstcards: [["style", "Answer", "How you answer", "pick", {icon: "chat", opts: [["pick", "Pick from 4 names"], ["list", "Type, with a list to choose from"], ["type", "Type it, no help"]],
      short: {pick: "4 Choices", list: "Full List", type: "Just Type"}}]],
    wildcatmap: [["style", "Answer", "How you answer", "pick", {icon: "chat", opts: [["pick", "Pick from a list"], ["list", "Type, with a list to choose from"], ["type", "Type it, no help"]],
      short: {pick: "Pick from List", list: "Type + List", type: "Just Type"}}]],
  };
  const SLOWS = ["birdwatch", "tailchase", "windup", "lmnopom", "pounceup", "pawball"];
  const timerHidden = slug => { const t = load(TIMERS)[slug]; return t === undefined ? !!load(PREFS).hideTimer : !!t; };
  const SETTINGS = {};
  for (const [, slug] of [...GAMES, ...BETA]) {   // the betas too: Up for adoption has its place on the page (2026-12-23)
    const list = (SET_LIST[slug] || []).map(([key, name, line, def, more]) => Object.assign({slug, key, name, line, def}, more));
    if (SLOWS.includes(slug)) list.unshift({slug, key: "slower", name: "Slower", line: "Everything moves at two-thirds speed", def: false, row: "speed",
      get: () => !!load(SLOWER)[slug], set: v => { const all = load(SLOWER); all[slug] = v; save(SLOWER, all); }});
    list.unshift({slug, key: "timer", name: "Timer", line: "", def: true, row: "timers",
      get: () => !timerHidden(slug), set: v => { const all = load(TIMERS); all[slug] = !v; save(TIMERS, all); }});
    list.push({slug, key: "sound", name: "Sound", line: "Sound effects", def: true, row: "sound",
      get: () => soundOn(slug), set: v => { const all = load(SOUND); if (v) delete all[slug]; else all[slug] = false; save(SOUND, all); }});
    SETTINGS[slug] = list;
  }
  const whereOf = e => e.at || [storeOf(e.slug), "settings." + e.key];
  function readSetting(e) {
    if (e.get) return e.get();
    const [k, path] = whereOf(e); let d = load(k);
    for (const p of path.split(".")) d = d == null ? undefined : d[p];
    return d === undefined ? e.def : d;
  }
  // true when it's waiting for the next game (see warn)
  function writeSetting(e, v) {
    if (e.set) { e.set(v); return false; }
    const [k, path] = whereOf(e), d = load(k), ps = path.split(".");
    if (e.warn && d.game && d.game.started && !d.game.won && !d.game.result && (d.game.status || "playing") === "playing") {
      const all = load(PENDING); (all[e.slug] = all[e.slug] || {})[e.key] = v; save(PENDING, all); return true;
    }
    let o = d; for (const p of ps.slice(0, -1)) o = (o[p] = o[p] && typeof o[p] === "object" ? o[p] : {});
    o[ps[ps.length - 1]] = v; save(k, d);
    const all = load(PENDING); if (all[e.slug]) { delete all[e.slug][e.key]; save(PENDING, all); }
    return false;
  }
  const pendingOf = e => { const p = load(PENDING)[e.slug]; return p && e.key in p ? p[e.key] : undefined; };
  // A row's games, and which of its three it's on: what was chosen, unless a game's been changed since (By game).
  const rowGames = id => [...GAMES, ...BETA].flatMap(g => (SETTINGS[g[1]] || []).filter(e => e.row === id));   // (L-M-N-O-Pom has two in Reduce visual clutter)
  function rowMode(id) {
    const r = ROWS.find(x => x.id === id), vals = rowGames(id).map(e => { const p = pendingOf(e); return (p === undefined ? !!readSetting(e) : !!p) !== !!e.inv; });
    const all = vals.every(v => v), none = !vals.some(v => v), m = load(COMFORT)[id];
    const end = on => on ? r.on : 2 - r.on;
    if (m === 1) return 1;
    if (m === 0 || m === 2) return (all && end(true) === m) || (none && end(false) === m) ? m : 1;
    return all ? end(true) : none ? end(false) : 1;
  }
  function setRow(id, m) {
    const r = ROWS.find(x => x.id === id), all = load(COMFORT); all[id] = m; save(COMFORT, all);
    if (m !== 1) for (const e of rowGames(id)) writeSetting(e, (m === r.on) !== !!e.inv);
  }
  // a game's own switch changed one of a row's settings: the row goes to By game (the other games keep theirs)
  function byGame(slug, key) {
    slug = MODE_OF[slug] || slug;
    const e = (SETTINGS[slug] || []).find(x => x.key === key && x.row); if (!e) return;
    const all = load(COMFORT); if (all[e.row] !== 1) { all[e.row] = 1; save(COMFORT, all); }
  }

  /* ---------- boards in words ---------- */
  // A board drawn as one picture (SVG or canvas) can't be explored square by square with VoiceOver, so it's described
  // in words instead: el (the board's box) becomes an image whose label says what's where, set again after every
  // move (and only when it changes); the drawing inside is hidden from VoiceOver. Moves themselves go by keyboard
  // (G.gridKeys) and are announced in the message line. at(i, W) says where square i is, as "row 2, column 3".
  function describe(el, text) {
    if (!el) return;
    // a board played with keys keeps its role (application, grid…); one that has none becomes an image
    if (!el.dataset.described) { el.dataset.described = "1"; if (!el.getAttribute("role")) el.setAttribute("role", "img");
      for (const k of el.querySelectorAll(":scope > svg, :scope > canvas, :scope > .grid > svg")) k.setAttribute("aria-hidden", "true"); }
    if (el.getAttribute("aria-label") !== text) el.setAttribute("aria-label", text);
    // an SVG board that is itself the thing played with keys: its drawing (letters, numbers) is hidden, the words say it
    if (el instanceof SVGElement) for (const k of el.children) if (!k.hasAttribute("aria-hidden")) k.setAttribute("aria-hidden", "true");
  }
  const at = (i, W) => `row ${Math.floor(i / W) + 1}, column ${i % W + 1}`;
  // a list in words: "a, b and c"
  // After a hint's first mistake, how many others there are, said the same way in every game: " (and 1 more is
  // wrong)", " (and 2 more are wrong)", or nothing when there are none. n is how many more.
  const andMore = n => n > 0 ? ` (and ${n} more ${n === 1 ? "is" : "are"} wrong)` : "";
  const listed = (xs, sep = ", ") => xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(sep)}${sep === ", " ? " and " : sep}${xs[xs.length - 1]}`;   // ("; " between longer items)

  /* ---------- your turn ---------- */
  // Your turn steps in a walkthrough (st.try) are played on the real board; this keeps the game as it was before the
  // first of a run of them and puts it back after the last, or whenever the walkthrough ends (Skip included), so
  // nothing is given away or lost (clock, lives and undos too). get/set reach the page's game; redraw shows it again.
  // Put `...turn.from` on each step of the run and `...turn.upTo` on its last.
  function yourTurn(get, set, redraw) {
    let was = null;
    const putBack = () => {
      if (was != null && JSON.stringify(get()) !== was) { set(JSON.parse(was)); note(""); }
      was = null; if (redraw) redraw();
    };
    const from = {enter() { if (was == null) was = JSON.stringify(get()); }, restore: putBack};
    return {from, upTo: {...from, leave: putBack}, putBack};
  }

  /* ---------- tips ---------- */
  // The walkthrough's tool steps, kept back on a first visit (spotlight), come back one at a time as tips, as Apple's
  // guidance on tips asks (short, in context, at a reasonable pace, and only for people who'd benefit): the Hint tip
  // once a started puzzle has had no move for 45 seconds, the others a few seconds after the first move on the board in
  // a visit, at most one a day. A tip for something the player has already used is dropped unseen.
  (function tips() {
    const list = () => load(TIPS)[SLUG] || [];
    const drop = t => { const d = load(TIPS); d[SLUG] = (d[SLUG] || []).filter(x => x.say !== t.say); if (!d[SLUG].length) delete d[SLUG]; save(TIPS, d); };
    const isHint = t => t.els.some(f => f && f.id === "hintBtn");
    const free = () => !document.hidden && !document.querySelector(".spot") && !document.querySelector(".overlay.show");
    function show(t) {
      const els = t.els.map(f => f && findEl(f));
      if (!$("board") || els.some(e => !e || !e.offsetParent || e.disabled)) return false;
      spotlight({grid: $("board"), w: 1, h: 1, steps: [{say: t.say, els}], finish: false, done: () => drop(t)});
      return true;
    }
    document.addEventListener("click", e => {   // used it already: no need for its tip
      const el = e.target.closest && e.target.closest("[id]"); if (!el || el.closest(".spot")) return;
      for (const t of list()) if (t.els.some(f => f && f.id === el.id)) drop(t);
    }, true);
    // the first time a switch is turned on, its tip, pointing at the switch
    document.addEventListener("change", e => {
      const box = e.target; if (!box.matches || !box.matches("input[type=checkbox]") || !box.checked || !box.id) return;
      const key = SLUG + ":on", d = load(TIPS), shown = d[SLUG + ":shown"] || [];
      let t = SWITCH_TIPS[box.id] && !shown.includes(SWITCH_TIPS[box.id]) ? {say: SWITCH_TIPS[box.id], els: [{id: box.id, up: ".opt"}]} : null;
      if (!t) t = (d[key] || []).find(x => x.els.some(f => f && (f.id === box.id || !!document.getElementById(f.id)?.contains(box))));   // kept by an older walkthrough
      if (!t) return;
      if (d[key]) { d[key] = d[key].filter(x => x.say !== t.say); if (!d[key].length) delete d[key]; }
      d[SLUG + ":shown"] = [...(d[SLUG + ":shown"] || []), t.say]; save(TIPS, d);
      setTimeout(() => { if (free() && $("board")) spotlight({grid: $("board"), w: 1, h: 1, steps: [{say: t.say, els: t.els.map(f => f && findEl(f)).filter(Boolean)}], finish: false}); }, 250);
    });
    let idle = 0;
    const playing = () => { const g = T && T.game(); return !!(g && g.started && T.playing(g)); };
    const poke = () => {
      clearTimeout(idle);
      if (!list().some(isHint)) return;
      idle = setTimeout(() => { const t = list().find(isHint); if (t && playing() && free() && show(t)) return; poke(); }, 45000);
    };
    for (const ev of ["pointerdown", "keydown"]) document.addEventListener(ev, poke, true);
    let waiting = false;
    document.addEventListener("pointerdown", e => {
      if (waiting || document.querySelector(".spot") || !e.target.closest || !e.target.closest("#board")) return;
      waiting = true;
      setTimeout(() => {
        if (Date.now() - (load(TIPS)._at || 0) < 20 * 3600e3) return;
        const t = list().find(x => !isHint(x));
        if (t && free() && show(t)) { const d = load(TIPS); d._at = Date.now(); save(TIPS, d); }
      }, 4000);
    }, true);
  })();

  // How to play plays a game's walkthrough on its board. When there's no puzzle out to show it on (it's
  // finished), say how to get one.
  // Games with no new-puzzle button start the level again with Restart instead.
  function helpLater() { const b = $("newBtn") || $("restartBtn"); note(b ? `Tap ${b.textContent.trim()}, then How to play.` : "Pick a level, then tap How to play.", 4000); }

  let msgTimer = null;
  function note(text, ms) {
    if (sharePeek) return;   // the feedback card pressing Share to see its link: whatever Share would say stays unsaid
    clearTimeout(msgTimer);
    $("msg").textContent = text || "";
    if (text && ms !== 0) msgTimer = setTimeout(() => note(""), ms || 3500);
  }

  /* ---------- hints ---------- */
  // Every game's Hint works the same way. The game works out what to show and hands it to its hinter, which keeps
  // the mark on the board for HINT_MS (or until the board changes) with a line saying what to do. Marks are gold
  // (HINT.gold) for where to go and red (HINT.red) for a mistake. Pressing Hint again on the same board can say more
  // each time: level() is how many hints have already been shown on this board (0 the first time).
  // o: {key() (the board as it stands, as a string), draw() (redraws; it reads the mark with current()),
  //     game() (the puzzle being played, so a new one that happens to look the same starts afresh)}
  // show(mark, say, {ms, uncounted}): uncounted shows a mark that isn't a hint (Audit's), so it doesn't add a level.
  // A hint's mark and words stay until the board or the puzzle changes (Apple: avoid things that go away on a timer,
  // which can leave too little time to take them in); a game can still pass ms for a mark that should go by itself.
  // Words for VoiceOver only: put in a live region that isn't seen.
  function readOut(text) {
    let r = $("readOut");
    if (!r) { r = document.createElement("div"); r.id = "readOut"; r.setAttribute("aria-live", "polite"); r.style.cssText = "position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap"; document.body.append(r); }
    r.textContent = ""; setTimeout(() => { r.textContent = text; }, 50);
  }
  // A hint's words go just above the play tools, under the board, beside the Hint button that asked for them (the
  // line toolify makes); a page without one says them in the note line as before. `was`: clear only these words.
  let hintTimer = 0;
  function hintSay(text, ms, was) {
    const line = $("hintLine");
    if (!line) { if (was === undefined || ($("msg") && $("msg").textContent === was)) note(text, ms); return; }
    if (was !== undefined && line.textContent !== was) return;
    clearTimeout(hintTimer); line.textContent = text;
    if (text && ms) hintTimer = setTimeout(() => { if (line.textContent === text) line.textContent = ""; }, ms);
  }
  const HINT_MS = 0, HINT = {gold: "#ECA818", red: "#C8392B"};
  function hinter(o) {
    let mark = null, at = null, of = null, shown = 0, timer = 0, said = "";
    const same = () => o.game() === of && o.key() === at;
    return {
      level() { if (!same()) shown = 0; return shown; },
      // quiet: the glow says it all, so the words are only read out by VoiceOver, not shown
      show(m, say, {ms = HINT_MS, uncounted = false, quiet = o.quiet} = {}) {
        clearTimeout(timer);
        if (!same()) shown = 0;
        mark = m; at = o.key(); of = o.game(); if (!uncounted) shown++;
        sound.play("hint");
        o.draw(); if (say && quiet) readOut(say); else if (say) { hintSay(say, ms); said = say; }
        if (ms) timer = setTimeout(() => { if (mark === m) { mark = null; o.draw(); } }, ms);
      },
      // the mark to draw, while the board is as it was when it was shown
      current() {
        if (mark && !same()) { mark = null; if (said) hintSay("", 0, said); said = ""; }   // its words go with it
        return mark;
      },
      // (its words go too, as they do when the board changes; they used to stay)
      clear(redraw = true) { clearTimeout(timer); if (said) { hintSay("", 0, said); said = ""; } if (mark) { mark = null; if (redraw) o.draw(); } },
    };
  }

  /* ---------- what a word means ---------- */
  // A word's meanings from Wiktionary (this needs the internet): up to three, each {pos (noun, verb…), text}, for
  // Keyboard Cat's clues and Fish Bones' word list. Rejects when there are none or Wiktionary can't be reached.
  // Asked again, a word comes from memory.
  // Where a one-word name may break when it has to go onto two lines (a soft hyphen: "Mewster-" then "mind"),
  // rather than anywhere or not at all (the owner's call, 2026-11-12: Mewstermind split badly at large text).
  const BREAKS = {Purrmutation: "Purr\u00ADmutation"};   // (Mewstermind, now Case Clawsed, had one too)
  const breakable = name => BREAKS[name] || name;
  function plainText(html) { const d = document.createElement("div"); d.innerHTML = html; d.querySelectorAll("sup, .reference, style").forEach(x => x.remove()); return d.textContent.replace(/\s+/g, " ").trim(); }
  const meanings = {};
  function meaning(w) {
    return meanings[w] || (meanings[w] = fetch(`https://en.wiktionary.org/api/rest_v1/page/definition/${encodeURIComponent(w)}`).then(async r => {
      if (!r.ok) throw new Error(r.status);
      const out = [];
      // English meanings only: Wiktionary lists a word's Translingual entries with them (GAP and ICE are language
      // codes), and those come as symbols. A meaning that opens a list of examples ends in a colon there; drop it.
      for (const sense of (await r.json()).en || []) {
        if ((sense.language || "English") !== "English" || /^symbol$/i.test(sense.partOfSpeech || "")) continue;
        for (const d of sense.definitions || []) {
          const text = plainText(d.definition || "").replace(/\s*:$/, "");
          if (text && !/^ISO \d/.test(text) && out.length < 3) out.push({pos: sense.partOfSpeech, text});
        }
      }
      if (!out.length) throw new Error("none");
      return out;
    }).catch(e => { delete meanings[w]; throw e; }));
  }

  /* ---------- keyboard play ---------- */
  // Keyboard play on a board, the same in every game: the arrow keys move a cursor (it shows from the first arrow
  // press, and a tap or Escape hides it), Space or Enter acts on what's under it, and a game can list keys of its
  // own. Keys go to the board unless a card, the walkthrough, or a text box or menu has them; Space and Enter on a
  // focused button press the button.
  // o: {on() (whether the board takes keys now), show(i) (draws the cursor on spot i; -1 hides it),
  //     act(i, key, e) (Space, which Enter also means, or one of o.keys, on spot i; return false to let the key go),
  //     keys (a list of other keys, by name in lower case: "m", "backspace"), size() ([W, H] of a board of squares, spots numbered by row), or
  //     move(i, dx, dy, e) (where an arrow goes from spot i, for boards that aren't squares), start() (the first spot),
  //     escape() (anything to put away besides the cursor)}
  const CURSOR = "#73A7AE";
  function gridKeys(o) {
    let at = -1;
    const k = {at: () => at, set(i) { at = i; o.show(at); }, hide() { if (at >= 0) { at = -1; o.show(-1); } }};
    const step = (i, dx, dy) => { const [W, H] = o.size(), x = Math.max(0, Math.min(W - 1, i % W + dx)), y = Math.max(0, Math.min(H - 1, Math.floor(i / W) + dy)); return y * W + x; };
    document.addEventListener("keydown", e => {
      if (e.ctrlKey || e.metaKey || e.altKey || !o.on() || document.querySelector(".spot") || $("overlay").classList.contains("show")) return;
      const tag = e.target.tagName;
      if (/^(INPUT|SELECT|TEXTAREA)$/.test(tag) || e.target.isContentEditable) return;
      if (e.key === "Escape") { if (o.escape) o.escape(); k.hide(); return; }
      const dir = {ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0]}[e.key];
      if (dir) {
        e.preventDefault();
        at = at < 0 ? (o.start ? o.start() : 0) : (o.move || step)(at, ...dir, e);
        o.show(at); return;
      }
      const key = e.key === "Enter" ? " " : e.key.toLowerCase();
      if (at < 0 || (key === " " && tag === "BUTTON") || !(key === " " || (o.keys || []).includes(key))) return;
      if (o.act(at, key, e) !== false) e.preventDefault();
    });
    document.addEventListener("pointerdown", () => k.hide(), true);
    return k;
  }
  // For boards that aren't squares: the nearest of `spots` ([x, y] each) from spot i in the direction of an arrow,
  // or i if there's none that way.
  function nearestThatWay(spots, i, dx, dy) {
    const [x0, y0] = spots[i];
    let best = i, bestD = Infinity;
    spots.forEach(([x, y], j) => {
      if (j === i || !spots[j]) return;
      const along = (x - x0) * dx + (y - y0) * dy, across = Math.abs((x - x0) * dy - (y - y0) * dx);
      if (along <= 0) return;
      const d = along + 2 * across;   // straight that way counts for more than off to the side
      if (d < bestD) { bestD = d; best = j; }
    });
    return best;
  }

  // The square under a pointer, or -1.
  function cellAt(x, y) {
    const el = document.elementFromPoint(x, y), c = el && el.closest && el.closest(".board .cell");
    return c ? +c.dataset.i : -1;
  }

  /* ---------- the action buttons: icons with small words under them ---------- */
  // Every game's row of action buttons (Hint, Undo, Restart, the game's own, Share, Toys, Best times, How to play)
  // and Twirl's zoom buttons show as icons with their word small underneath, as Toydoku's tools do. An icon is picked
  // by the button's id, or by data-icon where one id means different things in different games (Mark). The helper
  // rows (Bubbles, Toy Box, Bird Watch), New and the level pickers stay as buttons. Change a tool's word with
  // relabel(), not textContent, or the icon goes.
  const ICON = {
    menu: '<path d="M6 9h20M6 16h20M6 23h20"/>',
    home: '<path d="M5 15l11-9 11 9"/><path d="M8 13v13h16V13"/><path d="M13 26v-7h6v7"/>',
    today: '<rect x="5" y="7" width="22" height="20" rx="3"/><path d="M10 4v6M22 4v6M5 13h22"/><path d="M16 16l1.4 2.8 3.1.4-2.3 2.1.6 3-2.8-1.5-2.8 1.5.6-3-2.3-2.1 3.1-.4z"/>',
    star: '<path d="M16 4l3.6 7.4 8.1 1.2-5.9 5.7 1.4 8.1L16 22.6l-7.2 3.8 1.4-8.1-5.9-5.7 8.1-1.2z"/>',
    hint: '<path d="M11 20a8 8 0 1 1 10 0c-1 1-1.5 2-1.5 3h-7c0-1-.5-2-1.5-3z"/><path d="M13 27h6"/>',
    undo: '<path d="M9 7v6h6"/><path d="M9.5 13A9 9 0 1 1 9 21"/>',
    restart: '<path d="M25 16a9 9 0 1 1-2.6-6.4"/><path d="M23 4v6h-6"/>',
    audit: '<circle cx="14" cy="14" r="9"/><path d="M21 21l6 6"/><path d="M10 14l3 3 5-6"/>',
    undoguess: '<path d="M7 3h18v26l-9-6.5-9 6.5z"/><path d="M20 8.5v3.5a2.5 2.5 0 0 1-2.5 2.5H12"/><path d="M14.5 11.5l-3 3 3 3"/>',   // Return to Bookmark: a bookmark with a return arrow in it
    pencil: '<path d="M21 5l6 6-14 14H7v-6z"/><path d="M18 8l6 6"/><path d="M7 27h18"/>',
    pencils: '<path d="M23 5l5 5-12 12h-5v-5z"/><path d="M20 8l5 5"/><path d="M4 9h7M4 14h5M4 27h20"/>',
    erase: '<path d="M18 6l8 8-11 11H9l-4-4z"/><path d="M12 12l8 8"/><path d="M15 25h11"/>',
    pause: '<path d="M11 7v18M21 7v18"/>',
    play: '<path d="M10 6l16 10-16 10z"/>',
    guess: '<path d="M9 5h14v22l-7-5-7 5z"/>',   // a bookmark (the Bookmark button, once called Guess)
    giveup: '<path d="M8 6h15l-3 5 3 5H8z" class="white"/><path d="M8 28V5"/>',
    cat: '<path d="M7 13L8 4l6 5h4l6-5 1 9c2 4 1 9-3 11-3 2-11 2-14 0-4-2-5-7-2-11z"/><path d="M12.5 17v.5M19.5 17v.5M14.5 21.5h3"/>',
    tap: '<ellipse cx="16" cy="20" rx="6" ry="5"/><circle cx="8" cy="13" r="2.4"/><circle cx="13" cy="8.5" r="2.4"/><circle cx="19" cy="8.5" r="2.4"/><circle cx="24" cy="13" r="2.4"/>',
    xeq: '<path d="M5 10l8 8M13 10l-8 8"/><path d="M18 11h9M18 17h9"/>',
    keep: '<circle cx="16" cy="16" r="10" style="stroke:var(--sage-green);stroke-width:3.5"/>',   // a green ring, clear in the middle
    putback: '<path d="M5 21h22v6H5z"/><path d="M16 4v12"/><path d="M11 11l5 5 5-5"/>',   // Treat Time's Put back: into the tray
    shuffle: '<path d="M4 10h5c7 0 8 12 15 12h4"/><path d="M24 18l4 4-4 4"/><path d="M4 22h5c2 0 3.5-1.5 5-3.5M18 12.5c1.5-1.5 3-2.5 6-2.5h4"/><path d="M24 6l4 4-4 4"/>',
    flip: '<path d="M16 4v24"/><path d="M12 8L4 22h8z"/><path d="M20 8l8 14h-8z"/>',
    dot: '<rect x="6" y="6" width="20" height="20" rx="3"/><circle cx="16" cy="16" r="2.6" fill="currentColor"/>',   // mark a square to stay empty (Cross Stitch)
    near: '<path d="M6 12.5c3-3 6 3 10 0s7 3 10 0M6 19.5c3-3 6 3 10 0s7 3 10 0"/>',
    check: '<circle cx="16" cy="16" r="11"/><path d="M11 16.5l3.5 3.5 6.5-7.5"/>',
    skip: '<path d="M7 7l12 9-12 9z"/><path d="M24 7v18"/>',
    share: '<path d="M16 4v15"/><path d="M10 10l6-6 6 6"/><path d="M9 15H8v12h16V15h-1"/>',
    toys: '<circle cx="16" cy="16" r="10"/><path d="M7 12c6 2.5 12 2.5 18 0M7.5 21c5-2.5 12-2.5 17 0M16 6c-3 6-3 14 0 20"/>',
    best: '<path d="M10 5h12v6a6 6 0 0 1-12 0z"/><path d="M10 8H6v1.5a4 4 0 0 0 4 4M22 8h4v1.5a4 4 0 0 1-4 4"/><path d="M16 17v5"/><path d="M11 27h10M13 22h6v5h-6z"/>',
    help: '<circle cx="16" cy="16" r="11"/><path d="M12.5 12.5a3.5 3.5 0 1 1 5 3.2c-1 .5-1.5 1.3-1.5 2.3V19"/><path d="M16 23v.2"/>',
    lift: '<path d="M6 6h20"/><path d="M16 27V11"/><path d="M10 17l6-6 6 6"/>',
    zoomin: '<circle cx="14" cy="14" r="9"/><path d="M21 21l6 6"/><path d="M14 10v8M10 14h8"/>',
    zoomout: '<circle cx="14" cy="14" r="9"/><path d="M21 21l6 6"/><path d="M10 14h8"/>',
    fit: '<path d="M5 11h6V5M27 11h-6V5M5 21h6v6M27 21h-6v6"/>',
    plus: '<path d="M16 7v18M7 16h18"/>',
    level: '<path d="M5 26h6v-6h6v-6h6V8h4"/>',
    go: '<circle cx="16" cy="16" r="11"/><path d="M11 16h10M17 11.5l4.5 4.5-4.5 4.5"/>',
    peek: '<path d="M3 16s5-8 13-8 13 8 13 8-5 8-13 8S3 16 3 16z"/><circle cx="16" cy="16" r="4"/>',
    sight: '<circle cx="16" cy="16" r="10"/><circle cx="16" cy="16" r="4.5"/><path d="M16 3v5M16 24v5M3 16h5M24 16h5"/>',
    catnip: '<path d="M7 25C7 13 14 6 26 6c0 12-7 19-19 19z"/><path d="M7 25l11-11"/>',
    swat: '<path d="M9 21c0-4 3-6 7-6s7 2 7 6-3 5-7 5-7-1-7-5z"/><circle cx="8" cy="12" r="2.6"/><circle cx="13" cy="7.5" r="2.6"/><circle cx="19" cy="7.5" r="2.6"/><circle cx="24" cy="12" r="2.6"/>',
    net: '<path d="M4 9h24M4 16h24M4 23h24M9 5v22M16 5v22M23 5v22"/>',
    defluff: '<path d="M13 7.5A2.2 2.2 0 0 1 18.5 9.5A2.2 2.2 0 0 1 21.4 14.5A2.2 2.2 0 0 1 20.4 20.3A2.2 2.2 0 0 1 15.9 24A2.2 2.2 0 0 1 10.1 24A2.2 2.2 0 0 1 5.6 20.3A2.2 2.2 0 0 1 4.6 14.5A2.2 2.2 0 0 1 7.5 9.5A2.2 2.2 0 0 1 13 7.5z"/><circle cx="10" cy="15" r="1.4"/><circle cx="16" cy="15" r="1.4"/><path d="M25 10h4M26.5 16h3M25 22h4"/>',   // a fluffball whooshing off (De-fluff)
    bubbleshake: '<circle cx="13" cy="18" r="7"/><circle cx="23" cy="9" r="3.5"/><path d="M24 20l3 2M25 15.5h3.5"/>',
    basketshake: '<path d="M6 14h20l-2.5 11h-15z"/><path d="M11 14l4-6M21 14l-4-6"/><path d="M3 10l2 2M29 10l-2 2M3 18l2-1M29 18l-2-1"/>',
    losecolor: '<path d="M5 21a11 11 0 0 1 22 0"/><path d="M9.5 21a6.5 6.5 0 0 1 13 0"/><path d="M19 27h9"/>',
    basketadd: '<path d="M4 14h17l-2.2 11H6.2z"/><path d="M8 14l3.5-6M17 14l-3.5-6"/><path d="M26 9v8M22 13h8"/>',
    wipe: '<rect x="5" y="5" width="22" height="22" rx="2"/><path d="M16 5v22M5 16h22"/><path d="M8.5 24C12 17 18 12 24.5 9.5" class="swipe"/>',
    perch: '<path d="M4 18l22-8 1.6 4.2-22 8z"/><path d="M15.5 18v10M11 28h9"/>',   // a sloping perch on a post (Pawlinko)
    reel: '<circle cx="12" cy="18" r="8"/><path d="M6.5 14.5c4 .5 8 3.5 10 9M7 22c3-3 7-5 12-4.5"/><path d="M20 17c3-1.5 5.5-5 7-10"/>',   // winding up a strand
    sponge: '<rect x="4" y="12" width="24" height="13" rx="3.5"/><circle cx="10" cy="18" r="1.2"/><circle cx="16" cy="16" r="1.2"/><circle cx="21" cy="20" r="1.2"/><path d="M9 8c1.2-2 2.4-2 3.6 0M19 8c1.2-2 2.4-2 3.6 0"/>',
    wallshake: '<rect x="10" y="5" width="12" height="22" rx="2"/><path d="M5 10v12M27 10v12M2 13v6M30 13v6"/>',
    chat: '<path d="M6 7h20a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H14l-6 5v-5H6a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z"/><path d="M10 13h12M10 17h8"/>',
    keyboard: '<rect x="3" y="9" width="26" height="15" rx="3"/><path d="M8 14h.2M12 14h.2M16 14h.2M20 14h.2M24 14h.2M10 19h12"/>',
    left: '<path d="M11 9h15M11 16h15M11 23h15"/><path d="M5.5 9h.2M5.5 16h.2M5.5 23h.2"/>',
    pairs: '<path d="M4 25l5-15 5 15M6 20h6"/><path d="M19 10v15"/><circle cx="23" cy="20.5" r="4.5"/>',
    marks: '<path d="M9 21l4-4 9-9 4 4-9 9-4 4h-4z"/><path d="M5 28h22"/>',
    book: '<path d="M5 8c4-1.5 7.5-.5 11 2 3.5-2.5 7-3.5 11-2v17c-4-1.5-7.5-.5-11 2-3.5-2.5-7-3.5-11-2z"/><path d="M16 10v17"/>',
    magnet: '<path d="M7 5h6v11a3 3 0 0 0 6 0V5h6v11a9 9 0 0 1-18 0z"/><path d="M7 10h6M19 10h6"/>',   // a horseshoe magnet (Fridge Magnets' Fill one)
    sliders: '<path d="M5 9h22M5 16h22M5 23h22"/><circle cx="11" cy="9" r="2.6"/><circle cx="21" cy="16" r="2.6"/><circle cx="14" cy="23" r="2.6"/>',
    games: '<rect x="6" y="6" width="8" height="8" rx="2"/><rect x="18" y="6" width="8" height="8" rx="2"/><rect x="6" y="18" width="8" height="8" rx="2"/><rect x="18" y="18" width="8" height="8" rx="2"/>',
    letters: '<path d="M4 24l5-15 5 15M6 19h6M18 10v14h5a3.5 3.5 0 0 0 0-7h-5 4a3.5 3.5 0 0 0 0-7z"/>',
    digits: '<path d="M4 11l3-2v14M11 12a3 3 0 1 1 5 2.5L11 23h6M21 9h6l-3.5 5a4.2 4.2 0 1 1-3.5 7"/>',
    palette: '<path d="M16 5C9.5 5 5 9.5 5 15.5S9.5 27 15 27c2 0 2.5-1.2 2-2.6-.6-1.6.4-3.4 2.4-3.4H23c2.5 0 4-1.8 4-4.4C27 9.8 22.5 5 16 5z"/><circle cx="11" cy="14" r="1.3"/><circle cx="15" cy="10" r="1.3"/><circle cx="20.5" cy="11" r="1.3"/>',
  };
  const ICON_OF = {hintBtn: "hint", undoBtn: "undo", backBtn: "undoguess", restartBtn: "restart", resetBtn: "restart", auditBtn: "audit", notesBtn: "pencil",
    allNotesBtn: "pencils", clearNotesBtn: "erase", eraseBtn: "erase", pauseBtn: "pause", guessBtn: "guess", giveUpBtn: "giveup",
    keepBtn: "keep", markerBtn: "marks", shuffleBtn: "shuffle", flipBtn: "flip", finishBtn: "near", completeBtn: "check", skipBtn: "skip",
    colBtn: "palette", dotBtn: "dot", linkBtn: "share", toysBtn: "toys", bestBtn: "best", helpBtn: "help", zoomIn: "zoomin", zoomOut: "zoomout", zoomFit: "fit",
    sightBtn: "sight", liftBtn: "lift", nipBtn: "catnip", shakeBtn: "bubbleshake", fluffBtn: "defluff", swatBtn: "swat", netBtn: "net", rainbowBtn: "losecolor", basketBtn: "basketadd", wipeBtn: "wipe",
    chooseBtn: "keyboard", revealBtn: "giveup", peekBtn: "peek", perchBtn: "perch", wakeBtn: "cat", reelBtn: "reel", mopBtn: "sponge", fillBtn: "magnet"};
  // buttons that keep their own look with an icon in front of the word: every New (a +) and Catlas's Go (an arrow)
  const LEAD = {newBtn: "plus", sNewBtn: "plus", goBtn: "go", settingsSum: "sliders"};
  const iconSVG = name => `<svg class="ic" viewBox="0 0 32 32" aria-hidden="true">${ICON[name]}</svg>`;
  function relabel(b, text, icon) {
    const l = b.querySelector(".lbl");
    if (!l) { b.textContent = text; return; }
    l.textContent = text;
    if (icon && ICON[icon]) b.querySelector(".ic").outerHTML = iconSVG(icon);
  }
  // Buttons not used while playing (Share, Best times, How to play, Toys) are pressed from the game's menu (gameMenu):
  // each page keeps them in its markup, and they're put out of sight here, with Keys (shown in the menu on a computer).
  // The play tools stay under the board, with a line above them for a hint's words.
  const PAGE_TOOLS = ["toysBtn", "linkBtn", "bestBtn", "helpBtn", "lexBtn"];
  function pageTools() {
    const main = document.querySelector("main"), head = main && main.querySelector("header");
    if (!head || $("pageTools")) return;
    const moving = PAGE_TOOLS.map(id => document.getElementById(id)).filter(b => b && b.closest("main .actions") && !b.closest(".wall, .card, .overlay"));
    const hold = document.createElement("div"); hold.id = "pageTools"; hold.hidden = true;
    hold.append(...moving); main.append(hold);
    const hb = $("hintBtn"), tools = hb && hb.closest("main .actions");
    if (tools) { const line = document.createElement("p"); line.id = "hintLine"; line.className = "hintLine"; line.setAttribute("aria-live", "polite"); tools.before(line); }
  }
  function toolify() {
    pageTools();
    for (const [id, name] of Object.entries(LEAD)) {
      const b = document.getElementById(id); if (!b || b.querySelector(".ic")) continue;
      b.innerHTML = iconSVG(name) + `<span class="lbl">${b.textContent.trim()}</span>`; b.classList.add("lead");
    }
    for (const b of document.querySelectorAll("main .bar > #chooseBtn")) makeTool(b);
    // the Level (or Size, or Round) picker: a step icon in place of its word; the menu keeps the word as its name
    // Where New sits beside it, the picker goes inside New (levelMenu): a tap on New opens the levels, a double tap deals
    // again at the same level, and the picker itself is hidden (kept for the page's own bookkeeping and otherSize).
    for (const sel of document.querySelectorAll("main .bar label > select#levelSel, main .bar label > select#size, main .bar label > select#newSel")) {
      const label = sel.parentElement, nb = label.parentElement.querySelector(":scope > #newBtn");
      const word = [...label.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent.trim()).join(" ").trim() || "Level";
      for (const n of [...label.childNodes]) if (n.nodeType === 3) n.remove();
      if (nb) { label.hidden = true; levelMenu({btn: nb, sel, word}); }
      label.insertAdjacentHTML("afterbegin", iconSVG("level")); label.classList.add("picker");
      if (!sel.getAttribute("aria-label")) sel.setAttribute("aria-label", "Level");
      label.title = sel.getAttribute("aria-label");
    }
    for (const row of document.querySelectorAll("main .actions, main .zoom, main .pageTools")) {
      if (row.closest(".wall")) continue;   // Cat Burglar's zoom sits on the painting
      let any = false;
      for (const b of row.querySelectorAll(":scope > button")) any = makeTool(b) || any;
      if (any) row.classList.add("tools");
    }
  }
  // One button as a tool: its icon, then its word (data-label, or its own words without an emoji the icon now stands
  // for); a count it carries in a <b> (a helper's uses left) stays, as a badge on the icon's corner.
  function makeTool(b) {
    const name = b.dataset.icon || ICON_OF[b.id];
    if (!name || !ICON[name]) return false;
    const count = b.querySelector("b"), copy = b.cloneNode(true); copy.querySelector("b")?.remove();
    const text = copy.textContent.trim(), words = (b.dataset.label || (text.length > 1 ? text : b.getAttribute("aria-label") || text))
      .replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF\uFE0F]/gu, "").replace(/\s+/g, " ").trim();
    b.innerHTML = iconSVG(name) + `<span class="lbl">${words}</span>`;
    if (count) { count.classList.add("count"); b.append(count); }
    b.classList.add("tool"); return true;
  }
  // Which buttons cost the gold paw, game by game (README, Gold paw). Hint costs it everywhere but Hide & Seek;
  // Audit and Restart wherever there is one (but Zoomies' Reset is free, the owner's choice); helpers where they're
  // listed. Undo, Bookmark and Return to Bookmark are free everywhere.
  const PAW_COST = {
    hintFree: "hideseek",
    restartFree: "zoomies boing",
    hints: {junkdrawer: "leftBtn"},   // hints by another name: in the red group beside Hint
    helpers: {toybox: "shakeBtn shuffleBtn rainbowBtn basketBtn", bubbles: "sightBtn nipBtn shakeBtn liftBtn", pickpile: "shuffleBtn", mewhue: "shuffleBtn",
      windup: "shakeBtn fluffBtn netBtn", lmnopom: "swatBtn", lmnofit: "swatBtn", birdwatch: "wipeBtn", magnets: "fillBtn"},
  };
  const has = (list, slug) => (list || "").split(" ").includes(slug);
  const costsPaw = (id, slug = SLUG) => id === "hintBtn" ? !has(PAW_COST.hintFree, slug) : id === "auditBtn" || (id === "restartBtn" && !has(PAW_COST.restartFree, slug)) || has(PAW_COST.hints[slug], id) ||
    has(PAW_COST.helpers[slug], id);
  // The play tools in one order everywhere: the free ones (Undo, Pencil, Bookmark…), then the game's own, then those
  // that cost the gold paw (Hint, Audit, helpers), grouped. Restart goes down beside New, and Give up after New.
  const FREE_ORDER = ["undoBtn", "notesBtn", "allNotesBtn", "clearNotesBtn", "guessBtn", "backBtn", "completeBtn", "finishBtn"];
  function arrange() {
    for (const b of document.querySelectorAll("main button.tool[id]")) if (!b.closest(".card,.overlay,#pageTools") && costsPaw(b.id)) {
      b.classList.add("costsPaw"); b.dataset.paw = b.title ? "own" : ""; if (!b.title) b.title = "Costs the gold paw";
    }
    for (const row of document.querySelectorAll("main .actions:not(.helpers)")) {
      if (row.closest(".card,.overlay")) continue;
      const bs = [...row.children].filter(b => b.tagName === "BUTTON");
      const rank = b => b.classList.contains("costsPaw") ? 200 + (b.id === "hintBtn" ? 0 : has(PAW_COST.hints[SLUG], b.id) ? .5 : b.id === "auditBtn" ? 1 : 2) :
        FREE_ORDER.includes(b.id) ? FREE_ORDER.indexOf(b.id) : 100;
      bs.map((b, i) => [b, rank(b), i]).sort((x, y) => x[1] - y[1] || x[2] - y[2]).forEach(([b]) => row.append(b));
    }
    const nb = $("newBtn"), bar = nb && nb.closest("main .bar");
    if (!bar) return;
    const slot = nb.closest(".newpick") || nb;
    for (const id of ["restartBtn", "resetBtn", "giveUpBtn"]) {   // resetBtn: Toe Beans' Restart that's free
      const b = $(id); if (!b || !b.closest("main .actions") || b.closest(".card,.overlay")) continue;
      b.classList.add("moved"); if (id !== "giveUpBtn") slot.before(b); else slot.after(b);
    }
  }
  // Short lines joined (decided 2026-11-08): a helpers line beside the tools line, each with one or two buttons (hidden
  // ones counted, so a line that grows as helpers unlock, like Wind-Up's, stays its own), become one line: the tools
  // first, then the helpers, so the gold-paw group stays together at the end (Bird Watch: Pause · Wipe). Restart and New
  // are on the bar below, apart from it (arrange has already moved them there).
  function joinShort() {
    const own = row => [...row.children].filter(b => b.tagName === "BUTTON" && !PAGE_TOOLS.includes(b.id) && !["restartBtn", "resetBtn", "giveUpBtn"].includes(b.id));
    for (const help of document.querySelectorAll("main .actions.helpers")) {
      if (help.closest(".card,.overlay")) continue;
      let tools = help.nextElementSibling; if (tools && tools.id === "hintLine") tools = tools.nextElementSibling;
      if (!tools || !tools.matches(".actions:not(.helpers,.pieces)")) continue;
      const a = own(help), b = own(tools);
      if (!a.length || !b.length || a.length > 2 || b.length > 2) continue;
      help.prepend(...b); help.classList.add("joined");
      const line = $("hintLine"); if (line && line.nextElementSibling === tools) help.before(line);
      if (!tools.children.length) tools.hidden = true;
    }
  }
  toolify();
  arrange();
  joinShort();
  // The status line (the goal and the time) goes under the board, above the buttons, in every game (decided
  // 2026-11-08): the goal at the left, the time at the right, and a note on a line of its own under them. It's
  // written above the board in each page, so it's moved here, past the board (or the box the board is in).
  (function statusBelow() {
    const st = document.querySelector("main > .status");
    if (!st) return;
    st.classList.add("below");
    const board = [...st.parentElement.children].find(el => el !== st && (el.matches("#board,.stage") || el.querySelector("#board")));
    if (!board) return;
    // the action games' goals row (Pounce, Bubbles, Cat Pile) comes down with it, just above the status line
    const goals = st.parentElement.querySelector(":scope > .goals");
    board.after(st); if (goals) st.before(goals);
    // a time kept in a group with the moves or score moves out to the right
    const t = st.querySelector(".info > .timer"); if (t) st.querySelector(".info").after(t);
  })();
  // Once the gold paw is lost for this puzzle (a hint taken, a restart, a life lost…), or there's none to win (zen), the
  // tools that cost it go back to the usual colour, with no crossed-out paw: there's nothing left to lose. Each page
  // says when with G.pawLost(() => true or false), looked at on every save and every second or so. A page whose
  // tools are free for a while (Wind Up's first three helpers) passes free(id) too: true while that button costs
  // nothing yet, so it stays plain until it would cost the paw.
  let pawGone = null, pawFree = null, pawWas = null;
  function pawLost(fn, free) { pawGone = fn; pawFree = free || null; checkPaw(); }
  function checkPaw() {
    if (!pawGone) return;
    const bs = [...document.querySelectorAll("main button[data-paw]")];
    let lost = false, plain;
    try { lost = !!pawGone(); plain = bs.map(b => lost || !!(pawFree && pawFree(b.id))); } catch (e) { return; }   // the page's game may not be set up yet
    const key = plain.join();
    if (key === pawWas) return;
    pawWas = key;
    bs.forEach((b, i) => {
      b.classList.toggle("costsPaw", !plain[i]);
      if (b.dataset.paw !== "own") b.title = plain[i] ? "" : "Costs the gold paw";
    });
  }
  setInterval(() => { if (!document.hidden) checkPaw(); }, 1000);
  // What's new: the first time someone who's played before opens a game after a change worth telling them about, a
  // card says what's new, once (NEWS: v1 was the November 2026 redesign, its card taken down on 2026-11-14 as every
  // tester had seen it; v2 was sound, on by default, and the settings that came with it; v3 is the new name and
  // address, lapcatpuzzles.com, shown to everyone whose progress move.js carried over, and never at the old
  // address, where it would be news too soon). It waits for any
  // walkthrough, tip or card to close. New visitors get the walkthrough instead and are marked as having seen it.
  function whatsNew(tries = 0) {
    if (!RETURNING || load(NEWS).seen || (window.LCP && LCP.move && LCP.move.atOld) || !GAMES.some(g => g[1] === SLUG) || !$("menuBtn") || !$("card")) return;
    if (document.hidden || document.querySelector(".spot") || ($("overlay") && $("overlay").classList.contains("show"))) {
      if (tries < 30) setTimeout(() => whatsNew(tries + 1), 2000); return;
    }
    save(NEWS, {seen: Date.now()});
    const list = document.createElement("ul"); list.className = "news";
    for (const t of ["Catdoku is now Lap Cat Puzzles, at lapcatpuzzles.com. (Catdoku the game keeps its name.)",
      "Your scores, streaks and games in progress came with you. If anything's missing, Settings has a place to bring it over.",
      "Playing from your Home Screen? Add lapcatpuzzles.com to it, then you can delete the old icon."]) {
      const li = document.createElement("li"); li.textContent = t; list.append(li);
    }
    openCard("What's new", "", [["Open Settings", () => { location.href = `${HOME}settings/#${MODE_OF[CURRENT || SLUG] || CURRENT || SLUG}`; }, true], ["Got it", closeCard]], list);
  }
  if (!RETURNING) save(NEWS, {seen: Date.now(), firstVisit: true});
  setTimeout(whatsNew, 1500);
  // Pieces for a game you tap to fill, with no pad or tray of its own: the plain tap (o.plain, its word) and the game's
  // marking tool (o.mark, its button's id) side by side in a row of their own under the board, one lit at a time.
  // The marking tool's on/off is kept here too, written once for Catdoku's Erase, Hide & Seek's Mark, Fair Play's
  // Mark, Cross Stitch's Dot, Treat Time's Keep and Scratch That's Dot first. o: {plain, mark, can (() => true while
  // it may be switched; always if not given), say (the line shown when it's turned on), change(on) (after a tap on
  // either piece: draw), of and key (where to keep it, with save: Scratch That keeps Dot first in its settings; off
  // on every page load if not given), save}. Returns {on(), set(on) (quietly: a new puzzle or a win turns it off),
  // toggle()}.
  // o.plainIcon: the plain tap's icon, if not a tapping paw (Treat Time's Put back). o.many and o.face(k): several plain
  // pieces in place of one, piece k drawn by face(k) (HTML, called again by refresh(): Fair Play's two toys, which
  // change with the puzzle); pick() says which is chosen, and o.pick(k) runs when one's tapped.
  function pieces(o) {
    const m = $(o.mark), first = document.querySelector("main .actions");
    let on = !!(o.of && o.of()[o.key]);
    const set = v => { on = !!v; if (m) m.setAttribute("aria-pressed", String(on)); if (o.of) o.of()[o.key] = on; };
    function toggle() {
      if (o.can && !o.can()) return;
      set(!on); if (o.save) o.save();
      // what the marking tool does is said the first time it's turned on in a game, then not again
      if (o.say && on) { const said = load("catdoku.said.v1"); if (!said[SLUG]) { said[SLUG] = true; save("catdoku.said.v1", said); note(o.say, 3500); } }
      else if (o.say) note("", 0);
      if (o.change) o.change(on);
    }
    set(on);
    if (m) m.onclick = toggle;
    let pick = 0, ps = [];
    const sync = () => ps.forEach((p, k) => p.setAttribute("aria-pressed", String(m.getAttribute("aria-pressed") !== "true" && k === pick)));
    const refresh = () => { if (o.face) ps.forEach((p, k) => { p.innerHTML = o.face(k); }); };
    if (m && first) {
      const row = document.createElement("div"); row.className = "actions pieces"; row.setAttribute("role", "group"); row.setAttribute("aria-label", "What a tap does");
      ps = [...Array(o.many || 1)].map((_, k) => {
        const p = document.createElement("button"); p.id = k ? "plainBtn" + (k + 1) : "plainBtn"; p.className = "tool";
        p.innerHTML = iconSVG(o.plainIcon || "tap") + `<span class="lbl">${o.plain}</span>`;
        p.onclick = () => { pick = k; if (on) toggle(); else sync(); if (o.pick) o.pick(k); };
        return p;
      });
      refresh(); row.append(...ps, m); first.before(row);
      new MutationObserver(sync).observe(m, {attributes: true, attributeFilter: ["aria-pressed"]}); sync();
    }
    return {on: () => on, set, toggle, pick: () => pick, choose: k => { pick = k; sync(); }, refresh};
  }

  /* ---------- undo ---------- */
  // Undo, written once (G.history). The steps stay where each page has always kept them, in its saved game
  // (game.history unless o.list says otherwise) and in the page's own form, a snapshot to go back to or a move to take
  // back, so saved games still load and undo. Undo is free; Restart costs the gold paw (game.restarted); Return to
  // Bookmark (G.guesser, given history) is Undo over and over. In the games that count moves, back() gives the move
  // back or not, as the game has it (Night Light's taps still count).
  // o: {game: () => game, back(step, game) (put one step back; it's already off the list), take() (the step push() puts
  //   on when given none, usually a snapshot; with it, Restart can be undone too), list(game) (the steps, if not
  //   game.history), cap (most steps kept; the oldest go), over (() => true once the puzzle's done: Undo greys out;
  //   game.won if not given), can (() => true while Undo may act; !over() if not given), after (draw and save, after
  //   Undo or Restart), restart (true: Restart greys out with Undo, or with started), started (() => true once
  //   there's something for Restart to clear, where that isn't the same as having steps: Sunbeams' shared floors),
  //   shelf ({has(game), undo(game)}: what Undo takes back once the list is empty, kept outside it: Fish Bones' Restarts,
  //   put away so the swaps they cleared don't count),
  //   first ({has(game), undo(game)}: what Undo takes back before the list, kept outside it: Morning Stretch's letters
  //   in the word being typed)}.
  // Returns {push(step), undo(), restart(reset, step), size(), list(game), sync()}. ⌘Z or Ctrl+Z is Undo, but not in a text box.
  function undoList(o) {
    const gm = () => o.game(), list = g => o.list ? o.list(g) : (g.history || (g.history = []));
    const over = () => { const g = gm(); return !g || (o.over ? o.over() : !!g.won); };
    const can = () => !!gm() && (o.can ? o.can() : !over());
    const size = () => { const g = gm(); return g ? list(g).length : 0; };
    function push(step = o.take()) {
      const g = gm(), l = list(g); l.push(step);
      if (o.cap && l.length > o.cap) { const n = l.length - o.cap; l.splice(0, n); for (const x of g.guesses || []) x.at -= n; }   // bookmarks count from the list's start
    }
    const early = () => !!o.first && !!gm() && o.first.has(gm());
    const shelved = () => !!o.shelf && !!gm() && o.shelf.has(gm());
    function undo() {
      if (!can() || !(early() || size() || shelved())) return false;
      if (!rewinding) sound.play("undo");
      const g = gm(); if (early()) o.first.undo(g); else if (size()) o.back(list(g).pop(), g); else o.shelf.undo(g);
      if (o.after) o.after(); return true;
    }
    // Restart: back to the start, with reset(game) doing the page's part. Costs the gold paw. With step (or take), the
    // board as it was goes on the list first, so Undo brings it back; with neither, the list is emptied.
    const started = () => o.started ? !!gm() && o.started() : size() > 0;
    function restart(reset, step) {
      if (!can() || !started()) return false;
      const g = gm();
      if (step !== undefined) push(step); else if (o.take) push(); else list(g).length = 0;
      g.restarted = true; reset(g); if (o.after) o.after(); return true;
    }
    function sync() {
      const b = $("undoBtn"), r = o.restart && $("restartBtn");
      if (b) b.disabled = over() || !(early() || size() || shelved()); if (r) r.disabled = over() || !started();
    }
    if ($("undoBtn")) $("undoBtn").onclick = () => undo();
    document.addEventListener("keydown", e => {
      if (!(e.ctrlKey || e.metaKey) || e.shiftKey || e.altKey || e.key.toLowerCase() !== "z") return;
      if (/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName) || e.target.isContentEditable || $("overlay").classList.contains("show")) return;
      e.preventDefault(); undo();
    });
    return {push, undo, restart, size, list: g => list(g || gm()), sync};
  }

  /* ---------- bookmarks (guesses) ---------- */
  // Bookmark (called Guess until 2026-11; the code keeps the old names), as in Toydoku and Fair Play, for a game whose
  // moves go on an Undo list (game.history): Bookmark marks the board as it is, and the next thing put on it glows
  // violet; Return to Bookmark takes everything back to the latest bookmark in one tap, through the game's own Undo (so it's free, as Undo is). A guess is kept as {i, at}: the square
  // and how long the Undo list was before it, so plain Undo past it, or the square being emptied, ends it.
  // o: {game: () => game, undo (one step), draw (after a change), board (the element that shows it's armed), what
  // ("toy", "number"…: for the note line), over (() => true once the puzzle's finished; game.won if not given),
  // moves (the Undo list, if it isn't game.history), history (a G.history: its undo and list stand in for undo and moves)}. Call before(i) just before the move that fills square i goes on the Undo
  // list; draw the glow on each of list(); clear() on Restart; sync() wherever the buttons are brought up to date.
  let rewinding = false;   // Return to Bookmark is undoing, step by step
  function guesser(o) {
    if (o.history) { o.undo = o.undo || o.history.undo; o.moves = o.moves || (gm => o.history.list(gm)); }
    let armed = false;
    const g = () => o.game(), btn = $("guessBtn"), back = $("backBtn"), hist = gm => o.moves ? o.moves(gm) : gm.history;
    const list = () => { const gm = g(); if (!gm) return []; gm.guesses = (gm.guesses || []).filter(x => x.at < hist(gm).length); return gm.guesses; };
    const sync = () => {
      const gm = g(), done = !gm || (o.over ? o.over() : gm.won);
      if (done) armed = false;
      btn.setAttribute("aria-pressed", String(armed)); btn.disabled = done;
      back.hidden = done || !list().length;
      if (o.board) o.board.classList.toggle("guessing", armed);
    };
    btn.onclick = () => {
      const gm = g(); if (!gm || (o.over ? o.over() : gm.won)) return;
      armed = !armed; sync(); if (armed) sound.play("bookmark"); if (armed) note(`Bookmarked: the next ${o.what || "one"} you put in glows, and Return to Bookmark returns here`, 3500); else note("");
    };
    back.onclick = () => {
      const gm = g(), gs = list(); if (!gm || (o.over ? o.over() : gm.won) || !gs.length) return;
      const to = gs[gs.length - 1].at;
      rewinding = true;   // one swoosh, not an Undo blip a step
      try { while (hist(gm).length > to) { const n = hist(gm).length; o.undo(); if (hist(gm).length >= n) break; } } finally { rewinding = false; }
      sound.play("back"); armed = false; list(); o.draw(); note("Back at your bookmark.", 3000);
    };
    return {
      before(i) { const gm = g(); if (!armed || !gm) return; armed = false; list().push({i, at: hist(gm).length}); },
      list: () => list().map(x => x.i),
      armed: () => armed,
      disarm() { armed = false; },
      clear() { const gm = g(); if (gm) gm.guesses = []; armed = false; },
      sync,
    };
  }

  /* ---------- helpers' uses ---------- */
  // A helper's uses left (G.uses), written once for Toy Box, Bubbles, Bird Watch and Mew Hue: a badge on the icon's
  // corner (the <b> a button carries, made if it has none), "n left" for VoiceOver, and the button put away once
  // they're used up. What a helper costs is in PAW_COST, with the rest.
  function uses(id, n) {
    const b = $(id); if (!b) return;
    let c = b.querySelector("b"); if (!c) { c = document.createElement("b"); c.className = "count"; b.append(c); }
    c.textContent = n; b.hidden = !(n > 0);
    const copy = b.cloneNode(true); copy.querySelectorAll("b, svg").forEach(x => x.remove());
    b.setAttribute("aria-label", `${copy.textContent.replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF\uFE0F]/gu, "").trim()}, ${n} left`);
  }

  /* ---------- admire ---------- */
  // Admire (G.admire): once a puzzle's won, a button that takes the marks off the board to show the finished picture,
  // and puts them back (Open the Door!'s numbers, Catdoku's paws); the win card's Admire button turns it on. o: {btn
  // (its id), board (the element given .bare: the page's CSS says what goes), won (() => true once the puzzle's won),
  // hide, show (the button's words each way), of, key and save (where to keep it, if it's kept: Open the Door!
  // keeps it in its settings)}. Returns {set(on), sync()}: call sync() after every draw.
  let admiring = null;
  function admire(o) {
    const b = $(o.btn);
    let bare = !!(o.of && o.of()[o.key]);
    function sync() {
      const won = !!o.won(), on = won && bare;
      o.board.classList.toggle("bare", on); b.hidden = !won;
      b.setAttribute("aria-pressed", String(on)); relabel(b, on ? o.show : o.hide);
    }
    function set(v) { bare = !!v; if (o.of) { o.of()[o.key] = bare; if (o.save) o.save(); } sync(); }
    b.onclick = () => { if (o.won()) set(!bare); };
    admiring = {set, sync};
    return admiring;
  }

  /* ---------- digit pad ---------- */
  // The number pad of the logic games you fill in with digits (High Perch, Open the Door!, Window Ledges), written
  // once (G.pad): 1 to max and ⌫ in #pad, Notes (#notesBtn, dashed digits on the pad while it's on), putting a digit
  // in or jotting it as a note, and Auto Notes. Notes are a bitmask per square in game.notes (bit v for digit v).
  // o: {game: () => game, max (() => the highest digit), sel (() => the square picked, -1 for none), select(i),
  //   first (() => the square the keys pick when none is: 0 if not given), editable(i) (a square that takes digits;
  //   others are left alone), cell(i) (a square at all: Window Ledges' walls aren't; true if not given),
  //   peers(i) (the squares a digit put in square i comes off the notes of: its row and column, or its runs),
  //   open(i) (the digits square i can still take, as a mask, for Auto Notes), auto (() => true while Auto Notes is
  //   on), playing (() => true while the puzzle's on), push (put a step on Undo), before(i) (just before a digit goes
  //   in: the bookmark's glow), changing() (just before the board changes, for a page that compares before and after),
  //   after(changed) (after a pad button or key: when changed, the page checks for a win, draws and saves), draw, save,
  //   noteKeys (the letters that turn Notes on and off: ["n"] if not given)}.
  // put(v) returns true when it changed the board. Shift with a digit jots it as a note, whether Notes is on or not.
  // Holding a pad button down makes its digit stick, as Toydoku's toys do: while it's stuck, each square tapped takes it
  // (the page's tap calls tap(i) first, which says whether it did); holding it again, or another, lets it go.
  function digitPad(o) {
    let noting = false, stuck = null;
    const g = () => o.game(), cell = i => !o.cell || o.cell(i), keys = o.noteKeys || ["n"];
    const fill = () => { const gm = g(); gm.notes = gm.notes.map((m, i) => cell(i) && !gm.grid[i] ? o.open(i) : m); };
    // digit v has just come out of square i: with Auto Notes on, it goes back on the notes of the empty squares
    // round it that could take it, and square i gets all of its own
    function back(i, v) {
      if (!o.auto()) return;
      const gm = g();
      for (const p of o.peers(i)) if (!gm.grid[p] && o.open(p) >> v & 1) gm.notes[p] |= 1 << v;
      if (!gm.grid[i]) gm.notes[i] = o.open(i);
    }
    function put(v) {
      const gm = g(), i = o.sel();
      if (!o.playing() || i < 0 || !cell(i) || (o.editable && !o.editable(i))) return false;
      gm.started = true;
      if (!(noting && v) && v && gm.grid[i] !== v && o.before) o.before(i);
      if (o.changing) o.changing();
      o.push();
      const was = gm.grid[i], broke = o.broken ? o.broken() : 0;
      if (noting && v) { if (gm.grid[i]) gm.grid[i] = 0; gm.notes[i] ^= 1 << v; sound.play("mark"); }
      else {
        gm.grid[i] = v && gm.grid[i] !== v ? v : 0;
        if (gm.grid[i]) for (const p of [i, ...o.peers(i)]) gm.notes[p] &= ~(1 << v);   // a digit put in comes off the notes round it
        else if (!v) gm.notes[i] = 0;
        if (was && gm.grid[i] !== was) back(i, was);
        // a digit in (o.sound: the game's own sound for it, else every game's put-down) or out; o.broken() counts what Auto
        // check shows red, so a digit that breaks a rule gets every game's low buzz too
        if (gm.grid[i]) { sound.play(o.sound || "put"); if (o.broken && o.broken() > broke) sound.play("wrong", {}, .12); }
        else if (was) sound.play("erase");
      }
      return true;
    }
    function make() {
      const pad = $("pad"); pad.innerHTML = ""; pad.classList.add("digitPad");
      const hold = (b, v) => {
        let t = null, long = false; b.dataset.v = v;
        const stop = () => { clearTimeout(t); t = null; };
        b.addEventListener("pointerdown", () => { long = false; stop(); t = setTimeout(() => { long = true; if (!o.playing()) return; stuck = stuck === v ? null : v; o.draw(); }, 450); });
        for (const ev of ["pointerup", "pointerleave", "pointercancel"]) b.addEventListener(ev, stop);
        b.addEventListener("contextmenu", e => e.preventDefault());
        b.onclick = () => { if (long) { long = false; return; } if (stuck !== null && stuck !== v) { stuck = null; o.draw(); } o.after(put(v)); };
        pad.append(b);
      };
      for (let v = 1; v <= o.max(); v++) {
        const b = document.createElement("button"); b.textContent = v;
        // a game whose numbers have colours (o.colours) colours its pad to match (G.numbers)
        if (o.colours) { const [bg, ink] = numbers.look(v); b.classList.add("num"); b.style.setProperty("--num", bg); b.style.setProperty("--num-ink", ink); }
        hold(b, v);
      }
      // the eraser, as Toydoku's (not ⌫)
      const er = document.createElement("button"); er.className = "erase"; er.innerHTML = iconSVG("erase"); er.setAttribute("aria-label", "Erase"); hold(er, 0);
    }
    const sync = () => { $("pad").classList.toggle("noting", noting); $("notesBtn").setAttribute("aria-pressed", String(noting));
      for (const b of $("pad").children) b.classList.toggle("sticky", stuck !== null && +b.dataset.v === stuck); };
    function tap(i) {
      if (stuck === null || !o.playing() || !cell(i) || (o.editable && !o.editable(i))) return false;
      o.select(i); o.after(put(stuck)); return true;
    }
    const toggle = () => { const gm = g(); if (!gm || gm.won) return; noting = !noting; o.draw(); };
    $("notesBtn").onclick = toggle;
    // Auto Notes turned on fills in every maybe; turned off, takes every note off. Undo puts them back.
    function autoNotes() {
      if (!o.playing()) return;
      const gm = g(), before = gm.notes.slice();
      if (o.auto()) fill(); else gm.notes = gm.notes.map(() => 0);
      if (gm.notes.some((m, i) => m !== before[i])) { const now = gm.notes; gm.notes = before; o.push(); gm.notes = now; gm.started = true; }
      o.draw(); o.save();
    }
    // the pad's keys: 1 to max put a digit in (with Shift, jot it as a note), Backspace, Delete or 0 take it out,
    // and noteKeys turn Notes on and off. True when the key was the pad's.
    function key(e) {
      const d = /^(Digit|Numpad)([1-9])$/.exec(e.code || ""), k = e.key;
      if (d && +d[2] <= o.max()) {
        if (o.sel() < 0) o.select(o.first ? o.first() : 0);
        const was = noting; if (e.shiftKey) noting = true;
        const did = put(+d[2]); noting = was; o.after(did); e.preventDefault(); return true;
      }
      if (k === "Backspace" || k === "Delete" || k === "0") { o.after(put(0)); e.preventDefault(); return true; }
      if (keys.includes(k.toLowerCase())) { toggle(); return true; }
      return false;
    }
    return {put, make, sync, toggle, key, fill, autoNotes, tap, noting: () => noting, off() { noting = false; stuck = null; }};
  }

  /* ---------- sideways ---------- */
  // True while a phone held sideways has the board on the left and the rest beside it (games.css, main > .stage),
  // for a page that sizes its board in script.
  const SIDEWAYS = "(orientation:landscape) and (max-height:500px)";
  function sideways() {
    return matchMedia(SIDEWAYS).matches && !document.body.classList.contains("full") && !!document.querySelector("main > .stage");
  }

  /* ---------- full screen ---------- */
  // A game's board filling the screen, for games whose board gains from the room (a big mat to look around, a
  // painting). The browser's own full screen where it has one (not on an iPhone), and the page filling the window
  // either way: body.full, with the title and menu put away (games.css); each game lays out the rest. The button
  // gets its icon here; it, F, or Escape goes in and out. o: {btn, name (for the dashboard),
  // change(on, toggled) (lay out again; toggled when it went in or out, not when the window only changed)}
  function fullScreen(o) {
    const isOn = () => document.body.classList.contains("full");
    const screenFull = () => document.fullscreenElement || document.webkitFullscreenElement;
    o.btn.classList.add("fsBtn");
    o.btn.innerHTML = '<svg class="enter" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 8V3h5M12 3h5v5M17 12v5h-5M8 17H3v-5"/></svg>' +
      '<svg class="leave" viewBox="0 0 20 20" aria-hidden="true"><path d="M8 3v5H3M17 8h-5V3M12 17v-5h5M3 12h5v5"/></svg>' +
      (o.btn.closest(".tools, .bar") ? '<span class="lbl">Full screen</span>' : "");   // with the tools or settings, a word under it too
    if (o.btn.closest(".tools, .bar")) o.btn.classList.add("tool");
    const label = on => { o.btn.setAttribute("aria-label", on ? "Leave full screen" : "Full screen"); o.btn.title = on ? "Leave full screen (F)" : "Full screen (F)"; };
    function set(on) {
      document.body.classList.toggle("full", on);
      label(on);
      const el = document.documentElement;
      try {
        if (on && !screenFull()) { const go = el.requestFullscreen || el.webkitRequestFullscreen; if (go) Promise.resolve(go.call(el)).catch(() => {}); }
        if (!on && screenFull()) { const leave = document.exitFullscreen || document.webkitExitFullscreen; Promise.resolve(leave.call(document)).catch(() => {}); }
      } catch (e) {}
      if (on) track(`${o.name} full screen`);
      o.change(on, true);
    }
    // only the button's label to start with: the game may not have its puzzle out yet (a saved one is reopened
    // later), so change() waits for full screen to be turned on or off
    label(false);
    o.btn.addEventListener("click", () => set(!isOn()));
    document.addEventListener("keydown", e => {
      if (e.ctrlKey || e.metaKey || e.altKey || document.querySelector(".spot") || $("overlay").classList.contains("show") || /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName) || e.target.isContentEditable) return;
      if (e.key === "f" || e.key === "F") set(!isOn());
      else if (e.key === "Escape" && isOn() && !screenFull()) set(false);
    });
    // leaving the browser's full screen (Escape, or a swipe) leaves the game's too
    const changed = () => { if (!screenFull() && isOn()) set(false); else o.change(isOn(), false); };
    document.addEventListener("fullscreenchange", changed);
    document.addEventListener("webkitfullscreenchange", changed);
    return {on: isOn, set};
  }

  /* ---------- lives ---------- */
  // Lives as hearts, the same in every game that has them: three to start (per), lost hearts left hollow, and running
  // out offers "Wait, I'm only mostly dead!", three more at a time up to nine on one puzzle (max). The game keeps them
  // in its own saved object, so saved games carry on: o: {el (the hearts), of: () => that object, key (its field for
  // lives left, "hearts" by default; the lives given out are in livesUsed, taken as per where a save has none), on
  // (what they're for, in the cards' words: "puzzle", "floor", "level", "painting"), revived() (after a revive: the
  // game's flags, draw and save), keep (the revive card's button), reviveMedia(words) (a picture for that card)}.
  // A game with no revive (max = per) can use show(left, used) alone, with unit: [one, many] if they aren't lives.
  function lives(o) {
    const per = o.per || 3, max = o.max || 9, key = o.key || "hearts";
    const left = () => o.of()[key], used = () => o.of().livesUsed || per;
    const [one, many] = o.unit || ["life", "lives"];   // what a heart is, for VoiceOver and the game's notes
    const say = h => `${h} ${h === 1 ? one : many} left`;
    function show(h = left(), u = used()) {
      o.el.innerHTML = Array.from({length: Math.max(per, u)}, (_, k) => k < h ? "♥" : '<span class="lost">♥</span>').join("");
      o.el.setAttribute("aria-label", say(h));
    }
    // o.sound false: the game plays its own sound for a life lost (Cat Burglar's wrong tap, Hide & Seek's woken cat)
    function lose(n = 1) { const g = o.of(); g[key] = Math.max(0, g[key] - n); if (o.sound !== false) sound.play("life"); return g[key]; }
    function refill() { const g = o.of(); g[key] = per; g.livesUsed = per; }   // back to the first three, as a restart after running out does
    const canRevive = () => used() < max;
    function revive() {
      if (!canRevive()) return;
      const g = o.of(), added = Math.min(per, max - used());
      g.livesUsed = used() + added; g[key] = added;
      if (o.revived) o.revived();
      const more = Math.ceil((max - g.livesUsed) / per), words = more ? `${more} ${more === 1 ? "revive" : "revives"} left` : "Last lives";
      openCard("Slightly alive!", `Back with ${added} more ${added === 1 ? "life" : "lives"}. ${more ? words : "No revives left"} on this ${o.on}.`,
        [[o.keep || "Keep playing", closeCard, true]], o.reviveMedia ? o.reviveMedia(words) : null);
    }
    const reviveBtn = primary => ["Wait, I'm only mostly dead! Mostly dead is slightly alive, folks!", revive, !!primary];
    // Out of lives: the game's own ways on (btns, the first the main one), the revive while there are lives to give
    // (or a line saying they're used up), then more, and Share and Home (loseCard); result: {n: the level played}.
    function outCard({text = "Pick how you want to keep going.", btns = [], more = [], media = null, after = null, result} = {}) {
      const all = [...btns];
      if (canRevive()) all.push(reviveBtn());
      else text = `All ${max} lives on this ${o.on} are used up.`;
      loseCard("Out of lives", text, [...all, ...more], media, after, {result});
    }
    return {left, used, say, show, lose, refill, canRevive, revive, reviveBtn, outCard};
  }

  /* ---------- a few choices as radio buttons ---------- */
  // A setting with a few choices shows them all as a row of radio pills, as on the Settings page (decided 2026-11-08:
  // Catlas's Answer, Knit Pick's Words), in place of a picker that hides them. The page's own select stays, hidden,
  // for its bookkeeping: a pill sets it and sends its change, and setting it from script moves the pill too.
  // names: {value: words} in place of the options' own words.
  function radios(sel, name, names = {}) {
    const label = sel.closest("label"), f = document.createElement("fieldset"), n = sel.id + "Pills";
    f.className = "seg"; f.id = n;
    const leg = document.createElement("legend"); leg.className = "segName"; leg.textContent = name || sel.getAttribute("aria-label") || ""; f.append(leg);
    const ins = [...sel.options].map(o => {
      const l = document.createElement("label"), i = document.createElement("input"); i.type = "radio"; i.name = n; i.value = o.value;
      const w = document.createElement("span"); w.textContent = names[o.value] || o.textContent; l.append(i, w); f.append(l);
      i.onchange = () => { if (i.checked && sel.value !== o.value) { sel.value = o.value; sel.dispatchEvent(new Event("change", {bubbles: true})); } };
      return i;
    });
    const sync = () => { const v = sel.value; ins.forEach(i => { i.checked = i.value === v; }); };
    const d = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, "value");
    Object.defineProperty(sel, "value", {configurable: true, get() { return d.get.call(this); }, set(v) { d.set.call(this, v); sync(); }});
    sel.addEventListener("change", sync);
    (label || sel).after(f); (label || sel).hidden = true; (label || sel).style.display = "none"; sync();
    return f;
  }

  /* ---------- dark emoji ---------- */
  // Text with a dark emoji (🐾, black on most phones) that would vanish on the dark page: each one goes in a small light
  // round backing in dark mode (.darkemo in games.css), as the walkthrough does with its emoji. Used for switches'
  // names and lines and the cards' words.
  function emoText(el, text) {
    if (!/🐾/.test(text)) { el.textContent = text; return; }
    el.textContent = "";
    for (const bit of text.split(/(🐾)/)) {
      if (bit === "🐾") { const e = document.createElement("span"); e.className = "darkemo"; e.textContent = bit; el.append(e); }
      else if (bit) el.append(bit);
    }
  }

  /* ---------- a goal as a fraction ---------- */
  // The status line's goal as a fraction with a small icon for what's counted (decided 2026-11-08): Tangle's
  // "56/59 ○" (crossings left of those dealt, the white dot the board draws), Pounce's "🐾 12/20" (moves left). VoiceOver
  // hears it in words (say). icon: an SVG's inside on a 16 × 16 view (an <image> for a picture), or a short text (an
  // emoji); before: icon first. With no el, it gives back the HTML, for a line holding more than the fraction.
  function tally(el, n, of, icon, say, before) {
    const ic = /</.test(icon) ? `<svg class="tic" viewBox="0 0 16 16" aria-hidden="true">${icon}</svg>` : `<span class="tic" aria-hidden="true">${icon}</span>`;
    const num = `<span aria-hidden="true">${n}/${of}</span>`;
    const html = `<span class="tally" role="text" aria-label="${say}">${before ? ic + num : num + ic}</span>`;
    if (el) el.innerHTML = html;
    return html;
  }

  /* ---------- zoom and full screen ---------- */
  // One set of round buttons, the same in every game that zooms or goes full screen: full screen (through fullScreen
  // above), +, − and one more where the game has it (Twirl's Fit, Catlas's back to the lit country). + and − on the
  // keyboard press them too. Each game keeps its own pinch, drag and scroll. In every game they sit on a line of their
  // own under the board's right-hand corner (decided 2026-11-08, after Twirl's), so they never hide part of the board.
  // o: {at (the board's box: the line goes in it, at the end, or with below: an element, just after that element),
  // below, mid (a button for the middle of the line, as Twirl's Hint), zoomIn, zoomOut (leave both out for full screen
  // alone), more: {label (a word or SVG), name, fn}, full: {name, change} (as fullScreen's)}. Without below, the
  // buttons go in the board's bottom-right corner (no game uses that now). Returns {el, fs, can(zoomIn, zoomOut, more)}.
  function zoomer(o) {
    const el = document.createElement("div"), end = document.createElement("span");
    el.className = "zoombox" + (o.below ? " below" : ""); end.className = "zend";
    el.setAttribute("role", "group"); el.setAttribute("aria-label", o.zoomIn ? "Zoom" : "Full screen");
    if (o.mid) { const m = document.createElement("span"); m.className = "zmid tools"; m.append(o.mid); el.append(m); }
    el.append(end);
    const btn = (html, name, fn) => {
      const b = document.createElement("button"); b.type = "button"; b.className = "zb"; b.innerHTML = html;
      if (name) { b.setAttribute("aria-label", name); b.title = name; }
      if (fn) b.addEventListener("click", fn);
      end.append(b); return b;
    };
    let fs = null;
    if (o.full) fs = fullScreen({btn: btn(""), name: o.full.name, change: o.full.change});
    const zin = o.zoomIn ? btn("+", "Zoom in (+)", o.zoomIn) : null, zout = o.zoomOut ? btn("−", "Zoom out (−)", o.zoomOut) : null;
    const more = o.more ? btn(o.more.label, o.more.name, o.more.fn) : null;
    if (more && !/</.test(o.more.label)) more.classList.add("word");
    if (o.below && o.below !== true) o.below.after(el);
    else { if (!o.below && getComputedStyle(o.at).position === "static") o.at.style.position = "relative"; o.at.append(el); }
    if (zin) document.addEventListener("keydown", e => {
      if (e.ctrlKey || e.metaKey || e.altKey || document.querySelector(".spot") || $("overlay").classList.contains("show") || /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName) || e.target.isContentEditable) return;
      const b = e.key === "+" || e.key === "=" ? zin : e.key === "-" || e.key === "_" ? zout : null;
      if (b && !b.disabled) { e.preventDefault(); b.click(); }
    });
    const can = (i, out, m) => { if (zin) zin.disabled = !i; if (zout) zout.disabled = !out; if (more && m !== undefined) more.disabled = !m; };
    return {el, fs, can};
  }

  // If something breaks, say what on the page and count it on the dashboard, so it can be fixed.
  function reportError(msg, where) {
    track(`Error: ${msg}${where ? ` (${where})` : ""}`);
    const m = $("msg"); if (m) m.textContent = `Something went wrong: ${msg}`;
  }
  // An error in a puzzle builder (a worker made from a Blob, so its address is a made-up blob: one) says the page it
  // came from, as the blob's address names no game (Pawprints, 2026-11-27).
  // The browser's own notice that a resize was put off to the next frame ("ResizeObserver loop …") isn't a fault: the
  // board is measured again a moment later. It comes as an error event with no error in it, so it's left out (Pawprints,
  // 2026-12-25).
  window.addEventListener("error", e => { if (!e.error && /^ResizeObserver loop/.test(e.message)) return; const f = e.filename || ""; reportError(e.message, `${/^blob:/.test(f) ? `${location.pathname.split("/").filter(s => s && !/\.html$/.test(s)).pop() || "home"} builder` : f.split("/").slice(-2).join("/")}:${e.lineno}`); });
  window.addEventListener("unhandledrejection", e => reportError(String((e.reason && e.reason.message) || e.reason)));
  // Reopen a saved puzzle. If that fails, report why and start a fresh puzzle instead of
  // leaving an empty board.
  // A saved puzzle that's already over (won or lost) isn't shown again with its end card: coming back to the game
  // starts a new one instead, as its New button does. An end card is one with the way back to the front page
  // (homeBtn); one opened while the saved puzzle is being reopened (up to the first tap or key, or a few seconds,
  // as some games open it once the board's drawn) isn't shown, and the New button is pressed in its place.
  let reopening = false;
  const doneReopening = () => { reopening = false; };
  ["pointerdown", "keydown"].forEach(t => addEventListener(t, doneReopening, true));
  function reopen(fn, fresh) {
    reopening = true; setTimeout(doneReopening, 5000);
    try { fn(); }
    catch (e) {
      const why = `${e.message}${e.stack ? ` (${e.stack.split("\n")[0]})` : ""}`;
      track(`Error: couldn't reopen saved puzzle: ${why}`);
      fresh(`Your saved puzzle couldn't be reopened, so here's a new one. (${e.message})`);
    }
  }

  return {COFFEE, coffeeLink, sound, ladder, ANOTHER, CHANGE, MAGNET, POMS, poms: () => load(POMS).poms !== false, pomSwitch, tally, emoText, radios, pawLost, pieces, GAMES, BETA, ADOPTION_SHELF, MODES, MODE_OF, MODE_PAGES, shownName, GROUPS, SHELF_COLOUR, onShelf, betaAsk: fn => { betaAsk = fn; }, RETIRING, RETIRE_DAYS, RETIRE_SHELF, retiring, favorites, favStar, matches, $, nav, daily, dailyStreak, dailyDoneToday, dailyWon, dailyLine, load, save, builder, openCard, closeCard, winCard, loseCard, homeBtn, sizeUp, otherSize, levelMenu, note, helpLater, cellAt, hinter, HINT, HINT_MS, gridKeys, nearestThatWay, CURSOR, track, reopen, fullScreen, zoom: zoomer, lives, history: undoList, pad: digitPad, admire, uses, sideways, relabel, icon: iconSVG, guesser, yourTurn, describe, at, listed, andMore, slower, switch: makeSwitch, SETTINGS, ROWS, readSetting, writeSetting, pendingOf, rowMode, setRow, rowGames, meaning, plainText, breakable,
          setupTimer, freshClock, streak, breakStreak, spotlight, toysOff, saveToys, needToys, numbers, goldPaw, smallPaw, goldPaws, goldAt, mastered, whiskers, masterPill, bestName, shareResult, checkClock, finishClock, timeLineEl, showBests, readShare, offerShare, shareCard, shareGame, puzzleNow, retry, RETRIED, againBtn, sendLink, feedbackCard, feedbackFor, toyPicker, pickLook};
})();

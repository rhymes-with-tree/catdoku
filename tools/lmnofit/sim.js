// L-M-N-O-Pom Fit's simulated player, which set the levels' points goals (README, L-M-N-O-Pom, Fit).
// node tools/lmnofit/sim.js [trays a level, default 100]   (NOSWAT=1: never swat; GOAL=99999: play until stuck)
// It reads the rules and levels from lmnofit/index.html. Each time it puts in the piece, spot and turn that spells the
// most points among the familiar words of up to five letters (a careless player doesn't see longer ones), or else the
// one packed tightest (the most sides against pompoms or the edge); stuck, it swats once.
const fs = require("fs"), path = require("path"), root = path.join(__dirname, "../..");
const page = fs.readFileSync(path.join(root, "lmnofit/index.html"), "utf8");
const a = page.indexOf("const COLS = 5"), b = page.indexOf("</script>", a);
eval(page.slice(a, b).replace(/^const /gm, "var "));
const w = JSON.parse(fs.readFileSync(path.join(root, "words/words.json"), "utf8"));
const NOT = new Set(page.match(/const NOT = new Set\("([^"]+)"/)[1].split(" "));
var DICT = new Set([w.familiar, w.common].join(" ").split(" ").filter(x => /^[a-z]{3,7}$/.test(x) && !NOT.has(x)));
const SEEN = new Set(w.familiar.split(" ").filter(x => x.length <= 5 && DICT.has(x)));
function play(level, seed) {
  const lv = LV[level], goal = +(process.env.GOAL || lv.goal);
  const board = startTray(seed, level, DICT); let score = 0, i = 0, hand = [], moves = 0, swat = false;
  for (;;) {
    if (!hand.length) { hand = [0, 1, 2].map(k => pieceOf(seed, level, i + k)); i += 3; }
    let best = null;
    for (let h = 0; h < hand.length; h++) for (let r = 0; r < turns(hand[h]); r++) for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
      const cells = cellsOf(hand[h], x, y, r); if (!fits(board, cells)) continue;
      const t = board.slice(); for (const [X, Y, p] of cells) t[Y * COLS + X] = p;
      const pts = findWords(t, DICT).filter(o => SEEN.has(o.word) || o.word.length <= 3).reduce((s, o) => s + o.pts, 0);
      let nb = 0; for (const [X, Y] of cells) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const u = X + dx, v = Y + dy; if (u < 0 || u >= COLS || v < 0 || v >= ROWS || t[v * COLS + u]) nb++; }
      const val = pts * 100 + nb + Math.random() * .5; if (!best || val > best.val) best = {val, h, cells};
    }
    if (!best) { if (!swat && !process.env.NOSWAT) { swat = true; for (let c = (ROWS - 2) * COLS; c < COLS * ROWS; c++) board[c] = null; continue; } return {win: false, score, moves}; }
    for (const [X, Y, p] of best.cells) board[Y * COLS + X] = p; hand.splice(best.h, 1); moves++;
    for (const o of findWords(board, DICT)) { score += o.pts; for (const c of o.cells) board[c] = null; }
    if (score >= goal) return {win: true, swat, score, moves};
    if (moves > 400) return {win: true, swat, score, moves};
  }
}
const N = +(process.argv[2] || 100);
for (let L = 1; L <= MAX_LEVEL; L++) {
  let wins = 0, clean = 0; const sc = [];
  for (let s = 1; s <= N; s++) { const r = play(L, s * 7919 + L); if (r.win) { wins++; if (!r.swat) clean++; } sc.push(r.score); }
  sc.sort((x, y) => x - y);
  console.log(`level ${L}, goal ${LV[L].goal}: won ${Math.round(100 * wins / N)}%, ${Math.round(100 * clean / N)}% without a swat; points at the end, middle ${sc[N >> 1]}`);
}

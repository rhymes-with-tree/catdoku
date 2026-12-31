/* The rules of Knock It Off, shared by the game page, its background workers and tools/make-tables.js:
   what each thing does, one step of the cat, the solver that finds the fewest moves, and live table dealing. */
// Directions are numbered 0 up, 1 down, 2 left, 3 right. Walls are a bitmask of sides: 1 top, 2 bottom, 4 left, 8 right.
// Each level: [width, height, things that push, things that roll, things that won't budge, walled sides,
// food bowls, odd-shaped table (0 or 1), the least and the most its fewest moves may be, the fewest traps (kioTraps),
// candles, catnip patches, strips of tape, rolls of paper towel (0 or 1), spray bottles (0 or 1), lazy Susans (0 or 1), robot vacuums (0 or 1)].
// (A function, so the worker gets it too.)
function kioLevels(n) {
  return [null,
    [5, 5, 3, 0, 0, 0, 0, 0, 8, 10, 0, 0, 0, 0, 0], [5, 5, 3, 0, 1, 0, 0, 0, 10, 11, 0, 0, 0, 0, 0], [6, 5, 3, 1, 1, 0, 0, 0, 13, 16, 0, 0, 0, 0, 0],
    [6, 6, 3, 1, 2, 1, 0, 0, 16, 20, 0, 0, 0, 0, 0], [6, 6, 3, 1, 2, 1, 1, 0, 17, 21, 1, 0, 0, 0, 0], [6, 6, 3, 1, 2, 1, 1, 1, 18, 22, 1, 0, 0, 0, 0],
    [7, 6, 3, 1, 3, 1, 1, 0, 20, 25, 1, 1, 0, 0, 0], [7, 6, 4, 2, 3, 1, 1, 1, 21, 26, 1, 0, 2, 0, 0], [7, 7, 3, 1, 4, 2, 1, 0, 23, 28, 2, 1, 1, 1, 0],
    [7, 7, 3, 1, 3, 1, 1, 0, 24, 30, 2, 0, 0, 2, 1], [7, 7, 3, 1, 4, 1, 1, 0, 25, 31, 2, 1, 1, 1, 0], [7, 7, 3, 1, 5, 2, 1, 1, 27, 33, 2, 0, 1, 2, 1],
    [8, 7, 3, 1, 5, 1, 1, 0, 28, 34, 2, 1, 1, 1, 0], [8, 7, 3, 1, 5, 2, 1, 1, 29, 36, 2, 0, 2, 2, 1], [8, 7, 4, 1, 5, 1, 1, 1, 31, 37, 2, 1, 2, 2, 0],
    [7, 7, 3, 1, 5, 2, 1, 1, 32, 39, 2, 1, 1, 2, 1], [8, 7, 3, 2, 6, 2, 1, 1, 33, 40, 3, 1, 2, 2, 0], [8, 8, 3, 1, 7, 2, 1, 1, 34, 41, 3, 0, 2, 2, 1],
    [8, 8, 3, 1, 7, 2, 1, 1, 36, 43, 3, 1, 3, 2, 0], [8, 8, 3, 1, 7, 2, 1, 1, 37, 45, 3, 1, 2, 2, 1],
    // past 20, one new thing a level (the owner's picks, 2026-11-15): the spray bottle at 21
    [8, 8, 3, 1, 6, 2, 1, 1, 39, 46, 3, 0, 2, 2, 0, 1],
    // and the lazy Susan at 22 (no candle or paper towels with it: neither is turned)
    [8, 8, 3, 1, 6, 2, 1, 1, 40, 48, 3, 0, 2, 2, 0, 0, 1],
    // and the robot vacuum at 23 (no catnip with it, so every move of Fred's is one step of the vacuum's)
    [8, 8, 3, 1, 6, 2, 1, 1, 42, 50, 4, 0, 0, 2, 0, 0, 0, 1]][n];
}
// What each kind of thing does: 0 pushes one square, 1 rolls, 2 must stay on the table, 3 won't budge,
// 4 the candle (pushes one square, never next to books, and starts a fire when it falls), 5 water (pushes one
// square, and puts the fire out when it falls), 6 the roll of paper towel (see kioRollPush), 7 the spray bottle
// (pushes one square; it watches its row and squirts the cat for stepping in, so it can only be pushed up or down).
// The robot vacuum ("r") won't budge for Fred either, but it moves on its own (see kioVacStep).
function kioCls(k) { return "mshL".includes(k) ? 0 : "gv".includes(k) ? 5 : "yi".includes(k) ? 1 : k === "f" ? 2 : k === "c" ? 4 : k === "p" ? 6 : k === "w" ? 7 : 3; }
// The rows a spray bottle watches (a 0/1 array, one per row), from things [{k, c}] or codes (square * 8 + kind).
function kioSprayRows(W, H, items) {
  const rows = new Uint8Array(H);
  for (const it of items) { const code = typeof it === "number", m = code ? it & 7 : kioCls(it.k), c = code ? it >> 3 : it.c; if (m === 7) rows[Math.floor(c / W)] = 1; }
  return rows;
}
// Moves you have to knock water off after the candle falls.
function kioFireMoves() { return 6; }

// The table ready for moving about on: nxt[c * 4 + d] is the square next to c in direction d,
// -1 if that's off the table and -2 if a wall is in the way. Squares with lemons or books are marked in `fixed`,
// and the squares beside books (where the candle would set them alight) in `bookAdj`.
function kioBoard(t) {
  const {W, H, on, walls} = t, nxt = new Int16Array(W * H * 4), D = [[0, -1], [0, 1], [-1, 0], [1, 0]], WB = [1, 2, 4, 8];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) for (let d = 0; d < 4; d++) {
    const nx = x + D[d][0], ny = y + D[d][1], c = y * W + x, edge = nx < 0 || ny < 0 || nx >= W || ny >= H;
    nxt[c * 4 + d] = edge && (walls & WB[d]) ? -2 : edge || !on[ny * W + nx] ? -1 : ny * W + nx;
  }
  const fixed = new Uint8Array(W * H), bookAdj = new Uint8Array(W * H), cost = new Uint8Array(W * H).fill(1);
  for (const c of t.nip || []) cost[c] = 3;   // catnip: the cat rolls about, and the step counts as 3 moves
  const tape = new Uint8Array(W * H);         // tape: the cat won't step on it, though things slide over it
  for (const c of t.tape || []) tape[c] = 1;
  for (const it of t.items) if (kioCls(it.k) === 3 && it.k !== "r") {
    fixed[it.c] = 1;
    if (it.k === "b") for (let d = 0; d < 4; d++) { const n = nxt[it.c * 4 + d]; if (n >= 0) bookAdj[n] = 1; }
  }
  // With a roll of paper towel about, tape can be papered over later, so it isn't out of bounds for good.
  const roll = t.items.find(it => it.k === "p"), candleNo = roll ? bookAdj : bookAdj.map((v, c) => v | tape[c]);
  // a lazy Susan: a 2 × 2 tray (t.susan, its top-left square) that turns a quarter clockwise whenever the cat steps
  // onto it, carrying the cat and whatever's on it round; spin[c] is where square c's things go, or -1 off the tray
  const spin = new Int16Array(W * H).fill(-1), susan = t.susan >= 0 && t.susan != null ? [t.susan, t.susan + 1, t.susan + W + 1, t.susan + W] : [];
  susan.forEach((c, i) => { spin[c] = susan[(i + 1) % 4]; });
  return {W, H, on, walls, nxt, fixed, bookAdj, cost, nip: (t.nip || []).length > 0, tape, candleNo, roll: roll ? roll.u : -1, susan, spin};
}
// A push of the roll of paper towel at c in direction d. Its loose end points direction u.
// - Pushed the way it unrolls (d = u), it moves one square and lays paper on the square it leaves and the
//   one it ends on. The paper stays joined to the roll: `tail` counts the squares of joined paper, starting
//   under the roll and running back behind it.
// - Pushed the other way, it rolls like yarn and winds its joined paper back up as it goes. Paper on tape is
//   stuck down, so it tears off there and stays. Like yarn, it stops on tape or on loose paper.
// - Pushed sideways it moves one square, and the joined paper tears off and stays.
// `paper` (a 0/1 array, one per square) is changed in place; `blocked(n)` says if something stands on square n.
// Returns where the roll ends up, whether it fell, the joined paper left and the squares it passed, or null.
function kioRollPush(b, c, u, d, tail, paper, blocked) {
  const OPP = [1, 0, 3, 2], first = b.nxt[c * 4 + d];
  if (first === -2 || (first >= 0 && blocked(first))) return null;
  if (d === u) {
    paper[c] = 1;
    if (first === -1) return {cc: c, fall: true, tail: 0, trail: []};
    paper[first] = 1;
    return {cc: first, fall: false, tail: tail ? tail + 1 : 2, trail: [first]};
  }
  if (d !== OPP[u]) return first === -1 ? {cc: c, fall: true, tail: 0, trail: []} : {cc: first, fall: false, tail: 0, trail: [first]};
  let cc = c, t = tail, fall = false; const trail = [];
  for (;;) {
    const n = b.nxt[cc * 4 + d];
    if (n === -2 || (n >= 0 && blocked(n))) break;
    // leaving cc: wind up the paper under it, unless the paper is stuck to tape
    if (t > 0) { if (b.tape[cc]) t = 0; else { paper[cc] = 0; t--; } }
    if (n === -1) { fall = true; break; }
    cc = n; trail.push(cc);
    if (b.tape[cc] || (paper[cc] && t === 0)) break;
  }
  return {cc, fall, tail: fall ? 0 : t, trail};
}
// The robot vacuum (the owner's picks, 2026-12-05): after each of Fred's moves it goes a square along its row, the
// way it's heading (v: 2 left, 3 right). Something it meets that Fred could push, it bumps along ahead of it (a
// square, or rolling, as if Fred pushed it), and off the table if it's at the edge. Books, lemons, the food bowl, a
// candle, paper towels, Fred, a wall or the table's edge turn it round instead, and so does a thing that can't move
// on; turning round takes its move. `at(n)` gives the thing on square n (or undefined) and `cat` is Fred's square.
// Returns {c, v, bump: {from, to, trail, fell}} with to = -1 for a thing that fell, or with no bump.
function kioVacStep(b, vc, v, cat, at) {
  const turn = {c: vc, v: v ^ 1}, n = b.nxt[vc * 4 + v];
  if (n < 0 || n === cat || b.fixed[n]) return turn;
  const hit = at(n);
  if (hit === undefined) return {c: n, v};
  const m = hit;
  if (m === 2 || m === 3 || m === 4 || m === 6) return turn;
  let c = n, fell = false; const trail = [];
  for (;;) {
    const q = b.nxt[c * 4 + v];
    if (q === -2) break;
    if (q === -1) { fell = true; break; }
    if (b.fixed[q] || q === cat || at(q) !== undefined) break;
    c = q; trail.push(c);
    if (m !== 1 || b.tape[c]) break;
  }
  if (!fell && c === n) return turn;
  return {c: n, v, bump: {from: n, to: fell ? -1 : c, trail, fell}};
}
function kioVac(items) { const r = items.find(it => it.k === "r"); return r ? {c: r.c, v: r.v} : null; }
// One step of the cat in direction d, or null if it can't go. s: {cat, items: [{id, k, c}], fire: moves left to put
// out a fire (0 for none)}. Returns the new cat, items and fire, how many moves the step counts as (3 onto catnip),
// which thing moved and the squares it passed, whether it fell off, and `why` when the step loses the table
// ("bowl", "books" or "fire"). A step into a row a spray bottle watches is null too, unless `squirt` is set (the
// game page): then the bottle squirts Fred, who jumps back to where they were, and the move still counts
// (`squirt` is the square Fred was squirted on). The solver never wants a wasted move, so it leaves `squirt` off.
function kioMove(b, s, d, squirt = false) {
  const t = b.nxt[s.cat * 4 + d], paper = new Uint8Array(b.W * b.H);
  for (const c of s.paper || []) paper[c] = 1;
  const taped = c => b.tape[c] && !paper[c];   // paper over tape makes it safe to walk on
  if (t < 0 || taped(t)) return null;
  let fire = s.fire || 0, why = "", doused = false; const cost = b.cost[t];
  const hit = s.items.find(it => it.c === t);
  let res = {cat: t, items: s.items, moved: -1, trail: [], fell: false, paper: s.paper || [], tail: s.tail || 0};
  if (hit) {
    const m = kioCls(hit.k);
    if (m === 3) return null;
    let c = t, fell = false, trail = [];
    if (m === 6) {
      const r = kioRollPush(b, t, hit.u, d, s.tail || 0, paper, n => s.items.some(o => o.c === n));
      if (!r) return null;
      ({cc: c, fall: fell, trail} = r);
      res.tail = r.tail;
      res.paper = []; paper.forEach((v, q) => { if (v) res.paper.push(q); });
    } else for (;;) {
      const n = b.nxt[c * 4 + d];
      if (n === -2) break;
      if (n === -1) { fell = true; break; }
      if (s.items.some(o => o.c === n)) break;
      c = n; trail.push(c);
      if (m !== 1 || b.tape[c] || paper[c]) break;   // rolling things stop on tape or paper
    }
    if (!fell && c === t) return null;
    const items = fell ? s.items.filter(o => o !== hit) : s.items.map(o => o === hit ? {...o, c} : o);
    res = {...res, cat: t, items, moved: hit.id, trail, last: c, fell, kind: hit.k};
    if (fell && m === 2) why = "bowl";
    if (!fell && m === 4 && b.bookAdj[c]) why = "books";
    if (fell && m === 5 && fire > 0 && cost <= fire) { fire = 0; doused = true; }
    if (fell && m === 4) { res.fire = kioFireMoves(); res.lit = true; }
  }
  if (!res.lit) {
    if (fire > 0 && !doused) { fire = Math.max(0, fire - cost); if (fire === 0) why = why || "fire"; }
    res.fire = fire; res.doused = doused;
  }
  // stepping onto the lazy Susan turns it, the cat and all
  if (b.spin && b.spin[res.cat] >= 0) {
    res.items = res.items.map(o => b.spin[o.c] >= 0 ? {...o, c: b.spin[o.c]} : o);
    res.cat = b.spin[res.cat]; res.turned = true;
  }
  // a step into a row a spray bottle is watching (as it stands after this step) gets Fred squirted back
  if (kioSprayRows(b.W, b.H, res.items)[Math.floor(res.cat / b.W)])
    return squirt ? {cat: s.cat, items: s.items, fire: s.fire, paper: s.paper, tail: s.tail, cost: 1, moved: -1, squirt: t, why: "", broke: false} : null;
  // then the robot vacuum takes its step
  const vac = res.items.find(it => it.k === "r");
  if (vac) {
    const st = kioVacStep(b, vac.c, vac.v, res.cat, n => { const o = res.items.find(o => o.c === n); return o ? kioCls(o.k) : undefined; });
    const thing = st.bump && res.items.find(o => o.c === st.bump.from);
    res.items = res.items.flatMap(o => o === vac ? [{...o, c: st.c, v: st.v}] : o === thing ? (st.bump.fell ? [] : [{...o, c: st.bump.to}]) : [o]);
    res.vac = {id: vac.id, from: vac.c, to: st.c, v: st.v};
    if (thing) res.bump = {id: thing.id, kind: thing.k, trail: st.bump.trail, last: st.bump.fell ? (st.bump.trail.length ? st.bump.trail[st.bump.trail.length - 1] : st.bump.from) : st.bump.to, fell: st.bump.fell, d: st.v};
  }
  res.why = why; res.broke = !!why; res.cost = cost;
  return res;
}
function kioClear(items, fire) { return !fire && items.every(it => kioCls(it.k) === 2 || kioCls(it.k) === 3); }

// Fewest pushes a thing on each square needs to go over the edge, with nothing else in the way (255: never).
// `avoid` marks squares the thing mustn't stop on: tape (the cat could never reach it again), and for the candle
// the squares beside books too.
// With a roll of paper towel on the table, tape might get papered over, so it's left out of the count.
// `dirs` limits the pushes to those directions (the spray bottle's up and down).
function kioPushDist(b, avoid = b.roll >= 0 ? null : b.tape, dirs = [0, 1, 2, 3]) {
  const N = b.W * b.H, OPP = [1, 0, 3, 2], pd = new Uint8Array(N).fill(255), no = c => b.fixed[c] || (avoid && avoid[c]);
  for (let changed = true; changed;) {
    changed = false;
    for (let c = 0; c < N; c++) if (b.on[c] && !no(c)) for (const d of dirs) {
      const p = b.nxt[c * 4 + OPP[d]];
      if (p < 0 || b.fixed[p] || (b.roll < 0 && b.tape[p])) continue;
      const n = b.nxt[c * 4 + d], v = n === -1 ? 1 : n >= 0 && !no(n) && pd[n] < 255 ? pd[n] + 1 : 255;
      if (v < pd[c]) { pd[c] = v; changed = true; }
    }
    // a thing on the lazy Susan can be turned to any of its squares without a push
    if (b.susan && b.susan.length) { const lo = Math.min(...b.susan.map(c => pd[c])); for (const c of b.susan) if (pd[c] > lo && !no(c)) { pd[c] = lo; changed = true; } }
  }
  return pd;
}
// Fewest moves to clear the table. It searches push by push: between pushes the cat walks the shortest way,
// so a push costs the walk to the square behind the thing plus one. It looks first where the moves so far
// plus the fewest pushes still needed is smallest. Returns the moves, -1 if the table can't be cleared, or -2
// if finding out would mean looking at more than `limit` positions. With `most`, it doesn't look past that many moves
// (-1 then means it can't be cleared in `most` moves): the dealer has no use for a table over its level's range.
// s: {cat, items: [code], fire, paper: [square], tail} with code = square * 8 + what it does (kioCls), lemons
// and books left out; paper and tail as in kioRollPush.
function kioFewest(b, s, limit, most = Infinity) {
  if (s.vac) return kioFewestVac(b, s, limit, most);
  const N = b.W * b.H, OPP = [1, 0, 3, 2], FIRE = kioFireMoves();
  const pd = b.pd || (b.pd = kioPushDist(b)), pdC = b.pdC || (b.pdC = kioPushDist(b, b.candleNo));
  const pdV = b.pdV || (b.pdV = kioPushDist(b, undefined, [0, 1]));   // the spray bottle only goes up or down
  const need = items => { let h = 0; for (const code of items) { const m = code & 7; if (m === 0 || m === 5) h += pd[code >> 3]; else if (m === 4) h += pdC[code >> 3]; else if (m === 7) h += pdV[code >> 3]; else if (m === 1 || m === 6) h += 1; } return h; };
  const has = (items, m) => items.some(code => (code & 7) === m);
  const done = (items, r) => !r && items.every(code => (code & 7) === 2);
  const r0 = s.fire || 0;
  if (done(s.items, r0)) return 0;
  if ((has(s.items, 4) || r0) && !has(s.items, 5)) return -1;   // a fire with no water left to put it out
  const key = (cat, r, items, tail, paper) => String.fromCharCode(cat, r, tail, items.length, ...items, ...paper);
  const h0 = need(s.items); if (h0 >= 255) return -1;
  const p0 = (s.paper || []).slice().sort((x, y) => x - y), t0 = s.tail || 0;
  const best = new Map([[key(s.cat, r0, s.items, t0, p0), 0]]), buckets = [];
  buckets[h0] = [{cat: s.cat, items: s.items, r: r0, g: 0, tail: t0, paper: p0}];
  const occ = new Int16Array(N), dist = new Int16Array(N), queue = new Int16Array(N), pap = new Uint8Array(N);
  const taped = c => b.tape[c] && !pap[c];
  // walking onto the lazy Susan turns it, so the walk between pushes goes round it, and stepping on is a move of its own
  const spin = b.spin || new Int16Array(N).fill(-1), onSusan = c => spin[c] >= 0;
  const turn = items => items.map(code => spin[code >> 3] >= 0 ? spin[code >> 3] * 8 + (code & 7) : code).sort((x, y) => x - y);
  let goal = most + 1, expanded = 0;   // (only ways that beat the goal are looked at)
  for (let f = h0; f < buckets.length && f < goal; f++) {
    const bucket = buckets[f]; if (!bucket) continue;
    const add = (cat, items, r, cost, tail, paper) => {
      if (cost >= goal) return;
      const k = key(cat, r, items, tail, paper), prev = best.get(k);
      if (prev !== undefined && prev <= cost) return;
      best.set(k, cost);
      if (done(items, r)) { goal = cost; return; }
      const fn = cost + need(items);
      if (fn >= goal) return;
      (buckets[fn] || (buckets[fn] = [])).push({cat, items, r, g: cost, tail, paper});
    };
    for (let bi = 0; bi < bucket.length; bi++) {
      const st = bucket[bi], g = st.g;
      if (best.get(key(st.cat, st.r, st.items, st.tail, st.paper)) < g) continue;
      if (++expanded > limit) return -2;
      occ.fill(-1); st.items.forEach((code, i) => { occ[code >> 3] = i; });
      const spray = kioSprayRows(b.W, b.H, st.items), watched = c => spray[Math.floor(c / b.W)];
      pap.fill(0); for (const c of st.paper) pap[c] = 1;
      dist.fill(-1); dist[st.cat] = 0; queue[0] = st.cat;
      if (!b.nip) for (let hh = 0, t = 1; hh < t; hh++) {
        const c = queue[hh];
        for (let d = 0; d < 4; d++) { const n = b.nxt[c * 4 + d]; if (n >= 0 && dist[n] < 0 && !b.fixed[n] && !taped(n) && occ[n] < 0 && !watched(n) && !onSusan(n)) { dist[n] = dist[c] + 1; queue[t++] = n; } }
      } else {   // with catnip some steps cost 3, so walk the squares in order of distance
        const byDist = [[st.cat]];
        for (let dd = 0; dd < byDist.length; dd++) for (const c of byDist[dd] || []) {
          if (dist[c] !== dd) continue;
          for (let d = 0; d < 4; d++) {
            const n = b.nxt[c * 4 + d];
            if (n < 0 || b.fixed[n] || taped(n) || occ[n] >= 0 || watched(n) || onSusan(n)) continue;
            const nd = dd + b.cost[n];
            if (dist[n] < 0 || nd < dist[n]) { dist[n] = nd; (byDist[nd] || (byDist[nd] = [])).push(n); }
          }
        }
      }
      for (let i = 0; i < st.items.length; i++) {
        const code = st.items[i], c = code >> 3, m = code & 7;
        if (taped(c)) continue;   // out of reach: the cat won't step onto the tape to push it
        for (let d = 0; d < 4; d++) {
          const p = b.nxt[c * 4 + OPP[d]];
          if (p < 0 || dist[p] < 0) continue;
          let cc = c, fall = false, tail = st.tail, paper = st.paper;
          if (m === 6) {
            const before = pap.slice(), rp = kioRollPush(b, c, b.roll, d, st.tail, pap, n => b.fixed[n] || occ[n] >= 0);
            if (rp) { cc = rp.cc; fall = rp.fall; tail = rp.tail; paper = []; pap.forEach((v, q) => { if (v) paper.push(q); }); }
            pap.set(before);
            if (!rp) continue;
          } else for (;;) {
            const n = b.nxt[cc * 4 + d];
            if (n === -2) break;
            if (n === -1) { fall = true; break; }
            if (b.fixed[n] || occ[n] >= 0) break;
            cc = n;
            if (m !== 1 || b.tape[cc] || pap[cc]) break;   // rolling things stop on tape or paper
          }
          if (!fall && cc === c) continue;
          if (fall && m === 2) continue;
          if (!fall && m === 4 && (b.bookAdj[cc] || pdC[cc] === 255)) continue;   // books alight, or stuck for good
          if (!fall && (m === 0 || m === 5) && pd[cc] === 255) continue;          // stuck for good
          if (!fall && m === 7 && pdV[cc] === 255) continue;
          // stopped on bare tape: out of reach for good, since paper can't go under it
          if (!fall && m !== 2 && b.tape[cc] && !paper.includes(cc)) continue;
          const step = dist[p] + b.cost[c];
          let r = 0;
          if (st.r) {   // a fire is burning: water must go over within the moves left
            if (fall && m === 5) { if (step > st.r) continue; }
            else { if (step >= st.r) continue; r = st.r - step; }
          } else if (fall && m === 4) r = FIRE;
          let items = st.items.slice(), at = c;
          if (fall) items.splice(i, 1); else { items[i] = cc * 8 + m; items.sort((x, y) => x - y); }
          if (onSusan(c)) { items = turn(items); at = spin[c]; }   // the push took the cat onto the lazy Susan
          if (kioSprayRows(b.W, b.H, items)[Math.floor(at / b.W)]) continue;   // the cat would end up in a watched row
          if ((r || has(items, 4)) && !has(items, 5)) continue;
          add(at, items, r, g + step, tail, paper);
        }
      }
      // stepping onto an empty square of the lazy Susan, from anywhere the cat can walk to
      for (const s of b.susan || []) {
        if (occ[s] >= 0) continue;
        let step = Infinity;
        for (let d = 0; d < 4; d++) { const p = b.nxt[s * 4 + OPP[d]]; if (p >= 0 && dist[p] >= 0 && b.nxt[p * 4 + d] === s && !taped(s)) step = Math.min(step, dist[p] + b.cost[s]); }
        if (step === Infinity) continue;
        let r = 0;
        if (st.r) { if (step >= st.r) continue; r = st.r - step; }
        const items = turn(st.items), at = spin[s];
        if (kioSprayRows(b.W, b.H, items)[Math.floor(at / b.W)]) continue;
        add(at, items, r, g + step, st.tail, st.paper);
      }
    }
  }
  return goal === most + 1 ? -1 : goal;
}
// Fewest moves with a robot vacuum about (s.vac: {c, v}). The vacuum moves on every move, so this searches step
// by step rather than push by push. A thing in the vacuum's row might be bumped off for nothing, so the fewest
// pushes a thing needs is the fewer of those to the edge and those into that row. (No catnip, candle, paper
// towels, spray bottle or lazy Susan comes with the vacuum.)
function kioFewestVac(b, s, limit, most = Infinity) {
  const N = b.W * b.H, W = b.W, row = Math.floor(s.vac.c / W);
  const pd = b.pd || (b.pd = kioPushDist(b));
  const toRow = b.pdRow || (b.pdRow = (() => {
    const OPP = [1, 0, 3, 2], r = new Uint8Array(N).fill(255);
    for (let c = 0; c < N; c++) if (b.on[c] && !b.fixed[c] && Math.floor(c / W) === row) r[c] = 0;
    for (let changed = true; changed;) {
      changed = false;
      for (let c = 0; c < N; c++) if (b.on[c] && !b.fixed[c] && !b.tape[c]) for (let d = 0; d < 4; d++) {
        const p = b.nxt[c * 4 + OPP[d]], n = b.nxt[c * 4 + d];
        if (p < 0 || b.fixed[p] || b.tape[p] || n < 0 || b.fixed[n] || r[n] === 255 || r[n] + 1 >= r[c]) continue;
        r[c] = r[n] + 1; changed = true;
      }
    }
    return r;
  })());
  const hOf = code => { const m = code & 7, c = code >> 3; return m === 2 ? 0 : m === 1 ? (Math.floor(c / W) === row ? 0 : 1) : Math.min(pd[c], toRow[c]); };
  const need = items => { let h = 0; for (const code of items) h += hOf(code); return h; };
  const done = items => items.every(code => (code & 7) === 2);
  if (done(s.items)) return 0;
  const h0 = need(s.items); if (h0 >= 255) return -1;
  const key = (cat, vc, v, items) => String.fromCharCode(cat, vc * 4 + v, ...items);
  const best = new Map(), buckets = [];
  best.set(key(s.cat, s.vac.c, s.vac.v, s.items), 0);
  buckets[h0] = [[s.cat, s.vac.c, s.vac.v, s.items, 0]];
  const occ = new Int16Array(N).fill(-1);
  let expanded = 0;
  for (let f = h0; f < buckets.length; f++) {
    const bucket = buckets[f]; if (!bucket) continue;
    for (let bi = 0; bi < bucket.length; bi++) {
      const [cat, vc, v, items, g] = bucket[bi];
      if (best.get(key(cat, vc, v, items)) < g) continue;
      if (++expanded > limit) return -2;
      for (let d = 0; d < 4; d++) {
        const t = b.nxt[cat * 4 + d];
        if (t < 0 || b.tape[t] || b.fixed[t] || t === vc) continue;
        occ.fill(-1); items.forEach((code, i) => { occ[code >> 3] = i; });
        let its = items;
        const i = occ[t];
        if (i >= 0) {   // Fred pushes what's there
          const m = items[i] & 7;
          let c = t, fall = false;
          for (;;) {
            const n = b.nxt[c * 4 + d];
            if (n === -2) break;
            if (n === -1) { fall = true; break; }
            if (b.fixed[n] || occ[n] >= 0 || n === vc) break;
            c = n;
            if (m !== 1 || b.tape[c]) break;
          }
          if (!fall && c === t) continue;
          if (fall && m === 2) continue;
          its = items.slice();
          if (fall) its.splice(i, 1); else { its[i] = c * 8 + m; if (m !== 2 && ((b.tape[c] && Math.floor(c / W) !== row) || hOf(its[i]) >= 255)) continue; }
          occ.fill(-1); its.forEach((code, j) => { occ[code >> 3] = j; });
        }
        // then the vacuum's step
        const st = kioVacStep(b, vc, v, t, n => occ[n] >= 0 ? its[occ[n]] & 7 : undefined);
        if (st.bump) {
          const j = occ[st.bump.from], m = its[j] & 7;
          its = its === items ? items.slice() : its;
          if (st.bump.fell) its.splice(j, 1);
          else { its[j] = st.bump.to * 8 + m; if (hOf(its[j]) >= 255) continue; }
        }
        if (its !== items) its = its.slice().sort((x, y) => x - y);
        const cost = g + 1;
        if (cost > most) continue;
        if (done(its)) return cost;
        const k = key(t, st.c, st.v, its), prev = best.get(k);
        if (prev !== undefined && prev <= cost) continue;
        best.set(k, cost);
        const fn = cost + need(its);
        if (fn > most) continue;
        (buckets[fn] || (buckets[fn] = [])).push([t, st.c, st.v, its, cost]);
      }
    }
  }
  return -1;
}
function kioCodes(items) { return items.filter(it => kioCls(it.k) !== 3).map(it => it.c * 8 + kioCls(it.k)).sort((x, y) => x - y); }

// Traps: of every push the cat could make from the start (walking there first), how many leave the table impossible to
// clear, like rolling something into a corner it can't leave, or a candle beside books. (A push that would take
// more than `limit` positions to be sure of isn't counted, so it's at least this many.)
function kioTraps(t, limit = 400) {
  const b = kioBoard(t), occ = new Set(t.items.map(it => it.c)), seen = new Set([t.cat]), q = [t.cat], spray = kioSprayRows(t.W, t.H, t.items);
  for (let h = 0; h < q.length; h++) for (let d = 0; d < 4; d++) {
    const n = b.nxt[q[h] * 4 + d];
    if (n >= 0 && !seen.has(n) && !occ.has(n) && !b.fixed[n] && !b.tape[n] && !spray[Math.floor(n / t.W)] && !(b.spin[n] >= 0)) { seen.add(n); q.push(n); }
  }
  let count = 0;
  for (const p of seen) for (let d = 0; d < 4; d++) {
    const r = kioMove(b, {cat: p, items: t.items, fire: 0}, d);
    if (!r || r.moved < 0) continue;
    if (r.broke || (!kioClear(r.items, r.fire) && kioFewest(b, {cat: r.cat, items: kioCodes(r.items), fire: r.fire, paper: r.paper, tail: r.tail, vac: kioVac(r.items)}, limit) === -1)) count++;
  }
  return count;
}

// Deal a table for level n: random things on a random table that can be cleared, then things moved about one at a time
// until its fewest moves are in the level's range and it has the level's traps. (Dealing afresh until one landed in the
// range would take minutes at the top levels: most tables are too easy or can't be cleared at all.) The page
// takes the first table in the range
// after a fair try for the traps, so nobody waits long; with `strict` (the tool) it has to have them.
function makeKnockItOff(n, strict = false) {
  const [W, H, np, nr, nf, nw, nb, odd, lo, hi, minTraps, nc, nn, nt, npt, nsp, nsu, nvac] = kioLevels(n), rnd = () => Math.random();
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // The vacuum needs a row with room for it to go back and forth.
  const roomy = (on, c) => { const x = c % W, y = Math.floor(c / W); let run = 1; for (let q = x - 1; q >= 0 && on[y * W + q]; q--) run++; for (let q = x + 1; q < W && on[y * W + q]; q++) run++; return run >= 5; };
  // The fewest moves for a table, or -1 if it can't be cleared (or it would take too long to tell).
  const rate = t => {
    const b = kioBoard(t); b.pd = kioPushDist(b); b.pdC = kioPushDist(b, b.candleNo); b.pdV = kioPushDist(b, undefined, [0, 1]);
    if (t.items.some(it => { const m = kioCls(it.k); return ((m === 0 || m === 1 || m === 5 || m === 6) && b.pd[it.c] === 255) || (m === 4 && b.pdC[it.c] === 255) || (m === 7 && b.pdV[it.c] === 255); })) return -1;
    return kioFewest(b, {cat: t.cat, items: kioCodes(t.items), fire: 0, vac: kioVac(t.items)}, nvac ? 25000 : 12000, hi);
  };
  // The lazy Susan and the vacuum have to matter: the table plays differently than with plain squares in the tray's
  // place, or with the vacuum standing still.
  const matters = t => {
    const s = {cat: t.cat, items: kioCodes(t.items), fire: 0};
    if (nvac && kioFewest(kioBoard({...t, items: t.items.map(it => it.k === "r" ? {...it, k: "l"} : it)}), s, 100000) === t.best) return false;
    if (nsu) { const plain = {...t}; delete plain.susan; if (kioFewest(kioBoard(plain), s, 25000) === t.best) return false; }
    return true;
  };
  const off = best => Math.max(0, lo - best);   // how far short of the range (rate turns down any past it)
  // The same table with one thing (or the cat) moved to an empty square, or null if it can't go there.
  const nudge = t => {
    const used = new Set([t.cat, ...t.items.map(it => it.c), ...t.nip, ...t.tape, ...(t.susan >= 0 ? [t.susan, t.susan + 1, t.susan + W, t.susan + W + 1] : [])]);
    const free = [...Array(W * H).keys()].filter(c => t.on[c] && !used.has(c)), c = free[Math.floor(rnd() * free.length)], i = Math.floor(rnd() * (t.items.length + 1));
    if (c === undefined || (i < t.items.length && t.items[i].k === "r" && !roomy(t.on, c))) return null;
    const m = i === t.items.length ? {...t, cat: c} : {...t, items: t.items.map((it, j) => j === i ? {...it, c} : it)};
    return kioSprayRows(W, H, m.items)[Math.floor(m.cat / W)] ? null : m;   // the cat starts out of the spray bottle's sight
  };
  for (let tries = 0; tries < 300; tries++) {
    const on = new Array(W * H).fill(1);
    if (odd) {   // cut a block from a corner (an L) or from the middle of a side (a U)
      const cw = 2 + Math.floor(rnd() * (W / 2 - 1)), ch = 2 + Math.floor(rnd() * (H / 2 - 1));
      const x0 = rnd() < .6 ? (rnd() < .5 ? 0 : W - cw) : Math.floor((W - cw) / 2), y0 = rnd() < .5 ? 0 : H - ch;
      for (let y = y0; y < y0 + ch; y++) for (let x = x0; x < x0 + cw; x++) on[y * W + x] = 0;
    }
    let walls = 0; const sides = shuffle([1, 2, 4, 8]);
    for (let i = 0; i < nw; i++) walls |= sides[i];
    // a lazy Susan somewhere on the table, with nothing on it to start (and no lemons, books, catnip or tape ever)
    let susan = -1;
    if (nsu) { const can = [...Array(W * H).keys()].filter(c => c % W < W - 1 && c < (H - 1) * W && on[c] && on[c + 1] && on[c + W] && on[c + W + 1]); susan = can[Math.floor(rnd() * can.length)]; }
    const tray = susan >= 0 ? new Set([susan, susan + 1, susan + W, susan + W + 1]) : new Set();
    const cells = shuffle([...Array(W * H).keys()].filter(c => on[c] && !tray.has(c)));
    const pushes = shuffle("mgsvhL".split("")), rolls = shuffle("yi".split("")), still = shuffle("lb".split(""));
    // a candle needs some water on the table
    if (nc && !pushes.slice(0, np).some(k => "gv".includes(k))) { const w = pushes.indexOf("g"); [pushes[0], pushes[w]] = [pushes[w], pushes[0]]; }
    const items = []; let i = 0;
    for (let j = 0; j < nf; j++) items.push({id: items.length, k: nc && j === 0 ? "b" : still[j % 2], c: cells[i++]});
    for (let j = 0; j < np; j++) items.push({id: items.length, k: pushes[j % 6], c: cells[i++]});
    for (let j = 0; j < nr; j++) items.push({id: items.length, k: rolls[j % 2], c: cells[i++]});
    for (let j = 0; j < nb; j++) items.push({id: items.length, k: "f", c: cells[i++]});
    for (let j = 0; j < nc; j++) items.push({id: items.length, k: "c", c: cells[i++]});
    for (let j = 0; j < (npt || 0); j++) items.push({id: items.length, k: "p", c: cells[i++], u: Math.floor(rnd() * 4)});
    for (let j = 0; j < (nsp || 0); j++) items.push({id: items.length, k: "w", c: cells[i++]});
    // the robot vacuum, heading left or right, in a row with room for it to go back and forth
    if (nvac) {
      const k = cells.slice(i).findIndex(c => roomy(on, c));
      if (k < 0) continue;
      [cells[i], cells[i + k]] = [cells[i + k], cells[i]];
      items.push({id: items.length, k: "r", c: cells[i++], v: rnd() < .5 ? 2 : 3});
    }
    // the cat starts out of the spray bottle's sight
    const rows = kioSprayRows(W, H, items), out = cells.slice(i).findIndex(c => !rows[Math.floor(c / W)]);
    if (out < 0) continue;
    [cells[i], cells[i + out]] = [cells[i + out], cells[i]];
    const cat = cells[i], nip = cells.slice(i + 1, i + 1 + nn), free = new Set(cells.slice(i + 1 + nn)), tape = [];
    // strips of tape, two or three squares long, on empty squares
    for (let k = 0, tries2 = 0; k < nt && tries2 < 40; tries2++) {
      const start = [...free][Math.floor(rnd() * free.size)], dx = rnd() < .5 ? 1 : 0, dy = 1 - dx, len = 2 + Math.floor(rnd() * 2), strip = [];
      for (let q = 0, x = start % W, y = Math.floor(start / W); q < len; q++, x += dx, y += dy) {
        const c = y * W + x; if (x >= W || y >= H || !free.has(c)) break; strip.push(c);
      }
      if (strip.length < 2) continue;
      strip.forEach(c => { free.delete(c); tape.push(c); }); k++;
    }
    let t = {N: n, W, H, on, walls, cat, items, nip, tape, ...(susan >= 0 ? {susan} : {})};
    t.best = rate(t);
    if (t.best < 0) continue;
    // the traps on it once it's in the range (and its tray or vacuum matters), or -1 until then
    let good = off(t.best) === 0 && matters(t) ? kioTraps(t) : -1;
    for (let k = 0; k < (strict ? 800 : 150); k++) {
      if (good >= minTraps) return Object.assign(t, {traps: good});
      const m = nudge(t);
      if (!m) continue;
      const g = good < 0 ? 0 : kioTraps(m);   // (quicker to count than the fewest moves, so it's asked first)
      if (g < good) continue;
      m.best = rate(m);
      if (m.best < 0 || off(m.best) > off(t.best)) continue;
      if (off(m.best) === 0 && matters(m)) { t = m; good = good < 0 ? kioTraps(m) : g; }
      else if (good < 0) t = m;
    }
    if (good >= 0 && !strict) return Object.assign(t, {traps: good});
  }
  return null;
}
// For a table in play: the fewest moves left, and (with q.first) a first step on one way to do it.
function kioAdvice(q) {
  const b = kioBoard(q), fewest = kioFewest(b, {cat: q.cat, items: kioCodes(q.items), fire: q.fire || 0, paper: q.paper, tail: q.tail, vac: kioVac(q.items)}, q.limit);
  if (!q.first || fewest <= 0) return {fewest, first: -1};
  for (let d = 0; d < 4; d++) {
    const r = kioMove(b, q, d);
    if (!r || r.broke) continue;
    const f = kioClear(r.items, r.fire) ? 0 : kioFewest(b, {cat: r.cat, items: kioCodes(r.items), fire: r.fire, paper: r.paper, tail: r.tail, vac: kioVac(r.items)}, q.limit);
    if (f >= 0 && f + r.cost === fewest) return {fewest, first: d};
  }
  return {fewest, first: -1};
}

if (typeof module !== "undefined") module.exports = {kioLevels, kioCls, kioVacStep, kioVac, kioFewestVac, kioSprayRows, kioFireMoves, kioBoard, kioRollPush, kioMove, kioClear, kioPushDist, kioFewest, kioCodes, kioTraps, makeKnockItOff, kioAdvice};

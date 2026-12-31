#!/usr/bin/env node
/* Makes the ready-dealt tables for Knock It Off, using the game's own rules (../engine.js).

   Every table it deals is in its level's range of fewest moves and has at least its level's traps (pushes from the
   starting position that leave the table impossible to clear; both are in kioLevels in the engine). On levels 3 to 8,
   which ask for few traps or none, it deals twice as many tables as it keeps and keeps the ones with the most; on
   levels 1 and 2 it keeps the ones with the fewest instead, so a first table forgives a wrong push (see GENTLE).
   They're written to ../tables/NN.json, which the game loads so a table is ready at once.

   node knockitoff/tools/make-tables.js                 every level, 300 tables each
   node knockitoff/tools/make-tables.js 7 8 --keep 200  just levels 7 and 8, 200 tables each
   node knockitoff/tools/make-tables.js --top-up        keeps the tables there that still fit their level, in the same
                                                        places (the page remembers which places a player's had), and
                                                        deals only the rest: quicker after a change to the ranges
   node knockitoff/tools/make-tables.js --check         deals nothing: checks the tables there and lists each level's

   Each level's dealt a few tables at a time on every processor. Run it again after changing the rules or the level list. */
const fs = require("fs"), path = require("path"), os = require("os");
const {fork} = require("child_process");
const E = require("../engine.js");
const OUT = path.join(__dirname, "..", "tables");

// ---------- the table format ----------
// A table is a short string-heavy object: squares are written as two base-36 digits, and things as their
// letter followed by their square, in order (that order gives each thing its id). A roll of paper towel's
// direction (the way its loose end points) is `r`, and the robot vacuum's heading (2 left, 3 right) `a`.
const sq = c => c.toString(36).padStart(2, "0");
function pack(t) {
  const off = []; t.on.forEach((v, c) => { if (!v) off.push(c); });
  const o = {w: t.W, h: t.H, c: sq(t.cat), i: t.items.map(it => it.k + sq(it.c)).join(""), b: t.best};
  if (t.walls) o.x = t.walls;
  if (off.length) o.o = off.map(sq).join("");
  if (t.nip && t.nip.length) o.n = t.nip.map(sq).join("");
  if (t.tape && t.tape.length) o.t = t.tape.map(sq).join("");
  const roll = t.items.find(it => it.k === "p"); if (roll) o.r = roll.u;
  if (t.susan >= 0) o.z = sq(t.susan);   // the lazy Susan's top-left square
  const vac = t.items.find(it => it.k === "r"); if (vac) o.a = vac.v;   // the way the robot vacuum is heading
  return o;
}

// Levels that keep the tables with the fewest traps, and among equals the ones that need fewer moves: the first
// two (since 2026-11-12, when GoatCounter showed 27 starts and 17 clears at level 1, and 18 and 7 at level 2).
const GENTLE = 2;

// Levels up to this one deal twice as many as they keep; past it, the traps each table must have are enough.
const PICKY = 8;

// The other way round from pack (as the game page reads it).
function unpack(o, n) {
  const cells = s => (s || "").match(/../g)?.map(x => parseInt(x, 36)) || [], on = new Array(o.w * o.h).fill(1);
  for (const c of cells(o.o)) on[c] = 0;
  const items = o.i.match(/.../g).map((x, id) => ({id, k: x[0], c: parseInt(x.slice(1), 36), ...(x[0] === "p" ? {u: o.r | 0} : x[0] === "r" ? {v: o.a} : {})}));
  return {N: n, W: o.w, H: o.h, on, walls: o.x || 0, cat: parseInt(o.c, 36), items, nip: cells(o.n), tape: cells(o.t), best: o.b, ...(o.z ? {susan: parseInt(o.z, 36)} : {})};
}
const fileOf = n => path.join(OUT, String(n).padStart(2, "0") + ".json");

// ---------- one level's file ----------
const readLevel = n => JSON.parse(fs.readFileSync(fileOf(n), "utf8")).tables;
// Writes the level: tables kept from before stay in their places (`old`, with gaps), and the best of those dealt fill in.
function writeLevel(n, dealt, keep, old) {
  // the most traps first; among equals, the ones that need more moves
  dealt.sort((a, b) => (b.traps - a.traps || b.o.b - a.o.b) * (n <= GENTLE ? -1 : 1));
  const stay = old.filter(Boolean).length, fresh = dealt.slice(0, keep - stay), list = [];
  for (let i = fresh.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [fresh[i], fresh[j]] = [fresh[j], fresh[i]]; }
  for (let i = 0; i < keep; i++) list.push(old[i] || fresh.pop().o);
  fs.writeFileSync(fileOf(n), JSON.stringify({level: n, tables: list}) + "\n");
  console.log(`level ${n}: ${stay} kept from before, ${keep - stay} of ${dealt.length} dealt -> ${path.relative(process.cwd(), fileOf(n))}`);
}
// Each table in part of a level's file, its fewest moves and traps worked out afresh: does it fit its level?
function checkSome(n, from, to) {
  const [, , , , , , , , lo, hi, minTraps] = E.kioLevels(n);
  return readLevel(n).slice(from, to).map((o, i) => {
    const t = unpack(o, n), traps = E.kioTraps(t);
    const best = o.b < lo || o.b > hi ? o.b : E.kioFewest(E.kioBoard(t), {cat: t.cat, items: E.kioCodes(t.items), fire: 0, vac: E.kioVac(t.items)}, 1e6, o.b);
    // the same size of table with the same number of things as the level's (so tables from an older level list go)
    const [W, H, np, nr, nf, , nb] = E.kioLevels(n), num = f => t.items.filter(it => f(it.k)).length;
    const same = t.W === W && t.H === H && num(k => "mgsvhL".includes(k)) === np && num(k => "yi".includes(k)) === nr && num(k => "lb".includes(k)) === nf && num(k => k === "f") === nb;
    return {at: from + i, b: o.b, traps, ok: same && best === o.b && best >= lo && best <= hi && traps >= minTraps};
  });
}
function report(n, all) {
  const [, , , , , , , , lo, hi] = E.kioLevels(n), b = all.map(c => c.b).sort((x, y) => x - y), h = b.length >> 1, tr = all.map(c => c.traps);
  const med = b.length % 2 ? b[h] : (b[h - 1] + b[h]) / 2;
  return `level ${String(n).padStart(2)}: ${all.length} tables, ${all.filter(c => !c.ok).length} don't fit; fewest moves ${b[0]} / ${med} / ${b[b.length - 1]} (range ${lo} to ${hi}); traps ${Math.min(...tr)} to ${Math.max(...tr)} (average ${(tr.reduce((s, x) => s + x, 0) / tr.length).toFixed(2)})`;
}

const BATCH = 5, SLICE = 25;
if (process.argv[2] === "--child") {
  process.on("message", ({n, from, to}) => {
    if (to) return process.send({n, checked: checkSome(n, from, to)});
    const tables = [];
    while (tables.length < BATCH) { const t = E.makeKnockItOff(n, true); if (t) tables.push({o: pack(t), traps: t.traps}); }
    process.send({n, tables});
  });
} else {
  const args = process.argv.slice(2), ki = args.indexOf("--keep"), keep = ki >= 0 ? +args.splice(ki, 2)[1] : 300;
  const flag = f => { const i = args.indexOf(f); if (i >= 0) args.splice(i, 1); return i >= 0; };
  const check = flag("--check"), topUp = flag("--top-up");
  const levels = (args.length ? args.map(Number) : Array.from({length: 23}, (_, i) => i + 1)).sort((a, b) => b - a);
  fs.mkdirSync(OUT, {recursive: true});
  const queue = [], idle = [], state = new Map(), seen = new Set();
  const deal = n => {   // queue up what a level still needs dealt
    const s = state.get(n), gap = keep - s.old.filter(Boolean).length;
    s.want = n <= PICKY ? gap * 2 : gap; s.left = Math.ceil(s.want / BATCH);
    if (!gap) return console.log(`level ${n}: every table still fits`);
    for (let i = 0; i < s.left; i++) queue.push({n});
  };
  // hardest first, so the slow levels start early
  for (const n of levels) {
    state.set(n, {old: [], tables: [], checked: []});
    if (check || topUp) { const len = readLevel(n).length; state.get(n).toCheck = len; for (let i = 0; i < len; i += SLICE) queue.push({n, from: i, to: Math.min(len, i + SLICE)}); }
    else deal(n);
  }
  const hand = child => { const job = queue.shift(); if (job) child.send(job); else { idle.push(child); if (idle.length === kids.length) { kids.forEach(c => c.disconnect()); } } };
  const kids = Array.from({length: os.cpus().length}, () => fork(__filename, ["--child"]));
  for (const child of kids) {
    child.on("message", m => {
      const s = state.get(m.n);
      if (m.checked) {
        s.checked.push(...m.checked);
        if (s.checked.length === s.toCheck) {
          if (check) console.log(report(m.n, s.checked));
          else { const list = readLevel(m.n); for (const c of s.checked) if (c.ok && c.at < keep) { s.old[c.at] = list[c.at]; seen.add(JSON.stringify(list[c.at])); } deal(m.n); }
        }
      } else {
        for (const t of m.tables) { const k = JSON.stringify(t.o); if (s.tables.length < s.want && !seen.has(k)) { seen.add(k); s.tables.push(t); } }
        if (s.tables.length % 50 < BATCH && s.tables.length < s.want) console.log(`level ${m.n}: ${s.tables.length}/${s.want}`);
        if (--s.left === 0) {   // the last batch: write the file, or deal one more if some came out the same
          if (s.tables.length >= s.want) writeLevel(m.n, s.tables, keep, s.old); else { s.left = 1; queue.unshift({n: m.n}); }
        }
      }
      while (idle.length && queue.length) idle.pop().send(queue.shift());
      hand(child);
    });
    hand(child);
  }
}

#!/usr/bin/env python3
"""Pull Catdoku's GoatCounter numbers into the Pawprints dashboard's data files.

Usage: python3 -I pull.py OUT_DIR

Writes, each as {"rows": [...], "meta": [...]}, every day GoatCounter has (the dashboard picks the days to show):
  daily.json      one row a day: game pages opened, and moments sent (events)
  game_days.json  one row a game a day it was played: opens, puzzles started, solved, lost
  visits.json     the shape of a visit (since 2026-11-17), a row a day: what visits open on, the first game, puzzles in a row
  errors.json     the errors the games sent ("Error: ..."), a row a day
  levels.json     one row a game a level a day: started, solved, lost
  cloudflare.json Cloudflare's count of visits to lapcatpuzzles.com, a row a day since 2026-11-17: every visit, split
                  into bots and scripts, browsers abroad (mostly scanners) and browsers where the players are

GoatCounter counts each page or moment once a visit, so every number is a count of visits. The API key is added by
the session's proxy (rhymes-with-tree.goatcounter.com is a connected service), so none is needed here. Days are the
site's own (New York time), as on the GoatCounter dashboard.

Cloudflare's token is added by the proxy too (api.cloudflare.com, a read-only analytics token). Cloudflare keeps a
visit's browser and country for 31 days only, so the days before that are carried over from the last cloudflare.json:
put it in OUT_DIR as cloudflare-before.json first. Without it the older days are left out. If Cloudflare can't be
reached, the GoatCounter files are still written and cloudflare.json isn't.
"""
import json, os, re, sys, time, urllib.request
from datetime import date, datetime, timedelta, timezone
from zoneinfo import ZoneInfo

API = "https://rhymes-with-tree.goatcounter.com/api/v0"
TZ = ZoneInfo("America/New_York")
SINCE = date(2026, 9, 1)   # before the counter's first day, so every day it has is pulled
REPO = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", ".."))

START_RE = re.compile(r"\b(started|tried again|new (puzzle|tangle|table|trip|board|floor|tower|round|skein|keyboard|game|case))\b", re.I)   # games.js
# what each game sends on a win and on a loss (their G.track calls; a moment that's neither isn't counted)
# (Cat Burglar: "caught" is a win, "got away" a loss; its "round over …: 2 caught" is neither, and so is Toe Beans'
# "finished level 3 5 away", stopping short of the number)
SOLVED_RE = re.compile(r"\b(solved|won|done|finished|complete|dyed|cleared|untangled|genius|caught|built)\b", re.I)
LOST_RE = re.compile(r"\b(fell|out of (moves|swaps|lives)|stuck|overflowed|gave up|got away|lost|over|missed|woke the human|piled up|tangled|put out)\b", re.I)
NEITHER_RE = re.compile(r"\b(round over|finished level \d+ \d+ away)\b", re.I)
LEVEL_RE = re.compile(r"\blevel (\d+)\b", re.I)
VISIT_RE = re.compile(r"^(Visit opened on|First game|Visit length|Games in a visit): (.+)$")
AFTER_RE = re.compile(r"^After (.+): (.+)$")
WIN_NEXT_RE = re.compile(r"^Win card next: (.+): (.+)$")   # a tap on the win card's Try next (games.js, 2026-12-04)
ROW_RE = re.compile(r"^(.+) in a row: (.+)$")
# a game's moments keep the name it had when they were sent, so its old names are still its own
# (not Toy Stash and Mewstermind, the Mastermind game that stash/ held before it became Case Clawsed: a different game,
# so its numbers stay apart, under no game)
OLD_NAMES = {"Pounce": "pounce", "Fuzzy Spelling": "fuzzyspelling", "Cat-astrophe": "catastrophe", "Toy Tango": "tango",
             "Cat Shuffle": "catshuffle", "Nip Trip": "pawlette",
             "Wild-cat Map": "wildcatmap", "Under the Blanket": "blanket"}
# a rename that came with new levels in front: a level sent under the old name moves up by this many, whatever the day
# (surer than LEVEL_MOVES' day, as both names were sent on the day of the change). On top of LEVEL_MOVES.
OLD_NAME_MOVES = {"Under the Blanket": 1}   # the 3 × 3 bed came in front on 2026-12-19: 1 to 12 became 2 to 13
# a folder that held a different game before: its page opens count from the day the game in it now went live
REMADE = {"stash": "2026-11-22"}
# a game whose levels were renumbered: a moment sent before the day it went live carries the old number, so it's
# moved to the level that's the same puzzle now, or left out (None) when that puzzle has gone. Each is (day, level)
# → level, from the page's own notes on the move; the day a move went live counts as after it (days are all GoatCounter
# keeps, not times).
NIGHT_PLAIN = [0, 3, 6, 9, 10, 11, 12, 13, 14, 15]   # nightlight/index.html, PLAIN: where each plain room of 1 to 9 went
POUNCEUP_OLD = [0, 1, 8, 5, 7, 4, 2, 9, 6, 11, 10, 3, 12]   # pounceup/index.html, OLD: old level n is now OLD[n]
WINDUP_ORDER = {15: 16, 16: 17, 17: 20, 18: 15, 19: 18, 20: 19}   # windup/index.html, REORDER
LEVEL_MOVES = {
    # the two hallways became one level: 2 to 12 became 1 to 11
    "movingday": lambda d, n: max(1, n - 1) if d < "2026-12-13" else n,
    # × got a level of its own at 3: 3 to 7 became 4 to 8
    "opendoor": lambda d, n: n + 1 if d < "2026-11-12" and n >= 3 else n,
    # two beginner's blocks came in front: 1 to 5 became 3 to 7
    "windowledges": lambda d, n: n + 2 if d < "2026-11-20" else n,
    # level 25 (tiny ribbons) went: 26 to 29 became 25 to 28
    "twirl": lambda d, n: n if d >= "2026-11-16" or n < 25 else None if n == 25 else n - 1,
    # two levels put in front on 2026-11-12, both that day (so that day's moments count as after both)
    "blanket": lambda d, n: n + 2 if d < "2026-11-12" else n,
    # until 2026-11-02, 10 levels with arrows from 3 (3 up became 12 up); on 2026-11-12 the arrows (10 to 19) went to
    # Day Light, a different game by its launch, so they're left out, and the plain rooms 1 to 9 became PLAIN's
    "nightlight": lambda d, n: n if d >= "2026-11-12" else (lambda m: NIGHT_PLAIN[m] if m < 10 else None)(n + 9 if d < "2026-11-02" and n >= 3 else n),
    # levels 13 to 21 in a new order
    "windup": lambda d, n: WINDUP_ORDER.get(n, n) if d < "2026-11-21" else n,
    # the levels put in a new order
    "pounceup": lambda d, n: POUNCEUP_OLD[n] if d < "2026-11-20" and 0 < n < len(POUNCEUP_OLD) else n,
    # two easy levels came in front of the first eight
    "pawlinko": lambda d, n: n + 2 if d < "2026-11-06" else n,
}   # Case Clawsed (Toy Stash and Mewstermind, a Mastermind, before)
# a game with two ladders of levels, each numbered from 1: the word in the second one's moments → its name in Levels
# (Tunnel Run's "Tunnel Run tracks solved level 3" is level 3 of the tracks, not of the plain rugs)
LADDERS = {"tunnelrun": ("run tracks ", "tracks")}
ENDLESS_LEVEL = 99   # a game's Endless sent as a level (Wind Up's "started level 99"): not a level of its own
# games that go up by size or round, not by numbered level: each step of the ladder in the game's own order (its
# G.ladder), so Levels shows them as steps 1, 2, 3… with the size or round as the label. A moment names its step by
# a size ("Catdoku solved 6x6", "Hide & Seek cleared 16 × 20"), Purrmutation's by its number ("solved 4 · Slide 4 × 4")
# and Catlas's by its round ("finished Hard · Earth"; the rounds of an older Catlas, plain "Easy", are left out).
SQUARES = lambda lo, hi: [f"{n} × {n}" for n in range(lo, hi + 1)]
STEPS = {
    "catdoku": SQUARES(5, 14), "yarn": SQUARES(5, 9), "patches": SQUARES(6, 12), "sunbeams": SQUARES(5, 12),
    "catwalk": ["7 × 7", "8 × 8", "9 × 9", "10 × 10", "12 × 12", "13 × 13"],
    "hideseek": ["9 × 9", "10 × 10", "12 × 12", "14 × 14", "16 × 16", "16 × 20", "16 × 25", "16 × 30"],
    "catshuffle": ["Slide 3 × 3", "Turn 3 × 3", "Shift 3 × 3", "Slide 4 × 4", "Turn 4 × 4", "Shift 4 × 4", "Slide 5 × 5",
                   "Turn 5 × 5", "Shift 5 × 5"],
    "atlas": ["Easy · Americas", "Easy · Asia & Oceania", "Easy · Europe & Africa", "Easy · Earth", "Medium · Africa",
              "Medium · Americas", "Medium · Asia & Oceania", "Medium · Europe", "Medium · Earth", "Hard · Africa",
              "Hard · Americas", "Hard · Asia", "Hard · Australia and Oceania", "Hard · Europe", "Hard · Earth",
              "Disputed land"],
}
SIZE_RE = re.compile(r"\b(\d+) ?[x×] ?(\d+)\b")


def step_of(slug, moment):
    """(step, label) of a size or round game's moment, or None."""
    ladder = STEPS.get(slug)
    if not ladder:
        return None
    if slug == "catshuffle":
        m = re.search(r"\b(\d+) · ", moment)
        n = int(m.group(1)) if m else 0
        return (n, ladder[n - 1]) if 1 <= n <= len(ladder) else None
    if slug == "atlas":
        label = re.sub(r"^Catlas (new trip|finished) ", "", moment)
    else:
        m = SIZE_RE.search(moment)
        label = f"{m.group(1)} × {m.group(2)}" if m else ""
    return (ladder.index(label) + 1, label) if label in ladder else None

# Cloudflare: every visit to lapcatpuzzles.com, served by Cloudflare Workers since 2026-11-17 (README). It counts a
# visit when a page is opened from another site or from nowhere, bots and scanners too, so each one is sorted into
# bots (a bot Cloudflare knows, or no browser it recognises: scripts, curl, link previews), browsers abroad (nearly
# all scanners that pose as a browser: GoatCounter's players are 99% in the US) and browsers where the players are.
CF_API = "https://api.cloudflare.com/client/v4"
CF_ZONE = "lapcatpuzzles.com"
CF_FIRST = date(2026, 11, 17)   # the day lapcatpuzzles.com went live
CF_KEEPS = timedelta(days=31) - timedelta(hours=2)   # how far back Cloudflare keeps browser and country (a margin)
CF_BROWSERS = {"Chrome", "ChromeMobile", "ChromeMobileWebview", "ChromeDerivative", "MobileSafari", "MobileSafariWebview",
               "Safari", "Firefox", "FirefoxMobile", "Edge", "EdgeMobile", "Opera", "OperaMobile", "SamsungInternet",
               "Brave", "Vivaldi", "Silk", "YandexBrowser", "UCBrowser", "DuckDuckGo"}
CF_HOME = {"US", "CA", "GB", "IE", "AU", "NZ"}   # where the players are (GoatCounter's countries)


def cf(path, body=None):
    req = urllib.request.Request(CF_API + path, data=json.dumps(body).encode() if body else None,
                                 headers={"Content-Type": "application/json"})
    for attempt in range(5):
        try:
            with urllib.request.urlopen(req, timeout=60) as r:
                out = json.load(r)
        except urllib.error.HTTPError as e:
            if e.code == 429:
                time.sleep(2 + attempt)
                continue
            raise
        if out.get("errors"):
            raise RuntimeError(f"Cloudflare: {out['errors']}")
        return out
    raise RuntimeError(f"Cloudflare kept refusing {path}")


def ny_midnight(d):
    return datetime.combine(d, datetime.min.time(), TZ).astimezone(timezone.utc)


def cloudflare_rows(today, before):
    """A row a New York day: visits, bots, abroad, people (visits = the other three). `before` is the last file's rows."""
    zones = cf("/zones?name=" + CF_ZONE)["result"]
    if not zones:
        raise RuntimeError(f"the Cloudflare token sees no zone {CF_ZONE}")
    tag = zones[0]["id"]
    start = max(datetime.now(timezone.utc) - CF_KEEPS, ny_midnight(CF_FIRST)).replace(minute=0, second=0, microsecond=0)
    end = ny_midnight(today + timedelta(days=1))
    days, t = {}, start
    while t < end:   # a few days a query, to stay under its 10,000 rows
        u = min(t + timedelta(days=3), end)
        q = ('{viewer{zones(filter:{zoneTag:"%s"}){g:httpRequestsAdaptiveGroups(limit:10000,filter:{datetime_geq:"%s",'
             'datetime_lt:"%s",requestSource:"eyeball"}){dimensions{datetimeHour userAgentBrowser clientCountryName '
             'verifiedBotCategory} sum{visits}}}}}') % (tag, t.strftime("%Y-%m-%dT%H:%M:%SZ"), u.strftime("%Y-%m-%dT%H:%M:%SZ"))
        rows = cf("/graphql", {"query": q})["data"]["viewer"]["zones"][0]["g"]
        if len(rows) >= 10000:
            raise RuntimeError("Cloudflare gave 10,000 rows for a query: make the step smaller")
        for r in rows:
            n, dm = r["sum"]["visits"], r["dimensions"]
            if not n:
                continue
            day = datetime.fromisoformat(dm["datetimeHour"].replace("Z", "+00:00")).astimezone(TZ).date().isoformat()
            row = days.setdefault(day, {"day": day, "visits": 0, "people": 0, "abroad": 0, "bots": 0})
            kind = ("bots" if dm["verifiedBotCategory"] or dm["userAgentBrowser"] not in CF_BROWSERS
                    else "people" if dm["clientCountryName"] in CF_HOME else "abroad")
            row[kind] += n
            row["visits"] += n
        t = u
        time.sleep(0.5)
    # every day the query covers whole, quiet ones as 0; a day it covers only part of comes from before, or not at all
    first_whole = start.astimezone(TZ).date() if start == ny_midnight(start.astimezone(TZ).date()) else start.astimezone(TZ).date() + timedelta(days=1)
    d = first_whole
    while d <= today:
        days.setdefault(d.isoformat(), {"day": d.isoformat(), "visits": 0, "people": 0, "abroad": 0, "bots": 0})
        d += timedelta(days=1)
    out = {r["day"]: r for r in before if r["day"] < first_whole.isoformat()}
    out.update({k: v for k, v in days.items() if k >= first_whole.isoformat()})
    return sorted(out.values(), key=lambda r: r["day"]), first_whole


def get(path, **q):
    url = API + path + "?" + "&".join(f"{k}={v}" for k, v in q.items())
    for attempt in range(8):
        try:
            with urllib.request.urlopen(url, timeout=60) as r:
                return json.load(r)
        except urllib.error.HTTPError as e:
            if e.code == 429:   # rate limited: a few requests a second
                time.sleep(1 + attempt)
                continue
            raise
    raise RuntimeError(f"GoatCounter kept refusing {path}")


def games_list():
    """[(name, slug, colour, shelf, beta)] from games.js, so the names match the site's."""
    src = open(os.path.join(REPO, "games.js"), encoding="utf-8").read()
    out = []
    for block, beta in (("GAMES", False), ("BETA", True), ("MODE_PAGES", False)):   # MODE_PAGES: L-M-N-O-Pom's other modes
        m = re.search(r"const %s = \[(.*?)\n  \];" % block, src, re.S)
        for g in re.finditer(r'\[\s*"([^"]+)",\s*"([^"]+)",\s*"[^"]*",\s*"(#[0-9A-Fa-f]{6})",\s*"([a-z]+)"', m.group(1)):
            out.append((g.group(1), g.group(2), g.group(3), g.group(4), beta))
    return out


def norm(s):
    return re.sub(r"[^a-z0-9]+", " ", s.lower()).strip()


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    out_dir = sys.argv[1]
    os.makedirs(out_dir, exist_ok=True)

    today = datetime.now(TZ).date()
    first = SINCE
    start = datetime.combine(first, datetime.min.time(), TZ).astimezone(timezone.utc)
    end = datetime.combine(today + timedelta(days=1), datetime.min.time(), TZ).astimezone(timezone.utc)
    q = dict(start=start.strftime("%Y-%m-%dT%H:%M:%SZ"), end=end.strftime("%Y-%m-%dT%H:%M:%SZ"), limit=100, daily="true")

    # every page and moment, with its count for each day
    rows, seen = [], []
    while True:
        page = get("/stats/hits", **q, **({"exclude_paths": ",".join(map(str, seen))} if seen else {}))
        new = [h for h in page["hits"] if h["path_id"] not in seen]
        rows += new
        seen += [h["path_id"] for h in new]
        if not page.get("more") or not new:
            break
        time.sleep(0.5)

    def by_day(h):
        return {s["day"]: s.get("daily") or 0 for s in h.get("stats", []) if s.get("daily")}

    # 1. each day: game pages opened (pages under /catdoku/, the front page too) and moments
    daily = {}
    for h in rows:
        if not h["event"] and not h["path"].startswith("/catdoku"):
            continue   # another site on the same counter
        for d, n in by_day(h).items():
            row = daily.setdefault(d, {"day": d, "pages": 0, "moments": 0})
            row["moments" if h["event"] else "pages"] += n
    if daily:   # every day from the first counted one to today, with the quiet days as 0
        d, last = date.fromisoformat(min(daily)), today
        while d <= last:
            daily.setdefault(d.isoformat(), {"day": d.isoformat(), "pages": 0, "moments": 0})
            d += timedelta(days=1)

    # 2. each game, each day
    games = games_list()
    by_slug = {g[1]: g for g in games}
    names = sorted([(norm(g[0]), g) for g in games] + [(norm(old), by_slug[s]) for old, s in OLD_NAMES.items() if s in by_slug],
                   key=lambda x: -len(x[0]))   # longest first: Pounce Up before Pounce
    now_called = {old: by_slug[s][0] for old, s in OLD_NAMES.items() if s in by_slug}   # the visit tally's labels too

    def game_of(event):
        e = norm(event)
        for n, g in names:
            if e == n or e.startswith(n + " "):
                return g
        return None

    def error_game(p):
        """The game an error came from, by the page's address in it ("laserpointer/:393", or "twirl builder:73" from a puzzle builder); games.js is every game's."""
        p = p.replace("github.io/catdoku/", "/").replace("catdoku/games.js", "games.js")
        slugs = [t for t in re.findall(r"([a-z0-9]+)(?:/| builder:)", p) if t in by_slug]   # "twirl builder:73", a puzzle builder's
        return by_slug[slugs[-1]][0] if slugs else ("Every game (games.js)" if "games.js" in p else "")

    game_days, visits, errors, levels = {}, {}, [], {}

    def gd(g, d):
        return game_days.setdefault((g[1], d), {"day": d, "slug": g[1], "game": g[0], "shelf": g[3], "colour": g[2], "beta": g[4],
                                                "opens": 0, "started": 0, "solved": 0, "lost": 0})

    for h in rows:
        p, days = h["path"], by_day(h)
        if not h["event"]:
            m = re.match(r"^/catdoku/([a-z0-9]+)/?$", p)
            if m and m.group(1) in by_slug:
                for d, n in days.items():
                    if d >= REMADE.get(m.group(1), ""):
                        gd(by_slug[m.group(1)], d)["opens"] += n
            continue
        if p.startswith("Error"):
            for d, n in days.items():
                errors.append({"day": d, "message": p[len("Error: "):] if p.startswith("Error: ") else p, "count": n, "game": error_game(p)})
            continue
        v, r, a, w = VISIT_RE.match(p), ROW_RE.match(p), AFTER_RE.match(p), WIN_NEXT_RE.match(p)
        if v or r or a or w:
            # kinds: Opened on, First game, In a row (label the game, run how many), Played next (label the game
            # before, run the game after), Visit length, Games in a visit
            if r:
                kind, label, run = "In a row", r.group(1), r.group(2)
            elif a:
                kind, label, run = "Played next", a.group(1), a.group(2)
            elif w:   # shown in Played next as its own chip, "Toydoku (win card)"
                kind, label, run = "Played next", w.group(1), now_called.get(w.group(2), w.group(2)) + " (win card)"
            else:
                kind = {"Visit opened on": "Opened on"}.get(v.group(1), v.group(1))
                label, run = v.group(2), ""
            label, run = now_called.get(label, label), now_called.get(run, run)
            for d, n in days.items():
                key = (d, kind, label, run)
                visits[key] = {"day": d, "kind": kind, "label": label, "run": run, "count": visits.get(key, {}).get("count", 0) + n}
            continue
        g = game_of(p)
        if not g or p.startswith("Daily challenge") or "feedback sent" in p or "Favorited" in p or " beta: " in p or " asked: " in p:
            continue
        f = None if NEITHER_RE.search(p) else "started" if START_RE.search(p) else "solved" if SOLVED_RE.search(p) else "lost" if LOST_RE.search(p) else None
        if f:
            for d, n in days.items():
                gd(g, d)[f] += n
            lv, step = LEVEL_RE.search(p), step_of(g[1], p)
            # each numbered level, for where people stop (Endless left out: by name, or as level 99, Wind Up's), or
            # each step of a size or round game, with its size or round as the label
            if step or (lv and "endless" not in p.lower() and int(lv.group(1)) != ENDLESS_LEVEL):
                slug, name = g[1], g[0]
                if slug in LADDERS and LADDERS[slug][0] in p.lower():   # a second ladder, numbered from 1 too
                    slug, name = slug + "-" + LADDERS[slug][1], name + " " + LADDERS[slug][1]
                for d, n in days.items():
                    num = step[0] if step else int(lv.group(1))
                    if not step and g[1] in LEVEL_MOVES:
                        num = LEVEL_MOVES[g[1]](d, num)
                        if num is None:
                            continue
                    if not step:
                        num += sum(by for old, by in OLD_NAME_MOVES.items() if norm(p).startswith(norm(old) + " "))
                    key = (d, slug, num)
                    row = levels.setdefault(key, {"day": d, "slug": slug, "game": name, "shelf": g[3], "level": num, "started": 0, "solved": 0, "lost": 0})
                    if step:
                        row["label"] = step[1]
                    row[f] += n

    code = open(__file__, encoding="utf-8").read()
    window = f"{min(daily) if daily else first.isoformat()} to {today.isoformat()}"
    pulled = datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M UTC")

    def meta(what):
        return [{"label": "pull.py", "value": code, "type": "code", "lang": "python"},
                {"label": "Input", "value": f"GoatCounter API, /stats/hits, {window} (New York days)"},
                {"label": "Counts", "value": what}, {"label": "Pulled", "value": pulled}]

    files = {
        "daily.json": (sorted(daily.values(), key=lambda r: r["day"]),
                       meta("Each day: visits that opened a game page or the front page (pages), and moments the games sent (moments), each once a visit")),
        "game_days.json": (sorted(game_days.values(), key=lambda r: (r["day"], r["slug"])),
                           meta("Each game, each day it was played: visits that opened it, and its moments: started (a new puzzle or level), solved (solved, won, done, finished, cleared…) and lost (fell, out of moves, stuck, overflowed, gave up…)")),
        "visits.json": (sorted(visits.values(), key=lambda r: (r["day"], r["kind"], r["label"], r["run"])),
                        meta("Each day: the visit tally's moments, which began on 2026-11-17 (Played next, Visit length and Games in a visit on 2026-11-18)")),
        "levels.json": (sorted(levels.values(), key=lambda r: (r["day"], r["slug"], r["level"])),
                        meta("Each game's numbered levels, and each size or round of a game that goes up by size or round (its label), each day: visits that started, solved and lost each (Endless left out)")),
        "errors.json": (sorted(errors, key=lambda e: (e["day"], e["message"]), reverse=True),
                        meta("Each day: moments named 'Error: ...', which the games send when something throws")),
    }
    for name, (rws, mt) in files.items():
        with open(os.path.join(out_dir, name), "w", encoding="utf-8") as fh:
            json.dump({"rows": rws, "meta": mt}, fh, ensure_ascii=False, separators=(",", ":"))
        print(f"{name}: {len(rws)} rows, {os.path.getsize(os.path.join(out_dir, name)) // 1024} KB")
    print(f"window {window}")

    # Cloudflare, after GoatCounter, so a failure here leaves GoatCounter's files written
    before_path = os.path.join(out_dir, "cloudflare-before.json")
    before = json.load(open(before_path, encoding="utf-8"))["rows"] if os.path.exists(before_path) else []
    try:
        rows, first_whole = cloudflare_rows(today, before)
    except Exception as e:   # noqa: BLE001: any failure is reported, not fatal
        print(f"cloudflare.json not written: {e}")
        return
    kept = sum(1 for r in rows if r["day"] < first_whole.isoformat())
    meta = [{"label": "pull.py", "value": code, "type": "code", "lang": "python"},
            {"label": "Input", "value": f"Cloudflare GraphQL API, httpRequestsAdaptiveGroups for {CF_ZONE}, visits by hour, "
                                         f"browser, country and verified bot, {first_whole.isoformat()} to {today.isoformat()} "
                                         f"(New York days); {kept} earlier days kept from the last file"},
            {"label": "Counts", "value": "Each day: Cloudflare's visits (a page opened from another site or from nowhere), and "
                                         "of them bots (a verified bot, or no browser Cloudflare recognises), abroad (a browser "
                                         "outside " + ", ".join(sorted(CF_HOME)) + ") and people (a browser in those)"},
            {"label": "Pulled", "value": pulled}]
    with open(os.path.join(out_dir, "cloudflare.json"), "w", encoding="utf-8") as fh:
        json.dump({"rows": rows, "meta": meta}, fh, ensure_ascii=False, separators=(",", ":"))
    if not before and first_whole > CF_FIRST:
        print(f"cloudflare.json: no cloudflare-before.json, so the days before {first_whole} are left out")
    print(f"cloudflare.json: {len(rows)} rows ({kept} kept from before), {rows[0]['day'] if rows else '-'} to {today}")


if __name__ == "__main__":
    main()

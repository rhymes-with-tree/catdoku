"""Write playednext.json, the games the win card offers to play next, from Pawprints' visits.json.

    python3 -I .claude/skills/dashboard/played_next.py <dir with visits.json>

visits.json is what pull.py writes (or the dashboard's own copy). From its "Played next" rows (a visit finished a
run of one game and went on to another), over the last DAYS days, it counts which games people go on to: after each
game, and over all. Taps on the win card's own suggestion ("… (win card)") are left out, so the list follows what
people choose rather than what it suggested. Beta games, and games no longer on the site, are left out too.
playednext.json goes at the top of the repository, where games.js fetches it (the site serves it as it is: no build
number, since it isn't code). It's only rewritten when the lists change.
"""
import json
import os
import sys
from collections import Counter, defaultdict
from datetime import date, timedelta

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from pull import REPO, OLD_NAMES, games_list   # noqa: E402

DAYS = 28    # the days counted, up to the newest in visits.json
TOP = 6      # games kept over all
AFTER = 5    # games kept after each game


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    rows = json.load(open(os.path.join(sys.argv[1], "visits.json"), encoding="utf-8"))["rows"]
    games = games_list()
    slug_of = {name: slug for name, slug, _, _, beta in games if not beta}
    slug_of.update({old: s for old, s in OLD_NAMES.items() if s in slug_of.values()})
    nexts = [r for r in rows if r["kind"] == "Played next" and not r["run"].endswith("(win card)")]
    newest = max((r["day"] for r in nexts), default=str(date.today()))
    since = str(date.fromisoformat(newest) - timedelta(days=DAYS - 1))
    after, over_all = defaultdict(Counter), Counter()
    for r in nexts:
        a, b = slug_of.get(r["label"]), slug_of.get(r["run"])
        if r["day"] < since or not b or a == b:
            continue
        over_all[b] += r["count"]
        if a:
            after[a][b] += r["count"]
    # most counted first; a tie goes A to Z by slug, so the file doesn't change for nothing
    ranked = lambda c, n: [s for s, _ in sorted(c.items(), key=lambda x: (-x[1], x[0]))[:n]]
    out = {"from": since, "to": newest, "top": ranked(over_all, TOP),
           "after": {a: ranked(c, AFTER) for a, c in sorted(after.items())}}
    path = os.path.join(REPO, "playednext.json")
    old = json.load(open(path, encoding="utf-8")) if os.path.exists(path) else {}
    if {k: v for k, v in old.items() if k in ("top", "after")} == {k: out[k] for k in ("top", "after")}:
        print("playednext.json: no change")
        return
    with open(path, "w", encoding="utf-8") as f:   # a line for each game, so a change reads well in a diff
        f.write('{"from": %s, "to": %s,\n "top": %s,\n "after": {\n' % (json.dumps(since), json.dumps(newest), json.dumps(out["top"])))
        f.write(",\n".join(f"  {json.dumps(a)}: {json.dumps(v)}" for a, v in out["after"].items()))
        f.write("\n }\n}\n")
    print(f"playednext.json: top {', '.join(out['top'])}; {len(out['after'])} games with their own, {since} to {newest}")


if __name__ == "__main__":
    main()

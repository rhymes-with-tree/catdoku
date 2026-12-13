#!/usr/bin/env python3
"""Levels where people newly stop, for the Latest update's "New levels where people stop".

Usage: python3 -I .claude/skills/dashboard/stops.py OUT_DIR

Reads OUT_DIR/levels.json (pull.py's) and flags each level the way the dashboard's Levels section does (the page's
`levels_r` calc): 5 or more visits started it, its wins don't outrun its starts, and fewer than 45% won it ("hard to
win"), or 4 or more won it and fewer than half of those went on ("won, then left", or "the last level so far" when
nobody has ever gone past it). It flags over the last 28 full days (today, a part day, left out) and over the 28 days
before yesterday, and prints, as JSON, the levels flagged now that weren't flagged then, each with a line for the
update. So a level shows up once, on the morning it starts to stand out; one that stays flagged isn't new again.
Nothing is written.
"""
import json, os, sys
from datetime import date, timedelta

WINDOW = 28
WHY = {"hard": "hard to win", "left": "won, then left", "end": "the last level so far"}


def flags(rows, first, last):
    top, by = {}, {}
    for r in rows:
        if (r.get("started") or 0) > 0:
            top[r["slug"]] = max(top.get(r["slug"], 0), r["level"])
        if not first <= r["day"] <= last:
            continue
        v = by.setdefault((r["slug"], r["level"]), {"slug": r["slug"], "game": r["game"], "level": r["level"],
                                                     "label": r.get("label") or "", "started": 0, "solved": 0})
        v["started"] += r.get("started") or 0
        v["solved"] += r.get("solved") or 0
    out = {}
    for (slug, level), v in by.items():
        nxt = by.get((slug, level + 1), {}).get("started", 0)
        rate = v["solved"] / v["started"] if v["started"] else None
        went_on = min(1, nxt / v["solved"]) if v["solved"] else None
        fair = v["started"] >= 5 and v["solved"] <= v["started"] * 1.25 + 1
        why = ""
        if fair and rate < 0.45:
            why = "hard"
        elif fair and v["solved"] >= 4 and went_on is not None and went_on < 0.5:
            why = "end" if level >= top.get(slug, 0) else "left"
        if why:
            out[(slug, level)] = {**v, "why": why, "rate": rate, "went_on": went_on, "next": nxt}
    return out


def line(v):
    name = f'{v["game"]} level {v["level"]}' + (f' ({v["label"]})' if v["label"] else "")
    if v["why"] == "hard":
        return f'{name}: hard to win, {v["solved"]} of {v["started"]} won'
    return f'{name}: {WHY[v["why"]]}, {v["next"]} of {v["solved"]} who won went on'


def main():
    rows = json.load(open(os.path.join(sys.argv[1], "levels.json"), encoding="utf-8"))["rows"]
    today = max(r["day"] for r in rows)
    last = date.fromisoformat(today) - timedelta(days=1)
    span = lambda end: ((end - timedelta(days=WINDOW - 1)).isoformat(), end.isoformat())
    now = flags(rows, *span(last))
    before = flags(rows, *span(last - timedelta(days=1)))
    new = [v for k, v in sorted(now.items(), key=lambda kv: -kv[1]["started"]) if k not in before]
    print(json.dumps({"window": span(last), "flagged": len(now),
                      "new": [{"slug": v["slug"], "level": v["level"], "why": v["why"], "text": line(v)} for v in new]},
                     ensure_ascii=False, indent=1))


if __name__ == "__main__":
    main()

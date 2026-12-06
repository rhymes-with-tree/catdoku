#!/usr/bin/env python3
"""List the open items in TODO.md that commits since they were added may have finished, for the dashboard's update.

Usage: python3 -I .claude/skills/dashboard/todo.py [STATE_FILE [NEW_STATE_FILE]]

Each open item (a "## " or "### " section, and each top-level "- " bullet in one that isn't ticked "- [x]") is dated
by when its lines went into TODO.md (git blame: the earliest of its lines), and every commit on the branch since that
day is a candidate when it touches a file or folder the item names, touches the folder of a game the item names, or
says that game's name. So an item added a week ago is checked against the whole week, whichever mornings ran. It
only lists candidates: reading them and deciding whether the item is really done is the update's job. Nothing in
the repository is changed.

STATE_FILE ({"checked": {item key: time of the newest commit looked at}}, the dashboard's `state/todo`) leaves out
commits an earlier run already looked at for that item; without it every item is checked from the day it was added.
NEW_STATE_FILE gets the state to store once this run's candidates have been read: every open item, checked up to the
newest commit. A run that stops before then stores nothing, so the next run looks at the same commits again.

A shallow clone can't date old lines, so it's deepened first (git fetch --unshallow).
"""
import json, os, re, subprocess, sys
from datetime import datetime, timezone

REPO = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", ".."))
MAX = 8   # candidates listed for an item, newest first
SPREAD = 12   # more files than this, and a commit is matched by its subject only


def git(*args):
    return subprocess.run(["git", "-C", REPO, *args], capture_output=True, text=True, check=True).stdout


def games():
    """[(name, slug)] from games.js (both shelves and beta)."""
    src = open(os.path.join(REPO, "games.js"), encoding="utf-8").read()
    out = []
    for block in ("GAMES", "BETA", "MODE_PAGES"):
        m = re.search(r"const %s = \[(.*?)\n  \];" % block, src, re.S)
        if m: out += re.findall(r'\[\s*"([^"]+)",\s*"([^"]+)",', m.group(1))
    return out


def items(lines):
    """Open items: (kind, title, first line no, last line no, section). Sections cover all their lines."""
    out, heads = [], [i for i, l in enumerate(lines) if re.match(r"#{2,3} ", l)]
    for n, h in enumerate(heads):
        end = next((j for j in heads[n + 1:] if lines[j].startswith("## ") or lines[h].startswith("### ")), len(lines))
        title = lines[h].lstrip("#").strip()
        out.append(("section", title, h, end - 1, title))
        i = h + 1
        while i < end:
            if lines[i].startswith("#"): break
            if lines[i].startswith("- "):
                j = i + 1
                while j < end and lines[j].startswith("  "): j += 1
                if not lines[i].startswith("- [x]"):
                    out.append(("item", lines[i][2:].strip(), i, j - 1, title))
                i = j
            else: i += 1
    return out


def main():
    if git("rev-parse", "--is-shallow-repository").strip() == "true":
        subprocess.run(["git", "-C", REPO, "fetch", "-q", "--unshallow", "origin"], check=False)
    lines = open(os.path.join(REPO, "TODO.md"), encoding="utf-8").read().split("\n")
    # blame: the author time of each line
    when, cur = {}, None
    times = {}
    for l in git("blame", "--line-porcelain", "TODO.md").split("\n"):
        m = re.match(r"([0-9a-f]{40}) \d+ (\d+)", l)
        if m: cur = (m.group(1), int(m.group(2)))
        elif l.startswith("author-time "): times[cur[0]] = int(l.split()[1]); when[cur[1] - 1] = times[cur[0]]
        elif l.startswith("\t") and cur and cur[1] - 1 not in when: when[cur[1] - 1] = times.get(cur[0], 0)
    log = []   # (hash, time, subject, files)
    raw = git("log", "--no-merges", "--format=\x01%H\x02%at\x02%s", "--name-only", "--", ".")
    for c in raw.split("\x01")[1:]:
        head, *files = c.strip("\n").split("\n")
        h, t, s = head.split("\x02", 2)
        log.append((h, int(t), s, [f for f in files if f]))
    G = games()
    state = json.load(open(sys.argv[1])) if len(sys.argv) > 1 and os.path.exists(sys.argv[1]) else {}
    seen = state.get("checked", {})
    newest = max((t for _, t, _, _ in log), default=0)
    rows, keep = [], {}
    for kind, title, a, b, section in items(lines):
        # a section is matched by its heading only (its bullets are items of their own)
        span = range(a, a + 1) if kind == "section" else range(a, b + 1)
        text = "\n".join(lines[i] for i in span)
        added = min((when.get(i, 0) for i in span if lines[i].strip()), default=0)
        key = kind + ":" + re.sub(r"\W+", " ", title.lower()).strip()[:80]
        since = max(added, seen.get(key, 0))   # from the day it was added, less what an earlier run already looked at
        keep[key] = newest
        # what it names: paths in backticks, and games by name (with the section's title, for an item under one)
        paths = {p.strip("/") for p in re.findall(r"`([^`\s]+)`", text) if "/" in p or re.search(r"\.(js|html|py|json|css)$", p)}
        named = [(n, s) for n, s in G if re.search(r"\b%s\b" % re.escape(n), text + "\n" + section, re.I)]
        folders = {s for _, s in named} | {p.split("/")[0] for p in paths if "/" in p}
        cands = []
        for h, t, s, files in log:
            if t <= since: continue
            if "TODO.md" in files and len(files) == 1 and not any(re.search(re.escape(n), s, re.I) for n, _ in named): continue
            # a commit that touches most of the site (a build bump, a shared change) only counts by its words
            near = files if len(files) <= SPREAD else []
            hit = any(f in paths or f.split("/")[0] in folders for f in near) or any(re.search(r"\b%s\b" % re.escape(n), s, re.I) for n, _ in named)
            if hit: cands.append({"commit": h[:7], "date": datetime.fromtimestamp(t, timezone.utc).strftime("%Y-%m-%d"), "subject": s})
        if cands:
            rows.append({"kind": kind, "section": section, "item": title[:200], "line": a + 1,
                         "added": datetime.fromtimestamp(added, timezone.utc).strftime("%Y-%m-%d") if added else "",
                         "candidates": cands[:MAX], "more": max(0, len(cands) - MAX)})
    for r in rows:
        print(f"TODO.md:{r['line']} [{r['kind']}, added {r['added']}] {r['item'][:110]}")
        for c in r["candidates"]: print(f"    {c['commit']} {c['date']} {c['subject'][:110]}")
        if r["more"]: print(f"    … and {r['more']} more (git log --since={r['added']})")
    print(f"{len(rows)} open items with commits not yet looked at since they were added")
    if len(sys.argv) > 2:
        json.dump({"checked": keep, "at": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")},
                  open(sys.argv[2], "w"), indent=0)

main()

"""Pawprints' beta answers: the feedback sheet's "Question:" rows as beta.json.

    python3 -I .claude/skills/dashboard/beta.py <the sheet as CSV> <out dir>

The win and lose cards ask a question (games.js, betaQuestion: a beta game's own or the usual ones, and a game out of
beta its own only, as "Quick question"). A tap sends a row to the feedback sheet whose Message is "Question: <ask>
<answer>", with the game, level and build; a note added under it sends a second row, "Question: <ask> <answer>
(added)" and the note after a blank line. Both began on 2026-12-13; nothing was counted before (GoatCounter had them
for a few minutes that day, and none were sent).

Each row of beta.json is one of those rows: kind "answer" (a tap) or "note" (with its words in `text`), with the day
(the sheet's own, New York), the game (its name now and folder, from games.js), the question, the answer, the answers
the question offers in their order (`choices`, "|" between them, from the code; the ones seen, for a question the code
no longer asks) and the level. A note's words are kept as the player wrote them, a name they signed included (the
dashboard is the owner's alone); the Browser and Device columns are left out.
"""
import csv
import importlib.util
import json
import os
import re
import sys
from datetime import datetime, timezone

HERE = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location("pull", os.path.join(HERE, "pull.py"))
pull = importlib.util.module_from_spec(spec)
spec.loader.exec_module(pull)
REPO = pull.REPO

ADDED = " (added)"


def choices_in_code():
    """{question: [answers]} from games.js's BETA_QS and every page's G.betaAsk."""
    out = {}
    js = open(os.path.join(REPO, "games.js"), encoding="utf-8").read()
    block = re.search(r"const BETA_QS = \{(.*?)\n  \};", js, re.S)
    for ask, answers in re.findall(r'\w+: \["(.*?)", \[(.*?)\]\]', block.group(1) if block else ""):
        out[ask] = re.findall(r'"(.*?)"', answers)
    for folder in sorted(os.listdir(REPO)):
        page = os.path.join(REPO, folder, "index.html")
        if not os.path.isfile(page):
            continue
        text = open(page, encoding="utf-8").read()
        if "G.betaAsk(" not in text:
            continue
        for ask, answers in re.findall(r'ask: "(.*?)",\s*answers: \[(.*?)\]', text, re.S):
            out[ask] = re.findall(r'"(.*?)"', answers)
    return out


def split(message, known):
    """(question, answer) from "Question: <ask> <answer>": a question the code asks, else up to the first "? "."""
    body = message[len("Question:"):].strip()
    for ask in sorted(known, key=len, reverse=True):
        if body.startswith(ask + " "):
            return ask, body[len(ask) + 1:].strip()
    i = body.find("? ")
    return (body[:i + 1], body[i + 2:].strip()) if i >= 0 else (body, "")


def main():
    if len(sys.argv) < 3:
        sys.exit(__doc__)
    sheet, out_dir = sys.argv[1], sys.argv[2]
    games = pull.games_list()
    names = sorted([(pull.norm(g[0]), g) for g in games] + [(pull.norm(o), g) for o, s in pull.OLD_NAMES.items() for g in games if g[1] == s],
                   key=lambda x: -len(x[0]))

    def game_of(name):
        n = pull.norm(re.sub(r"\s*\(beta\)\s*$", "", name, flags=re.I).split(" · ")[0])
        for k, g in names:
            if n == k:
                return g
        return None

    known = choices_in_code()
    with open(sheet, encoding="utf-8-sig", newline="") as fh:
        table = list(csv.reader(fh))
    head = [h.strip() for h in table[0]]
    col = {h: head.index(h) for h in ("Timestamp", "Message", "Game", "Details") if h in head}
    rows, unknown = [], set()
    for r in table[1:]:
        cell = lambda h: r[col[h]].strip() if h in col and col[h] < len(r) else ""
        msg = cell("Message")
        if not msg.startswith("Question:"):
            continue
        first, _, text = msg.partition("\n")
        kind = "note" if first.rstrip().endswith(ADDED) else "answer"
        if kind == "note":
            first = first.rstrip()[:-len(ADDED)]
        ask, answer = split(first, known)
        g = game_of(cell("Game"))
        if not g:
            unknown.add(cell("Game"))
        day = datetime.strptime(cell("Timestamp"), "%m/%d/%Y %H:%M:%S").date().isoformat()
        rows.append({"day": day, "slug": g[1] if g else "", "game": g[0] if g else cell("Game"), "shelf": g[3] if g else "",
                     "question": ask, "answer": answer, "level": cell("Details"), "kind": kind, "text": text.strip(),
                     "choices": "|".join(known.get(ask, []))})
    for q in {r["question"] for r in rows if not r["choices"]}:   # a question the code no longer asks: the answers seen
        seen = list(dict.fromkeys(r["answer"] for r in rows if r["question"] == q))
        for r in rows:
            if r["question"] == q:
                r["choices"] = "|".join(seen)
    rows.sort(key=lambda r: (r["day"], r["game"], r["question"]))
    meta = [{"label": "beta.py", "value": open(__file__, encoding="utf-8").read(), "type": "code", "lang": "python"},
            {"label": "Input", "value": "The feedback sheet, Website Feedback Form (Responses), its rows whose Message starts \"Question:\" (since 2026-12-13)"},
            {"label": "Counts", "value": "Each answer a player tapped on a win or lose card's question, and each note added under one; the game, level, question and answer only"},
            {"label": "Read", "value": datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M UTC")}]
    path = os.path.join(out_dir, "beta.json")
    with open(path, "w", encoding="utf-8") as fh:
        json.dump({"rows": rows, "meta": meta}, fh, ensure_ascii=False, separators=(",", ":"))
    answers = sum(r["kind"] == "answer" for r in rows)
    print(f"beta.json: {answers} answers and {len(rows) - answers} notes, {len({(r['game'], r['question']) for r in rows})} questions")
    if unknown:
        print("games not found in games.js (kept by the sheet's name): " + ", ".join(sorted(unknown)))


if __name__ == "__main__":
    main()

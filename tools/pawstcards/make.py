"""Write the game's postcards from the hand-picked ones (picks.py and catpicks.py, looked up in the candidates in cand/):
pawstcards/postcards.js, what the page needs of every place (its Wikipedia article, the articles its Cats postcards
come from, the region on its postmark and its flag), and pawstcards/cards/XXX.json, each place's postcards, which the
page loads as a trip is dealt. The places a guess can name are the site's places.js, shared with Catlas.

    python3 make.py              (every place, from the candidates)
    python3 make.py CODE ...     (only these places; the others keep the postcards already in pawstcards/cards/,
                                  for when their articles have changed since they were picked)
"""
import json, os, re
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..")
KINDS = ["history", "geography", "politics", "people", "culture", "cats"]


def merge(a, b):
    """Two kinds' postcards as one, each hardest first: taken in turn from the end, so the most telling of both come last."""
    out = []
    for i in range(1, max(len(a), len(b)) + 1):
        out = ([a[-i]] if i <= len(a) else []) + ([b[-i]] if i <= len(b) else []) + out
    return out


def chosen(byid, entries, where):
    out = []
    for e in entries:
        i, t = (e, None) if isinstance(e, str) else e
        assert i in byid, (where, i)
        if t: assert all(w in byid[i] for w in re.findall(r"[\w']+", t)), (where, i)   # a cut-down card only loses words
        out.append(t or byid[i])
    return out


def write(post):
    """post: each place's code, to its postcards by kind and its title, more, region and iso."""
    cards_dir = os.path.join(ROOT, "pawstcards/cards")
    os.makedirs(cards_dir, exist_ok=True)
    for f in os.listdir(cards_dir):   # a place taken out of the picks goes from the folder too
        if f.endswith(".json") and f[:-5] not in post: os.remove(os.path.join(cards_dir, f))
    for code, p in post.items():
        with open(os.path.join(cards_dir, f"{code}.json"), "w") as f:
            json.dump({k: p[k] for k in KINDS}, f, ensure_ascii=False, separators=(",", ":"))
            f.write("\n")
    with open(os.path.join(ROOT, "pawstcards/postcards.js"), "w") as f:
        f.write("// Pinecone's postcards, made by tools/pawstcards/make.py from Wikipedia (CC BY-SA 4.0): the places she's been,\n"
                "// each with its Wikipedia article (title) and the articles its Cats postcards come from (more), for the credit;\n"
                "// the region its postmark shows after a hint; and its two-letter code, for the flag. Each place's postcards are\n"
                "// in cards/XXX.json, loaded as a trip is dealt: each kind's postcards, hardest first, with the words her paw\n"
                "// prints cover in [[double brackets]].\n")
        f.write("const POST = {\n" + ",\n".join(
            f"{json.dumps(c)}: {json.dumps({k: p[k] for k in ('title', 'more', 'region', 'iso')}, ensure_ascii=False)}"
            for c, p in post.items()) + "\n};\n")


if __name__ == "__main__":
    import sys
    only = sys.argv[1:]
    from places import PLACES
    from picks import PICKS
    from catpicks import CATS
    from catsrc import SRC
    iso = json.load(open(os.path.join(ROOT, "tools/atlas/iso2.json")))
    catc = json.load(open("cand/catcards.json"))
    post, n = {}, 0
    for code, kinds in PICKS.items():
        name, title, region = PLACES[code]
        if only and code not in only:
            cards = json.load(open(os.path.join(ROOT, f"pawstcards/cards/{code}.json")))
        else:
            cand = json.load(open(f"cand/{code}.json"))
            cards = {k: chosen({i: t for i, _, t in cand[k]}, ids, (code, k)) for k, ids in kinds.items()}
            cards["cats"] = chosen(dict(map(tuple, catc[code])), CATS.get(code, []), (code, "cats"))
            # Politics and Economy are one stamp in the game (2026-12-07): picked apart, from their own sections
            cards["politics"] = merge(cards["politics"], cards.pop("economy", []))
        more = []
        for e in CATS.get(code, []):
            art = SRC[code][int((e if isinstance(e, str) else e[0]).split(".")[0])].lstrip("*")
            if art not in more: more.append(art)
        post[code] = {**cards, "title": title, "more": more, "region": region, "iso": iso.get(code, "")}
        n += sum(len(v) for v in cards.values())
    write(post)
    print(len(post), "places,", n, "postcards")

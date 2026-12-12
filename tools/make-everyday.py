"""Builds words/everyday.json: the words of the shared list that are common but not familiar (words/words.json and
words/long.json, "common") which are also in everyday use, by the wordfreq library's English Zipf score (3.0 or more:
about one word in a million). Morning Stretch only uses a common word that is on this list (or a familiar one), so
NUNCIO and GNEISS (Zipf 2.3) are left out; what counts when typed is unchanged.
Usage: pip install wordfreq; python3 tools/make-everyday.py
wordfreq is used here only to pick words: none of its data is copied into the repo (its data is CC BY-SA 4.0). The file
holds just plain forms (no plurals or -ed, -ing, -est, -ly endings), as Morning Stretch leaves those out anyway."""
import json, os, re
from wordfreq import zipf_frequency
CUTOFF = 3.0
here = os.path.dirname(os.path.abspath(__file__))
words = [json.load(open(os.path.join(here, "..", "words", f))) for f in ("words.json", "long.json")]
common = [x for d in words for x in d["common"].split()]
plain = lambda x: not re.search(r"(ing|ed|ly|est|ier|ies|ied|ful)$", x) and not (x.endswith("s") and not re.search(r"(ss|us|is)$", x))
HAND = set("app bio bluetooth bot cafe covid crypto cyber ebook eco gameplay gif intro jedi lockdown offline repost tech wellbeing wifi yay zen axe cds stat".split())   # hand-added to the list (make-wordlist.py, ALSO): always everyday
keep = sorted(x for x in common if (plain(x) and zipf_frequency(x, "en") >= CUTOFF) or x in HAND)
path = os.path.join(here, "..", "words", "everyday.json")
json.dump({"everyday": " ".join(keep)}, open(path, "w"), separators=(",", ":"))
print(path, len(keep), "words of", len(common), os.path.getsize(path), "bytes")

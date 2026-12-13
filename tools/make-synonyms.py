"""Builds words/synonyms.json, Scent Trail's thesaurus: which familiar words mean the same as which.
Usage: python3 tools/make-synonyms.py english-wordnet-2024.xml.gz words/synonyms.json < kaikki.org-dictionary-English.jsonl
  (or stream it: curl -s https://kaikki.org/dictionary/English/kaikki.org-dictionary-English.jsonl | python3 ...)
The synonyms are Wiktionary's (its Synonyms sections, as kaikki.org publishes them: CC BY-SA 4.0); Open English WordNet
(https://github.com/globalwordnet/english-wordnet, CC BY 4.0) only says which parts of speech each word can be. Both
notices are in words/SYNONYMS-LICENSE.txt.
Two words are joined when Wiktionary gives one as a synonym of the other (either way round), both are familiar words
(words/words.json, so swear words and slurs are out too), the synonym is the same part of speech as the word it's
listed under (so COLD, the adjective, isn't joined to FINALLY), and the sense isn't tagged slang, obsolete, archaic,
dated, regional, figurative, rare and the like (BAD). Only the biggest group of joined words is kept, so any two are
joined by some trail. Stored as {words: [...], adj: [[the numbers of each word's synonyms], ...]}."""
import gzip, json, re, sys, os, collections
wordnet, out = sys.argv[1:3]
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
W = json.load(open(os.path.join(ROOT, "words", "words.json")))
fam = set(W["familiar"].split())
CRUDE = set(re.findall(r'CRUDE = set\("""(.*?)"""', open(os.path.join(ROOT, "tools", "make-wordlist.py")).read(), re.S)[0].split())
fam -= CRUDE
BAD = set("""slang obsolete derogatory archaic vulgar dated colloquial euphemistic rare dialectal Internet childish offensive
humorous Multicultural-London-English Cockney poetic historical pejorative regional uncommon Scotland Australia New-Zealand
Ireland Northern-England Philippines Northern-Ireland figuratively idiomatic literary nonstandard ironic sarcastic jocular
South-Africa India Singapore Jamaica Caribbean""".split())
MAP = {"adj": "a", "noun": "n", "verb": "v", "adv": "r"}
pos = collections.defaultdict(set)
for line in gzip.open(wordnet, "rt"):
    m = re.search(r'<Lemma writtenForm="([^"]+)" partOfSpeech="(\w)"', line)
    if m: pos[m.group(1)].add({"s": "a"}.get(m.group(2), m.group(2)))
edges = set()
for line in sys.stdin:
    if '"synonyms"' not in line: continue
    try: d = json.loads(line)
    except ValueError: continue
    w, p = d.get("word"), MAP.get(d.get("pos"))
    if w not in fam or d.get("lang_code") != "en" or not p or p not in pos[w]: continue
    found = [(s, s.get("tags", [])) for s in d.get("synonyms") or []]
    for se in d.get("senses") or []:
        found += [(s, s.get("tags", []) + se.get("tags", []) + (se.get("raw_tags") or [])) for s in se.get("synonyms") or []]
    for s, tags in found:
        s = s.get("word")
        if s in fam and s != w and p in pos[s] and not set(tags) & BAD: edges.add(tuple(sorted((w, s))))
adj = collections.defaultdict(set)
for a, b in edges: adj[a].add(b); adj[b].add(a)
seen, best = set(), []
for s in adj:
    if s in seen: continue
    group, todo = [], [s]; seen.add(s)
    while todo:
        x = todo.pop(); group.append(x)
        for y in adj[x]:
            if y not in seen: seen.add(y); todo.append(y)
    if len(group) > len(best): best = group
words = sorted(best); at = {w: i for i, w in enumerate(words)}
json.dump({"words": words, "adj": [sorted(at[n] for n in adj[w]) for w in words]}, open(out, "w"), separators=(",", ":"))
print(len(words), "words,", sum(len(adj[w]) for w in words) // 2, "pairs")

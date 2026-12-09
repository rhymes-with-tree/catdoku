# Pawstcards: how the postcards are made

Every postcard is a passage from English Wikipedia (CC BY-SA 4.0), unchanged except for cuts: 2 or 3 sentences in a
row from one paragraph (1 or 2 for Cats). The game credits the articles by name, with links, once a place is answered.

## A batch of new places

Run these from `tools/pawstcards/`. `raw/`, `rawcats/` and `cand/` are working folders and aren't kept in the repo.

1. Add each place to `places.py` (its Catlas code, name, Wikipedia title and the region for its postmark), any other
   names to cover to `EXTRA` in `build.py`, and the articles about its cats to `catsrc.py`.
2. `python3 fetch.py` fetches the articles. It needs `en.wikipedia.org` allowed. Only raw wikitext comes through from
   a cloud session (Wikipedia's APIs answer 429 there, as Wiktionary's do), so `build.py` turns wikitext into plain
   text itself, with `mwparserfromhell` (`pip install mwparserfromhell`).
3. `python3 cands.py` writes the candidates: `cand/CODE.txt` for each new place (the 24 best of each kind) and
   `cand/catcards.txt` (Cats, for every place), and every passage that passes, single sentences too, in
   `cand/wide_CODE.txt` and `cand/wide_cats_CODE.txt`. The short lists miss most of what people know a place for
   (pizza, Machu Picchu, ABBA): list those things first, then search the wide lists for them.
4. Read them and choose, by hand: add the place to `picks.py` and `catpicks.py`. This is the step that makes the
   postcards good; see below.
5. `python3 make.py` writes `pawstcards/postcards.js` (every place's credits, postmark and flag, 6 KB for 42) and
   `pawstcards/cards/XXX.json` (each place's postcards, about 7 KB, which the page loads as a trip is dealt). Bump the
   build. `python3 make.py CODE ...` rebuilds only those places and keeps every other place's postcards as they are in
   `cards/`: a batch needs this, as older places' articles change after they're picked (their ids stop matching).
   (The places a guess can name are the site's `places.js`, shared with Catlas.)

To rebuild everything from nothing, fetch, then `python3 cands.py` and `python3 make.py`: the ids in `picks.py` are
paragraph.sentence.count in the article as fetched, so an article that has changed since may need its picks redone
(`make.py` stops at an id it can't find).

## What the script does (build.py)

- **Sections to kinds:** History, Geography, Politics, Economy, People and Culture, by the section's heading
  (Politics and Economy are picked apart but share one stamp in the game, Politics & Economy: `make.py` puts them
  together, in turn from the most telling)
  (a subsection's own heading first). The lead, Etymology and the reference sections are left out.
- **Covering the name:** the place's names (Catlas's other names too), its people (the infobox's demonym), its
  capital, and anything in `EXTRA`, each with whatever letters follow ("Kenya" covers Kenyan and Kenyatta; "Mongol"
  covers Mongols). A passage where part of a name still shows is dropped. Accents are ignored when matching.
  Mind names that are also words: Iceland's own name, Ísland, covered every "island" until it was taken out; Russia
  has "Rus" as a whole word only (a stem would cover "rush"), and France has "Gaul" that way (not "de Gaulle").
  Poland's "Polish" and "Pole" and Britain's "Brit" are covered with their capital letters only (`case`).
  England, Scotland and Wales are left showing in the United Kingdom's postcards: they're in it, not it.
  Only the place's own names, its people's and its capital are covered (the owner, 2026-12-07). Other names stay
  showing, even ones that give it away (Babylon, the Eiffel Tower, Machu Picchu): a card with one is among the
  easiest, so it goes last in its kind.
  `words` in `EXTRA` are whole words, capitals as written ("US", "U.S."). A name that starts with an ordinary word
  ("South Africa", "United States") would drop every passage with "south" in it: `show` lets that word through.
- **What's dropped:** a first sentence that leans on one that isn't there ("These…", "However…", "The company…" just
  named), a gap where a template showed nothing ("As of, the…"), unbalanced brackets or quotes, a sentence under six
  words, more than three covered words.
- **Ranking:** more for names of things, superlatives and "national dish" and the like; less for the words of
  statistics and administration. It only orders the shortlist; it doesn't choose.

## Choosing (the part done by hand)

The script's own choices were tried first and the owner found them "a little off". From each kind's candidates, keep
3 or 4 that:
- name something an ordinary player has heard of: a famous landmark, food or drink, festival, sport or team, film,
  writer, singer or brand, a well-known event or leader, an animal the place is known for (the owner, 2026-12-07:
  "my priority is that the clues are less obscure"). A card that only makes sense to a geography or history buff
  (dynasties, treaties, minor politicians, how parliament works, figures and percentages) is out, however true;
- make sense with nothing before them;
- say something particular to the place, not a figure anyone could have;
- read like something Pinecone might write home about.

Order them hardest first, so the postcard that nearly gives it away comes last. Hard means a familiar thing that's
less obviously this place (a famous person or event you might place in a neighbour), never an obscure one: a card
about trade blocs, acronyms or treaties (the owner, 2026-12-07, of Argentina's OEI, CELAC and Mercosur card) is out
wherever it would go. Fewer cards (even one or two in a kind) beat a dry one. A candidate may be cut down (drop a
sentence, or an opening that points back), never added to: write it as `[id, text]`, and `make.py` checks that every
word is from the candidate.

Cats come from other articles: the place's wild cats (Catlas has one for every place), its breeds, and its cat lore
(Japan's cat islands, Iceland's Yule cat, Vietnam's Year of the Cat). Where there are no native cats, how cats got
there (Madagascar's forest cats came with settlers from Arabia). Breed names are covered like any other name
("[[Egyptian]] Mau"). Take an article out of `catsrc.py` if it gives no candidates worth having: the ids in
`catpicks.py` start with the article's place in its list, so do that before picking.

The owner compared picks made on two models (the first 12 places on Opus, the next 10 on Fable) and preferred Fable's.
The batches since are picked on Fable. The famous-name cards added on 2026-12-07 (the Eiffel Tower, tango, Samsung)
were picked on Opus, with the owner's go, while Fable's limit was used up.
The ten from Catlas's Medium list added on 2026-12-08 (Switzerland, Austria, Denmark, Belgium, Croatia, Jamaica,
Colombia, the Philippines, Nepal and Nigeria) were picked on Opus too, for the owner to review, as Fable is out until
2027-01-01. Croatia, Jamaica and Nigeria have no Cats postcards yet: their wild-cat articles gave none worth having.

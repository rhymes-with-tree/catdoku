# Catlas: notes and map data

How Catlas (`atlas/`, on the Kitten Play shelf; it started on Cat Travels, retired on 2026-11-02) was made, and the owner's decisions behind it. A country lights up on the world map, with a clue such as "Where's the lynx?" (a wild cat that lives there), and the player names the country. The game itself is `atlas/index.html`; this folder holds the data and scripts that went into it.

## Decisions the owner made

| Topic | Decision |
|---|---|
| Clues | Wild cats by plain species name, never a name that gives the country away ("lynx", not "Iberian lynx") |
| Countries with no native wild cat (45, mostly islands) | "Where did the **housecat** migrate?" |
| Mascot | None |
| Levels | Easy / Medium / Hard: the owner's lists in `difficulty_by_owner.tsv` (`tiers.json`). Trips mix: Easy 10 Easy; Medium 7 Medium + 3 Easy; Hard 6 Hard + 3 Medium + 1 Easy. The US, Mexico, Canada, Russia, Brazil, Australia, India and China are never asked on Hard |
| Rounds | The levels' regions are rounds, played in order (the owner's change after launch; order within a level alphabetical, the owner's "fine"): each level's regions, then the whole Earth, then the next level; Disputed land is the last round. Where a continent is short at a level it's paired: Easy has Americas, Asia & Oceania, Europe & Africa (Easy Americas adds Panama and Jamaica); Medium Africa, Americas, Asia & Oceania, Europe; Hard all five (Africa, Americas, Asia, Australia and Oceania, Europe). 16 rounds in all, any of them pickable from the Round list |
| Answer style | Always the player's choice: Pick (4 names, easier), List (default), Type (no list, harder). Doesn't affect moving up or the gold paw; best times and the shared result name it ("Medium · Pick") |
| Pick's wrong answers | Same continent. Easy: other Easy places, spread out, of other sizes; Medium: one near neighbour and two others; Hard: the nearest look-alikes |
| Tries | 2 per place, then it's shown and counts as missed |
| Moving on | No hints and no Restart, and: 8+ on the first try, or 7 and any bonus, or all 10 found within their tries, moves on to the next round. Otherwise the same round again. Gold paw: 10 on the first try, no hints |
| Pairs kept apart on Pick | Countries that both claim land the map stripes: Russia–Ukraine, Israel–Syria, Morocco–Western Sahara, India–Pakistan, India–China, Sudan–South Sudan, plus Israel–Palestine |
| Disputed territory round | A separate mode (Round: Disputed land), written without the owner's review at their request. 25 places in `DISPUTES` (Tibet added at the owner's request, its outline from Natural Earth's 1:10m admin-1 Xizang; China's rule is disputed by the government in exile, not by another state, so it isn't striped) (`atlas/index.html`), shapes in `atlas/dz.json` from `scripts/dz_shapes.py`. Each is a sentence with blanks (the place, then the countries), filled in any order from one box (or chips on Pick, or the list); 3 wrong guesses and the sentence is shown; each other name for the place is a bonus, but only names another side really uses: short forms, spellings and translations of one name are grouped and earn one bonus between them, or none when they're the place's own name (the owner's call). The card lists the other names, ticked where named, and links the place and its countries on Wikipedia. Sentences say who controls and who claims, never who's right. Each place has a cat (`DZ_CAT`, the owner's "More cats"): named above the sentence, with its card (the finished sentence and the photo) once the sentence is done. Picked from GBIF sightings inside each place's outline (1990 on, sightings and camera traps): jungle cat for the Golan, sand cat for Western Sahara, snow leopard for Kashmir, lynx for Karabakh and Kosovo, leopard cat for Taiwan and Korea, caracal for Palestine and Somaliland, jaguar for Belize, ocelot for Essequibo. Where GBIF had no wild cat, a cat known from the area: Pallas's cat (Aksai Chin), clouded leopard (Arunachal), wildcat (Abkhazia, Transnistria), lynx (South Ossetia), leopard (Abyei), cheetah (Ilemi). Housecats for Crimea, Donbas, Northern Cyprus, the Kurils, the Falklands and Chagos |
| Walkthrough | "A cat is hiding here." / how to answer / "You get two tries for each." / "Drag or pinch the map to look around." / answer style / Hint |

The owner's reasoning: large countries are easier than medium ones, which are easier than small ones; wrong answers that are close together or of a similar size are harder; everyone is bad at islands and small countries.

## Files

| File | What it is |
|---|---|
| `atlas/index.html` | The game. The lists from `tiers.json` and `sizes.json` are written into it (`TIERS`, `SIZE`), and those from `names.json` and `deps.json` into the site's `places.js` (`NAMES`, `DEPS`, with `AKA`, the other names; shared with Pawstcards), so a change to one of them is copied into the page by hand |
| `atlas/world.json` | The map: World Map Recall's `world.json` with borders redrawn the UN's way by `scripts/un_borders.py` |
| `atlas/disputed.json` | The striped disputed areas, from `scripts/disputed.py` |
| `atlas/dz.json` | The disputed round's shapes, from `scripts/dz_shapes.py` |
| `names.json` | The 200 countries (same list and codes as World Map Recall in rhymes-with-tree/mapstudy) |
| `deps.json` | The 45 territories: code to [name, country it belongs to], from `scripts/deps.py` |
| `difficulty_by_owner.tsv` | The owner's own difficulty for each place (Easy, Medium, Difficult), one row per place in the game; `tiers.json` is the same as codes, used by the game |
| `sizes.json` | Area in km² and island flag (no land border) per country, from `scripts/sizes.py` |
| `gbif_counts.json` | GBIF wild cat records per country and species (1990 onward, sightings and camera traps only), from `scripts/gbif.py` |
| `iso2.json` | Country code to ISO 2-letter code, for GBIF |
| `iucn_check.json` | The IUCN Red List check of every wild cat clue, from `scripts/iucn.py` and `scripts/iucn_alts.py` |

## The cat table (`CLUE` in `atlas/index.html`)

Each pick is a wild cat native to the country and, where GBIF has records, one recorded there. GBIF also has zoo animals and misidentifications (a serval in the Netherlands, a lion in Germany, an ocelot in Oman), so its top species wasn't taken blindly.

All 155 wild cat picks were then checked against the IUCN Red List (`scripts/iucn.py`, results in `iucn_check.json`). Changed on the owner's say-so: Burkina Faso, Nigeria and Somalia to leopard, Eswatini to serval, Libya and Morocco to caracal, Qatar and the United Kingdom to the housecat. Kept: Rwanda (lions reintroduced 2015) and Portugal (Iberian lynx reintroduced); Philippines (IUCN has no page yet for the leopard cat split that lives there); Palestine and Kosovo (rarely listed separately by IUCN).

The IUCN key is a Bearer secret in the environment's network settings, added to requests by the network itself; plain `curl https://api.iucnredlist.org/api/v4/...` works.

## Sensitive pairs

- Pairs kept apart on Pick: see the table above (`NEVER_WITH` in `atlas/index.html`).
- Borders follow the UN (the owner's call). World Map Recall's `world.json` draws Crimea as Russia, the Golan Heights as Israel and the Moroccan-held part of Western Sahara as Morocco; `scripts/un_borders.py` (needs shapely) moves them to Ukraine, Syria and Western Sahara (and the Chagos Islands to Mauritius, per the 2019 UN General Assembly vote) using Natural Earth's `ne_50m_admin_0_breakaway_disputed_areas.geojson`, writing the game's map, `atlas/world.json`. `sizes.json` is measured from it.
- Western Sahara keeps its plain name and Somaliland stays part of Somalia, as the UN has them (the owner's call).
- Disputed land is drawn with grey stripes and a dashed edge, with a "Disputed" key on the map. The owner's rule: stripe land where the map, drawn the UN's way, and whoever actually runs it disagree; or a region split by a ceasefire line where the UN takes no view on which side is whose. The Koreas and Palestine are not striped (reasons in `scripts/disputed.py`) but go in the disputed round. Applied in `scripts/disputed.py`, written to `atlas/disputed.json`: Crimea, Donetsk, Luhansk (Natural Earth's 2014 lines), Golan Heights, Northern Cyprus, Somaliland, Abkhazia, South Ossetia, Transnistria, Abyei, the Kashmir areas, Aksai Chin, Arunachal Pradesh and the small India–China valleys, and all of Western Sahara. Not striped: Kosovo, Taiwan, Palestine, the Kuril Islands, the Ilemi Triangle, the Guyana/French Guiana–Suriname headwaters, Junagadh, Nagorno-Karabakh (Azerbaijan has run it since 2023), the Falklands.
- A "disputed territory" round (the owner's idea): a fill-in-the-blank sentence per place ("___ is controlled by ___ and claimed by ___"), one answer box, each right guess fills its blank; bonus points for naming every other name a place goes by (all names accepted). Everything disputed goes in, unstriped ones too (the Kurils, Kosovo, Taiwan, the Koreas, Israel and Palestine, Belize–Guatemala, the Falklands…). Built (see the table above).

## Territories

Quizzed alongside the 200 countries (the owner's choice): every place with an ISO country code of its own, 45 of them, in `deps.json` (code, name, the country it belongs to). Places without their own code stay with their country: Alaska, Hawaii, the Canaries, the Azores, Madeira. `scripts/un_borders.py` splits French Guiana, Guadeloupe, Martinique, Réunion, Mayotte, Svalbard, Bonaire/Sint Eustatius/Saba and Tokelau out of France, Norway, the Netherlands and New Zealand, so they don't light up with them. The Chagos Islands are quizzed as Mauritius's (UN view).

- The territory's name alone is a right answer; naming its country too is a bonus. Hard and Medium take both typed at once ("Greenland (Denmark)"); otherwise a bonus question follows ("which country does Greenland belong to?": 4 choices on Easy, the country list on Medium, typing on Hard), one try, with "Skip the bonus". The win card counts bonuses.
- Clues: housecat for most; jaguar for French Guiana and leopard cat for Hong Kong (both checked with IUCN); "Where's the cat exploring where no one lives?" for South Georgia, Heard and McDonald, the French Southern Lands, and Ashmore and Cartier.
- Sizes use the same tiers as countries, so territories join the ladder by size like any country.

## Cat photos

Once a place is answered (found, or shown after two misses), a card covers the board with the cat's photo from Wikipedia (big, the owner's call: "you have to clear it with Next cat to see the board again"), where it lives, a link to its Wikipedia page ("Iberian lynx on Wikipedia") and the photo credit (photographer and licence, from Wikimedia Commons). The owner chose this over redrawing the photos: it saves the drawing, and the link lets players read more. Spoilers don't matter (the owner: "we aren't competing"), so the link names the exact species for that country.

- Not before: the owner's call, "because you haven't found it yet". The card stays up until Next cat, and the clock waits meanwhile.
- `WIKI` in `atlas/index.html` is each clue's page; `WIKI_HERE` overrides it for one country where the clue's plain name covers several species (Canada lynx, Iberian lynx, African wildcat, Sunda clouded leopard, Sunda leopard cat). Housecats and explorers get the page on cats.
- The player's browser fetches the photo from Wikipedia's page summary (`en.wikipedia.org/api/rest_v1/page/summary/<title>`) and the credit from Commons (`commons.wikimedia.org/w/api.php`, `origin=*`). If either fails, the link still shows, without the photo or credit.
- They were first tested with stand-ins (the build environment can't reach Wikipedia); check them on the real site.
- The owner started restyling iNaturalist photos as drawings before choosing Wikipedia's photos; the drawings aren't used.

## Still to do

1. Look over the Wikipedia photos on the real site, and swap any page whose lead picture doesn't suit (`WIKI`, `WIKI_HERE`).

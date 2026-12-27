---
name: dashboard
description: Update Pawprints, the owner's dashboard of Catdoku's GoatCounter numbers and players' feedback, each note with its status and a suggested fix. Use when the owner asks to update or refresh the dashboard, asks what GoatCounter or the feedback says lately, or wants a change to the dashboard's page.
---

# Pawprints

Pawprints is the owner's dashboard: https://claude.ai/artifact/JSbJmiFqQ3dQrNtsyW64FX (a claude.ai artifact of the
Data type, private to the owner until they share it). It looks like the site (Baloo 2, sage paper, the rainbow
stripe, tiles with their shelf's colour along the top). A timeline at the top (7 days, 14 days, 28 days, All) sets
the days every section below covers, each figure against as many days just before. It shows:

- **To look at**: players' feedback and the games' errors, each with a status (Open, To check, Fixed, Done, Not ours,
  Dismissed) and a suggested fix, or what happened for one that's done. The ones to look at come first; the rest are
  folded away. The owner can minimize a note or the whole section, and dismiss a note, which lasts while they look
  (the page's `dismissed` setting, a list of note ids); one they ask to dismiss for good gets the status Dismissed.
- **The tiles**: visits that opened a page (against the period before), puzzles started and solved, each with a small
  line of every day in the period and the period before dashed behind it (the calc `tile_days`), Cloudflare's likely
  players (visits from a browser where the players are, since 2026-11-17, when the site moved to Cloudflare) with
  GoatCounter's visits as a share of them and a bar of every visit Cloudflare counted (players, browsers abroad, bots;
  the calc `cf_period`), and notes waiting, with a bar of how many are Open and To check.
- **Days**: visits each day, with Cloudflare's likely players as a line over them.
- **Games**: each game's visits, puzzles started, solved, solved as a share of started, and lost.
- **Visits**: what visits open on, the first game played, puzzles in a row (the visit tally, since 2026-11-17), and
  the game played next, visit length and games in a visit (since 2026-11-18).
- **Levels** (each size or round of a game that goes up by size or round, too): where people stop: levels that 5 or more visits started and fewer than 45% won ("Hard to win"), or that
  4 or more won and fewer than half of those went on ("Won, then left", or "The last level so far" when nobody has
  gone past it), then every level of a game picked from a list.
- **Beta answers**: the questions the win and lose cards ask (a beta game's usual ones, or a game's own about something
  still undecided), a panel each with a bar for every answer it offers, the levels it was asked at, and any note a
  player added under their answer. Unlike the rest, it counts the day the numbers were pulled too.
- **Errors**: the "Error: …" moments the games send.

Its numbers are attached files, not live queries: GoatCounter and Cloudflare are services connected to this
environment's proxy (Cloudflare with a read-only analytics token for lapcatpuzzles.com), not claude.ai connectors, so a
reader's browser can't ask them. So the dashboard is only as fresh as its last update, and
each update is this skill: a scheduled task runs it every morning (Update Pawprints, 6:44 New York time), and the
owner can ask for one any time.

## Updating it

1. **Pull the numbers.** First keep Cloudflare's older days: Cloudflare keeps a visit's browser and country for 31 days
   only, so save the dashboard's current `cloudflare.json` as `<scratchpad>/pawprints/cloudflare-before.json` (the blob
   id is the end of `datasets/cloudflare`'s `source.url`; read it with the artifacts tools' `read_asset`, or `Artifact`
   `read` with its `path`, and write its text unchanged). Then `python3 -I .claude/skills/dashboard/pull.py
   <scratchpad>/pawprints` writes `daily.json`, `game_days.json`, `visits.json`, `levels.json` and `errors.json` (each
   `{rows, meta}`, a row a day, every day GoatCounter has, the script's own text in `meta`), and `cloudflare.json`
   (a row a New York day since 2026-11-17: `visits`, and of them `bots`, `abroad` and `people`; the days Cloudflare no
   longer has come from `cloudflare-before.json`). The page adds up the days the timeline picks. If the script says
   `cloudflare.json not written`, Cloudflare failed (the token, most likely): leave that dataset as it is and say so.
   Without `cloudflare-before.json` it says which days it left out: don't upload a file that has lost days the
   dashboard had. It takes a
   minute or two: GoatCounter allows a few requests a second and the script waits when it's refused. The game names
   and shelves come from `games.js`, so a new game shows up by itself; a game whose win or loss moment uses a new verb
   needs it added to `SOLVED_RE` or `LOST_RE` (Cat Burglar's "caught" is a win and "got away" a loss), and a game whose moments
   start with a name other than its own needs that name added to `OLD_NAMES` (its old names, such as Cat-astrophe for
   Cat Mat, Under the Blanket for Under the Bed, and Pounce, which Pounce on Three's moments still say). Not a game remade into a different one in the same
   folder: Mewstermind, a Mastermind, isn't counted as Case Clawsed, and `REMADE` counts `stash/`'s page opens only
   from the day Case Clawsed went live. A game whose levels are renumbered needs an entry in `LEVEL_MOVES` (a moment's
   day and old number → its number now, or None for a puzzle that's gone), or the Levels section counts old and new puzzles as one;
   if it was renamed the same day, `OLD_NAME_MOVES` (old name → how many levels up) sorts that day's moments by their name. A
   game with a second ladder of levels numbered from 1 needs an entry in `LADDERS` (Tunnel Run's tracks, shown in
   Levels as "Tunnel Run tracks"), or the two ladders' levels are added together. An Endless sent as "level 99"
   (`ENDLESS_LEVEL`, Wind Up's) is left out of Levels, like one sent by name. A game that goes up by size or round
   (Catdoku, Yarn, Patches, Sunbeams, Catwalk, Hide & Seek, Purrmutation, Catlas) has its ladder in `STEPS`, in the
   game's own order (its `G.ladder`): Levels shows each size or round as a step, with its name as the row's `label`. A
   new size or round, or a new game of that kind, needs adding there. A game whose start moment says something new
   ("new case") needs it added to `START_RE` here and in `games.js` alike.
2. **Read the feedback.** The Google Drive connector's `read_file_content` on the sheet "Website Feedback Form
   (Responses)" (`1uOKFrs2O5aLL4sAZhFbTwMQ6yWZjVyqGH55RUpl4PiE`, tab Form Responses 1). Columns: Timestamp, Kind,
   Message, Game, Details, Contact, Build, Browser, Device (the page's address), Text. Read each message whole: the
   table at the top can cut a long one short, but the column list under it (Table Columns, the Message column's
   sample data) has it in full, line breaks and all. Only if neither has the end, say so in the note ("the sheet cuts
   it off here") rather than guess the rest. Note each row's Contact (how they asked to be reached): it goes in the
   note (step 3) and in the chat message (step 7).
   **Then the beta answers.** A row whose Message starts "Question:" isn't feedback: it's a tap on a card's question
   (games.js, `betaQuestion`), "Question: <the question> <the answer>", or a note added under one, the same line with
   " (added)" and the note after a blank line. Save the sheet as CSV (the Drive connector's `download_file_content`
   with `exportMimeType` `text/csv`; it says where it saved the file) and run `python3 -I
   .claude/skills/dashboard/beta.py <that file> <scratchpad>/pawprints`, which writes `beta.json` (each answer and
   note with its game, question, answer, the answers the question offers and the level, and a note's words as the
   player wrote them, a name they signed included; not the Browser or Device). If it names a game it couldn't find in `games.js`, the game was renamed: add its old name to `OLD_NAMES`
   in `pull.py`. Make no note for a tap; an added note that reports a problem or asks for something gets a feedback
   note in step 3 as well, like any other row. Answers began on 2026-12-13; GoatCounter has none.
3. **Write the notes.** Read the dashboard's current `notes.json` first (`Artifact` `read` with the dashboard's url and
   the `path` of the `datasets/notes` source's blob id) and keep its notes, updating their status. Add one note for
   each new feedback row, and one for each new error in `errors.json` (one note for an error that repeats). For each,
   find out where it stands from the repository (pull the default branch first, so fixes merged since count): `git log`, `TODO.md`, the game's code. Then give it:
   - `status`: Open (a real problem, not fixed), To check (unclear, or fixed but unconfirmed), Fixed (a commit or PR
     fixed it), Done (not a problem, handled), Not ours (a test row, a browser extension, "Script error."),
     Dismissed (the owner asked to put it away; keep it so, and don't raise the same error again as new).
   - `suggestion`: for an Open or To check note, the fix in a sentence or three: what's wrong and where, and what to
     change. Base it on the code, not a guess; say "probably" where it's a reading. For a done one, what happened.
   - `ref`: the commit, PR or TODO item, or the file to look in.
   Fields: `id` (`fb-<date>-<slug>` or `err-<date>-<slug>`), `date`, `from` (Feedback or Error), `kind`, `game`, `slug`
   (the game's folder, for its colour; none for a note from the front page, whose Game is Lap Cat Puzzles), `said` (the message or error, cleaned of typos only where the meaning is plain),
   `context` (level, build, device in a few words), `reply` ("yes" when they left a way to reach them), `contact`
   (the Contact as they left it, when there is one; the page shows it as "Wants a reply: …"), `status`,
   `suggestion`, `ref`. Keep names and contact details as the player gave them, a name they signed in the message
   too: the dashboard is the owner's alone (the owner, 2026-12-27). Write `{rows, meta}` as `notes.json` beside the other files.
   The site's own house style applies to the words (plain, the owner's terms: Dark Mode, level, the game's own name).
   **Then the to-do list.** Find open items in `TODO.md` that a commit has finished without taking them out (the
   rule is to take an item out in the PR that finishes it, and that gets missed). `ArtifactData` `get` `state/todo`
   and write its `data` to `<scratchpad>/pawprints/todo-state.json` (none yet: skip the file), then `python3 -I
   .claude/skills/dashboard/todo.py <scratchpad>/pawprints/todo-state.json <scratchpad>/pawprints/todo-state-new.json`.
   It dates each open item (each section, and each bullet not ticked) by when it went into `TODO.md` and lists the
   commits since then that touch what it names or name its game, less those an earlier run already looked at for
   it. So it reaches back to the day the item was added, whichever mornings ran or didn't. Most candidates are
   unrelated; read the item whole and check the likely ones (`git show`, the code, README.md) and call it done only
   when the commit and the code show it. Never edit `TODO.md` here (the morning task commits nothing but step 5's played-next list): list each
   item that looks done, or partly done, in `update.json` (step 4) as a row of kind `todo`, `text` the item in a few
   words and `fix` what did it ("Done by 1a2b3c4, 30 Nov: …; take it out"), and in the message to the owner, who
   takes it out or asks a chat to. Once that's read, store the new state (step 4's batch: `set` `state/todo` with
   `todo-state-new.json`'s object, pinned with the version you read), so tomorrow looks only at newer commits; a
   run that stops first stores nothing and the next looks again. An item reworded in `TODO.md` gets a new key and
   is looked at afresh from its date.
4. **Upload and point the datasets at the new files.** Upload each file (`Artifact`, `url` the dashboard's, `asset:
   true`, one `file_path` per call). Then one `ArtifactData` `batch` that `update`s each `datasets/<id>` (ids `daily`,
   `game_days`, `visits`, `levels`, `errors`, `cloudflare`, `beta`, `notes`, `update`) with the new `source.url` and `updated: {at, by}`, each pinned with the
   `if_version` you read. Then delete the old blobs (`Artifact` `delete`, `url` and `path` the old blob id), which are
   nothing's now. `update.json` is what this run found, shown under Latest update: `{rows, meta}`, a row each with
   `at` (the run's time), `kind` (`run`, a line on how it ran; `new`, new notes and their fixes, with `note` the
   note's id; `moved`; `levels`; `todo`; `beta`, a question whose answers lean one way, with 5 or more answers and
   most of them one answer, or a new added note, saying what it suggests in `fix`; `skipped`) and `text` (and `fix`); keep the last three runs' rows.
5. **The win card's played-next list, once a week** (the owner's call, 2026-12-04): on Mondays (New York time), or
   when the owner asks, `python3 -I .claude/skills/dashboard/played_next.py <scratchpad>/pawprints` rewrites
   `playednext.json` from the new `visits.json` (the games people go on to after each game, last 28 days). If it
   prints "no change", that's all. Otherwise commit only that file on a new branch (`claude/played-next-<date>`) from
   the latest default branch and open a PR, "Played next: <date>", saying in a line or two how the top list and the
   biggest games' lists moved; no build number (it's data the pages fetch, not code). It's the only commit this skill
   makes. Leave it for the owner to merge, and mention it in step 7's message.
6. **Look at how it ran.** `ArtifactData` `get` `data/users/me` `check` (and `runs` if it exists) until `check` says
   `passed`, or fix what it names. `still_loading` or `checking` that doesn't move means the owner hasn't got it open;
   say so.
7. **Tell the owner** in chat (or, in the morning task, in the session's last message, which reaches their phone), briefly: what's new since the last update (new notes and their suggested fixes, figures
   that moved a lot, games that stand out, to-do items that look done, beta answers that lean one way and new notes added
   under them), and the link. Some questions are asked to settle an open item in `TODO.md` (Cushion Stack's
   "Is that the way you expected?": if many expected the other way, think about a switch or turning it round; Moving
   Day's flat12, crossed, hall1 and room7): say what the answers so far say about it. Offer to make any Open fix. For each note that wants a
   reply and is ready for one (Fixed or Done and not yet answered), say who to follow up with, by the Contact they
   left, and what to tell them.

## Changing the page

The page is `files/index.html` in the dashboard's store, with the font in `files/font.css` (Baloo 2, the site's
typeface, embedded). `page.html` here is a copy for the repository's history. The owner can edit the page's words in
place, so read the store's `files/index.html` before changing it, change that, and copy the result back to
`page.html`. The page follows the Data type's rules (its `artifact-type/reference/one-writer.md`): words in the HTML,
what the data decides drawn by `dash.draw` into elements stored empty or with a `—`. The timeline is the page's
`range` setting (`dash/params`, default `"7"`); the calcs `days_r`, `period`, `games`, `totals`, `visits_r`,
`levels_r` and `errors_r` cut the files to it, so a pick redraws without fetching anything. Its colours are the site's
(`games.css`), with the site's Dark Mode colours.

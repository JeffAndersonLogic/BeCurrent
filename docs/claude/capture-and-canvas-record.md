# Capture Blocks and the Canvas Record Footer

<!-- Moved word for word from CLAUDE.md on 2026-12-05, the same split BeHistorical made on
2026-10-16. As binding as before. Corrections made at the time of the move are marked
"Corrected 2026-12-05". When a code comment says "see <section> in CLAUDE.md", the
section is here. -->

### The capture block is load-bearing

`scripts/lib/brief-capture-block.js` is the **only** path by which the three brief
answers and their confidence ratings reach Canvas. The brief is a standalone page
inside an iframe, so nothing on the week page can see its textareas: if the block
is absent, or a single file disagrees about the storage key, the answers are
silently lost and every structural check still passes.

`validate.js` checks four separate things, because the dangerous version of this
failure is the one that leaves everything else green:

1. the block is present in every brief,
2. it is byte-identical to what the lib produces,
3. the key is `becurrent-brief-<weekKey>`, and
4. the renderer reads the same prefix the block writes.

Never hand-edit the block inside a generated brief. Change the lib and rebuild.

### The Desk has its own, and it is the same shape

`scripts/lib/desk-capture-block.js` is the only path by which the daily filings reach
Canvas, and it is the surface that carries work most often: about 180 filings a year
against five briefs a unit. It requires `canvas-record-block.js` rather than
restating the grammar, and `validate.js` re-derives it byte for byte the same way.

Three things about it that are not obvious, all covered in `docs/CANVAS-CAPTURE.md`:

- **The key is `becurrent-desk-<YYYY-MM-DD>`, dated by the browser at load** from the
  local date getters. That is what lets one dateless generated page give every class
  period a clean sheet. `validate.js` refuses `toISOString()`: it is UTC, so it rolls
  the date over during the school evening and hands an after-school student a blank
  sheet.
- **The three facts are a capture record, not a printed line.** Everything between one
  record's `My response:` and the next record's label is hashed into the earlier
  record, so a loose `Outlet: …` line between two questions flags every filing as
  `EDITED` with the page looking perfect. Anything printed between the first label and
  the footer must belong to some record.
- **The gather window is anchored, never rolling.** The News Log runs two weeks,
  about five class periods, and a two-week window cannot be computed from today
  alone: nothing in one date says whether this is week one of a cycle or week two.
  `desk.log.anchorMonday` is the Monday every browser counts from, it is the one date
  in `desk-content.js`, and it is the one thing needing yearly maintenance. A rolling
  fourteen days back would give two students different fortnights with nothing on
  screen showing it. `validate.js` refuses a missing anchor, a non-Monday anchor and a
  non-integer week count; the builder throws rather than defaulting. Days are counted
  off UTC midnights, or a daylight-saving change slips the boundary twice a year.
- **The label carries the date, the slot does not.** `Friday, September 12 Local
  story, Why it caught me` keeps five days distinguishable in one paste and keeps
  every CSV row attributable to a day; `desk-local-why` stays constant so one
  question can be looked at across a week and a room.
- **The day banner is the first words of a label, split across an `<h2>` and an
  `<h3>`.** A free-standing day heading between two records lands in the earlier
  one's hashed region and flags the whole paste `EDITED`. The split makes the label
  match start at the banner instead. The join must be plain whitespace: the exact
  `indexOf` fails across the heading boundary and the whitespace-insensitive
  fallback is what carries it, so a comma or a dash at that point gives
  `MISSING_BODY` on every record.

## The Canvas Record Footer

Read `docs/CANVAS-CAPTURE.md` before touching a Gather panel or the footer. A wrong
`expected` count reports complete submissions as incomplete, which is worse than no
count at all, so the denominator is always computed and never a literal.

**Three surfaces gather, and one grammar serves all of them.** The week page's panel
collects every module slot; the Brief's own panel, at the end of its questions,
collects that brief; the Desk's **Gather My Week** collects the daily filings. The
second and third are not conveniences. A unit topic Brief is opened straight off the
unit page with no week shell behind it, and the Desk has no shell at all, so in both
cases that panel is the **only** route those answers have to Canvas. Every Social Media topic answer used to be written to
`localStorage` and stranded there, with every structural check green.

Because `canvas-parse-core.js` is one parser, the grammar is one file,
`scripts/lib/canvas-record-block.js`, inlined into the renderer by
`build-canvas-record.js`, into every brief by `brief-capture-block.js`, and into the
Desk by `desk-capture-block.js`. `validate.js` fails on drift in any of the three.
**Do not add another writer.** More copies would mean more answers to "did this
student edit their work" depending on which button the student pressed, with nothing
able to say which had drifted. A fourth surface that needs to gather requires the
shared block, not a copy of it.

Three things about the Brief's paste look cosmetic and are not. The per-question
heading must be the footer's `lab` verbatim, because that is how the parser finds
each response. The confidence line must sit above `My response:`, because everything
below that marker is hashed. And a blank answer must emit nothing, because a
placeholder there hashes as writing and gets the student accused of editing work they
never wrote. `docs/CANVAS-CAPTURE.md` has the full shape.

**The parser is shared with BeHistorical on purpose.** `scripts/lib/canvas-parse-core.js`
uses the same `#BHV|` and `#BHR|` machine grammar, so one tool answers "did this
student edit their work" for both courses. Only the human-readable sentinel differs
(`--- BECURRENT RECORD ---`), because that line is visible in the student's paste.
The parser accepts both, and `scripts/test/canvas-paragraphs.test.js` asserts it.

If you change the grammar, change it in both repos and bump `SCHEMA_SUPPORTED`.

## Privacy

This repo is **public**, because GitHub Pages serves it. Therefore:

- **Never commit student work.** `.gitignore` already excludes `submissions/`,
  `responses.csv`, and `exceptions.csv`. Do not add a real submission as a test
  fixture. The one committed Canvas fixture is the teacher's own writing as Test
  Student.
- Student writing never leaves the device except through the student's own paste
  into Canvas. `validate.js` fails the build on a `<form action>`, a `fetch()`, or
  an `XMLHttpRequest` on any student-facing page.
- The AI coach is not a capture channel and never has been. It builds a prompt the
  student pastes; nothing reaches the teacher through it.
- **Build my MagicSchool message** (Jeff, 2026-12-17). On a revamp topic page
  (`scripts/lib/topic-page.js`, `assets/js/becurrent-topic.js`) a MagicSchool block
  carries a button that copies the student's own answers, as plain text starting with
  the bot's starter word, for the student to paste into the chat. It is the one route
  besides the Canvas paste. It sends nothing, and it is never a Canvas record: no
  footer, no manifest, no response IDs, no confidence. `validate.js` fails if
  `magicSchoolMessage` reaches for any of them. A block's `port` list limits which
  questions it carries; by default, every question on the page. The room link stays in
  Canvas only.

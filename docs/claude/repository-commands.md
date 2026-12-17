# Repository Commands

<!-- Moved word for word from CLAUDE.md on 2026-12-05, the same split BeHistorical made on
2026-10-16. As binding as before. Corrections made at the time of the move are marked
"Corrected 2026-12-05". When a code comment says "see <section> in CLAUDE.md", the
section is here. -->

## Repository Commands

- `node scripts/validate.js`, the full structural, capture-wiring, and
  image-integrity audit.
- `node scripts/run-tests.js offline|browser|all [--strict]`, run a suite. Prints
  PASS, FAIL, or SKIP per check and exits 1 if anything failed.
- `node scripts/test/week-page.test.js`, drive a real week page in Chromium and
  assert the modal, deck, capture and footer contracts. Run it when touching any
  modal open/close path, the deck, or the Gather panel.
- `node scripts/test/brief-gather.test.js`, drive a real **unit topic** brief in
  Chromium and assert its own route to Canvas: the confidence words are on the
  buttons, the paste comes out with the question bold and the response italic, and
  the footer round-trips through the real parser in both clipboard flavours. It runs
  against a unit topic rather than week 01 because that is the case with no other
  route. Run it when touching the gather panel, the confidence scale, or the record
  grammar.
- `node scripts/test/desk.test.js`, drive the real Desk in Chromium and assert the
  daily filings' only route to Canvas: the sheet is keyed to today in the student's
  own timezone, typing survives a reload, the gather reaches an earlier day in the
  same News Log cycle and refuses the previous cycle, and the whole paste round-trips
  through the real parser with no false `EDITED`. In the browser suite. Run it when touching
  the Desk's content module, its capture block, or the record grammar.
- `node scripts/build-canvas-record.js`, inline `scripts/lib/canvas-record-block.js`
  into the week renderer between its sentinels. `--check` fails on drift, which is
  what `validate.js` runs. Never hand-edit between the sentinels. See "Three gather
  surfaces, one grammar" in `docs/CANVAS-CAPTURE.md`.
- `node scripts/build-topics.js` (`npm run build:topics`), build the revamp's preview
  pages into `preview/`: one topic page for every topic in a unit content file that
  carries a `modules` map (and every topic in `scripts/lib/topic-content/`, units written
  natively for the new layout), plus preview hubs for AI and Iran, plus `home-preview.html`
  (the new front door, at the root so its relative paths match `index.html`). `--check` fails on drift or
  on a stale preview page, and `scripts/test/topic-page.test.js` runs it in the offline
  suite. Open them through `node scripts/serve-local.js` at `/preview/`. Nothing links
  to `preview/` from a student page. See `docs/revamp/BUILD-PLAN.md`.
- `node scripts/test/topic-page-browser.test.js`, drive the AI3 preview in Chromium:
  answers typed on the live `ai/block-03.html` appear on the new page (the carry-over
  test), every module opens and closes through `bcOpenModal`/`bcCloseModal` with focus
  trapped and the scroll lock released, answers survive a reload, the concept-card
  projector moves by button and arrow key, and the paste parses with no false `EDITED`.
  In the browser suite.
- `node scripts/build-weeks.js`, rebuild every week from its content module.
  `--check` fails on drift without writing, which is what the offline suite runs.
- `node scripts/build-canvas-events.js`, write the paste-ready Canvas calendar
  events and assignment bodies for every unit into `docs/canvas/`, in two flavours:
  a `.md` to review in the repo and a `.html` to open beside Canvas and press a
  button in. Also writes `docs/canvas/news-log.md`, the Desk's two-weekly assignment,
  from `desk-content.js`, with the real cycle boundaries derived from its anchor. `--check` fails on drift, which is what the offline suite
  runs. For a `video-first` unit (Midterms) it also writes
  `teacher/data/<unit>-canvas-kit.js` from the same `eventTable()` and
  `assignmentBody()`, which the Canvas copy tools at the bottom of each Run of Show
  read, so the Run of Show and the documents can never hand the teacher different
  events or assignments. Canvas has no version control of its own, so the repo is the source of truth
  for what gets pasted in. See `docs/canvas/CANVAS-BUILD-GUIDE.md`.
- `node scripts/test/canvas-events.test.js`, prove the two flavours carry the same
  tables byte for byte and that nothing withheld leaks into either. In the offline
  suite.
- `node scripts/build-announcements.js`, rebuild the TODAY board from
  `assets/data/announcements-schedule.js`, pulling each day's learning targets and
  success criteria out of that topic's content module. Writes the generated
  `assets/data/announcements.js`; never edit that by hand. `--check` fails on drift,
  which is what the offline suite runs. See `docs/TODAY-BOARD.md`.
- `node scripts/build-lesson-plans.js`, write one lesson plan per unit into
  `docs/lesson-plans/`, plus `the-desk.md` from `desk-content.js`, which is where
  the Desk's rationale lives now that the student page does not print it. `--check`
  fails on drift,
  which is what the offline suite runs. It is generated because a hand-kept plan
  beside a course that gets rebuilt in response to the news goes wrong quietly: it
  still opens, it still prints, and nothing says its targets stopped matching the
  ones the students were shown. It is the page a substitute folder, a department
  binder, and an IEP or 504 meeting all want, and none of them can open a
  JavaScript module.
- `node scripts/build-desk.js`, rebuild `daily/index.html`, the Desk, from
  `scripts/lib/desk-content.js`. `--check` fails on drift. The Desk carries a
  capture block, so this also re-derives it from
  `scripts/lib/desk-capture-block.js`; never hand-edit the generated page. See "The
  Block Has Two Halves" below for why the daily half is one page and the units are
  not, and `docs/CANVAS-CAPTURE.md` for the capture contract.
- `node scripts/parse-canvas-submissions.js <dir>`, turn an unzipped Canvas
  "Download Submissions" folder into `responses.csv` (one row per student per
  module response) and `exceptions.csv`. Reads and writes local files only, never
  the network.
- `node scripts/serve-local.js`, serve the repo locally. The briefs load through
  an iframe, which `file://` blocks, so use this rather than opening the HTML
  directly.
- `node scripts/build-teaching-os-manifest.js`, write
  `teacher/teaching-os-manifest.js`: for every scheduled topic code, its teacher
  cockpit, projector and student page. The JeffOS Teaching Command Center reads it
  live. Refuses to write if a page is missing or a scheduled code has no entry;
  `--check` is in the offline suite. Teacher page names live in
  `scripts/lib/teacher-paths.js`, shared with `build-midterms.js`.
- `node scripts/build-teacher-home.js`, write `teacher/index.html`, the BeCurrent
  Command Center (the teacher's front door, BeCurrent's counterpart of BeHistorical's
  AP World Command Center). Today comes from the live schedule in the browser; the
  Teaching OS library is rendered from `scripts/lib/teaching-os.js`, the list the
  manifest publishes. `--check` is in the offline suite.
- `python3 -I scripts/brand/build-wordmark.py`, trace every lockup, the Canvas
  PNG and the favicon from the supplied logo files in
  `assets/images/brand/source/`. Traces, trims and recolours; never redraws.
  Needs `pip install pillow numpy potracer`, and is off the test path on
  purpose. See "The Mark, the Palette, and the Faces" below.

The student entry point is `index.html`, and it is generated. Student work reaches
the teacher through **Canvas only**.

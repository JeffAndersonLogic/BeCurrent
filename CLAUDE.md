# BeCurrent, Claude Code Rules

This file is the short form that every session loads. The full text of each section, with
the reasons and incidents behind it, is in `docs/claude/`. Those files are as binding as this
one: **read the one that covers your work before changing it** (routing table at the bottom).
When a code comment says "see <section> in CLAUDE.md", the section is in the file named there.

## What the course is, today

- **An elective, grades 9 to 12 in one room, not an AP course.** Skill names stay
  (Sourcing, Framing, Causation, Corroboration, Generalizing from Evidence); AP framing
  never appears on a student-facing page, and `validate.js` fails on it.
- **The day (since 2026-10-18):** about 55 minutes of unit instruction before lunch, with
  the checkpoint and Canvas filing done before lunch; then 20 to 25 minutes of CNN10 and
  the Desk after lunch. `assets/data/announcements-schedule.js` is the live schedule.
- **The Desk is The Lead + Your Pick.** The Lead is one shared, teacher-selected story with
  its source facts supplied; Your Pick is the student's choice, with at least one local
  Your Pick per two-week News Log. Full Desk is the default; Lead Mode days are scheduled
  in advance (`.claude/rules/desk-modes.md`). The old Local / National-or-International
  lanes are retired. Internal ids are still `local` and `world`; do not rename them.
- **Spring 2027 opens Tuesday, January 5: News Literacy** (two watch-and-talk days, nothing
  to file), **then the rebuilt Social Media unit** (January 11, exam February 1), **then AI**
  (from February 3; not converted yet, and it needs new saved-answer keys). Midterms, Iran
  and Ukraine sit on the front door's Earlier units shelf. See
  `docs/claude/units-and-topics.md` and `docs/revamp/BUILD-PLAN.md`.

## Hard constraints (never revisit without Jeff)

- **Nobody speaks to the room.** No student presents, reports out, shares out or is called
  on. Set by the teacher for this room's IEP and 504 load. It is enforced by `validate.js`
  and **never announced** on a page. Full text: `docs/claude/the-desk.md`.
- **Do not fabricate reporting.** Never present an invented headline, statistic, date or
  quotation as real. Constructed teaching examples say so on the page. The Desk carries no
  headline of its own, ever. A lead photo is the story's own or a captioned file photo
  ("File photo: ... Not from this story."), never faked.
- **No minute counts on any student-facing surface.** Timings live in the lesson plan.
- **Do not name the film** in Social Media Topic 2 anywhere a student can read it.
- **Privacy.** This repo is public. Never commit student work or a real submission as a
  fixture. Student writing leaves the device only by the student's own paste into Canvas,
  or into the MagicSchool chat through a topic page's "Build my MagicSchool message"
  button (Jeff, 2026-12-17; plain text, never a Canvas record); no `<form action>`,
  `fetch()` or `XMLHttpRequest` on a student-facing page.
- **Midterms:** no Crash Course Government as explanation (Jeff, 2026-10-26); never prefill
  future election winners; preserve saved response IDs.

## Git (full text: `docs/claude/git-and-the-gate.md`)

- `main` is the deploy branch: GitHub Pages serves it, so what is on `main` is what
  students have.
- **No pull requests.** Push to a working branch, wait for Validate to pass on it, then
  fast-forward `main` to that commit. Never force-push.
- The branch rule in `.github/branch-ruleset.json` is **not applied yet** (checked
  2026-12-05), so nothing technical stops an untested commit; follow the workflow anyway.

## The Gate

**Hard on plumbing, silent on pedagogy.** The gate enforces what fails silently and costs a
student their work (capture blocks and keys, the record footer, one writer of the record
grammar, nothing leaving the device, links and images resolving, generated files
reproducing, no AP framing). It does not enforce teaching decisions (how many modules,
their order, how many questions, whether a page has a roadmap).

- `npm test` is the gate: the offline suite, run by the pre-push hook and CI. It is the
  only command you need to remember. `npm run test:browser` needs `npm i playwright-core`;
  `npm run test:all` runs both.
- **Exit code 2 means skipped, not passed.** Pass `--strict` wherever the browser
  dependency should be present.
- **Never write a test count in prose.** `SUITES` in `scripts/run-tests.js` is the list.

## Generated files: change the source and rebuild, never the output

Every builder has `--check`, which fails on drift and is in the offline suite. Hand-editing
a generated file fails the push.

| Edit this | Rebuild with | It writes |
|---|---|---|
| `scripts/lib/desk-content.js` | `node scripts/build-desk.js` | `daily/index.html` (the Desk) |
| `scripts/lib/week-content/week-NN.js` | `npm run build:weeks` | the week pages, brief, wrapper, data |
| `scripts/lib/unit-content/<unit>.js` | `node scripts/build-units.js` | unit pages and Briefs |
| `scripts/lib/unit-content/midterms.js` | `npm run build:midterms` | Midterms pages, teacher OS, projector data |
| `scripts/lib/front-door.js`, `front-door-content.js` | `npm run build:index` | `index.html` (the front door) |
| `topic-page.js`, `unit-hub-page.js`, a unit in `scripts/lib/topic-content/`, a topic's `modules` | `npm run build:topics` | the live topic-layout units (`news-literacy/`, `social-media/`) and the preview in `preview/` (`docs/revamp/BUILD-PLAN.md`) |
| `assets/data/announcements-schedule.js` | `node scripts/build-announcements.js` | the TODAY board data (days from 2026-11-09 to the fall final are generated by `build-ai.js` from `semester-calendar.js`; days after it are written here by hand) |
| unit content (targets, overviews) | `node scripts/build-canvas-events.js` | Canvas paste documents in `docs/canvas/` |
| unit and Desk content | `node scripts/build-lesson-plans.js` | `docs/lesson-plans/` |
| `scripts/lib/canvas-record-block.js` | `node scripts/build-canvas-record.js` | the record grammar inlined in the renderer |
| brand source art | `python3 -I scripts/brand/build-wordmark.py` | every lockup, the Canvas PNG, the favicon |

`node scripts/serve-local.js` serves the site locally (briefs load in an iframe, which
`file://` blocks). Every other command, and what each proves: `docs/claude/repository-commands.md`.

## Capture and Canvas (full text: `docs/claude/capture-and-canvas-record.md`)

- Student work reaches the teacher through **Canvas only**.
- `brief-capture-block.js` and `desk-capture-block.js` are the only routes answers have to
  Canvas. Never hand-edit a block inside a generated page; change the lib and rebuild.
- **One grammar, one writer:** `canvas-record-block.js`. Do not add another writer. If the
  grammar changes, change it in BeHistorical too and bump `SCHEMA_SUPPORTED`.
- The Desk's storage key is dated by the browser's local date, never `toISOString()`.
- Canvas events never duplicate the lesson; a topic with no Brief gets no assignment; the
  assignment link is never hand-typed (`[INSERT ASSIGNMENT LINK]` stays). BeCurrent is its
  own Canvas course with the `CE` prefix.

## Design system (full text: `docs/claude/design-system.md`)

- **`assets/css/becurrent-brand.css` is the only file that defines a token.**
- **Three design families.** The topic layout (the front door since 2026-12-17, News
  Literacy, the revamp preview) uses `assets/css/becurrent-topic.css`. The clean surfaces
  (Desk, TODAY board, Midterms, AI) use `assets/css/video-first.css`: light paper, system sans headings, Montserrat labels,
  ink buttons, one red. The briefs and older investigations (Iran, Ukraine, Social Media,
  week 01) use the three faces: Cinzel for short names only (never sentences, never under
  about 17px), Libre Baskerville for reading, Montserrat for labels.
- **Red and black, no third accent.** `--signal` `#CE1400` draws things; `--signal-deep`
  sets body-size red words. Neutrals carry no blue. Move a colour token only with the
  contrast table at the top of `becurrent-brand.css` rerun. The focus ring is ink, never red.
- **Light for reading, dark only for scanning** (projector washout and halation).
- **Self-hosted fonts and no third-party request** on a student-facing page. Only shipped
  weights exist (Libre Baskerville is static 400/700).
- **Never redraw the logo.** It is traced from `assets/images/brand/source/`; wordmark
  `width`/`height` must match, and `validate.js` checks it.
- **Images:** local copies only, credited on the page. Local art is the fallback through
  `onerror`. An empty `url` beats a picture that does not match its caption. Generated SVGs
  carry `width` and `height`. Never commit a placeholder image.
- **Video:** clips open in a new tab, never embedded, with `rel="noopener noreferrer"`, a
  real `url`, a guiding `prompt`, and a card headed by the clip's own title.

## Accessibility (full text: `docs/claude/accessibility-and-modals.md`)

- Open and close modals only through `bcOpenModal`/`bcCloseModal`; never just add `.show`.
  `bcOpenModal` stays idempotent per element; the scroll lock lifts on "no visible dialog".
- Every enlargeable image is a button with an `aria-label` and keyboard operation.
- The confidence scale shows its words on the buttons (`1 Lost` to `5 Could teach it`).

## Reference files: read the one that covers your work

| Read before touching | File |
|---|---|
| Git, the gate, CI, the branch rule | `docs/claude/git-and-the-gate.md` |
| Any script or test you have not used this session | `docs/claude/repository-commands.md` |
| The daily schedule, the Midterms unit | `docs/claude/class-schedule-and-midterms.md` |
| The Desk, its page, its rationale, nobody presenting | `docs/claude/the-desk.md` and `.claude/rules/desk-modes.md` |
| The TODAY board, Canvas events and assignments | `docs/claude/today-board-and-canvas.md` |
| Weeks, AP framing, the confidence scale, fabricated reporting | `docs/claude/content-model.md` |
| The module set, briefs, the AI coach | `docs/claude/modules-and-briefs.md` |
| Capture blocks, the Desk capture, the record footer | `docs/claude/capture-and-canvas-record.md` |
| Images, the logo, palette, fonts, light and dark | `docs/claude/design-system.md` |
| Modals, the lightbox, the scroll-lock tests | `docs/claude/accessibility-and-modals.md` |
| Units, topics, the front door, the withheld film title | `docs/claude/units-and-topics.md` |
| Video clips | `docs/claude/video.md` |
| What is not covered or not built yet | `docs/claude/known-gaps.md` |
| Canvas capture contract, in depth | `docs/CANVAS-CAPTURE.md` |
| The TODAY board, in depth | `docs/TODAY-BOARD.md` |

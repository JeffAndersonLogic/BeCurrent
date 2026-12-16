# Modules and Briefs

<!-- Moved word for word from CLAUDE.md on 2026-12-05, the same split BeHistorical made on
2026-10-16. As binding as before. Corrections made at the time of the move are marked
"Corrected 2026-12-05". When a code comment says "see <section> in CLAUDE.md", the
section is here. -->

## The Module Set

The modules are a **toolkit, not a checklist.** A lesson uses the ones it needs.
Sometimes all of them, often two or three. Nothing enforces a count or an order,
because how a lesson is shaped is a teaching decision and the build gate has no
business having an opinion about it.

The eight below are the **week pages'** set (Week 01, `becurrent-week-renderer-v1.js`),
which is still live. The revamp's topic pages use a different, fixed set of seven; see
"The topic page's seven modules" further down.

The eight that exist:

| # | ID | Title | Delivery |
|---|----|-------|----------|
| 01 | `where` | Where in the World | `renderWhere()` |
| 02 | `brief` | The Brief | iframe to the capture wrapper |
| 03 | `background` | Background | jump link `#background` |
| 04 | `coverage` | Coverage Compare | `renderCoverage()` |
| 05 | `sourcecheck` | Source Check | `renderSourceCheck()` |
| 06 | `claims` | Claim & Evidence | `renderClaims()` |
| 07 | `deliberation` | The Deliberation | external link, or a placeholder |
| 08 | `checkpoint` | Checkpoint | `renderCheckpoint()` |

**What the gate does enforce**, because each one fails silently:
- Every module has exactly **one** delivery mode. A module with none is a card a
  student clicks and nothing happens; a module with two is undefined behaviour.
- Every `render:` target resolves to a function that actually exists.
- No module id is defined twice, because the second silently shadows the first.

**What it does not enforce:** how many modules a lesson shows, in what order, or
which ones. Add a ninth if a unit needs one.

## The topic page's seven modules (the revamp, added 2026-12-16)

`docs/revamp/BUILD-PLAN.md` moves every unit into one layout: Course, Unit, Topic (one
class day), seven modules. Phase 1 built the shared parts; only preview pages use them
so far (`preview/`, built by `scripts/build-topics.js`). The live unit pages are
unchanged until each unit's own phase.

| # | ID | Module | Delivery | Holds |
|---|----|--------|----------|-------|
| 01 | `read` | The Read | pop-out | chapters (by index), key terms, the constructed scenario, its questions |
| 02 | `watch` | Watch | pop-out | clips (by index into `openingVideos`), each opening in a new tab, its questions |
| 03 | `delivery` | Content Delivery | jump to `#concepts` | concept cards: `{ title, bullets, image? }`; each opens large, arrow keys between them |
| 04 | `source` | Source Lab | pop-out | chapters, source cards, the source list, its questions |
| 05 | `trace` | Trace It Back | pop-out | Reverse History units: `link: { effect, cause }`, chapters, its questions |
| 06 | `call` | Make the Call | pop-out | chapters, the practice sort, a MagicSchool block, its questions |
| 07 | `checkpoint` | Checkpoint | pop-out | chapters, the closing question, the confidence scale |

**The set is fixed and always drawn in this order**, the way BeHistorical draws its ten.
A module set to `null` is drawn dimmed as "Not used today" and does nothing when
clicked. The renderer (`scripts/lib/topic-page.js`) owns that default; the gate does not
count modules.

**The content shape.** A topic in `scripts/lib/unit-content/<unit>.js` gains two keys
(AI3 in `ai.js` is the worked example):

- `capture`: where answers are saved and how the paste names them, **copied from the
  page the topic replaces**: `prefix` (e.g. `bcv2-video-first-ai-t03-`), `textKey`
  (`text-{slot}`), `sortKey` (`sort-{n}`), `slot` (`ai-q{n}`), `label` (`Question {n}`),
  `sortSlot`, `sortLabel`, `heading`.
- `modules`: an object keyed by the seven ids. Questions are named **by number**
  (`questions: [1, 2]`) so their text, help and response IDs stay in the topic's own
  `questions` list. `resolveTopic()` throws if a question is on no module, on two, or
  does not exist, or if a MagicSchool block carries a link or join code.

**MagicSchool** sits inside the module that uses it as `magicSchool: { steps }`, with
`{name}` and `{starter}` filled from the topic's `magicSchool`. The room link stays in
the Canvas assignment only.

**Gather** reads every `[data-capture]` on the page in module order (each question and
the practice sort) and builds the footer with `bcRecordManifest` from
`assets/js/video-first-record.js`. It never writes the grammar itself. The checkpoint's
confidence prints above `My response:` and goes in the footer's `cf=`.

**What the gate enforces** (`validate.js`, `scripts/test/topic-page.test.js`,
`scripts/test/topic-page-browser.test.js`): every question placed once and gathered, no
duplicate response IDs, the prefix the content names, one delivery mode per module, no
MagicSchool link, the preview reproducing, the modal guards in `becurrent-topic.js`, and a
carry-over test that types on the live AI3 page and finds the answers on the new one.

## Classroom Flow

Week pages show a three-card flow inside `.week-roadmap`: **Get the Story**,
**Interrogate It**,
**Take a Position**. Not enforced, and not required on a page that does not want one.

## Brief Standard

A brief is a reading with questions under it. Five things are required, because
without them a student cannot read it or cannot submit it: an `h1.brief-title`, a
`.brief-body`, a `.check-section`, the `.page-footer-note` that says where work goes,
and the `.gather-section` that is the route to Canvas. Everything else, the support
strip, vocabulary chips, callouts, the BeReady takeaway, how many questions, is a
writing decision.

**The eyebrow labels on the shaded boxes are Cinzel**, and they are the one reviewed
exception to the `--display` size floor. They are set at .86rem with the uppercase
transform dropped, so Cinzel's small capitals do the work: `BeReady: 10-second
takeaway` renders as B and R in full caps with the rest in small caps, and
`The Standard` as a cap-and-small-cap phrase. The rationale and the projector caveat
are at the top of `becurrent-brand.css`. The plain `.section-label` over a numbered
section is not a box and stays `--ui`.

Use the canonical full class names. Abbreviated ones (`.cs`, `.qi`, `.mf`) are
prohibited and `validate.js` rejects them.

### Two flavours

`scripts/lib/week-page.js` renders the week-01 orientation reading.
`scripts/lib/unit-brief-page.js` renders unit topics and adds two things: START
HERE / PUSH FURTHER cards on every question, and a required road-not-taken section.
They are separate files on purpose: week-01 is pinned byte-for-byte by the
reproducibility test, and generalising one renderer to do both risks moving a byte
in a page that is already right.

### The AI coach is optional and currently absent

BeCurrent will use its own MagicSchool bot, one per unit, and it will not be the AP
World bot. Until that bot exists `aiCoachUrl` is empty in every content module, and
the coach code, buttons and output box are all omitted rather than shipped pointing
at another course's room.

Set `aiCoachUrl` and the whole thing returns, including the wrapper's click
interception. `validate.js` enforces the pairing in both directions: a brief that
renders a coach button must have a wrapper that catches it, and **no file may
contain a `joinCode`**, because a join code belongs in one place and is never
pasted across repos.

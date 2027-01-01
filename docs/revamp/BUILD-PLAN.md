# BeCurrent Revamp: Build Plan

Written 2026-12-16, after three rounds of review on the planning mockup
(`docs/revamp/mockup.html`, also kept as a private claude.ai artifact).

**Status (2026-12-17): live.** Jeff: "finish the build and ship it." The new front page
is `index.html` (built by `scripts/build-index.js` from `scripts/lib/front-door.js`), and
News Literacy is live at `news-literacy/`, on the schedule for January 6, 2027. The AI
and Iran conversions are still previews in `preview/` (AI2 to AI5 are mapped; see
"Phase 3: where it stands"). See "Phase 1: what was built",
"Phase 2: what was built", and "The order for spring" for what comes next.

**Update (2027-01-01): the spring opening changed.** Jeff reset the order and the dates:

| Class days | What | Canvas |
|---|---|---|
| Tue Jan 5 | News Literacy 1: the course, and one source analysis | None |
| Thu Jan 7 | News Literacy 2: CBS year in review | None |
| Mon Jan 11, Wed Jan 13 | Social Media 1: the film, half each day | None |
| Fri Jan 15 | Social Media 2: Where the Money Comes From | Yes |
| Wed Jan 20 | Social Media 3: Inside the Algorithm Box | Yes |
| Fri Jan 22 | Social Media 4: The Impact and the Digital Footprint | Yes |
| Tue Jan 26 | Social Media 5: Who Gets to Decide? | Yes |
| Thu Jan 28 | Social Media 6: Study Guide | Yes |
| Mon Feb 1 | Social Media Unit Exam | Exam |

Social Media was written natively (new keys, `bcv2-social-media-s27-tNN-`), so Phase 7's
plan to carry the Brief keys over no longer applies. Where anything below says January 6,
or "News Literacy, then AI", this table wins. The lesson plan with timings is
`docs/lesson-plans/spring-2027-opening.md`.

**AI, next, proposed dates (not on the schedule until Social Media is approved):**

| Class day | AI topic | Notes |
|---|---|---|
| Wed Feb 3 | AI1, the video | Watch only, like the fall |
| Fri Feb 5 | AI2 | MagicSchool room; the fall's AI literacy game |
| Tue Feb 9 | AI3, When AI Gets It Wrong | MagicSchool room |
| Thu Feb 11 | AI4 | MagicSchool room |
| Feb 15 to 19 | Break | |
| Mon Feb 22 | AI5 | MagicSchool room |
| Wed Feb 24 | AI6, study guide | |
| Fri Feb 26 | AI Unit Exam | |

To build it: move AI from the preview maps to a native unit with spring keys
(`bcv2-ai-s27-tNN-`), recheck every source and clip in `ai.js` (they date from November),
add `submit: false` to AI1, and have Jeff make fresh MagicSchool rooms. The room links go in
Canvas only.

## In one paragraph

Every unit moves into one shared layout, the BeHistorical framework in BeCurrent's red
and black: **Course → Unit → Topic (one class day) → seven numbered modules.** The work
is done in seven phases. The first two build the shared parts on a working branch and
put nothing in front of students. The AI unit is then converted first as the pilot,
because it has finished and no class depends on it this week. After that come
Midterms, the spring's first new unit, Iran and Ukraine, and finally Social Media.
Each unit switches over on its own, between units and never mid-topic, at the **same
web addresses** and with the **same saved-answer keys**, so Canvas links keep working
and no student loses work that is already typed.

## Decisions already made (Jeff, 2026-12-16)

| Decision | What it means for the build |
|---|---|
| One layout for every unit | One topic-page renderer and one unit-hub renderer replace the five separate systems |
| Fonts follow BeHistorical | Cinzel for names and titles; **Cormorant Garamond bold capitals, widely spaced** for small headings ("Today in class · Monday, November 23", "Module 03"); Libre Baskerville for reading; Montserrat for buttons and controls. Colours stay red and black |
| Daily headline stays on the front page and the TODAY board | The front door keeps the lead story and the Current Wire ticker, fed by the existing `assets/data/daily-news.js` refresh |
| Content Delivery works the BeHistorical way | **Concept cards** on the topic page, each opening large for the projector, with arrow keys between them. No separate Google Slides or Canva file |
| Questions live inside their modules | Each question keeps its existing number and saved-answer ID |
| One Gather All My Work panel | It replaces the old "File to Canvas" step and uses the existing Canvas record format, unchanged |
| MagicSchool sits inside the module that uses it | The link stays **in Canvas only**, never on the site. A "Build my MagicSchool message" button copies the student's own work to paste into the chat |
| A fixed set of seven modules, always in the same order | Unused modules show dimmed as "Not used today", as BeHistorical does with its ten |
| Watch stays its own module | Clips carry more of the lesson in BeCurrent than in BeHistorical |
| Iran and Ukraine are rebuilt in the new layout | Plus a Reverse History timeline on the unit page and the Trace It Back module |
| The word is **Topic** | "Topic 3", never "Day 3", on every page |
| **Spring starts January 6, 2027** | Phases 1 to 3 are done over winter break; Phase 5's unit is the first students meet in the new layout |
| **Spring opens with News Literacy, then AI** (2026-12-17) | News Literacy is the Phase 5 unit, written natively in the new layout, and it replaces the old Week 01 page. AI follows it |
| **An "Earlier units" shelf** (2026-12-17) | The front page shows this term's units as large cards and every finished unit on a smaller shelf, open for review |

### The seven modules

| # | Module | Holds | Delivered as |
|---|---|---|---|
| 01 | The Read | A short reading, key terms, its questions | Pop-out window |
| 02 | Watch | Usually two clips, each with a guiding question, opening in a new tab | Pop-out window |
| 03 | Content Delivery | The concept cards the teacher projects | Jump to the concept-card section; each card opens large |
| 04 | Source Lab | Original documents and reporting, with Sourcing questions | Pop-out window |
| 05 | Trace It Back | One link of the Reverse History chain | Pop-out window (Reverse History units) |
| 06 | Make the Call | A sort, a judgment or a scenario; MagicSchool when used | Pop-out window |
| 07 | Checkpoint | The closing question and the confidence scale (`1 Lost` to `5 Could teach it`) | Pop-out window |

## Still open (small, and none of them blocks Phase 1)

Settled 2026-12-16: the word is **Topic**, and spring starts **January 6, 2027**.
Settled 2026-12-17: spring opens with **News Literacy, then AI**; News Literacy is built
natively and replaces Week 01; the front page gets an **Earlier units** shelf.

Settled 2026-12-17 (second answer): News Literacy runs the **same number of days as last
semester**, which the fall schedule shows as one (August 10), so it is one topic on
January 6; AI in spring is the **same six topics**, dates pending; the **MagicSchool
message button is approved** and built (see `docs/claude/capture-and-canvas-record.md`).

1. **AI's spring dates.** Proposed 2027-01-01 in the table at the top; Jeff to confirm.
   Settled 2026-12-17: AI's spring run gets **new saved-answer keys** (Jeff deferred the
   call; every student has their own computer, so the risk is small, but new keys make it
   none). Set them when AI's spring pages are built.
2. (Merged into 1.)
3. **Watch for News Literacy.** Settled 2027-01-01: Topic 2 is the CBS year in review.
4. **Unit numbering on the front page.** The cards show short codes (NL, AI, MT, IR, UA,
   SM), not "Unit 1, 2, 3", because the spring order is new. Say if numbers are wanted.

## The rules every phase keeps

These come from `CLAUDE.md` and `docs/claude/`. The revamp changes none of them.

- **Nothing leaves the device.** No `fetch()`, form action or `XMLHttpRequest` on a
  student page. Work reaches the teacher only by the student's paste into Canvas.
- **One writer of the record grammar:** `scripts/lib/canvas-record-block.js`. The new
  Gather panel requires it; it never copies it.
- **Same keys, same IDs.** Saved answers live under the existing prefixes
  (`bcv2-video-first-<lesson>-` for AI and Midterms, `bcv2-iran-<topic>-`,
  `bcv2-ukraine-<topic>-`, `becurrent-brief-<key>` for Social Media briefs). The new
  renderer reads the prefix and response IDs from the content file and never invents new ones.
- **Same addresses.** Canvas assignments already link to `ai/block-02.html`,
  `iran/topic-05-nuclear.html` and so on. New pages are written to the same file paths.
- **Generated files are never hand-edited.** Every new page comes from a content file
  through a builder with a `--check` mode, and the check runs in `npm test`.
- **Nobody speaks to the room, no minute counts, no fabricated reporting, no AP framing,
  the Social Media film is never named, and Midterms never uses Crash Course Government.**
- **Modals open and close only through `bcOpenModal` / `bcCloseModal`.**
- **No pull requests.** Work on a branch, wait for Validate to pass, fast-forward `main`.
  What is on `main` is what students have.
- **The gate stays "hard on plumbing, silent on pedagogy."** The seven-module layout is
  built into the renderer as its default, the way BeHistorical builds its ten.
  `validate.js` does **not** start enforcing a module count. It does enforce the plumbing
  that comes with the new layout (see Phase 1).

---

## Phase 1: The shared foundation

**Students see:** nothing. All of it stays on a working branch.

1. **Self-host Cormorant Garamond 700.** Add the `woff2` file and its OFL licence to
   `assets/fonts/`, beside Cinzel. Add a `--label` token to
   `assets/css/becurrent-brand.css` (the only file that defines tokens). Colours do not
   change, so the contrast table needs no rerun.
2. **One content shape for a topic.** Each topic in `scripts/lib/unit-content/<unit>.js`
   gains a `modules` object keyed by the seven fixed ids: `read`, `watch`, `delivery`,
   `source`, `trace`, `call`, `checkpoint`. Each module carries its own questions, with
   their existing response IDs, and an optional `magicSchool` block (name, starter word,
   steps; never a link or join code). `delivery` holds the concept cards: a title, short
   bullet points and an optional credited image. Write the shape down in
   `docs/claude/modules-and-briefs.md`, replacing the old eight-module table.
3. **One topic-page renderer**, `scripts/lib/topic-page.js`, with one stylesheet,
   `assets/css/becurrent-topic.css`, and one browser script,
   `assets/js/becurrent-topic.js`. The page has the same parts as the mockup:
   - the header with today's question
   - learning targets and success criteria
   - the classroom flow
   - the seven module cards
   - the concept cards and their projector view
   - the Save Your Work panel
4. **One unit-hub renderer**, `scripts/lib/unit-hub-page.js`. It draws the unit question,
   the path of class days, the topic cards with their seven-module strip, and the
   toolbox (study guide, key terms, missed a day?). Units with
   `meta.renderer: 'reverse-history'` also get the timeline and the running chain.
5. **The Gather panel** collects every question on the page, in module order, through
   the shared record block. The concept cards and the MagicSchool message builder are
   not capture channels and gather nothing.
6. **New checks in the gate** (plumbing only):
   - every question on a topic page appears in Gather, with no response ID used twice
   - the page reads the storage prefix that the content file names
   - each of the seven modules has exactly one delivery mode
   - no MagicSchool link or `joinCode` appears in any file
   - the new builder's `--check` reproduces its pages
   - the Cormorant font file exists and is the only new face
7. **New browser test**, added to `SUITES` in `scripts/run-tests.js`. It opens every
   module, types an answer, reloads and finds it there, then gathers and parses the paste
   with the real parser with no false `EDITED`. It also checks:
   - the projector arrows move between concept cards
   - modal focus and the scroll lock work
   - a dimmed module does nothing when clicked
   - the page fits a 400px phone screen

   It also runs a **carry-over test**: seed a browser with answers in the old format
   under the old keys, open the new page, and check that every answer is there.

**Done when:** `npm run test:all -- --strict` passes on the branch with a sample topic
built from AI3's content, viewable only through `node scripts/serve-local.js`.

### Phase 1: what was built (2026-12-16)

- `assets/fonts/cormorant-garamond-latin-700-normal.woff2` and its OFL licence; the
  `--label` token in `becurrent-brand.css`. `validate.js` now fails on any fifth face.
- AI3 in `ai.js` carries `capture` and `modules` (the worked example, with five concept
  cards drawn only from AI3's own reviewed chapters). The live AI3 page ignores them.
- `scripts/lib/topic-page.js`, `scripts/lib/unit-hub-page.js`,
  `assets/css/becurrent-topic.css`, `assets/js/becurrent-topic.js`.
- `scripts/build-topics.js` (`npm run build:topics`, `--check`) writes `preview/`: the
  AI3 topic page, an AI hub, and an Iran hub with the Reverse History timeline. The
  timeline uses only years already in Iran's content (topic subtitles); topics without
  one show "No single date".
- Gate: the preview pages are student pages to `validate.js` (no capture but Canvas, no
  AP framing, links resolve, wordmark sizes); the topic script's modal guards and its use
  of the shared record grammar are asserted; `becurrent-topic.css` is held to the token rules.
- Tests: `scripts/test/topic-page.test.js` (offline) and
  `scripts/test/topic-page-browser.test.js` (browser, with the carry-over test).

To look at it: `node scripts/serve-local.js`, then open `http://127.0.0.1:8765/preview/`.

## Phase 2: The front door and the hubs

**Students see:** the new front page and unit pages, once Jeff approves them. Topic
pages are unchanged until each unit's own phase.

1. Rebuild `scripts/lib/publication-home.html` (built by `npm run build:index`) to match
   the mockup:
   - today's topic and today's path
   - the daily headline band and the Current Wire ticker
   - one card per unit, plus a "next unit" placeholder
   - the Course → Unit → Topic → Modules strip

   The headline keeps coming from `daily-news.js`. No photo is shown unless the story has
   one or a captioned file photo.
2. The TODAY board keeps running the headline. Only its label font changes.
3. Every unit gets the new hub page at its existing `index.html` address. Topic cards
   link to the unit's current topic pages until that unit converts.

**Done when:** Jeff has looked at the branch preview and said go. Then fast-forward `main`.

### Phase 2: what was built (2026-12-17)

The front page, first as a preview, then live as `index.html` the same day (Jeff:
"ship it"). Built by `npm run build:index` from
`scripts/lib/front-door.js`, with the unit shelves in `scripts/lib/front-door-content.js`.

- **Today in class** comes from `assets/data/announcements-schedule.js` in the browser
  (`assets/js/becurrent-home.js`), on the school's date: the day's topic title, its note,
  and its agenda as the path, with Lunch drawn before the first after-lunch step. A day
  with no class says so and names the next scheduled class; past the end of the
  schedule it says no class is scheduled. Nothing is guessed.
- **The headline band and the Current Wire** use the existing `daily-news-hydrate.js`
  hooks, so the photo rules stay in one place. The headline is a sentence, so it is set
  in Libre Baskerville, not Cinzel.
- **Units:** News Literacy (up first this spring) and AI (up next) as large cards; Midterms,
  Iran, Ukraine and Social Media on the Earlier units shelf. News Literacy's card opens
  the current Week 01 page until its native unit exists.
- Tested: the offline test checks every unit card opens a page that exists; the browser
  test sets the clock to a class day, a day without class and a day past the schedule.

**Still to do in Phase 2:** the unit hubs for Midterms and Social Media (the hub must
strip the `<em>` in Social Media's titles first). Iran's and Ukraine's `index.html` *is*
their Topic 1, so their hubs cannot take over `index.html` until Phase 6; until then the
hub needs its own address. The front door swap is done (2026-12-17): `build-index.js`
renders `front-door.js`, `daily-news-refresh.test.js` pins `index.html` to it, and
`publication-home.html` is gone (`publication-home.css` stays: `briefs/index.html` uses it).

## The order for spring (2026-12-17)

News Literacy comes first, so the phases now run in this order. The phase numbers below
are kept so earlier notes still point at the right section.

1. **Phase 2**, the front door (preview built), then Jeff's go.
2. **Phase 5**, News Literacy written natively, before January 6.
3. **Phase 3**, AI, re-dated for spring, before AI's first day.
4. **Phase 4**, Midterms.
5. **Phase 6**, Iran and Ukraine.
6. **Phase 7**, Social Media, then the tidy-up.

## Phase 3: Pilot, the AI unit

**Why AI first:** its content is the richest and the most recent, it already uses one
content file (`ai.js`), and with the semester finished no class is mid-unit in it.
Students reviewing later still find their answers, because the keys
(`bcv2-video-first-ai-tNN-`) and the addresses (`ai/block-NN.html`) stay the same.

1. Map each AI topic's existing chapters, clips, sources, sorts and eight questions
   into the seven modules. The mockup's AI3 is the worked example:
   - Questions 1–2 in The Read
   - Question 6 in Watch
   - Questions 3, 4 and 7 in Source Lab
   - Question 5 in Make the Call, with the Bureau of Suspicious Answers
   - Question 8 in Checkpoint
2. Turn each topic's teaching sequence into concept cards. The teacher projector pages
   in `teacher/` read the same cards, so a lesson is written once.
3. Lesson plans, Canvas events and the TODAY board keep reading `ai.js`. Rebuild them
   with their own builders.
4. Retire `ai-renderer.js` and `assets/css/ai-midnight-ember.css` once nothing uses them.

**Done when:** all six AI topics pass the full gate, Jeff has clicked through them on the
branch preview, and an old AI answer carried over in the browser test.

### Phase 3: where it stands (2026-12-17)

Jeff: "Start on the AI unit conversion next." Still preview only, at `preview/ai/`.

- **All four investigation topics are mapped:** AI2, AI3, AI4 and AI5 carry `capture`
  and `modules` in `ai.js`, with the live pages' keys (so the browser test proves every
  old answer carries over). The live `ai/block-NN.html` pages ignore both.
  - **AI2** (chatbot game): Read is the briefing before MagicSchool (no questions);
    Watch is the optional NOVA review; Source Lab is "check it outside the chatbot";
    Make the Call holds the game, Questions 1 to 7 in three stages that follow the
    rounds; Checkpoint is Question 8.
  - **AI4** (jobs and Boone County): Read is Round 1 and starts the chat (Questions 1
    to 3, the glossary, the constructed workplace message); Watch is the full Be Smart
    video with its chapter guide; Source Lab is Rounds 2 and 3 with both evidence desks
    (Questions 4 to 7); Make the Call is the optional sample-workflow sort and the
    extensions; Checkpoint is Question 8.
  - **AI5** (who makes the rules): Read is Question 1 and the optional sort; Watch is
    the ABC clip; Source Lab is Indiana's label and the December 2025 order (Questions 2
    to 4); Make the Call is the escape room (Questions 5 to 7); Checkpoint is Question 8.
  - Concept cards for each were written only from that topic's own reviewed chapters.
- **The renderer grew to fit them, without special cases:** stages (a lead line, a
  reading, a desk or the MagicSchool block, then the questions it leads to), part of a
  chapter, boxes that show a topic field's own words, evidence desks with the comparison
  table, the optional review clip and a video chapter guide, optional and
  sample-workflow sorts (filed only if tried, as on the live pages), MagicSchool help
  folded under the steps, and `port: []` for a bot that needs no answers pasted in.
- **Not done yet, and why:**
  - **AI1 (film day) and AI6 (study guide)** are `days`, not topics: they have no eight
    questions to map. The plan is to keep them as their own pages, linked from the AI
    hub. Waiting on Jeff.
  - **Spring dates.** The previews still show the fall dates, and AI2's text says the
    film was "November 17". Those change when the spring dates arrive, along with the new
    saved-answer keys.
  - Teacher projector pages, lesson plans and Canvas events still read the live pages;
    `ai-renderer.js` stays until the unit goes live.

### The look, redone (2026-12-18)

Jeff: "I want the look and structure to more closely resemble the model feel of
BeHistorical ... intricate details that set this apart." His choices: gradients from
the brand's own red, black and paper; the topic page and the unit hub; arrows between
modules, a title card with quick buttons, video cards with stills; a newsroom theme.

- **One renderer, so every topic-layout page changed at once:** News Literacy (live once
  this reaches `main`), the AI previews, and the hubs. The front door is untouched.
- **Topic page, top to bottom:** a sticky header with the answer count; a title card
  with the nameplate, the question as a pull quote and quick buttons (Start the lesson,
  Modules, Concept cards, Videos, File my work); dark banners opening "Today's path"
  (three moves, no minute counts), "Targets and criteria" (numbered, two cards) and
  "Seven modules" (dark tiles with line art and a progress meter); the concept cards on
  a dark band with The Read's key terms picked out; "The filing desk"; a dark footer.
- **Module windows:** dark header with "No. 0N" and a red reading-progress line, the
  module summary as a callout, numbered question cards with a ruled answer box, a word
  count and "Saved on this device", and Previous / Next plus numbered dots at the
  bottom (side arrows on wide screens, arrow keys when not typing).
- **Video cards** show the clip's own still, saved locally in `assets/images/clips/`
  and credited (`thumb` in the topic's `openingVideos` and `clip`).
- Nothing about saving, keys, Gather or the Canvas record changed; the browser test
  proves it, and now also covers the module stepping, focus return and the meters.
  The rules behind the look are in `docs/claude/design-system.md`.

## Phase 4: Midterms

Same steps as AI, on `midterms.js` (keys `bcv2-video-first-wp-tNN-`). Keep Topic 1's
storage and response IDs, never prefill election results, and keep the special pages
(the ballot, election day, the results day) working. They are Make the Call or Source
Lab material in the new layout. Retire the Midterms-only renderers as they empty.

## Phase 5: The spring's first unit, built natively: News Literacy

The first unit written straight into the new content shape, starting January 6. It
replaces the old Week 01 page; Week 01's learning targets, five questions, clips and
claims map onto the seven modules. Week 01's own pages stay where they are (and stay
pinned by their reproducibility test) until News Literacy's pages replace the link.

**Built 2026-12-17 as a preview** (`preview/news-literacy/`): one topic, "How to Read the
News", dated January 6, from `scripts/lib/topic-content/news-literacy.js`. That folder,
not `unit-content/`, holds units written natively for the new layout, because
`build-units.js` builds live pages from every file in `unit-content/`. Eight questions
across The Read, Source Lab, Make the Call and Checkpoint, the fact, claim or opinion sort,
five concept cards; Watch and Trace It Back dimmed. New keys (`bcv2-news-literacy-t01-`).
**Live 2026-12-17** at `news-literacy/` (hub and `topic-01.html`), linked from the front
door, and on the schedule for January 6 (`assets/data/announcements-schedule.js`; days
after the fall calendar are written there by hand and `build-ai.js` keeps them).
Still open: a Watch clip (Jeff is sending a link) and the Canvas Text Entry assignment
for January 6, which Jeff creates in Canvas. This is the real test that
the layout fits a fresh lesson, not just a converted one. Its dates go into
`assets/data/announcements-schedule.js` as usual, with Lead Mode Desk days set there in
advance.

## Phase 6: Iran and Ukraine (Reverse History)

1. **Iran** already has a content file (`iran.js`) with all 30 canonical questions. Its
   narrative pages are hand-built, and `build-units.js` deliberately refuses to overwrite
   them. That guard comes out only in this phase, once the new pages reproduce every
   question in the same `data-group` order and the carry-over test passes on the
   `bcv2-iran-<topic>-` keys. Each topic's Trace It Back module walks one link of the
   chain, and the hub gets the timeline (teaching order down, history across).
2. **Ukraine has no content file yet.** This is the largest single job in the plan:
   write `scripts/lib/unit-content/ukraine.js` by carrying the hand-built pages' text,
   clips, sources and questions across, word for word where students have already
   answered. Then build it like Iran, keeping the `bcv2-ukraine-<topic>-` keys.
3. Lead Mode stays on Iran's nuclear-bargain and final-synthesis days.

## Phase 7: Social Media, then tidy up

1. **Social Media** answers save through the Brief's capture block
   (`becurrent-brief-<key>`), inside an iframe. Converting it means the topic page takes
   over the Brief's questions under the same keys. **Topic 2's film is never named**
   anywhere a student can read it.
2. Remove the per-unit stylesheets and scripts that nothing loads any more. The gate's
   dead-link and reproducibility checks confirm nothing still points at them.
3. Update `CLAUDE.md` and `docs/claude/` (design system, modules and briefs, units and
   topics, known gaps) so the next session finds the new layout described, not the old one.

---

## How each unit switches over without losing work

1. Build and test it on the branch. The old pages stay live on `main` throughout.
2. Switch between units or over a break, never while that unit is being taught.
3. Before switching, the carry-over test proves that an answer typed in the old page
   appears in the new page in the same browser.
4. Fast-forward `main`. The addresses are unchanged, so Canvas links need no edits.
5. If anything looks wrong, revert that one commit on `main`. The old pages come back
   and the saved answers are still in the browser, because the keys never changed.

## What Jeff does

- Answer the open questions above, News Literacy's dates most of all.
- Look at each branch preview before it goes live. A short click-through is enough;
  the tests cover the plumbing.
- Nothing changes in Canvas: same addresses, same paste format, MagicSchool links still
  in the assignments.

## Rough size of each phase

| Phase | Size | Risk to student work |
|---|---|---|
| 1 Foundation | Large | None: not live |
| 2 Front door and hubs | Medium | None: no capture on these pages |
| 3 AI pilot | Medium | Low: unit finished, keys kept |
| 4 Midterms | Medium | Low: unit finished, keys kept |
| 5 First spring unit | Medium | None: new keys from day one |
| 6 Iran and Ukraine | Large (Ukraine content file is most of it) | Medium: hand-built pages, so the carry-over test matters most here |
| 7 Social Media and tidy-up | Medium | Medium: iframe Briefs to topic page |

Spring starts January 6, 2027 with News Literacy, so Phase 2 and Phase 5 come first over
winter break, and News Literacy is the first unit students meet in the new layout.

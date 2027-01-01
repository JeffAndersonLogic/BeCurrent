# Units and Topics

<!-- Moved word for word from CLAUDE.md on 2026-12-05, the same split BeHistorical made on
2026-10-16. As binding as before. Corrections made at the time of the move are marked
"Corrected 2026-12-05". When a code comment says "see <section> in CLAUDE.md", the
section is here. -->

> **Status 2027-01-01.** Spring runs **News Literacy** (January 5 and 7), **Social Media**
> (January 11 to 28, exam February 1), then **AI** (from February 3). The first two are
> written natively in `scripts/lib/topic-content/` and built by `scripts/build-topics.js`.
> What a native unit can now say, all of it in the content file:
>
> - `submit: false` on a topic: a watch-only day. No questions, no Gather button, no
>   progress line, no Canvas assignment. The build fails if it carries questions.
> - `dates: [...]`: one topic taught over several class days (the two film days).
> - `desks` on a topic: source passages for the Source Lab without a MagicSchool case.
> - `meta.exam`: the exam date, drawn on the unit's path.
> - `meta.keep`: older pages in the same folder that the builder must leave alone. Social
>   Media keeps its four fall Briefs and the fall study guide, which the finals study guide
>   and Previous Briefs still link. `build-units.js` no longer writes that unit's
>   `index.html`; it still builds the Briefs from `unit-content/social-media.js`.
> - The TODAY board takes a native day's targets from the unit by the day's `href`, and
>   `topic-page.test.js` fails if the schedule and the unit disagree about a date.
> - Canvas: `build-canvas-events.js` writes `docs/canvas/<unit>-spring-canvas.html`, every
>   event and assignment in teaching order.
>
> The fall topic "How a Lie Travels" was dropped from the spring unit (Jeff, 2027-01-01).
> The film is **Topic 1** in spring (it was Topic 2 in the fall) and is still never named.
>
> **Status 2026-12-17.** The front door is now `scripts/lib/front-door.js` (built by
> `scripts/build-index.js`): today's class from the schedule, the headline, then
> **This spring** (News Literacy, then AI) and **Earlier units** (Midterms, Iran, Ukraine,
> Social Media), in `scripts/lib/front-door-content.js`. **News Literacy** is now its own
> unit, `news-literacy/`, one topic on January 6, 2027, written natively in the topic
> layout from `scripts/lib/topic-content/news-literacy.js` and built by
> `scripts/build-topics.js`. It replaced Week 01 on the front door; `week-01/` stays
> where it is, unlinked from the front door. `validate.js` fails if a topic-content unit
> is not linked from the front door. **AI** is being converted (Phase 3): AI2 to AI5
> carry module maps in `ai.js` and build only to `preview/ai/`; the live `ai/` pages are
> unchanged until AI's spring dates and new keys arrive (`docs/revamp/BUILD-PLAN.md`).
>
> **Status 2026-12-05.** Built and on the front door: News Literacy (week 01), Social
> Media, Iran at War (Reverse History, `iran.js`), The War in Ukraine (bespoke pages in
> `ukraine/`, no content module), Midterms (civics, `midterms.js`) and The Machine in the
> Room (AI, `ai.js`, the current investigation). `finals/` holds the finals study guide (source: `scripts/lib/final-study-guide.js`, written by `npm run build:ai`). Its optional MagicSchool chatbot, the Final Review Desk, comes from `scripts/lib/final-review-desk.js`, which writes `docs/finals/`; the room link lives in Canvas only.
> Immigration, once a planned card, is not built and not on the front door. Since the
> 2026-10-18 schedule, a topic fills the before-lunch unit time rather than "the unit half
> of one 90-minute block".

## Units and Topics

A **unit** is a theme that runs several topics. A **topic** is one lesson, which in
this course fills the unit half of one 90-minute block. Content lives in
`scripts/lib/unit-content/<unit>.js`, and `scripts/build-units.js` emits:

```
<unit>/index.html                       the map of the whole arc
<unit>/topic-NN-brief-<slug>.html       a Brief, only for topics that carry one
<unit>/topic-NN-brief-<slug>-capture.html
```

Iran uses `meta.renderer: 'reverse-history'`. Its narrative pages are deliberately
bespoke rather than generated Briefs, so `scripts/build-units.js` validates their
existence and refuses to overwrite them. `scripts/build-iran.js` generates the
shared browser layer and homepage progress data, and verifies that every page's
`data-group` sequence matches the 30 canonical questions in
`scripts/lib/unit-content/iran.js`. Lesson plans, the TODAY board and Canvas still
consume that same content module.

**The word is "topic", not "block", and the distinction is load-bearing.** A block
is a unit of *time*, the 90-minute meeting the Desk and the unit split between them.
A topic is a unit of *content*. Calling both of them blocks is what made
"the second half of the block" and "Block 2" mean two unrelated things in the same
sentence. `topic` is the field name, `Topic N` is the label, and
`topic-NN-brief-<slug>.html` is the filename.

**Every topic carries an `overview`, three `learningTargets`, and three
`successCriteria`**, in the same `{ skill, target }` and `{ skill, criteria }` shape
week content uses. They are the source of truth for three surfaces: the unit page's
folded plan, the generated lesson plan in `docs/lesson-plans/`, and the TODAY board.
Nothing downstream retypes them, so a target edited here reaches all three by
rebuilding.

**Not every topic has a Brief, and that is the point.** Social Media Topic 1 is a
slide deck and a paper trace, Topic 2 is a film. A topic with no `sections` gets no
Brief, and its card on the unit page says "Done on paper in class. Nothing to open
here." rather than showing a dead link.

The unit page is a **map, not a lesson container**. It puts the terminal question at
the top, because the Topic 1 script announces it on day one and returns to it two
weeks later, and a student chewing on it for two weeks argues better than one who
meets it cold. Targets and criteria sit folded inside each topic card for the same
reason: a student hunting for the topic they missed should not have to scroll past
thirty "I can" statements to find it.

### The front door is its own builder

`scripts/build-index.js` emits `index.html`, because it is the one page that must
know about both units and weeks. (Since 2026-12-17 it renders `scripts/lib/front-door.js`;
the unit cards come from `scripts/lib/front-door-content.js`.) Generating it from inside `build-weeks.js` meant it
could not see a unit, so the first unit page shipped orphaned and reachable only by
typing the URL. `validate.js` now fails if a unit page is not linked from the front
door.

### Do not name the film

Topic 2's title is deliberately vague, and this is load-bearing. From the Topic 1
teaching script: *"the second they know the title, half the room looks it up, reads
that it's a documentary about social media being bad, and walks into [Topic] 2 already
knowing what they're supposed to conclude. The withholding is what keeps [Topic] 2 from
becoming another warning."* The script says "block" throughout, because it predates
this rename; the brackets are here so the quotation stays honest. A unit page that
listed the title would undo all of it on day one.

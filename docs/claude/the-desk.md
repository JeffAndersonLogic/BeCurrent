# The Desk

<!-- Moved word for word from CLAUDE.md on 2026-12-05, the same split BeHistorical made on
2026-10-16. As binding as before. Corrections made at the time of the move are marked
"Corrected 2026-12-05". When a code comment says "see <section> in CLAUDE.md", the
section is here. -->

> **Corrected 2026-12-05. What is current, in order of authority:**
> 1. **Timing:** the standing schedule of 2026-10-18 (`class-schedule-and-midterms.md`):
>    unit instruction before lunch, then CNN10 and daily news after lunch. The live
>    schedule in `assets/data/announcements-schedule.js` still reads that way in December.
>    Where this file says the Desk is the "first half" of the block, read "the news half".
> 2. **The protocol:** The Lead + Your Pick, adopted 2026-08-26, with Full Desk and Lead
>    Mode days as set out in `.claude/rules/desk-modes.md`. The retired Local /
>    National-or-International lane model is described below only where marked as history.
> 3. **Everything else in this file** (no headline on the Desk, nobody speaks to the room,
>    what the page does not show, the rationale living in the lesson plan) is unchanged.

## The Block Has Two Halves

**This is the shape of the course, and every other decision follows from it.** One
class meeting is a 90-minute block, and it runs in two halves:

| | The Desk | The Unit |
|---|---|---|
| when | **every** class, after lunch since 2026-10-18 | before lunch, for weeks at a time |
| what | today's news: The Lead plus Your Pick | one theme, traced backwards |
| built as | a **protocol**, one generated page | **content**, one module per unit |
| lives in | `scripts/lib/desk-content.js` → `daily/` | `scripts/lib/unit-content/` → `<unit>/` |

**The two halves are built differently on purpose, and confusing them is the
failure mode to avoid.** There are about 180 class periods in a year. Nobody
authors 180 daily pages, and a teacher three days behind on authoring has a dead
link in front of thirty students. So the daily half says nothing that expires:
the Desk carries the routine, the two lanes, the source buttons and the filing
form, and what changes daily is what the students bring to it.

That is also why **the Desk has no headline on it, ever.** See "Do not fabricate
reporting" below. A page generated once and served every class period for a year
cannot carry an example story: written in August it is fabricated, and by October
it is stale, on the one page this course opens every single day. `validate.js`
checks the Desk is linked from the front door and that its lanes, sources and
capture boxes are intact, because an orphaned Desk still builds and still
validates.

**Nothing else may retype the Desk's facts.** The TODAY board and the Canvas News
Log read `desk-content.js`. (Corrected 2026-12-05: the front door is now a locked
publication template whose headlines hydrate from `assets/data/daily-news.js`; it must
not restate the Desk's routine either. Since 2026-12-17 that template is
`scripts/lib/front-door.js`, built by `scripts/build-index.js`; it replaced
`scripts/lib/publication-home.html`.) `index.html` used to state
"First 25 minutes" and "four beats" as literals, and when the routine grew a step
and the four rotating beats became two fixed lanes it went on advertising the old
shape with every check green.

**No minute counts on any student-facing surface.** Not the front door cards, not the
Desk's dateline, not the TODAY board. The Desk takes the news part of the day and is
allowed to run long, so a number printed at students is a promise the room does not
keep. The per-step timings stay in `desk.routine` and reach
`docs/lesson-plans/the-desk.md`, which is where a substitute needs them.

### The five steps, The Lead and Your Pick

> **Corrected 2026-12-05.** This section described the Local / National-or-International
> lanes, which The Lead + Your Pick replaced on 2026-08-26. It now describes what
> `scripts/lib/desk-content.js` actually holds. Full Desk and Lead Mode days are in
> `.claude/rules/desk-modes.md`.

The routine is **Know the Lead, Choose Your Pick, File Both, Make One Judgment and
Copy My Desk**. The per-step minutes live in `desk.routine` and reach the lesson plan,
never a student-facing surface. On a Full Desk day every student files two stories:

- **The Lead**, one teacher-selected story the whole room shares. Its source facts are
  supplied, so it builds common knowledge without asking every student to hunt.
- **Your Pick**, a story the student chooses. They look up its three source facts
  (outlet, publication date, link). At least one Your Pick per two-week News Log should
  be local, rather than forcing a local story every class period.

For each story they write short answers to two questions: what happened, and why it
matters. On a scheduled Lead Mode day Your Pick is removed and only The Lead is filed.
Internal ids are still `local` and `world` for backwards compatibility; do not rename
them casually.

The source buttons are grouped **Start here / Local / National or International**, so a
student scanning for Your Pick can find a local story without being forced into one.

**The split between the facts and the questions is the design.** The facts are
lookups, so they are answerable by every student in the room on every day, and
they are exactly the sourcing habit the course is about. Only the questions ask
for sentences, and two sentences is the cap.

**History: the four rotating beats are retired, and so are the two fixed lanes that
replaced them.** Local, National, International and a
rotating Choice used to be lanes a student was assigned to for a week. The reason
they are gone is coverage per student rather than per room: under the rotation a
student could go three weeks without reading a local story, so the room had four
kinds of story on it every day but no individual student did. Two lanes a day
needs nothing tracked. The Choice beat's question survives as the Push Further
tier on the second question, where every student meets it daily instead of a
quarter of the room meeting it one week in four. The two fixed lanes then gave way to
The Lead + Your Pick on 2026-08-26, which keeps local news in the habit (one local Your
Pick per News Log) without making every student hunt for a local story every day.

### Nobody speaks to the room

**This is a hard constraint, set by the teacher, on the basis of this room's IEP
and 504 load. It is not a preference and it does not get revisited by a future
edit.** No student presents, reports out, shares out, or is called on. Ever.

An earlier Desk ran an oral board and it is gone. The replacement is deliberately
not "write more instead", because several of the same students are limited in
written output and that trade just swaps one barrier for another. The daily unit
of work is two **short filings** rather than an essay: three facts you look up and
two sentences you write, per story, filed privately, and filable by typing, by
dictation, or on a paper card. The teacher does all the talking, reading three or
four filings aloud with **names removed**.

Three properties hold it up, and breaking any one puts the barrier back:

1. A filing is never shown with a name unless that student asks.
2. The teacher voices the discussion, daily. An expert think-aloud is worth more
   to a struggling reader than a peer summary, and it is the failure-tolerant
   mode on a bad day.
3. Everyone files. Not volunteers, not a rotation of four.

**It is enforced, and it is not announced.** An earlier Desk printed a promise to
students that they would never present. That is gone: saying it out loud turns an
ordinary absence into a special accommodation and points at exactly the students
it was meant to protect. Nobody presenting is simply how the class runs.

`validate.js` enforces the constraint instead, because it is the textbook silent
regression: an oral step reads as a sensible edit to anyone who was not in the
conversation, breaks nothing technically, and is discovered by a student being
asked to present. The gate fails if a routine step, a lane question, a story
question and either of its tiers, a house rule, the deck, or the daily
accountability line uses presenting language.

### What the student page does not show

**The routine, the house rules and the ways-to-file box are not on the Desk page.**
The page is three things a student acts on: find a story, file it, copy the log. The four timed steps
are what the teacher runs rather than what the student does with their hands, and
the house rules are how the class works rather than work to be done.

Both still generate. The routine goes to the TODAY board's Desk slide, both go to
`docs/lesson-plans/the-desk.md`, and `validate.js` runs the presenting-language
check over both. **So `desk.routine` and `desk.rules` have no reader on the student
page and must not be deleted from the content module**: a field with no reader
*there* is not a field with no reader.

One line from the deleted rules card did need to survive and moved into the gather
panel: that a student's work lives in this browser only until they copy it into
Canvas. That is not a rule about how the class runs, it is the reason the last step
exists.

**`story.ways` is off the page too, and it is not about submission.** Those are the
accommodations, typing or dictation or a paper card. The box read as a menu of
submission routes, which it never was: submission is Canvas and only Canvas. It still
generates into the lesson plan, because a substitute and a 504 meeting are exactly who
need to know that dictation is normal here rather than a favour.

### The Desk's rationale is not on the Desk

Every `why` and every `note` in `desk-content.js` is teacher rationale, and the
student page **does not print it**. It used to, and that was most of the page's
length and none of its use to a student trying to file two stories in twelve
minutes.

Deleting the reasoning would have been the wrong fix, because it is exactly what a
substitute folder, a department binder and a 504 meeting are asking for. It is
generated into `docs/lesson-plans/the-desk.md` by `build-lesson-plans.js`, from the
same module the page comes out of, so the plan cannot describe a Desk the students
are not being shown. **Do not move a `why` onto the page, and do not delete one
because the page does not use it.**

**The units are the spine.** (Corrected 2026-12-05: the front door is no longer built
from a `SPINE` list in `scripts/build-index.js`. Since 2026-10-20 that script copies the
locked publication template, so a new unit reaches the front door by editing it.
Since 2026-12-17 that is the unit shelves in `scripts/lib/front-door-content.js`. The built investigations are listed in
`units-and-topics.md`.)

**The orientation week is the method**, not a third content type. Week 01 teaches
the five questions that the Desk then asks every day and every unit reuses.

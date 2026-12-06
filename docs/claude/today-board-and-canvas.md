# The TODAY Board and Canvas

<!-- Moved word for word from CLAUDE.md on 2026-12-05, the same split BeHistorical made on
2026-10-16. As binding as before. Corrections made at the time of the move are marked
"Corrected 2026-12-05". When a code comment says "see <section> in CLAUDE.md", the
section is here. -->

## The TODAY Board

`announcements.html` is the projector surface, the counterpart of BeHistorical's
Today board. Read `docs/TODAY-BOARD.md` before touching it.

**The board is generated, and that is the whole point.** It is the most projected
surface in the course, and a board typed by hand is a second copy of the
curriculum with nothing able to say when the two disagree. Both surfaces look
right on their own; the failure is discovered by a student who worked to the
target on the screen and was assessed against a different one. So every target
and criterion on it is lifted out of a unit content module, and `--check` is in
the offline suite.

You edit `assets/data/announcements-schedule.js`, which is a list of dates and
topic codes. A code is a unit's `meta.code` plus the topic number, so Social Media
Topic 3 is `SM3`. **Two units sharing a code is fatal at build time** rather than
a warning, because the second would silently win and project one unit's targets
under another's name; `validate.js` catches the other half, a unit with no code.

**Homework is the one thing you write.** The course data has none, and a generator
that invented an assignment would be inventing work.

**The Desk panel is standing, not per day**, built from `desk-content.js` because
the Desk opens all 180 class periods. Like the Desk page it carries no story, for
the reason under "Do not fabricate reporting": a page generated once and projected
all year cannot hold a headline that was written in August.

**The board is checked for orphaning**, the same way the Desk and the unit pages
are. It sits at the repo root and nothing else links down into it, so a front door
that drops the link leaves a board that still builds and still validates and can
only be found by typing the URL.

## Canvas

### Two flavours, one set of tables

`build-canvas-events.js` writes `<unit>-calendar-events.md` and
`<unit>-calendar-events.html`. Neither builds a table of its own: `eventTable()`
builds each one once and both flavours render the same string, because two builders
would mean the code fence and the copy button could hand you two different events
with nothing able to say which was right. `scripts/test/canvas-events.test.js`
asserts they stay byte-identical.

The HTML is the one to actually use: a preview of each event, the raw markup in a
textarea, and a copy button. It is deliberately **self-contained**, no stylesheet
link, no webfont, no third-party script, palette inlined as literals, because it
gets opened as a bare file on a desktop or a classroom machine that has never seen
this repo. The textarea is not decoration: `navigator.clipboard` needs a secure
context and this file is opened over `file://` as often as not, so the button is
the convenience and selecting the field is the path that always works.

Two things the preview must never do, both of which make it lie about what gets
pasted: restyle the row labels (`BeCurrent Link` is mixed case in the markup, and
`text-transform:uppercase` renders it `BECURRENT LINK`), or set the table in the
page's own serif when Canvas will use its own sans.

### The generator refuses, rather than warning

Two kinds of content must never reach a student through these documents, and both
fail silently: the file builds, the table renders, and the damage happens in a
classroom rather than in a diff. So `audit()` runs over the generated text and a
failure **refuses the write entirely**. Writing the file and exiting non-zero would
leave a document on disk carrying the exact string the check exists to keep out, one
copy-paste from the calendar.

- **A withheld title.** Topic 2's film is unnamed on purpose; an overview is exactly
  where that leaks.
- **AP framing.** These get pasted where students read them, so the rule that
  governs student-facing pages governs them too.

BeCurrent is **its own Canvas course**, separate from AP World, and every object in
it carries the `CE` prefix. Read `docs/canvas/CANVAS-BUILD-GUIDE.md` before
building any of it.

**Canvas never duplicates the lesson engine.** A calendar event says what today is
about, what a student should be able to do by the end, where the lesson lives, and
which assignment to submit. If a student can read the whole Brief inside Canvas,
the event was built wrong.

**Both paste documents are generated**, from the same unit content the site and the
board read: `docs/canvas/<unit>-calendar-events.md` and
`docs/canvas/<unit>-assignments.md`. Every cell is machine-derived, including
OVERVIEW, because a BeCurrent topic overview is already written to the student in
second person. Edit a target in the content module and it reaches the page, the
board, the lesson plan and the Canvas paste by rebuilding. Never edit a target
inside Canvas: the surfaces then disagree, they all look right on their own, and
the student graded against the one they were not shown is the only one who finds
out.

**A topic with no Brief gets no assignment.** Social Media Topics 1 and 2 are done
on paper. A Canvas assignment nobody can submit to is a gradebook row that reads as
missing work for the whole class until someone excuses it by hand.

**The assignment link is never hand-typed.** It comes from the RCE course-links
panel, which attaches four data attributes tied to the assignment's internal ID. A
hand-typed link is blue, underlined, clickable, and resolves to nothing for anyone
whose enrollment differs from yours, so the failure is invisible from the teacher's
own account. The generator emits `[INSERT ASSIGNMENT LINK]` and `validate.js` fails
if that placeholder ever disappears.

`validate.js` also checks that **every BeCurrent URL inside those documents points
at a file that exists**. That is the half drift cannot see: the rename from
`block-NN` to `topic-NN` would otherwise have left a Canvas event with a blue
underlined 404 in front of thirty students, with every other check green.

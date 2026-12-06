# The Content Model

<!-- Moved word for word from CLAUDE.md on 2026-12-05, the same split BeHistorical made on
2026-10-16. As binding as before. Corrections made at the time of the move are marked
"Corrected 2026-12-05". When a code comment says "see <section> in CLAUDE.md", the
section is here. -->

## The Content Model

**Every week is generated.** One content module in
`scripts/lib/week-content/week-NN.js` is the single source of truth for a week, and
`scripts/build-weeks.js` emits five files from it:

```
week-NN/index.html                            the lesson shell
week-NN/brief-week-NN-<slug>.html             the brief
week-NN/brief-week-NN-<slug>-capture.html     the iframe wrapper
assets/data/week-NN.js                        what the renderer reads
index.html                                    the front door, rebuilt from all weeks
```

Never hand-edit any of those. `scripts/test/weeks-reproducible.test.js` fails the
push if you do.

The point is not tidiness. A change to the brief system reaches a generated brief
by rebuilding, and reaches a hand-authored one only by writing a sweep script that
patches HTML in place. Every such script is permanent maintenance debt and can only
fix a problem someone already knows about. At 36 weeks a year that debt compounds
faster than anyone will keep up with, which is exactly how BeHistorical's capture
block went missing twice.

**Adding a week:** copy `scripts/lib/week-content/week-01.js`, change the content,
run `npm run build:weeks`, then `npm test`. Nothing else.

**When the template cannot express something a week needs:** add it as an
*optional* parameter to `scripts/lib/week-page.js` that defaults to current
behaviour, then rebuild every existing week and confirm not one byte moved. That is
the step that catches escaping bugs.

### This is not an AP course

**BeCurrent is an elective and it runs 9th through 12th grade in one room**, with a
wide spread of reading and writing levels in it. AP framing does two wrong things at
once: it is untrue of this course, and it tells a struggling 9th grader that the work
is pitched at somebody else.

The **skill names stay**: Sourcing, Framing, Causation, Corroboration, Generalizing
from Evidence. Those are what the course teaches and they belong to nobody. What went
is the framing that pointed at another course: the callout label is `Skill Focus`, not
`AP Skill Parallel`, and no callout explains a move by saying what historians do with
it.

`validate.js` fails on a standalone `AP` or `Advanced Placement` in any student-facing
page, week module, unit module or the Desk. It is checked rather than trusted because
the port from BeHistorical already carried it in once, as three `AP Skill Parallel`
callouts, and that route is open again every time a lesson is adapted across.

### The confidence scale is one scale

**The word is on the button.** Five buttons reading `1 Lost`, `2 Shaky`,
`3 Getting it`, `4 Solid`, `5 Could teach it`. It used to be the label "Confidence",
five bare numerals, and the anchor "1 lost, 5 could teach it" off to the right, which
asks a student to hold a legend in their head and look back and forth to use it.

The words live in `CONFIDENCE_WORDS` in `scripts/lib/brief-capture-block.js` and are
rendered by three surfaces: both brief renderers and the module pop-outs in the week
renderer. They are also what the Canvas paste prints, because a button that says
"Getting it" and a submission that says "3" is a scale the teacher cannot read back.

`data-conf` and `aria-pressed` are the contract and did not move: the capture block
reads them. The row carries a hidden name via `role="group"`, because dropping the
visible label would otherwise leave five buttons announced with no idea what they are
a scale of. Under 560px the words drop out and the row falls back to five circles.

### Do not fabricate reporting

Week 01's outlets and statements are **constructed teaching examples** and say so
on the page. Never present an invented headline as something a real outlet
published, and never invent a statistic, a date, or a quotation. The entire course
is about the difference between what was reported and what was made up; a fake
example passed off as real would be the worst possible lesson. Real weeks carry
real links.

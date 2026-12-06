# Known Gaps

<!-- This was "What is missing" at the bottom of CLAUDE.md. It was rewritten, not moved word
for word, on 2026-12-05, because four of its nine items had gone stale (the units, the teacher
folder, the browser suite and the video clips). Each item below was checked against the
repository on that date. Update this file when a gap closes; a stale gap list sends work at
something that already exists. -->

Honest list, so nobody assumes coverage that does not exist. Checked 2026-12-05.

1. **The branch rule is not applied.** `gh api /repos/JeffAndersonLogic/BeCurrent/rulesets`
   returns an empty list, so `main` can still take an untested commit or a force push.
   Applying it is one command, in `git-and-the-gate.md`.
2. **Browser coverage still has three holes.** The suite now covers a week page, a unit
   topic brief, the Desk and its modes, the video-first and AI surfaces, the ballot, the
   control room and the board. Still uncovered: a lesson with only two modules; the
   confidence row's fallback to five circles under 560px (the brief tests run at desktop
   width); and the Desk's clock, since neither `desk.test.js` nor `desk-mode.test.js` fakes
   time, so nothing proves a real five-day accumulation or the midnight and week-boundary
   rollovers.
3. **No Skills Lens.** BeHistorical's `teacher/skills-lens.html` is the in-browser analysis
   surface. The CLI parser works here; the drop-a-zip UI does not exist. (`teacher/` is no
   longer empty: it holds the BeCurrent Command Center, the Teaching OS cockpits and
   projectors, and the Run of Show pages.)
4. **One week.** Weeks 02 to 36 are unwritten, and the course has grown through units
   instead. Week 01 is still the template if a week is ever needed.
5. **The Canvas fixture is BeHistorical's.** `scripts/test/fixtures/canvas-download-studenttest.html`
   is a BeHistorical Test Student paste (`--- BEHISTORICAL RECORD ---`). Add a BeCurrent one
   once a real BeCurrent submission has been through Canvas, and keep both.
6. **The News Log has no committed real Canvas round trip.** The Desk gathers it,
   `docs/canvas/news-log.md` is the generated assignment, and the tests parse a two-day week
   back through the real parser, but no real class paste is committed as a fixture.
7. **No real map artwork for week 01.** The orientation week has no single place. A real
   week needs a real map in the `where` slot.
8. **No AI coach.** Deliberate: `aiCoachUrl` stays empty until BeCurrent has its own
   MagicSchool bot. See `modules-and-briefs.md`.

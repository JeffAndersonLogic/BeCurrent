# Class Schedule and the Midterms Unit

<!-- Moved word for word from CLAUDE.md on 2026-12-05, the same split BeHistorical made on
2026-10-16. As binding as before. Corrections made at the time of the move are marked
"Corrected 2026-12-05". When a code comment says "see <section> in CLAUDE.md", the
section is here. -->

## Standing class schedule — updated October 18, 2026

The teacher's current rule supersedes earlier timing descriptions below: **55
minutes of unit instruction before lunch, then 20–25 minutes of CNN10 and daily
news after lunch.** Complete the unit checkpoint and Canvas filing before lunch.
Lunch itself is untimed. Plan two short core clips within the unit lesson.

The Midterms unit is explicitly a **civics investigation**; Reverse History is
optional here. All five topics, student activities, teacher OS screens, and
projector data come from `scripts/lib/unit-content/midterms.js` through
`scripts/build-midterms.js`. Do not hand-edit its generated pages or data.
`npm run build:midterms` builds; `npm run check:midterms` checks reproduction.
Preserve Topic 1's storage and response IDs. Never prefill future election winners.
Topic 5 is taught after November 3 with dated, attributed results and uncertainties.

### Midterms engagement and video preference, October 26, 2026

Jeff does not want Crash Course Government used as explanations. Keep this preference for future lesson revisions. Topic 3 opens with his Guardian and DW clips, then uses a power panel and school-lunch bill lab. Topic 4 uses framing decisions; Topic 5 uses election-desk stage cards. Topic 3 is now fully self-paced like Topic 2: students watch with headphones, read all six on-page notes boxes without copying, and answer eight numbered worksheet questions throughout the five chapters. Questions 6–8 reuse the original source, application, and checkpoint slots. Keep responses private and concise and preserve saved response IDs. The eight answers and five practice choices gather into Canvas; do not assign duplicate responses. `midterms-independent.js` applies this final Topic 3 workflow. `midterms-engagement.js` applies the final content/pacing choices, `midterms-labs.js` renders student and paper practice, and `midterms-projector-visuals.js` supplies student-safe display data. Build through `scripts/build-midterms.js`.

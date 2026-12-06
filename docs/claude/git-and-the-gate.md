# Git and the Gate

<!-- Moved word for word from CLAUDE.md on 2026-12-05, the same split BeHistorical made on
2026-10-16. As binding as before. Corrections made at the time of the move are marked
"Corrected 2026-12-05". When a code comment says "see <section> in CLAUDE.md", the
section is here. -->

## Git

- `main` is the deploy branch: GitHub Pages serves it, so what is on `main` is
  what students have.
- No pull requests. Push to a working branch, wait for Validate to pass on it,
  then fast-forward `main` to that commit. See "The branch rule" below.
- Until the rule in `.github/branch-ruleset.json` is applied, committing directly
  to `main` still works and nothing stops an untested commit reaching students.
  (Status 2026-12-05: `gh api /repos/JeffAndersonLogic/BeCurrent/rulesets` returned an
  empty list, so the rule is not applied yet. Follow the branch workflow anyway.)

## The Gate

**The gate is hard on plumbing and silent on pedagogy.** That split is the rule that
governs every other rule in this file.

Enforced, because each one fails *silently* and costs a student their work:
the capture block and its storage key, the record footer the parser reads, the Gather
panel that carries it, one writer of the record grammar, nothing leaving the device,
links resolving, images being real, generated files reproducing, no other course's
join code, and no AP framing in a course that is not an AP course.

Not enforced, because they are teaching decisions: how many modules a lesson shows,
in what order, how many questions a brief carries, whether a page has a roadmap.

BeHistorical needed the second kind of rule because 77 hand-authored readings drift.
BeCurrent does not, and a course whose units get built in response to the news
cannot afford a build gate with opinions about lesson shape.

The contracts below are enforced by machine, not by memory.

- `npm test`, the gate. Runs `validate.js` plus the other dependency-free tests in
  a few seconds. This is what the pre-push hook and CI both run, and it is the
  only command you need to remember. (Corrected 2026-12-05: never write a test count
  in prose; `SUITES` in `scripts/run-tests.js` is the list, so read the count off a run.)
- `npm run test:browser`, the Chromium contracts. Needs `npm i playwright-core`.
  The three original files are described here; the suite has grown since (the Desk
  modes, the video-first and AI surfaces, the ballot, the control room, the board).
  `week-page.test.js` is 39 assertions on one week: modal focus, the
  scroll lock, the deck, the brief's capture key, and the record footer read back by
  the real parser. `brief-gather.test.js` is 28 on a unit topic brief: the confidence
  words, the paste's bold/italic shape, and the footer through the real parser in
  both clipboard flavours. `desk.test.js` is 40 on the Desk: the browser-stamped
  day key, typing surviving a reload, the gather reaching an earlier day in the same
  News Log cycle and refusing the previous cycle, one day banner per day, and the
  whole two-day paste through the real parser with no false `EDITED`.
- `npm run test:all`, both suites.
- `npm run hooks:install`, point git at `.githooks/` so `npm test` runs before
  every push. `npm install` does this automatically. Override once with
  `git push --no-verify`.

**Exit code 2 will mean skipped, not passed.** Every browser test should exit 2
when playwright-core is absent, because `validate.js` must stay runnable on a bare
checkout and the browser dependency is never installed by default.
`scripts/run-tests.js` honours that locally. Anywhere the dependency is supposed
to be present, pass `--strict`, which turns a skip into a failure, so a browser
job can never pass green having run nothing.

`.github/workflows/validate.yml` runs on every push and pull request, in two jobs.
`structure` deliberately runs with **no `npm install` at all**, which is what keeps
the offline suite honestly dependency-free: if someone adds a `require` of a package
to `validate.js`, CI catches it immediately. `browser` installs Chromium and runs
with `--strict`.

`run-tests.js` also refuses to pass an **empty** suite under `--strict`, so a job
can never report green because its test list was emptied.

### The branch rule

`.github/branch-ruleset.json` is the protection rule for `main`, kept in the repo
rather than only in the web UI so it can be reviewed and restored. Apply it with:

```bash
gh api --method POST /repos/JeffAndersonLogic/BeCurrent/rulesets \
  --input .github/branch-ruleset.json
```

It does three things: `main` cannot be deleted, `main` cannot be force-pushed, and
Validate must have passed on a commit before it can land there.

**This changes the Git workflow above.** Required checks cannot pass on a commit
that has not been pushed anywhere yet, so committing straight to `main` stops
working. The replacement is still not a pull request: push the work to any branch,
let Validate go green on it, then fast-forward `main` to that same commit. Required
checks bind to the commit SHA rather than the branch, so the fast-forward is
accepted straight away.

If a broken CI ever blocks an urgent classroom fix, set the ruleset to
`"enforcement": "evaluate"` in Settings, Rules, rather than reaching for a force
push. That keeps the record of what it would have caught.

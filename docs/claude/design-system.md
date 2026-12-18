# Design System: Images, the Mark, Palette, Faces and Polarity

<!-- Moved word for word from CLAUDE.md on 2026-12-05, the same split BeHistorical made on
2026-10-16. As binding as before. Corrections made at the time of the move are marked
"Corrected 2026-12-05". When a code comment says "see <section> in CLAUDE.md", the
section is here. -->

## Image Contract

- **Local artwork is the floor.** `assets/images/week-art/` holds fallbacks, and
  both image paths wire `onerror` to them, so a dead remote URL degrades to local
  art instead of an empty frame.
- **An empty `url` is a valid choice.** Leave it empty and the slot renders local
  art or hides itself. Prefer that to a picture that does not match its caption.
- **Generated SVGs must carry `width` and `height`.** A `viewBox` alone leaves the
  intrinsic size undefined, and an `<img>` holding one gets stretched by its
  container until the picture is letterboxed off-screen. `validate.js` enforces it.
- **Never commit a placeholder image file.** `validate.js` checks magic bytes; a
  text file named `.jpg` fails the build.

## The Mark, the Palette, and the Faces

**`assets/css/becurrent-brand.css` is the only file that defines a token.** Every
page links it first, and `becurrent.css` and `becurrent-brief.css` are components
only. Before this split the two stylesheets each carried their own `:root`, which
is two answers to "what red is this course" waiting to disagree.

### The mark

**The artwork is real files and they are the source of truth.** The logo was
replaced on 2026-10-20: the heavy word **BeCurrent** with a red full stop, the
**BC.** monogram on a black square, and two lockups with a line under the word
(CURRENT EVENTS, and a red rule over THE BRIEF). The teacher supplied them as
five raster files, kept unedited in `assets/images/brand/source/`. The earlier
C mark and its vector source are in `archive/brand-c-mark-2026/`.

Everything else in the brand folder is derived by
`scripts/brand/build-wordmark.py`, which does three things and only three:
trace (potrace, so the outputs are the artwork's own outlines as vectors), trim,
recolour. **It never redraws.** **Do not hand-edit the outputs.** Replace a
source, or edit the script.

```
assets/images/brand/source/                      THE ARTWORK, five files as supplied
assets/images/brand/becurrent-wordmark-ink.svg   word in ink, light grounds (the default)
assets/images/brand/becurrent-wordmark.svg       word in paper, dark bands
assets/images/brand/becurrent-wordmark-ink.png   480px, for Canvas pastes
assets/images/brand/becurrent-logo-ink.svg       word over CURRENT EVENTS, no plate
assets/images/brand/becurrent-logo.svg           the same on a black plate
assets/images/brand/becurrent-brief.svg          the BeCurrent / THE BRIEF lockup
assets/images/brand/becurrent-monogram.svg       BC. on its square
assets/favicon.svg                               the monogram at 64x64
```

Three things about the derivation are deliberate:

1. **One red.** The five files were drawn separately and their full stops sample
   anywhere from `#D00800` to `#E41404`. Every red is recoloured to `--signal`
   `#CE1400`, which is within a few points of the main wordmark's own dot.
2. **One geometry per colourway pair.** The paper wordmark is the ink trace
   recoloured, not a trace of the paper source, so the only difference between
   the two is the fill.
3. **The plate keeps its own ground.** The older investigation pages put
   `becurrent-logo.svg` on dark mastheads, so it carries a black plate and looks
   right on any ground. Light pages use `becurrent-logo-ink.svg`.

**The legibility floor moved.** The new word is about 6.7:1 and its cap height is
most of the mark's height, the opposite of the old C lockup, whose word was a
third of its height. It reads at a 22 to 28px masthead, which is what the front
door, the Desk, the TODAY board and the Midterms pages use.

**The Canvas logo is a PNG on the live site**, because the Canvas mobile app and
notification emails are not trusted with SVG. It only appears in Canvas once the
build that carries it is on `main`.

**Replacing the artwork is not a file swap.** The outputs, plus the
`width`/`height` on every `<img>` that renders a wordmark, have to move together.
The dimensions are enforced: `validate.js` reads the wordmark's own size and fails
if any lockup disagrees. That check has fired on every redraw, 4889x810 then
4101x716 then 7101x733 then 7563x1848 then 1102x450 and now 1786x266.

### The clean surfaces

(Since 2026-12-17 the front door is drawn in the topic layout instead,
`assets/css/becurrent-topic.css`, by `scripts/lib/front-door.js`; see the revamp
stylesheet paragraph. What follows describes it before that date.) Since 2026-10-20 the
front door, the Desk, the TODAY board and the Midterms unit share one design system,
`assets/css/video-first.css`: light paper, a grey title
band, system sans headings, Montserrat labels, ink buttons and the one red. The
front door adds `publication-home.css`, the Desk `desk-clean.css`, and the board
has its own `becurrent-announcements.css`. The dark Desk and board stylesheets are
in `archive/dark-surfaces-2026-10/`. The other investigations (Iran, Ukraine,
Social Media, week 01) keep their own look and only took the new logo.

**They are news pages, so they carry pictures.** The front door leads with a
photograph, runs the investigations as a section front (one big photo package,
then photo cards), and puts line icons on the briefing, Reverse History and the
issue doors (`assets/js/becurrent-icons.js`, the Midterms icon style). Every
photograph is a local copy in `assets/images/home/` or `assets/images/midterms/`,
credited on the page. The Iran, Ukraine and Social Media card images were
supplied by the teacher on 2026-10-20 and are credited that way; the rest are
public domain (DVIDS, NASA, Library of Congress).

**The lead's photo is never faked.** When the daily news file carries the story's
own photograph, that wins. When it does not, Home, the Desk and the TODAY board
show a file photo for the story's section from `assets/js/section-photos.js`,
captioned "File photo: ... Not from this story." with its credit.
`scripts/test/daily-news-refresh.test.js` fails if a file photo is missing or its
caption stops saying so.

The Midterms Canvas pastes match: `build-canvas-events.js` gives any
`video-first` unit the logo in a grey band at the top of the table and hairline
rows with a red edge on each label. Other units keep their black-bordered tables.

### One family, two courses

BeCurrent and BeHistorical are the same method taught by the same teacher, so
they **share a type family and are separated by colour**. The three faces below
are BeHistorical's three faces. BeHistorical is bronze on parchment; BeCurrent is
**red and black** on newsprint.

That split is deliberate and it is the cheap half to get right: type says "same
course system", colour says "different course". Reversing it, different faces on
a shared palette, would say the opposite of what is true. If the two ever need to
diverge further, move the colour, not the type.

### Red and black

Two colours and the paper they sit on. There is no third accent, and its absence
is a constraint rather than an omission: a scheme with a spare colour in it ends
up using the spare for whatever needs distinguishing next, and a year later
nothing means anything.

- **Where a second series has to be told apart from the first, the second one is
  black.** The teal `--cool` that used to do that job is gone; every one of its
  35 uses is now ink or a neutral grey.
- **`--signal` draws things**: rules, borders, button grounds, and display type
  20px and up, where the bar is 3:1 and it clears it everywhere.
- **`--signal-deep` is the red that body-size words are set in**, every eyebrow,
  chip and key term.
- **The neutrals are true neutrals.** `--black-900` `#111111` and the ramp under
  it carry no blue, because a slate grey next to a warm red reads as a third
  colour whether or not it was meant to. `--signal` `#CE1400` is taken straight
  out of the artwork file; the black is not, since the artwork has no plate.
  Until the real vector arrived the red was sampled off a *picture* of the logo
  and was a little lighter and bluer, `#D5211A`. Everything downstream of it,
  `--signal-deep`, `--signal-pale`, `--signal-tint`, was re-derived and the whole
  contrast table at the top of `becurrent-brand.css` was recomputed.

The button carries the least slack: `--clean-paper` on `--signal` is 5.59:1
against a 4.5 bar. Move either token and rerun the numbers rather than eyeballing
it. The full table is at the top of `becurrent-brand.css`.

**The focus ring is its own token and is never the accent.** `--focus` is ink,
`--focus-invert` is paper for the dark bands. With red already on nearly every
card border, a red ring would be a ring the student has to work out is a ring.

### Three faces, three roles, self-hosted

> **Corrected 2026-12-05. Which pages this section governs.** BeCurrent has two design
> families, and the three-face system below is only one of them:
> - **The clean surfaces** (front door, Desk, TODAY board, Midterms, the AI unit) use
>   `assets/css/video-first.css`: system sans headings and body (`--vf-sans`), Montserrat
>   labels (`--vf-label`), ink buttons and the one red. Cinzel is not used there. See
>   "The clean surfaces" above.
> - **The briefs and the older investigations** (Iran, Ukraine, Social Media, week 01)
>   use the three faces below through `becurrent-brand.css` and `becurrent-brief.css`.
>
> What holds for both: self-hosted fonts only, no third-party request, only the shipped
> weights, and the one red.

`assets/fonts/`, latin woff2, OFL, licences committed alongside them. Self-hosted
because a student-facing page in this repo makes no third-party request, and a
webfont `<link>` to someone else's CDN is exactly that. BeHistorical loads these
same three from Google; that is the one thing about them not carried over.

| token | face | job |
|---|---|---|
| `--display` | Cinzel | headings and names of things |
| `--body` | Libre Baskerville | everything students read at length |
| `--ui` | Montserrat | labels, eyebrows, buttons, counters, chips |
| `--label` | Cormorant Garamond 700 | the revamp's small section labels ("Topic 3 · Monday, November 23", "Module 03"): capitals, `letter-spacing:.18em`, `font-feature-settings:"lnum" 1`. BeHistorical's label face. Added 2026-12-16 for the revamp (`assets/css/becurrent-topic.css`); static 700 only |

The set of faces is fixed: `validate.js` fails if `@font-face` declares anything other
than Cinzel, Cormorant Garamond, Libre Baskerville and Montserrat.

**The revamp's topic page and unit hub** (`assets/css/becurrent-topic.css`, preview only
until each unit's phase in `docs/revamp/BUILD-PLAN.md`) use these four faces through the
brand file: Cinzel for names and titles, `--label` for small labels, Libre Baskerville
for reading, Montserrat for buttons and controls. Light for reading; the black bands are
the topic header and the concept cards, which are scanned and projected. Like the other
component stylesheets it defines no token, and `validate.js` checks that.

**The topic page and hub look (Jeff, 2026-12-18: "more closely resemble the model
feel of BeHistorical", gradients to make it richer, a newsroom theme).** What it is
made of, so a later change keeps it whole:

- **Gradients only from the brand's own black, paper and red.** The tokens are
  `--grad-page`, `--grad-paper`, `--grad-ink`, `--grad-ink-deep`, `--grad-signal`,
  `--glow-signal`, `--halftone`, `--halftone-ink`, `--shadow-card` and `--shadow-tile`,
  with `--paper-deep`, `--black-950` and `--newsprint-muted`, all in the brand file with
  their contrast measured. No third colour, ever.
- **Words on the dark gradients** are `--newsprint`, `--newsprint-muted` or
  `--signal-pale`. `--signal` on the lightest dark stop is 2.48:1, so on dark, red is a
  rule, a bar, a glow or a 20px-plus display letter, never a word.
- **Light for reading still holds.** The title card, the flow, the targets, the
  question cards and the module windows' bodies are paper. Dark is for the banners that
  open sections, the module tiles, the concept band, the window headers and the footer:
  all scanned, none read at length.
- **The newsroom details:** the nameplate (unit · Topic 0N · dateline between a thick and
  a thin rule), "No. 0N" on each module window, a halftone screen on the dark bands, a
  drop cap on the first reading and a square end mark after each reading, sources
  labelled like a rubber stamp, the hub's dates as tear-off calendar leaves, and each
  topic's number drawn large in outline.
- **Banner and tile titles are names** ("Seven modules", "Targets and criteria"), so
  Cinzel holds. A sentence there goes in the banner's paragraph, in `--body`.
- **Moving between modules** (the Previous / Next bar, the numbered dots, the side
  arrows on wide screens, the arrow keys) closes one window and opens the next through
  `bcCloseModal` / `bcOpenModal`. The arrow keys do nothing while the cursor is in an
  answer or a sort. Without the script none of it shows.
- **Clip stills** are the clip's own frame, saved in `assets/images/clips/` (640x360
  JPEG), set in the content as `thumb`, and credited under the still ("Still from the
  video. <source>."). The still is a second route to the card's own link, so it is out of
  the tab order and hidden from screen readers. A clip without a saved still shows none:
  never a stand-in picture.

**Cinzel is effectively caps-only** (its lowercase codepoints are small capitals),
**so `--display` is for names, not sentences.** A short title
in caps is a title; a whole question in caps is shouting, and it is measurably
slower to read. Anything with a verb in it, the terminal question, a lane question,
a story question, a house rule, an outlet headline, is set in `--body`
bold instead. It also has a size floor: Cinzel's thin strokes break up on a
projector below about 17px, and under that the label face is `--ui`.

**Only the shipped weights exist, and that means different things per face.**
Cinzel and Montserrat are here as **variable** fonts covering 400-900 and 100-900,
so any weight in range is genuinely drawn. Libre Baskerville is **static** at 400
and 700 with italics, so a `font-weight:500` or `:800` on body text is not a
fallback, it is the browser smearing the nearest weight into a fake one, which
looks like a slightly swollen version of the right font and is hard to name when
you see it. Add the file before you add the weight.

**Body text is 16px at 1.7**, the same setting BeHistorical uses, because it is
the same face. Libre Baskerville has a very large x-height for its point size: at
the 17px the previous sans wanted, it sets noticeably bigger rather than the same
size in a different face.

`validate.js` covers two failures here that are otherwise silent. A component
stylesheet asking for a token the brand file does not define resolves to
*nothing*, not to a fallback, so `color:var(--gone)` inherits and a border draws
in currentColor; and a `@font-face` pointing at a missing file drops to Georgia
or Arial and renders correctly in the wrong typeface. Both look broadly right on
screen, which is why they are checked rather than eyeballed.

## Polarity

Every surface a student **reads** is light: newsprint under ink. Dark surfaces are
only for what students **scan**, the masthead, the background-card grid, the footer.
The reasoning is about rooms and eyes, not taste:

1. A lamp projector can only add light. In a lit classroom a dark background
   degrades to washed-out grey, while a light one puts the lumens to work. Reverse
   this only if the room is dark or the display is a flat panel.
2. Light-on-dark causes halation for the roughly one in three people with some
   astigmatism.
3. Dark text on light is read measurably faster and more accurately, and the
   advantage grows as characters get smaller. Note that subjects in those studies
   performed better on light while reporting no preference, so asking students will
   not settle it.

A half-done flip is the thing to avoid: changing a panel's background without its
headings can leave a title unreadable with every structural check still green.

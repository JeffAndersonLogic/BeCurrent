# Accessibility and Modals

<!-- Moved word for word from CLAUDE.md on 2026-12-05, the same split BeHistorical made on
2026-10-16. As binding as before. Corrections made at the time of the move are marked
"Corrected 2026-12-05". When a code comment says "see <section> in CLAUDE.md", the
section is here. -->

## The modals manage focus

`bcOpenModal`/`bcCloseModal` in `assets/js/becurrent-week-renderer-v1.js` move focus
in, trap Tab, and return it to the launcher. The stack exists because the lightbox
opens from inside the module modal. **Adding a `.show` class without calling them
locks a screen-reader user out of the week's content.**

Two specific things must not be reintroduced, both carried from bugs BeHistorical
already paid for:

- **`bcOpenModal` is idempotent per element.** The deck arrows swap the card inside
  the open dialog by calling it again. A renderer that pushed an entry per call left
  a five-card deck with five entries; one Close popped one, the stack stayed
  non-empty, and `document.body.style.overflow` was never restored. The dialog was
  gone, the page looked normal, and the student could not scroll until they
  reloaded. Do not reintroduce an unconditional `BCModalStack.push`.
- **The scroll lock lifts on "no visible dialog", not "empty stack".** Keying it off
  an empty stack is the same bug wearing a different hat.

**Every enlargeable image is a button** with `aria-label` and keyboard operation. An
`onclick` on its own is mouse-only, which is how a lightbox stays unreachable by
keyboard.

`validate.js` asserts the *source shape* of all of this, which proves the guard is
written but not that it works. `scripts/test/week-page.test.js` is what proves it
works, and it is the regression gate for the stranded-student bug.

### Testing the scroll lock needs a wheel event

`overflow: hidden` makes an element **programmatically scrollable but not
user-scrollable**. `window.scrollTo(0, 600)` moves the document straight through the
lock and reports 600, so a scrollTo-based test reports the lock as broken while it is
working exactly as intended. Assert the lock with a real wheel event, which is what
it exists to stop. `wheelBy()` in the browser test is the helper.

The same file also has to reset scroll with `behavior: 'instant'`, because
`html { scroll-behavior: smooth }` means a default `scrollTo` animates and
`window.scrollY` does not update synchronously. Reading it a frame later returns the
old offset and fails a page that scrolls fine.

#!/usr/bin/env node
'use strict';
/**
 * The revamp topic page in Chromium (docs/revamp/BUILD-PLAN.md, Phase 1), on the
 * AI3 preview built by scripts/build-topics.js.
 *
 *   1. Carry-over: answers saved by the LIVE AI3 page (ai/block-03.html, through
 *      video-first.js) appear in the new page, in the same browser.
 *   2. Every module opens through bcOpenModal, traps focus, locks scroll and lets
 *      go of it on close; a dimmed module does nothing.
 *   3. Type in every module, reload, and the answers are still there.
 *   4. The concept-card projector moves with its buttons and the arrow keys.
 *   5. Gather All My Work, parsed by the real Canvas parser: no exceptions, no
 *      false EDITED, the confidence reaches the footer.
 *   6. The page fits a 400px phone screen.
 *
 * Exit 2 (skip) when playwright-core is absent, like every browser test here.
 */
const assert = require('assert');
const { open } = require('./midterms-browser-helper');
const CORE = require('../lib/canvas-parse-core');
const ai = require('../lib/unit-content/ai');

const ai3 = ai.topics.find(t => t.key === 'ai-t03');
const PAGE = '/preview/ai/topic-03.html';

(async () => {
  const { browser, server, root } = await open();
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.setDefaultTimeout(8000);
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: {
      write: async items => { window.__copied = await (await items[0].getType('text/plain')).text(); }
    } });
  });
  const wheelLocked = async () => {
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await page.mouse.move(640, 880);
    await page.mouse.wheel(0, 600);
    await page.waitForTimeout(150);
    return page.evaluate(() => window.scrollY === 0);
  };

  try {
    // 1. Carry-over from the live page.
    await page.goto(root + '/ai/' + ai3.page);
    await page.fill('#ai-q1', 'Typed on the old AI3 page before the switch.');
    await page.fill('#ai-q8', 'Old page checkpoint answer.');
    await page.selectOption('#sort-2', 'Bias');
    await page.goto(root + PAGE);
    assert.strictEqual(await page.inputValue('#ai-q1'), 'Typed on the old AI3 page before the switch.', 'old answer carried over');
    assert.strictEqual(await page.inputValue('#ai-q8'), 'Old page checkpoint answer.', 'old checkpoint answer carried over');
    assert.strictEqual(await page.inputValue('#sort-2'), 'Bias', 'old sort choice carried over');

    // 2. Modules: open, focus, lock, close.
    const used = ['read', 'watch', 'source', 'call', 'checkpoint'];
    for (const id of used) {
      await page.click(`[data-open="mod-${id}"]`);
      await page.waitForSelector(`#mod-${id}.show`);
      assert.strictEqual(await page.getAttribute(`#mod-${id}`, 'role'), 'dialog');
      assert.strictEqual(await page.getAttribute(`#mod-${id}`, 'aria-modal'), 'true');
      await page.waitForFunction(m => document.getElementById(m).contains(document.activeElement), `mod-${id}`);
      for (let i = 0; i < 25; i++) await page.keyboard.press('Tab');
      assert(await page.evaluate(m => document.getElementById(m).contains(document.activeElement), `mod-${id}`), `${id}: Tab stays in the dialog`);
      assert(await wheelLocked(), `${id}: the page behind does not scroll`);
      await page.keyboard.press('Escape');
      await page.waitForSelector(`#mod-${id}:not(.show)`, { state: 'attached' });
      assert.strictEqual(await page.evaluate(() => document.body.style.overflow), '', `${id}: scroll lock released`);
      assert.strictEqual(await page.evaluate(() => document.activeElement.dataset.open), `mod-${id}`, `${id}: focus back on its card`);
    }
    assert(!(await wheelLocked()), 'after closing every module the page scrolls');
    await page.click('[data-module="trace"]', { force: true });
    assert.strictEqual(await page.locator('.bt-panel.show').count(), 0, 'a dimmed module opens nothing');
    assert.strictEqual(await page.locator('#mod-trace').count(), 0, 'a dimmed module has no panel');

    // 3. Answer everything, in the modules, and reload.
    for (const q of ai3.questions.map((_, i) => i + 1)) {
      const panel = await page.evaluate(n => document.getElementById('ai-q' + n).closest('[data-module-panel]').id, q);
      await page.click(`[data-open="${panel}"]`);
      await page.fill('#ai-q' + q, `Answer ${q}, typed in its module.\n\nA second paragraph for ${q}.`);
      await page.click(`[data-close="${panel}"]`);
    }
    await page.click('[data-open="mod-call"]');
    await page.selectOption('#sort-1', 'Hallucination');
    await page.selectOption('#sort-3', 'Deliberate deepfake');
    await page.click('#check-sort');
    assert.match(await page.textContent('#sort-status'), /3 of 3 correct/);
    await page.click('[data-close="mod-call"]');
    await page.click('[data-open="mod-checkpoint"]');
    await page.click('[data-conf="4"]');
    assert.strictEqual(await page.getAttribute('[data-conf="4"]', 'aria-pressed'), 'true');
    await page.click('[data-close="mod-checkpoint"]');
    await page.reload();
    assert.strictEqual(await page.inputValue('#ai-q5'), 'Answer 5, typed in its module.\n\nA second paragraph for 5.', 'autosave survives reload');
    assert.strictEqual(await page.getAttribute('[data-conf="4"]', 'aria-pressed'), 'true', 'confidence survives reload');
    assert.match(await page.textContent('[data-work-progress]'), /9 of 9 parts answered/);

    // 4. The projector.
    await page.click('[data-card="0"]');
    await page.waitForSelector('#proj.show');
    assert.match(await page.textContent('#proj-count'), /Card 1 of 5/);
    await page.click('#proj-next');
    assert.match(await page.textContent('#proj-count'), /Card 2 of 5/);
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowRight');
    assert.match(await page.textContent('#proj-count'), /Card 4 of 5/);
    assert.strictEqual(await page.locator('[data-slide]:visible').count(), 1, 'one card at a time');
    await page.keyboard.press('ArrowLeft');
    assert.match(await page.textContent('#proj-count'), /Card 3 of 5/);
    await page.keyboard.press('Escape');
    assert.strictEqual(await page.evaluate(() => document.body.style.overflow), '', 'projector releases the scroll lock');

    // 5. Gather and parse.
    await page.click('#gather-work');
    await page.waitForFunction(() => document.getElementById('copy-preview').value.includes('#BHV|'));
    await page.waitForFunction(() => typeof window.__copied === 'string');
    const plain = await page.inputValue('#copy-preview');
    assert.strictEqual(await page.evaluate(() => window.__copied), plain, 'the clipboard got the same text as the box');
    const parsed = CORE.parseSubmission(plain, 'test_student_text.txt');
    assert.strictEqual(parsed.hasManifest, true);
    assert.deepStrictEqual(parsed.exceptions, [], 'no exceptions, no false EDITED: ' + JSON.stringify(parsed.exceptions));
    assert.strictEqual(parsed.responses.length, 9, 'eight answers and the sort');
    assert(plain.includes('topic=ai-t03'));
    const slots = parsed.responses.map(r => r.slotId);
    ['ai-q1', 'ai-q2', 'ai-q6', 'ai-q3', 'ai-q4', 'ai-q7', 'ai-practice-sort', 'ai-q5', 'ai-q8'].forEach((s, i) =>
      assert.strictEqual(slots[i], s, `record ${i + 1} is ${slots[i]}, expected ${s} (module order)`));
    assert.strictEqual(parsed.responses[8].confidence, '4', 'checkpoint confidence reaches the footer');
    assert(plain.includes('Confidence: 4 of 5, Solid'), 'confidence is printed for the teacher');
    assert(plain.includes('Invented court citation: Hallucination'), 'sort choices are in the paste');

    // Editing after gathering marks the copy stale.
    await page.click('[data-open="mod-read"]');
    await page.fill('#ai-q1', 'Changed after gathering.');
    await page.click('[data-close="mod-read"]');
    assert.strictEqual(await page.getAttribute('#copy-preview', 'data-stale'), 'true');
    await page.click('#select-work');
    const fresh = CORE.parseSubmission(await page.inputValue('#copy-preview'), 'test_student_text.txt');
    assert.deepStrictEqual(fresh.exceptions, []);

    // 6. Phone width.
    await page.setViewportSize({ width: 400, height: 850 });
    await page.reload();
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'the page fits 400px');
    await page.click('[data-open="mod-source"]');
    assert(await page.evaluate(() => document.querySelector('#mod-source .bt-dialog').scrollWidth <= innerWidth + 1), 'a module fits 400px');
    await page.keyboard.press('Escape');

    // The hubs render.
    await page.goto(root + '/preview/iran/index.html');
    assert((await page.locator('.bh-bar').count()) >= 5, 'the Iran hub draws its timeline');
    await page.goto(root + '/preview/ai/index.html');
    assert.strictEqual(await page.locator('a[href="topic-03.html"]').count(), 1, 'the AI hub links the converted topic');

    assert.deepStrictEqual(errors, [], 'no page errors');
    console.log('PASS: topic page carry-over, modules, autosave, projector, gather and parse, 400px.');
  } finally {
    await browser.close();
    server.close();
  }
})().catch(e => { console.error(e); process.exit(1); });

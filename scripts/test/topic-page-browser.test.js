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
 *   7. The front door preview (home-preview.html) on a class day, a day without
 *      class, and a day past the end of the schedule, with the clock set.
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
      write: async items => { window.__copied = await (await items[0].getType('text/plain')).text(); },
      writeText: async text => { window.__msCopied = text; }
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

    // 5b. Build my MagicSchool message: the student's own answers as plain text,
    // starting with the bot's starter word, never a Canvas record.
    await page.click('[data-open="mod-call"]');
    await page.click('[data-ms-build]');
    await page.waitForFunction(() => typeof window.__msCopied === 'string');
    const msg = await page.evaluate(() => window.__msCopied);
    assert(msg.startsWith(ai3.magicSchool.starter + '\n'), 'the message starts with the starter word');
    assert(msg.includes('Question 5: ') && msg.includes('My answer: Answer 5, typed in its module.'), 'answers are in the message');
    assert(msg.includes('My answer: Changed after gathering.'), 'the message uses the latest answer');
    assert(!/#BHV|ai-q\d|Confidence:/.test(msg), 'no record footer, response ID or confidence in the message');
    assert.strictEqual(await page.inputValue('#ms-message'), msg, 'the same text is shown for manual copy');
    assert.match(await page.textContent('[data-ms-status]'), /Copied/);
    await page.click('[data-close="mod-call"]');

    // 5c. The redesign (2026-12-18): under each answer a word count and a saved
    // mark; on each tile a meter, full once its questions are answered.
    assert.strictEqual(await page.textContent('[data-wc="ai-q1"]'), '3 words');
    assert.strictEqual(await page.evaluate(() => document.querySelector('[data-saved="ai-q1"]').hidden), false, 'saved mark shows');
    assert.strictEqual(await page.evaluate(() => document.querySelector('[data-module-meter="read"]').style.width), '100%');
    assert(await page.locator('.bt-mod.bt-done[data-module="read"]').count() === 1, 'the answered module is marked done');

    // Moving between modules: Start opens the first module, Next and the arrow
    // keys step one module at a time, an arrow key typed in an answer stays in the
    // answer, and Close returns focus to the card of the module last open.
    const firstId = await page.getAttribute('[data-go]', 'data-go');
    const open = () => page.$$eval('.bt-panel.show', ps => ps.map(p => p.id));
    await page.click('[data-go]');
    assert.deepStrictEqual(await open(), [firstId], 'Start opens the first module');
    await page.click(`#${firstId} .bt-step-next`);
    const [secondId] = await open();
    assert(secondId && secondId !== firstId && (await open()).length === 1, 'Next opens the next module, alone');
    await page.waitForTimeout(30);
    await page.keyboard.press('ArrowLeft');
    assert.deepStrictEqual(await open(), [firstId], 'ArrowLeft steps back');
    await page.focus(`#${firstId} textarea`);
    await page.keyboard.press('ArrowRight');
    assert.deepStrictEqual(await open(), [firstId], 'an arrow key in an answer does not change module');
    await page.click(`#${firstId} .bt-dots [data-goto="${secondId}"]`);
    assert.deepStrictEqual(await open(), [secondId], 'a numbered dot opens its module');
    await page.keyboard.press('Escape');
    assert.deepStrictEqual(await open(), [], 'Escape closes');
    assert.strictEqual(await page.evaluate(() => document.activeElement.dataset.open), secondId, 'focus returns to the last module\u2019s card');
    assert.strictEqual(await page.evaluate(() => document.body.style.overflow), '', 'the scroll lock lifts');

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

    // 6b. The units written natively. Every Social Media topic with Canvas work:
    // answer everything, gather, parse, in the order the student met it.
    const visit = async (path, run) => {
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
      const p = await ctx.newPage();
      p.on('pageerror', e => errors.push(`${path}: ` + e.message));
      p.setDefaultTimeout(8000);
      await p.addInitScript(() => {
        Object.defineProperty(navigator, 'clipboard', { configurable: true, value: {
          write: async items => { window.__copied = await (await items[0].getType('text/plain')).text(); },
          writeText: async () => {}
        } });
      });
      await p.goto(root + path);
      await run(p);
      // Phone width: the page, then every module window.
      await p.setViewportSize({ width: 400, height: 850 });
      assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `${path} fits 400px`);
      for (const id of await p.$$eval('[data-open]', bs => bs.map(b => b.dataset.open))) {
        await p.click(`[data-open="${id}"]`);
        assert(await p.evaluate(x => { const d = document.querySelector(`#${x} .bt-dialog`); return d.scrollWidth <= d.clientWidth + 1; }, id), `${path} ${id} fits 400px`);
        await p.keyboard.press('Escape');
      }
      await ctx.close();
    };
    const sm = require('../lib/topic-content/social-media');
    const smOrder = { 2: '1 2 3 4 5 sort 6', 3: '1 2 3 4 sort 5 6', 4: '1 2 3 4 sort 5 6', 5: '1 2 3 4 5 6', 6: 'sort 1 2 3 4 5 6' };
    for (const t of sm.topics.filter(x => x.submit !== false)) {
      await visit(`/social-media/${t.page}`, async p => {
        const where = `Social Media ${t.n}`;
        for (let q = 1; q <= t.questions.length; q++) {
          const id = `sm27-t${t.n}-q${q}`;
          const panel = await p.evaluate(x => document.getElementById(x).closest('[data-module-panel]').id, id);
          await p.click(`[data-open="${panel}"]`);
          await p.fill('#' + id, `Answer ${q}.`);
          await p.click(`[data-close="${panel}"]`);
        }
        if (t.sort) {
          await p.click('[data-open="mod-call"]');
          for (let k = 0; k < t.sort.items.length; k++) await p.selectOption('#sort-' + (k + 1), t.sort.items[k][1]);
          await p.click('#check-sort');
          assert((await p.textContent('#sort-status')).startsWith(`${t.sort.items.length} of ${t.sort.items.length} correct`), `${where}: the sort scores`);
          await p.click('[data-close="mod-call"]');
        }
        await p.click('[data-open="mod-checkpoint"]');
        await p.click('[data-conf="3"]');
        await p.click('[data-close="mod-checkpoint"]');
        // Reload first: what Gather files has to be what the browser really kept.
        await p.reload();
        await p.click('#gather-work');
        await p.waitForFunction(() => typeof window.__copied === 'string');
        const got = CORE.parseSubmission(await p.inputValue('#copy-preview'), 'test_student_text.txt');
        assert.deepStrictEqual(got.exceptions, [], `${where}: no exceptions: ` + JSON.stringify(got.exceptions));
        assert.deepStrictEqual(got.responses.map(r => r.slotId),
          smOrder[t.n].split(' ').map(x => (x === 'sort' ? `sm27-t${t.n}-sort` : `sm27-t${t.n}-q${x}`)), `${where}: records in module order`);
        assert.strictEqual(got.responses[got.responses.length - 1].confidence, '3', `${where}: confidence reaches the footer`);
      });
    }
    // The watch-only days: no Gather, no progress line, no answer box, and the
    // concept cards still open for the projector.
    const nlUnit = require('../lib/topic-content/news-literacy');
    for (const [u, t] of [nlUnit, sm].flatMap(u => u.topics.filter(x => x.submit === false).map(t => [u, t]))) {
      await visit(`/${u.meta.unitKey}/${t.page}`, async p => {
        const where = `${u.meta.unitKey} ${t.n}`;
        assert.strictEqual(await p.locator('#gather-work, [data-work-progress], [data-capture="text"], a[href="#save-work"]').count(), 0, `${where}: nothing to file`);
        await p.click('[data-card="0"]');
        assert(await p.locator('#proj.show').count() === 1, `${where}: a concept card opens`);
        await p.click('#proj-next');
        assert.match(await p.textContent('#proj-count'), /^Card 2 of/, `${where}: the projector steps`);
        await p.keyboard.press('Escape');
      });
    }
    await page.goto(root + '/news-literacy/topic-01.html');
    assert.match(await page.textContent('#mod-source'), /constructed teaching examples, not real articles/, 'the constructed write-ups say so');
    await page.goto(root + '/social-media/index.html');
    assert.strictEqual(await page.locator('.bh-topic').count(), sm.topics.length, 'the Social Media hub lists every topic');
    assert.strictEqual(await page.locator('.bh-path li').count(), 8, 'two film days, five more, and the exam on the path');
    await page.goto(root + '/news-literacy/index.html');
    assert.strictEqual(await page.locator('.bh-topic a[href="topic-01.html"]').count(), 1, 'the News Literacy hub links its topic');
    assert.strictEqual(await page.locator('.bt-quick a[href="topic-01.html"]').count(), 1, 'and its Start button opens Topic 1');

    // 6c. AI2, AI4 and AI5 in the topic layout (preview): every answer box is found
    // wherever its stage put it, Gather files the eight slots in play order, and an
    // optional sort is filed only once it is tried.
    const aiUnit = require('../lib/unit-content/ai');
    const expectOrder = {
      2: ['ai-q1', 'ai-q2', 'ai-q3', 'ai-q4', 'ai-q5', 'ai-q6', 'ai-q7', 'ai-q8'],
      4: ['ai-q1', 'ai-q2', 'ai-q3', 'ai-q4', 'ai-q5', 'ai-q6', 'ai-q7', 'ai-practice-sort', 'ai-q8'],
      5: ['ai-q1', 'ai-practice-sort', 'ai-q2', 'ai-q3', 'ai-q4', 'ai-q5', 'ai-q6', 'ai-q7', 'ai-q8']
    };
    for (const n of [2, 4, 5]) {
      const t = aiUnit.topics.find(x => x.n === n);
      const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
      const p = await ctx.newPage();
      p.on('pageerror', e => errors.push(`AI${n}: ` + e.message));
      p.setDefaultTimeout(8000);
      await p.addInitScript(() => {
        Object.defineProperty(navigator, 'clipboard', { configurable: true, value: {
          write: async items => { window.__copied = await (await items[0].getType('text/plain')).text(); },
          writeText: async () => {}
        } });
      });
      await p.goto(root + `/preview/ai/topic-0${n}.html`);
      await p.click('#gather-work');
      const untouched = CORE.parseSubmission(await p.inputValue('#copy-preview'), 'test_student_text.txt');
      assert(!untouched.responses.some(r => r.slotId === 'ai-practice-sort'), `AI${n}: an untried optional sort is not filed`);
      for (let q = 1; q <= t.questions.length; q++) {
        const panel = await p.evaluate(k => document.getElementById('ai-q' + k).closest('[data-module-panel]').id, q);
        await p.click(`[data-open="${panel}"]`);
        await p.fill('#ai-q' + q, `AI${n} answer ${q}.`);
        await p.click(`[data-close="${panel}"]`);
      }
      if (t.sort) {
        const panel = await p.evaluate(() => document.getElementById('sort-1').closest('[data-module-panel]').id);
        await p.click(`[data-open="${panel}"]`);
        for (let i = 0; i < t.sort.items.length; i++) await p.selectOption('#sort-' + (i + 1), t.sort.items[i][1]);
        await p.click('#check-sort');
        if (t.sort.sampleClassifications) assert.match(await p.textContent('#sort-status'), /sample workflows, not a score/, `AI${n}: sample sort is not scored`);
        await p.click(`[data-close="${panel}"]`);
      }
      await p.click('[data-open="mod-checkpoint"]');
      await p.click('[data-conf="4"]');
      await p.click('[data-close="mod-checkpoint"]');
      await p.evaluate(() => { window.__copied = undefined; });
      await p.click('#gather-work');
      await p.waitForFunction(() => typeof window.__copied === 'string');
      const parsed = CORE.parseSubmission(await p.inputValue('#copy-preview'), 'test_student_text.txt');
      assert.deepStrictEqual(parsed.exceptions, [], `AI${n}: no exceptions: ` + JSON.stringify(parsed.exceptions));
      assert.deepStrictEqual(parsed.responses.map(r => r.slotId), expectOrder[n], `AI${n}: records in play order`);
      assert.strictEqual(parsed.responses.find(r => r.slotId === 'ai-q8').confidence, '4', `AI${n}: confidence on the checkpoint`);
      assert(!/magicschool\.ai/i.test(await p.content()), `AI${n}: no MagicSchool link on the page`);
      await p.setViewportSize({ width: 400, height: 850 });
      assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `AI${n} fits 400px`);
      await ctx.close();
    }

    // 7. The front door preview: today's class comes from the schedule, on the
    // school's date; a day without class says so; the headline is filled.
    global.window = {};
    require('../../assets/data/announcements-schedule.js');
    const days = global.window.BECURRENT_SCHEDULE.days.slice().sort((a, b) => (a.date < b.date ? -1 : 1));
    delete global.window;
    const classDay = days.find(d => (d.agenda || []).some(a => /^after lunch/i.test(a)));
    const dayAfter = iso => new Date(Date.parse(iso + 'T12:00:00Z') + 864e5).toISOString().slice(0, 10);
    const gap = days.map(d => dayAfter(d.date)).find(iso => iso < days[days.length - 1].date && !days.some(d => d.date === iso));
    const nextAfterGap = days.find(d => d.date > gap);
    const afterAll = dayAfter(days[days.length - 1].date);
    // Noon in Indianapolis is 17:00 UTC in winter and 16:00 in summer; 16:30 is noon-ish either way.
    const frontAt = async (iso, width) => {
      const ctx = await browser.newContext({ viewport: { width, height: 900 } });
      const p = await ctx.newPage();
      p.on('pageerror', e => errors.push('front door: ' + e.message));
      await p.clock.install({ time: new Date(iso + 'T16:30:00Z') });
      await p.goto(root + '/index.html', { waitUntil: 'load' });
      await p.waitForTimeout(200);
      const state = await p.evaluate(() => ({
        label: document.querySelector('[data-today-label]').textContent,
        title: document.querySelector('[data-today-title]').textContent,
        path: [...document.querySelectorAll('[data-today-path] li')].map(li => li.textContent),
        pathHidden: document.querySelector('.fd-path').hidden,
        lead: document.querySelector('[data-daily-lead-title]').textContent,
        wire: [...document.querySelectorAll('.fd-wire-list li')].filter(li => !li.hidden).map(li => li.querySelector('a').target),
        fits: document.documentElement.scrollWidth <= innerWidth + 1
      }));
      await ctx.close();
      return state;
    };
    const onClass = await frontAt(classDay.date, 1280);
    assert(onClass.label.startsWith('Today in class'), 'a class day is labelled as one: ' + onClass.label);
    assert.strictEqual(onClass.title, classDay.topicTitle, 'today\u2019s topic comes from the schedule');
    const lunchAt = onClass.path.indexOf('Lunch');
    assert(lunchAt > -1 && /^after lunch/i.test(onClass.path[lunchAt + 1]), 'Lunch sits before the after-lunch step: ' + onClass.path);
    assert.strictEqual(onClass.path.length, classDay.agenda.length + 1, 'every agenda step is on the path');
    assert(onClass.lead && !/^Today\u2019s top story$/.test(onClass.lead), 'the headline is filled from the daily news');
    assert(onClass.wire.every(t => t === '_blank'), 'only filled wire slots show');
    const onGap = await frontAt(gap, 1280);
    assert(onGap.label.startsWith('No class today'), 'a day without class says so: ' + onGap.label);
    assert(onGap.title.startsWith('Next class:') && onGap.pathHidden, 'it names the next class and hides the class-day path');
    assert(nextAfterGap && onGap.title.length > 'Next class: '.length, 'the next class is found');
    const offEnd = await frontAt(afterAll, 400);
    assert.strictEqual(offEnd.title, 'No class is scheduled', 'past the schedule, nothing is invented');
    assert(offEnd.fits, 'the front door fits 400px');

    assert.deepStrictEqual(errors, [], 'no page errors');
    console.log('PASS: topic page carry-over, modules, autosave, projector, gather and parse, 400px; front door from the schedule.');
  } finally {
    await browser.close();
    server.close();
  }
})().catch(e => { console.error(e); process.exit(1); });

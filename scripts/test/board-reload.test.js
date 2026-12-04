#!/usr/bin/env node
'use strict';
// The TODAY board is projected all day. It used to reload only when someone
// pressed R, so a board opened before a republish (or before the morning news
// refresh) kept showing the old day with every check green (2026-12-04).
// It now reloads itself at the end of a full cycle once it has been open ten
// minutes. This proves that, and proves it never reloads mid-cycle, while
// paused, on a ?date= preview, or in page mode on a phone.
const assert = require('assert');
const {open} = require('./midterms-browser-helper');

(async () => {
  const {browser, server, root} = await open();
  const pages = [];
  async function board(query, width) {
    const page = await browser.newPage({viewport: {width: width || 1600, height: 900}});
    pages.push(page);
    page.setDefaultTimeout(8000);
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.clock.install({time: new Date('2026-12-04T12:00:00-05:00')});
    let loads = 0;
    page.on('load', () => loads++);
    await page.goto(root + '/announcements.html' + (query || ''));
    await page.waitForTimeout(300);
    const count = await page.evaluate(() => document.getElementById('dots').children.length);
    const active = () => page.evaluate(() => [...document.getElementById('dots').children].findIndex(d => d.classList.contains('is-active')));
    const step = async ms => { await page.clock.fastForward(ms); await page.waitForTimeout(250); };
    const toLast = async () => { while (await active() !== count - 1) await page.keyboard.press('ArrowLeft'); };
    return {page, count, active, step, toLast, loads: () => loads, errors};
  }
  try {
    const b = await board();
    assert(b.count > 1, 'the board has slides to cycle through');
    await b.toLast();
    await b.step(16000);
    assert.strictEqual(b.loads(), 1, 'no reload at a cycle end in the first ten minutes');
    assert.strictEqual(await b.active(), 0, 'the cycle wraps to the first slide');

    await b.step(11 * 60 * 1000);
    assert.strictEqual(b.loads(), 1, 'no reload in the middle of a cycle');

    await b.page.keyboard.press(' ');
    await b.toLast();
    await b.step(60000);
    assert.strictEqual(b.loads(), 1, 'a paused board never reloads');

    await b.page.keyboard.press(' ');
    await b.step(16000);
    await b.page.waitForTimeout(800);
    assert.strictEqual(b.loads(), 2, 'after ten minutes open, the board reloads at the end of a cycle');
    assert.strictEqual(await b.active(), 0, 'and comes back on the first slide');
    assert.deepStrictEqual(b.errors, []);

    const preview = await board('?date=2026-12-04');
    await preview.step(11 * 60 * 1000);
    await preview.toLast();
    await preview.step(16000);
    await preview.page.waitForTimeout(800);
    assert.strictEqual(preview.loads(), 1, 'a ?date= preview never reloads');

    const phone = await board('', 600);
    await phone.step(11 * 60 * 1000);
    await phone.toLast();
    await phone.step(16000);
    await phone.page.waitForTimeout(800);
    assert.strictEqual(phone.loads(), 1, 'page mode (a phone) never reloads under a reader');

    console.log('PASS: TODAY board reloads itself at a cycle end after ten minutes, never mid-cycle, paused, on a preview, or on a phone.');
  } finally {
    for (const p of pages) await p.close().catch(() => {});
    await browser.close();
    server.close();
  }
})().catch(e => { console.error(e.stack || e); process.exit(1); });

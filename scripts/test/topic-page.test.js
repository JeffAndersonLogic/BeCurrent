#!/usr/bin/env node
'use strict';
/**
 * The revamp topic page, offline (docs/revamp/BUILD-PLAN.md, Phase 1).
 *
 * Plumbing only, the way the gate is everywhere else: that the pages reproduce,
 * that every question can be answered and is gathered, that the saved-answer keys
 * are the ones the live page already uses, and that no MagicSchool link reaches a
 * page. How many modules a lesson uses is a teaching choice and is not tested.
 */
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const { MODULES, resolveTopic, renderTopicPage, daysOf } = require('../lib/topic-page');
const { eraOf } = require('../lib/unit-hub-page');

const ROOT = path.resolve(__dirname, '../..');
let checks = 0;
const ok = (cond, msg) => { assert(cond, msg); checks++; };

// 1. The builder reproduces what is committed.
const run = spawnSync(process.execPath, ['scripts/build-topics.js', '--check'], { cwd: ROOT, encoding: 'utf8' });
ok(run.status === 0, 'build-topics.js --check failed:\n' + run.stdout + run.stderr);

// 1b. No generated page depends on today's date. On 2027-01-01 the Iran timeline
// changed by itself overnight, and the failing check above held up the news.
const inYear = year => spawnSync(process.execPath, ['-e', `
  const Real = Date;
  global.Date = class extends Real { constructor(...a) { a.length ? super(...a) : super(Real.UTC(${year}, 6, 1)); } static now() { return Real.UTC(${year}, 6, 1); } };
  process.stdout.write(require('crypto').createHash('sha256').update(JSON.stringify(require('./scripts/build-topics.js').build())).digest('hex'));
`], { cwd: ROOT, encoding: 'utf8' }).stdout;
ok(/^[0-9a-f]{64}$/.test(inYear(2026)) && inYear(2026) === inYear(2031), 'a topic-layout page changes with the calendar year');

// 2. Every topic with a module map, in every unit.
const units = ['scripts/lib/unit-content', 'scripts/lib/topic-content'].flatMap(rel => {
  const dir = path.join(ROOT, rel);
  return fs.readdirSync(dir).filter(f => f.endsWith('.js')).map(f => require(path.join(dir, f)));
});
let pages = 0;
units.forEach(unit => unit.topics.filter(t => t.modules).forEach(topic => {
  pages++;
  const where = `${unit.meta.unitKey} topic ${topic.n}`;
  const { questions } = resolveTopic(unit, topic);
  const html = renderTopicPage(unit, topic, { depth: 2 });

  // Every question is on the page exactly once, and the IDs are unique.
  ok(questions.length === topic.questions.length, `${where}: ${questions.length} of ${topic.questions.length} questions placed`);
  const slots = (html.match(/data-slot="([^"]+)"/g) || []).map(m => m.slice(11, -1));
  ok(slots.length === topic.questions.length, `${where}: ${slots.length} answer boxes for ${topic.questions.length} questions`);
  ok(new Set(slots).size === slots.length, `${where}: a response ID is used twice`);
  const ids = (html.match(/\sid="([^"]+)"/g) || []).map(m => m.trim().slice(4, -1));
  ok(new Set(ids).size === ids.length, `${where}: duplicate id on the page: ${ids.filter((x, i) => ids.indexOf(x) !== i)}`);

  // Gather reads [data-capture]: every answer box and the sort, nothing else.
  const captures = (html.match(/data-capture="/g) || []).length;
  const sorted = Object.values(topic.modules).some(m => m && m.sort);
  ok(captures === slots.length + (sorted ? 1 : 0),
    `${where}: ${captures} capture points, expected every question plus the sort`);

  // The page reads the prefix the content file names.
  ok(html.includes(`data-prefix="${topic.capture.prefix}"`), `${where}: page does not carry capture.prefix`);

  // A watch-only topic has no way to file, so it must not look as if it does; every
  // other topic must have its Gather button.
  ok(html.includes('id="gather-work"') === (topic.submit !== false), `${where}: the Gather button does not match submit`);

  // Local pictures exist at the address the page will ask for.
  (html.match(/<img src="\.\.\/\.\.\/([^"]+)"/g) || []).forEach(m => {
    const rel = m.replace(/^<img src="\.\.\/\.\.\//, '').slice(0, -1);
    ok(fs.existsSync(path.join(ROOT, rel)), `${where}: no picture at ${rel}`);
  });

  // Each of the seven module cards has exactly one delivery mode.
  MODULES.forEach(m => {
    const card = html.match(new RegExp(`<(button|a|div) [^>]*data-module="${m.id}"[^>]*>`));
    ok(card, `${where}: no card for module ${m.id}`);
    const modes = [/data-open=/, /href="#/, /aria-disabled="true"/].filter(re => re.test(card[0])).length;
    ok(modes === 1, `${where}: module ${m.id} has ${modes} delivery modes`);
  });

  // No MagicSchool room link, ever.
  ok(!/magicschool\.ai|joinCode/i.test(html), `${where}: a MagicSchool link or join code reached the page`);
  ok(!/\bfetch\s*\(|XMLHttpRequest|<form[^>]*action=/i.test(html), `${where}: a capture channel other than Canvas`);
  // No minute counts on a student page.
  // ("60 Minutes" is a news program, so that title, and web addresses,
  // are allowed.)
  ok(!/\b\d+\s*(?:-\s*)?minutes?\b/i.test(html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/\s(?:href|src)="[^"]*"/g, '').replace(/\b60 Minutes\b/g, '')), `${where}: a minute count on a student page`);
}));
ok(pages > 0, 'no topic carries a module map yet');

// 3. Every converted AI topic carries over: the preview uses the live page's exact
// keys and IDs (spring gets new keys only when the unit goes live).
const ai = require('../lib/unit-content/ai');
ai.topics.filter(t => t.modules).forEach(t => {
  const live = fs.readFileSync(path.join(ROOT, 'ai', t.page), 'utf8');
  const liveLesson = (live.match(/data-lesson="([^"]+)"/) || [])[1];
  ok(t.capture.prefix === `bcv2-video-first-${liveLesson}-`, `${t.key} prefix differs from the key family video-first.js uses on the live page`);
  const liveSlots = (live.match(/data-slot="([^"]+)"/g) || []).map(m => m.slice(11, -1)).sort();
  const newSlots = resolveTopic(ai, t).questions.map(q => q.slot).sort();
  ok(JSON.stringify(liveSlots) === JSON.stringify(newSlots), `${t.key} response IDs differ: live ${liveSlots} / new ${newSlots}`);
  ok((live.match(/data-sort-slot="([^"]+)"/) || [])[1] === t.capture.sortSlot, `${t.key} sort slot differs from the live page`);
  ok((live.match(/data-sort-label="([^"]+)"/) || [])[1] === t.capture.sortLabel, `${t.key} sort label differs from the live page`);
  ok((live.match(/data-gather-heading="([^"]+)"/) || [])[1] === t.capture.heading, `${t.key} gather heading differs from the live page`);
});
const ai3 = ai.topics.find(t => t.key === 'ai-t03');

// 3b. The class schedule and the native units agree: every class day of every topic
// is on the schedule, on that date, pointing at that page, and the schedule points
// at no native page on a date the topic does not run.
const sandbox = { window: {} };
require('vm').runInNewContext(fs.readFileSync(path.join(ROOT, 'assets/data/announcements-schedule.js'), 'utf8'), sandbox);
const scheduled = Array.from(sandbox.window.BECURRENT_SCHEDULE.days).filter(d => d.href);
const nativeDir = path.join(ROOT, 'scripts/lib/topic-content');
const native = fs.readdirSync(nativeDir).filter(f => f.endsWith('.js')).map(f => require(path.join(nativeDir, f)));
const wanted = native.flatMap(u => u.topics.flatMap(t => daysOf(t).map(d => `${d} ${u.meta.unitKey}/${t.page}`))).sort();
const onBoard = scheduled.map(d => `${d.date} ${d.href}`).filter(x => native.some(u => x.split(' ')[1].startsWith(u.meta.unitKey + '/'))).sort();
assert.deepStrictEqual(onBoard, wanted, 'the schedule and the native units disagree about which topic runs on which day'); checks++;
native.filter(u => u.meta.exam).forEach(u => ok(sandbox.window.BECURRENT_SCHEDULE.assessments.some(a => a.date === u.meta.exam), `${u.meta.unitKey}: the exam date is not on the schedule`));

// 3c. Concept-card pictures. They are written relative to the page (../assets/...).
native.forEach(u => u.topics.forEach(t => ((t.modules.delivery || {}).cards || []).filter(c => c.image).forEach(c =>
  ok(fs.existsSync(path.join(ROOT, u.meta.unitKey, c.image.src)), `${u.meta.unitKey} ${t.n}: no picture at ${c.image.src}`))));

// 4. The renderer refuses what would lose work or leak a link.
const clone = o => JSON.parse(JSON.stringify(o));
const throwsOn = (mutate, re, msg) => {
  const t = clone(ai3); mutate(t);
  assert.throws(() => resolveTopic(ai, t), re, msg); checks++;
};
throwsOn(t => { t.modules.read.questions = [1]; }, /question 2 is on no module/, 'a question on no module must fail the build');
throwsOn(t => { t.modules.watch.questions = [6, 1]; }, /placed in both/, 'a question in two modules must fail the build');
throwsOn(t => { t.modules.read.questions = [1, 2, 99]; }, /does not exist/, 'a question that does not exist must fail the build');
throwsOn(t => { t.modules.call.magicSchool.steps.push('Join at https://example.org/room'); }, /link or join code/, 'a MagicSchool link must fail the build');
throwsOn(t => { t.submit = false; }, /questions a student would lose/, 'a watch-only topic with questions must fail the build');
throwsOn(t => { t.modules.essay = { title: 'x' }; }, /not one of the seven/, 'an eighth module id must fail the build');

// 5. The timeline only uses dates the content already has.
ok(JSON.stringify(eraOf({ subtitle: 'Reverse History stop · 1980–1988' }, 2026)) === '[1980,1988]', 'era from subtitle');
ok(JSON.stringify(eraOf({ subtitle: 'Current anchor · FRONTLINE Part I' }, 2026)) === '[2026,2026]', 'current anchor is now');
ok(eraOf({ subtitle: 'Geography becomes power' }, 2026) === null, 'no date is not invented');

// 6. The label face is self-hosted.
ok(fs.existsSync(path.join(ROOT, 'assets/fonts/cormorant-garamond-latin-700-normal.woff2')), 'Cormorant Garamond woff2 missing');
ok(fs.existsSync(path.join(ROOT, 'assets/fonts/OFL-Cormorant-Garamond.txt')), 'Cormorant Garamond licence missing');
ok(/--label\s*:/.test(fs.readFileSync(path.join(ROOT, 'assets/css/becurrent-brand.css'), 'utf8')), 'no --label token');

// 7. The front door preview: every unit card opens a page that exists, and the
// page holds to the student-page rules.
const { renderFrontDoor } = require('../lib/front-door');
const door = renderFrontDoor({ preview: true });
const unitLinks = (door.match(/class="fd-(?:unit|earlier)" href="([^"]+)"/g) || []).map(m => m.replace(/.*href="/, '').slice(0, -1));
ok(unitLinks.length >= 6, `front door: ${unitLinks.length} unit cards`);
unitLinks.forEach(href => ok(fs.existsSync(path.join(ROOT, href.split('#')[0])), `front door: ${href} does not exist`));
ok(!/\bfetch\s*\(|XMLHttpRequest|<form[^>]*action=/i.test(door), 'front door: a capture channel other than Canvas');
ok(!/\b\d+\s*(?:-\s*)?minutes?\b/i.test(door), 'front door: a minute count on a student page');
ok(!/magicschool\.ai|joinCode/i.test(door), 'front door: a MagicSchool link');

console.log(`PASS: topic pages, ${pages} built from content, ${checks} checks (keys, gather, delivery, no links, carry-over IDs).`);

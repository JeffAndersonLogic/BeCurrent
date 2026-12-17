'use strict';
/**
 * The revamp front door (docs/revamp/BUILD-PLAN.md, Phase 2).
 *
 * Course → Unit → Topic → Modules, from the top:
 *   1. Today in class: the day's topic and path, filled in the browser from
 *      assets/data/announcements-schedule.js by assets/js/becurrent-home.js. With
 *      no class today it says so and names the next scheduled class, if any.
 *   2. The daily headline and the Current Wire, filled by the existing
 *      assets/js/daily-news-hydrate.js through its data-daily-* hooks, so the
 *      headline rules (the story's own photo or a captioned file photo, a stale
 *      refresh announced as stale) stay in one place.
 *   3. The units: this term's, then the Earlier units shelf
 *      (scripts/lib/front-door-content.js).
 *
 * Live since 2026-12-17 (Jeff: "finish the build and ship it"): scripts/build-index.js
 * writes it to index.html. It replaced scripts/lib/publication-home.html.
 *
 * The class notice (data-class-announcement) is filled by daily-news-hydrate.js
 * from the day's homeAnnouncement; becurrent-home.js shows it only on a day that
 * has one, so it never repeats the topic title.
 */
const path = require('path');
const shelves = require('./front-door-content');

const E = s => String(s == null ? '' : s).replace(/[&<>"']/g, c =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const plain = s => String(s == null ? '' : s).replace(/<[^>]*>/g, '');

// Simple drawn marks for the unit covers. Abstract shapes, not anyone's logo.
const GLYPHS = {
  NL: '<rect x="20" y="30" width="110" height="90"/><path d="M35 50h40M35 70h80M35 90h80M35 105h60"/>',
  AI: '<circle cx="75" cy="75" r="40"/><circle cx="75" cy="75" r="10"/><path d="M75 10v25M75 115v25M10 75h25M115 75h25"/>',
  MT: '<path d="M20 120h110M30 120V70M55 120V70M95 120V70M120 120V70M15 70h120L75 30z"/>',
  IR: '<path d="M140 40a65 65 0 1 0 0 70"/><path d="M140 20v25h-25"/>',
  UA: '<path d="M140 40a65 65 0 1 0 0 70"/><path d="M140 20v25h-25"/>',
  SM: '<rect x="40" y="15" width="70" height="120" rx="12"/><path d="M60 40h30M60 60h30M60 80h20"/>'
};

function resolveUnit(entry) {
  if (!entry.content) return Object.assign({}, entry);
  const unit = require(path.join(__dirname, entry.folder || 'unit-content', entry.content));
  const m = unit.meta;
  return Object.assign({
    name: m.unit,
    href: `${m.unitKey}/index.html`,
    question: m.terminalQuestion,
    size: `${unit.topics.length} topics`
  }, entry);
}

function cover(u, now) {
  return `<div class="fd-cover${now ? ' fd-now' : ''}"><span class="fd-tag">${E(u.type)}</span><span class="fd-code">${E(u.code)}</span><svg viewBox="0 0 150 150" width="150" height="150" aria-hidden="true" focusable="false">${GLYPHS[u.code] || ''}</svg></div>`;
}

function unitCard(u, i) {
  return `<a class="fd-unit" href="${E(u.href)}">${cover(u, i === 0)}<div class="fd-ubody"><span class="bt-label">${E(u.status)}</span><h3>${E(plain(u.name))}</h3>${u.title ? `<p class="fd-utitle">${E(u.title)}</p>` : ''}<p>${E(plain(u.question))}</p><span class="fd-meta">${E(u.size)}</span></div></a>`;
}

function earlierCard(u) {
  return `<a class="fd-earlier" href="${E(u.href)}"><span class="fd-mini" aria-hidden="true">${E(u.code)}</span><span><b>${E(plain(u.name))}</b><span class="fd-meta">${E(u.type)} · ${E(u.size)}</span></span></a>`;
}

function renderFrontDoor(opts) {
  const o = Object.assign({ preview: false }, opts);
  const current = shelves.current.map(resolveUnit);
  const earlier = shelves.earlier.map(resolveUnit);
  const wireSlots = Array.from({ length: 6 }, () =>
    '<li hidden><a data-daily-wire href="daily/index.html">Open today\u2019s verified reporting</a></li>').join('');

  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">${o.preview ? '<meta name="robots" content="noindex,nofollow">' : ''}<title>BeCurrent | Home</title><link rel="icon" href="assets/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="assets/css/becurrent-brand.css"><link rel="stylesheet" href="assets/css/becurrent-topic.css"></head>
<body class="bt fd">
<a class="bt-skip" href="#main">Skip to content</a>
${o.preview ? '<p class="bt-ribbon">Preview of the new front page. Not live: students still see the current one.</p>' : ''}<header class="bt-site"><div class="bt-wrap"><a class="bt-logo" href="index.html"><img src="assets/images/brand/becurrent-wordmark-ink.svg" alt="BeCurrent" width="1786" height="266"></a><nav aria-label="Main navigation"><a href="announcements.html">Today</a><a href="daily/index.html">The Desk</a><a href="#units">Units</a><a href="briefs/index.html">Previous Briefs</a></nav></div></header>
<div class="fd-wire" aria-label="The Current Wire"><div class="bt-wrap fd-wire-inner"><span class="bt-label fd-wire-label">The Current Wire</span><ul class="fd-wire-list">${wireSlots}</ul></div></div>
<main id="main">
<section class="fd-hero" aria-labelledby="today-title"><div class="bt-wrap fd-hero-grid">
<div><span class="bt-label" data-today-label>Today in class</span><h1 id="today-title" data-today-title>Open today\u2019s class board</h1><p class="fd-notice" data-today-notice hidden><a data-class-announcement href="announcements.html">Open today\u2019s class board</a></p><p class="fd-dek" data-today-note>The TODAY board has the class plan and the Canvas assignment.</p><div class="bt-row fd-actions"><a class="bt-btn bt-solid" data-today-link href="announcements.html">Open the TODAY board</a><a class="bt-btn" href="daily/index.html">Open The Desk</a></div></div>
<div class="fd-path"><h2 class="bt-label">Today\u2019s path</h2><ol data-today-path><li>Before lunch: today\u2019s topic</li><li class="fd-lunch">Lunch</li><li>After lunch: CNN 10 and The Desk</li></ol></div>
</div></section>
<section class="fd-lead" aria-labelledby="featured-title"><div class="bt-wrap fd-lead-grid">
<div><span class="bt-label" data-daily-lead-kicker>Today\u2019s top story</span><h2 id="featured-title" data-daily-lead-title>Today\u2019s top story</h2><p class="fd-dek" data-daily-lead-dek>Open the latest verified reporting, then decide why the story matters.</p><div class="bt-row"><a class="bt-btn bt-solid" data-daily-lead-link href="daily/index.html">Read the reporting</a><span class="fd-meta" data-daily-lead-meta>BeCurrent News Desk</span></div><p class="fd-meta fd-board-note">The same story leads the <a href="announcements.html">TODAY board</a> and The Desk.</p></div>
<figure class="fd-photo"><div class="fd-photo-img" data-daily-hero role="img" aria-label="Photograph for today\u2019s top story"></div><figcaption><span data-daily-image-caption></span> <a class="fd-credit" data-daily-image-credit href="#" target="_blank" rel="noopener noreferrer" hidden></a></figcaption></figure>
</div></section>
<section class="bt-band" id="units" aria-labelledby="units-title"><div class="bt-wrap">
<div class="bt-sechead"><div><span class="bt-label">Units</span><h2 class="bt-h2" id="units-title">This spring</h2></div><p class="bt-intro">Each unit opens the same way: a unit question, a path of class days, one page per topic.</p></div>
<div class="fd-units">${current.map(unitCard).join('')}</div>
<div class="fd-shelf"><span class="bt-label">Earlier units</span><h2 class="fd-shelf-h">Open for review</h2><div class="fd-earliers">${earlier.map(earlierCard).join('')}</div></div>
<div class="fd-ladder" aria-label="How the site is organized"><div><span class="bt-label">Course</span><b>BeCurrent</b><p>The front door: today\u2019s class, today\u2019s headline, every unit.</p></div><div><span class="bt-label">Unit</span><b>A theme</b><p>One question carried across a run of class days.</p></div><div><span class="bt-label">Topic</span><b>One class day</b><p>One page per day: the lesson before lunch.</p></div><div><span class="bt-label">Modules</span><b>The toolkit</b><p>Seven numbered parts inside a topic, each holding its own questions.</p></div></div>
</div></section>
</main>
<footer class="bt-foot"><div class="bt-wrap fd-foot">BeCurrent · Current Problems, Issues &amp; Events · <span data-daily-reviewed>Publication dates appear with each story.</span> · <a href="teacher/index.html">Teacher</a></div></footer>
<script src="assets/data/daily-news.js"></script><script src="assets/data/announcements-schedule.js"></script><script src="assets/js/section-photos.js"></script><script src="assets/js/daily-news-hydrate.js"></script><script src="assets/js/becurrent-home.js"></script>
</body></html>
`;
}

module.exports = { renderFrontDoor, resolveUnit };

'use strict';

/**
 * The unit hub: the unit's question, the path of class days, one card per topic
 * with its seven-module strip, and a toolbox. Units whose content file says
 * `meta.renderer: 'reverse-history'` also get the timeline: teaching order down
 * the side, history across, with "now" in red.
 *
 * Revamp Phase 1 (docs/revamp/BUILD-PLAN.md). Used for preview pages only until
 * Phase 2 puts it at each unit's own index.html.
 *
 * The timeline only draws dates that are already in the content: a topic's `era`
 * if it has one, otherwise the year or years in its subtitle ("Reverse History
 * stop · 1980–1988"). A topic with neither is listed without a bar rather than
 * given an invented date. "Current anchor" topics sit at the present.
 */

const { MODULES } = require('./topic-page');

const E = s => String(s == null ? '' : s).replace(/[&<>"']/g, c =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function shortDate(iso) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(iso || ''))) return '';
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d, 12)).toLocaleDateString('en-US',
    { weekday: 'short', month: 'short', day: 'numeric', timeZone: 'UTC' });
}

/** [start, end] years for a topic, or null. `now` is the unit's present year. */
function eraOf(topic, now) {
  if (Array.isArray(topic.era)) return topic.era;
  const text = String(topic.subtitle || '');
  if (/current anchor/i.test(text)) return [now, now];
  const years = (text.match(/\b(1[89]\d\d|20\d\d)\b/g) || []).map(Number);
  if (!years.length) return null;
  return [Math.min(...years), Math.max(...years)];
}

function timeline(unit, now) {
  const rows = unit.topics.map(t => ({ t, era: eraOf(t, now) }));
  const dated = rows.filter(r => r.era);
  if (!dated.length) return '';
  const lo = Math.floor(Math.min(...dated.map(r => r.era[0])) / 10) * 10;
  const hi = now + 1;
  const pct = y => ((y - lo) / (hi - lo)) * 100;
  const ticks = [];
  for (let y = lo; y <= hi; y += Math.max(10, Math.ceil((hi - lo) / 6 / 10) * 10)) ticks.push(y);
  return `<section class="bt-band" aria-labelledby="tl-title"><div class="bt-wrap"><span class="bt-label">Reverse History</span><h2 class="bt-h2" id="tl-title">Start with now, then go back</h2><p class="bt-intro">Each topic is a stop on the way back. Teaching order runs down the side; history runs across.</p><div class="bh-tl"><div class="bh-tlrow bh-scalerow" aria-hidden="true"><span></span><p class="bh-scale">${ticks.map(y => `<span style="left:${pct(y).toFixed(1)}%">${y}</span>`).join('')}<span style="left:100%">Now</span></p></div>${rows.map(({ t, era }) => {
    const label = era ? (era[0] === era[1] ? String(era[0]) : `${era[0]}–${era[1]}`) : 'No single date';
    const isNow = era && era[1] >= now;
    const bar = era ? `<span class="bh-bar${isNow ? ' bh-now' : ''}" style="left:${pct(era[0]).toFixed(1)}%;width:${Math.max(1.2, pct(era[1] + 1) - pct(era[0])).toFixed(1)}%"></span>` : '';
    return `<div class="bh-tlrow"><p class="bh-tlname">Topic ${E(t.n)} · ${E(t.title)}<small>${E(label)}</small></p><div class="bh-track" role="img" aria-label="Topic ${E(t.n)}: ${E(label)}">${bar}</div></div>`;
  }).join('')}<p class="bh-legend"><span><i class="bh-now"></i>The present</span><span><i></i>A stop in the past</span></p></div></div></section>`;
}

/**
 * `opts`:
 *   depth       folders below the site root, for ../ links
 *   hrefFor     topic => link for its card (the live page until a unit converts)
 *   preview     true draws the "not live" ribbon and asks search engines to skip
 *   now         the present year for the timeline (defaults to the last topic date's year)
 *   toolbox     [{ href, title, note }]
 */
function renderUnitHub(unit, opts) {
  const o = Object.assign({ depth: 1, preview: false, toolbox: [] }, opts);
  const up = '../'.repeat(o.depth);
  const meta = unit.meta;
  const topics = unit.topics;
  const dates = topics.map(t => t.date).filter(Boolean).sort();
  const now = o.now || (dates.length ? Number(dates[dates.length - 1].slice(0, 4)) : new Date().getFullYear());
  const hrefFor = o.hrefFor || (t => t.page);
  const reverse = meta.renderer === 'reverse-history';

  const strip = t => t.modules
    ? `<ul class="bh-strip" aria-label="Modules">${MODULES.map(m => `<li class="${t.modules[m.id] ? '' : 'bh-off'}">${m.num} ${E(m.name)}</li>`).join('')}</ul>` : '';
  const card = t => `<article class="bh-topic"><span class="bt-label">Topic ${E(t.n)}${t.date ? ' · ' + E(shortDate(t.date)) : ''}</span><h3>${E(t.title)}</h3>${t.question ? `<p class="bh-q">${E(t.question)}</p>` : t.subtitle ? `<p class="bh-q">${E(t.subtitle)}</p>` : ''}${strip(t)}<a class="bh-go" href="${E(hrefFor(t))}">Open Topic ${E(t.n)}<span class="bt-sr">: ${E(t.title)}</span> →</a></article>`;
  const side = [
    ['Topics', String(topics.length)],
    dates.length ? (dates[0] === dates[dates.length - 1] ? ['Date', shortDate(dates[0])]
      : ['Runs', `${shortDate(dates[0])} to ${shortDate(dates[dates.length - 1])}`]) : null,
    meta.code ? ['Course code', meta.code] : null
  ].filter(Boolean);

  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">${o.preview ? '<meta name="robots" content="noindex,nofollow">' : ''}<title>${E(meta.unit)} | BeCurrent</title><link rel="icon" href="${up}assets/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="${up}assets/css/becurrent-brand.css"><link rel="stylesheet" href="${up}assets/css/becurrent-topic.css"></head>
<body class="bt bt-hub">
<a class="bt-skip" href="#main">Skip to the unit</a>
${o.preview ? '<p class="bt-ribbon">Preview of the new layout. Not live: students still use the current page.</p>' : ''}<header class="bt-site"><div class="bt-wrap"><a class="bt-logo" href="${up}index.html"><img src="${up}assets/images/brand/becurrent-wordmark-ink.svg" alt="BeCurrent" width="1786" height="266"></a><nav aria-label="Course"><a href="${up}index.html">All units</a><a href="${up}announcements.html">Today</a><a href="${up}daily/index.html">The Desk</a></nav></div></header>
<main id="main">
<header class="bh-head"><div class="bt-wrap bh-head-grid"><div><p class="bt-crumbs"><a href="${up}index.html">BeCurrent</a> / ${E(meta.unit)}</p><span class="bt-label">${reverse ? 'Reverse History investigation' : 'Unit'}${meta.code ? ' · ' + E(meta.code) : ''}</span><h1>${E(meta.unit)}</h1>${meta.terminalQuestion ? `<p class="bh-bigq">${E(meta.terminalQuestion)}</p>` : ''}</div><dl class="bh-side">${side.map(([k, v]) => `<div><dt>${E(k)}</dt><dd>${E(v)}</dd></div>`).join('')}</dl></div></header>
<section class="bt-band" aria-labelledby="path-title"><div class="bt-wrap"><span class="bt-label">The path</span><h2 class="bt-h2" id="path-title">${topics.length} class day${topics.length === 1 ? '' : 's'}</h2><ol class="bh-path">${topics.map(t => `<li><b>${E(t.n)}</b>${E(t.date ? shortDate(t.date) : 'Topic ' + t.n)}</li>`).join('')}</ol>${meta.overview ? `<p class="bt-intro">${E(meta.overview)}</p>` : ''}</div></section>
${reverse ? timeline(unit, now) : ''}
<section class="bt-band" aria-labelledby="topics-title"><div class="bt-wrap"><span class="bt-label">Topics</span><h2 class="bt-h2" id="topics-title">Every topic in this unit</h2><div class="bh-topics" style="margin-top:22px">${topics.map(card).join('')}</div></div></section>
${o.toolbox.length ? `<section class="bt-band" aria-labelledby="tools-title"><div class="bt-wrap"><span class="bt-label">Toolbox</span><h2 class="bt-h2" id="tools-title">When you need it</h2><div class="bh-toolbox">${o.toolbox.map(x => `<a href="${E(x.href)}"><b>${E(x.title)}</b><span>${E(x.note)}</span></a>`).join('')}</div></div></section>` : ''}
</main>
<footer class="bt-foot"><div class="bt-wrap">BeCurrent · ${E(meta.unit)}${meta.reviewed ? ` · Sources reviewed ${E(meta.reviewed)}` : ''}</div></footer>
</body></html>
`;
}

module.exports = { renderUnitHub, eraOf };

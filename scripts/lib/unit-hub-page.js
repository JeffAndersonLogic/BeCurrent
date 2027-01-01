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

const { MODULES, daysOf } = require('./topic-page');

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
  if (!now) throw new Error(`${unit.meta.unitKey}: the timeline needs a topic date or meta.reviewed to know the present year`);
  const rows = unit.topics.map(t => ({ t, era: eraOf(t, now) }));
  const dated = rows.filter(r => r.era);
  if (!dated.length) return '';
  const lo = Math.floor(Math.min(...dated.map(r => r.era[0])) / 10) * 10;
  const hi = now + 1;
  const pct = y => ((y - lo) / (hi - lo)) * 100;
  const ticks = [];
  for (let y = lo; y <= hi; y += Math.max(10, Math.ceil((hi - lo) / 6 / 10) * 10)) ticks.push(y);
  return `<section class="bt-band" id="timeline" aria-labelledby="tl-title"><div class="bt-wrap"><div class="bt-banner"><div><span class="bt-label">Reverse History</span><h2 class="bt-h2" id="tl-title">Now, then back</h2><p>Start with the present, then go back. Each topic is a stop on the way back. Teaching order runs down the side; history runs across.</p></div></div><div class="bh-tl"><div class="bh-tlrow bh-scalerow" aria-hidden="true"><span></span><p class="bh-scale">${ticks.map(y => `<span style="left:${pct(y).toFixed(1)}%">${y}</span>`).join('')}<span style="left:100%">Now</span></p></div>${rows.map(({ t, era }) => {
    const label = era ? (era[0] === era[1] ? String(era[0]) : `${era[0]}–${era[1]}`) : 'No single date';
    const isNow = era && era[1] >= now;
    const bar = era ? `<span class="bh-bar${isNow ? ' bh-now' : ''}" style="left:${pct(era[0]).toFixed(1)}%;width:${Math.max(1.2, pct(era[1] + 1) - pct(era[0])).toFixed(1)}%"></span>` : '';
    return `<div class="bh-tlrow"><p class="bh-tlname">Topic ${E(t.n)} · ${E(t.title)}<small>${E(label)}</small></p><div class="bh-track" role="img" aria-label="Topic ${E(t.n)}: ${E(label)}">${bar}</div></div>`;
  }).join('')}<p class="bh-legend"><span><i class="bh-now"></i>The present</span><span><i></i>A stop in the past</span></p></div></div></section>`;
}

// The path as tear-off calendar leaves: month across the top, the day large.
// A topic that runs two days gets two leaves.
const leaves = t => (daysOf(t).length ? daysOf(t) : ['']).map(d => leaf(t, d)).join('');
function leaf(t, date) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(date || ''))) return `<li><span class="bh-mon">Topic</span><b>${E(t.n)}</b><span class="bh-wd">Undated</span></li>`;
  const [y, m, d] = date.split('-').map(Number);
  const at = new Date(Date.UTC(y, m - 1, d, 12));
  const f = o => at.toLocaleDateString('en-US', Object.assign({ timeZone: 'UTC' }, o));
  return `<li><span class="bh-mon">${E(f({ month: 'short' }))}</span><b>${d}</b><span class="bh-wd">${E(f({ weekday: 'short' }))} · Topic ${E(t.n)}</span></li>`;
}

// The unit exam closes the path. It is a date, never a link: no exam is on this site.
function examLeaf(date) {
  const [y, m, d] = date.split('-').map(Number);
  const f = o => new Date(Date.UTC(y, m - 1, d, 12)).toLocaleDateString('en-US', Object.assign({ timeZone: 'UTC' }, o));
  return `<li><span class="bh-mon">${E(f({ month: 'short' }))}</span><b>${d}</b><span class="bh-wd">${E(f({ weekday: 'short' }))} · Exam</span></li>`;
}

// A dark banner that opens a section, as on the topic pages.
const banner = (eyebrow, id, title, text) =>
  `<div class="bt-banner"><div><span class="bt-label">${E(eyebrow)}</span><h2 class="bt-h2" id="${id}">${E(title)}</h2>${text ? `<p>${E(text)}</p>` : ''}</div></div>`;

/**
 * `opts`:
 *   depth       folders below the site root, for ../ links
 *   hrefFor     topic => link for its card (the live page until a unit converts)
 *   preview     true draws the "not live" ribbon and asks search engines to skip
 *   now         the present year for the timeline (defaults to the last topic date's
 *               year, then to the year the unit's sources were reviewed)
 *   toolbox     [{ href, title, note }]
 */
function renderUnitHub(unit, opts) {
  const o = Object.assign({ depth: 1, preview: false, toolbox: [] }, opts);
  const up = '../'.repeat(o.depth);
  const meta = unit.meta;
  const topics = unit.topics;
  const dates = topics.flatMap(daysOf).sort();
  // Undated topics still count as the one day each of them is.
  const classDays = topics.reduce((n, t) => n + Math.max(1, daysOf(t).length), 0);
  // Never the clock: a generated page that reads today's date stops matching its
  // source on January 1, and the failing check then blocks every other change,
  // the daily news refresh included (2027-01-01).
  const now = o.now || Number(String(dates[dates.length - 1] || meta.reviewed || '').slice(0, 4));
  const hrefFor = o.hrefFor || (t => t.page);
  const reverse = meta.renderer === 'reverse-history';
  const tl = reverse ? timeline(unit, now) : '';

  const strip = t => t.modules
    ? `<ul class="bh-strip" aria-label="Modules">${MODULES.map(m => `<li class="${t.modules[m.id] ? '' : 'bh-off'}" title="${E(m.name)}${t.modules[m.id] ? '' : ': not used'}"><span aria-hidden="true">${m.num}</span><span class="bt-sr">${m.num} ${E(m.name)}${t.modules[m.id] ? '' : ', not used'}</span></li>`).join('')}</ul>` : '';
  const used = t => t.modules ? MODULES.filter(m => t.modules[m.id]).length : 0;
  const card = t => `<article class="bh-topic"><span class="bh-numeral" aria-hidden="true">${String(t.n).padStart(2, '0')}</span><span class="bt-label">Topic ${E(t.n)}${daysOf(t).length ? ' · ' + E(daysOf(t).map(shortDate).join(' and ')) : ''}</span><h3>${E(t.title)}</h3>${t.question ? `<p class="bh-q">${E(t.question)}</p>` : t.subtitle ? `<p class="bh-q">${E(t.subtitle)}</p>` : ''}${strip(t)}${t.modules ? `<p class="bh-count">${used(t)} of 7 modules${t.submit === false ? ' · nothing to turn in' : ' today'}</p>` : ''}<a class="bh-go" href="${E(hrefFor(t))}">Open Topic ${E(t.n)}<span class="bt-sr">: ${E(t.title)}</span> →</a></article>`;
  const side = [
    ['Topics', String(topics.length)],
    dates.length ? (dates[0] === dates[dates.length - 1] ? ['Date', shortDate(dates[0])]
      : ['Runs', `${shortDate(dates[0])} to ${shortDate(dates[dates.length - 1])}`]) : null,
    meta.code ? ['Course code', meta.code] : null
  ].filter(Boolean);
  const runs = dates.length ? (dates[0] === dates[dates.length - 1] ? shortDate(dates[0]) : `${shortDate(dates[0])} to ${shortDate(dates[dates.length - 1])}`) : 'Dates to come';

  const quick = [
    topics.length ? `<a class="bt-pillbtn bt-pill-solid" href="${E(hrefFor(topics[0]))}">Start Topic ${E(topics[0].n)}</a>` : '',
    '<a class="bt-pillbtn" href="#topics">Topics</a>',
    tl ? '<a class="bt-pillbtn" href="#timeline">Timeline</a>' : '',
    o.toolbox.length ? '<a class="bt-pillbtn" href="#tools">Toolbox</a>' : ''
  ].join('');

  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">${o.preview ? '<meta name="robots" content="noindex,nofollow">' : ''}<title>${E(meta.unit)} | BeCurrent</title><link rel="icon" href="${up}assets/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="${up}assets/css/becurrent-brand.css"><link rel="stylesheet" href="${up}assets/css/becurrent-topic.css"></head>
<body class="bt bt-hub">
<a class="bt-skip" href="#main">Skip to the unit</a>
${o.preview ? '<p class="bt-ribbon">Preview of the new layout. Not live: students still use the current page.</p>' : ''}<header class="bt-site"><div class="bt-wrap"><a class="bt-logo" href="${up}index.html"><img src="${up}assets/images/brand/becurrent-wordmark-ink.svg" alt="BeCurrent" width="1786" height="266"></a><nav aria-label="Course"><a href="${up}index.html">All units</a><a href="${up}announcements.html">Today</a><a href="${up}daily/index.html">The Desk</a></nav></div></header>
<main id="main">
<section class="bt-hero" aria-labelledby="unit-title"><div class="bt-wrap"><div class="bt-herocard">
<p class="bt-nameplate"><span>${reverse ? 'Reverse History investigation' : 'Unit'}</span><span class="bt-np-mid">${E(meta.code || 'BeCurrent')}</span><span>${E(runs)}</span></p>
<p class="bt-crumbs"><a href="${up}index.html">BeCurrent</a> / ${E(meta.unit)}</p>
<h1 id="unit-title">${E(meta.unit)}</h1>
${meta.terminalQuestion ? `<blockquote class="bt-tq"><span class="bt-label">The unit question</span><p>${E(meta.terminalQuestion)}</p></blockquote>` : ''}
<dl class="bh-side">${side.map(([k, v]) => `<div><dt>${E(k)}</dt><dd>${E(v)}</dd></div>`).join('')}</dl>
<div class="bt-quick">${quick}</div>
</div></div></section>
<section class="bt-band" aria-labelledby="path-title"><div class="bt-wrap">${banner('The path', 'path-title', `${classDays} class day${classDays === 1 ? '' : 's'}`, meta.overview || '')}<ol class="bh-path">${topics.map(leaves).join('')}${meta.exam ? examLeaf(meta.exam) : ''}</ol></div></section>
${tl}
<section class="bt-band" id="topics" aria-labelledby="topics-title"><div class="bt-wrap">${banner('The topics', 'topics-title', 'Every topic', `${classDays === topics.length ? 'One topic is one class day.' : 'Most topics are one class day.'} Each opens on its own page with the same seven modules; the strip shows which ones it uses.`)}<div class="bh-topics">${topics.map(card).join('')}</div></div></section>
${o.toolbox.length ? `<section class="bt-band" id="tools" aria-labelledby="tools-title"><div class="bt-wrap">${banner('Toolbox', 'tools-title', 'When you need it', '')}<div class="bh-toolbox">${o.toolbox.map(x => `<a href="${E(x.href)}"><b>${E(x.title)}</b><span>${E(x.note)}</span></a>`).join('')}</div></div></section>` : ''}
</main>
<footer class="bt-foot"><div class="bt-wrap"><img src="${up}assets/images/brand/becurrent-wordmark.svg" alt="BeCurrent" width="1786" height="266"><p>${E(meta.unit)}</p>${meta.reviewed ? `<p class="bt-meta">Sources reviewed ${E(meta.reviewed)}</p>` : ''}</div></footer>
</body></html>
`;
}

module.exports = { renderUnitHub, eraOf };

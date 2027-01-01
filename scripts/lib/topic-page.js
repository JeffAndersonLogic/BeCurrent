'use strict';

/**
 * The topic page: one class day, seven fixed modules, one Save Your Work panel.
 *
 * This is the revamp's shared renderer (docs/revamp/BUILD-PLAN.md, Phase 1). Every
 * unit is meant to end up drawn by it, the way BeHistorical draws every topic with
 * one renderer. Until a unit's own phase it is used only for preview pages.
 *
 * What it reads from a topic in scripts/lib/unit-content/<unit>.js:
 *
 *   capture   where answers are saved and how the Canvas paste names them. Copied
 *             from the page the topic replaces, never invented, so an answer typed
 *             on the old page is already in the new one.
 *   modules   an object keyed by the seven fixed ids below. A module set to null
 *             (or left out) is drawn dimmed as "Not used today".
 *
 * Inside a module (all optional): `chapters` (a number, or { ch, paras, title } for
 * part of one), `terms` (pairs, or a path such as "magicSchool.glossary"), `boxes`
 * (a label and a topic field, shown in that field's own words), `sort`,
 * `magicSchool`, `questions`, and `stages`: a lead line, a reading, an evidence desk
 * or the MagicSchool block, then the questions that part leads to, so a chatbot
 * game's rounds keep their play order on the page and in Gather.
 *
 * A topic with `submit: false` has nothing to file (Jeff, 2027-01-01: the opening
 * day, the year-in-review day and the film days are watched and talked through,
 * with no Canvas work). It may not carry questions, and the page draws no filing
 * desk, progress line or Gather button, so nobody hunts for an assignment that does
 * not exist. A topic that runs more than one class day lists them in `dates`;
 * `date` is the first of them.
 *
 * Questions are named by number, so their text and help stay in the topic's own
 * `questions` list and the module map cannot disagree with it. Every question has
 * to be placed in exactly one module; `resolveTopic` throws otherwise, because a
 * question that is on no module is a question no student can answer and that no
 * Gather will collect.
 *
 * The seven modules are a renderer default, not a gate rule: validate.js checks the
 * plumbing (every question gathered, the saved-answer keys, one delivery mode per
 * module), never how many modules a lesson uses.
 */

const { CONFIDENCE_WORDS } = require('./brief-capture-block');

// The fixed set, always in this order. `delivery` is how the card opens: a modal
// pop-out, or a jump to a section on the page. Exactly one per module.
const MODULES = [
  { id: 'read', num: '01', name: 'The Read', delivery: 'modal', kind: 'Reading and key terms' },
  { id: 'watch', num: '02', name: 'Watch', delivery: 'modal', kind: 'Clips open in a new tab' },
  { id: 'delivery', num: '03', name: 'Content Delivery', delivery: 'jump', kind: 'Concept cards' },
  { id: 'source', num: '04', name: 'Source Lab', delivery: 'modal', kind: 'Original sources' },
  { id: 'trace', num: '05', name: 'Trace It Back', delivery: 'modal', kind: 'Reverse History' },
  { id: 'call', num: '06', name: 'Make the Call', delivery: 'modal', kind: 'Sort and decide' },
  { id: 'checkpoint', num: '07', name: 'Checkpoint', delivery: 'modal', kind: 'Closing question' }
];

// Simple line icons, drawn inline so the page makes no extra request.
const ICONS = {
  read: '<path d="M4 5.5C6.5 4.5 9.5 4.5 12 6c2.5-1.5 5.5-1.5 8-.5V19c-2.5-1-5.5-1-8 .5-2.5-1.5-5.5-1.5-8-.5z"/><path d="M12 6v13.5"/>',
  watch: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 9.5v5l4.5-2.5z"/>',
  delivery: '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M12 16v4M8 20h8"/>',
  source: '<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h5M10 16h5"/>',
  trace: '<path d="M20 12H5M9 8l-4 4 4 4"/><circle cx="19" cy="12" r="1.5"/>',
  call: '<path d="M12 4v16M6 8l-3 6h6zM18 8l-3 6h6zM6 8h12"/>',
  checkpoint: '<path d="M5 12.5l4.5 4.5L19 7.5"/>'
};

const E = s => String(s == null ? '' : s).replace(/[&<>"']/g, c =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const fill = (template, n) => String(template).replace(/\{n\}/g, n);
const icon = id => `<svg class="bt-ico" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">${ICONS[id]}</svg>`;

function longDate(iso) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(iso || ''))) return '';
  const [y, m, d] = iso.split('-').map(Number);
  // Noon UTC, so no time zone can move the date to the day before.
  return new Date(Date.UTC(y, m - 1, d, 12)).toLocaleDateString('en-US',
    { weekday: 'long', month: 'long', day: 'numeric', timeZone: 'UTC' });
}

// Every class day a topic runs, in order. Most run one.
const daysOf = topic => (topic.dates && topic.dates.length ? topic.dates : [topic.date]).filter(Boolean);

/**
 * Turn a topic's module map into the list the page draws, with every question
 * resolved to its saved-answer ID. Throws on anything that would lose work.
 */
function resolveTopic(unit, topic) {
  const where = `${unit.meta.unitKey} ${topic.key}`;
  const capture = topic.capture;
  if (!capture || !capture.prefix || !capture.slot || !capture.textKey) {
    throw new Error(`${where}: a topic page needs capture.prefix, capture.slot and capture.textKey`);
  }
  if (!topic.modules) throw new Error(`${where}: no modules`);
  if (topic.submit === false && (topic.questions || []).length) {
    throw new Error(`${where}: submit is false, so the page has no Gather button, but it has questions a student would lose`);
  }
  if (topic.dates && topic.date !== topic.dates[0]) throw new Error(`${where}: date must be the first of dates`);
  Object.keys(topic.modules).forEach(id => {
    if (!MODULES.some(m => m.id === id)) throw new Error(`${where}: "${id}" is not one of the seven modules`);
  });

  const seen = new Map();
  const questionOf = (ref, moduleId) => {
    const n = Number(ref);
    const q = (topic.questions || [])[n - 1];
    if (!Number.isInteger(n) || !q) throw new Error(`${where}: module ${moduleId} names question ${ref}, which does not exist`);
    if (seen.has(n)) throw new Error(`${where}: question ${n} is placed in both ${seen.get(n)} and ${moduleId}`);
    seen.set(n, moduleId);
    return {
      n,
      slot: fill(capture.slot, n),
      label: fill(capture.label || 'Question {n}', n),
      prompt: q.text,
      startHere: q.startHere || '',
      pushFurther: q.pushFurther || '',
      module: moduleId
    };
  };

  const modules = MODULES.map(def => {
    const content = topic.modules[def.id] || null;
    if (!content) return Object.assign({}, def, { used: false });
    if (content.magicSchool) {
      const ms = content.magicSchool === true ? {} : content.magicSchool;
      (ms.port || []).forEach(n => {
        if (!(topic.questions || [])[n - 1]) throw new Error(`${where}: the MagicSchool message names question ${n}, which does not exist`);
      });
      const blob = JSON.stringify(content.magicSchool);
      if (/https?:|joinCode|join\s*code/i.test(blob)) {
        throw new Error(`${where}: the MagicSchool block in ${def.id} carries a link or join code. `
          + 'Links stay in the Canvas assignment only.');
      }
    }
    // Questions either sit at the end of the module or inside one of its stages
    // (a stage is a reading, an activity and the questions it leads to, so a
    // chatbot game's rounds keep their play order). Stage questions come first in
    // the page, so they are resolved first and Gather meets them in that order.
    const stageQs = (content.stages || []).flatMap((st, k) =>
      (st.questions || []).map(ref => Object.assign(questionOf(ref, def.id), { stage: k })));
    return Object.assign({}, def, { used: true, content,
      questions: stageQs.concat((content.questions || []).map(ref => questionOf(ref, def.id))) });
  });

  (topic.questions || []).forEach((q, i) => {
    if (!seen.has(i + 1)) throw new Error(`${where}: question ${i + 1} is on no module, so no student can answer it`);
  });

  // The sort is one capture point with fixed element ids: one module, and only if
  // the topic has a sort to draw.
  const sorted = modules.filter(m => m.used && m.content.sort);
  if (sorted.length > 1) throw new Error(`${where}: the sort is placed in ${sorted.map(m => m.id).join(' and ')}`);
  if (sorted.length && !topic.sort) throw new Error(`${where}: module ${sorted[0].id} shows a sort, but the topic has none`);

  const delivery = modules.find(m => m.id === 'delivery');
  if (delivery.used && !(delivery.content.cards || []).length) {
    throw new Error(`${where}: Content Delivery is used but has no concept cards`);
  }
  return { modules, questions: modules.flatMap(m => m.questions || []) };
}

// ── Pieces ───────────────────────────────────────────────────────────────────

// A chapter is named by number, or as { ch, paras, title } to use part of one
// (a chapter whose first half belongs to one module and second half to another).
function paragraphs(topic, refs) {
  return (refs || []).map(ref => {
    const part = typeof ref === 'object' ? ref : { ch: ref };
    const ch = topic.chapters[part.ch];
    if (!ch) throw new Error(`${topic.key}: no chapter ${part.ch}`);
    const paras = part.paras ? part.paras.map(i => {
      if (ch.paragraphs[i] == null) throw new Error(`${topic.key}: chapter ${part.ch} has no paragraph ${i}`);
      return ch.paragraphs[i];
    }) : ch.paragraphs;
    return `<div class="bt-reading"><h3 class="bt-sh">${E(part.title || ch.title)}</h3>${paras.map(p => `<p>${E(p)}</p>`).join('')}</div>`;
  }).join('');
}

// A value named by its path in the topic ("magicSchool.workplace"), so a box on
// the new page shows the same words as the live page instead of a second copy.
function field(topic, path) {
  const v = String(path).split('.').reduce((o, k) => (o == null ? o : o[k]), topic);
  if (v == null || v === '') throw new Error(`${topic.key}: no ${path}`);
  return v;
}

function boxes(topic, list) {
  return (list || []).map(b => {
    let v = b.text || field(topic, b.field);
    let label = b.label;
    // Text that opens with its own capitalised label ("CONSTRUCTED WORKPLACE
    // EXAMPLE - not a real company policy: ...") gives the box that label, so the
    // words are not shown twice. The qualifier after the dash stays in the text.
    const lead = typeof v === 'string' && !label && v.match(/^([A-Z][A-Z ]+[A-Z])(?:\s+-\s+([^:]+))?:\s*/);
    if (lead) {
      label = lead[1].charAt(0) + lead[1].slice(1).toLowerCase();
      v = (lead[2] ? lead[2].charAt(0).toUpperCase() + lead[2].slice(1) + '. ' : '') + v.slice(lead[0].length);
    }
    const body = Array.isArray(v) ? `<ul>${v.map(x => `<li>${E(x)}</li>`).join('')}</ul>` : `<p>${E(v)}</p>`;
    return `<div class="bt-box${b.red ? ' bt-box-red' : ''}"><span class="bt-label">${E(label || '')}</span>${body}</div>`;
  }).join('');
}

function questionBlock(q, opts) {
  const conf = opts && opts.confidence ? ' data-confidence="checkpoint"' : '';
  return `<div class="bt-qa"><span class="bt-qn" aria-hidden="true">${E(q.n)}</span><label for="${E(q.slot)}"><span class="bt-label">${E(q.label)}</span>${E(q.prompt)}</label>`
    + `<textarea id="${E(q.slot)}" data-capture="text" data-slot="${E(q.slot)}" data-label="${E(q.label)}" data-prompt="${E(q.prompt)}" data-module="${E(q.module)}"${conf} rows="4"></textarea>`
    + `<p class="bt-qmeta" aria-hidden="true"><span data-wc="${E(q.slot)}">No words yet</span><span class="bt-saved" data-saved="${E(q.slot)}" hidden>Saved on this device</span></p>`
    + (q.startHere ? `<details><summary>Start here</summary><p>${E(q.startHere)}</p></details>` : '')
    + (q.pushFurther ? `<details><summary>Push further (optional)</summary><p>${E(q.pushFurther)}</p></details>` : '')
    + '</div>';
}

// The module's closing questions: the ones that are not inside a stage.
function questionsOf(m, opts) {
  return (m.questions || []).filter(q => q.stage == null).map(q => questionBlock(q, opts)).join('');
}

// An evidence desk: dated sources side by side, each with what it does and does
// not establish. Desks live in the topic (`desks`, or magicSchool.evidenceDesks in a chatbot
// lesson) and are named by id, so the live page and this one show the same passages.
function evidenceDesk(topic, id) {
  const ms = topic.magicSchool || {};
  const desk = (topic.desks || []).concat(ms.evidenceDesks || []).find(d => d.id === id);
  if (!desk) throw new Error(`${topic.key}: no evidence desk ${id}`);
  const table = desk.comparison && ms.comparison
    ? `<div class="bt-table"><table><caption>A dated comparison, not a forecast</caption><thead><tr><th scope="col">Compare</th>${desk.cards.map(c => `<th scope="col">Source ${E(String(c.id).toUpperCase())}</th>`).join('')}</tr></thead><tbody>${ms.comparison.map(([label, ...cells]) => `<tr><th scope="row">${E(label)}</th>${cells.map(x => `<td>${E(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
      + (ms.numberExample ? boxes(topic, [{ field: 'magicSchool.numberExample', red: true }]) : '') : '';
  const card = c => `<article class="bt-src"><span class="bt-label">Source ${E(String(c.id).toUpperCase())}</span><h3>${E(c.title)}</h3><p class="bt-meta">${E(c.author)}. ${E(c.date)}.</p>`
    + (c.excerpt ? `<blockquote>${E(c.excerpt)}</blockquote><p class="bt-meta">${E(c.location)} ${E(c.excerptNote || '')}</p>` : '')
    + `<details><summary>${c.excerpt ? 'Checking notes' : 'What it found'}</summary><p>${E(c.summary)}</p><p><strong>What this does not establish:</strong> ${E(c.limit)}</p></details>`
    + `<a class="bt-out" href="${E(c.url)}" target="_blank" rel="noopener noreferrer">Open the original<span class="bt-sr"> (${E(c.title)})</span> ↗</a></article>`;
  return `<div class="bt-box"><span class="bt-label">${E(desk.title)}</span><p>${E(desk.directions)}</p></div>${table}<div class="bt-srcs">${desk.cards.map(card).join('')}</div>`;
}

// Stages: each one is a lead line, its reading, an optional desk or MagicSchool
// block, and then the questions it leads to.
function stagesOf(topic, m) {
  const st = m.content.stages || [];
  return st.map((s, k) => {
    const lead = s.lead === true ? (topic.chapters[typeof s.chapters[0] === 'object' ? s.chapters[0].ch : s.chapters[0]] || {}).activity : s.lead;
    return `<div class="bt-stage"><span class="bt-label">${E(s.label || `Part ${k + 1} of ${st.length}`)}</span>${lead ? `<p class="bt-lead">${E(lead)}</p>` : ''}`
      + paragraphs(topic, s.chapters) + boxes(topic, s.boxes)
      + (s.desk ? evidenceDesk(topic, s.desk) : '')
      + (s.magicSchool ? magicSchoolBlock(topic, m.content.magicSchool) : '')
      + m.questions.filter(q => q.stage === k).map(q => questionBlock(q)).join('') + '</div>';
  }).join('');
}

function readBody(topic, m) {
  const c = m.content;
  const scenario = c.scenario && topic.magicSchool && topic.magicSchool.scenario
    ? `<div class="bt-box bt-box-red"><span class="bt-label">Your first decision</span><p>${E(topic.magicSchool.scenario)}</p></div>` : '';
  // Terms are listed in the map, or named by path ("magicSchool.glossary").
  const termList = typeof c.terms === 'string' ? field(topic, c.terms) : (c.terms || []);
  const terms = termList.length
    ? `<div class="bt-box"><span class="bt-label">Key terms</span><dl class="bt-terms">${termList.map(([t, d]) => `<dt>${E(t)}</dt><dd>${E(d)}</dd>`).join('')}</dl></div>` : '';
  return paragraphs(topic, c.chapters) + terms + scenario + boxes(topic, c.boxes)
    + (c.magicSchool && !(c.stages || []).some(s => s.magicSchool) ? magicSchoolBlock(topic, c.magicSchool) : '')
    + stagesOf(topic, m) + questionsOf(m) + (c.sort ? sortBlock(topic) : '');
}

// A clip's still, saved locally (assets/images/clips/) and credited under it.
// The still is a second route to the same link, so it is hidden from the
// keyboard and from screen readers; the card's own link stays the control.
function thumb(topic, v) {
  if (!v.thumb) return '';
  return `<a class="bt-thumb" href="${E(v.url)}" target="_blank" rel="noopener noreferrer" tabindex="-1" aria-hidden="true">`
    + `<img src="${E((topic._up || '') + v.thumb)}" alt="" width="640" height="360" loading="lazy">`
    + `<span class="bt-play"></span><span class="bt-vpill">Video clip</span></a>`
    + `<p class="bt-credit">Still from the video. ${E(v.source)}.</p>`;
}

function watchBody(topic, m) {
  const c = m.content;
  const vids = (c.videos || []).map(i => {
    const v = (topic.openingVideos || [])[i];
    if (!v) throw new Error(`${topic.key}: no opening video ${i}`);
    return v;
  });
  // An optional review clip (the topic's `clip`) says so on its card.
  if (c.clip) {
    if (!topic.clip) throw new Error(`${topic.key}: the watch module names a clip, but the topic has none`);
    vids.push(Object.assign({}, topic.clip, { optional: true, note: topic.clip.assigned }));
  }
  const total = vids.length;
  // Chapter cues are viewing landmarks, never extra questions.
  const cues = v => (v.chapters || []).length
    ? `<details><summary>Chapter guide</summary><ol class="bt-cues">${v.chapters.map(([t, name]) => `<li><span>${E(t)}</span> ${E(name)}</li>`).join('')}</ol></details>` : '';
  const tag = (v, i) => (v.optional ? 'Optional review' : total > 1 ? `Clip ${i + 1} of ${total}` : 'The clip') + (v.duration ? ' · ' + E(v.duration) : '');
  // Something watched together in the room has no link here: say so in `boxes`.
  return (c.lead ? `<p class="bt-lead">${E(c.lead)}</p>` : '') + paragraphs(topic, c.chapters) + boxes(topic, c.boxes)
    + (!total ? '' : `<div class="bt-clips">${vids.map((v, i) => `<article class="bt-clip"><span class="bt-label">${tag(v, i)}</span><h3>${E(v.title)}</h3>${v.thumb ? thumb(topic, v) : `<p class="bt-meta">${E(v.source)}</p>`}<p class="bt-prompt"><strong>Watch for:</strong> ${E(v.prompt)}</p>${v.note ? `<p class="bt-meta">${E(v.note)}</p>` : ''}${cues(v)}<a class="bt-out" href="${E(v.url)}" target="_blank" rel="noopener noreferrer">Open the clip in a new tab<span class="bt-sr"> (${E(v.title)})</span> ↗</a></article>`).join('')}</div>`) + questionsOf(m);
}

function sourceBody(topic, m) {
  const c = m.content;
  // `sourceCards` is the instruction above the cards, in the content's own words.
  const cards = c.sourceCards && topic.magicSchool && topic.magicSchool.sourceCards
    ? `<div class="bt-box"><span class="bt-label">Choose claim A or B</span><p>${E(c.sourceCards)}</p></div><div class="bt-srcs">${topic.magicSchool.sourceCards.map(s => `<article class="bt-src"><span class="bt-label">Claim ${E(String(s.id).toUpperCase())}</span><h3>${E(s.claim)}</h3><p class="bt-meta">${E(s.title)}. ${E(s.author)}. ${E(s.date)}. ${E(s.location)}.</p><blockquote>${E(s.excerpt)}</blockquote><p class="bt-meta"><strong>Vocabulary:</strong> ${E(s.vocabulary)}</p><a class="bt-out" href="${E(s.url)}" target="_blank" rel="noopener noreferrer">Open the original record ↗</a></article>`).join('')}</div>` : '';
  // Constructed write-ups always say so above them, in the content's own words.
  const examples = c.examples
    ? `<div class="bt-box bt-box-red"><span class="bt-label">Constructed teaching examples</span><p>${E(c.examples.note)}</p></div><div class="bt-srcs">${c.examples.items.map(x => `<article class="bt-src"><span class="bt-label">${E(x.name)}</span><h3>${E(x.headline)}</h3><blockquote>${E(x.lede)}</blockquote></article>`).join('')}</div>` : '';
  const steps = c.steps
    ? `<div class="bt-box"><span class="bt-label">${E(c.steps.label)}</span><ol>${c.steps.items.map(x => `<li>${E(x)}</li>`).join('')}</ol></div>` : '';
  const list = c.sources && (topic.sources || []).length
    ? `<details class="bt-box"><summary>All of today's sources</summary><ul>${topic.sources.map(s => `<li><a href="${E(s.url)}" target="_blank" rel="noopener noreferrer">${E(s.name)} ↗</a> ${E(s.note)}</li>`).join('')}</ul></details>` : '';
  return paragraphs(topic, c.chapters) + boxes(topic, c.boxes) + examples + steps + cards + stagesOf(topic, m) + list + questionsOf(m);
}

function sortBlock(topic) {
  const s = topic.sort;
  if (!s) return '';
  // An optional sort is filed only if the student tried it (as on the live AI
  // pages). A sample-workflow sort shows suggestions, not a score.
  const flags = (s.optional ? ' data-optional="true"' : '') + (s.sampleClassifications ? ' data-suggested="true"' : '');
  return `<div class="bt-sort" data-capture="sort"${flags}><span class="bt-label">${s.optional ? 'Optional practice' : 'Practice sort'}</span><h3 class="bt-sh">${E(s.prompt)}</h3>`
    + `<div class="bt-sort-grid">${s.items.map((r, i) => `<div class="bt-sort-card"><label for="sort-${i + 1}">${i + 1}. ${E(r[0])}</label><select id="sort-${i + 1}" data-sort="${i + 1}" data-prompt="${E(r[0])}" data-correct="${E(r[1])}" data-explanation="${E(r[2])}"><option value="">Choose one</option>${s.options.map(o => `<option value="${E(o)}">${E(o)}</option>`).join('')}</select><p class="bt-fb" id="sort-feedback-${i + 1}" data-sort-feedback="${i + 1}" hidden></p></div>`).join('')}</div>`
    + `<button type="button" class="bt-btn" id="check-sort">${s.sampleClassifications ? 'Compare with the samples' : 'Check my sort'}</button><p class="bt-fb" id="sort-status" role="status">${s.sampleClassifications ? 'These are sample workflows, not a score. Different choices can be defended.' : 'Practice is not graded. Check, read the explanation, and correct.'}${s.optional ? ' You do not have to do it.' : ''}</p></div>`;
}

function magicSchoolBlock(topic, block) {
  if (!block) return '';
  const ms = Object.assign({}, topic.magicSchool || {}, block === true ? {} : block);
  // Escape first, then fill: braces survive escaping, so the names go in as markup.
  const steps = (ms.steps || []).map(s => E(s)
    .replace(/\{name\}/g, `<strong>${E(ms.name)}</strong>`)
    .replace(/\{starter\}/g, `<strong>${E(ms.starter || 'START')}</strong>`));
  // Build my MagicSchool message (Jeff, 2026-12-17): copies the student's own
  // answers as plain text, for the student to paste into the chat. It is the one
  // route besides the Canvas paste, it is never a Canvas record (no footer, no
  // response IDs), and nothing is sent: the student pastes it or does not.
  // `port` names the questions it carries; by default, every question on the page.
  const all = topic._questions || [];
  const port = ms.port ? all.filter(q => ms.port.includes(q.n)) : all;
  const button = port.length
    ? `<div class="bt-msg"><button type="button" class="bt-btn" data-ms-build data-ms-slots="${E(port.map(q => q.slot).join(' '))}" data-ms-starter="${E(ms.starter || '')}">Build my MagicSchool message</button><p class="bt-meta">It copies your answers so far, starting with ${E(ms.starter || 'your starter')}. Read it before you paste, and take out anything private.</p><p class="bt-status" data-ms-status role="status" aria-live="polite"></p><label class="bt-label" for="ms-message" data-ms-label hidden>Your MagicSchool message</label><textarea class="bt-out-box" id="ms-message" data-ms-preview readonly hidden></textarea></div>` : '';
  // The room link is never on this page: it is in the Canvas assignment only.
  // `help` names topic.magicSchool fields (support, lunch, outage) shown folded.
  const help = (ms.help || []).length
    ? `<details><summary>${E(ms.helpLabel || 'Support, lunch, or a restarted chat')}</summary>${ms.help.map(k => `<p>${E(field(topic, 'magicSchool.' + k))}</p>`).join('')}</details>` : '';
  return `<div class="bt-box bt-ms"><span class="bt-label">MagicSchool · link in today's Canvas assignment</span><h3 class="bt-sh">${E(ms.name)}</h3><ol>${steps.map(s => `<li>${s}</li>`).join('')}</ol>${button}${help}${topic.privacy ? `<p class="bt-meta">${E(topic.privacy)}</p>` : ''}</div>`;
}

function callBody(topic, m) {
  const c = m.content;
  const msInStage = (c.stages || []).some(s => s.magicSchool);
  return paragraphs(topic, c.chapters) + boxes(topic, c.boxes) + (c.sort ? sortBlock(topic) : '')
    + (msInStage ? '' : magicSchoolBlock(topic, c.magicSchool)) + stagesOf(topic, m) + questionsOf(m);
}

function confidenceRow() {
  return `<div class="bt-conf"><span class="bt-label" id="conf-label">How well do you understand today?</span><div class="bt-scale" role="group" aria-labelledby="conf-label">${[1, 2, 3, 4, 5].map(n => `<button type="button" data-conf="${n}" aria-pressed="false">${n} ${E(CONFIDENCE_WORDS[n])}</button>`).join('')}</div></div>`;
}

function checkpointBody(topic, m) {
  const c = m.content;
  return (c.lead ? `<p class="bt-lead">${E(c.lead)}</p>` : '') + paragraphs(topic, c.chapters) + boxes(topic, c.boxes)
    + questionsOf(m, { confidence: c.confidence }) + (c.confidence ? confidenceRow() : '');
}

function traceBody(topic, m) {
  const c = m.content;
  // One link, or a whole chain of them, newest effect first.
  const link = (c.links || (c.link ? [c.link] : [])).map(l =>
    `<div class="bt-chain-link"><div><span class="bt-label">Effect</span><p>${E(l.effect)}</p></div><div><span class="bt-label">Cause</span><p>${E(l.cause)}</p></div></div>`).join('');
  return paragraphs(topic, c.chapters) + link + boxes(topic, c.boxes) + questionsOf(m);
}

const BODIES = { read: readBody, watch: watchBody, source: sourceBody, call: callBody, checkpoint: checkpointBody, trace: traceBody };

// ── The page ─────────────────────────────────────────────────────────────────
//
// The layout follows BeHistorical's lesson page (Jeff, 2026-12-18: "more closely
// resemble the model feel of BeHistorical"): a title card with quick buttons, a
// dark command-center banner and the classroom flow, numbered targets and
// criteria, dark module tiles with large line art, pop-outs that step from module
// to module, the concept cards on a dark band, and the filing desk. The details
// are a newsroom's: a nameplate with a dateline between double rules, "No." on
// each module like an edition, drop caps, an end mark on each reading, and a
// halftone screen on the dark bands.

// The large faint line art on each module tile, drawn from the same icon paths.
const art = id => `<svg class="bt-art" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">${ICONS[id]}</svg>`;

// The modules that open as pop-outs, in order: the ones the arrows step through.
const steppable = modules => modules.filter(m => m.used && m.delivery === 'modal');

function moduleNav(m, list, submit) {
  const at = list.findIndex(x => x.id === m.id);
  const prev = list[at - 1], next = list[at + 1];
  const name = x => `Module ${x.num} · ${E(x.name)}`;
  const step = (x, dir) => x
    ? `<button type="button" class="bt-step bt-step-${dir}" data-goto="mod-${x.id}"><span class="bt-label">${dir === 'prev' ? 'Previous' : 'Next'}</span>${name(x)}</button>`
    : `<span class="bt-step bt-step-${dir} bt-step-end">${dir === 'prev' ? 'The first module' : (submit ? 'The last module. Then Gather All My Work.' : 'The last module')}</span>`;
  const dots = `<ol class="bt-dots" aria-label="Modules">${list.map(x => `<li><button type="button" data-goto="mod-${x.id}"${x.id === m.id ? ' aria-current="step"' : ''} aria-label="Module ${x.num}, ${E(x.name)}"><span aria-hidden="true">${x.num}</span></button></li>`).join('')}</ol>`;
  const arrow = (x, dir) => x
    ? `<button type="button" class="bt-arrow bt-arrow-${dir}" data-goto="mod-${x.id}" aria-label="${dir === 'prev' ? 'Previous' : 'Next'} module: Module ${x.num}, ${E(x.name)}"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false"><path d="${dir === 'prev' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'}"/></svg></button>` : '';
  return {
    bar: `<nav class="bt-mnav" aria-label="Move between modules">${step(prev, 'prev')}${dots}${step(next, 'next')}</nav>`,
    arrows: arrow(prev, 'prev') + arrow(next, 'next')
  };
}

function panel(topic, m, list, submit) {
  const id = 'mod-' + m.id;
  const nav = moduleNav(m, list, submit);
  const callout = m.content.summary
    ? `<div class="bt-callout"><span class="bt-label">${E(m.content.kind || m.kind)}</span><p>${E(m.content.summary)}</p></div>` : '';
  return `<section class="bt-panel" id="${id}" aria-labelledby="${id}-title" data-module-panel="${m.id}"><div class="bt-dialog">`
    + `<header class="bt-dh"><span class="bt-mi">${icon(m.id)}</span><h2 id="${id}-title"><span class="bt-label">Module ${m.num} · ${E(m.name)}</span>${E(m.content.title)}</h2><span class="bt-no" aria-hidden="true">No. ${m.num}</span><button type="button" class="bt-close" data-close="${id}">Close</button><span class="bt-readbar" aria-hidden="true"><i data-readbar></i></span></header>`
    + `<div class="bt-db">${callout}${BODIES[m.id](topic, m)}</div>${nav.bar}</div>${nav.arrows}</section>`;
}

function moduleCard(m) {
  if (!m.used) {
    return `<div class="bt-mod bt-off" aria-disabled="true" data-module="${m.id}">${art(m.id)}<span class="bt-label">Module ${m.num}</span><h3>${E(m.name)}</h3><p>Not used today.</p></div>`;
  }
  const count = (m.questions || []).length;
  const status = count ? `<span class="bt-mstat" data-module-status="${m.id}">${count} question${count === 1 ? '' : 's'}</span>` : '';
  const meter = count ? `<span class="bt-meter" aria-hidden="true"><i data-module-meter="${m.id}"></i></span>` : '';
  const inner = `${art(m.id)}<span class="bt-rules" aria-hidden="true"></span><span class="bt-label">Module ${m.num}</span><h3>${E(m.name)}</h3><p class="bt-mt">${E(m.content.title)}</p><p>${E(m.content.summary || '')}</p><span class="bt-kind">${E(m.content.kind || m.kind)}${status ? ' · ' : ''}${status}</span>${meter}`;
  if (m.delivery === 'jump') return `<a class="bt-mod" href="#concepts" data-module="${m.id}">${inner}</a>`;
  return `<button type="button" class="bt-mod" data-open="mod-${m.id}" data-module="${m.id}">${inner}</button>`;
}

// Key terms from The Read are picked out where a concept card uses them, the way
// BeHistorical sets its terms in the accent. Escape first, then mark, so a term
// can never inject markup. One mark per term per card.
function markTerms(text, terms) {
  let out = E(text);
  terms.forEach(t => {
    const re = new RegExp(`\\b(${E(t).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})\\b`, 'i');
    // Only text between tags is searched, so an earlier mark is never re-marked.
    let done = false;
    out = out.split(/(<[^>]+>[^<]*<\/mark>)/).map(part => {
      if (done || part.startsWith('<mark') || !re.test(part)) return part;
      done = true;
      return part.replace(re, '<mark class="bt-key">$1</mark>');
    }).join('');
  });
  return out;
}

function conceptSection(m, terms) {
  if (!m.used) return '';
  const cards = m.content.cards;
  const figure = c => c.image && c.image.src
    ? `<figure><img src="${E(c.image.src)}" alt="${E(c.image.alt || '')}" width="${E(c.image.width)}" height="${E(c.image.height)}" loading="lazy"><figcaption>${E(c.image.credit || '')}</figcaption></figure>` : '';
  const bullets = c => `<ul>${c.bullets.map(b => `<li>${markTerms(b, terms)}</li>`).join('')}</ul>`;
  return `<section class="bt-band bt-concept-band" id="concepts" aria-labelledby="concepts-title"><div class="bt-wrap"><div class="bt-bannerhead"><span class="bt-label">Module ${m.num} · ${E(m.name)}</span><h2 class="bt-h2" id="concepts-title">${E(m.content.title)}</h2><p class="bt-intro">${E(m.content.summary || '')}</p></div><div class="bt-concepts">${cards.map((c, i) => `<button type="button" class="bt-cc" data-card="${i}"><span class="bt-ccn" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span><span class="bt-label">Card ${i + 1} of ${cards.length}</span><h3>${E(c.title)}</h3>${bullets(c)}<span class="bt-open">Open large ↗</span></button>`).join('')}</div></div></section>`
    + `<section class="bt-panel bt-proj" id="proj" aria-labelledby="proj-title" hidden><div class="bt-dialog"><header class="bt-dh"><h2 id="proj-title"><span class="bt-label">Module ${m.num} · ${E(m.name)}</span>${E(m.content.title)}</h2><button type="button" class="bt-close" data-close="proj">Close</button></header><div class="bt-pj-stage">${cards.map((c, i) => `<article class="bt-pj${figure(c) ? ' has-fig' : ''}" data-slide="${i}"${i ? ' hidden' : ''}><span class="bt-label">Card ${i + 1} of ${cards.length}</span><h3>${E(c.title)}</h3>${bullets(c)}${figure(c)}</article>`).join('')}</div><div class="bt-pjbar"><button type="button" id="proj-prev">← Previous</button><span id="proj-count" aria-live="polite">Card 1 of ${cards.length}</span><button type="button" id="proj-next">Next →</button></div></div></section>`;
}

// A dark banner that opens a section, as BeHistorical opens each of its own.
const banner = (eyebrow, id, title, text, extra) =>
  `<div class="bt-banner"><div><span class="bt-label">${E(eyebrow)}</span><h2 class="bt-h2" id="${id}">${E(title)}</h2>${text ? `<p>${E(text)}</p>` : ''}</div>${extra || ''}</div>`;

/**
 * The whole page. `opts`:
 *   depth     how many folders below the site root the page sits (for ../ links)
 *   unitHref  the unit hub, relative to the page
 *   preview   true draws the "not live" ribbon and asks search engines to skip it
 */
function renderTopicPage(unit, topic, opts) {
  const o = Object.assign({ depth: 1, unitHref: 'index.html', preview: false }, opts);
  const up = '../'.repeat(o.depth);
  const { modules, questions } = resolveTopic(unit, topic);
  const cap = topic.capture;
  const delivery = modules.find(m => m.id === 'delivery');
  const watch = modules.find(m => m.id === 'watch');
  const read = modules.find(m => m.id === 'read');
  const pageTopic = Object.assign({}, topic, { privacy: unit.meta.privacy, _questions: questions, _up: up });
  const list = steppable(modules);
  const sortPrompt = topic.sort ? topic.sort.prompt : '';
  const dateline = daysOf(topic).map(longDate).join(' and ');
  const submit = topic.submit !== false;
  const progress = cls => submit ? `<p class="${cls}" data-work-progress aria-live="polite"></p>` : '';
  const num = String(topic.n).padStart(2, '0');
  const terms = read.used ? (typeof read.content.terms === 'string' ? field(topic, read.content.terms) : (read.content.terms || [])).map(t => t[0]) : [];

  const targets = (topic.learningTargets || []).map((t, i) =>
    `<li><span class="bt-num" aria-hidden="true">${i + 1}</span><div><p>${E(t.target)}</p>${t.skill ? `<span class="bt-chip">${E(t.skill)}</span>` : ''}</div></li>`).join('');
  const criteria = (topic.successCriteria || []).map((c, i) =>
    `<li><span class="bt-num" aria-hidden="true">${i + 1}</span><div><p>${E(c.criteria)}</p></div></li>`).join('');

  // Quick buttons. "Start" opens the first module; the rest jump or open. They use
  // data-go, not data-open, so each module card stays the one control that names it.
  const quick = [
    list.length ? `<button type="button" class="bt-pillbtn bt-pill-solid" data-go="mod-${list[0].id}">Start the lesson</button>` : '',
    '<a class="bt-pillbtn" href="#modules">Modules</a>',
    delivery.used ? '<a class="bt-pillbtn" href="#concepts">Concept cards</a>' : '',
    watch.used ? '<button type="button" class="bt-pillbtn" data-go="mod-watch">Videos</button>' : '',
    submit ? '<a class="bt-pillbtn" href="#save-work">File my work</a>' : ''
  ].join('');

  const flow = !submit ? (topic.flow || [
    ['Read in', `Start with Module ${list.length ? list[0].num : '01'} and open the modules in order.`],
    ['Follow along', 'Your teacher leads this one from the projector. The same words and pictures are on this page.'],
    ['Nothing to file', 'There is no Canvas assignment for this topic.']
  ]) : [
    ['Read in', `Start with Module ${list.length ? list[0].num : '01'} and open the modules in order. Every answer saves on this device as you type.`],
    ['Work the story', delivery.used ? 'Use the concept cards and the sources inside each module. The questions sit where you need them.' : 'Use the reading and the sources inside each module. The questions sit where you need them.'],
    ['File it', 'Gather All My Work, then paste it into today\u2019s Canvas Text Entry assignment and submit there.']
  ];

  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">${o.preview ? '<meta name="robots" content="noindex,nofollow">' : ''}<title>${E(topic.title)} | ${E(unit.meta.unit)} | BeCurrent</title><link rel="icon" href="${up}assets/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="${up}assets/css/becurrent-brand.css"><link rel="stylesheet" href="${up}assets/css/becurrent-topic.css"></head>
<body class="bt bt-topic" data-lesson="${E(topic.key)}" data-prefix="${E(cap.prefix)}" data-text-key="${E(cap.textKey)}" data-sort-key="${E(cap.sortKey || 'sort-{n}')}" data-gather-heading="${E(cap.heading || unit.meta.unit)}" data-topic-title="${E(topic.title)}"${topic.sort ? ` data-sort-slot="${E(cap.sortSlot)}" data-sort-label="${E(cap.sortLabel)}" data-sort-prompt="${E(sortPrompt)}"` : ''}>
<a class="bt-skip" href="#main">Skip to the lesson</a>
${o.preview ? '<p class="bt-ribbon">Preview of the new layout. Not live: students still use the current page.</p>' : ''}<header class="bt-site"><div class="bt-wrap"><a class="bt-logo" href="${up}index.html"><img src="${up}assets/images/brand/becurrent-wordmark-ink.svg" alt="BeCurrent" width="1786" height="266"></a><nav aria-label="Course"><a href="${E(o.unitHref)}">${E(unit.meta.unit)}</a><a href="${up}announcements.html">Today</a><a href="${up}daily/index.html">The Desk</a></nav>${progress('bt-sitepro')}</div></header>
<main id="main">
<section class="bt-hero" aria-labelledby="topic-title"><div class="bt-wrap"><div class="bt-herocard">
<p class="bt-nameplate"><span>${E(unit.meta.unit)}</span><span class="bt-np-mid">Topic ${num}</span><span>${E(dateline || 'Undated')}</span></p>
<p class="bt-crumbs"><a href="${up}index.html">BeCurrent</a> / <a href="${E(o.unitHref)}">${E(unit.meta.unit)}</a> / Topic ${E(topic.n)}</p>
<h1 id="topic-title">${E(topic.title)}</h1>${topic.subtitle ? `<p class="bt-sub">${E(topic.subtitle)}</p>` : ''}
${topic.skill ? `<p class="bt-skill"><span class="bt-label">Skill focus</span> ${E(topic.skill)}</p>` : ''}
<blockquote class="bt-tq"><span class="bt-label">Today's question</span><p>${E(topic.question)}</p></blockquote>
<div class="bt-quick">${quick}</div>
</div></div></section>
<section class="bt-band" aria-labelledby="flow-title"><div class="bt-wrap">${banner('Lesson command center', 'flow-title', 'Today\u2019s path', submit ? 'Three moves, every class: read in, work the story, file it. BeCurrent sends nothing: your work leaves this device only when you paste it.' : 'Nothing to turn in for this one.')}<ol class="bt-flow">${flow.map(([h, p], i) => `<li><span class="bt-label">${i + 1}. ${E(h)}</span><p>${E(p)}</p></li>`).join('')}</ol></div></section>
${targets ? `<section class="bt-band" aria-labelledby="targets-title"><div class="bt-wrap">${banner('Learning focus', 'targets-title', 'Targets and criteria', 'These stay on the page so you always know what you are learning and how you will know you have it.')}<div class="bt-goals"><div class="bt-goal"><h3>Learning targets</h3><ol>${targets}</ol></div>${criteria ? `<div class="bt-goal"><h3>Success criteria</h3><ol>${criteria}</ol></div>` : ''}</div></div></section>` : ''}
<section class="bt-band bt-modules" id="modules" aria-labelledby="modules-title"><div class="bt-wrap">${banner('The lineup', 'modules-title', 'Seven modules', `Each one opens in its own window. Use the arrows inside to move to the next${submit ? ', and your answers save as you type' : ''}.`, progress('bt-progress'))}<div class="bt-mods">${modules.map(moduleCard).join('')}</div></div></section>
${conceptSection(delivery, terms)}
<div class="bt-panels">${list.map(m => panel(pageTopic, m, list, submit)).join('')}</div>
${submit ? `<section class="bt-band" id="save-work" aria-labelledby="save-title"><div class="bt-wrap"><div class="bt-save"><span class="bt-label">The filing desk</span><h2 class="bt-h2" id="save-title">Gather All My Work</h2><p>${questions.length} question${questions.length === 1 ? '' : 's'}${topic.sort ? (topic.sort.optional ? ' and the optional practice sort' : ' and the practice sort') : ''}. Gather, then paste into today's Canvas Text Entry assignment and submit there. If you change an answer, gather again.</p><ul class="bt-checklist" id="work-checklist" aria-label="Your answer progress"></ul><div class="bt-row"><button type="button" class="bt-btn bt-solid" id="gather-work">Gather All My Work</button><button type="button" class="bt-btn" id="select-work">Select all for manual copy</button></div><div id="copy-status" class="bt-status" role="status" aria-live="polite"></div><label class="bt-label" for="copy-preview" id="copy-preview-label" hidden>Your gathered work</label><textarea class="bt-out-box" id="copy-preview" readonly hidden></textarea><p class="bt-meta">BeCurrent sends nothing to your teacher. Only your Canvas submission does.</p></div></div></section>` : ''}
</main>
<footer class="bt-foot"><div class="bt-wrap"><img src="${up}assets/images/brand/becurrent-wordmark.svg" alt="BeCurrent" width="1786" height="266"><p>${E(unit.meta.unit)} · Topic ${E(topic.n)} · ${E(topic.title)}</p>${topic.reviewed || unit.meta.reviewed ? `<p class="bt-meta">Sources reviewed ${E(topic.reviewed || unit.meta.reviewed)}</p>` : ''}</div></footer>
<script src="${up}assets/js/video-first-record.js"></script><script src="${up}assets/js/becurrent-topic.js"></script>
</body></html>
`;
}

module.exports = { MODULES, ICONS, resolveTopic, renderTopicPage, longDate, daysOf };

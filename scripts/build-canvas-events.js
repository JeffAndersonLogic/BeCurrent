#!/usr/bin/env node
'use strict';

/**
 * Write the paste-ready Canvas calendar events for every unit.
 *
 *   node scripts/build-canvas-events.js            write
 *   node scripts/build-canvas-events.js --check    fail on drift, write nothing
 *
 * Canvas lives outside this repository and has no version control of its own.
 * That is the gap this closes: the repo is the source of truth for what gets
 * pasted into Canvas, so a calendar event and the lesson it describes cannot
 * drift apart without someone noticing.
 *
 * EVERY CELL IS MACHINE-DERIVED. OVERVIEW, LEARNING TARGETS and SUCCESS CRITERIA
 * are lifted verbatim out of the topic's `overview`, `learningTargets` and
 * `successCriteria`. Nothing here rewrites them, and there is no hand-written
 * prose table to fall out of step. (BeHistorical needs one, because its
 * `commandCopy` is addressed to the teacher and cannot be pasted at students
 * raw. BeCurrent's topic `overview` is already written in second person.)
 *
 * If a target changes in the content module, the Canvas event is stale and must
 * be repasted. Never edit a target inside Canvas: an event and a lesson that
 * disagree both look right on their own, and the student who reads one and is
 * graded against the other is the only one who finds out.
 *
 * The ASSIGNMENT cell is deliberately a placeholder. A hand-typed Canvas link
 * renders as a working link and resolves to nothing for anyone whose enrollment
 * differs from yours; the real link has to come from the RCE course-links panel.
 * See Section 5 of docs/canvas/CANVAS-BUILD-GUIDE.md.
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const CONTENT_DIR = path.join(ROOT, 'scripts', 'lib', 'unit-content');
const OUT_DIR = path.join(ROOT, 'docs', 'canvas');
const CHECK = process.argv.includes('--check');

const SITE = 'https://jeffandersonlogic.github.io/BeCurrent';

// The course prefix on every Canvas object name. BeCurrent is its own Canvas
// course, separate from AP World.
const PREFIX = 'CE';

// ── The slide deck ───────────────────────────────────────────────────────────
//
// Topic 1 is taught from a deck that does not live in this repo. Leave this
// empty until the real URL exists: the generator prints a visible PENDING marker
// rather than inventing a link, because a module item pointing at a guessed URL
// is a dead link in front of thirty students and looks identical to a live one
// until someone clicks it.
const DECK_URL = '';

// ── The LMS layer ────────────────────────────────────────────────────────────
//
// Assignment names and point values are Canvas and PowerSchool concerns, not
// course content, so they live here rather than in the content module.
//
// ASSIGNMENT NAMES MUST BE ASCII AND IDENTICAL IN CANVAS AND POWERSCHOOL,
// character for character. Plain hyphen, no em dash, no ampersand, no curly
// quotes. PowerSchool caps name length and some sync configurations fail on
// non-ASCII punctuation, and the failure is quiet: the assignment exists in both
// systems and simply does not sync. The long title belongs in the calendar
// event, which has no length limit.
//
// Only topics that submit something get an entry. Topics 1 and 2 are done on
// paper and deliberately have no assignment: a Canvas assignment nobody can
// submit to is a gradebook row that reads as missing work for the whole class.
const ASSIGNMENTS = {
  WP1: { name: 'WP1 - What Midterms Change', points: 5 },
  WP2: { name: 'WP2 - The Battle for Congress', points: 5 },
  WP3: { name: 'WP3 - Checks and Governing', points: 5 },
  WP4: { name: 'WP4 - Election Messages', points: 5 },
  // Renamed 2026-11-03 (Jeff): the Election Day ballot assignment took the Midterms 5
  // slot, so Topic 5's results assignment is now Midterms 6, taught November 5.
  // `banner` replaces the 'Topic N' label in the assignment's Canvas header when the
  // Canvas number differs from the website's topic number.
  WP5: { name: 'WP6 - Results and Impact', points: 5, banner: 'Midterms 6' },
  // Election Day's one submission. The day itself is not a topic; its assignment is
  // `assignment` on the day object (scripts/lib/midterms-ballot.js).
  WPED: { name: 'WP5 - Reading a Real Ballot', points: 5, banner: 'Midterms 5' },
  SM3: { name: 'SM3 - Inside the Algorithm', points: 20 },
  SM4: { name: 'SM4 - Effects and Your Footprint', points: 20 },
  SM5: { name: 'SM5 - How a Lie Travels', points: 20 },
  SM6: { name: 'SM6 - Who Decides', points: 20 },
  IR1: { name: 'IR1 - The War Now', points: 20 },
  IR2: { name: 'IR2 - The Road to War', points: 20 },
  IR3: { name: 'IR3 - 1979 and 1953 Origins', points: 20 },
  IR4: { name: 'IR4 - Security Strategy', points: 20 },
  IR5: { name: 'IR5 - The Nuclear Bargain', points: 20 },
  IR6: { name: 'IR6 - Shadow War to Open War', points: 20 },
  IR7: { name: 'IR7 - The Hormuz Lever', points: 20 },
  IR8: { name: 'IR8 - Final Causation Argument', points: 30 }
};

// ── The class calendar ───────────────────────────────────────────────────────
//
// When a topic is taught, when its assignment is due, and the exact title of the
// Canvas event that already holds the day. Like ASSIGNMENTS this is the LMS layer:
// dates and Canvas titles are scheduling, not course content. A topic with an
// entry here gets its date printed on the paste document and its due date
// written into the event and the assignment, so a student reads the same
// deadline in both places. A topic without one keeps the generic wording.
//
// `event` is the title the event already carries in Canvas, so the document
// tells you which event to open rather than inventing a new name for it. Due is
// the start of the next class period (green days), Jeff's rule for this unit.
const CALENDAR = {
  WP1: { date: '2026-10-20', due: '2026-10-22', event: 'CE - Midterms 1 - Intro to the Midterm Elections' },
  WP2: { date: '2026-10-22', due: '2026-10-26', event: 'CE - Midterms 2 - The Battle for Congress' },
  WP3: { date: '2026-10-26', due: '2026-10-28', event: 'CE - Midterms 3 - The Power to Stop a President' },
  WP4: { date: '2026-10-28', due: '2026-10-30', event: 'CE - Midterms 4 - The Fight for Your Vote' },
  WPED: { date: '2026-11-03', due: '2026-11-05', event: 'CE - Midterms 5 - Election Day', banner: 'Midterms 5' },
  // `banner` replaces the 'Topic N' label in the event's Canvas header (Jeff, 2026-11-03).
  WP5: { date: '2026-11-05', due: '2026-11-09', event: 'CE - Midterms 6 - Election Results', banner: 'Midterms 6' }
};

// A unit's scheduled days that are not topics (`days` in the content module, like
// Midterms Election Day) get a calendar event but never an assignment. Each is
// slotted in by class date, and its `code` stands in for the topic number, so
// Election Day is WPED everywhere a topic would be WP4 or WP5.
function withDays(unit) {
  const code = String(unit.meta.code || '').toUpperCase();
  const list = (unit.topics || []).slice();
  (unit.days || []).forEach(d => {
    const day = { ...d, n: String(d.code).toUpperCase(), day: true };
    const date = (CALENDAR[code + day.n] || {}).date || d.date;
    let i = list.findIndex(t => CALENDAR[code + t.n] && CALENDAR[code + t.n].date > date);
    if (i < 0) i = list.length;
    list.splice(i, 0, day);
  });
  return list;
}

// "2026-10-22" -> "Thursday, October 22". Plain-date arithmetic, no timezone.
function longDate(iso) {
  const [y, mo, d] = String(iso).split('-').map(Number);
  const day = new Date(y, mo - 1, d);
  const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July',
    'August', 'September', 'October', 'November', 'December'];
  return `${DAYS[day.getDay()]}, ${MONTHS[mo - 1]} ${d}`;
}

function eventTitleFor(code, topic) {
  return (CALENDAR[code] && CALENDAR[code].event) || `${PREFIX} - ${code} - ${objectName(topic.title)}`;
}

const R = '\x1b[31m', G = '\x1b[32m', D = '\x1b[2m', X = '\x1b[0m';

// Titles carry <em> for the accent word. Canvas object names take the words.
function plain(s) {
  return String(s == null ? '' : s)
    .replace(/<[^>]+>/g, '')
    .replace(/&middot;/g, '·')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
}

// Canvas object names spell the ampersand out, so one convention covers every
// object rather than one for the objects PowerSchool sees and another for the
// rest. A forward slash reads as a path separator in several export formats.
function objectName(s) {
  return plain(s).replace(/\s*&\s*/g, ' and ').replace(/\s*\/\s*/g, ', ');
}

function esc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function row(label, inner) {
  return `        <tr>
            <td style="width: 20%; vertical-align: top; background-color: #f0f0f0;">
                <h3>${label}</h3>
            </td>
            <td style="vertical-align: top;">
${inner}
            </td>
        </tr>`;
}

// ── The clean Canvas look ────────────────────────────────────────────────────
//
// The Midterms unit (the video-first renderer) pastes in the 2026-10-20 brand:
// the BeCurrent logo in a grey band at the top of the table, then the same
// labelled rows every unit has, on hairline rules with a red edge on each label.
// The other units keep their existing black-bordered tables until they are
// rebuilt in the same design system.
//
// Only properties Canvas's sanitiser keeps are used (colour, background, border,
// padding, margin, font-size, font-weight, width, vertical-align). No
// text-transform or letter-spacing: the labels are written the way they should
// read, so "BeCurrent Link" stays mixed case in Canvas and in the preview.
//
// The logo is a PNG on the live site rather than the SVG, because the Canvas
// mobile app and notification emails are not trusted to render SVG. It shows in
// Canvas only once this build is on main, which is what GitHub Pages serves.
const LOGO_PNG = `${SITE}/assets/images/brand/becurrent-wordmark-ink.png`;
const CLEAN = { rule: '#d4dad6', band: '#eceeec', label: '#f6f7f4', red: '#ce1400',
  redDeep: '#922d20', ink: '#172124' };

function isClean(unit) {
  return unit.meta.renderer === 'video-first';
}

function cleanBanner(kicker, title) {
  return `        <tr>
            <td colspan="2" style="background-color: ${CLEAN.band}; border-bottom: 3px solid ${CLEAN.red}; padding: 18px 20px;">
                <p style="margin: 0;"><img src="${LOGO_PNG}" alt="BeCurrent" width="240" height="36"></p>
                <p style="margin: 14px 0 0 0; font-size: 13px; font-weight: bold; color: ${CLEAN.redDeep};">${kicker}</p>
                <h2 style="margin: 2px 0 0 0; color: ${CLEAN.ink};">${title}</h2>
            </td>
        </tr>`;
}

function cleanRow(label, inner) {
  return `        <tr>
            <td style="width: 22%; vertical-align: top; background-color: ${CLEAN.label}; border-bottom: 1px solid ${CLEAN.rule}; border-left: 4px solid ${CLEAN.red}; padding: 14px 16px;">
                <h3 style="margin: 0; font-size: 14px; color: ${CLEAN.redDeep};">${label}</h3>
            </td>
            <td style="vertical-align: top; border-bottom: 1px solid ${CLEAN.rule}; padding: 14px 18px; color: ${CLEAN.ink};">
${inner}
            </td>
        </tr>`;
}

function cleanTable(banner, rows) {
  return `<table style="border-collapse: collapse; width: 100%; border: 1px solid ${CLEAN.rule};" cellpadding="12">
    <tbody>
${banner}
${rows.join('\n')}
    </tbody>
</table>`;
}

function briefFileFor(topic) {
  const nn = String(topic.n).padStart(2, '0');
  return `topic-${nn}-brief-${topic.slug}.html`;
}

function hasOnlineArtifact(topic) {
  return !!((topic.sections && topic.sections.length) || topic.page);
}

function artifactUrl(unit, topic) {
  if (topic.page) return `${SITE}/${unit.meta.unitKey}/${topic.page}`;
  return `${SITE}/${unit.meta.unitKey}/${briefFileFor(topic).replace(/\.html$/, '-capture.html')}`;
}

function eventTable(unit, topic, code) {
  const m = unit.meta;
  const hasBrief = !!(topic.sections && topic.sections.length);
  const hasReverseHistory = !!topic.page;
  const videoFirst = m.renderer === 'video-first';
  const assignment = ASSIGNMENTS[code];

  const targets = (topic.learningTargets || [])
    .map(t => `                    <li>${esc(plain(t.target))}</li>`).join('\n');
  const criteria = (topic.successCriteria || [])
    .map(c => `                    <li>${esc(plain(c.criteria))}</li>`).join('\n');

  const unitUrl = `${SITE}/${m.unitKey}/index.html`;
  const links = [`                <p><a class="inline_disabled" href="${unitUrl}" target="_blank" rel="noopener">${esc(objectName(m.unit))}, the unit page</a></p>`];
  if (hasBrief) {
    links.push(`                <p><a class="inline_disabled" href="${artifactUrl(unit, topic)}" target="_blank" rel="noopener">The Brief for this topic</a></p>`);
  } else if (topic.day) {
    links.push(`                <p><a class="inline_disabled" href="${artifactUrl(unit, topic)}" target="_blank" rel="noopener">${esc(plain(topic.canvasLink || topic.title))}</a></p>`);
    if (topic.assignment) links.push(`                <p><a class="inline_disabled" href="${SITE}/${m.unitKey}/${topic.assignment.page}" target="_blank" rel="noopener">${esc(plain(topic.assignment.title))}, today's assignment</a></p>`);
  } else if (hasReverseHistory) {
    links.push(`                <p><a class="inline_disabled" href="${artifactUrl(unit, topic)}" target="_blank" rel="noopener">${videoFirst ? 'The civics investigation' : 'The Reverse History investigation'} for this topic</a></p>`);
  }

  // What the student does with their work. A topic with no Brief has no route to
  // Canvas at all, and saying so plainly is the point: it stops a paper day
  // being chased as missing work.
  const gatherLabel = videoFirst ? 'Gather All My Work' : hasReverseHistory ? 'Gather This Topic' : 'Gather All My Work';
  const artifactName = topic.day && topic.assignment ? plain(topic.assignment.title) + ' page'
    : videoFirst ? 'civics investigation' : hasReverseHistory ? 'Reverse History page' : 'Brief';
  const responseName = hasReverseHistory && !topic.day ? 'filing' : 'question';
  const assignmentCell = assignment
    ? `                <p>[INSERT ASSIGNMENT LINK]</p>
                <p>Open the ${artifactName}, answer every ${responseName}, then use <strong>${gatherLabel}</strong>${videoFirst ? ` to copy the ${topic.day ? 'assignment' : 'investigation'}, with the manual-copy box as a backup` : ' and <strong>Copy to Clipboard</strong> at the end of it'}. Paste that into the submission box and submit. That paste is the only way this work reaches me.</p>${topic.day && topic.canvasNote ? `
                <p>${esc(plain(topic.canvasNote))}</p>` : ''}${CALENDAR[code] && CALENDAR[code].due ? `
                <p><strong>Due:</strong> the start of class on ${longDate(CALENDAR[code].due)}.</p>` : ''}`
    : topic.day
    ? `                <p><strong>Nothing to submit.</strong> ${esc(plain(topic.canvasNote || 'Today is done on paper in class.'))}</p>`
    : `                <p><strong>Nothing to submit.</strong> This topic is done on paper in class. There is no Canvas assignment for it and nothing to hand in.</p>`;

  const mk = isClean(unit) ? cleanRow : row;
  const rows = [
    mk('OVERVIEW', `                <p>${esc(plain(topic.overview))}</p>`),
    mk('LEARNING TARGETS', `                <ol>\n${targets}\n                </ol>`),
    mk('SUCCESS CRITERIA', `                <ol>\n${criteria}\n                </ol>`),
    mk('BeCurrent Link', links.join('\n')),
    mk('ASSIGNMENT', assignmentCell)
  ];

  if (isClean(unit)) {
    return cleanTable(cleanBanner(`${esc(plain(m.unit))} &middot; ${esc(plain((CALENDAR[code] && CALENDAR[code].banner) || topic.topic))}`,
      esc(plain(topic.title))), rows);
  }

  return `<table style="border-collapse: collapse; width: 100%; border-color: #000000; border-style: solid;" border="3" cellpadding="8">
    <tbody>
${rows.join('\n')}
    </tbody>
</table>`;
}

/**
 * The assignment description, paste-ready.
 *
 * Three steps and nothing else, in the order a student does them. The last one
 * is the one that matters: BeCurrent saves typing in the browser on the device
 * it was typed on, and that is not a submission. A student who does every
 * question and never pastes into Canvas has, as far as any record goes, done
 * nothing. So the paste is spelled out rather than assumed.
 */
function assignmentBody(unit, topic, code) {
  if (topic.day && topic.assignment) return dayAssignmentBody(unit, topic, code);
  if (topic.analysis) return analysisAssignmentBody(unit, topic, code);
  if (isClean(unit)) {
    const pageUrl = artifactUrl(unit, topic);
    const due = CALENDAR[code] && CALENDAR[code].due;
    const points = topic.points;
    // The Canvas setting and the SCORING row must be the same number, or a student
    // reads one total and the gradebook records another.
    if (ASSIGNMENTS[code] && ASSIGNMENTS[code].points !== points) {
      throw new Error(`${code}: Canvas points (${ASSIGNMENTS[code].points}) and the topic's points (${points}) disagree`);
    }
    // A committee lookup (Topic 2) is required work, so it is listed where it sits on
    // the page: after the source note, before the application note.
    const asked = [...(topic.worksheet || []), ...topic.questions.filter(q => !q.optional)].map(q => q.text);
    if (topic.lookup) asked.splice(1, 0, 'Committee lookup: ' + topic.lookup.facts.map(f => f.prompt).join(' ') + ' Then: ' + topic.lookup.question.text);
    const required = asked
      .map(q => `                    <li>${esc(plain(q))}</li>`).join('\n');
    const criteria = topic.successCriteria
      .map(c => `                    <li>${esc(plain(c.criteria))}</li>`).join('\n');
    const rubric = topic.rubric
      .map(r => `                    <li><strong>${esc(r.label)}</strong>: ${esc(r.description)}</li>`).join('\n');
    const rows = [
      cleanRow('OVERVIEW', `                <p>${esc(plain(topic.overview))}</p>`),
      cleanRow('STEP 1: Open', `                <p><a class="inline_disabled" href="${pageUrl}" target="_blank" rel="noopener"><strong>Open Topic ${topic.n} on BeCurrent</strong></a></p>
                <p>Everything happens on the website. There is nothing to download.</p>`),
      cleanRow('STEP 2: Investigate', `                <p>Use the assigned clip windows and prepared evidence cards. Complete the five-item practice and correct your choices. ${topic.worksheet ? 'Work independently. Watch the two opening clips with headphones and read the six notes boxes on the page; no copied notes or teacher presentation is required. Answer worksheet Questions 1–8 where they appear. Questions 6–8 are the source note, application note, and final explanation, not extra tasks. Short phrases and bullets are welcome.' : topic.resultsNotebook ? 'Complete the guided results notebook and one final explanation. Earlier source/application notes are optional planning.' : (topic.lookup ? 'Submit a short source note, a committee lookup, an application note, and a final explanation. A factual bullet, three facts from house.gov with one or two sentences, two short application bullets, and two or three final sentences are enough.' : 'Submit a short source note, an application note, and a final explanation. A factual bullet, two short application bullets, and two or three final sentences are enough.')}</p>
                <ol>
${required}
                </ol>
                <p>Start here frames, read-aloud support, voice typing, and agreed paper accommodations are available. Background dropdowns and Push further are optional. Political preferences are not scored.</p>`),
      cleanRow('STEP 3: Submit', `                <p>Choose <strong>Gather All My Work</strong>. Paste into this Canvas Text Entry and submit. If copying is blocked, use the manual-copy box. Saving a draft on BeCurrent is not submission.</p>${due ? `
                <p>Aim to submit before lunch. <strong>Due: the start of class on ${longDate(due)}.</strong></p>` : `
                <p>Submit before lunch.</p>`}`),
      cleanRow('SUCCESS CRITERIA', `                <ol>
${criteria}
                </ol>`),
      cleanRow(`SCORING: ${points} points`, `                <ul>
${rubric}
                </ul>`)
    ];
    if (topic.afterElection) {
      rows.splice(1, 0, cleanRow('AFTER NOVEMBER 3',
        '                <p>Complete after November 3, using sourced 2026 outcomes. Keep unresolved races unresolved; do not invent winners.</p>'));
    }
    const banner = (ASSIGNMENTS[code] && ASSIGNMENTS[code].banner) || `Topic ${topic.n}`;
    return `${cleanTable(cleanBanner(`${esc(plain(unit.meta.unit))} &middot; ${esc(banner)}`,
      esc(plain(topic.title))), rows)}
<p>After lunch: CNN10 and daily reporting through The Desk.</p>`;
  }
  const m = unit.meta;
  const a = ASSIGNMENTS[code];
  const reverseHistory = !!topic.page;
  const pageUrl = artifactUrl(unit, topic);
  const unitUrl = `${SITE}/${m.unitKey}/index.html`;
  const questions = topic.questions || [];

  const criteria = (topic.successCriteria || [])
    .map(c => `    <li>${esc(plain(c.criteria))}</li>`).join('\n');

  const qs = questions.map((q, i) =>
    `    <li><strong>${esc(plain(q.skill))}.</strong> ${esc(plain(q.text))}</li>`).join('\n');

  return `<h2>${esc(objectName(m.unit))}, ${esc(plain(topic.topic))}: ${esc(objectName(topic.title))}</h2>
<p><em>${esc(plain(topic.subtitle))}</em></p>

<h3>Step 1 &mdash; Open the ${reverseHistory ? 'investigation' : 'Brief'}</h3>
<p><a class="inline_disabled" href="${pageUrl}" target="_blank" rel="noopener">${esc(objectName(topic.title))}</a></p>
<p>Everything happens on the website. There is nothing to download.</p>

<h3>Step 2 &mdash; Read it and answer all ${questions.length}</h3>
<p>${esc(plain(topic.overview))}</p>
<ol>
${qs}
</ol>
${reverseHistory ? '' : '<p>Every question has a <strong>START HERE</strong> card and a <strong>PUSH FURTHER</strong> card. START HERE is the whole answer, not a lesser one. Take PUSH FURTHER when you have the first part down.</p>'}
<p><strong>Type a real answer in every box.</strong> ${reverseHistory ? 'Gather This Topic' : 'Gather All My Work'} collects exactly what you typed and nothing else. An empty box is an empty box in your submission, and it is the only record I see.</p>

<h3>Step 3 &mdash; Submit in Canvas</h3>
<ol>
    <li>Scroll to the <strong>${reverseHistory ? 'Gather and submit' : 'Save Your Work'}</strong> panel at the end of the page.</li>
    <li>Click <strong>${reverseHistory ? 'Gather This Topic' : 'Gather All My Work'}</strong>. This pulls every response you typed into one block.</li>
    <li>Click <strong>Copy to Clipboard</strong>.</li>
    <li>Paste it into the submission box below and click Submit.</li>
</ol>
<p><strong>This is the only way your work reaches me.</strong> BeCurrent saves your typing in the browser on the device you used, but that is not a submission and it does not follow you to another Chromebook. If you do not submit in Canvas, I have no record that you did the work.</p>

<h3>Due</h3>
<p>The beginning of our next class period.</p>

<h3>Success criteria</h3>
<ol>
${criteria}
</ol>

<p><a class="inline_disabled" href="${unitUrl}" target="_blank" rel="noopener">The whole ${esc(objectName(m.unit))} unit, if you missed a topic</a></p>`;
}

/**
 * A scheduled day's own assignment (Election Day: Reading a Real Ballot), in the same
 * branded table as the topics' assignments. Every question and criterion is read out of
 * the day's `assignment` object, the same one the student page is built from.
 */
function dayAssignmentBody(unit, day, code) {
  const a = day.assignment;
  if (ASSIGNMENTS[code] && ASSIGNMENTS[code].points !== a.points) {
    throw new Error(`${code}: Canvas points (${ASSIGNMENTS[code].points}) and the assignment's points (${a.points}) disagree`);
  }
  const pageUrl = `${SITE}/${unit.meta.unitKey}/${a.page}`;
  const due = CALENDAR[code] && CALENDAR[code].due;
  const total = a.parts.reduce((n, p) => n + p.questions.length, 0);
  const parts = a.parts.map(p => `                    <li><strong>${esc(plain(p.title))}</strong> (${p.questions.length} question${p.questions.length === 1 ? '' : 's'}). ${esc(plain(p.intro))}</li>`).join('\n');
  const criteria = a.successCriteria
    .map(c => `                    <li>${esc(plain(c.criteria))}</li>`).join('\n');
  const rubric = a.rubric
    .map(r => `                    <li><strong>${esc(r.label)}</strong>: ${esc(r.description)}</li>`).join('\n');
  const rows = [
    cleanRow('OVERVIEW', `                <p>${esc(plain(a.overview))}</p>`),
    cleanRow('STEP 1: Open', `                <p><a class="inline_disabled" href="${pageUrl}" target="_blank" rel="noopener"><strong>Open ${esc(plain(a.title))} on BeCurrent</strong></a></p>
                <p>The real ${esc(plain(a.ballot.precinct))} sample ballot is on the page, all ${a.ballot.pages} pages. Everything happens on the website. There is nothing to download.</p>`),
    cleanRow('STEP 2: Answer', `                <p>Work down the page on your own. ${total} short questions in ${a.parts.length} parts:</p>
                <ol>
${parts}
                </ol>
                <p>A word or short phrase is enough for Part 1. One or two sentences is enough everywhere else. Sentence starters, read-aloud support, voice typing, and agreed paper accommodations are available.</p>`),
    cleanRow('STEP 3: Submit', `                <p>Choose <strong>Gather All My Work</strong>. Paste into this Canvas Text Entry and submit. If copying is blocked, use the manual-copy box. Saving a draft on BeCurrent is not submission.</p>${due ? `
                <p>Aim to submit before you leave today. <strong>Due: the start of class on ${longDate(due)}.</strong></p>` : `
                <p>Submit before you leave today.</p>`}`),
    cleanRow('SUCCESS CRITERIA', `                <ol>
${criteria}
                </ol>`),
    cleanRow(`SCORING: ${a.points} points`, `                <ul>
${rubric}
                </ul>
                <p>${esc(plain(a.privacy))}</p>`)
  ];
  const banner = (ASSIGNMENTS[code] && ASSIGNMENTS[code].banner) || day.topic;
  return `${cleanTable(cleanBanner(`${esc(plain(unit.meta.unit))} &middot; ${esc(plain(banner))}`,
    esc(plain(a.title))), rows)}`;
}

/**
 * Midterms 6 (Topic 5), rebuilt 2026-11-05 as Election Results: What Happened and Why?
 * The same branded table as the ballot assignment, read out of topic.analysis, the
 * object the student page is built from, so the two cannot describe different work.
 */
function analysisAssignmentBody(unit, topic, code) {
  const a = topic.analysis;
  if (ASSIGNMENTS[code] && ASSIGNMENTS[code].points !== topic.points) {
    throw new Error(`${code}: Canvas points (${ASSIGNMENTS[code].points}) and the topic's points (${topic.points}) disagree`);
  }
  const pageUrl = artifactUrl(unit, topic);
  const due = CALENDAR[code] && CALENDAR[code].due;
  const total = a.parts.reduce((n, p) => n + p.questions.length, 0);
  const parts = a.parts.map(p => `                    <li><strong>${esc(plain(p.title))}</strong> (${p.questions.length} question${p.questions.length === 1 ? '' : 's'}). ${esc(plain(p.intro))}</li>`).join('\n');
  const criteria = topic.successCriteria
    .map(c => `                    <li>${esc(plain(c.criteria))}</li>`).join('\n');
  const rubric = topic.rubric
    .map(r => `                    <li><strong>${esc(r.label)}</strong>: ${esc(r.description)}</li>`).join('\n');
  const rows = [
    cleanRow('OVERVIEW', `                <p>${esc(plain(topic.overview))}</p>`),
    cleanRow('STEP 1: Open', `                <p><a class="inline_disabled" href="${pageUrl}" target="_blank" rel="noopener"><strong>Open ${esc(plain(topic.title))} on BeCurrent</strong></a></p>
                <p>The videos, the article and the result links are all on the page. Everything happens on the website. There is nothing to download.</p>`),
    cleanRow('STEP 2: Answer', `                <p>Watch the videos together, read the article, then work down the page on your own. ${total} questions in ${a.parts.length} parts:</p>
                <ol>
${parts}
                </ol>
                <p>One or two sentences is enough for Parts 1 and 2. A short phrase and a source is enough for most of Part 3. Sentence starters, read-aloud support, voice typing, and agreed paper accommodations are available.</p>`),
    cleanRow('STEP 3: Submit', `                <p>Choose <strong>Gather All My Work</strong>. Paste into this Canvas Text Entry and submit. If copying is blocked, use the manual-copy box. Saving a draft on BeCurrent is not submission.</p>${due ? `
                <p>Aim to submit before lunch. <strong>Due: the start of class on ${longDate(due)}.</strong></p>` : `
                <p>Submit before lunch.</p>`}`),
    cleanRow('SUCCESS CRITERIA', `                <ol>
${criteria}
                </ol>`),
    cleanRow(`SCORING: ${topic.points} points`, `                <ul>
${rubric}
                </ul>
                <p>${esc(plain(a.privacy))}</p>`)
  ];
  const banner = (ASSIGNMENTS[code] && ASSIGNMENTS[code].banner) || `Topic ${topic.n}`;
  return `${cleanTable(cleanBanner(`${esc(plain(unit.meta.unit))} &middot; ${esc(banner)}`,
    esc(plain(topic.title))), rows)}
<p>After lunch: CNN10 and daily reporting through The Desk.</p>`;
}

function renderAssignments(unit) {
  const m = unit.meta;
  const code = String(m.code || '').toUpperCase();
  const topics = withDays(unit).filter(t => ASSIGNMENTS[code + t.n] && hasOnlineArtifact(t));
  const out = [];

  out.push(`# ${objectName(m.unit)} Assignments, Paste-Ready`);
  out.push('');
  out.push('**Generated by `scripts/build-canvas-events.js`. Do not hand-edit.**');
  out.push('The overview, the questions and the success criteria are the same text the');
  out.push('online lesson shows, read out of the content module rather than retyped, so a student');
  out.push('cannot be assessed against a criterion they were never shown.');
  out.push('');
  out.push('Topics with no entry here are done on paper and deliberately have no Canvas');
  out.push('assignment. A gradebook row nobody can submit to reads as missing work for the');
  out.push('whole class.');
  out.push('');
  out.push('## Settings, the same for every one');
  out.push('');
  out.push('| Setting | Value |');
  out.push('|---|---|');
  out.push('| Submission type | Online, then **Text Entry** |');
  out.push('| Attempts | Unlimited |');
  out.push('| Display grade as | Points |');
  out.push('| Peer review | Off |');
  out.push('| Anonymous grading | **Off** |');
  out.push('');
  out.push('**Text Entry is required, not a default.** `scripts/parse-canvas-submissions.js`');
  out.push('reads the HTML body of a Text Entry submission. A file upload cannot be parsed');
  out.push('and will not appear in any analysis. **Anonymous grading must stay off**: it');
  out.push('suppresses the student name the parser uses, and the result is a run of');
  out.push('unattributable rows in `exceptions.csv`.');
  out.push('');
  out.push('---');
  out.push('');

  topics.forEach((t, i) => {
    const c = code + t.n;
    const a = ASSIGNMENTS[c];
    out.push(`## ${a.name}`);
    out.push('');
    out.push(`**Assignment name, Canvas and PowerSchool, character for character:** \`${a.name}\`  `);
    out.push(`**Points:** ${a.points}  `);
    out.push(`**Calendar event it belongs to:** \`${eventTitleFor(c, t)}\`  `);
    if (CALENDAR[c]) {
      out.push(`**Taught:** ${longDate(CALENDAR[c].date)}  `);
      out.push(`**Due date in Canvas:** ${longDate(CALENDAR[c].due)}, set to the start time of your class period  `);
    }
    out.push('');
    out.push('Paste the block below through the RCE **`</>`** HTML editor, never the visual one.');
    out.push('');
    out.push('```html');
    out.push(assignmentBody(unit, t, c));
    out.push('```');
    out.push('');
    if (i < topics.length - 1) {
      out.push('---');
      out.push('');
    }
  });

  return out.join('\n').replace(/\n{3,}/g, '\n\n').replace(/\s+$/, '') + '\n';
}

// ── The Canvas toolkit inside the Run of Show ───────────────────────────────
//
// A clean (video-first) unit has a teacher Run of Show per topic, and that is the
// page open on the teacher's machine on the day its Canvas objects get built. So
// the same eventTable() and assignmentBody() the paste documents print are also
// written as data the Run of Show reads, and the page gives each one the calendar
// toolkit's preview, copy button and select-by-hand field. One builder writes all
// of them, so the Run of Show and the documents cannot hand the teacher two
// different events or assignments.
function renderCanvasKit(unit) {
  const m = unit.meta;
  const code = String(m.code || '').toUpperCase();
  const topics = {};
  (unit.topics || []).forEach(t => {
    const c = code + t.n;
    const cal = CALENDAR[c];
    const entry = {
      event: { title: eventTitleFor(c, t), date: cal ? longDate(cal.date) : '', html: eventTable(unit, t, c) }
    };
    if (ASSIGNMENTS[c] && hasOnlineArtifact(t)) {
      entry.assignment = {
        name: ASSIGNMENTS[c].name,
        points: ASSIGNMENTS[c].points,
        due: cal && cal.due ? longDate(cal.due) : '',
        html: assignmentBody(unit, t, c)
      };
    }
    topics[c] = entry;
  });
  return '/* GENERATED by scripts/build-canvas-events.js. Do not hand-edit.\n'
    + '   The Canvas calendar events and assignment bodies for the Run of Show, the same\n'
    + `   text as docs/canvas/${m.unitKey}-calendar-events.md and ${m.unitKey}-assignments.md. */\n`
    + 'window.BECURRENT_CANVAS_KIT=' + JSON.stringify({ unit: m.unitKey, topics }, null, 1) + ';\n';
}

// ── The News Log ─────────────────────────────────────────────────────────────
//
// The Desk's route to Canvas: ONE assignment per TWO-WEEK CYCLE, in its own
// assignment group, and every word of it derived from scripts/lib/desk-content.js
// so it cannot describe a Desk the students are not being shown. Two weeks is
// about five class periods on a block schedule.
//
// It is one assignment a cycle rather than one a day, and the reasons run in both
// directions. One a day is 180 gradebook columns a year, which nobody reads, and
// 180 Canvas objects to build by hand. One for the whole year is a single column
// where a missed fortnight is invisible. A per-cycle column is the split the Desk's
// own accountability note asks for: a blank one says a run of periods was lost while
// there is still time to do something about it.
//
// The cycle boundaries are not this file's to invent. They come from
// desk.log.anchorMonday, which is the same value the student's browser counts from,
// so the assignment a teacher builds and the window the gather button collects
// cannot disagree.
//
// ATTEMPTS MUST BE UNLIMITED, and here that is not the usual reason. Students
// paste the accumulating log EVERY day, so the first period is attempt 1 and the
// last carries the whole cycle. That is not a convenience, it is the only backup
// that exists. Two weeks of filings live in one browser's localStorage until they
// are copied out, the privacy rule correctly forecloses any server-side copy, and a
// cleared Chromebook profile in week two takes week one with it.
//
// It is deliberately NOT a Canvas Discussion, which is the Canvas feature that
// looks most like a journal. A discussion is visible to the class, and the Desk's
// first house rule is that a student's name is never on the board unless they put
// it there. A journal that publishes the room's filings under their names breaks
// the constraint the whole daily half is built around, in writing rather than out
// loud.
const NEWS_LOG = {
  group: 'News Log',
  // Named for the cycle it covers, both ends, because "News Log 3" tells a student
  // nothing about which filings belong in it and a single date does not say which
  // fortnight. The student's own paste prints the same range at the top, which is
  // what lets a teacher see at a glance that a log landed under the right assignment.
  name: range => `${PREFIX} - News Log - ${range}`,
  points: 20
};

// The cycle windows, derived from the Desk's anchor rather than typed here, so the
// assignment names and the gather button's window cannot drift apart. Returns the
// first `count` cycles as { start, end, range } with plain-date arithmetic.
function logCycles(desk, count) {
  const log = (desk && desk.log) || {};
  const weeks = Number(log.weeks) || 1;
  const parts = String(log.anchorMonday || '').split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return [];
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July',
    'August', 'September', 'October', 'November', 'December'];
  const out = [];
  for (let i = 0; i < count; i++) {
    const start = new Date(parts[0], parts[1] - 1, parts[2] + i * weeks * 7);
    const end = new Date(parts[0], parts[1] - 1, parts[2] + (i + 1) * weeks * 7 - 1);
    const left = `${MONTHS[start.getMonth()]} ${start.getDate()}`;
    const right = (start.getMonth() === end.getMonth() ? '' : `${MONTHS[end.getMonth()]} `)
      + end.getDate();
    out.push({ start, end, range: `${left} to ${right}` });
  }
  return out;
}

function newsLogBody(desk) {
  const m = desk.meta || {};
  const story = desk.story || {};
  const deskUrl = `${SITE}/daily/index.html`;
  const lanes = (desk.lanes || []).map(l =>
    `    <li><strong>${esc(objectName(l.name))}.</strong> ${esc(plain(l.scope))} `
    + `Ask yourself: ${esc(plain(l.question))}</li>`).join('\n');
  const boxes = (story.facts || []).map(f =>
    `    <li><strong>${esc(plain(f.label))}.</strong> ${esc(plain(f.ask))}</li>`)
    .concat((story.questions || []).map(q =>
      `    <li><strong>${esc(plain(q.label))}.</strong> ${esc(plain(q.text))}</li>`))
    .join('\n');
  const ways = (story.ways || []).map(w => `    <li>${esc(plain(w))}</li>`).join('\n');

  return `<h2>${esc(objectName(m.title))}: your News Log for these two weeks</h2>
<p><em>${esc(plain(m.deck))}</em></p>

<h3>Step 1 &mdash; Open the Desk</h3>
<p><a class="inline_disabled" href="${deskUrl}" target="_blank" rel="noopener">${esc(objectName(m.title))}</a></p>
<p>Everything happens on that page. There is nothing to download, and each class period gets its own sheet.</p>

<h3>Step 2 &mdash; File two stories, every class</h3>
<ol>
${lanes}
</ol>
<p>Five boxes for each story:</p>
<ol>
${boxes}
</ol>
<p>Three ways to file, all equal:</p>
<ul>
${ways}
</ul>

<h3>Step 3 &mdash; Copy your log into Canvas, every day</h3>
<ol>
    <li>Scroll to <strong>My News Log</strong> at the bottom of the Desk.</li>
    <li>Click <strong>Gather My Log</strong>. This collects every day you have filed in this log, today included.</li>
    <li>Click <strong>Copy to Clipboard</strong>.</li>
    <li>Paste it into the submission box below and click Submit.</li>
</ol>
<p><strong>Do this at the end of every class, not just on the last day.</strong> You can submit here as many times as you like, and the last one is the one I grade, so each day you paste your whole log in again and it replaces the day before. That is also your only backup: your filings are saved in the browser on the device you used, they do not follow you to another Chromebook, and if that browser gets cleared they are gone. Pasting daily means the worst you can ever lose is one day.</p>

<h3>Due</h3>
<p>The end of the last class period in this two-week stretch. Paste it in every day before then.</p>

<h3>What I am looking for</h3>
<ol>
    <li>One local story and one national or international story for each class period.</li>
    <li>The outlet and the date on every story. A story you cannot source is a rumour.</li>
    <li>Two sentences on what happened, in your own words, and two on why it caught you.</li>
    <li>An honest confidence rating. A Shaky tells me more than a dishonest Could teach it.</li>
</ol>`;
}

function renderNewsLog(desk) {
  const m = desk.meta || {};
  const story = desk.story || {};
  const log = desk.log || {};
  const weeks = Number(log.weeks) || 1;
  const periods = Number(log.periods) || 5;
  const anchor = String(log.anchorMonday || '');
  // Six shown, which is a term's worth. Enough to build from without turning the
  // doc into a calendar it would then have to be kept in step with.
  const cycles = logCycles(desk, 6);
  const perDay = (desk.lanes || []).length
    * ((story.facts || []).length + (story.questions || []).length);
  const out = [];

  out.push('# The News Log, Paste-Ready');
  out.push('');
  out.push('**Generated by `scripts/build-canvas-events.js` from `scripts/lib/desk-content.js`.');
  out.push('Do not hand-edit.**');
  out.push('The lanes, the boxes and the ways to file below are the same text the Desk shows,');
  out.push('read out of the content module rather than retyped, so a student cannot be');
  out.push('assessed against something they were never shown.');
  out.push('');
  out.push(`One assignment **every ${weeks} weeks**, all year, which on a block schedule is`);
  out.push(`about ${periods} class periods. It is the Desk's only route to Canvas:`);
  out.push(`${perDay} boxes a day, about ${perDay * periods} a cycle, all pasted into this one box.`);
  out.push('');
  out.push('**The cycle boundaries are not typed here.** They are derived from');
  out.push('`desk.log.anchorMonday` in `scripts/lib/desk-content.js`, which is the same value');
  out.push('the student\'s browser counts from, so the assignment you build and the window the');
  out.push('Gather button collects cannot disagree. Change the anchor between cycles, never');
  out.push('inside one.');
  out.push('');
  out.push('## Settings');
  out.push('');
  out.push('| Setting | Value |');
  out.push('|---|---|');
  out.push('| Submission type | Online, then **Text Entry** |');
  out.push('| Attempts | **Unlimited** |');
  out.push(`| Assignment group | \`${NEWS_LOG.group}\` |`);
  out.push(`| Points | ${NEWS_LOG.points} |`);
  out.push('| Display grade as | Points |');
  out.push('| Peer review | Off |');
  out.push('| Anonymous grading | **Off** |');
  out.push('');
  out.push('**Unlimited attempts is load-bearing here, for a different reason than on a');
  out.push('Brief.** Students paste the accumulating log every day, so the first period is');
  out.push('attempt 1, the last attempt carries the whole cycle, and that last attempt is the');
  out.push('one you grade. The daily paste is the only backup that exists. Two weeks of');
  out.push('filings live in one browser\'s `localStorage` until the student copies them out,');
  out.push('nothing in this course sends student writing anywhere on its own, and a cleared');
  out.push('Chromebook profile in week two takes week one with it. Cap the attempts and you');
  out.push('have removed the backup.');
  out.push('');
  out.push('**Not a Discussion.** A Canvas discussion is the feature that looks most like a');
  out.push('journal, and it is the wrong one: a discussion is visible to the class, and the');
  out.push('Desk\'s first house rule is that a student\'s name is never on the board unless');
  out.push('they put it there. Filings are read aloud with names removed. A discussion would');
  out.push('break that in writing.');
  out.push('');
  out.push('**Text Entry is required, not a default.** `scripts/parse-canvas-submissions.js`');
  out.push('reads the HTML body of a Text Entry submission, and the Desk\'s record footer');
  out.push('rides in it. A file upload cannot be parsed and will not appear in any analysis.');
  out.push('');
  out.push('## Naming, and the first cycles');
  out.push('');
  out.push('Named for the stretch it covers, both ends, so the gradebook sorts');
  out.push('chronologically and a gap is visible at a glance. These are computed from the');
  out.push(`anchor Monday \`${anchor}\`, so they are the real boundaries rather than an`);
  out.push('example:');
  out.push('');
  out.push('```');
  cycles.forEach(c => out.push(NEWS_LOG.name(c.range)));
  out.push('```');
  out.push('');
  out.push('ASCII only, and identical in Canvas and PowerSchool character for character. The');
  out.push('range matches the line the student\'s own paste prints at the top, which is what');
  out.push('lets you tell at a glance that a log landed under the right assignment.');
  out.push('');
  out.push('## The body');
  out.push('');
  out.push('The same body every cycle. Paste it through the RCE **`</>`** HTML editor, never');
  out.push('the visual one. Duplicate the previous assignment in Canvas and change the name');
  out.push('and the dates rather than pasting this eighteen times.');
  out.push('');
  out.push('```html');
  out.push(newsLogBody(desk));
  out.push('```');
  out.push('');
  out.push('## What arrives, and how to read it');
  out.push('');
  out.push(`Each day contributes ${perDay >= 1 ? '' : ''}six records: one Source record per story carrying the`);
  out.push('outlet, the date and the link, then one per question. A full cycle of');
  out.push(`${periods} periods is about ${periods * 6} records in one submission, and they carry the`);
  out.push('machine footer `scripts/parse-canvas-submissions.js` reads.');
  out.push('');
  out.push('Two things to know when reading one, both documented in `docs/CANVAS-CAPTURE.md`:');
  out.push('');
  out.push('- **The record label carries the date, the slot does not.** A heading reads');
  out.push('  `Fri Sep 12, Local story, Why it caught me`, so five days of the same two');
  out.push('  questions stay distinguishable in the paste. The slot stays `desk-local-why` on');
  out.push('  every day of the year, which is what lets one question be looked at across a');
  out.push('  cycle and across a room.');
  out.push('- **`expected` counts the days actually filed, not the class periods held.** The');
  out.push('  Desk has no calendar and cannot know the cycle had four meetings, so it never');
  out.push('  reports an absent day as a shortfall. The completeness signal is the');
  out.push('  **Days filed** line at the top of the student\'s paste, and a blank box inside a');
  out.push('  day that was filed arrives as a `BLANK` exception.');

  return out.join('\n').replace(/\n{3,}/g, '\n\n').replace(/\s+$/, '') + '\n';
}

function renderUnit(unit) {
  const m = unit.meta;
  const code = String(m.code || '').toUpperCase();
  const topics = withDays(unit);
  const out = [];

  out.push(`# ${objectName(m.unit)} Calendar Events, Paste-Ready`);
  out.push('');
  out.push('**Generated by `scripts/build-canvas-events.js`. Do not hand-edit.**');
  out.push('OVERVIEW, LEARNING TARGETS and SUCCESS CRITERIA are lifted verbatim from');
  out.push(`\`scripts/lib/unit-content/${m.unitKey}.js\`. Change a target there and rerun the`);
  out.push('generator; never edit a target inside Canvas, and never edit one here.');
  out.push('');
  out.push('```bash');
  out.push('node scripts/build-canvas-events.js          # write');
  out.push('node scripts/build-canvas-events.js --check  # fail on drift, write nothing');
  out.push('```');
  out.push('');
  out.push('## How to paste one of these');
  out.push('');
  out.push('1. Canvas Calendar, click the day, **Edit**, then **More Options**.');
  out.push('2. Title the event exactly as given below.');
  out.push('3. In the Rich Content Editor, click the **`</>`** icon to open the HTML editor.');
  out.push('   **Never paste this into the visual editor.** Pasting rendered HTML there');
  out.push('   injects wrapper `<div>`s and inline font declarations that collapse the table.');
  out.push('4. Paste the whole `<table>` block.');
  out.push('5. Switch back to the visual editor, delete the `[INSERT ASSIGNMENT LINK]`');
  out.push('   placeholder, and insert the real assignment from the right-hand course-links');
  out.push('   panel, **Assignments**, click the assignment. Do not hand-type that link; see');
  out.push('   Section 5 of `CANVAS-BUILD-GUIDE.md` for why.');
  out.push('6. Save.');
  out.push('');
  out.push('Every link below points at the live GitHub Pages build:');
  out.push(`\`${SITE}/${m.unitKey}/\``);
  out.push('');

  out.push('## The events at a glance');
  out.push('');
  const dated = topics.some(t => CALENDAR[code + t.n]);
  out.push(dated ? '| Date | Event title | Assignment to link | Due |' : '| Event title | Assignment to link | Submits |');
  out.push(dated ? '|---|---|---|---|' : '|---|---|---|');
  topics.forEach(t => {
    const c = code + t.n;
    const a = ASSIGNMENTS[c];
    const cal = CALENDAR[c];
    out.push(dated
      ? `| ${cal ? longDate(cal.date) : ''} | \`${eventTitleFor(c, t)}\` | ${a ? `\`${a.name}\`` : t.day ? 'none, a paper day' : 'none, on paper' } | ${cal && a ? longDate(cal.due) : ''} |`
      : `| \`${eventTitleFor(c, t)}\` | ${a ? `\`${a.name}\`` : 'none, on paper' } | ${a ? 'Yes' : 'No'} |`);
  });
  out.push('');
  out.push('---');
  out.push('');

  topics.forEach((t, i) => {
    const c = code + t.n;
    const a = ASSIGNMENTS[c];

    out.push(`## ${eventTitleFor(c, t)}`);
    out.push('');
    if (CALENDAR[c]) out.push(`**Class date:** ${longDate(CALENDAR[c].date)}  `);
    out.push(`**Event title:** \`${eventTitleFor(c, t)}\`  `);
    out.push(`**Assignment to link:** ${a ? `\`${a.name}\`` : t.day ? '_none, this day is done on paper_' : '_none, this topic is done on paper_'}  `);
    out.push(`**Source:** \`scripts/lib/unit-content/${m.unitKey}.js\`, ${plain(t.topic)}  `);
    out.push('');

    if (t.n === 1 && !['reverse-history','video-first'].includes(m.renderer)) {
      out.push(DECK_URL
        ? `The slide deck for this topic: <${DECK_URL}>`
        : '> **The slide deck link is still pending.** Set `DECK_URL` at the top of'
          + ' `scripts/build-canvas-events.js` and rerun, rather than pasting a URL'
          + ' straight into Canvas. Nothing here invents one: a module item pointing at'
          + ' a guessed URL looks identical to a live one until a student clicks it.');
      out.push('');
    }

    if ((t.withholdTitles || []).length) {
      out.push('> **Do not name the film anywhere in Canvas before this topic runs.** The');
      out.push('> event title, the module text header and the assignment name all stay');
      out.push('> vague on purpose. A student who looks the title up in advance reads what');
      out.push('> they are supposed to conclude and arrives having concluded it.');
      out.push('');
    }

    out.push('```html');
    out.push(eventTable(unit, t, c));
    out.push('```');
    out.push('');
    if (i < topics.length - 1) {
      out.push('---');
      out.push('');
    }
  });

  return out.join('\n').replace(/\n{3,}/g, '\n\n').replace(/\s+$/, '') + '\n';
}

// The page shell both copy tools share (calendar events and assignments): BeCurrent's
// palette inlined as literals, and the two-path clipboard script. One copy of each, so
// the two pages cannot drift into two different looks or two different copy bugs.
const CANVAS_PAGE_STYLE = `<style>
  /* GENERATED by scripts/build-canvas-events.js. Do not hand-edit.
     BeCurrent's palette, inlined as literals because this page has to work as a
     standalone file with no access to assets/css/becurrent-brand.css. Keep in step
     with that file by hand; only a teacher ever sees this.
       --signal #CE1400  --signal-deep #A31000  --black-900 #111111
       --ink #141414     --newsprint #F4F2ED    --clean-paper #FFFEFB */
  *,*::before,*::after{box-sizing:border-box}
  body{margin:0;background:#F4F2ED;color:#141414;font:16px/1.6 Georgia,"Times New Roman",serif}
  .wrap{width:min(920px,94vw);margin:0 auto;padding:0 0 64px}

  header.masthead{background:#111111;color:#FFFEFB;padding:26px 0 22px;margin-bottom:26px;border-bottom:4px solid #CE1400}
  header.masthead .wrap{padding-bottom:0}
  header.masthead h1{margin:0 0 6px;font-size:1.6rem;line-height:1.2;letter-spacing:.02em}
  header.masthead p{margin:0;color:#E9958C;font-size:.92rem}

  .card{background:#FFFEFB;border:1px solid rgba(20,20,20,.14);border-top:4px solid #141414;
    border-radius:12px;padding:20px 24px;margin:0 0 26px}
  .card h2{margin:0 0 10px;font-size:1.15rem;letter-spacing:.02em}
  .card ol{margin:0 0 0 1.1rem;padding:0}
  .card li{margin:0 0 6px}
  .card p{margin:0 0 10px}
  .card p:last-child,.card li:last-child{margin-bottom:0}

  .jump{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 26px}
  .jump a{font:700 .78rem/1 system-ui,sans-serif;text-transform:uppercase;letter-spacing:.08em;
    text-decoration:none;color:#A31000;background:rgba(206,20,0,.10);
    border:1px solid rgba(206,20,0,.24);border-radius:999px;padding:8px 14px}
  .jump a:hover{background:#CE1400;color:#FFFEFB;border-color:#CE1400}

  .event{background:#FFFEFB;border:1px solid rgba(20,20,20,.14);border-top:4px solid #CE1400;
    border-radius:12px;padding:20px 24px 22px;margin:0 0 30px}
  .event-num{font:700 .72rem/1 system-ui,sans-serif;text-transform:uppercase;letter-spacing:.12em;color:#A31000}
  .event h2{margin:8px 0 2px;font-size:1.22rem;line-height:1.25;letter-spacing:.02em}
  .event-sub{margin:0;color:#454545;font-style:italic;font-size:.94rem}

  dl.meta{display:grid;grid-template-columns:max-content 1fr;gap:4px 16px;margin:16px 0 0;font-size:.88rem}
  dl.meta dt{font:700 .68rem/1.6 system-ui,sans-serif;text-transform:uppercase;letter-spacing:.09em;color:#5A5A5A}
  dl.meta dd{margin:0}
  code{font:.84rem/1.5 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;
    background:rgba(20,20,20,.07);padding:2px 6px;border-radius:4px}
  .muted{color:#5A5A5A}

  .warn{margin:16px 0 0;padding:12px 14px;font-size:.9rem;
    background:rgba(206,20,0,.10);border-left:4px solid #CE1400;border-radius:0 8px 8px 0}

  .actions{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin:18px 0 4px}
  .btn{font:700 .84rem/1 system-ui,sans-serif;cursor:pointer;background:#CE1400;color:#FFFEFB;
    border:1px solid #CE1400;border-radius:8px;padding:11px 16px}
  .btn:hover{background:#A31000;border-color:#A31000}
  .btn.quiet{background:transparent;color:#A31000}
  .btn.quiet:hover{background:rgba(206,20,0,.10)}
  .btn:focus-visible,a:focus-visible,summary:focus-visible,textarea:focus-visible{
    outline:3px solid #141414;outline-offset:2px}
  .status{font:700 .84rem/1.4 system-ui,sans-serif;color:#A31000;min-height:1.2em}

  details{margin:14px 0 0}
  summary{cursor:pointer;font:700 .72rem/1.6 system-ui,sans-serif;text-transform:uppercase;
    letter-spacing:.09em;color:#5A5A5A;padding:4px 0}
  summary:hover{color:#141414}

  /* The preview has one job: show what Canvas will show, so it must host the markup
     rather than restyle it.

     NO text-transform. Four of the five row labels are uppercase in the markup
     itself, but "BeCurrent Link" is mixed case, and uppercasing it here renders
     BECURRENT LINK, which is not what gets pasted. A preview that quietly disagrees
     with the thing it previews is worse than no preview.

     Sans-serif for the same reason: Canvas sets its own body font, so the table will
     not come out in this page's Georgia. */
  .preview{margin:10px 0 0;overflow-x:auto}
  .preview table{max-width:100%}
  .preview td{font-family:system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif}
  .preview h3{margin:0;font-size:.86rem;letter-spacing:.02em}
  .preview p,.preview li{font-size:.9rem;line-height:1.5}
  .preview ol{margin:0;padding-left:1.2rem}

  textarea.raw{width:100%;min-height:15rem;margin-top:10px;padding:12px;
    font:.76rem/1.5 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;
    color:#141414;background:#F4F2ED;border:1px solid rgba(20,20,20,.14);
    border-radius:8px;resize:vertical;white-space:pre}

  .offscreen{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;
    clip:rect(0 0 0 0);white-space:nowrap;border:0}

  footer.note{color:#454545;font-size:.86rem;text-align:center;
    border-top:1px solid rgba(20,20,20,.14);padding-top:18px}

  @media print{
    header.masthead{background:#fff;color:#111;border-bottom-color:#111}
    header.masthead p{color:#454545}
    .jump,.actions{display:none}
    .event{break-inside:avoid;border-top-color:#111}
    details{display:block}
    summary,textarea.raw{display:none}
  }
</style>`;

function copyScript(titleWhat, bodyWhat) {
  return `<script>
(function () {
  'use strict';

  // Two paths to the clipboard, and the second is why the markup also sits in a
  // textarea. navigator.clipboard needs a secure context, which a file:// page is
  // not reliably granted, so selecting the field and asking the browser to copy the
  // selection is the fallback that works from disk. If both refuse, the text is
  // still selected and the message says which keys to press.
  function say(id, message) {
    var el = document.getElementById('status-' + id);
    if (el) el.textContent = message;
  }

  function legacy(done, what) {
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    done(ok
      ? what + ' copied. Paste it into the Canvas HTML editor.'
      : 'Copying is blocked here. The text is selected, press Ctrl+C or Cmd+C.');
  }

  function copyFrom(field, id, what) {
    var text = field.value;
    var wasHidden = field.classList.contains('offscreen');

    // Select first, unconditionally. Even in the worst case the teacher can press
    // Ctrl+C, and on the success path it shows them what was taken.
    try {
      if (wasHidden) field.classList.remove('offscreen');
      field.focus({ preventScroll: true });
      field.select();
      field.setSelectionRange(0, text.length);
    } catch (e) { /* nothing to select; writeText may still work */ }

    function done(message) {
      if (wasHidden) field.classList.add('offscreen');
      say(id, message);
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text)
        .then(function () { done(what + ' copied. Paste it into the Canvas HTML editor.'); })
        .catch(function () { legacy(done, what); });
    } else {
      legacy(done, what);
    }
  }

  document.addEventListener('click', function (event) {
    var button = event.target.closest ? event.target.closest('button[data-copy]') : null;
    if (!button) return;
    var target = button.getAttribute('data-copy');
    var field = document.getElementById(target);
    if (!field) return;

    // The raw markup lives in a collapsed <details>, and a field inside a closed one
    // cannot be selected. Open it before copying rather than copying nothing.
    var holder = field.closest ? field.closest('details') : null;
    if (holder) holder.open = true;

    var isTitle = target.indexOf('title-') === 0;
    copyFrom(field, target.replace(/^(raw|title)-/, ''),
      isTitle ? '${titleWhat}' : '${bodyWhat}');
  });
}());
</${''}script>`;
}

/**
 * The HTML flavour of the calendar events.
 *
 * The same document, in a page that can sit open next to Canvas: each event
 * renders as a preview of what you are about to paste, with the raw markup in a
 * textarea underneath and a button that puts it on the clipboard.
 *
 * It calls the SAME eventTable() the markdown does, so the code fence and the copy
 * button cannot hand a teacher two different events. That is the whole reason this
 * lives inside this generator rather than beside it; two builders of one table is
 * the failure this repo keeps paying for elsewhere.
 *
 * The textarea is not a fallback, it is the guarantee. navigator.clipboard needs a
 * secure context and this file will be opened from disk as often as from a URL, so
 * the button is the convenience and selecting the field is the path that always
 * works. Canvas's HTML editor wants plain text, which is exactly what a textarea
 * hands over.
 *
 * Self-contained on purpose: no stylesheet link, no webfont, no third-party script.
 * It has to keep working as a file on a desktop or a classroom machine that has
 * never seen this repo, so the palette is inlined as literals rather than read from
 * becurrent-brand.css, the same trade the capture wrappers make.
 */
function renderUnitHtml(unit) {
  const m = unit.meta;
  const code = String(m.code || '').toUpperCase();
  const topics = withDays(unit);
  const topicCount = (unit.topics || []).length;
  const unitName = objectName(m.unit);

  const sections = topics.map(t => {
    const c = code + t.n;
    const a = ASSIGNMENTS[c];
    const eventTitle = eventTitleFor(c, t);
    const cal = CALENDAR[c];
    const table = eventTable(unit, t, c);
    const withheld = (t.withholdTitles || []).length;

    return `
<section class="event" id="${c.toLowerCase()}">
  <div class="event-head">
    <span class="event-num">${esc(plain(t.topic))}</span>
    <h2>${esc(eventTitle)}</h2>
    ${t.subtitle ? `<p class="event-sub">${esc(plain(t.subtitle))}</p>` : ''}
  </div>

  <dl class="meta">${cal ? `
    <dt>Class date</dt><dd>${esc(longDate(cal.date))}</dd>` : ''}
    <dt>Event title</dt><dd><code>${esc(eventTitle)}</code></dd>
    <dt>Assignment to link</dt><dd>${a
      ? `<code>${esc(a.name)}</code> <span class="muted">&middot; ${a.points} points${cal ? ` &middot; due ${esc(longDate(cal.due))}, start of class` : ''}</span>`
      : `<span class="muted">none, this ${t.day ? 'day' : 'topic'} is done on paper</span>`}</dd>
  </dl>
${withheld ? `
  <p class="warn"><strong>Do not name the film anywhere in Canvas before this topic runs.</strong>
    The event title, the module header and the assignment name all stay vague on purpose.
    A student who looks the title up in advance reads what they are supposed to conclude
    and arrives having concluded it.</p>` : ''}
  <div class="actions">
    <button type="button" class="btn" data-copy="raw-${c.toLowerCase()}">Copy the HTML for ${esc(plain(t.topic))}</button>
    <button type="button" class="btn quiet" data-copy="title-${c.toLowerCase()}">Copy the event title</button>
    <span class="status" id="status-${c.toLowerCase()}" role="status"></span>
  </div>

  <input type="text" class="offscreen" id="title-${c.toLowerCase()}" readonly value="${esc(eventTitle)}">

  <details open>
    <summary>What it will look like in Canvas</summary>
    <div class="preview">
${table}
    </div>
  </details>

  <details>
    <summary>The raw HTML, to select by hand</summary>
    <label class="offscreen" for="raw-${c.toLowerCase()}">Raw HTML for ${esc(plain(t.topic))}</label>
    <textarea id="raw-${c.toLowerCase()}" class="raw" readonly spellcheck="false" wrap="off">${esc(table)}</textarea>
  </details>
</section>`;
  }).join('\n');

  const jump = topics.map(t => {
    const c = code + t.n;
    return `      <a href="#${c.toLowerCase()}">${esc(plain(t.topic))}</a>`;
  }).join('\n');

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(unitName)} Canvas Events</title>
${CANVAS_PAGE_STYLE}
</head>
<body>

<header class="masthead">
  <div class="wrap">
    <h1>${esc(unitName)}, Canvas Calendar Events</h1>
    <p>BeCurrent &middot; ${topicCount} topic${topicCount === 1 ? '' : 's'} &middot; paste-ready</p>
  </div>
</header>

<div class="wrap">

  <div class="card">
    <h2>How to paste one of these</h2>
    <ol>
      <li>Canvas Calendar, click the day, <strong>Edit</strong>, then <strong>More Options</strong>.</li>
      <li>Title the event exactly as given on the topic below.</li>
      <li>In the Rich Content Editor, click the <code>&lt;/&gt;</code> icon to open the HTML editor.
        <strong>Never paste into the visual editor.</strong> Pasting rendered HTML there injects
        wrapper <code>&lt;div&gt;</code>s and inline font declarations that collapse the table.</li>
      <li>Press <strong>Copy the HTML</strong> below, then paste into that HTML editor.</li>
      <li>Switch back to the visual editor, delete the <code>[INSERT ASSIGNMENT LINK]</code>
        placeholder, and insert the real assignment from the right-hand course-links panel,
        <strong>Assignments</strong>, click the assignment. Do not hand-type that link; see
        Section 5 of <code>CANVAS-BUILD-GUIDE.md</code> for why.</li>
      <li>Save.</li>
    </ol>
  </div>

  <div class="card">
    <h2>This file is generated</h2>
    <p>OVERVIEW, LEARNING TARGETS and SUCCESS CRITERIA are lifted verbatim from
      <code>scripts/lib/unit-content/${esc(m.unitKey)}.js</code>. Edit a target there and rerun
      <code>node scripts/build-canvas-events.js</code>. Never edit a target in Canvas, and never
      in this file: both are copies, and nothing can tell you when a copy has gone stale.</p>
    <p>The markdown twin is <code>docs/canvas/${esc(m.unitKey)}-calendar-events.md</code>. It
      carries the same tables, built by the same function, so the two cannot disagree.</p>
  </div>

  <nav class="jump" aria-label="Jump to a topic">
${jump}
  </nav>
${sections}

  <footer class="note">
    Generated by <code>scripts/build-canvas-events.js</code> from
    <code>scripts/lib/unit-content/${esc(m.unitKey)}.js</code>.
  </footer>
</div>

${copyScript('The event title', 'The topic HTML')}
</body>
</html>
`;
}

/**
 * The HTML flavour of the assignments, for a clean (video-first) unit.
 *
 * The same page shell as the calendar events: a branded preview of each assignment,
 * a copy button, and the raw markup in a textarea for selecting by hand. It calls the
 * SAME assignmentBody() the markdown twin prints, so the two cannot hand a teacher
 * different assignments.
 */
function renderAssignmentsHtml(unit) {
  const m = unit.meta;
  const code = String(m.code || '').toUpperCase();
  const list = withDays(unit).filter(t => ASSIGNMENTS[code + t.n] && hasOnlineArtifact(t));
  const unitName = objectName(m.unit);

  const sections = list.map(t => {
    const c = code + t.n;
    const a = ASSIGNMENTS[c];
    const cal = CALENDAR[c];
    const body = assignmentBody(unit, t, c);
    const id = c.toLowerCase();
    return `
<section class="event" id="${id}">
  <div class="event-head">
    <span class="event-num">${esc(plain(t.topic))}</span>
    <h2>${esc(a.name)}</h2>
    <p class="event-sub">${esc(plain(t.assignment ? t.assignment.title : t.title))}</p>
  </div>

  <dl class="meta">
    <dt>Assignment name</dt><dd><code>${esc(a.name)}</code></dd>
    <dt>Submission type</dt><dd>Online, <strong>Text Entry</strong> &middot; unlimited attempts &middot; anonymous grading off</dd>
    <dt>Points</dt><dd>${a.points}</dd>${cal && cal.due ? `
    <dt>Due</dt><dd>${esc(longDate(cal.due))}, start of class</dd>` : ''}${cal ? `
    <dt>Calendar event</dt><dd><code>${esc(eventTitleFor(c, t))}</code></dd>` : ''}
  </dl>

  <div class="actions">
    <button type="button" class="btn" data-copy="raw-${id}">Copy the assignment HTML</button>
    <button type="button" class="btn quiet" data-copy="title-${id}">Copy the assignment name</button>
    <span class="status" id="status-${id}" role="status"></span>
  </div>

  <input type="text" class="offscreen" id="title-${id}" readonly value="${esc(a.name)}">

  <details open>
    <summary>What it will look like in Canvas</summary>
    <div class="preview">
${body}
    </div>
  </details>

  <details>
    <summary>The raw HTML, to select by hand</summary>
    <label class="offscreen" for="raw-${id}">Raw HTML for ${esc(a.name)}</label>
    <textarea id="raw-${id}" class="raw" readonly spellcheck="false" wrap="off">${esc(body)}</textarea>
  </details>
</section>`;
  }).join('\n');

  const jump = list.map(t => `      <a href="#${(code + t.n).toLowerCase()}">${esc(plain(t.topic))}</a>`).join('\n');

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(unitName)} Canvas Assignments</title>
${CANVAS_PAGE_STYLE}
</head>
<body>

<header class="masthead">
  <div class="wrap">
    <h1>${esc(unitName)}, Canvas Assignments</h1>
    <p>BeCurrent &middot; ${list.length} assignment${list.length === 1 ? '' : 's'} &middot; paste-ready</p>
  </div>
</header>

<div class="wrap">

  <div class="card">
    <h2>How to paste one of these</h2>
    <ol>
      <li>In Canvas, create an assignment with the <strong>exact name</strong> shown, character for character. It must match PowerSchool.</li>
      <li>Set Submission type to <strong>Online, Text Entry</strong>, attempts to unlimited, and leave anonymous grading off.</li>
      <li>In the Rich Content Editor, click the <code>&lt;/&gt;</code> icon to open the HTML editor.
        <strong>Never paste into the visual editor.</strong></li>
      <li>Press <strong>Copy the assignment HTML</strong> below, then paste into that HTML editor.</li>
      <li>Set the points and the due date shown, then save and publish.</li>
      <li>Open the matching calendar event and replace <code>[INSERT ASSIGNMENT LINK]</code> with this assignment from the course-links panel.</li>
    </ol>
  </div>

  <div class="card">
    <h2>This file is generated</h2>
    <p>Every question, criterion and point value is read out of
      <code>scripts/lib/unit-content/${esc(m.unitKey)}.js</code> and the pages it builds, by
      <code>node scripts/build-canvas-events.js</code>. Never edit an assignment in Canvas or
      in this file. The markdown twin is <code>docs/canvas/${esc(m.unitKey)}-assignments.md</code>,
      built by the same function.</p>
  </div>

  <nav class="jump" aria-label="Jump to an assignment">
${jump}
  </nav>
${sections}

  <footer class="note">
    Generated by <code>scripts/build-canvas-events.js</code> from
    <code>scripts/lib/unit-content/${esc(m.unitKey)}.js</code>.
  </footer>
</div>

${copyScript('The assignment name', 'The assignment HTML')}
</body>
</html>
`;
}

/**
 * A unit written natively in the topic layout (scripts/lib/topic-content/): one page
 * holding every class day's calendar event and every assignment, in teaching order.
 *
 * Dates come from the unit and due dates from the class schedule (the start of the next
 * class), so neither is typed here. A watch-only topic (`submit: false`) gets an event
 * and no assignment: an assignment nobody can submit to reads as missing work.
 */
const NATIVE_DIR = path.join(ROOT, 'scripts', 'lib', 'topic-content');
const NATIVE_POINTS = 20;

function classDates() {
  const box = { window: {} };
  require('vm').runInNewContext(fs.readFileSync(path.join(ROOT, 'assets/data/announcements-schedule.js'), 'utf8'), box);
  return Array.from(box.window.BECURRENT_SCHEDULE.days).map(d => d.date).sort();
}

function renderNativeCanvas(unit) {
  const m = unit.meta;
  const code = String(m.code).toUpperCase();
  const all = classDates();
  const nextClass = date => {
    const next = all.find(d => d > date);
    if (!next) throw new Error(`${m.unitKey}: no class day after ${date} on the schedule, so nothing is due`);
    return next;
  };
  const items = (list, pick) => `                <ol>\n${list.map(x => `                    <li>${esc(plain(pick(x)))}</li>`).join('\n')}\n                </ol>`;
  const link = (href, text) => `                <p><a class="inline_disabled" href="${href}" target="_blank" rel="noopener"><strong>${esc(text)}</strong></a></p>`;
  const banner = (t, label) => cleanBanner(`${esc(plain(m.unit))} &middot; ${label}`, esc(plain(t.title)));

  const pieces = [];
  unit.topics.forEach(t => {
    const dates = t.dates || [t.date];
    const url = `${SITE}/${m.unitKey}/${t.page}`;
    const name = `${code}${t.n} - ${objectName(t.title)}`;
    const files = t.submit !== false;
    dates.forEach((date, i) => {
      const day = dates.length > 1 ? `, Day ${i + 1}` : '';
      pieces.push({
        id: `${code}${t.n}-event-${i + 1}`.toLowerCase(), kind: 'Calendar event', date,
        name: `${PREFIX} - ${name}${day}`,
        body: cleanTable(banner(t, `Topic ${t.n}${day}`), [
          cleanRow('OVERVIEW', `                <p>${esc(plain(t.question))}</p>`),
          cleanRow('LEARNING TARGETS', items(t.learningTargets, x => x.target)),
          cleanRow('SUCCESS CRITERIA', items(t.successCriteria, x => x.criteria)),
          cleanRow('BeCurrent Link', link(url, 'Open today’s topic')),
          cleanRow('ASSIGNMENT', files
            ? `                <p>[INSERT ASSIGNMENT LINK]</p>\n                <p><strong>Due:</strong> the start of class on ${longDate(nextClass(date))}.</p>`
            : '                <p><strong>Nothing to submit.</strong></p>')
        ])
      });
    });
    if (!files) return;
    const date = dates[dates.length - 1];
    pieces.push({
      id: `${code}${t.n}-assignment`.toLowerCase(), kind: 'Assignment', date, due: nextClass(date), name,
      body: cleanTable(banner(t, `Topic ${t.n}`), [
        cleanRow('STEP 1: Open', link(url, `Open Topic ${t.n} on BeCurrent`) + '\n                <p>Everything happens on the website. There is nothing to download.</p>'),
        cleanRow('STEP 2: Work', `                <p>Work through the modules in order and answer ${t.questions.length} short questions:</p>\n${items(t.questions, q => q.text)}\n                <p>Every question has a Start here frame. Push further is optional.</p>`),
        cleanRow('STEP 3: Submit', `                <p>Choose <strong>Gather All My Work</strong>. Paste into this Canvas Text Entry and submit. If copying is blocked, use the manual-copy box. Typing saved on BeCurrent is not a submission.</p>\n                <p>Aim to submit before lunch. <strong>Due: the start of class on ${longDate(nextClass(date))}.</strong></p>`),
        cleanRow('SUCCESS CRITERIA', items(t.successCriteria, x => x.criteria))
      ])
    });
  });
  if (m.exam) {
    pieces.push({ id: 'exam-event', kind: 'Calendar event', date: m.exam, name: `${PREFIX} - ${code} - ${objectName(m.unit)} Unit Exam`,
      body: cleanTable(cleanBanner(esc(plain(m.unit)), 'Unit Exam'), [
        cleanRow('OVERVIEW', `                <p>${esc(plain(m.terminalQuestion))}</p>`),
        cleanRow('STUDY GUIDE', link(`${SITE}/${m.unitKey}/${unit.topics[unit.topics.length - 1].page}`, 'Open the study guide'))
      ]) });
  }

  const sections = pieces.map(p => `
<section class="event" id="${p.id}">
  <div class="event-head">
    <span class="event-num">${p.kind} &middot; ${esc(longDate(p.date))}</span>
    <h2>${esc(p.name)}</h2>
  </div>
  <dl class="meta">
    <dt>${p.due ? 'Assignment name' : 'Event title'}</dt><dd><code>${esc(p.name)}</code></dd>${p.due ? `
    <dt>Submission type</dt><dd>Online, <strong>Text Entry</strong> &middot; unlimited attempts &middot; anonymous grading off</dd>
    <dt>Points</dt><dd>${NATIVE_POINTS}</dd>
    <dt>Due</dt><dd>${esc(longDate(p.due))}, start of class</dd>` : ''}
  </dl>
  <div class="actions">
    <button type="button" class="btn" data-copy="raw-${p.id}">Copy the HTML</button>
    <button type="button" class="btn quiet" data-copy="title-${p.id}">Copy the ${p.due ? 'name' : 'title'}</button>
    <span class="status" id="status-${p.id}" role="status"></span>
  </div>
  <input type="text" class="offscreen" id="title-${p.id}" readonly value="${esc(p.name)}">
  <details>
    <summary>What it will look like in Canvas</summary>
    <div class="preview">
${p.body}
    </div>
  </details>
  <details>
    <summary>The raw HTML, to select by hand</summary>
    <label class="offscreen" for="raw-${p.id}">Raw HTML for ${esc(p.name)}</label>
    <textarea id="raw-${p.id}" class="raw" readonly spellcheck="false" wrap="off">${esc(p.body)}</textarea>
  </details>
</section>`).join('\n');

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(m.unit)} Canvas, Spring 2027</title>
${CANVAS_PAGE_STYLE}
</head>
<body>
<header class="masthead"><div class="wrap">
  <h1>${esc(m.unit)}, Canvas events and assignments</h1>
  <p>BeCurrent &middot; spring 2027 &middot; in teaching order &middot; paste-ready</p>
</div></header>
<div class="wrap">
  <div class="card">
    <h2>How to paste these</h2>
    <ol>
      <li><strong>Make the assignments first.</strong> Use the exact name shown, in Canvas and in PowerSchool.</li>
      <li>In the Canvas editor, click <code>&lt;/&gt;</code> to open the HTML editor, then paste. <strong>Never paste into the visual editor.</strong></li>
      <li>In each calendar event, replace <code>[INSERT ASSIGNMENT LINK]</code> with the real assignment from the course-links panel.</li>
    </ol>
    <p>A class day with no assignment here has nothing to turn in, on purpose.</p>
  </div>
  <nav class="jump" aria-label="Jump to an item">
${pieces.map(p => `    <a href="#${p.id}">${esc(longDate(p.date).replace(/^\w+, /, ''))} ${p.due ? 'assignment' : 'event'}</a>`).join('\n')}
  </nav>
${sections}
  <footer class="note">Generated by <code>scripts/build-canvas-events.js</code> from <code>scripts/lib/topic-content/${esc(m.unitKey)}.js</code> and the class schedule. Do not hand-edit.</footer>
</div>
${copyScript('The name', 'The HTML')}
</body>
</html>
`;
}

// ── What must never reach a student through these documents ──────────────────
//
// Both failures are silent: the file builds, the table renders, and the damage
// happens in a classroom rather than in a diff. So the generated text is audited
// before anything is written, and a failure refuses the write entirely rather than
// writing and warning. A bad file on disk is one copy-paste from the calendar.
// `unit` is optional: the News Log belongs to the Desk rather than to any unit. The
// withheld-title half needs a unit to have anything to check, but the AP half must
// run on EVERY generated document, which is why this is no longer guarded at the
// call site. A document that skipped the audit because it had no unit attached would
// be the one paste-ready file in the repo with no check on it at all.
function audit(rel, text, unit) {
  const problems = [];

  // A withheld title anywhere in these documents undoes the topic that withholds it
  // on the day the calendar is published, which is before the film is shown.
  ((unit && unit.topics) || []).forEach(t => {
    (t.withholdTitles || []).forEach(title => {
      if (text.toLowerCase().includes(title.toLowerCase())) {
        problems.push(`"${title}" appears in ${rel}. ${plain(t.topic || `Topic ${t.n}`)} withholds it on purpose: `
          + 'a student who knows the title looks it up and arrives already holding the conclusion.');
      }
    });
  });

  // BeCurrent is a 9-12 elective, not an AP course, and these are pasted where
  // students read them, so the rule that governs student-facing pages governs them
  // too. The port from BeHistorical carried AP framing in once already.
  const ap = text.match(/\bAP\b|Advanced Placement/);
  if (ap) {
    problems.push(`"${ap[0]}" appears in ${rel}. BeCurrent is not an AP course. Name the skill instead.`);
  }

  return problems;
}

const drift = [];
const wrote = [];

const blocked = [];

function emit(rel, content, unit) {
  const problems = audit(rel, content, unit);
  if (problems.length) {
    problems.forEach(m => blocked.push(m));
    return;
  }
  const full = path.join(ROOT, rel);
  const existing = fs.existsSync(full) ? fs.readFileSync(full, 'utf8') : null;
  if (existing === content) return;
  if (CHECK) {
    drift.push({ rel, reason: existing === null ? 'missing' : 'differs from the content module' });
    return;
  }
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content, 'utf8');
  wrote.push(rel);
}

const files = fs.existsSync(CONTENT_DIR)
  ? fs.readdirSync(CONTENT_DIR).filter(f => f.endsWith('.js')).sort()
  : [];

// The News Log is written first and unconditionally. It belongs to the Desk, which
// runs every class period whether or not a unit has been written yet, so it must not
// sit behind the early exit below: a repo with no unit content would otherwise have
// no Canvas document for the one assignment that collects work every single day.
emit(path.join('docs', 'canvas', 'news-log.md'), renderNewsLog(require('./lib/desk-content')));

if (!files.length) {
  console.log(`${D}No unit content in scripts/lib/unit-content/, `
    + `only the News Log to build.${X}`);
}

files.forEach(file => {
  const unit = require(path.join(CONTENT_DIR, file));
  // AI has a bespoke Midnight Ember Canvas calendar and assignment copy generated
  // by scripts/build-ai.js. The generic brief/worksheet renderer must not
  // overwrite that substitute-day-specific guidance or invent an AI1 film
  // assignment. The dedicated AI generator owns its --check drift contract.
  if (unit.meta.renderer === 'ai-investigation') {
    const aiDoc = path.join(ROOT, 'docs', 'canvas', 'ai-unit-calendar.html');
    if (!fs.existsSync(aiDoc)) {
      throw new Error('AI Canvas calendar copy missing: run npm run build:ai');
    }
    return;
  }
  emit(path.join('docs', 'canvas', `${unit.meta.unitKey}-calendar-events.md`), renderUnit(unit), unit);
  emit(path.join('docs', 'canvas', `${unit.meta.unitKey}-calendar-events.html`), renderUnitHtml(unit), unit);
  emit(path.join('docs', 'canvas', `${unit.meta.unitKey}-assignments.md`), renderAssignments(unit), unit);
  if (isClean(unit)) {
    emit(path.join('docs', 'canvas', `${unit.meta.unitKey}-assignments.html`), renderAssignmentsHtml(unit), unit);
    emit(path.join('teacher', 'data', `${unit.meta.unitKey}-canvas-kit.js`), renderCanvasKit(unit), unit);
  }
});

fs.readdirSync(NATIVE_DIR).filter(f => f.endsWith('.js')).sort().forEach(file => {
  const unit = require(path.join(NATIVE_DIR, file));
  emit(path.join('docs', 'canvas', `${unit.meta.unitKey}-spring-canvas.html`), renderNativeCanvas(unit), unit);
});

// Refused before anything is compared or written. These documents are not fit to
// exist in this state, so they do not get to exist in this state.
if (blocked.length) {
  console.error(`\n${R}Refusing to write: content that must not reach a student.${X}\n`);
  blocked.forEach(m => console.error(`  ${R}✗${X} ${m}`));
  console.error('');
  process.exit(1);
}

if (CHECK) {
  if (drift.length) {
    console.error(`\n${R}Canvas events have drifted from their content modules.${X}\n`);
    drift.forEach(d => console.error(`  ${R}✗${X} ${d.rel} ${D}(${d.reason})${X}`));
    console.error(`\n${D}These files are generated, and a stale one means a stale Canvas event.${X}`);
    console.error('  node scripts/build-canvas-events.js\n');
    process.exit(1);
  }
  console.log(`${G}✓${X} Canvas events reproduce exactly from their content modules.`);
  process.exit(0);
}

if (!wrote.length) {
  console.log(`${G}✓${X} Already up to date.`);
} else {
  wrote.forEach(w => console.log(`  ${G}wrote${X} ${w}`));
  console.log(`\n${G}✓${X} ${wrote.length} file${wrote.length === 1 ? '' : 's'} written.`);
  if (!DECK_URL) {
    console.log(`\n  ${D}note  DECK_URL is empty, so Topic 1's deck shows as PENDING.${X}`);
  }
}

module.exports = {
  renderUnit, renderUnitHtml, renderAssignments, renderNewsLog, newsLogBody,
  ASSIGNMENTS, NEWS_LOG, PREFIX, SITE
};

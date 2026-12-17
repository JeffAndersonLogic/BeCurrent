#!/usr/bin/env node
'use strict';
/**
 * Build the revamp's preview pages into preview/ (docs/revamp/BUILD-PLAN.md).
 *
 *   node scripts/build-topics.js           write them
 *   node scripts/build-topics.js --check   fail if any written page has drifted
 *
 * Every topic in scripts/lib/unit-content/ that carries a `modules` map gets a
 * preview topic page, and the AI and Iran units get a preview hub. Nothing links to
 * preview/ from a student page: Jeff opens it through `node scripts/serve-local.js`
 * at /preview/. The pages carry the same saved-answer keys as the live pages they
 * will replace, so an answer typed on the live AI3 page shows up in the preview in
 * the same browser. That is the point of previewing it, and it is safe: both pages
 * read and write the same student's own device, and nothing leaves it.
 *
 * It also writes home-preview.html, the new front door (scripts/lib/front-door.js),
 * at the site root beside the live index.html so every relative path matches the
 * real front door's. It replaces index.html only when Jeff approves it.
 *
 * Generated files: change scripts/lib/topic-page.js, scripts/lib/unit-hub-page.js
 * or the content files, then rebuild. Never edit preview/ by hand.
 */
const fs = require('fs');
const path = require('path');
const { renderTopicPage } = require('./lib/topic-page');
const { renderUnitHub } = require('./lib/unit-hub-page');
const { renderFrontDoor } = require('./lib/front-door');

const ROOT = path.resolve(__dirname, '..');
const CHECK = process.argv.includes('--check');
const pad = n => String(n).padStart(2, '0');
const E = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// Converted units keep their content in unit-content/; units written natively for
// the new layout live in topic-content/, where the older builders do not look.
const UNITS = ['ai', 'iran'].map(name => require(`./lib/unit-content/${name}`))
  .concat(['news-literacy'].map(name => require(`./lib/topic-content/${name}`)));

function previewPath(unit, topic) {
  return `preview/${unit.meta.unitKey}/topic-${pad(topic.n)}.html`;
}

function build() {
  const files = {};
  const listed = [];
  UNITS.forEach(unit => {
    const key = unit.meta.unitKey;
    const converted = unit.topics.filter(t => t.modules);
    converted.forEach(t => {
      files[previewPath(unit, t)] = renderTopicPage(unit, t, { depth: 2, unitHref: 'index.html', preview: true });
      listed.push({ href: `${key}/topic-${pad(t.n)}.html`, title: `${unit.meta.unit}: Topic ${t.n}`, note: t.title });
    });
    const toolbox = key === 'news-literacy' ? []
      : key === 'ai'
      ? [{ href: '../../ai/study-guide.html', title: 'Study guide', note: 'Review every topic before the unit exam.' },
        { href: '../../ai/opening-film.html', title: 'The opening film', note: 'Missed the first day? Start here.' }]
      : [{ href: '../../iran/study-guide.html', title: 'Study guide', note: 'The whole chain, in one place.' }];
    files[`preview/${key}/index.html`] = renderUnitHub(unit, {
      depth: 2,
      preview: true,
      // Converted topics open their preview; every other card opens the live page.
      hrefFor: t => (t.modules ? `topic-${pad(t.n)}.html` : `../../${key}/${t.page}`),
      toolbox
    });
    listed.push({ href: `${key}/index.html`, title: `${unit.meta.unit}: unit page`, note: 'The hub, with its topic cards.' });
  });

  files['home-preview.html'] = renderFrontDoor({ preview: true });
  listed.unshift({ href: '../home-preview.html', title: 'The front page', note: 'Today in class, today\u2019s headline, every unit.' });

  files['preview/index.html'] = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Revamp preview | BeCurrent</title><link rel="icon" href="../assets/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="../assets/css/becurrent-brand.css"><link rel="stylesheet" href="../assets/css/becurrent-topic.css"></head>
<body class="bt bt-hub">
<p class="bt-ribbon">Preview of the new layout. Not live: students still use the current pages.</p>
<main id="main"><section class="bt-band"><div class="bt-wrap"><span class="bt-label">Revamp preview</span><h1 class="bt-h2">Preview pages</h1><p class="bt-intro">Built from the live content files by scripts/build-topics.js. Answers typed here save to this device under the same keys as the live pages.</p><div class="bh-toolbox">${listed.map(x => `<a href="${E(x.href)}"><b>${E(x.title)}</b><span>${E(x.note)}</span></a>`).join('')}</div></div></section></main>
</body></html>
`;
  return files;
}

function main() {
  const files = build();
  const changed = [];
  for (const [rel, text] of Object.entries(files)) {
    const dest = path.join(ROOT, rel);
    if (fs.existsSync(dest) && fs.readFileSync(dest, 'utf8') === text) continue;
    changed.push(rel);
    if (!CHECK) { fs.mkdirSync(path.dirname(dest), { recursive: true }); fs.writeFileSync(dest, text, 'utf8'); }
  }
  // A preview page that no content asks for any more is a stale copy of a lesson.
  const dir = path.join(ROOT, 'preview');
  const stale = [];
  (function walk(d) {
    if (!fs.existsSync(d)) return;
    fs.readdirSync(d).forEach(f => {
      const full = path.join(d, f);
      if (fs.statSync(full).isDirectory()) return walk(full);
      const rel = path.relative(ROOT, full).split(path.sep).join('/');
      if (!files[rel]) stale.push(rel);
    });
  })(dir);

  if (CHECK) {
    if (changed.length || stale.length) {
      console.error('Preview pages have drifted from their source. Run node scripts/build-topics.js\n'
        + changed.map(f => '  changed: ' + f).concat(stale.map(f => '  not built by anything: ' + f)).join('\n'));
      process.exit(1);
    }
    console.log(`PASS: ${Object.keys(files).length} preview pages match their source.`);
  } else {
    stale.forEach(rel => fs.unlinkSync(path.join(ROOT, rel)));
    console.log(`Preview pages: ${changed.length} written, ${stale.length} removed, ${Object.keys(files).length} in all.`);
  }

}

if (require.main === module) main();
module.exports = { build };

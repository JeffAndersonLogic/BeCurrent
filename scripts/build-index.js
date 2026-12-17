#!/usr/bin/env node
'use strict';

/**
 * Build the BeCurrent front door, index.html, from scripts/lib/front-door.js and
 * its unit shelves in scripts/lib/front-door-content.js (the revamp front door,
 * live since 2026-12-17; it replaced scripts/lib/publication-home.html).
 *
 * The page is a stable shell: today's class fills in the browser from
 * assets/data/announcements-schedule.js (assets/js/becurrent-home.js), and the
 * headline and Current Wire from assets/data/daily-news.js
 * (assets/js/daily-news-hydrate.js). The daily news refresh changes only that data
 * file, never this page.
 *
 *   node scripts/build-index.js           write index.html
 *   node scripts/build-index.js --check   fail if index.html has drifted
 */
const fs = require('fs');
const path = require('path');
const { renderFrontDoor } = require('./lib/front-door');

const ROOT = path.resolve(__dirname, '..');
const TARGET = path.join(ROOT, 'index.html');
const CHECK = process.argv.includes('--check');
const content = renderFrontDoor({ preview: false });
const existing = fs.existsSync(TARGET) ? fs.readFileSync(TARGET, 'utf8') : '';
if (CHECK) {
  if (existing !== content) {
    console.error('\nindex.html has drifted from scripts/lib/front-door.js.');
    console.error('Run: node scripts/build-index.js\n');
    process.exit(1);
  }
  console.log('✓ index.html reproduces exactly from scripts/lib/front-door.js.');
  process.exit(0);
}
if (existing === content) console.log('✓ index.html already up to date.');
else { fs.writeFileSync(TARGET, content, 'utf8'); console.log('  wrote index.html'); }

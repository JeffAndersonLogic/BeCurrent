'use strict';
// The Semester Final Exam study guide, finals/study-guide.html.
// Rendered by semester-pages.finalGuide(), which build-ai.js writes. Edit here, then
// run `npm run build:ai`. Never hand-edit the page.
//
// The rule for every line below: name what to study, never the answer. A "Be ready to"
// item asks the student to explain something; it does not explain it for them. Key
// terms are listed without definitions on purpose: defining them is the studying.
//
// Question counts per part match the exam Jeff gives on December 16. If the exam
// changes, change `questions` here. The exam itself is never committed to this repo.

const E = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const units = [
  {
    id: 'news-literacy', part: 1, questions: 5, name: 'News Literacy',
    page: 'week-01/index.html', pageLabel: 'Open Week 01',
    question: 'Before you believe a story, what do you need to know about it?',
    topics: [
      {
        title: 'The Five Questions', page: 'week-01/brief-week-01-how-to-read-the-news.html',
        ready: [
          'Name the Five Questions in order and say what each one asks you to do.',
          'Explain what you should find out about a story before you react to it.',
          'Tell a fact that can be checked apart from a claim, a prediction and an opinion.',
          'Explain framing: how two outlets can report the same facts and leave readers with different impressions.',
          'Explain when two sources count as independent, and what it means when many websites repeat one report.',
          'Explain what the fifth question asks you to name.'
        ],
        terms: ['source', 'fact', 'claim', 'opinion', 'prediction', 'framing', 'corroboration', 'independent source']
      }
    ]
  },
  {
    id: 'social-media', part: 2, questions: 11, name: 'Social Media',
    page: 'social-media/index.html', pageLabel: 'Open the Social Media unit',
    guide: 'social-media/study-guide.html',
    question: 'Who decides what you see online, and who should be responsible for it?',
    topics: [
      {
        n: 1, title: 'Where the Money Comes From', page: 'social-media/index.html', paper: true,
        ready: [
          'Follow the money backwards: explain how an app that is free to use makes money.',
          'Explain who pays a social media company, and what they are paying for.'
        ],
        terms: ['attention', 'advertising', 'advertisers', 'revenue', 'business model']
      },
      {
        n: 3, title: 'Inside the Algorithm Box', page: 'social-media/topic-03-brief-the-algorithm.html',
        ready: [
          'Explain what an algorithm does with your feed.',
          'List the engagement signals an app can count about you, and sort them into ones you choose to send and ones you send without meaning to.'
        ],
        terms: ['algorithm', 'engagement signal', 'recommendation', 'feed', 'watch time']
      },
      {
        n: 4, title: 'The Impact and the Digital Footprint', page: 'social-media/topic-04-brief-effects-and-footprint.html',
        ready: [
          'Explain the difference between correlation and causation, and list the possible explanations when two things rise together.',
          'Explain what effect size means, and what the Orben and Przybylski (2019) study compared screen use to.',
          'Explain what happens to something you post after you delete it.',
          'Explain the difference between account security and platform privacy: what each one protects, and from whom.'
        ],
        terms: ['correlation', 'causation', 'third factor', 'effect size', 'digital footprint', 'two-factor authentication', 'account security', 'platform privacy']
      },
      {
        n: 5, title: 'How a Lie Travels', page: 'social-media/topic-05-brief-fake-news.html',
        ready: [
          'Explain the difference between misinformation and disinformation.',
          'Explain what the MIT study (Vosoughi, Roy and Aral) compared, and what the researchers checked when they took the bots out.',
          'Explain how professional fact-checkers in the Stanford study read a website, and how the students read it.'
        ],
        terms: ['misinformation', 'disinformation', 'bots', 'rumor', 'lateral reading', 'fact-checker']
      },
      {
        n: 6, title: 'Who Gets to Decide?', page: 'social-media/topic-06-brief-who-decides.html',
        ready: [
          'Explain what Section 230 says about a platform and the posts its users make.',
          'Explain how the public fights over comic books (1954), music lyrics (1985) and video games (1993) ended.',
          'Compare the three possible deciders: you, the company and the government.'
        ],
        terms: ['Section 230', 'publisher', 'platform', 'regulation', 'self-regulation']
      }
    ]
  },
  {
    id: 'iran', part: 3, questions: 13, name: 'Iran at War',
    page: 'iran/index.html', pageLabel: 'Open the Iran unit',
    guide: 'iran/study-guide.html',
    question: 'How did the United States and Iran end up at war, and what is a trigger versus a cause?',
    topics: [
      {
        n: 1, title: 'The War Now', page: 'iran/index.html',
        ready: [
          'Explain why the unit uses words like “Iran-backed” or “armed partner” for groups such as the Houthis, and what the word “puppet” would claim instead.'
        ],
        terms: ['armed partner', 'proxy', 'Houthis', 'support versus control']
      },
      {
        n: 3, title: 'Why the U.S. and Iran Became Enemies', page: 'iran/topic-03-1979.html',
        ready: [
          'Explain what Prime Minister Mosaddegh did with Iran’s oil, and what happened in 1953.',
          'Explain what changed inside Iran in 1979.',
          'Explain why Iranians and Americans remember the start of the conflict differently. Which event does each side point to?'
        ],
        terms: ['Mosaddegh', 'oil nationalization', '1953 coup', 'the Shah', '1979 Islamic Revolution', 'hostage crisis', 'historical memory']
      },
      {
        n: 4, title: 'Why Fight Far From Home?', page: 'iran/topic-04-security.html',
        ready: [
          'Explain how the Iran–Iraq War (1980–1988) shaped what Iran built afterward.',
          'Explain deterrence in your own words, with an example from the unit.'
        ],
        terms: ['Iran–Iraq War', 'Revolutionary Guard (IRGC)', 'missiles', 'armed partners', 'deterrence']
      },
      {
        n: 5, title: 'The Nuclear Bargain', page: 'iran/topic-05-nuclear.html',
        ready: [
          'Explain the basic trade in the 2015 nuclear deal: what each side gave, and what each side got.',
          'Name what the deal left out.',
          'Trace, step by step, what happened after the United States left the deal in 2018.'
        ],
        terms: ['JCPOA', 'IAEA', 'inspections', 'sanctions', 'sanctions relief', 'uranium enrichment']
      },
      {
        n: 6, title: 'From Shadow War to Open War', page: 'iran/topic-06-escalation.html',
        ready: [
          'Explain what a “shadow war” is, and what made April 2024 different.',
          'Explain the difference between a trigger and a cause, using February 28, 2026 as your example.'
        ],
        terms: ['shadow war', 'escalation', 'threshold', 'trigger', 'cause']
      },
      {
        n: 7, title: 'The Hormuz Lever', page: 'iran/topic-07-hormuz.html',
        ready: [
          'Find the Strait of Hormuz, the Persian Gulf, Iran and Oman on a map, and explain why the strait’s location matters.',
          'Explain how a weaker country can have leverage over stronger ones.',
          'Read a chart of shipping data: say what the numbers show, and what they cannot show by themselves.'
        ],
        terms: ['Strait of Hormuz', 'Persian Gulf', 'Gulf of Oman', 'leverage', 'tanker', 'U.S. Energy Information Administration (EIA)']
      },
      {
        n: 8, title: 'Back to the Headline', page: 'iran/topic-08-synthesis.html',
        ready: [
          'Connect something a leader said in 2026 back to an earlier event in the unit.',
          'Explain what a quotation is evidence of, and what it cannot prove by itself.'
        ],
        terms: ['quotation as evidence', 'claim', 'perspective', 'deeper cause']
      }
    ]
  },
  {
    id: 'midterms', part: 4, questions: 10, name: 'The 2026 Midterms',
    page: 'midterms/index.html', pageLabel: 'Open the Midterms unit',
    question: 'If the president is not on the ballot, why can the midterms change who has power?',
    topics: [
      {
        n: 1, title: 'The Election Nobody Understands', page: 'midterms/block-01.html',
        ready: [
          'Explain where the word “midterm” comes from.',
          'Know how long House and Senate terms are, and how often each chamber faces election.'
        ],
        terms: ['midterm', 'House of Representatives', 'Senate', 'term', 'staggered terms']
      },
      {
        n: 2, title: 'The Battle for Congress', page: 'midterms/block-02.html',
        ready: [
          'Explain how 435 separate House races add up to a majority, and know how many seats a majority takes.',
          'Explain what a party can change when it wins the majority, and what it still cannot do by itself.'
        ],
        terms: ['majority', 'seat', 'Speaker of the House', 'committee', 'agenda']
      },
      {
        n: 3, title: 'The Power to Stop a President', page: 'midterms/block-03.html',
        ready: [
          'Walk through the steps a bill takes to become a federal law, including a veto and an override.',
          'Explain what congressional oversight is, and what a hearing can and cannot do on its own.'
        ],
        terms: ['bill', 'veto', 'override', 'two-thirds', 'oversight', 'hearing', 'checks and balances']
      },
      {
        n: 4, title: 'The Fight for Your Vote', page: 'midterms/block-04.html',
        ready: [
          'Explain how to check a claim made in a campaign ad, and where to look.',
          'Explain what a poll can tell you and what it cannot.'
        ],
        terms: ['campaign ad', 'sponsor', 'fact-check', 'nonpartisan source', 'poll', 'sample']
      },
      {
        title: 'Election Day: What Can We Know Today?', page: 'midterms/election-day.html',
        ready: [
          'Put the steps after polls close in order, and explain each one: unofficial counts, race calls and certification.',
          'Explain who makes a race call, and what makes a result official.'
        ],
        terms: ['polls close', 'unofficial count', 'race call', 'certification']
      },
      {
        n: 5, title: 'Election Results: What Happened and Why?', page: 'midterms/block-05.html',
        ready: [
          'Tell the difference between what voters told a survey and an official election result.'
        ],
        terms: ['voter survey', 'official result', 'certified result']
      }
    ]
  },
  {
    id: 'ai', part: 5, questions: 11, name: 'The Machine in the Room (AI)',
    page: 'ai/index.html', pageLabel: 'Open the AI unit',
    guide: 'ai/study-guide.html',
    question: 'Which decisions should a person still make, and who gets to set the rules for AI?',
    topics: [
      {
        code: 'AI2', title: 'What Exactly AI Is', page: 'ai/block-02.html',
        ready: [
          'Explain how a chatbot is trained and how it builds an answer.',
          'Explain what counts as really checking a chatbot’s answer, and what does not.'
        ],
        terms: ['training data', 'pattern', 'prediction', 'chatbot', 'outside source']
      },
      {
        code: 'AI3', title: 'When AI Gets it Wrong', page: 'ai/block-03.html',
        ready: [
          'Tell three AI problems apart: a hallucination, bias and a deepfake.',
          'Explain the lesson of the 2023 court case where lawyers turned in research a chatbot made up. Who was held responsible?',
          'Explain where the bias in Amazon’s experimental hiring tool came from.',
          'Explain the 2024 New Hampshire robocalls, and what a “not guilty” verdict does and does not tell you.'
        ],
        terms: ['hallucination', 'bias', 'deepfake', 'accountability', 'training examples', 'verdict']
      },
      {
        code: 'AI4', title: 'What AI Changes', page: 'ai/block-04.html',
        ready: [
          'Explain what the Stanford study of workers ages 22 to 25 compared, and how strong a conclusion it supports.',
          'Explain how using a chatbot connects to physical things like data centers, including the one Meta planned in Lebanon, Indiana.',
          'Explain how to treat the job numbers in a company’s announcement.'
        ],
        terms: ['AI-exposed jobs', 'comparison group', 'pattern versus cause', 'data center', 'projection', 'moratorium']
      },
      {
        code: 'AI5', title: 'Who Makes the Rules?', page: 'ai/block-05.html',
        ready: [
          'Explain Indiana’s warning-label rule for campaign ads that use fabricated media, and name a limit of the rule.',
          'Explain what the December 2025 executive order on AI directed federal officials to do, and who decides what happens to a state law.'
        ],
        terms: ['disclosure label', 'fabricated media', 'executive order', 'state law', 'courts']
      }
    ]
  }
];

const skills = [
  'What happened, and what is someone claiming about it?',
  'What evidence supports that claim? What can this source actually show?',
  'Which earlier decision or condition helps explain the present?',
  'Is this a trigger, or a deeper cause?',
  'Is this a pattern, or proof that one thing caused another?',
  'What is still uncertain, and what would you check next?'
];

function topicLabel(u, t) {
  if (t.code) return t.code;
  if (t.n) return 'Topic ' + t.n;
  return u.id === 'news-literacy' ? 'Week 01' : 'Election Day';
}

function unitSection(u) {
  const topics = u.topics.map(t =>
    '<article class="fg-topic">'
    + '<header><p class="fg-topic-label">' + E(topicLabel(u, t)) + '</p>'
    + '<h3><a href="../' + E(t.page) + '">' + E(t.title) + '</a></h3>'
    + (t.paper ? '<p class="fg-paper">Done on paper in class. Use your notes from that day.</p>' : '')
    + '</header>'
    + '<div class="fg-topic-body"><div><p class="fg-small-head">Be ready to</p><ul class="fg-ready">'
    + t.ready.map(r => '<li>' + E(r) + '</li>').join('')
    + '</ul></div><div><p class="fg-small-head">Key terms: can you explain each one?</p><ul class="fg-terms">'
    + t.terms.map(k => '<li>' + E(k) + '</li>').join('')
    + '</ul></div></div></article>').join('');
  return '<section class="fg-unit" id="' + E(u.id) + '" aria-labelledby="' + E(u.id) + '-h">'
    + '<header class="fg-unit-head"><span class="fg-part" aria-hidden="true">' + String(u.part).padStart(2, '0') + '</span>'
    + '<div><p class="eyebrow">Part ' + u.part + ' &middot; ' + u.questions + ' questions</p>'
    + '<h2 id="' + E(u.id) + '-h">' + E(u.name) + '</h2>'
    + '<p class="fg-big-q">' + E(u.question) + '</p>'
    + '<p class="fg-links"><a href="../' + E(u.page) + '">' + E(u.pageLabel) + ' &rarr;</a>'
    + (u.guide ? '<a href="../' + E(u.guide) + '">Unit study guide &rarr;</a>' : '')
    + '</p></div></header>'
    + topics + '</section>';
}

// The optional MagicSchool practice room (final-review-desk.js). The room link is posted
// in Canvas only; this box never carries it.
function reviewDesk() {
  const desk = require('./final-review-desk');
  return '<section class="fg-panel fg-desk" aria-labelledby="desk-h">'
    + '<div class="fg-desk-head"><div><p class="eyebrow">Optional practice</p>'
    + '<h2 id="desk-h">Quiz yourself at the Final Review Desk</h2></div>'
    + '<img class="fg-desk-logo" src="../assets/images/partners/magicschool-logo.png" alt="MagicSchool" width="792" height="96"></div>'
    + '<p>A MagicSchool chatbot that quizzes you on this guide, one unit at a time. It is optional and not graded. '
    + 'It does not have the real exam: it asks you to explain each idea, gives you clues when you are stuck, and checks your answers.</p>'
    + '<div class="fg-two"><ol class="fg-steps">'
    + '<li>In Canvas, open the December 10 calendar event, <strong>Final Exam Study Guide Work Day</strong>, and click <strong>Open the Final Review Desk</strong>. The study guide page in Canvas has the same button.</li>'
    + '<li>Type <strong>START</strong>, then pick your shakiest unit: '
    + desk.UNITS.map(u => '<strong>' + E(u.code) + '</strong>').join(', ') + '.</li>'
    + '<li>Each unit is five moves: Cold Read, Clue Ladder, Apply It, Spot the Fake, Quick Check.</li>'
    + '<li>When you are ready, type <strong>PRETEST</strong>: ' + desk.PRETEST.reduce((n, p) => n + p[1], 0)
    + ' new practice questions, no notes, just like Wednesday.</li>'
    + '</ol><div class="fg-callout"><p class="fg-small-head">Stuck? Type a word in the chat</p>'
    + '<ul class="fg-commands"><li><strong>HINT</strong> the next clue</li><li><strong>SUPPORT</strong> shorter steps and a word bank</li>'
    + '<li><strong>QUIZ IRAN</strong> three new questions on one unit</li><li><strong>SCORE</strong> what to review later</li>'
    + '<li><strong>HELP</strong> what do I do now?</li><li><strong>DONE</strong> your summary</li></ul></div></div>'
    + '<p class="fg-note">Your teacher can read the chat, so keep private information out. If MagicSchool is not working, use the steps above on your own.</p>'
    + '</section>';
}

function render(scheduleHtml) {
  const total = units.reduce((n, u) => n + u.questions, 0);
  const jump = units.map(u =>
    '<li><a href="#' + E(u.id) + '"><span class="fg-jump-n">' + String(u.part).padStart(2, '0') + '</span>'
    + '<span class="fg-jump-name">' + E(u.name) + '</span>'
    + '<span class="fg-jump-q">' + u.questions + ' questions</span></a></li>').join('');
  return '<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
    + '<title>Semester Final Exam Study Guide | BeCurrent</title>'
    + '<link rel="icon" href="../assets/favicon.svg" type="image/svg+xml">'
    + '<link rel="stylesheet" href="../assets/css/becurrent-brand.css">'
    + '<link rel="stylesheet" href="../assets/css/video-first.css?v=20261019r3">'
    + '<link rel="stylesheet" href="../assets/css/final-guide.css?v=20261209">'
    + '</head><body class="fg-page"><a class="skip" href="#main">Skip to the study guide</a>'
    + '<header class="mast"><div class="mast-inner"><a class="brand brand-logo" href="../index.html">'
    + '<img src="../assets/images/brand/becurrent-wordmark-ink.svg" alt="BeCurrent" width="1786" height="266"></a>'
    + '<nav class="mast-nav" aria-label="Course navigation"><a href="../index.html">Home</a>'
    + '<a href="../announcements.html">Today</a><a href="../daily/index.html">The Desk</a></nav></div></header>'
    + '<main id="main">'
    + '<section class="hero fg-hero"><p class="eyebrow">Current Events &middot; Semester Final Exam Study Guide</p>'
    + '<h1>Know the story.<br><em>Show the evidence.</em></h1>'
    + '<p class="deck">The semester ends with a traditional final exam on Wednesday, December 16. There is no final project. '
    + 'This guide lists what to study in each unit. It does not give you the answers: working them out is how you study.</p>'
    + '<div class="number-band"><span><strong>' + total + '</strong> multiple-choice questions</span>'
    + '<span><strong>' + units.length + '</strong> parts, one per unit</span>'
    + '<span><strong>' + (total * 2) + '</strong> points, two per question</span>'
    + '<span><strong>Dec 16</strong> in Canvas, closed notes</span></div>'
    + '<p class="fg-print-row"><button type="button" class="cta" onclick="window.print()">Print this guide</button></p>'
    + '</section>'
    + '<div class="wrap">'
    + '<section class="fg-panel" aria-labelledby="exam-h"><h2 id="exam-h">What the exam looks like</h2><div class="fg-two">'
    + '<ul class="fg-facts">'
    + '<li><strong>Where:</strong> in Canvas, during class on Wednesday, December 16.</li>'
    + '<li><strong>What:</strong> ' + total + ' multiple-choice questions, two points each, ' + (total * 2) + ' points in all.</li>'
    + '<li><strong>Closed notes:</strong> no notes, other tabs, or other devices.</li>'
    + '<li><strong>Labels:</strong> every question names its unit and topic, so you always know which part of the semester it comes from.</li>'
    + '</ul><div class="fg-callout"><p class="fg-small-head">Some questions give you a source to read</p>'
    + '<p>A few questions show you something and ask what it means: a quotation, a map, a chart, or two statements side by side. '
    + 'Read the source first, then the question. Ask yourself what the source can show and what it cannot.</p></div></div></section>'
    + '<section class="fg-panel" aria-labelledby="how-h"><h2 id="how-h">How to use this guide</h2>'
    + '<ol class="fg-steps">'
    + '<li><strong>Test yourself first.</strong> Pick a unit. Without opening anything, try every “Be ready to” item. Say or write your answer.</li>'
    + '<li><strong>Check it.</strong> Open the topic’s page (each title below is a link) and compare. Tick the items you got right.</li>'
    + '<li><strong>Mark what is shaky.</strong> Anything you could not explain goes on a short list. Start your next session there.</li>'
    + '<li><strong>Explain the key terms in your own words.</strong> If you can only repeat a definition word for word, you do not know it yet.</li>'
    + '<li><strong>Ask your teacher.</strong> Bring specific questions to the December 10 work day.</li>'
    + '</ol>'
    + '<p class="fg-note">The parts are not the same size. Iran at War has the most questions and News Literacy the fewest, so plan your time to match.</p>'
    + '</section>'
    + reviewDesk()
    + '<nav class="fg-jump" aria-label="Jump to a unit"><ol>' + jump + '</ol></nav>'
    + units.map(unitSection).join('')
    + '<section class="fg-panel fg-skills" aria-labelledby="skills-h"><p class="eyebrow">Every unit</p>'
    + '<h2 id="skills-h">The questions that run through the whole course</h2>'
    + '<p>Many exam questions are really one of these, asked about a new example. Practice asking them about each unit.</p>'
    + '<ul class="fg-ready">' + skills.map(s => '<li>' + E(s) + '</li>').join('') + '</ul>'
    + '<p class="fg-note">Your political opinions are not graded. Every answer is about what the evidence shows.</p></section>'
    + '<div class="fg-schedule">' + scheduleHtml + '</div>'
    + '</div></main>'
    + '<footer class="footer">BeCurrent &middot; Current Events &middot; Read it. Check it. Then decide.</footer>'
    + '</body></html>\n';
}

// ---------------------------------------------------------------- the Canvas copy
// A Canvas-safe version of the same guide: inline styles only, no classes, scripts or
// local paths, so it survives Canvas's HTML editor and also works as an uploaded .html
// file. The MagicSchool room link never enters this public repo: the committed copy
// carries ROOM_PLACEHOLDER, and fillRoom() swaps in the real link on the teacher's
// machine (Jeff, 2026-12-09: the room link lives in Canvas only).
const BASE = 'https://jeffandersonlogic.github.io/BeCurrent/';
const ROOM_PLACEHOLDER = '[ADD THE MAGICSCHOOL ROOM LINK HERE]';
const ROOM_LINE = '<p><strong>BeCurrent MagicSchool room:</strong> ' + ROOM_PLACEHOLDER + '</p>';
const INK = '#141414', RED = '#CE1400', DEEP = '#A31000', SOFT = '#454545', LINE = '#d9d6cf', PAPER = '#fffefb', NEWS = '#f4f2ed';
const LABEL = 'font-family:Arial,sans-serif;font-size:12px;font-weight:bold;letter-spacing:1px;text-transform:uppercase;color:' + DEEP + ';';

function fillRoom(html, url) {
  if (!/^https:\/\/[^\s"'<>]+$/.test(url)) throw new Error('fillRoom needs an https link');
  const button = '<p><a href="' + E(url) + '" target="_blank" rel="noopener noreferrer" style="display:inline-block;background-color:' + INK
    + ';color:#ffffff;text-decoration:none;font-weight:bold;padding:12px 18px;border-radius:6px;">Open the Final Review Desk (MagicSchool) &rarr;</a></p>';
  if (!html.includes(ROOM_LINE)) throw new Error('no room placeholder to fill');
  return html.split(ROOM_LINE).join(button);
}

function canvasDeskSection() {
  const desk = require('./final-review-desk');
  const n = desk.PRETEST.reduce((t, p) => t + p[1], 0);
  return '<div style="border:1px solid ' + LINE + ';border-top:4px solid ' + RED + ';background-color:' + PAPER + ';padding:16px 20px;margin:20px 0;">'
    + '<p style="' + LABEL + 'margin:0 0 4px;">Optional practice &middot; MagicSchool</p>'
    + '<h2 style="margin:0 0 8px;color:' + INK + ';">Quiz yourself at the Final Review Desk</h2>'
    + '<p>A MagicSchool chatbot that quizzes you on this guide, one unit at a time. It is optional and not graded. It does not have the real exam: it asks you to explain each idea, gives you clues when you are stuck, and checks your answers.</p>'
    + ROOM_LINE
    + '<ol><li>Open the room and choose <strong>' + E(desk.BOT_NAME) + '</strong>.</li>'
    + '<li>Type <strong>START</strong>, then pick your shakiest unit: ' + desk.UNITS.map(u => '<strong>' + E(u.code) + '</strong>').join(', ') + '.</li>'
    + '<li>Each unit is five moves: Cold Read, Clue Ladder, Apply It, Spot the Fake, Quick Check.</li>'
    + '<li>When you are ready, type <strong>PRETEST</strong>: ' + n + ' new practice questions, no notes, just like Wednesday.</li></ol>'
    + '<p><strong>Stuck? Type a word in the chat:</strong> HINT (the next clue), SUPPORT (shorter steps and a word bank), QUIZ IRAN (three new questions on one unit), SCORE (what to review later), HELP (what do I do now?), DONE (your summary).</p>'
    + '<p style="color:' + SOFT + ';margin-bottom:0;">Your teacher can read the chat, so keep private information out. If MagicSchool is not working, use the study steps above on your own.</p></div>';
}

function canvasUnit(u) {
  const head = '<div style="border-bottom:3px solid ' + INK + ';padding:0 0 8px;margin:28px 0 4px;">'
    + '<p style="' + LABEL + 'margin:0;">Part ' + u.part + ' &middot; ' + u.questions + ' questions</p>'
    + '<h2 style="margin:2px 0 4px;color:' + INK + ';"><span style="color:' + RED + ';">' + String(u.part).padStart(2, '0') + '</span> ' + E(u.name) + '</h2>'
    + '<p style="font-family:Georgia,serif;font-style:italic;color:' + SOFT + ';margin:0 0 6px;">' + E(u.question) + '</p>'
    + '<p style="margin:0;"><a href="' + BASE + E(u.page) + '" target="_blank" rel="noopener noreferrer">' + E(u.pageLabel) + '</a>'
    + (u.guide ? ' &nbsp;&middot;&nbsp; <a href="' + BASE + E(u.guide) + '" target="_blank" rel="noopener noreferrer">Unit study guide</a>' : '') + '</p></div>';
  const rows = u.topics.map(t =>
    '<tr><td style="vertical-align:top;padding:12px 14px 12px 0;border-bottom:1px solid ' + LINE + ';width:28%;">'
    + '<p style="' + LABEL + 'margin:0 0 4px;">' + E(topicLabel(u, t)) + '</p>'
    + '<p style="margin:0;font-weight:bold;"><a href="' + BASE + E(t.page) + '" target="_blank" rel="noopener noreferrer">' + E(t.title) + '</a></p>'
    + (t.paper ? '<p style="margin:6px 0 0;font-size:13px;color:' + SOFT + ';">Done on paper in class. Use your notes from that day.</p>' : '') + '</td>'
    + '<td style="vertical-align:top;padding:12px 0;border-bottom:1px solid ' + LINE + ';">'
    + '<p style="' + LABEL + 'margin:0 0 4px;">Be ready to</p>'
    + t.ready.map(r => '<p style="margin:0 0 6px;">&#9744;&nbsp; ' + E(r) + '</p>').join('')
    + '<p style="margin:8px 0 0;font-size:14px;"><strong>Key terms (can you explain each one?):</strong> ' + t.terms.map(E).join(' &middot; ') + '</p></td></tr>').join('');
  return head + '<table style="width:100%;border-collapse:collapse;">' + rows + '</table>';
}

function renderCanvas() {
  const total = units.reduce((n, u) => n + u.questions, 0);
  const box = (h, body) => '<div style="border:1px solid ' + LINE + ';border-top:3px solid ' + INK + ';background-color:' + PAPER + ';padding:16px 20px;margin:20px 0;"><h2 style="margin:0 0 8px;color:' + INK + ';">' + h + '</h2>' + body + '</div>';
  return '<!DOCTYPE html>\n<html lang="en"><head><meta charset="utf-8"><title>Semester Final Exam Study Guide | BeCurrent</title></head><body>\n'
    + '<div style="font-family:Arial,sans-serif;font-size:16px;line-height:1.6;color:' + INK + ';border:1px solid ' + LINE + ';background-color:' + NEWS + ';max-width:900px;">'
    + '<div style="background-color:#eceeec;border-bottom:3px solid ' + RED + ';padding:18px 20px;"><a href="' + BASE + '" target="_blank" rel="noopener noreferrer">'
    + '<img src="' + BASE + 'assets/images/brand/becurrent-wordmark-ink.png" alt="BeCurrent" width="240" height="36" style="display:block;max-width:100%;height:auto;border:0;"></a>'
    + '<p style="margin:12px 0 0;font-size:12px;font-weight:bold;color:' + DEEP + ';">CURRENT EVENTS &middot; READ IT. CHECK IT. THEN DECIDE.</p></div>'
    + '<div style="padding:20px;">'
    + '<p style="' + LABEL + 'margin:0 0 6px;">Semester Final Exam Study Guide</p>'
    + '<h1 style="margin:0 0 10px;font-size:34px;line-height:1.1;color:' + INK + ';">Know the story. <span style="font-family:Georgia,serif;font-style:italic;font-weight:normal;color:' + DEEP + ';">Show the evidence.</span></h1>'
    + '<p>The semester ends with a traditional final exam on <strong>Wednesday, December 16</strong>. There is no final project. This guide lists what to study in each unit. It does not give you the answers: working them out is how you study.</p>'
    + '<p style="font-size:15px;"><strong>' + total + '</strong> multiple-choice questions &nbsp;&middot;&nbsp; <strong>' + units.length + '</strong> parts, one per unit &nbsp;&middot;&nbsp; <strong>' + (total * 2) + '</strong> points, two per question &nbsp;&middot;&nbsp; in Canvas, <strong>closed notes</strong></p>'
    + box('What the exam looks like', '<ul><li><strong>Where:</strong> in Canvas, during class on Wednesday, December 16.</li>'
      + '<li><strong>What:</strong> ' + total + ' multiple-choice questions, two points each, ' + (total * 2) + ' points in all.</li>'
      + '<li><strong>Closed notes:</strong> no notes, other tabs, or other devices.</li>'
      + '<li><strong>Labels:</strong> every question names its unit and topic.</li>'
      + '<li><strong>Some questions give you a source to read:</strong> a quotation, a map, a chart, or two statements side by side. Read the source first, then ask what it can show and what it cannot.</li></ul>')
    + box('How to use this guide', '<ol><li><strong>Test yourself first.</strong> Pick a unit. Without opening anything, try every &ldquo;Be ready to&rdquo; item. Say or write your answer.</li>'
      + '<li><strong>Check it.</strong> Open the topic&rsquo;s page (each title below is a link) and compare. Tick the items you got right.</li>'
      + '<li><strong>Mark what is shaky.</strong> Anything you could not explain goes on a short list. Start your next session there.</li>'
      + '<li><strong>Explain the key terms in your own words.</strong> If you can only repeat a definition word for word, you do not know it yet.</li>'
      + '<li><strong>Ask your teacher.</strong> Bring specific questions to the December 10 work day.</li></ol>'
      + '<p style="margin-bottom:0;">The parts are not the same size. Iran at War has the most questions and News Literacy the fewest, so plan your time to match.</p>')
    + canvasDeskSection()
    + units.map(canvasUnit).join('')
    + box('The questions that run through the whole course', '<p>Many exam questions are really one of these, asked about a new example.</p><ul>'
      + skills.map(s => '<li>' + E(s) + '</li>').join('') + '</ul><p style="margin-bottom:0;">Your political opinions are not graded. Every answer is about what the evidence shows.</p>')
    + '<p style="font-size:14px;color:' + SOFT + ';">Also on the BeCurrent site: <a href="' + BASE + 'finals/study-guide.html" target="_blank" rel="noopener noreferrer">Semester Final Exam Study Guide</a></p>'
    + '</div></div>\n</body></html>\n';
}

module.exports = { units, render, renderCanvas, fillRoom, ROOM_PLACEHOLDER, ROOM_LINE };

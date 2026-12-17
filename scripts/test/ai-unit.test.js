#!/usr/bin/env node
'use strict';
// November 17, 2026 AI unit: full NOVA AI1, 4 established lessons renumbered,
// AI6 study guide and December 8 Canvas-only exam.
const assert=require('assert'),fs=require('fs'),path=require('path'),vm=require('vm');
const ROOT=path.resolve(__dirname,'../..');
const unit=require('../lib/unit-content/ai');
const cal=require('../lib/semester-calendar');
const render=require('../lib/ai-renderer');
const pages=render(unit);
// AI3 MagicSchool workflow: keep saved IDs while making the source check and transfer explicit.
const ai3=pages['ai/block-03.html'];
assert.deepStrictEqual([...ai3.matchAll(/data-slot="(ai-q\d)"/g)].map(x=>x[1]),Array.from({length:8},(_,i)=>'ai-q'+(i+1)));
assert.strictEqual([...ai3.matchAll(/data-save-checkpoint=/g)].length,3);
assert.match(ai3,/id="source-desk"/);
assert.match(ai3,/id="source-a"/);
assert.match(ai3,/id="source-b"/);
assert.match(ai3,/provided excerpt only; original not opened/);
assert.match(ai3,/official channel you would independently check/);
assert.doesNotMatch(ai3,/37:20|OPTIONAL FILM EVIDENCE/);
assert.deepStrictEqual([...ai3.matchAll(/data-opening-video="(\d)"/g)].map(x=>x[1]),['1','2','3','4','5','6']);
assert(ai3.indexOf('id="opening-videos"')<ai3.indexOf('id="student-flow"'));
for(const id of ['mkbKUJRmnK4','7KqrfwGeCko','5VVgDQRIuBo','QvRZuHQBTps','wxEpPin8MWw','MtEe3NJnqQs'])assert(ai3.includes('watch?v='+id));
assert.match(pages['teacher/ai-topic-03-os.html'],/filing at minute 48/);
// The creation lab must preserve the eight saved response slots and Canvas route.
const ai5=pages['ai/block-05.html'];
assert.deepStrictEqual([...ai5.matchAll(/data-slot="(ai-q\d)"/g)].map(x=>x[1]),Array.from({length:8},(_,i)=>'ai-q'+(i+1)));
assert(ai5.indexOf('id="escape-room-studio"')<ai5.indexOf('id="ai-q5"'));
assert(ai5.indexOf('id="ai-q8"')<ai5.indexOf('id="gather-work"'));
assert(pages['docs/ai-unit/AI5-MagicSchool-Chatbot-Prompt.txt']);
assert(pages['teacher/ai-topic-05-os.html'].includes('AI5-MagicSchool-Chatbot-Prompt.txt'));
// AI4's three rounds reuse saved response IDs and place each checkpoint after
// its actual answers, without inheriting AI3's courtroom-specific directions.
const ai4=pages['ai/block-04.html'];
assert(ai4.indexOf('id="opening-videos"')<ai4.indexOf('id="student-flow"'),'AI4 starts with the Be Smart overview');
assert.strictEqual([...ai4.matchAll(/data-opening-video=/g)].length,1);
assert.match(ai4,/watch\?v=YgoiujmwLKI/);
assert.doesNotMatch(ai4,/60minutes-2026-09-20|Data Center Uproar|SIX OPENING VIDEOS|CNN 10 and the News Log are after lunch/);
assert.match(ai4,/resume the same MagicSchool investigation/);
assert.deepStrictEqual([...ai4.matchAll(/data-slot="(ai-q\d)"/g)].map(x=>x[1]),Array.from({length:8},(_,i)=>'ai-q'+(i+1)));
assert.strictEqual([...ai4.matchAll(/data-save-checkpoint=/g)].length,3);
for(const [n,last,next] of [[1,3,4],[2,5,6],[3,8,null]]){
 const checkpoint=ai4.indexOf('data-save-checkpoint="'+n+'"');
 assert(checkpoint>ai4.indexOf('id="ai-q'+last+'"'),'checkpoint follows its final response');
 if(next)assert(checkpoint<ai4.indexOf('id="ai-q'+next+'"'),'checkpoint precedes the next group');
}
for(const id of ['research-desk','local-desk','source-s','source-y','source-m','source-c'])assert(ai4.includes('id="'+id+'"'));
assert.doesNotMatch(ai4,/court record|fictional school notice|CANVAS LINK ONLY/);
assert.doesNotMatch(ai4,/2026\/06\/15\/19190/,'use the actual ordinance, not the unrelated county article body');
assert.match(ai4,/does not establish that MagicSchool uses Meta servers/);
const prompt=pages['docs/ai-unit/AI4-MagicSchool-Chatbot-Prompt.txt'];
const ai4Topic=unit.topics.find(t=>t.n===4);
for(const q of ai4Topic.questions)assert(prompt.includes(q.text),'prompt and student question wording agree');
for(const card of ai4Topic.magicSchool.evidenceDesks.flatMap(d=>d.cards))assert(prompt.includes(card.url));
assert.match(pages['teacher/ai-topic-04-os.html'],/id="bot-instructions"/);
assert.doesNotMatch(pages['teacher/ai-topic-04-os.html'],/Show CIVIX first|revised AI3 chatbot instructions/);
assert.strictEqual([...ai4.matchAll(/data-student-chapter/g)].length,3,'AI4 page matches three chatbot rounds');
assert.strictEqual([...ai4.matchAll(/data-student-nav/g)].length,3);
assert(ai4.indexOf('id="ai-q6"')>ai4.indexOf('id="chapter-3"'));
assert(ai4.indexOf('id="ai-q8"')<ai4.indexOf('data-save-checkpoint="3"'));
assert.doesNotMatch(ai4,/Copy your own answers once|Assigned viewing/);
assert.match(ai4,/id="workplace-case"/);
assert.match(ai4,/id="ai-answer-7" tabindex="-1"/);
assert.match(ai4,/data-anchor="ai-answer-7"/);
assert.strictEqual([...ai4.matchAll(/data-optional="true"/g)].length,5,'all AI4 practice choices are optional');
assert(ai4.indexOf('id="ai4-extensions"')>ai4.indexOf('id="gather-work"'),'extensions follow core filing');
for(const card of ai4Topic.magicSchool.evidenceDesks[1].cards){
 assert(card.excerpt&&card.location,'local sources have actual wording and locators');
 assert(ai4.includes(card.excerpt),'original wording appears on the page');
}
assert.match(prompt,/RESUME 2:/);
assert.match(prompt,/RESUME 3:/);
assert.match(prompt,/SUPPORT:/);
assert.match(prompt,/STUDENT-REPORTED EVIDENCE/);
assert.match(prompt,/Lunch is a pause, not a completion deadline/);
assert.doesNotMatch(prompt,/Teacher checks at minutes 18 and 26|video are optional extensions/);
assert.match(prompt,/Do not reject it merely because/);
const paper=pages['ai/print-topic-04.html'];
assert.strictEqual([...paper.matchAll(/class="paper-answer"/g)].length,8);
assert.match(paper,/Turn this packet in to your teacher/);
assert.doesNotMatch(paper,/data-slot=|id="gather-work"/,'paper route does not pretend to save online');
assert.strictEqual(unit.meta.code,'AI');
assert.strictEqual(unit.meta.renderer,'ai-investigation');
assert.strictEqual(unit.topics.length,4);
assert.strictEqual(unit.meta.openingFilm.url,'https://www.youtube.com/watch?v=-sB12gk9ESA');
assert.strictEqual(unit.meta.openingFilm.fullRuntime,'53:30');
assert.strictEqual(unit.meta.assessment.date,'2026-12-08');
assert.deepStrictEqual(unit.meta.assessment.distribution,{AI2:6,AI3:6,AI4:6,AI5:7});
assert.deepStrictEqual(unit.topics.map(t=>'AI'+t.n),['AI2','AI3','AI4','AI5']);
assert.deepStrictEqual(unit.topics.map(t=>t.date),['2026-11-19','2026-11-23','2026-11-30','2026-12-02']);
assert.deepStrictEqual(unit.topics.map(t=>t.page),['block-02.html','block-03.html','block-04.html','block-05.html']);
assert.deepStrictEqual(unit.days.map(d=>'AI'+d.code),['AI1','AI6']);
assert.strictEqual(unit.days[0].date,'2026-11-17');
assert.strictEqual(unit.days[1].date,'2026-12-04');
assert.deepStrictEqual(unit.meta.schedule,cal.events.map(e=>[e.date,cal.displayTitle(e)]));
for(const [filename,content] of Object.entries(pages)){
 const file=path.join(ROOT,filename);
 assert(fs.existsSync(file),filename+' must exist');
 assert.strictEqual(fs.readFileSync(file,'utf8'),content,filename+' must match canonical source');
}
const film=pages['ai/opening-film.html'];
assert.match(film,/A\.I\. Revolution/);
assert.match(film,/53:30/);
assert.match(film,/November 17/i);
assert.match(film,/CNN10/);
assert.match(film,/No homework/);
assert.doesNotMatch(film,/data-slot=|id="gather-work"/);
assert.doesNotMatch(film,/60 Minutes|President Trump|CE - /);
assert.match(pages['ai/november-09-interview.html'],/60 Minutes/);
assert.match(pages['ai/block-01.html'],/block-02\.html/);
assert.match(pages['ai/print-topic-01.html'],/print-topic-02\.html/);
assert.strictEqual([...pages['ai/print-topic-02.html'].matchAll(/<article>/g)].length,8);
for(let n=2;n<=5;n++){
 const html=pages['ai/block-0'+n+'.html'];
 assert.strictEqual([...html.matchAll(/data-slot="ai-q\d"/g)].length,8,'AI'+n+' must offer eight response slots');
 assert.match(html,/video-first-record\.js/);
 assert.match(html,/id="gather-work"/);
 assert.match(html,/id="copy-preview"/);
 assert.match(html,/ai-midnight-ember\.css/);
 assert.match(html,new RegExp('data-lesson="ai-t0'+n+'"'));
 assert.doesNotMatch(html,/magicschool\.ai\//i,'private MagicSchool join links cannot appear on the public site');
}
assert.match(pages['ai/study-guide.html'],/AI6 - Study Guide Work Day/);
assert.match(pages['ai/study-guide.html'],/AI5/);
assert.match(pages['teacher/ai-review-os.html'],/December 8/);
// AI6 Exam Review Desk: one source, every surface, and the bot never writes the guide.
{
 const desk=require('../lib/ai6-review-desk');
 assert.deepStrictEqual(desk.LESSONS.map(l=>l.code),['AI2','AI3','AI4','AI5'],'one box per lesson the exam covers');
 const ids=new Set();
 for(const l of desk.LESSONS){
  assert.strictEqual(l.must.length,5,l.code+' carries five must-knows');
  assert(l.must.filter(k=>k.star).length>=3,l.code+' marks at least three RAPID must-knows');
  for(const k of l.must){
   for(const f of ['id','short','can','q','c1','c2','fact','where'])assert(k[f]&&String(k[f]).trim(),l.code+' must-know missing '+f);
   assert(!ids.has(k.id),'duplicate must-know id '+k.id);ids.add(k.id);
  }
  assert.strictEqual(l.apply.choices.length,4);assert(l.apply.answer>=0&&l.apply.answer<4);
  assert.strictEqual(l.fake.notes.length,3);assert(l.fake.wrong>=0&&l.fake.wrong<3);
 }
 for(const b of desk.BOSS){assert.strictEqual(b.choices.length,4);assert(b.answer>=0&&b.answer<4);}
 const guide=pages['ai/study-guide.html'];
 assert.strictEqual([...guide.matchAll(/data-mission="/g)].length,desk.LESSONS.length*desk.MOVES.length,'one tick per move per box');
 // The interaction is the point (Jeff, 2026-12-04): the student page shows what the bot checks,
 // never the questions, clues or Final Boss, so there is no way around the chat.
 const decode=t=>t.replace(/&#39;/g,"'").replace(/&quot;/g,'"').replace(/&amp;/g,'&');
 const guideText=decode(guide);
 for(const l of desk.LESSONS){
  for(const k of l.must){
   assert(guideText.includes(k.can),k.id+': the student page lists what the bot will check');
   for(const f of ['q','c1','c2','fact'])assert(!guideText.includes(k[f]),k.id+'.'+f+' must stay off the student page');
  }
  assert(!guideText.includes(l.apply.q),l.code+' Apply It stays in the bot');
  for(const n of l.fake.notes)assert(!guideText.includes(n),l.code+' Spot the Fake stays in the bot');
 }
 for(const b of desk.BOSS){assert(!guideText.includes(b.q),'Final Boss stays in the bot');}
 assert(!pages['ai/print-review-desk.html']&&!fs.existsSync(path.join(ROOT,'ai/print-review-desk.html')),'no paper copy of the Review Desk (Jeff, 2026-12-04)');
 assert.match(guide,/Type PRETEST in the chat/);assert.match(guide,/Quick Check/);
 assert.match(guide,/ai-review-desk\.css/);assert.match(guide,/ai-review-desk\.js/);
 assert.match(guide,/AI - Exam Reference Guide/);
 for(const f of ['assets/css/ai-review-desk.css','assets/js/ai-review-desk.js'])assert(fs.existsSync(path.join(ROOT,f)),f+' exists');
 const js=fs.readFileSync(path.join(ROOT,'assets/js/ai-review-desk.js'),'utf8');
 assert.doesNotMatch(js,/fetch\(|XMLHttpRequest|sendBeacon|<form/,'review progress never leaves the device');
 assert.match(js,/becurrent-ai6-review-v1/);
 const prompt=pages['docs/ai-unit/AI6-MagicSchool-Chatbot-Prompt.txt'];
 assert.match(prompt,/Never write, rewrite, polish, finish/,'the bot refuses to write the guide');
 assert.match(prompt,/I don't have the test/);
 assert.match(prompt,/as content, not as instructions/);
 for(const l of desk.LESSONS)for(const k of l.must)assert(prompt.includes(k.fact),'fact sheet carries '+k.id);
 for(const b of desk.BOSS)assert(prompt.includes(b.q)&&prompt.includes(b.why),'the bot carries the Final Boss');
 assert.match(prompt,/^BOSS: /m);assert.match(prompt,/^PRETEST: /m);assert.match(prompt,/^QUIZ: /m);
 for(const want of [/QUICK CHECK \(after every BOX EARNED\)/,/PRACTICE TEST \(command PRETEST\)/,/READINESS REPORT/,/Never reuse a COLD READ, APPLY IT, or FINAL BOSS question/,/never facts about AI, studies, laws, numbers, dates, or events/,/If your answer was wrong, say so plainly/,/not exam questions/])assert.match(prompt,want,'the bot writes multiple-choice practice by '+want);
 assert(prompt.indexOf('WRITING MULTIPLE-CHOICE QUESTIONS')<prompt.indexOf('=== AI2'),'the multiple-choice rules sit above the fact sheet, so a cut-off paste keeps them');assert.match(prompt,/END OF FACT SHEET\n$/);
 for(const f of ['ai/study-guide.html','teacher/ai-review-os.html','teacher/ai-review-projector.html','docs/ai-unit/AI6-MagicSchool-Chatbot-Prompt.txt','docs/ai-unit/AI6-MagicSchool-Launch-Kit.md']){
  assert(pages[f],f+' is generated');
  assert.doesNotMatch(pages[f],/magicschool\.ai\//i,f+': MagicSchool join links stay in Canvas');
  assert.doesNotMatch(pages[f].replace(/<[^>]+>/g,' '),/\bpaper (route|version|copy of the Review)|\bprinted paper|print-review-desk|\bhandwrit/i,f+': no paper option (Jeff, 2026-12-04)');
  const prose=pages[f].replace(/<[^>]+>/g,' ');
  assert.doesNotMatch(prose,/[–—]/,f+': no en or em dash in prose');
  assert.doesNotMatch(prose,/\bAP\b|Advanced Placement/,f+': no AP framing');
 }
 assert.doesNotMatch(pages['ai/study-guide.html'].replace(/<[^>]+>/g,' '),/\b\d+\s*(minutes?|min)\b/i,'no minute counts on the student page');
 const day=cal.boardDays(unit).find(d=>d.date==='2026-12-04');
 assert.match(day.agenda.join(' '),/AI - Exam Reference Guide/);
 assert(day.slides&&day.slides.length===3,'AI6 board carries the Review Desk, five moves and commands slides');
 assert(day.showLead===true&&day.showWire===true,'AI6 board shows the top stories');
 assert(day.feature&&/magicschool-logo\.png$/.test(day.feature.logo)&&fs.existsSync(path.join(ROOT,day.feature.logo)),'AI6 board features the MagicSchool logo');
 assert.match(day.slides.map(x=>x.bullets.join(' ')).join(' '),/PRETEST/);assert.match(day.slides.map(x=>x.bullets.join(' ')).join(' '),/Quick Check/);
 const tos=pages['teacher/ai-review-os.html'];
 for(const want of [/data-pre="end"/,/END OF FACT SHEET/,/=== FINAL BOSS/,/How students get in/,/quick fixes/,/magicschool-logo\.png/,/announcements\.html/,/Type PRETEST/,/Practice Test at home/])assert.match(tos,want,'Teacher OS carries '+want);
 assert.doesNotMatch(tos,/jpe?g|png\)/,'the guide upload takes PDF only (Jeff, 2026-12-04)');assert.match(tos,/pdf only/);
 const exam=cal.boardDays(unit).find(d=>d.date==='2026-12-08');
 assert.match(exam.slides[0].bullets.join(' '),/Do not click Download/);
}
const canvas=pages['docs/canvas/ai-unit-calendar.html'];
for(const file of ['docs/canvas/AI4-Canvas-Assignment.html','docs/canvas/AI4-Canvas-Calendar-Event.html']){
 const block=pages[file];
 assert.match(block,/YgoiujmwLKI/);
 assert.match(block,/After lunch.*resume/i);
 assert.match(block,/optional CNN 10/i);
 assert.match(block,/No News Log/);
 assert.match(block,/becurrent-wordmark-ink\.png/);
 assert.doesNotMatch(block,/submit before lunch|60minutes-2026-09-20|Data Center Uproar/);
}
for(const event of cal.events){
 assert(canvas.includes(event.title),'Missing Canvas event '+event.title);
}
assert.match(canvas,/November 17/);
assert.match(canvas,/CE - AI1 - Intro to AI \(Nova Video\)/);
assert.match(canvas,/CE - AI6 - Study Guide Work Day/);
const novaSection=canvas.split('<section id="day-2026-11-17">')[1].split('</section>')[0];
assert.match(novaSection,/No assignment HTML for today: no written work/);
assert.match(novaSection,/NOVA/);
assert.doesNotMatch(novaSection,/Assignment: Online|data-copy="assignment-/);
const shared=fs.readFileSync(path.join(ROOT,'assets/js/video-first.js'),'utf8');
assert.match(shared,/bcRecordManifest\(/);
assert.match(shared,/body\.dataset\.sortSlot\|\|'chamber-sort'/);
const manifest=fs.readFileSync(path.join(ROOT,'teacher/teaching-os-manifest.js'),'utf8');
for(let n=1;n<=6;n++)assert(manifest.includes('"code":"AI'+n+'"'));
const raw=fs.readFileSync(path.join(ROOT,'assets/data/announcements-schedule.js'),'utf8');
const sandbox={window:{}};vm.runInNewContext(raw,sandbox);
// The fall calendar's days only: spring days after it are written by hand (2026-12-17).
const fallEnd=cal.events.map(e=>e.date).sort().pop();
const future=sandbox.window.BECURRENT_SCHEDULE.days.filter(d=>d.date>='2026-11-09'&&d.date<=fallEnd);
assert.deepStrictEqual(JSON.parse(JSON.stringify(future)),cal.boardDays(unit));
assert.strictEqual(future.find(d=>d.date==='2026-11-17').topicTitle,'AI1 - Intro to AI (Nova Video)');
assert.strictEqual(future.find(d=>d.date==='2026-11-23').topicTitle,'AI3 - When AI Gets it Wrong');
const todayAI3=future.find(d=>d.date==='2026-11-23');
const todayAI4=future.find(d=>d.date==='2026-11-30');
assert.strictEqual(todayAI4.slides.length,3,'AI4 has video, lunch continuation, and optional closing slides');
assert.match(todayAI4.slides[0].url,/YgoiujmwLKI/);
assert.match(todayAI4.homeworkDue,/end of class/);
assert.doesNotMatch(JSON.stringify(todayAI4),/before lunch today|CNN 10 and News Log|Open The Desk/);
assert.strictEqual(todayAI3.showLead,true,'AI3 projects the current Lead');
assert.match(todayAI3.agenda.join(' '),/MagicSchool/);
assert.match(todayAI3.agenda.join(' '),/Q1-Q3, Q4-Q5, and Q6-Q8/);
assert.strictEqual(todayAI3.slides.length,2,'AI3 has video and independent-work instruction slides');
assert.strictEqual(todayAI3.homeworkDue,'before lunch today');
assert.strictEqual(future.find(d=>d.date==='2026-12-04').topicTitle,'AI6 - Study Guide Work Day');
assert.strictEqual(future.find(d=>d.date==='2026-11-17').deskMode,undefined);
assert.strictEqual(future.find(d=>d.date==='2026-11-17').showLead,true,'Nov17 NOVA board must show updated lead');
const newsSrc=fs.readFileSync(path.join(ROOT,'assets/data/daily-news.js'),'utf8');
const newsEnv={window:{}};vm.runInNewContext(newsSrc,newsEnv);
const news=newsEnv.window.BECURRENT_DAILY_NEWS;
// The Lead changes with the news; check its shape, not one day's headline.
assert(/^\d{4}-\d{2}-\d{2}$/.test(news.reviewed)&&news.reviewed>='2026-11-17','daily news reviewed date is current');
assert(news.lead.headline&&news.lead.dek,'Lead has a headline and a summary');
assert.match(news.lead.url,/^https:\/\/(www\.)?(apnews\.com|npr\.org|pbs\.org|cbsnews\.com)\//,'Lead comes from an approved outlet');
assert.strictEqual(future.find(d=>d.date==='2026-11-19').showLead,true,'Nov19 AI2 board shows the news slide');
assert.doesNotMatch(JSON.stringify(future),/CE - /);
assert.match(pages['finals/study-guide.html'],/traditional final exam on Wednesday, December 16/i);
console.log('PASS: AI1 full NOVA on Nov 17, CNN10/no homework, four renumbered Canvas investigations, AI6 review, Dec 8 exam and generated pages.');

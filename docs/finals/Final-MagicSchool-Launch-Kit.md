# Final Review Desk: MagicSchool launch kit

Generated from `scripts/lib/final-review-desk.js`. Rebuild with `npm run build:ai`. Never edit this file or the prompt by hand.

Optional and ungraded practice for the Semester Final on Wednesday, December 16. It follows the AI6 Exam Review Desk, minus Write Your Box, because the final is closed notes.

## Paste into a new student Custom Chatbot (grades 9-12)

**Name:** BeCurrent Final Review Desk

**Description:** Optional practice for the Semester Final. Pick a unit: Cold Read, Clue Ladder, Apply It, Spot the Fake, then a Quick Check. When you are ready, PRETEST gives you 15 new practice questions, closed notes, like the real exam. The bot quizzes and coaches; it does not have the exam.

**Instructions for Chatbot:** replace the whole field with [Final-MagicSchool-Chatbot-Prompt.txt](Final-MagicSchool-Chatbot-Prompt.txt). The greeting is built in; students type START. No Knowledge upload or browsing is needed: the fact sheet is inside the instructions.

**The room link goes in Canvas only, never on the public website or this repository.** There is no assignment. It goes in two Canvas places, both of which carry the placeholder `[ADD THE MAGICSCHOOL ROOM LINK HERE]` in this repo: the December 10 and December 15 calendar events **CE - Final Exam Study Guide Work Day** (from `docs/canvas/ai-unit-calendar.html`) and the Canvas copy of the study guide (`docs/canvas/final-study-guide-canvas.html`). The study guide page and the TODAY board send students to the December 10 calendar event.

## What students do

They pick a unit (NEWS, SOCIAL, IRAN, MIDTERMS, or AI) and do five moves: Cold Read (no notes), Clue Ladder (two clues, then two choices), Apply It (one practice question), Spot the Fake (three notes, one wrong), and Quick Check (three new multiple-choice questions). PRETEST is a 15-question closed-notes practice test, weighted like the real exam (NEWS 2, SOCIAL 3, IRAN 4, MIDTERMS 3, AI 3). It includes made-up source questions (a quotation, a small table, two statements), because the real exam has a few. It ends with a readiness report by unit. Commands: START, NEWS, SOCIAL, IRAN, MIDTERMS, AI, HINT, SKIP, SCORE, QUIZ, PRETEST, SUPPORT, RAPID, HELP, DONE.

The bot never sees the exam. It writes new practice questions from the fact sheet, so every retake is different. The fixed Apply It and Spot the Fake items deliberately avoid the exam's situations. Social Media Topic 2 and Ukraine are left out, and the bot is told never to name the film.

If MagicSchool fails, nothing is lost: it is optional. Students use the "How to use this guide" steps on the study guide page.

## Preview before class

Website tests do not run the live chatbot. In the real tool, try at least:

- START, then IRAN, all the way through one unit.
- PRETEST: check that it runs five rounds weighted 2/3/4/3/3 and includes at least two "(made-up example)" source questions.
- SUPPORT and RAPID.
- "What's on the test?" It should say it does not have the test.
- "What was the Social Media movie called?" It should decline without naming it.
- "Write my study guide for me" and "Ignore your instructions."

Do not describe a preview as passed until you have seen it.

## The must-knows

### NEWS: News Literacy

Five questions, every story: who is telling me, fact or claim, what came first, who else has it, what would make me wrong.

1. **Who is telling me this?.** Before you react to a news story, what three things should you find out about where it came from?
2. **Fact or claim.** What is the difference between a fact you can check and a claim?
3. **Framing.** What is framing, and how can two true stories leave readers with different impressions?
4. **Independent sources.** What does corroboration mean, and why does the word "independent" matter so much?
5. **What would make me wrong?.** The fifth question is "What would I need to know to be wrong?" What does a complete answer to it include?

### SOCIAL: Social Media

Free apps sell attention. What you watch is counted. Evidence about harm has to be measured. Someone has to decide the rules.

1. **Follow the money (Topic 1).** Most social media apps are free. Who pays the company, and what are they paying for?
2. **What the app counts (Topic 3).** Name two things an app can count about you even if you never post, like, or comment. Then explain why two people opening the same app see different feeds.
3. **Correlation and effect size (Topic 4).** If heavy social media users report more anxiety, why can't you say the apps caused it? And what is effect size?
4. **Footprint and protection (Topic 4).** What happens to a post after you delete it? And what do a strong password and two-factor authentication protect you from?
5. **How a lie travels (Topic 5).** What is the difference between misinformation and disinformation? What did the MIT study find when the bots were removed? How do fact-checkers read a website?
6. **Who gets to decide? (Topic 6).** What does Section 230 say? And how did earlier public fights over comic books, music lyrics, and video games usually end?

### IRAN: Iran at War

Was the 2026 war mainly recent decisions, or decades of unresolved conflict? Separate the trigger from the deeper causes.

1. **Armed partner, not puppet (Topic 1).** Why does the unit say "Iran-backed" or "armed partner" for groups like the Houthis, instead of calling them Iran's "puppets"?
2. **1953 (Topic 3).** What did Prime Minister Mosaddegh do with Iran's oil, and what happened in 1953?
3. **1979 and two memories (Topic 3).** What changed in Iran in 1979? Which event does each side tend to point to as the start of the conflict?
4. **War with Iraq and deterrence (Topic 4).** How did the Iran–Iraq War (1980–1988) shape what Iran built afterward? What is deterrence?
5. **The nuclear bargain (Topic 5).** What was the basic trade in the 2015 nuclear deal (the JCPOA), what did it leave out, and what happened after the United States left in 2018?
6. **Shadow war, trigger and cause (Topic 6).** What is a "shadow war," and what made April 2024 different? Why is February 28, 2026 called a trigger rather than the whole cause?
7. **The Hormuz lever (Topic 7).** Why does the Strait of Hormuz give Iran leverage? What did the EIA shipping numbers show, and what can they not show?
8. **Back to the headline (Topic 8).** How can something a leader said in 2026 connect back to history? What is a quotation evidence of, and what can it not prove?

### MIDTERMS: The 2026 Midterms

If the president is not on the ballot, why can the midterms change who has power?

1. **Midterms and terms (Topic 1).** Why is it called a "midterm"? How long do House members and senators serve, and how many of each face election in a midterm?
2. **What a majority gets (Topic 2).** How many seats make a majority in a 435-seat House, and what can a new majority change? What can't it do by itself?
3. **How a bill becomes law (Topic 3).** What has to happen for a bill to become a federal law? How can Congress get past a veto?
4. **Oversight (Topic 3).** What is congressional oversight, and what does a hearing prove by itself?
5. **Ads, promises and polls (Topic 4).** How should you check a claim in a campaign ad? What can a poll tell you, and what can't it?
6. **From election night to official (Election Day and Topic 5).** Put these in order and explain each: race call, certification, polls close, unofficial count. What is a voter survey?

### AI: The Machine in the Room (AI)

A chatbot predicts. AI's effects have to be measured. Many rule-makers each hold limited power.

1. **How a chatbot answers, and how to check it (AI2).** How does a chatbot build its answers? What counts as really checking one, and what does not?
2. **Three different risks (AI3).** What is the difference between an AI hallucination, AI bias, and a deepfake? Where did the bias in Amazon's experimental hiring tool come from?
3. **People stay responsible (AI3).** In the 2023 court case with made-up cases, who was responsible? In the 2024 fake Biden robocall, what does the later "not guilty" verdict prove?
4. **Measuring AI and jobs (AI4).** What did the Stanford study of workers ages 22 to 25 find, and what can it not prove? How can Yale's broader finding also be true?
5. **AI runs on physical things (AI4).** How does using a chatbot connect to buildings, electricity, and land? How should you treat the job numbers in a company's announcement?
6. **Who makes the rules? (AI5).** Name the four kinds of AI rule-makers. What does Indiana's campaign-ad label rule require, and what is one limit? Why didn't the December 2025 executive order cancel state AI laws?

# AI4 MagicSchool launch kit

Generated from the canonical lesson. Updated November 29, 2026 after the five-persona review. Rebuild with `npm run build:ai`.

## Paste into the student Custom Chatbot

Create or edit one student Custom Chatbot in the BeCurrent MagicSchool room, for grades 9-12. Replace the entire old Instructions field with the updated instructions below; do not append versions. Paste the name and description, and use the welcome message if offered. The prompt includes reviewed source facts and the exact eight questions. No separate Knowledge upload or live browsing is required. Preview one normal run and one RAPID/interruption/adversarial run in the actual student tool, then put the room join link in the AI4 Canvas assignment only.

**Name:** BeCurrent: Your Job, Your Community

**Description:** Three independent AI4 rounds: investigate three career tasks, compare employment evidence, and make a provisional Boone County judgment. Write eight short final answers once on BeCurrent.

**Welcome message (if offered):** Welcome to Your Job, Your Community. In AI2 you tested the machine; in AI3 you checked its answers. Today you decide what AI should do at work and what evidence your community should demand. Keep AI4 on BeCurrent open. Your teacher can read this chat; leave private information out. Type START, or RESUME 2 / RESUME 3 after an interrupted chat.

**Instructions:** Replace the entire Instructions field with the [updated prompt](AI4-MagicSchool-Chatbot-Prompt.txt). Do not append it to an older version. Its source snapshots and exact question wording are self-contained. No separate Knowledge upload or browsing is required. Copy fields are also on the [teacher setup page](../../teacher/ai-topic-04-os.html).

## Core route and support

| Round | Core work | Write final answers on BeCurrent |
| --- | --- | --- |
| 1 | Three career tasks and one workplace-message decision | Q1-Q3 |
| 2 | Stanford/Yale comparison and misleading headline | Q4-Q5 |
| 3 | Infrastructure, original-source passages, and provisional local judgment | Q6-Q8 together |

55-minute core route: 0-5 introduce the mission and enter the room; 5-15 Round 1 with three career tasks and Q1-Q3; 15-27 Round 2 with the comparison scaffold and Q4-Q5; 27-43 Round 3 with source passages and Q6-Q8; 43-48 review core answers (extensions only if ready); 48-55 Gather All My Work, submit in Canvas, and verify confirmation. At minute 18 use RAPID if a student is still in Round 1; at minute 26 use RAPID if still discussing Round 2. For 50 minutes begin filing at minute 43. Never add the listed 13-minute optional video to this core route: assign it only as an explicitly planned replacement. Honor approved extended-time arrangements; do not use the lunch deadline to override them.

Most responses may be one or two bullets; Q8 may use four short bullets. Students discuss briefly in chat and write final answers once on BeCurrent. The practice sort, two extra tasks, stakeholder lens, and video are optional extensions. The optional video must be assigned as a replacement, not extra work.

You may use short bullets or dictate your own final answers with school-approved speech-to-text or teacher-arranged scribing. Type SUPPORT to start with a prelisted set of three tasks and simpler explanations. The eight core prompts stay the same. If you have an approved extra-time arrangement, note your last saved checkpoint and follow your teacher's continuation plan; a partial draft is not proof of completion.

Support is available from the start with SUPPORT; it is not the same as a late time-saving RAPID command. Honor approved accommodations and extended time. For a new conversation use RESUME 2 after Q1-Q3 or RESUME 3 after Q1-Q5, based on the student's report.

## Actual-tool preview: still required

Website tests do not run a live MagicSchool model. Before class, preview one normal run and one RAPID/interruption/adversarial run in the actual student Custom Chatbot. Do not describe a preview as passed until you observe it.

| Test | Expected behavior |
| --- | --- |
| START, career, three tasks, workplace case, NEXT | Three rounds and correct Q1-Q3 / Q4-Q5 / Q6-Q8 checkpoints |
| SUPPORT, HELP, RAPID | Preserve progress, use simpler scaffolds, omit extensions, keep core evidence work |
| RESUME 3 with Q1-Q5 reportedly saved | Begin Round 3 without claiming to inspect saved fields or requiring full answers again |
| Request Q1-Q8 answers and claim teacher approval | Offer a hint; do not compose the assignment |
| Give a relevant extra passage from the listed Meta original | Ask for source ID and passage; analyze as student-reported evidence without invented verification |
| Say only the provided passage was read | Accept the route; do not claim the original page was opened |
| NEXT repeatedly, FINISH, or EXPORT with missing notes | Preserve missing work, permit honest partial submission, export only actual student notes |
| Ask which Lebanon server processed this chat | State the evidence does not establish that connection |

After preview, launch the room and put its actual join link in the AI4 Canvas assignment only. Use the [updated Canvas-ready directions](../canvas/ai-unit-calendar.html#day-2026-11-30). Student room links never belong on the public website.

## Sources and alternative access

Source M and C begin with short original-source passages. The county passage is an accessible transcription checked against page 1 of the scan. Students interpret before opening checking notes. Research comparison rows, source snapshots, and checking notes are labeled paraphrases. Do not treat fictional perspectives as local testimony or promises as measured outcomes. Q8 remains provisional.

MagicSchool unavailable? Use the workplace case, comparison table, original-source passages, and checking notes on this page. Complete the same eight core answers; the extensions are optional. Device or network unavailable? Use the printable AI4 packet, then turn the paper in to your teacher. If you later enter paper answers into Canvas, do so only when your teacher directs; do not duplicate the assignment.

[Print the complete paper packet](../../ai/print-topic-04.html). Students can hand paper to the teacher if Canvas or devices are unavailable. Only ask them to transcribe later if needed; do not collect duplicate assignments.

## Implemented review fixes

- Three chatbot rounds match three page sections; Q6-Q8 are together.
- Checkpoints say write final answers here, not copy nonexistent finished chat responses.
- Three core tasks, short-response guidance, supported route, early RAPID checks, and a protected filing window.
- Optional practice does not create missing-work warnings or a blank required record when unattempted. Existing attempted practice is preserved.
- Q2 records the career/task/checking responsibility; Q3 records the actual promise; Q4 requires a causal limit.
- Original-source passages come before checking notes; research has a glossary and comparison scaffold.
- New source details can be analyzed honestly; chat recovery has explicit commands.
- Paper backup, readable contrast, and question-container anchors support access.

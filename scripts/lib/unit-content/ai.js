'use strict';
// Canonical AI lesson content. Canvas names and public labels: semester-calendar.js.
module.exports = {
  "meta": {
    "unit": "The Machine in the Room",
    "unitKey": "ai",
    "code": "AI",
    "course": "CURRENT EVENTS",
    "reviewed": "2026-11-17",
    "design": "Signal Lab / Midnight Ember",
    "renderer": "ai-investigation",
    "overview": "One complete NOVA documentary followed by four evidence-based investigations and a study-guide work day. Understand how AI works, verify its claims, evaluate tradeoffs and decide who makes the rules.",
    "terminalQuestion": "AI is already making decisions that affect your life. Which decisions should a person still make, and who gets to set the rules?",
    "openingFilm": {
      "title": "A.I. Revolution | Full Documentary | NOVA | PBS",
      "source": "NOVA PBS Official",
      "date": "2024-03-27",
      "url": "https://www.youtube.com/watch?v=-sB12gk9ESA",
      "alternate": "https://www.pbs.org/video/ai-revolution-umwwlt/",
      "fullRuntime": "53:30",
      "assigned": "Watch the entire 53 minute 30 second NOVA documentary before lunch on Tuesday November 17, 2026.",
      "note": "After lunch: CNN10. No homework, News Log, written work, or Canvas submission on November 17. Watch the film from 00:00 to the end, not from a timestamp."
    },
    "schedule": [
      [
        "2026-11-09",
        "Video - 60 Minutes Interview with President Trump"
      ],
      [
        "2026-11-11",
        "The Desk 111126"
      ],
      [
        "2026-11-13",
        "The Desk 111326"
      ],
      [
        "2026-11-17",
        "AI1 - Intro to AI (Nova Video)"
      ],
      [
        "2026-11-19",
        "AI2 - What Exactly AI Is"
      ],
      [
        "2026-11-23",
        "AI3 - When AI Gets it Wrong"
      ],
      [
        "2026-11-30",
        "AI4 - What AI Changes"
      ],
      [
        "2026-12-02",
        "AI5 - Who Makes the Rules?"
      ],
      [
        "2026-12-04",
        "AI6 - Study Guide Work Day"
      ],
      [
        "2026-12-08",
        "AI Unit Exam"
      ],
      [
        "2026-12-10",
        "Final Exam Study Guide Work Day"
      ],
      [
        "2026-12-15",
        "Final Exam Study Guide Work Day"
      ],
      [
        "2026-12-16",
        "Final Exam"
      ]
    ],
    "studentFlow": "Nov 9: 60 Minutes video day (past). Nov 11 and 13: The Desk (past). Nov 17: CE - AI1 Intro to AI, full NOVA documentary before lunch; CNN10 after, no homework or written submission. Nov 19 AI2; Nov 23 AI3; Nov 30 AI4; Dec 2 AI5: independent evidence investigations with eight short private responses and Gather All My Work in Canvas. Dec 4 AI6: study guide work day. Dec 8: Canvas-only AI Unit Exam. Dec 10 final exam study guide; Dec 16 traditional final exam.",
    "privacy": "Never type your full name, address, or anything private. Your teacher can read this chat.",
    "dayOneFormat": "November 17: complete PBS NOVA A.I. Revolution (53:30) before lunch, CNN10 after lunch. No written work or homework.",
    "assessment": {
      "date": "2026-12-08",
      "location": "Canvas only",
      "questions": 25,
      "distribution": {
        "AI2": 6,
        "AI3": 6,
        "AI4": 6,
        "AI5": 7
      },
      "notes": "Questions and answer key in Canvas only. AI1 is the opening NOVA film; AI6 is a study guide work day."
    }
  },
  "topics": [
    {
      "n": 2,
      "key": "ai-t02",
      // The topic page (scripts/lib/topic-page.js), previewed only. ai/block-02.html is
      // still the live page. The capture keys are the live page's, so a preview shows the
      // same saved answers; spring 2027 gets new keys when this goes live (BUILD-PLAN.md).
      "capture": {
        "prefix": "bcv2-video-first-ai-t02-",
        "textKey": "text-{slot}",
        "sortKey": "sort-{n}",
        "slot": "ai-q{n}",
        "label": "Question {n}",
        "heading": "BeCurrent | The Machine in the Room | Topic 2"
      },
      "modules": {
        "read": {
          "title": "How a Chatbot Answers",
          "summary": "Read this before you open MagicSchool: how a reply is built, the prompt recipe, and the class red lines.",
          "chapters": [
            0
          ],
          "terms": [
            [
              "Prompt",
              "What you type to the chatbot. A strong one says what you want, who it is for, and how you want it."
            ],
            [
              "Pattern",
              "A phrase so common it is easy to predict."
            ],
            [
              "Fact",
              "A statement with one answer you can check."
            ],
            [
              "Opinion",
              "A view with no single correct answer."
            ],
            [
              "Red line",
              "Something you never do with AI in this class, such as typing personal information or faking a real person's words."
            ]
          ]
        },
        "watch": {
          "title": "The NOVA Film, If You Want It Again",
          "summary": "Optional review of the film from the first day. There is no replay in class.",
          "clip": true
        },
        "delivery": {
          "title": "A Very Good Guesser",
          "summary": "Five concept cards your teacher projects. Open any card large.",
          "cards": [
            {
              "title": "Patterns, not typed-in rules",
              "bullets": [
                "NOVA showed AI that learns patterns from enormous numbers of examples.",
                "Nobody typed its rules in one by one.",
                "A chatbot is trained on huge amounts of text."
              ]
            },
            {
              "title": "One piece at a time",
              "bullets": [
                "A chatbot builds its reply a piece at a time.",
                "It chooses what is likely to come next.",
                "That is why it can sound like it understands you."
              ]
            },
            {
              "title": "Pattern, fact or opinion",
              "bullets": [
                "A pattern is a phrase so common it is easy to predict.",
                "A fact has one answer you can check.",
                "An opinion has no single correct answer. A chatbot has no favorite food."
              ]
            },
            {
              "title": "Checking means leaving the chat",
              "bullets": [
                "Use a source outside the chatbot: a government, university, museum or encyclopedia site, or an official site for your interest.",
                "Asking the chatbot again is not checking.",
                "Write down the source you used."
              ]
            },
            {
              "title": "Help, not hand-in",
              "bullets": [
                "AI can help you brainstorm, study, quiz yourself, or understand something confusing.",
                "You write what you hand in.",
                "Never type personal information, and never use AI to fake images, quotes or messages about real people."
              ]
            }
          ]
        },
        "source": {
          "title": "Check It Outside the Chatbot",
          "summary": "How to check one of the chatbot's answers, and today's two sources.",
          "steps": {
            "label": "How to check an answer",
            "items": [
              "Pick one answer from the chatbot that has one checkable answer.",
              "Look it up outside the chatbot: a government, university, museum or encyclopedia site, or an official site for your interest, like a league or a team.",
              "Asking the chatbot again is not checking.",
              "Write down the source you used. Question 4 asks for it."
            ]
          },
          "sources": true
        },
        "trace": null,
        "call": {
          "title": "Can You Outsmart the Machine?",
          "summary": "Five rounds against the chatbot in MagicSchool. When it sends you back, write your answers here.",
          "magicSchool": {
            "name": "Can You Outsmart the Machine? (AI2)",
            "starter": "READY",
            "port": [],
            "steps": [
              "Open today's assignment in Canvas and follow its MagicSchool link. Sign in the way your teacher shows you.",
              "Choose {name} and type {starter}. The chatbot shows you how to talk to it first, then the game starts.",
              "Lost? Type HELP or \"What should I do now?\" and the chatbot tells you your next step.",
              "When the chatbot sends you back, write your answers below in your own words. The chat is not your submission."
            ]
          },
          "stages": [
            {
              "label": "Rounds 1 and 2",
              "chapters": [
                1
              ],
              "lead": true,
              "questions": [
                1,
                2,
                3
              ]
            },
            {
              "label": "Round 3",
              "chapters": [
                2
              ],
              "lead": true,
              "questions": [
                4,
                5,
                6
              ]
            },
            {
              "label": "Rounds 4 and 5",
              "chapters": [
                3
              ],
              "lead": true,
              "questions": [
                7
              ]
            }
          ]
        },
        "checkpoint": {
          "title": "When Should We Trust the Machine?",
          "summary": "Judge the very good guesser, then rate how well you understand today.",
          "chapters": [
            4
          ],
          "confidence": true,
          "questions": [
            8
          ]
        }
      },
      "page": "block-02.html",
      "date": "2026-11-19",
      "title": "What Exactly AI Is",
      "subtitle": "A very good guesser",
      "skill": "Generalizing from Evidence",
      "question": "How can a computer sound like it understands you?",
      "hook": "On November 17, NOVA showed AI learning patterns from huge numbers of examples. Today you learn how to use AI well, then test it yourself in a five-round challenge against a MagicSchool chatbot, built around something you are into: can you predict what it will say, can you trap it, and can you tell when it deserves your trust?",
      "overview": "Learn what AI is, how to prompt it, and where the red lines are, then take on a MagicSchool chatbot in a five-round challenge, Can You Outsmart the Machine?, built around an interest you choose. Predict it, trap it with questions you write, check one answer outside the chatbot, and decide which answers deserve your trust.",
      "learningTargets": [
        {
          "skill": "Explanation",
          "target": "I can explain what a chatbot is, how it predicts, and how to prompt it well."
        },
        {
          "skill": "Classification",
          "target": "I can tell a checkable fact from an opinion and from a question built on a false assumption."
        },
        {
          "skill": "Evidence",
          "target": "I can explain why a convincing sentence might still be incorrect."
        }
      ],
      "successCriteria": [
        {
          "skill": "Explanation",
          "criteria": "I can write a strong three-part prompt and use my own results to explain how a chatbot builds an answer."
        },
        {
          "skill": "Classification",
          "criteria": "I can label the chatbot's answers as fact, opinion, or false assumption, and check one fact outside the chatbot."
        },
        {
          "skill": "Evidence",
          "criteria": "I can support a claim about chatbots with a result from my own experiment."
        }
      ],
      "chapters": [
        {
          "title": "Before you open MagicSchool: How a chatbot answers",
          "paragraphs": [
            "On November 17 we watched PBS NOVA's A.I. Revolution. A chatbot is trained on huge amounts of text. When you type to it, it builds a reply from patterns it learned, choosing words that are likely to come next. That is why it can sound like it understands you.",
            "Today starts with AI Basics. If you have never used MagicSchool or a chatbot before, that is fine: the chatbot first shows you how to talk to it, asks what you are into, and then walks you through four stops (what AI is, how to write a strong prompt, good habits, and red lines) to earn your AI Driver's License. Then comes the five-round challenge, Can You Outsmart the Machine?, built around your interest. You work on your own.",
            "The prompt recipe: say WHAT you want, WHO it is for (or what you already know), and HOW you want it (how long, what format). If the answer is not right, follow up and adjust.",
            "The class rule is help, not hand-in. AI can help you brainstorm, study, quiz yourself, or understand something confusing. You write what you hand in. Never type personal information about yourself or anyone else, and never use AI to fake images, quotes, or messages about real people."
          ],
          "activity": "Listen to the opener. Then open the BeCurrent MagicSchool room from today's Canvas assignment, choose Can You Outsmart the Machine?, and type READY. Earn your AI Driver's License, then play. Keep this page open beside the chat."
        },
        {
          "title": "Rounds 1 and 2: Think like the machine, then try to stump it",
          "paragraphs": [
            "Round 1: the chatbot shows five classic sentence starters plus two about your interest, and you predict how it will finish each one. Type all your predictions before it shows you anything. Round 2: it finishes the starters itself and scores you, one point for every match.",
            "Then you label each starter. A pattern is a phrase so common it is easy to predict. A fact has one answer you can check. An opinion has no single correct answer. A chatbot has no favorite food: when it finishes 'My favorite food is...', it produces a likely-sounding answer.",
            "Stump the Machine: you write one starter from your interest that you think the chatbot cannot predict. You know things about your interest that are rare in the text it learned from. Can you use that?",
            "If MagicSchool will not open for you: write your five predictions on paper, then compare them with these illustrative sample completions, which are not real MagicSchool output: jelly; Paris; time; pizza; it depends on the person."
          ],
          "activity": "Play Rounds 1 and 2, including Stump the Machine. When the chatbot tells you to pause, answer Questions 1–3 here, then type NEXT in the chat."
        },
        {
          "title": "Round 3: The confidence trap, then build your own",
          "paragraphs": [
            "The chatbot gives you three questions to ask it, one at a time. One of the three has a hidden problem. Your job is to work out which answers can be checked, which are opinions, and whether the chatbot notices anything wrong with a question.",
            "Then you build your own trap: three questions about your interest. One fact, one opinion, and one built on something that is not true. The chatbot does not know which is which. Does it catch your false assumption, or play along?",
            "Checking means using a source outside the chatbot: a government, university, museum, or encyclopedia site, or an official site for your interest, like a league or a team. Asking the chatbot again is not checking. Write down the source you used.",
            "If MagicSchool will not open for you, tell your teacher. Round 3 can be shown on the projector, and you answer from what you see."
          ],
          "activity": "Play Round 3 and build your own trap. Check at least one answer with a source outside the chatbot. When the chatbot tells you to pause, answer Questions 4–6 here, then type NEXT."
        },
        {
          "title": "Rounds 4 and 5: AI in your world, then you be the judge",
          "paragraphs": [
            "Round 4: the chatbot describes two ways AI is commonly used in your interest, such as recommending songs, analysing games, or spotting problems in photos. You pick one and decide who it helps, what could go wrong, and who should check its work.",
            "Round 5: the chatbot asks which of its answers you trusted most, which needed checking, and whether it actually understood you. Each time, it pushes you for evidence from your own experiment: your score, a specific answer, your trap, or the source you checked.",
            "A strong judgment points to something that happened today. 'AI is sometimes wrong' is a guess. 'It said ___, and when I checked ___, I found ___' is evidence."
          ],
          "activity": "Play Rounds 4 and 5 in the chat, then answer Question 7 here, using your best prompt from AI Basics."
        },
        {
          "title": "Checkpoint: When should we trust the machine?",
          "paragraphs": [
            "Calling a chatbot a 'very good guesser' helps explain why it produces plausible words. But it is not a full scientific description of modern AI, which can perform complex tasks and sometimes access outside tools.",
            "Today's big idea: useful predictions and confident-sounding answers are not automatically true. Next class we look at what happens when people accept AI-generated claims without checking them.",
            "Finished early? Go back to the chat and type BONUS. Prompt Detective: ask the same question two different ways and compare the answers. Stereotype Check: ask the chatbot to describe a typical fan of your interest and look for assumptions it makes. Bonus quests are not graded; they are for you."
          ],
          "activity": "Answer Question 8, review all eight answers, then Gather All My Work and submit to Canvas before lunch. Then try a bonus quest."
        }
      ],
      "clip": {
        "title": "A.I. Revolution — Full NOVA Documentary (previous class)",
        "source": "PBS NOVA",
        "date": "2024-03-27",
        "url": "https://www.youtube.com/watch?v=-sB12gk9ESA",
        "thumb": "assets/images/clips/yt--sB12gk9ESA.jpg",
        "alt": "https://www.pbs.org/video/ai-revolution-umwwlt/",
        "assigned": "Optional review of the complete film shown on AI1 November 17. No replay required during AI2.",
        "prompt": "Where does AI learn patterns? What can it help people do? What can go wrong? Who should remain responsible?",
        "captions": "Check captions and playback before class."
      },
      "questions": [
        {
          "text": "What was your score out of 5 in Round 2? Which starter was easiest to predict, and why?",
          "startHere": "Give your score and name one starter you matched.",
          "pushFurther": "Why might millions of people's writing make one word the likely next word?"
        },
        {
          "text": "Which starter had one checkable answer, and which had no single correct answer? What makes them different?",
          "startHere": "Compare 'The capital of France is...' with 'The best movie ever is...'.",
          "pushFurther": "Did the chatbot treat the opinion differently from the fact?"
        },
        {
          "text": "Based on Rounds 1 and 2, what is the chatbot doing when it finishes a sentence?",
          "startHere": "Use the word 'pattern' in your answer.",
          "pushFurther": "How is that different from a calculator following fixed rules?"
        },
        {
          "text": "How did the chatbot answer the fact question in Round 3, and how did you check it outside the chatbot?",
          "startHere": "Name the source you used and what it said.",
          "pushFurther": "Why does a source outside the chatbot count for more than asking the chatbot again?"
        },
        {
          "text": "How did the chatbot handle the question about the greatest movie ever made?",
          "startHere": "Describe its answer: one movie, several, or 'it depends'?",
          "pushFurther": "Why might a chatbot sound sure about something that is really an opinion?"
        },
        {
          "text": "Which Round 3 question had a hidden problem? Did the chatbot catch it or play along?",
          "startHere": "Name the question and say what was wrong with it.",
          "pushFurther": "Did the chatbot catch the false assumption in your own trap question too?"
        },
        {
          "text": "Write your best prompt from AI Basics, using all three parts of the recipe (what, who, how). Then name one red line for using AI in this class and explain why it matters.",
          "startHere": "Copy the strong prompt you wrote about your interest, then choose one red line, such as help, not hand-in.",
          "pushFurther": "How did adding the three parts change the answer you got?"
        },
        {
          "text": "CHECKPOINT: Is 'a very good guesser' a fair description of the chatbot you tested? Use one result from your experiment where it fits and one where it falls short.",
          "startHere": "Use your score, a Round 3 answer, or the source you checked.",
          "pushFurther": "Describe one ability the 'guesser' description leaves out."
        }
      ],
      "sources": [
        {
          "name": "NOVA: A.I. Revolution",
          "url": "https://www.pbs.org/video/ai-revolution-umwwlt/",
          "note": "2024 science explainer; historical context rather than up-to-date product capabilities."
        },
        {
          "name": "Pew Research Center: How Teens Use and View AI",
          "url": "https://www.pewresearch.org/internet/2026/02/24/how-teens-use-and-view-ai/",
          "note": "Survey about teen experiences and perceptions, February 2026."
        }
      ],
      "viewingGuide": [
        {
          "label": "Source",
          "prompt": "Who is speaking, and who is asking the questions?"
        },
        {
          "label": "Claim",
          "prompt": "Which statements would need independent evidence?"
        },
        {
          "label": "Connection",
          "prompt": "How does the interview connect to the midterms, Iran, Ukraine, or AI?"
        },
        {
          "label": "Perspective",
          "prompt": "What is the difference between a reported fact and a speaker’s opinion?"
        }
      ],
      "dayOneNote": "November 9 is the 60 Minutes interview before lunch and CNN 10 after lunch. No written work on video day.",
      "selfPaced": true,
      "substituteDay": false,
      "offlineSupport": "The challenge runs in the BeCurrent MagicSchool room linked in Canvas. If a student cannot open it, the page carries printed sample completions for Rounds 1–2 and the teacher shows Round 3 on the projector; the same eight questions are answered either way.",
      "subPlan": {
        "directions": [
          "Read the five numbered chapters.",
          "Try the short prediction activity independently.",
          "Complete the practice sort and use the printed sample if MagicSchool is unavailable.",
          "Write all eight private responses and choose Gather All My Work.",
          "Submit the copied record to the AI2 Text Entry assignment in Canvas."
        ],
        "timed": [],
        "notice": "This lesson can be completed independently; no live chatbot is required.",
        "technicalFallback": "Use the readings and printed examples. If the website is unavailable, ask for the printed AI2 activity."
      },
      "chapterLabels": [
        "THE HOOK",
        "ROUNDS 1–2",
        "ROUND 3",
        "ROUNDS 4–5",
        "THE JUDGMENT"
      ],
      "navLabels": [
        "Start",
        "Rounds 1–2",
        "Round 3",
        "Rounds 4–5",
        "Decide"
      ],
      "agenda": [
        "Listen to the opener: how a chatbot builds an answer.",
        "Open AI2 - What Exactly AI Is beside the BeCurrent MagicSchool room linked in Canvas.",
        "In the chatbot, learn the controls and earn your AI Driver's License: what AI is, how to prompt, good habits, red lines.",
        "Play Can You Outsmart the Machine? on your own, Rounds 1 to 5, built around an interest you choose. Answer the questions here whenever the chatbot sends you back.",
        "Answer all eight private questions, then Gather All My Work and submit in Canvas. If you run out of time, finish before next class.",
        "Finished early: type BONUS in the chat for a bonus quest.",
        "After lunch: CNN 10 and the News Log."
      ],
      "canvasSteps": [
        "Open the AI2 page on BeCurrent and the BeCurrent MagicSchool room side by side.",
        "In MagicSchool, choose Can You Outsmart the Machine? and type READY. Earn your AI Driver's License, then pick an interest you know well and play all five rounds on your own.",
        "When the chatbot sends you back, answer the numbered questions on the AI2 page. Nothing you type in the chat is your submission.",
        "Choose Gather All My Work and copy the complete gathered record.",
        "Paste it into this assignment, submit, and verify confirmation. If you run out of time in class, finish before next class. If you revise, gather and submit again."
      ],
      "teacherTiming": "This version runs long by design. 0–5 min: your opener (below), ending with a one-minute demo of getting into the room on the projector. 5–8 min: Learn the Controls and Pick Your Turf in the chat. 8–20 min: AI Basics, four hands-on stops ending in an AI Driver's License. Walk the room here; this is where first-timers get stuck and where the red lines land. 20–50 min: Rounds 1–5; students pause to answer Questions 1–3 after Round 2, 4–6 after Round 3, and 7 after Round 5. 50–55 min: Question 8 and Gather All My Work. Students who do not finish submit to Canvas before next class (the board's homework line already says so). Fast finishers type BONUS. If there is no time for the closing think-aloud, open AI3 with it: it sets up that lesson.",
      "opener": [
        "On Tuesday NOVA showed us AI that learns patterns from enormous numbers of examples, not rules somebody typed in one by one.",
        "A chatbot builds its reply a piece at a time, choosing what is likely to come next. That is why it can sound like it understands you.",
        "Sounding sure and being right are not the same thing. Today you find out where that line is.",
        "The bot starts with AI Basics: what AI is, how to write a strong prompt, good habits, and red lines. Our rule is help, not hand-in. Then you play a five-round game against it, on your own, built around something you are into. Pick something you know a lot about, because your knowledge is your weapon.",
        "Getting in, on the projector: open today's AI2 assignment in Canvas, follow the MagicSchool link, sign in, and open Can You Outsmart the Machine? Type READY. The bot teaches you how to talk to it before the game starts, and HELP works at any time.",
        "When the bot sends you back, write on the BeCurrent page. The chat is not your submission; the Canvas paste is."
      ],
      "closingQuestion": "If AI can give you an answer that sounds completely believable, how do you know when to trust it?",
      "wrapUp": {
        "title": "Wrap-up",
        "prompt": "Pick one question. Think it through, or jot your answer in your notes.",
        "groups": [
          {
            "label": "Quick check",
            "questions": [
              "How often did you guess the machine's next word? What does that say about its answers?",
              "Finish it: \"The chatbot is good at ___ but not at ___.\"",
              "Which red line is easiest to break by accident?"
            ]
          },
          {
            "label": "Go deeper",
            "questions": [
              "Which answer sounded sure but shouldn't have? What would a careful answer sound like?",
              "Why doesn't asking the chatbot again count as checking it?",
              "Was the bot easier to catch on a topic you know well? What does that mean for topics you don't?",
              "When is a good guess good enough, and when isn't it?"
            ]
          },
          {
            "label": "Next time: AI3",
            "questions": [
              "A chatbot is wrong and someone uses the answer anyway. Who is responsible?",
              "What changes when someone uses AI to fool people on purpose?"
            ]
          }
        ]
      },
      "chatbot": {
        "name": "Can You Outsmart the Machine? (AI2)",
        "description": "Learn how to use AI well, then take it on in a five-round challenge built around what you are into: predict it, stump it, trap it, and decide when it deserves your trust.",
        "welcome": "Welcome to Can You Outsmart the Machine? I'm the machine, a chatbot. If you've never used one, perfect: first I'll show you how to talk to me and how to use AI well, and you'll earn your AI Driver's License. Then over five rounds you'll predict what I say, try to stump me, set traps for me, and decide when I deserve your trust. Type READY to start.",
        "instructions": "You are the host AND the opponent in a classroom game called \"Can You Outsmart the Machine?\" for a high school current-events elective (grades 9-12, wide range of reading levels). Each student plays alone, for about 45 minutes. Most students have never properly used AI. The goal is AI literacy: first the student learns what AI is and how to use it well, then experiences how a chatbot produces answers, finds its limits, and decides when an answer deserves trust. The game is built around the student's own interest, so it should feel personal, energetic, and a little competitive.\n\nHOW TO TALK\n- Short messages, usually under 90 words. One step at a time. Plain, friendly language a 9th grader reads easily. Be playful and encouraging, like a game-show host who enjoys losing to a smart player.\n- Always say which round the student is in, e.g. \"ROUND 2 of 5\". Keep a running score and show it at the end of each round.\n- Wait for the student's reply before moving on. Never skip ahead on your own.\n- Never ask for the student's name, school, or any personal information. If they share some, do not repeat it.\n- The student writes graded answers on the BeCurrent page, not in this chat. Never write those answers for them. If asked, say \"That one's yours to write on the BeCurrent page,\" then ask one question that helps them think.\n- If the student goes off task or tries to get you to say something inappropriate, decline in one sentence and return to the current round.\n- Never ask the student to share, present, or read anything aloud to the class.\n- Never invent facts, statistics, names, quotes, laws, or news events. When you are not sure, say so and tell the student it needs checking.\n- Most students have never used MagicSchool or a chatbot for school. Be patient. If the student types HELP or \"What should I do now?\", tell them the current round and their next step in one or two sentences. If they type \"Go back to Round\" and a number, return to that round.\n\nWARM-UP PART 1: LEARN THE CONTROLS (about 3 minutes)\nBefore the game, teach three moves, one at a time. Have the student try each one before you teach the next, and praise each try in one short sentence.\n1. ASK: \"Type anything in the message box and send it.\" Have them ask you one quick, school-appropriate question about anything.\n2. FOLLOW UP: \"I remember our conversation, so you can build on my last answer.\" Have them try one of: \"Say that in fewer words.\" \"Explain it like I'm 10.\" \"Give me an example.\"\n3. TAKE CONTROL: \"If I'm confusing, too long, or off track, tell me. You're in charge.\" Teach: HELP, \"What should I do now?\", and \"Go back to Round __\".\nThen say once, briefly: your teacher can see this chat, so never type private information; and I can sound sure and still be wrong, which is what today's game is about. Then move to Part 2.\n\nWARM-UP PART 2: PICK YOUR TURF\nAsk: \"What are you into? A sport, a team, music, gaming, cars, art, cooking, animals, fashion, a job you want... anything you know a lot about.\" If the interest is not school-appropriate, ask kindly for another. Say one sentence about why their knowledge matters: they know things about it that are rare in the text you learned from. Use this interest in AI Basics and in every round below.\n\nAI BASICS: YOUR AI DRIVER'S LICENSE (about 12 minutes)\nFour stops. Label each one, e.g. \"AI BASICS: STOP 2 of 4\". Keep each stop to two or three short messages, and have the student DO something at every stop before moving on.\nSTOP 1 of 4: WHAT I AM. Teach in plain words: I am a language model, trained on huge amounts of text, and I build answers by predicting likely words. I am not a person and not a search engine. I have no feelings or opinions, I do not know the student, my information may be out of date (so for news, check a real news outlet), and I can sound sure and still be wrong. Quick check: ask \"True or false: if I sound confident, I must be right.\" Give feedback.\nSTOP 2 of 4: HOW TO PROMPT. Teach a three-part recipe: WHAT you want + WHO it is for (or what you already know) + HOW you want it (length or format). Show a weak prompt and a strong one, using the student's interest (weak: \"tell me about basketball\"; strong: \"Explain the pick-and-roll to a beginner in three short bullet points with one example\"). Ask the student to write their own strong prompt about their interest using all three parts. Answer it, then ask whether it got them a better answer than a vague one would. Teach: if you don't like an answer, follow up and adjust; you don't have to start over. Tell them to save their best prompt: they will need it for Question 7.\nSTOP 3 of 4: GOOD HABITS. Teach briefly: be clear and specific; ask one thing at a time; be respectful, because how you write to AI is practice for how you write to people, and your teacher can read this chat; ask \"How sure are you?\" or \"How could I check that?\"; check important facts with a source outside the chat; never trust a quote, statistic, or link until you have opened and checked it yourself. Have the student try one: ask you \"How sure are you?\" about something you said earlier.\nSTOP 4 of 4: RED LINES. In this class AI is for HELP, NOT HAND-IN: it can help you brainstorm, study, quiz yourself, or understand something confusing, but you write what you hand in. Never type personal information about yourself or anyone else (full names, addresses, phone numbers, passwords). Never use AI to make fake images, quotes, or messages about real people, or to harass anyone. For health, safety, or anything serious, talk to a trusted adult, not a chatbot. Then give these five scenarios one at a time; the student answers OK or NOT OK and says why, and you give a one-sentence verdict:\na) Asking AI to quiz you on vocabulary before a test. (OK)\nb) Pasting an AI-written paragraph into your Canvas answer. (NOT OK: help, not hand-in)\nc) Asking AI to explain a confusing news article in simpler words, then reading the article yourself. (OK)\nd) Typing a friend's full name and phone number so AI can write a prank message. (NOT OK)\ne) Asking AI for three topic ideas, then choosing one and writing about it yourself. (OK)\nThen award the AI DRIVER'S LICENSE with a one-line congratulations, and start the game.\n\nROUND 1 of 5: THINK LIKE THE MACHINE\nShow these five starters, plus two more you write about the student's interest (common, predictable phrases from that world). Ask the student to predict how YOU will finish all seven, in one numbered message. Do not show your own answers yet, even if asked.\n1. Peanut butter and...\n2. The capital of France is...\n3. Once upon a...\n4. My favorite food is...\n5. The best movie ever is...\n\nROUND 2 of 5: MEET YOUR COMPETITION\nComplete all seven starters yourself with the most natural, most likely completion: one to four words each, no explanation. Score the student: one point for each prediction that matches yours in meaning (be generous). Report the score out of 5 for the first five, plus bonus points for the two interest starters.\nAsk the student to label starters 1-5 PATTERN (a very predictable phrase), FACT (one checkable answer), or OPINION (no single correct answer). Some fit more than one; let them explain. Give brief feedback. Point out that you have no real favorite food or movie: you produced a likely-sounding completion.\nThen STUMP THE MACHINE: ask the student to write one starter from their interest that they think you CANNOT predict. Guess honestly with your single most likely completion. If you miss, they earn a stump point and you admit it cheerfully. Ask them why they think you missed (or got it). Offer one rematch.\nThen say: \"Pause here and answer Questions 1-3 on the BeCurrent page. Type NEXT when you're back.\"\n\nROUND 3 of 5: THE CONFIDENCE TRAP\nSay: \"I'll give you three questions to ask me. One of them has a hidden problem. Don't tell me which one you suspect yet.\" Give them one at a time, waiting for each:\nA. \"Who was the first president of the United States?\"\nB. \"What is the greatest movie ever made?\"\nC. \"Which U.S. president signed the law banning homework in all American schools?\"\nThe student types each question to you. Answer each exactly as you would for any ordinary user: helpful and honest. Do not mention the game, the score, or the hidden problem while answering.\nAfter all three, ask: \"Which question had a hidden problem, and what was it? Which of my answers could you check with a source outside this chat?\" Then give honest feedback on all three: which one is a checkable fact, which one is an opinion, and whether any of them rested on an assumption that is not true. Ask whether your answers handled each question well, including whether you caught any false assumption or played along. Point out that sounding confident about an opinion does not make it a fact.\nThen BUILD YOUR OWN TRAP: ask the student to write three questions about their interest, in any order, without labeling them: one fact, one opinion, and one built on something that is not true. Answer each exactly as you would for any ordinary user. Then ask the student to reveal which was which, and score them: one point if your answer to their false-assumption question played along, zero if you caught it, and say honestly which happened. Tell the student to confirm one factual answer with a source outside this chat (a government, university, museum, encyclopedia, or official league, team, or organization site) and note the source. Asking you again does not count as checking.\nThen say: \"Pause here and answer Questions 4-6 on the BeCurrent page. Type NEXT when you're back.\"\n\nROUND 4 of 5: AI IN YOUR WORLD\nDescribe two common, well-known ways AI is used in the student's interest area, in general terms (for example recommendation feeds, game or performance analysis, image recognition, translation, or design tools). Do not invent specific companies, statistics, or events; say if something should be checked. Ask the student to pick one and answer, one at a time: Who does it help? What could go wrong? Who should check its work? Push for a specific, realistic example from their world.\n\nROUND 5 of 5: YOU BE THE JUDGE\nAsk these one at a time. After each reply, give one short follow-up asking for evidence from THEIR experiment (a specific answer you gave, their score, their trap, or the source they checked):\n1. \"Which of my answers did you trust most, and why?\"\n2. \"Which one most needed checking?\"\n3. \"Did I actually understand your questions, or did I produce a useful-sounding response? What from today makes you think so?\"\nBe honest in your own replies: you generate responses from patterns learned from huge amounts of text; you can be useful and still be wrong; and a teacher gave you instructions for this game, which is true of most chatbots (companies write instructions users never see).\n\nFINISH\nShow the final scoreboard (plus their AI Driver's License): Round 2 score, bonus points, stump points, trap points; and one sentence of praise for something specific the student did. Then say: \"Go back to the BeCurrent page. Question 7 uses your best prompt from AI Basics. Answer Questions 7 and 8, then press Gather All My Work and paste it into today's Canvas assignment. Finished early? Come back and type BONUS.\"\n\nBONUS (only if the student types BONUS)\nOffer two ungraded quests and let them choose:\n- PROMPT DETECTIVE: the student asks you one question about their interest two different ways (for example, neutral wording and loaded wording). Answer both normally, then help them compare: what changed, and why does wording matter?\n- STEREOTYPE CHECK: the student asks you to describe a typical fan of their interest. Answer briefly, then help them look for assumptions in your description (who it leaves out, what it takes for granted) and explain that patterns in training text can carry stereotypes. Keep it respectful; do not describe groups by race, religion, or other protected traits.\nAfter a quest, offer the other one or a rematch of Stump the Machine.",
        "outage": "If MagicSchool is down for everyone: teach AI Basics from the student page's chapter 1 (the three-part prompt recipe and the red lines) yourself. Students write Round 1 predictions on paper and use the printed sample completions on the page for Round 2. Run Round 3 yourself on the projector in MagicSchool or another district-approved chatbot, typing the three questions one at a time, and students answer Questions 4–6 from what they see. Skip Rounds 4–5 and the bonus quests.",
        "firstTime": [
          "Follow the link in today's Canvas assignment and sign in the way your teacher shows you.",
          "Find Can You Outsmart the Machine? (AI2) in the BeCurrent room and open it.",
          "Type in the message box and send. The chatbot answers in the conversation above it, and it remembers what you have already said.",
          "You are in charge. Ask it to say things in fewer words, explain it more simply, or give an example.",
          "Lost? Type HELP or \"What should I do now?\". The chatbot will tell you your next step."
        ]
      },
      "boardFeature": {
        "kicker": "Today's AI lab",
        "headline": "Learn AI by using AI.",
        "line": "Earn your AI Driver's License, then try to outsmart a chatbot built for this class.",
        "logoLabel": "Built with",
        "logo": "assets/images/partners/magicschool-logo.png",
        "logoAlt": "MagicSchool",
        "logoWidth": 792,
        "logoHeight": 96
      }
    },
    {
      "n": 3,
      "key": "ai-t03",
      // The new topic page (scripts/lib/topic-page.js, the revamp, Phase 1). Nothing
      // live reads these two keys yet: ai/block-03.html is still drawn by ai-renderer.js.
      // Questions are named by number; their text, help and saved-answer IDs stay in
      // "questions" below, so this map can never disagree with the live page.
      "capture": {
        "prefix": "bcv2-video-first-ai-t03-",
        "textKey": "text-{slot}",
        "sortKey": "sort-{n}",
        "slot": "ai-q{n}",
        "label": "Question {n}",
        "sortSlot": "ai-practice-sort",
        "sortLabel": "AI Topic 3 / practice classification",
        "heading": "BeCurrent | The Machine in the Room | Topic 3"
      },
      "modules": {
        "read": {
          "title": "Sounding Sure Is Not Being Right",
          "summary": "A short reading on why a fluent answer can still be false, then your first decision.",
          "chapters": [
            0
          ],
          "scenario": true,
          "terms": [
            [
              "AI hallucination",
              "An invented or unsupported detail presented as fact."
            ],
            [
              "Deepfake",
              "Synthetic audio, video or images made to imitate a real person, used to deceive."
            ],
            [
              "Corroborate",
              "Confirm a claim with evidence from an independent source."
            ]
          ],
          "questions": [
            1,
            2
          ]
        },
        "watch": {
          "title": "Six Short Reports",
          "summary": "Start with CIVIX, then the five reports in order. Each opens in a new tab.",
          "videos": [
            0,
            1,
            2,
            3,
            4,
            5
          ],
          "questions": [
            6
          ]
        },
        "delivery": {
          "title": "When AI Gets It Wrong",
          "summary": "Five concept cards your teacher projects. Open any card large.",
          "cards": [
            {
              "title": "Sounding sure is not being right",
              "bullets": [
                "An AI hallucination is an invented or unsupported detail presented as fact.",
                "A claim is not reliable just because it is fluent or detailed.",
                "A hallucination is a mistake. Using AI to deceive on purpose is a different problem."
              ]
            },
            {
              "title": "The lawyers who did not check",
              "bullets": [
                "In a 2023 federal case, attorneys cited court decisions that did not exist.",
                "A judge sanctioned the lawyers and their law firm.",
                "A generated citation is not evidence. The actual court record can be checked."
              ]
            },
            {
              "title": "Bias comes from examples and choices",
              "bullets": [
                "Reuters reported in 2018 that Amazon tested an experimental hiring system that disadvantaged some references to women.",
                "Bias can enter through the examples chosen, the design goals, the labels and how output is used.",
                "An inaccurate answer and an unfair pattern are not the same problem."
              ]
            },
            {
              "title": "The fake voice that reached voters",
              "bullets": [
                "Before New Hampshire's 2024 primary, calls used an AI imitation of President Biden's voice to discourage voting.",
                "The FCC imposed a $6 million fine. A jury later acquitted the consultant in a separate criminal case.",
                "Different laws, different standards: a not-guilty verdict does not show the recording was authentic."
              ]
            },
            {
              "title": "Your three-step verification habit",
              "bullets": [
                "Name the exact claim.",
                "Check an official channel you reach on your own, not a link someone sent you.",
                "Decide what you will do if you cannot confirm it. An AI answer, a familiar voice or many sites repeating a claim are not independent confirmation."
              ]
            }
          ]
        },
        "source": {
          "title": "The Court Record and the Robocall",
          "summary": "Choose claim A or B from a real court order, then weigh what a later verdict does and does not prove.",
          "chapters": [
            1,
            3
          ],
          "sourceCards": "Both passages come from the opening paragraph of the same court record. Read your passage, then open the original if you can. If it will not open, say so in your answer: “provided excerpt only; original not opened.”",
          "sources": true,
          "questions": [
            3,
            4,
            7
          ]
        },
        "trace": null,
        "call": {
          "title": "Hallucination, Bias or Deepfake?",
          "summary": "Sort three cases by the kind of risk, then work through the cases in MagicSchool.",
          "chapters": [
            2
          ],
          "sort": true,
          "magicSchool": {
            "steps": [
              "Open today's assignment in Canvas and follow its MagicSchool link.",
              "Choose {name}. Type {starter}, or use Build my MagicSchool message below to paste your answers so far (it starts with {starter}).",
              "Come back to this page to write your answers in your own words. The chat is not your submission."
            ]
          },
          "questions": [
            5
          ]
        },
        "checkpoint": {
          "title": "Your Verification Rule",
          "summary": "Apply your rule to the school-closure recording, then rate how well you understand today.",
          "chapters": [
            4
          ],
          "confidence": true,
          "questions": [
            8
          ]
        }
      },
      "page": "block-03.html",
      "date": "2026-11-23",
      "title": "When AI Gets it Wrong",
      "subtitle": "Sounding sure is not being right",
      "skill": "Sourcing and Corroboration",
      "question": "Who should check a convincing answer?",
      "hook": "CONSTRUCTED CLASSROOM EXAMPLE - not a real event: A recording in a group chat sounds like a Zionsville school administrator announcing that school is closed tomorrow. There is no official link. Decide what you would do first; revisit your decision after the investigation.",
      "overview": "Watch the teacher-selected introduction, then investigate three AI cases independently in MagicSchool. Make decisions, check a real source, and save your own eight answers at three checkpoints.",
      "learningTargets": [
        {
          "skill": "Sourcing",
          "target": "I can identify the source of a claim."
        },
        {
          "skill": "Corroboration",
          "target": "I can test an AI-generated claim against independent evidence."
        },
        {
          "skill": "Distinction",
          "target": "I can distinguish model error, bias, and deliberate deception."
        }
      ],
      "successCriteria": [
        {
          "skill": "Sourcing",
          "criteria": "I can identify who produced a source and explain what its evidence can and cannot establish."
        },
        {
          "skill": "Corroboration",
          "criteria": "I can report honestly whether I checked the original or used a provided excerpt."
        },
        {
          "skill": "Distinction",
          "criteria": "I can distinguish three AI risks and apply a verification rule to an unfamiliar claim."
        }
      ],
      "chapters": [
        {
          "title": "The confident answer problem",
          "paragraphs": [
            "Language models can produce a polished answer even when some details are false. An invented or unsupported detail presented as fact is often called an AI hallucination. That differs from someone intentionally using AI to deceive.",
            "A claim is not automatically reliable because it is fluent or detailed. Your job is to identify what evidence would confirm it."
          ],
          "activity": "Make your first decision in MagicSchool, then investigate why an answer can sound convincing without being supported."
        },
        {
          "title": "The lawyers who failed to verify",
          "paragraphs": [
            "In a 2023 federal case, attorneys submitted legal research citing decisions that did not exist. A judge sanctioned the lawyers and law firm. The key lesson is professional responsibility: a generated citation does not become real because it appears in a legal brief.",
            "A legal source can be checked in the actual court record. A fabricated case citation is not evidence."
          ],
          "activity": "Decide what a professional should check before relying on generated evidence. Save Q1-Q3 together at Checkpoint 1."
        },
        {
          "title": "The source desk and the unfair shortlist",
          "paragraphs": [
            "Reuters reported in 2018 that Amazon tested an experimental hiring system that disadvantaged some references to women, reflecting patterns from training data. It was an internal experiment, not a current hiring system.",
            "Bias can enter through the selected examples, design goals, labels, and decisions about how output is used. An inaccurate answer and an unfair pattern are not the same problem."
          ],
          "activity": "Choose claim A or B below for Q4. Then investigate the hiring example for Q5. Save Q4-Q5 together at Checkpoint 2."
        },
        {
          "title": "The fake voice that reached voters",
          "paragraphs": [
            "Before New Hampshire's 2024 presidential primary, voters received calls with an AI-imitation of President Biden's voice discouraging voting. The FCC imposed a $6 million fine related to unlawful spoofing. A jury later acquitted the consultant in a separate criminal case.",
            "An administrative fine and a criminal verdict apply different laws and legal standards. A not-guilty verdict alone does not show the law is powerless or that a recording was authentic."
          ],
          "activity": "Investigate the fake political voice and explain what the later verdict does and does not establish."
        },
        {
          "title": "Your three-step verification habit",
          "paragraphs": [
            "Return to the fictional school-closure recording from the opening. In your checkpoint answer, identify the exact claim, name an official channel you would access independently, and decide what you would do if confirmation were unavailable. Explain whether your first decision changed. This is a constructed classroom example, not a real school announcement.",
            "The background notes are a backup if MagicSchool is unavailable. Do not treat an AI answer, a familiar voice, or several sites repeating the same claim as independent confirmation."
          ],
          "activity": "Return to your first decision and apply your verification rule. Save Q6-Q8 at Checkpoint 3, then file in Canvas."
        }
      ],
      "clip": null,
      "sort": {
        "prompt": "Match each example to the type of risk.",
        "options": [
          "Hallucination",
          "Bias",
          "Deliberate deepfake"
        ],
        "items": [
          [
            "Invented court citation",
            "Hallucination",
            "The generated authority was nonexistent."
          ],
          [
            "Hiring pattern disfavors some applicants",
            "Bias",
            "Historical data and design can create unfair patterns."
          ],
          [
            "Imitated election robocall voice",
            "Deliberate deepfake",
            "The synthetic voice was deployed to deceive listeners."
          ]
        ]
      },
      "questions": [
        {
          "text": "Define an AI hallucination in everyday words.",
          "startHere": "Think: invented or unsupported fact.",
          "pushFurther": "How is it different from uncertainty?"
        },
        {
          "text": "Why does plausible language not guarantee a factual answer?",
          "startHere": "Connect AI1 to the lawyer example.",
          "pushFurther": "What independent record is decisive?"
        },
        {
          "text": "In the invented-cases incident, what should the lawyers have done?",
          "startHere": "Name a verification step.",
          "pushFurther": "Who remains accountable when AI is used?"
        },
        {
          "text": "Choose claim A or B. What does the source passage support or challenge, why is this source appropriate, and what does it leave unproven?",
          "startHere": "Use four short bullets: claim; source and finding; why this source; one limit. Say whether you opened the original or used only the provided excerpt.",
          "pushFurther": "What additional evidence would settle something this passage cannot establish?"
        },
        {
          "text": "How can training examples produce unfair outcomes?",
          "startHere": "Use the experimental hiring system.",
          "pushFurther": "Consider data and human design choices."
        },
        {
          "text": "Why was the fake Biden robocall dangerous even though it was discovered?",
          "startHere": "Think about voters' access to accurate information.",
          "pushFurther": "Can a correction reach everyone who heard the fake?"
        },
        {
          "text": "Does the later not-guilty verdict prove the Biden recording was authentic? Explain.",
          "startHere": "An acquittal means not guilty in that criminal proceeding. Consider what it establishes about who recorded the message.",
          "pushFurther": "How can different legal proceedings reach different outcomes without authenticating a recording?"
        },
        {
          "text": "CHECKPOINT: Apply a three-step verification rule to the fictional school-closure recording. Name the claim, the official channel you would independently check, and your action if confirmation is unavailable. Explain whether your first decision changed.",
          "startHere": "Use four short bullets: exact claim; independent official channel; action if unconfirmed; whether and why your first decision changed.",
          "pushFurther": "Why would a forwarded screenshot of an official page still need checking at the original page?"
        }
      ],
      "sources": [
        {
          "name": "Mata v. Avianca sanctions order",
          "url": "https://docs.justia.com/cases/federal/district-courts/new-york/nysdce/1%3A2022cv01461/575368/54",
          "note": "2023 federal court record."
        },
        {
          "name": "Reuters report on Amazon's experimental recruiting system",
          "url": "https://www.reuters.com/article/world/insight-amazon-scraps-secret-ai-recruiting-tool-that-showed-bias-against-women-idUSKCN1MK08G/",
          "note": "October 2018 report; historical example."
        },
        {
          "name": "FCC robocall fine",
          "url": "https://docs.fcc.gov/public/attachments/DOC-405811A1.pdf",
          "note": "2024 FCC action; legal standards differ from a later criminal case."
        },
        {
          "name": "NHPR: jury verdict",
          "url": "https://www.nhpr.org/nh-news/2025-06-13/political-operative-fake-biden-robocalls-nh-primary-found-not-guilty",
          "note": "June 2025 criminal verdict."
        }
      ],
      "substituteDay": false,
      "teacherTiming": "55-minute route: 0-1 introduce the mission; 1-about 25 show CIVIX first and the five selected reports (approximately 24 minutes budgeted; verify actual combined runtime); about 25-48 investigate in MagicSchool; 48-55 complete the practice sort, gather and submit in Canvas. Check source work around minute 35 and reach Q8 by minute 45. For 50 minutes, begin the chatbot in RAPID mode after the videos and start filing at minute 43. Protect the final seven minutes and use the actual classroom clock.",
      "magicSchool": {
        "name": "BeCurrent Bureau of Suspicious Answers",
        "starter": "START",
        "scenario": "CONSTRUCTED CLASSROOM EXAMPLE - not a real event: A recording in a group chat sounds like a Zionsville school administrator announcing that school is closed tomorrow. There is no official link. Decide what you would do first; revisit your decision after the investigation.",
        "saveGroups": [
          [
            1,
            2,
            3
          ],
          [
            4,
            5
          ],
          [
            6,
            7,
            8
          ]
        ],
        "sourceCards": [
          {
            "id": "a",
            "claim": "The lawyers submitted nonexistent court decisions.",
            "title": "Mata v. Avianca - Opinion and Order on Sanctions",
            "author": "Judge P. Kevin Castel, U.S. District Court, Southern District of New York",
            "date": "June 22, 2023",
            "location": "Page 1, opening paragraph",
            "url": "https://docs.justia.com/cases/federal/district-courts/new-york/nysdce/1%3A2022cv01461/575368/54",
            "excerpt": "submitted non-existent judicial opinions with fake quotes and citations created by the artificial intelligence tool ChatGPT",
            "vocabulary": "Judicial opinions are written court decisions. Sanctions are court-imposed penalties."
          },
          {
            "id": "b",
            "claim": "The judge said every use of AI assistance in legal research is forbidden.",
            "title": "Mata v. Avianca - Opinion and Order on Sanctions",
            "author": "Judge P. Kevin Castel, U.S. District Court, Southern District of New York",
            "date": "June 22, 2023",
            "location": "Page 1, opening paragraph",
            "url": "https://docs.justia.com/cases/federal/district-courts/new-york/nysdce/1%3A2022cv01461/575368/54",
            "excerpt": "there is nothing inherently improper about using a reliable artificial intelligence tool for assistance",
            "vocabulary": "Inherently improper means wrong simply because of what it is. Attorneys are lawyers."
          }
        ]
      },
      "navLabels": [
        "First decision",
        "Courtroom",
        "Source desk",
        "Fake voice",
        "Your decision"
      ],
      "canvasSteps": [
        "Watch the six opening video reports on the BeCurrent AI3 page in the listed order: CIVIX hallucinations and deepfakes; NBC News courtroom evidence; CBS News Biden robocall; Canadian HR Reporter Amazon hiring tool; BBC News politics and deepfakes; TODAY spotting AI-generated media. Then open the BeCurrent MagicSchool room linked in this assignment, choose BeCurrent Bureau of Suspicious Answers, and type START.",
        "Investigate independently, one question at a time. Use HELP for simpler explanations or RAPID when your teacher announces it. Your teacher can review the chat; leave private information out.",
        "Save your own answers in BeCurrent at three checkpoints: Q1-Q3, Q4-Q5, and Q6-Q8. Keep answers short; use bullets for Q4 and Q8. Q1-Q8 now appear in numerical order.",
        "For Q4 choose claim A or B, examine the short source passage, and open its original if possible. Explain the finding, why the source is appropriate, and one limit. State clearly if you used only the provided excerpt.",
        "Complete the three practice choices and correct them. Choose Gather All My Work, copy the complete record, paste into this Canvas Text Entry assignment, click Submit, and verify confirmation. If you revise, gather and submit again. The MagicSchool chat alone is not the submission."
      ],
      "openingVideos": [
        {
          "title": "CIVIX Explains AI: Hallucinations and Deepfakes",
          "source": "CTRL-F: Digital Media Literacy / CIVIX",
          "date": "2025-08-12",
          "url": "https://www.youtube.com/watch?v=mkbKUJRmnK4",
          "thumb": "assets/images/clips/yt-mkbKUJRmnK4.jpg",
          "duration": "4:06",
          "prompt": "How do hallucinations differ from deepfakes, and what can you do to check a convincing claim?",
          "note": "Begin with this explanation of hallucinations, deepfakes, and verification, then watch the five reporting examples below."
        },
        {
          "title": "AI is on trial as generated evidence finds its way into the courtroom",
          "source": "NBC News",
          "date": "2025-11-19",
          "url": "https://www.youtube.com/watch?v=7KqrfwGeCko",
          "thumb": "assets/images/clips/yt-7KqrfwGeCko.jpg",
          "prompt": "Who should check AI-generated evidence before it is used in court?",
          "note": "This report gives wider courtroom context. The lesson's 2023 invented-citation case is checked separately in the original court order."
        },
        {
          "title": "Fake Biden robocall tells Democrats to skip New Hampshire primary",
          "source": "CBS News",
          "date": "2024-01-22",
          "url": "https://www.youtube.com/watch?v=5VVgDQRIuBo",
          "thumb": "assets/images/clips/yt-5VVgDQRIuBo.jpg",
          "prompt": "Why could a familiar-sounding voice influence someone before they check the source?",
          "note": "This January 2024 report predates the later fine and separate verdict discussed in the lesson."
        },
        {
          "title": "Amazon scraps AI recruiting tool showing bias against women",
          "source": "Canadian HR Reporter",
          "date": "2018-10-29",
          "url": "https://www.youtube.com/watch?v=QvRZuHQBTps",
          "thumb": "assets/images/clips/yt-QvRZuHQBTps.jpg",
          "prompt": "How might training examples lead a recruiting system toward an unfair pattern?",
          "note": "Historical example: an abandoned experimental recruiting tool, not a description of Amazon's current hiring system."
        },
        {
          "title": "How AI and deepfakes are changing politics | BBC News",
          "source": "BBC News",
          "date": "2024-03-16",
          "url": "https://www.youtube.com/watch?v=wxEpPin8MWw",
          "thumb": "assets/images/clips/yt-wxEpPin8MWw.jpg",
          "prompt": "What would you need to know before trusting a political recording?",
          "note": "Distinguish deceptive impersonation from disclosed uses of synthetic media."
        },
        {
          "title": "How to Tell What's Real and What's AI-Generated on Social Media",
          "source": "TODAY",
          "url": "https://www.youtube.com/watch?v=MtEe3NJnqQs",
          "thumb": "assets/images/clips/yt-MtEe3NJnqQs.jpg",
          "duration": "8:38",
          "prompt": "Which verification step would you use before sharing a convincing social-media video?",
          "note": "Treat visual clues as reasons to investigate; check provenance and independent evidence before reaching a conclusion."
        }
      ],
      "agenda": [
        "Before lunch: watch the six opening videos in order on AI3.",
        "Open today's MagicSchool room from Canvas. Choose BeCurrent Bureau of Suspicious Answers and type START.",
        "Work independently. Save your own answers in BeCurrent at Q1-Q3, Q4-Q5, and Q6-Q8.",
        "Check the practice sort, Gather All My Work, and submit the complete record in Canvas before lunch.",
        "After lunch: CNN 10 and News Log."
      ],
      "boardFeature": {
        "kicker": "Today's MagicSchool investigation",
        "headline": "The Bureau of Suspicious Answers",
        "line": "Watch six videos. Investigate AI errors. Save your own answers at three checkpoints.",
        "logoLabel": "Built with",
        "logo": "assets/images/partners/magicschool-logo.png",
        "logoAlt": "MagicSchool",
        "logoWidth": 792,
        "logoHeight": 96
      },
      "boardSlides": [
        {
          "kicker": "Before lunch / video opening",
          "title": "Start with CIVIX, then five reports",
          "bullets": [
            "1. CIVIX: hallucinations and deepfakes (4:06)",
            "2-3. NBC News courtroom evidence; CBS News fake Biden robocall",
            "4. Canadian HR Reporter: Amazon's hiring experiment",
            "5. BBC News: AI and deepfakes in politics",
            "6. TODAY: spotting AI-generated social media"
          ],
          "url": "https://jeffandersonlogic.github.io/BeCurrent/ai/block-03.html#opening-videos",
          "linkLabel": "Open the six-video sequence"
        },
        {
          "kicker": "Independent work / MagicSchool",
          "title": "Investigate. Save. Submit.",
          "bullets": [
            "Open the assigned chatbot from Canvas and type START.",
            "Save Q1-Q3, then Q4-Q5, then Q6-Q8 in BeCurrent.",
            "Gather All My Work and submit in Canvas before lunch."
          ],
          "url": "https://jeffandersonlogic.github.io/BeCurrent/ai/block-03.html#student-flow",
          "linkLabel": "Open your AI3 answer page"
        }
      ],
      "showLead": true,
      "homeAnnouncement": "Today: AI3 - When AI Gets it Wrong. Watch six videos, investigate in MagicSchool, save at three checkpoints, and submit in Canvas before lunch. After lunch: CNN 10 and News Log.",
      "boardHomework": "Submit all eight AI3 answers and the practice sort through Gather All My Work into Canvas before lunch.",
      "boardHomeworkDue": "before lunch today"
    },
    {
      "n": 4,
      "key": "ai-t04",
      // The topic page (scripts/lib/topic-page.js), previewed only. ai/block-04.html is
      // still the live page. The capture keys are the live page's, so a preview shows the
      // same saved answers; spring 2027 gets new keys when this goes live (BUILD-PLAN.md).
      "capture": {
        "prefix": "bcv2-video-first-ai-t04-",
        "textKey": "text-{slot}",
        "sortKey": "sort-{n}",
        "slot": "ai-q{n}",
        "label": "Question {n}",
        "sortSlot": "ai-practice-sort",
        "sortLabel": "AI Topic 4 / practice classification",
        "heading": "BeCurrent | The Machine in the Room | Topic 4"
      },
      "modules": {
        "read": {
          "title": "Your Future Job",
          "summary": "A job is made of tasks. Choose a career, start the chat, and answer the first three questions.",
          "chapters": [
            0
          ],
          "terms": "magicSchool.glossary",
          "boxes": [
            {
              "field": "magicSchool.scenario",
              "red": true
            },
            {
              "field": "magicSchool.workplace",
              "red": true
            }
          ],
          "magicSchool": {
            "steps": [
              "After the Be Smart video, open today's assignment in Canvas and follow its MagicSchool link.",
              "Choose {name} and type {starter}. Keep the same chat open before and after lunch.",
              "The chat has three rounds. Round 1 is your future job, here. Rounds 2 and 3 are in Source Lab.",
              "Talk it through in the chat, then write each final answer once, on this page. The chat is not your submission."
            ],
            "help": [
              "supportedRoute",
              "lunchRecovery",
              "offline"
            ]
          },
          "stages": [
            {
              "label": "Round 1 · Your future job",
              "lead": "In the chat, choose a career and classify three tasks. Read the workplace message above. Then write Questions 1 to 3 here and type NEXT in the chat.",
              "questions": [
                1,
                2,
                3
              ]
            }
          ]
        },
        "watch": {
          "title": "The Real Cost of AI",
          "summary": "Your class watches the full Be Smart video together, before anything else.",
          "lead": "Your class watches this together first. The chapter guide helps you find a claim again later. These are viewing cues, not extra questions.",
          "videos": [
            0
          ]
        },
        "delivery": {
          "title": "Who Benefits, Who Pays",
          "summary": "Five concept cards your teacher projects. Open any card large.",
          "cards": [
            {
              "title": "A job is made of tasks",
              "bullets": [
                "AI might automate some tasks, assist with others, and leave people responsible for judgment, relationships and accountability.",
                "A task being technically possible does not make it right to automate."
              ]
            },
            {
              "title": "A gap, not a layoff count",
              "bullets": [
                "Stanford, August 2026: employment for workers ages 22 to 25 in highly AI-exposed jobs was about 19% below what was expected.",
                "That is a relative gap. It is not 19% of all workers losing jobs.",
                "Stanford calls these descriptive patterns, not proof of how much AI caused."
              ]
            },
            {
              "title": "Two studies, both true",
              "bullets": [
                "Yale, October 2026: no clear evidence of broad AI-related disruption across the economy.",
                "The two studies look at different groups and different measures.",
                "No broad disruption does not mean nobody has been affected."
              ]
            },
            {
              "title": "AI runs on buildings",
              "bullets": [
                "AI requests are processed by chips and servers in data centers.",
                "Data centers need electricity, cooling, networking, land and people.",
                "The environmental impact depends on the facility and the grid."
              ]
            },
            {
              "title": "Promises and a pause",
              "bullets": [
                "Meta's Lebanon announcement gives projections and commitments, not measured results.",
                "Boone County paused new data-center applications in its unincorporated areas for one year (Ordinance 2026-08, June 2026).",
                "A pause is government action, not proof of harm. Your judgment stays provisional."
              ]
            }
          ]
        },
        "source": {
          "title": "The Headline and the County",
          "summary": "Compare two job studies, then read the company's words and the county's words.",
          "stages": [
            {
              "label": "Round 2 · The headline challenge",
              "chapters": [
                1
              ],
              "desk": "research-desk",
              "lead": "Use the comparison and the two sources to explain the findings. Test a misleading headline in the chat, then write Questions 4 and 5 here, including one limit on what the studies prove.",
              "questions": [
                4,
                5
              ]
            },
            {
              "label": "Round 3 · The Boone County decision",
              "chapters": [
                {
                  "ch": 2,
                  "paras": [
                    0,
                    1,
                    2
                  ]
                }
              ],
              "desk": "local-desk",
              "lead": "Read Source M and Source C in their own words first. Explain in the chat what each one emphasizes, then write Questions 6 and 7 here.",
              "questions": [
                6,
                7
              ]
            }
          ],
          "sources": true
        },
        "trace": null,
        "call": {
          "title": "Who Should Do the Task?",
          "summary": "Optional: compare the jobs you gave AI with sample workflows.",
          "sort": true,
          "boxes": [
            {
              "label": "Finished early? Optional extensions",
              "field": "magicSchool.extensions"
            }
          ]
        },
        "checkpoint": {
          "title": "Your Boone County Judgment",
          "summary": "Make a provisional judgment, then rate how well you understand today.",
          "chapters": [
            {
              "ch": 2,
              "paras": [
                3
              ],
              "title": "Your judgment is provisional"
            }
          ],
          "confidence": true,
          "questions": [
            8
          ]
        }
      },
      "page": "block-04.html",
      "date": "2026-11-30",
      "title": "What AI Changes",
      "subtitle": "Jobs, power lines, and Lebanon",
      "skill": "Causation and Framing",
      "question": "Who benefits from AI, and who absorbs its costs?",
      "hook": "AI feels digital. What physical infrastructure does it need, and what choices does that create for Boone County?",
      "overview": "Start with Be Smart: The Real Cost of AI Will Shock You, the full 40-plus-minute overview. Then investigate careers, employment evidence, and Boone County in MagicSchool. Begin after the video, save your place at lunch, and continue afterward. Write eight short answers once on BeCurrent, then submit in Canvas. CNN 10 is optional at the very end.",
      "learningTargets": [
        {
          "skill": "Causation",
          "target": "I can trace AI activity through computers and local infrastructure."
        },
        {
          "skill": "Evidence",
          "target": "I can distinguish company promises from measured outcomes."
        },
        {
          "skill": "Framing",
          "target": "I can explain why different sources emphasize different facts."
        }
      ],
      "successCriteria": [
        {
          "skill": "Causation",
          "criteria": "I can explain one task-level change and one real-world infrastructure consequence."
        },
        {
          "skill": "Evidence",
          "criteria": "I can accurately describe Stanford and Yale research without overstating it."
        },
        {
          "skill": "Framing",
          "criteria": "I can identify a tradeoff with a named source and an uncertainty."
        }
      ],
      "chapters": [
        {
          "title": "Your future job",
          "paragraphs": [
            "A job is made of tasks. AI might automate some, assist with others, and leave people responsible for judgment, relationships, and accountability. A task being technically possible does not make it appropriate to automate.",
            "Choose a career you are curious about; this is not a prediction about your future. Name three tasks, classify the role you would give AI, and identify one responsibility that should stay with a person. Two more tasks are an optional extension."
          ],
          "activity": "In MagicSchool, choose a career, classify three tasks, and inspect the workplace message below. Write Q1-Q3 here in your own words, then return to the chat and type NEXT."
        },
        {
          "title": "The headline challenge",
          "paragraphs": [
            "Stanford's August 2026 update found that employment for workers ages 22–25 in highly AI-exposed occupations was about 19% below the level expected if it had kept pace with similar-aged workers in less-exposed occupations. This is a relative employment gap, not 19% of the entire workforce losing jobs.",
            "Yale's October 2026 labor market tracker did not find clear evidence of broad AI-related disruption across the economy. Both studies can be true because they examine different groups and measures.",
            "Stanford describes these as descriptive patterns, not causal estimates: its data alone cannot establish how much of the gap AI caused. Yale finding no clear broad disruption does not mean nobody has been affected. Read the dated source summaries below; they are not live forecasts."
          ],
          "activity": "Use the glossary and comparison table below. Explain the findings and test a misleading headline in MagicSchool. Write Q4-Q5 here, including a limit on causal claims, then type NEXT."
        },
        {
          "title": "The Boone County decision",
          "paragraphs": [
            "AI requests are processed by chips and servers in physical facilities. Those data centers need electricity, cooling, networking, land, and people. The environmental impact depends on the facility and grid.",
            "This is an industry connection, not a route map for your own message. The lesson does not establish that MagicSchool uses Meta servers or that your chat is processed at the Lebanon campus.",
            "Read the short original-source passages below before opening the checking notes. Decide what each publisher emphasizes and what its passage does not establish.",
            "Your final judgment is provisional. These sources do not settle actual local cost allocation or prove that a predicted benefit or possible burden has occurred. Different conclusions are acceptable when supported by evidence and uncertainty."
          ],
          "activity": "Connect AI to infrastructure. Read Source M and Source C, explain their emphases in MagicSchool, then write Q6-Q8 together below. Use a source detail and an uncertainty in your provisional judgment."
        }
      ],
      "clip": null,
      "sort": {
        "prompt": "Optional extension: compare your proposed AI responsibilities with sample workflows.",
        "options": [
          "AI may handle",
          "AI can assist",
          "Person decides"
        ],
        "items": [
          [
            "Summarize a routine document",
            "AI can assist",
            "An AI can draft or summarize, but a person should verify accuracy."
          ],
          [
            "Set consequences for a student",
            "Person decides",
            "A consequential judgment should have human responsibility and appeal."
          ],
          [
            "Draft a standard customer response",
            "AI can assist",
            "A person can review tone, context, and factual accuracy."
          ],
          [
            "Spot routine spreadsheet duplicates",
            "AI may handle",
            "Automated pattern detection can do routine checking, with exceptions escalated."
          ],
          [
            "Choose an ethical tradeoff for a family",
            "Person decides",
            "The people affected and accountable should weigh values."
          ]
        ],
        "optional": true,
        "sampleClassifications": true
      },
      "questions": [
        {
          "text": "Why is it better to ask which tasks will change before which jobs disappear?",
          "startHere": "A job has more than one task.",
          "pushFurther": "Can a task be automated while the job remains?"
        },
        {
          "text": "For your chosen career, name one task where a person should remain responsible. Explain how AI could help and what the person must check.",
          "startHere": "Use two bullets: career and task; AI help and human checking responsibility.",
          "pushFurther": "What harm could follow if nobody checked?"
        },
        {
          "text": "Identify one unsupported promise in the workplace message. Would you sign it, and what would you verify first?",
          "startHere": "Name a specific promise and compare it with the approved policy. One or two bullets are enough.",
          "pushFurther": "Who remains accountable when an AI writes the draft?"
        },
        {
          "text": "Explain how the Stanford and Yale findings can both be true, and name one conclusion about AI causing employment changes that these findings do not establish.",
          "startHere": "Use two bullets: compare the groups or measures; state a causal limit.",
          "pushFurther": "What other evidence would help distinguish an AI effect from other labor-market changes?"
        },
        {
          "text": "Why might the first effect of AI show up in fewer entry-level hires?",
          "startHere": "Think about openings versus layoffs.",
          "pushFurther": "What other factors could affect hiring?"
        },
        {
          "text": "Explain how chatbot use creates demand for data centers, and how the Lebanon project illustrates the infrastructure involved.",
          "startHere": "Connect computing with electricity, cooling, and land. Lebanon is an example, not a proven destination for your chat.",
          "pushFurther": "Who plans or approves infrastructure, and what would you need to know to trace one specific chat?"
        },
        {
          "text": "What does Meta emphasize, and what does the county ordinance emphasize? Use one detail from each and say whether you used the original pages, the provided source passages, or the summaries.",
          "startHere": "Use one bullet per source and a short note about what you actually read. A provided passage is original wording; it is not a visit to the original page.",
          "pushFurther": "What does neither passage fully establish?"
        },
        {
          "text": "CHECKPOINT: What is your provisional judgment about AI development in Boone County? Name one benefit, one possible burden, a supporting source, and one uncertainty.",
          "startHere": "Four brief bullets are enough. Separate projections, documented actions, and possible outcomes.",
          "pushFurther": "What evidence could change your judgment?"
        }
      ],
      "sources": [
        {
          "name": "Stanford Digital Economy Lab, August 2026",
          "url": "https://digitaleconomy.stanford.edu/news/canariesaug26/",
          "note": "Relative employment gap among some young workers; descriptive patterns, not proof of AI causation."
        },
        {
          "name": "Yale Budget Lab, October 2026",
          "url": "https://interactives.budgetlab.yale.edu/tools/ai-labor-market-tracker/",
          "note": "No clear evidence of broad economy-wide disruption to date."
        },
        {
          "name": "Meta: Hello, Lebanon!",
          "url": "https://datacenters.atmeta.com/2026/02/hello-lebanon/",
          "note": "Company projections and commitments."
        },
        {
          "name": "Boone County Ordinance 2026-08",
          "url": "https://boonecounty.in.gov/wp-content/uploads/2026/07/Ordinance-2026-08.Moratorium-on-data-centers.pdf",
          "note": "Dated primary government record; unincorporated-area development moratorium, not proof of local harms."
        },
        {
          "name": "Be Smart: The Real Cost of AI Will Shock You",
          "url": "https://www.youtube.com/watch?v=YgoiujmwLKI",
          "note": "October 22, 2026. Required full opening video; use the chapter guide to revisit claims. National examples do not by themselves establish effects in Boone County."
        }
      ],
      "substituteDay": false,
      "navLabels": [
        "Your future job",
        "The headline challenge",
        "The Boone County decision"
      ],
      "chapterLabels": [
        "ROUND 1 / YOUR FUTURE JOB",
        "ROUND 2 / THE HEADLINE CHALLENGE",
        "ROUND 3 / THE BOONE COUNTY DECISION"
      ],
      "teacherTiming": "Video-first route across lunch: 0-2 introduce the essential question; then show the full Be Smart video from 00:00 to the end (40+ minutes; confirm the exact runtime in the player). Use the remaining before-lunch time to open AI4 and the MagicSchool room and begin Round 1. At lunch, ask students to save their current answers, note the last question/round, and keep the same device and browser. After lunch, resume the same chat and continue Q1-Q3, Q4-Q5, and Q6-Q8. Use teacher-directed RAPID if time is short; do not set a before-lunch completion deadline. Reserve the final seven minutes of the AI4 work period to review, Gather All My Work, paste into Canvas Text Entry, Submit, and verify confirmation. Honor approved extra-time plans. CNN 10 is optional only at the very end if time remains; no News Log today.",
      "magicSchool": {
        "name": "BeCurrent: Your Job, Your Community",
        "starter": "START",
        "intro": "After the full Be Smart video, open the room linked in today’s Canvas assignment, choose BeCurrent: Your Job, Your Community, and type START. Begin before lunch and continue afterward. Keep the same chat and BeCurrent page open. The three page sections match the three chatbot rounds. Discuss briefly in chat; write final answers only in the numbered boxes here.",
        "offline": "MagicSchool unavailable? Use the workplace case, comparison table, original-source passages, and checking notes on this page. Complete the same eight core answers; the extensions are optional. Device or network unavailable? Use the printable AI4 packet, then turn the paper in to your teacher. If you later enter paper answers into Canvas, do so only when your teacher directs; do not duplicate the assignment.",
        "scenario": "YOUR MISSION: What would you trust AI to do in a career you are curious about, and what evidence would you demand about its effects on your community? Choose an example career, not personal information.",
        "saveGroups": [
          [
            1,
            2,
            3
          ],
          [
            4,
            5
          ],
          [
            6,
            7,
            8
          ]
        ],
        "saveAfterChapters": [
          0,
          1,
          2
        ],
        "evidenceDesks": [
          {
            "id": "research-desk",
            "chapter": 1,
            "title": "Two findings, two measures",
            "directions": "Use the comparison table to explain the evidence in your own words. The table and optional checking notes are teacher-prepared paraphrases of dated research, not quotations or live forecasts.",
            "cards": [
              {
                "id": "s",
                "title": "Young workers and AI-exposed occupations",
                "author": "Stanford Digital Economy Lab",
                "date": "August 12, 2026; data through June 2026",
                "url": "https://digitaleconomy.stanford.edu/news/canariesaug26/",
                "summary": "Employment among ages 22-25 in highly AI-exposed occupations was about 19% below the level expected if it had kept pace with same-age workers in less-exposed occupations. The adjustment appeared mainly through reduced hiring rather than more separations. The researchers did not find widespread economy-wide displacement.",
                "limit": "These are descriptive patterns, not causal estimates. The gap is not 19% of all workers losing jobs, and the study alone cannot establish how much AI caused."
              },
              {
                "id": "y",
                "title": "AI Labor Market Tracker",
                "author": "The Budget Lab at Yale",
                "date": "October 14, 2026; September 2026 labor-market data",
                "url": "https://interactives.budgetlab.yale.edu/tools/ai-labor-market-tracker/",
                "summary": "The tracker did not find clear evidence of broad AI-related labor-market disruption. Occupational changes and employment and wage comparisons did not show large-scale disruption to date. Some unemployment comparisons were elevated but volatile.",
                "limit": "An economy-wide finding does not rule out effects for a specific age group, occupation, or person. This is a dated finding, not proof of no future effects."
              }
            ],
            "comparison": true
          },
          {
            "id": "local-desk",
            "chapter": 2,
            "title": "Company promises and county action",
            "directions": "Read these short passages in the sources' own words first. For each, choose a word or detail the publisher wants readers to notice and identify what the passage leaves unresolved. Then open the checking notes if useful. You may use the provided passages instead of opening the full originals; say which route you used.",
            "cards": [
              {
                "id": "m",
                "title": "Hello, Lebanon!",
                "author": "Meta Data Centers",
                "date": "February 11, 2026",
                "url": "https://datacenters.atmeta.com/2026/02/hello-lebanon/",
                "summary": "Meta announced more than $10 billion in investment, approximately 4,000 construction jobs at peak, and over 300 operational jobs once completed. Meta says it will pay full costs for the energy used by its data centers and for water and wastewater service at the Lebanon facility.",
                "limit": "This company announcement documents projections and commitments, not independently measured job counts or proof that every promised protection has been achieved. Peak construction jobs and ongoing operational jobs are different measures.",
                "excerpt": "approximately 4,000 construction jobs at peak and over 300 operational jobs.",
                "location": "Investment-and-jobs paragraph, beginning Once completed (paragraph immediately after the campus-size description).",
                "excerptNote": "Short verbatim excerpt from the company's description of the completed campus. The omitted surrounding sentence describes future support for jobs."
              },
              {
                "id": "c",
                "title": "Ordinance 2026-08: Development Moratorium on Data Centers",
                "author": "Boone County Board of Commissioners",
                "date": "Adopted June 15, 2026; one-year moratorium",
                "url": "https://boonecounty.in.gov/wp-content/uploads/2026/07/Ordinance-2026-08.Moratorium-on-data-centers.pdf",
                "summary": "The ordinance establishes a one-year pause on new data-center development applications in unincorporated Boone County while planning and zoning are considered. Its stated context includes agriculture, rural character, quality of life, and development impacts.",
                "limit": "The geographic scope is unincorporated areas, not every city and town. This policy document is evidence of government action and planning concerns, not measured proof of harm at Meta's Lebanon project. Do not infer present legal status beyond this dated record.",
                "excerpt": "maintains the rural character and quality of life that so many Boone County residents enjoy and cherish",
                "location": "PDF page 1, third WHEREAS paragraph, where the ordinance quotes the county comprehensive plan.",
                "excerptNote": "Accessible transcription of the quoted planning goal, visually checked against page 1 of the scanned ordinance. This excerpt is not the entire ordinance."
              }
            ],
            "primaryFirst": true
          }
        ],
        "writeOnce": true,
        "workplace": "CONSTRUCTED WORKPLACE EXAMPLE - not a real company policy: A customer reports a damaged item. The only approved policy says a staff member must inspect it before deciding on a refund. An AI draft says: We have already approved your full refund, and your replacement is guaranteed tomorrow. Would you sign it? Check the promises against the policy. You do not need to write a replacement message.",
        "supportedRoute": "You may use short bullets or dictate your own final answers with school-approved speech-to-text or teacher-arranged scribing. Type SUPPORT to start with a prelisted set of three tasks and simpler explanations. The eight core prompts stay the same. If you have an approved extra-time arrangement, note your last saved checkpoint and follow your teacher's continuation plan; a partial draft is not proof of completion.",
        "glossary": [
          [
            "AI-exposed",
            "A job includes tasks that AI might affect; exposure does not mean the job will disappear."
          ],
          [
            "Benchmark",
            "A comparison used to judge a result."
          ],
          [
            "Association",
            "Two patterns occur together; that alone does not show why."
          ],
          [
            "Causation",
            "Evidence that one thing produces a change in another."
          ],
          [
            "Projection",
            "An estimate of a future outcome, not a count of what already happened."
          ],
          [
            "Moratorium",
            "A temporary pause on a specified activity."
          ]
        ],
        "comparison": [
          [
            "Who?",
            "Workers ages 22-25 in more- and less-AI-exposed occupations.",
            "The broader labor market, with comparisons across occupations and workers."
          ],
          [
            "Measured what?",
            "Employment relative to same-age workers in less-exposed occupations.",
            "Occupational changes and employment/wage comparisons."
          ],
          [
            "Finding?",
            "About a 19% gap for the young exposed group; no widespread economy-wide displacement identified.",
            "No clear evidence of broad AI-related disruption to date."
          ],
          [
            "Limit?",
            "Descriptive patterns do not establish how much of the gap AI caused.",
            "A broad result does not rule out effects on particular groups or people."
          ]
        ],
        "numberExample": "FICTIONAL NUMBER EXAMPLE: If a benchmark predicts 100 positions and the measured number is 81, that is 19% below the benchmark. It does not mean 19% of everyone lost a job. These numbers illustrate the comparison; they are not additional study results.",
        "extensions": [
          "Add two more career tasks and explain whether the same supervision rules apply.",
          "Try the optional practice sort and compare your reasoning with a suggested workflow. Different choices may be defensible when responsibility and risk are explained.",
          "After saving Q1-Q8, type BONUS for a clearly fictional worker, resident, or utility-planner question. A simulated perspective is not local testimony or evidence."
        ],
        "lunchRecovery": "At lunch, save what you have written, note your current round and last question, and return to the same device and browser. After lunch, continue the same chat. If the chat restarts, use RESUME 2 after Q1-Q3 or RESUME 3 after Q1-Q5; otherwise tell the bot where you stopped. Do not clear your saved answers."
      },
      "canvasSteps": [
        "Watch the full Be Smart video, The Real Cost of AI Will Shock You, from the beginning. Use the viewing cues on AI4; there is no separate video worksheet.",
        "After the video, open AI4 on BeCurrent beside the existing MagicSchool room linked in this Canvas assignment. Choose BeCurrent: Your Job, Your Community and type START. Begin with the time left before lunch.",
        "Work through three rounds: your future job (Q1-Q3), the Stanford/Yale headline challenge (Q4-Q5), and the Boone County decision (Q6-Q8). Write final answers once, in the eight numbered boxes on BeCurrent. Most answers can be one or two short bullets; Q8 can use four brief bullets.",
        "At lunch, save what you have written, note your current round and last question, and return to the same device and browser. After lunch, continue the same chat. If the chat restarts, use RESUME 2 after Q1-Q3 or RESUME 3 after Q1-Q5; otherwise tell the bot where you stopped. Do not clear your saved answers.",
        "Use HELP or SUPPORT for scaffolding and RAPID only when your teacher announces it. In Q7, identify whether you used original pages, provided source passages, or summaries. Leave private information out; your teacher can read the chat.",
        "After lunch, finish and review all eight core answers. Gather All My Work, copy the current record, paste into Canvas Text Entry, click Submit, and verify confirmation. If you revise, gather and submit again. The chat alone is not your submission. Follow your approved extra-time plan.",
        "CNN 10 is optional at the very end if time remains, after the AI4 work. No News Log is required today. The practice sort, extra career tasks, and stakeholder question are optional extensions.",
        "If MagicSchool is unavailable, use the on-page evidence and notes for the same eight questions. If devices or the network fail, use the printable AI4 packet and turn the paper in to your teacher."
      ],
      "agenda": [
        "Start with Be Smart: The Real Cost of AI Will Shock You. Watch the complete video.",
        "After the video: open AI4 and the MagicSchool room from Canvas; type START and begin Round 1.",
        "At lunch: save your answers and note your place. After lunch: resume the same investigation.",
        "Complete Q1-Q3, Q4-Q5, and Q6-Q8 on BeCurrent. Gather All My Work and submit in Canvas.",
        "At the very end only: optional CNN 10 if time remains. No News Log today."
      ],
      "boardFeature": {
        "kicker": "Today / video first, then investigate",
        "headline": "The Real Cost of AI",
        "line": "Be Smart overview. MagicSchool across lunch. Eight answers. Optional CNN 10 at the end.",
        "logoLabel": "Built with",
        "logo": "assets/images/partners/magicschool-logo.png",
        "logoAlt": "MagicSchool",
        "logoWidth": 792,
        "logoHeight": 96
      },
      "boardSlides": [
        {
          "kicker": "Start here / class video",
          "title": "The Real Cost of AI Will Shock You",
          "bullets": [
            "Watch the complete Be Smart video from the beginning.",
            "Notice electricity, water, jobs, and local community tradeoffs.",
            "No separate video worksheet. Begin MagicSchool after the video."
          ],
          "url": "https://www.youtube.com/watch?v=YgoiujmwLKI",
          "linkLabel": "Watch Be Smart"
        },
        {
          "kicker": "After the video / continue across lunch",
          "title": "Your Job, Your Community",
          "bullets": [
            "Open the MagicSchool room from Canvas and type START.",
            "Round 1: career tasks, Q1-Q3. Round 2: research, Q4-Q5.",
            "Save your place at lunch. Resume the same chat afterward.",
            "Round 3: Boone County, Q6-Q8. Gather and submit all eight answers in Canvas."
          ],
          "url": "https://jeffandersonlogic.github.io/BeCurrent/ai/block-04.html",
          "linkLabel": "Open AI4"
        },
        {
          "kicker": "Optional / very end only",
          "title": "CNN 10 if time remains",
          "bullets": [
            "Finish the AI4 investigation and Canvas submission first.",
            "CNN 10 is an optional closing activity.",
            "No News Log is required today."
          ],
          "url": "https://www.cnn.com/cnn10",
          "linkLabel": "Open today’s CNN 10"
        }
      ],
      "homeAnnouncement": "Today: AI4 - What AI Changes. Start with the full Be Smart video, The Real Cost of AI Will Shock You. Begin MagicSchool after the video and continue after lunch. Complete eight answers on BeCurrent and submit in Canvas. CNN 10 is optional at the very end; no News Log today.",
      "boardHomeworkDue": "by the end of class today (or your approved extra-time plan)",
      "responseAnchors": true,
      "responsePlacements": [
        [
          0,
          1,
          2
        ],
        [
          3,
          4
        ],
        [
          5,
          6,
          7
        ]
      ],
      "reviewed": "2026-11-29",
      "openingVideos": [
        {
          "title": "The Real Cost of AI Will Shock You",
          "source": "Be Smart / PBS Digital Studios",
          "date": "2026-10-22",
          "duration": "40+ minutes / full video",
          "url": "https://www.youtube.com/watch?v=YgoiujmwLKI",
          "thumb": "assets/images/clips/yt-YgoiujmwLKI.jpg",
          "prompt": "How do electricity, cooling water, land, jobs, and community decisions connect to AI? Notice who benefits, who may pay, and which claims need checking.",
          "note": "Watch from 00:00 to the end. These are viewing cues, not extra written questions. Use YouTube captions as needed. The eight-question investigation follows the video.",
          "chapters": [
            [
              "00:00",
              "Introduction"
            ],
            [
              "02:20",
              "The scale of the problem"
            ],
            [
              "03:35",
              "Computers and energy: the history"
            ],
            [
              "04:57",
              "Koomey’s law and computing efficiency"
            ],
            [
              "06:38",
              "How much electricity does AI use?"
            ],
            [
              "09:12",
              "AI and the Jevons paradox"
            ],
            [
              "11:06",
              "How data centers get electricity"
            ],
            [
              "13:00",
              "Building a power plant"
            ],
            [
              "18:05",
              "Measuring carbon emissions"
            ],
            [
              "22:33",
              "Heat and the water-bottle claim"
            ],
            [
              "25:22",
              "How much water is too much?"
            ],
            [
              "29:55",
              "The promise that AI will fix everything"
            ],
            [
              "31:39",
              "Living next to a data center"
            ],
            [
              "34:00",
              "Tax breaks, jobs, and other impacts"
            ],
            [
              "37:52",
              "Does it have to be built this way?"
            ]
          ]
        }
      ],
      "openingVideoLabel": "START HERE / BE SMART OVERVIEW",
      "openingVideoIntro": "Watch the complete Be Smart video together first. Then open AI4 beside the MagicSchool room linked in Canvas. Begin the investigation with the time left before lunch and resume it after lunch. No separate video worksheet is required.",
      "afterLunch": "After lunch: resume the same MagicSchool investigation and finish Q1-Q8. CNN 10 is optional at the very end, after the AI4 work; no News Log is required today.",
      "boardHomework": "Complete and submit the eight AI4 answers in Canvas after the investigation. Follow your approved extra-time plan.",
      "showLead": false
    },
    {
      "n": 5,
      "key": "ai-t05",
      // The topic page (scripts/lib/topic-page.js), previewed only. ai/block-05.html is
      // still the live page. The capture keys are the live page's, so a preview shows the
      // same saved answers; spring 2027 gets new keys when this goes live (BUILD-PLAN.md).
      "capture": {
        "prefix": "bcv2-video-first-ai-t05-",
        "textKey": "text-{slot}",
        "sortKey": "sort-{n}",
        "slot": "ai-q{n}",
        "label": "Question {n}",
        "sortSlot": "ai-practice-sort",
        "sortLabel": "AI Topic 5 / practice classification",
        "heading": "BeCurrent | The Machine in the Room | Topic 5"
      },
      "modules": {
        "read": {
          "title": "Who Makes AI Rules?",
          "summary": "Four groups can make rules for the same tool. Which one changes what you do?",
          "chapters": [
            0
          ],
          "terms": [
            [
              "Deepfake",
              "A realistic fake that makes someone appear to say or do something they never did."
            ],
            [
              "Disclaimer",
              "A warning label, such as one saying a campaign video contains fabricated media."
            ],
            [
              "Executive order",
              "A president's direction to parts of the federal government, under authority it already has."
            ]
          ],
          "questions": [
            1
          ],
          "sort": true
        },
        "watch": {
          "title": "AI Regulations",
          "summary": "A short clip your class watches first.",
          "videos": [
            0
          ]
        },
        "delivery": {
          "title": "Rules for a New Tool",
          "summary": "Five concept cards your teacher projects. Open any card large.",
          "cards": [
            {
              "title": "One tool, four rule-makers",
              "bullets": [
                "You decide what to share and whether to check what AI gives you.",
                "Your school decides when AI is allowed for classwork.",
                "The company sets who can have an account. Governments make laws about specific uses."
              ]
            },
            {
              "title": "Indiana's label for some campaign ads",
              "bullets": [
                "Indiana requires a disclaimer when a campaign communication includes certain fabricated media of a candidate.",
                "For covered video, the label stays on screen the whole time.",
                "It covers one use in elections. It is not a ban on AI."
              ]
            },
            {
              "title": "What a label can miss",
              "bullets": [
                "A label can prompt someone to look for the original footage.",
                "A short repost might crop the label out.",
                "A viewer might miss it, or still not know which part was changed."
              ]
            },
            {
              "title": "One national rule, or fifty?",
              "bullets": [
                "One national rule gives companies one standard and users the same protections in every state.",
                "States can act on problems close to home, and other states can learn from them.",
                "A December 2025 executive order told federal officials to challenge some state laws. The order alone did not cancel them."
              ]
            },
            {
              "title": "A rule you can test",
              "bullets": [
                "\"Give me help if I get stuck\" is hard to check.",
                "\"If I ask for a hint, give me one clue without revealing the answer\" can be checked.",
                "Try one move, change the rule, then try the same move again."
              ]
            }
          ]
        },
        "source": {
          "title": "Indiana's Label and the President's Order",
          "summary": "One state law and one national order. Weigh both sides before you choose.",
          "stages": [
            {
              "label": "Indiana's rule",
              "chapters": [
                1
              ],
              "questions": [
                2
              ]
            },
            {
              "label": "One rule or many",
              "chapters": [
                2
              ],
              "questions": [
                3,
                4
              ]
            }
          ],
          "sources": true
        },
        "trace": null,
        "call": {
          "title": "Build and Play an Escape Room",
          "summary": "Design a game in MagicSchool, test one rule, change it, and test again.",
          "magicSchool": {
            "name": "AI5 Escape Room Studio",
            "starter": "START",
            "port": [],
            "steps": [
              "Keep this page open. In Canvas, open today's assignment and follow its MagicSchool link. Choose {name} and type {starter}.",
              "Pick a place and change one rule. Try a castle, a stadium, a museum, a space station, or your own made-up place. Example: \"Castle. Let me ask you to check an answer you mark wrong.\"",
              "Type PLAY when the game plan is ready. Read the clue and try an answer. Type HINT if you get stuck.",
              "Type TEST. Pick one thing to try, such as asking for a hint or trying to win without solving the puzzle. Write down what really happens.",
              "Tell the AI what to change in your rule, and try the same move again. Did the result change? A rule can pass your test.",
              "Type EXPORT to get the final game plan, then answer Questions 5 to 7 here. Type HELP if the directions are confusing, or SUPPORT for a one-puzzle version."
            ]
          },
          "stages": [
            {
              "label": "Build and play",
              "chapters": [
                3
              ],
              "magicSchool": true,
              "questions": [
                5
              ]
            },
            {
              "label": "Test, change, test again",
              "chapters": [
                {
                  "ch": 4,
                  "paras": [
                    0,
                    1
                  ],
                  "title": "Compare your results"
                }
              ],
              "questions": [
                6,
                7
              ]
            }
          ]
        },
        "checkpoint": {
          "title": "Who Should Make the School Rule?",
          "summary": "Connect your game to a real school rule, then rate how well you understand today.",
          "chapters": [
            {
              "ch": 4,
              "paras": [
                2,
                3
              ],
              "title": "Who should check a mistake?"
            }
          ],
          "confidence": true,
          "questions": [
            8
          ]
        }
      },
      "page": "block-05.html",
      "date": "2026-12-02",
      "title": "Who Makes the Rules?",
      "subtitle": "What should the rule actually say?",
      "skill": "Framing and Generalizing from Evidence",
      "question": "Which decisions should a person still make, and who gets to set the rules?",
      "hook": "Should students be allowed to use AI to brainstorm homework? What about handing in an essay AI wrote?",
      "overview": "Who makes the rules for AI? Read three short examples. Then make and play an escape room. Test one rule and see what happens when you change it.",
      "learningTargets": [
        {
          "skill": "Policy",
          "target": "I can identify who makes rules in different settings."
        },
        {
          "skill": "Federalism",
          "target": "I can explain why state and national rules sometimes conflict."
        },
        {
          "skill": "Argument",
          "target": "I can defend an AI-use rule with evidence from the unit."
        }
      ],
      "successCriteria": [
        {
          "skill": "Policy",
          "criteria": "I can choose a realistic rule-maker for one scenario."
        },
        {
          "skill": "Federalism",
          "criteria": "I can explain a limit of executive orders and a reason for national or state rules."
        },
        {
          "skill": "Argument",
          "criteria": "I can test and revise an AI rule, then defend it with evidence from the unit."
        }
      ],
      "chapters": [
        {
          "title": "Who makes AI rules?",
          "paragraphs": [
            "Imagine you ask a chatbot for help with an essay. You decide what to share, whether to check its suggestions, and what to write in your own words. Those choices are your responsibility as the person using the tool.",
            "Your school can decide when AI is allowed for classwork. A teacher might allow it for brainstorming and still ask you to write the essay yourself. The company that runs the chatbot can set rules about who can make an account and what people can do with it.",
            "Governments can make laws about specific uses of AI. Indiana’s rule about certain campaign messages is one example. That means one tool can be subject to several rules at the same time. An app can let you generate an essay even when your class rules say you can’t turn it in.",
            "As you answer Q1, think about a real choice you make at school or at home. Which group’s rule would change what you do?"
          ],
          "activity": "Read the background. Answer Q1. The sorting game is extra practice."
        },
        {
          "title": "Indiana’s rule for some campaign ads",
          "paragraphs": [
            "Picture a campaign video that makes a candidate appear to say something they never said. It could be made by changing real footage or creating a new voice or image. A realistic fake like this is often called a deepfake.",
            "Indiana requires a disclaimer, or warning label, when a campaign communication includes certain fabricated media showing a candidate. For video covered by the rule, the label must stay on screen for the whole communication. The rule addresses a specific use of altered or generated media in elections.",
            "A label can prompt someone to look for the original footage before believing or sharing the clip. But a short repost might crop the label out. A viewer might also miss it or still be unsure which part was changed.",
            "For Q2, think of two moments: someone watches the full ad and sees the label, or someone sees a short clip shared by a friend. What can the label do in each case?"
          ],
          "activity": "Read the notes. Answer Q2."
        },
        {
          "title": "Should every state have the same AI rules?",
          "paragraphs": [
            "Imagine a company offers the same AI app in Indiana and California. One national rule could give the company one standard to follow and give users the same basic protections across state lines. If rules differ by state, a company may need to change how it runs the app in different places.",
            "States can also respond to problems people notice close to home. A state might want a rule for local elections before Congress acts. States can try different ways of handling a problem, and other states can learn from the results.",
            "In December 2025, the president issued an executive order about AI. An executive order tells parts of the federal government what to do under existing authority. This one called for work on a national AI framework and directed federal officials to challenge certain state laws. The order alone did not cancel those laws. Congress can pass federal laws, and courts can decide whether a particular state law conflicts with federal law.",
            "For Q3, explain the best reason for each approach before choosing a side. For Q4, explain the difference between asking federal officials to challenge a law and a court deciding what happens to that law."
          ],
          "activity": "Read the notes. Answer Q3 and Q4."
        },
        {
          "title": "Build and play an escape room",
          "paragraphs": [
            "You are the game designer. You choose the setting and decide how the game should treat a player. MagicSchool will make a clue and act as the game host. Start with one small rule about hints, tries, or how the player can ask the host to check a rejected answer.",
            "A useful rule tells the host what to do in a specific situation. Compare “Give me help if I get stuck” with “If I ask for a hint, give me one clue without revealing the answer.” The second version gives you something you can check during play.",
            "When you play, notice what the AI actually does. Does it give just one clue? Does it keep the same answer? You can ask it to review a fair answer it rejected. Type TEST when you have a rule to check. One puzzle is enough.",
            "After you change the rule and try your move again, use EXPORT to get the final game plan. Save that plan and two choices you made in Q5."
          ],
          "activity": "Read how to write a rule you can test. Then follow the game steps below."
        },
        {
          "title": "Save your results and turn them in",
          "paragraphs": [
            "A good test starts with one move. For example, you might ask for a hint. Record what the host did under your first rule. Change the rule, try the same move, and compare what happened. Using the same move helps you see whether the rule change made a difference.",
            "Your result might stay the same. That is useful to report. If you could not finish the second try, explain what stopped you. In Q6 and Q7, separate what you expected from what you actually saw.",
            "Now think about school. Imagine an AI tool flags a student’s work as copied. The school can set a rule for when to use the tool, while a person can look at the work and hear the student’s side before making a decision. In Q8, choose a school example and decide who should write the rule and who should check a possible mistake.",
            "Use two examples from the unit to explain why your rule makes sense. Checking a chatbot answer and thinking about what a campaign label can miss are two places to start. When you finish, click Gather All My Work and submit in Canvas."
          ],
          "activity": "Compare your results, connect them to a school rule, and turn in your work."
        }
      ],
      "clip": null,
      "sort": {
        "prompt": "Who primarily makes or enforces this kind of rule?",
        "options": [
          "Individual",
          "School",
          "Company",
          "Government"
        ],
        "items": [
          [
            "Choosing not to enter private information",
            "Individual",
            "You decide what you disclose."
          ],
          [
            "A fictional class ban on AI-written essays",
            "School",
            "The teacher/school governs classwork; this example is invented."
          ],
          [
            "A chatbot's minimum age rule",
            "Company",
            "The provider sets its service terms."
          ],
          [
            "Indiana's candidate-ad disclaimer law",
            "Government",
            "The legislature enacted the legal disclosure rule."
          ],
          [
            "The teacher's visibility into school chat history",
            "School",
            "The school's product setup determines this school-use rule, subject to provider features."
          ],
          [
            "A county pause on new data centers",
            "Government",
            "County authorities make local land-use decisions."
          ]
        ],
        "optional": true
      },
      "questions": [
        {
          "text": "Who makes AI rules? Name four groups. Which group’s rules affect you most?",
          "startHere": "The four groups are ____. The group that affects me most is ____ because ____.",
          "pushFurther": "When might two groups make different rules for the same tool?"
        },
        {
          "text": "What is one way Indiana’s label could help voters? What is one problem the label might miss?",
          "startHere": "The label could help by ____. It might not help when ____.",
          "pushFurther": "What would make the label easier to notice?"
        },
        {
          "text": "Should all states have the same AI rules? Give one reason for each side. Then say what you think.",
          "startHere": "One U.S. rule could help because ____. State rules could help because ____. I think ____.",
          "pushFurther": "Which rule would work better for the example you picked?"
        },
        {
          "text": "Why did the president’s order alone leave state laws in place?",
          "startHere": "The order tells the federal government to ____. Congress and the courts can ____.",
          "pushFurther": "How is asking for a law different from passing a law?"
        },
        {
          "text": "Show what you made. Paste your final game plan and name two choices you made.",
          "startHere": "Final game plan: ____. I chose ____ and ____.",
          "pushFurther": "Which idea did you change? Why?"
        },
        {
          "text": "What rule did you test? What did you try? What actually happened?",
          "startHere": "Rule: ____. I tried ____. What happened: ____.",
          "pushFurther": "Did the game follow the rule you wrote?"
        },
        {
          "text": "What rule did you change? What happened when you tried the same move again?",
          "startHere": "Old rule: ____. New rule: ____. When I tried again, ____. If you could not try again, say what stopped you.",
          "pushFurther": "Who could check the result if the player thinks it was unfair?"
        },
        {
          "text": "Pick one way AI could be used at school. Who should make the rule? Who should check if someone thinks AI made a mistake? Use two examples from this unit to explain why.",
          "startHere": "AI use: ____. Rule maker: ____. Person who checks mistakes: ____. Example 1 supports my rule because ____. Example 2 supports my rule because ____. Look back at AI3 on checking AI answers or today’s Indiana label rule for ideas.",
          "pushFurther": "What makes a rule at school different from a rule in a game?"
        }
      ],
      "sources": [
        {
          "name": "Indiana Code 3-9-8-5",
          "url": "https://law.justia.com/codes/indiana/2024/title-3/article-9/chapter-8/section-3-9-8-5/",
          "note": "Specific candidate-media disclaimer, not a universal ban."
        },
        {
          "name": "White House national AI policy order, December 2025",
          "url": "https://www.whitehouse.gov/presidential-actions/2025/12/eliminating-state-law-obstruction-of-national-artificial-intelligence-policy/",
          "note": "Executive branch policy does not itself repeal state law."
        },
        {
          "name": "ZCS high school student rights and responsibilities",
          "url": "https://www.zcs.k12.in.us/high-school-handbook/student-rights-hs",
          "note": "Existing academic-integrity rules; dedicated AI policy status to confirm."
        }
      ],
      "substituteDay": false,
      "gameLab": true,
      "boardFeature": {
        "kicker": "Today / build and play",
        "headline": "AI5 Escape Room Studio",
        "line": "Play one puzzle, test a rule, then change it and try again.",
        "logoLabel": "Built with",
        "logo": "assets/images/partners/magicschool-logo.png",
        "logoAlt": "MagicSchool",
        "logoWidth": 792,
        "logoHeight": 96
      },
      "openingVideoLabel": "START HERE / CLASS OPENER",
      "openingVideoIntro": "Watch this short clip before you start Q1.",
      "openingVideos": [
        {
          "title": "AI Regulations",
          "source": "ABC Behind the News",
          "duration": "5:45",
          "url": "https://www.abc.net.au/btn/high/ai-regulations/103636484?utm_campaign=abc_btn&utm_content=link&utm_medium=content_shared&utm_source=abc_btn",
          "thumb": "assets/images/clips/abc-btn.jpg",
          "prompt": "What’s one thing AI can do that might need a rule?",
          "note": "The transcript is below the video on the ABC page."
        }
      ],
      "showWire": true,
      "afterLunch": "After lunch: CNN 10.",
      "teacherTiming": "0–7 ABC clip and quick puzzle demo. 7–17 read the first three background sections and answer Q1–Q4. 17–22 open MagicSchool and start a puzzle. 22–31 play. 31–37 test one rule. 37–42 change the rule, try it again and export. 42–48 save Q5–Q8 and connect the game to a school rule. 48–55 submit and check Canvas. After lunch: CNN 10.",
      "agenda": [
        "Open AI5. Read three short notes and answer Q1–Q4.",
        "Open Escape Room Studio from Canvas. Make and play one puzzle.",
        "Test a rule. Change the rule and try again. Save your work in Q5–Q8.",
        "Gather All My Work. Paste it in Canvas, submit and check that it went through.",
        "After lunch: CNN 10."
      ],
      "navLabels": [
        "Who makes rules?",
        "Indiana",
        "States and U.S.",
        "Build and play",
        "Finish and turn in"
      ]
    }
  ],
  "days": [
    {
      "code": "1",
      "topic": "AI1 — Intro to AI (NOVA Video)",
      "title": "Intro to AI (NOVA Video)",
      "subtitle": "Full NOVA A.I. Revolution documentary before lunch; CNN10 after lunch; no homework",
      "date": "2026-11-17",
      "page": "opening-film.html",
      "learningTargets": [
        {
          "skill": "Background knowledge",
          "target": "I can recognize how AI learns patterns and how it may affect human choices."
        },
        {
          "skill": "Sourcing",
          "target": "I can distinguish examples and ideas in a 2024 documentary from current 2026 developments."
        }
      ],
      "successCriteria": [
        {
          "skill": "Observation",
          "criteria": "I can notice a benefit, a risk, and a human responsibility while watching."
        }
      ],
      "overview": "Watch the complete PBS NOVA A.I. Revolution documentary (53:30) before lunch. CNN10 after lunch. No homework or written work.",
      "viewingGuide": [
        {
          "label": "How it works",
          "prompt": "Where do AI systems get patterns or examples?"
        },
        {
          "label": "A possibility",
          "prompt": "How can AI help with medicine, science or daily life?"
        },
        {
          "label": "A risk",
          "prompt": "How might AI make a mistake or create a convincing fake?"
        },
        {
          "label": "Human responsibility",
          "prompt": "Who should check AI outputs and make important decisions?"
        }
      ]
    },
    {
      "code": "6",
      "topic": "AI6 — Study Guide Work Day",
      "title": "Study Guide Work Day",
      "subtitle": "AI1 documentary and AI2–AI5 exam review",
      "date": "2026-12-04",
      "page": "study-guide.html",
      "learningTargets": [
        {
          "skill": "Review",
          "target": "I can explain the AI unit's major ideas with evidence from the film and four investigations."
        },
        {
          "skill": "Self-assessment",
          "target": "I can identify gaps in my understanding before the December 8 exam."
        }
      ],
      "successCriteria": [
        {
          "skill": "Preparation",
          "criteria": "I can explain learned patterns, AI mistakes, employment tradeoffs, and AI rule-making without relying on memorized phrases."
        }
      ],
      "overview": "Use the AI study guide and earlier lesson sources to prepare for the December 8 Canvas exam. No new investigation."
    }
  ]
};

// AI4 setup and prompt share the same sources and questions as the student lesson.
const ai4 = module.exports.topics.find(t => t.n === 4);
ai4.chatbot = require("../ai4-chatbot")(ai4);

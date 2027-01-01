'use strict';

/**
 * News Literacy, the spring's first unit (Jeff, 2026-12-17): the first unit written
 * straight into the revamp's topic layout (docs/revamp/BUILD-PLAN.md, Phase 5).
 *
 * Why this folder and not unit-content/: scripts/build-units.js builds live unit
 * pages and Briefs from every file in unit-content/, and validate.js discovers
 * units there. A unit written natively for the new layout is drawn only by
 * scripts/lib/topic-page.js and scripts/lib/unit-hub-page.js, through
 * scripts/build-topics.js, so it lives here, where no older builder reads it.
 *
 * Two class days (Jeff, 2027-01-01): Tuesday, January 5 introduces the course and
 * does a little source analysis together from the projector; Thursday, January 7 is
 * a year-in-review broadcast. Neither has Canvas work, so both are `submit: false`.
 * The eight questions this unit carried until then are in the git history.
 *
 * Carried across from scripts/lib/week-content/week-01.js, the fall's page, which
 * stays where it is until this unit replaces its link. The outlets in the Source
 * Lab and the statements in the sort are CONSTRUCTED teaching examples, not real
 * reporting, and the page says so above them.
 *
 * Saved-answer keys are new (`bcv2-news-literacy-t01-`): nothing typed on the fall
 * page carries over, and nothing a fall student typed can appear for a spring one.
 */

const topic = {
  n: 1,
  key: 'nl-t01',
  page: 'topic-01.html',
  date: '2027-01-05',
  submit: false,
  title: 'How to Read the News',
  subtitle: 'What this class is, and the five questions it runs on',
  skill: 'Sourcing, Claim and Evidence, Framing, Corroboration',
  question: 'How do you decide whether a news story has earned your trust?',

  capture: {
    prefix: 'bcv2-news-literacy-t01-',
    textKey: 'text-{slot}',
    sortKey: 'sort-{n}',
    slot: 'nl-q{n}',
    label: 'Question {n}',
    sortSlot: 'nl-claim-sort',
    sortLabel: 'News Literacy Topic 1 / fact, claim or opinion sort',
    heading: 'BeCurrent | News Literacy | Topic 1'
  },

  learningTargets: [
    { skill: 'Sourcing', target: 'I can identify who produced a news story and what they stand to gain from it.' },
    { skill: 'Claim and Evidence', target: 'I can separate a verifiable fact from a claim and from an opinion in the same paragraph.' },
    { skill: 'Framing', target: 'I can explain how two outlets reporting the same facts can leave readers with different impressions.' }
  ],
  successCriteria: [
    { criteria: 'I can name the outlet, the reporter, and the date on any story I read.' },
    { criteria: 'I can point to the word in a headline that is doing the pushing.' },
    { criteria: 'I can list the five questions and say what each one is for.' }
  ],

  // The five questions, one chapter each. Plain text: the renderer escapes it.
  chapters: [
    { title: 'Question one: Who is telling me this?',
      paragraphs: [
        'Every story has a source, and the source is not the website you found it on. A post summarizing an article that summarized a press release has three layers between you and the event. Each layer is a chance for a detail to shift, and none of them are lying on purpose.',
        'The habit worth building is boring: before you react, find the outlet, the reporter, and the date. An aggregator that carries no reporter name and no date is not a source, it is a delivery mechanism. Track down what it is delivering.',
        'The date matters more than students expect. A great deal of what circulates as breaking news is a real story from three years ago, being read by people who assume it happened this morning.',
        'Try it: open the last news story you shared or talked about. Can you name the outlet, the reporter, and the date without looking? If not, that is not a character flaw, it is the normal condition. Look now.'
      ] },
    { title: 'Question two: What here is a fact, and what is a claim?',
      paragraphs: [
        'A claim is a statement someone wants you to accept. Evidence is what would let you check it. "The bill passed 218 to 210" is checkable. "The bill will devastate small business" is a claim about the future, which no amount of confidence can turn into a fact.',
        'Both belong in journalism. A story with no claims in it would be a list of numbers. The skill is not suspicion, it is sorting: knowing at every sentence which kind of statement you are reading.',
        'The most useful test is to ask what would change your mind. If nothing in a story could turn out to be false in a way that mattered to you, you are probably reading opinion, or you have stopped reading and started agreeing.',
        'Watch for verbs that smuggle in a claim. "Admitted", "revealed", and "slammed" all assert something about a person\'s motive that a recording of the event would not show. "Said" is doing less work, which is exactly why careful reporters use it so much.'
      ] },
    { title: 'Question three: What did they choose to put first?',
      paragraphs: [
        'Framing is the set of choices made before a single sentence is written: what to lead with, whom to quote first, which number to put in the headline. Two outlets can report identical, accurate facts and leave readers with opposite impressions, without either one printing something false.',
        'This is the hardest of the five questions, because framing is invisible when it matches what you already believe. It only looks like bias when it is pushing the other way. That is not a flaw in you, it is how attention works, and the only fix is a deliberate second look.',
        'A practical move: read the same story from two outlets you expect to differ, and instead of scoring them, list what each chose to lead with. The list is more informative than the verdict.'
      ] },
    { title: 'Question four: Who else is reporting it?',
      paragraphs: [
        'Corroboration means a second, independent source has the same information. Independent is the load-bearing word. Twelve sites that all cite the same original report are not twelve sources, they are one source with an echo.',
        'Lateral reading is the technique: instead of scrutinizing the page in front of you, open new tabs and read about the page. What do other outlets say about this one? Who funds it? Has this specific claim been checked already? Professional fact-checkers work this way, and it is faster than reading the original page more carefully.',
        'The surprise for most students is how quickly it works. A short stretch of lateral reading settles most questions about whether something is worth taking seriously.'
      ] },
    { title: 'Question five: What would I need to know to be wrong?',
      paragraphs: [
        'The last question is aimed inward, and it is the one that separates a person who follows the news from a person who collects ammunition. You are asking what evidence would change your position, and whether you would recognize it if you saw it.',
        'This is not a demand that you have no views. It is a demand that your views be the kind of thing that could in principle be wrong. A position no evidence could touch is not a strong position, it is a closed one.',
        'In this class you will be asked for this in writing, regularly, and you will not be graded on which side you land. You will be graded on whether you can state the strongest version of the argument against you.'
      ] }
  ],

  // Make the Call. Constructed statements from the constructed council story.
  sort: {
    prompt: 'Fact, claim or opinion? Six statements from the constructed council story in the Source Lab.',
    options: ['Verifiable fact', 'Claim', 'Opinion'],
    items: [
      ['The council voted 5 to 2.', 'Verifiable fact',
        'A vote count is on the public record. The council minutes would settle it.'],
      ['The allocation was $1.4 million from the capital reserve.', 'Verifiable fact',
        'A dollar amount and the fund it came from can be checked against the budget documents.'],
      ['Construction will disrupt residents starting in March.', 'Claim',
        'The March start date is checkable, but "will disrupt" is a prediction. Nobody can check it yet.'],
      ['Mill Street costs have ballooned.', 'Claim',
        '"Ballooned" says the costs grew a lot compared with something. Neither write-up gives an earlier figure, so the word asserts more than the facts show.'],
      ['The council was right to prioritize road repair over the reserve balance.', 'Opinion',
        '"Right" is a judgment about what matters more. Evidence can inform it, but no record can settle it.'],
      ['Two members warned about the fund\'s balance.', 'Verifiable fact',
        'Whether they spoke is checkable in the minutes or a recording. Notice that "warned" is the writer\'s verb; "said" would claim less.']
    ]
  },

  questions: [],

  modules: {
    read: {
      title: 'The Five Questions',
      summary: 'The first three questions, and the words that go with them. You will use these all semester.',
      chapters: [0, 1, 2],
      terms: [
        ['Source', 'Who produced the story: the outlet, the reporter and the date. Not the website or app where you found it.'],
        ['Aggregator', 'A site or feed that passes along other outlets\' reporting, often with no reporter\'s name and no date.'],
        ['Claim', 'A statement someone wants you to accept.'],
        ['Evidence', 'What would let you check a claim.'],
        ['Framing', 'The choices made before a sentence is written: what to lead with, whom to quote first, which number goes in the headline.'],
        ['Corroboration', 'A second, independent source with the same information.'],
        ['Lateral reading', 'Leaving the page to find out about the page: who runs it, who funds it, and who else reports the claim.'],
        ['Primary source', 'The original a story describes: the study, the filing, the transcript, the document itself.']
      ]
    },
    watch: null,
    delivery: {
      title: 'Welcome to Current Events',
      summary: 'Six concept cards your teacher projects. What this class is, how a day runs, and why we start with five questions.',
      cards: [
        { title: 'What this class is',
          bullets: [
            'We study what is happening now, and how it got that way.',
            'The news changes every day. The skill of reading it does not.',
            'Nobody here is graded on which side they land. You are graded on evidence and reasoning.'
          ] },
        { title: 'How a class day runs',
          bullets: [
            'Before lunch: the unit. One topic, one page on this site.',
            'After lunch: CNN 10, then The Desk.',
            'The front page of this site shows today\'s plan, every class.'
          ] },
        { title: 'The Desk: The Lead and Your Pick',
          bullets: [
            'The Lead is one story the whole class works with.',
            'Your Pick is a story you choose. At least one in every two-week News Log is local.',
            'For each one: what happened, who reported it, and why it matters.'
          ] },
        { title: 'How your work gets turned in',
          bullets: [
            'You type on this site. Your answers save on the device you are using.',
            'Gather All My Work puts it all in one block. You paste that block into Canvas and submit.',
            'This site sends nothing. If it is not in Canvas, it has not been turned in.'
          ] },
        { title: 'Where we are going this spring',
          bullets: [
            'First, a look back at 2026.',
            'Then Social Media: how the apps make money, what they count, and who should make the rules.',
            'Then The Machine in the Room: artificial intelligence.'
          ] },
        { title: 'Why we start with five questions',
          bullets: [
            'Who is telling me this? What is fact, and what is a claim? What did they put first?',
            'Who else is reporting it? What would I need to know to be wrong?',
            'The goal is not to trust nothing. It is to tell good reporting from bad.'
          ] }
      ]
    },
    source: {
      title: 'Same Facts, Two Stories',
      summary: 'One council vote, written up two ways. We take it apart together from the projector.',
      chapters: [3],
      examples: {
        note: 'These are constructed teaching examples, not real articles: the town, the outlets and the vote are invented, and the framing is exaggerated so it is easy to see. Every fact in both is the same: the vote was 5 to 2, the budget line is $1.4 million, and construction would start in March.',
        items: [
          { name: 'Example A, The Riverside Ledger (constructed)',
            headline: 'Council approves $1.4M road repair, work to begin in March',
            lede: 'The city council voted 5 to 2 Tuesday to fund resurfacing on Mill Street, allocating $1.4 million from the capital reserve. Construction is scheduled to begin in March. Two members opposed, citing the reserve balance.' },
          { name: 'Example B, Channel 9 Action News (constructed)',
            headline: 'Council drains reserve fund over objections as Mill Street costs balloon',
            lede: 'Despite opposition, a divided council moved Tuesday to pull $1.4 million out of the city\'s capital reserve for Mill Street, with residents facing construction disruption starting in March. The 5 to 2 vote came after two members warned about the fund\'s balance.' }
        ]
      },
      steps: {
        label: 'Take it apart',
        items: [
          'Read both. Decide which one you would have believed first.',
          'Find the facts that are in both. How many votes? How much money? What month?',
          'Now find the words that are only in one of them.',
          'Look at the verbs in the headlines. What does each one want you to feel?',
          'Look at who or what comes first. What did each writer decide mattered most?'
        ]
      },
      stages: [
        { label: 'Then check your list',
          boxes: [
            { label: 'The same in both', text: [
              'The vote: 5 to 2.',
              'The money: $1.4 million, from the capital reserve.',
              'The start of construction: March.',
              'Two members opposed it because of the reserve.'
            ] },
            { label: 'Different', red: true, text: [
              'The verb: "approves" or "drains".',
              'The project: "road repair" or "costs balloon".',
              'The council: "voted" or "a divided council moved".',
              'What March means: work is "scheduled to begin", or residents are "facing construction disruption".',
              'The two members: "opposed" or "warned".'
            ] },
            { label: 'The point', text: 'Neither write-up says anything false. The difference is the choices, and choices are what framing means.' }
          ] },
        { label: 'If there is time: try it on a real one',
          lead: 'Pick a story from today\'s front page of this site, or one you saw this week. This is lateral reading.',
          boxes: [
            { label: 'Six steps', text: [
              'Open a new tab. Do not judge the page yet, and ignore how professional it looks.',
              'Search the name of the outlet, plus a word like "funding" or "owner". Who pays for it?',
              'Search the main claim in your own words. Who else reports it?',
              'Check whether the other results are independent, or all trace back to one report.',
              'Look for the primary source: the study, the filing, the transcript.',
              'Go back to the page, and decide what weight it has earned.'
            ] }
          ] }
      ]
    },
    trace: null,
    call: {
      title: 'Fact, Claim or Opinion?',
      summary: 'Sort six statements from the council story, then check yourself. Practice only.',
      sort: true
    },
    checkpoint: {
      title: 'Would I Know If I Were Wrong?',
      kind: 'Closing thought',
      summary: 'The fifth question. Nothing to write today.',
      chapters: [4]
    }
  }
};

const review = {
  n: 2,
  key: 'nl-t02',
  page: 'topic-02.html',
  date: '2027-01-07',
  submit: false,
  title: 'The Year in Review',
  subtitle: 'What one news network decided 2026 was about',
  skill: 'Framing, Sourcing',
  question: 'Who decides what a year was about?',
  reviewed: '2027-01-01',

  capture: {
    prefix: 'bcv2-news-literacy-t02-',
    textKey: 'text-{slot}',
    slot: 'nl-t02-q{n}',
    heading: 'BeCurrent | News Literacy | Topic 2'
  },

  learningTargets: [
    { skill: 'Framing', target: 'I can explain why a year in review is a set of choices, not a complete record.' },
    { skill: 'Sourcing', target: 'I can say who made the program I watched and who it was made for.' }
  ],
  successCriteria: [
    { criteria: 'I can name two stories the program chose and say why each one might have made the cut.' },
    { criteria: 'I can name one story from 2026 that I would have added.' }
  ],

  chapters: [
    { title: 'A year does not fit in one program',
      paragraphs: [
        'Every news network makes a year in review. It is a look back at the stories its editors think mattered most.',
        'Think about what that takes. A newsroom has a whole year of stories and one program to put them in. So somebody sits down and chooses. Which stories get in? Which one goes first? Which ones get a long look, and which ones get a few seconds? Which ones get cut?',
        'None of those choices makes the program false. Everything in it can be accurate, and it can still be one version of the year.',
        'That is question three from last class: what did they choose to put first? Today you get to ask it about an entire year.'
      ] },
    { title: 'What tends to get picked',
      paragraphs: [
        'Editors usually reach for the same few things. Events that affected a lot of people. Events that surprised everyone. Famous people. Endings and firsts. And, because this is television, events that somebody filmed.',
        'That last one matters more than it sounds. A slow change with no good pictures, like a price creeping up or a rule being rewritten, can matter more to your life than a dramatic event. It is also much harder to show. So it is easier to leave out.'
      ] }
  ],

  openingVideos: [
    { title: 'Ring in 2027 with a look back at 2026 | Year in Review',
      source: 'CBS News, on YouTube',
      url: 'https://www.youtube.com/live/oUUimIO83gA',
      thumb: 'assets/images/clips/yt-oUUimIO83gA.jpg',
      prompt: 'What does this program treat as the biggest story of 2026? How can you tell: where it is placed, how long it lasts, or how it is described?',
      note: 'We watch this together in class. The link is here if you were absent.' }
  ],

  questions: [],

  modules: {
    read: {
      title: 'A Year Is a Choice',
      summary: 'A short read before the program starts.',
      chapters: [0, 1],
      terms: [
        ['Year in review', 'A program or article that looks back at the stories its editors think mattered most.'],
        ['Editor', 'The person who decides which stories run, in what order, and how much room each one gets.'],
        ['News judgment', 'Deciding which events are worth reporting, and how big to make them.']
      ]
    },
    watch: {
      title: 'CBS News: Year in Review',
      kind: 'Watch together',
      summary: 'The main event today. Nothing to write and nothing to turn in.',
      lead: 'Before it starts, guess: which story do you think comes first?',
      videos: [0]
    },
    delivery: {
      title: 'How to Watch a Year in Review',
      summary: 'Four concept cards your teacher projects, before and after the program.',
      cards: [
        { title: 'Before: make a guess',
          bullets: [
            'What story do you think they will open with?',
            'What is one story from 2026 you would put in no matter what?',
            'Keep both in your head. You are checking them as you watch.'
          ] },
        { title: 'During: watch the choices',
          bullets: [
            'What came first? What came last?',
            'Which stories got a long look, and which ones flew by?',
            'Who got to speak: officials, experts, or people it happened to?'
          ] },
        { title: 'After: what was missing?',
          bullets: [
            'Was your story in it?',
            'What from your own community, or from another part of the world, was not?',
            'Is a story left out because it did not matter, or because it was hard to show?'
          ] },
        { title: 'Same year, different list',
          bullets: [
            'Another network had the same year to work with. Would its list match?',
            'The stories on both lists are probably the safest answer to "what mattered".',
            'The differences show you each newsroom\'s judgment.'
          ] }
      ]
    },
    source: null,
    trace: null,
    call: null,
    checkpoint: {
      title: 'One Question to Leave With',
      kind: 'Closing thought',
      summary: 'Nothing to write. Something to notice.',
      boxes: [
        { label: 'Think about', text: 'If you made a year in review of 2026 for people your age, what would go first? Would an adult\'s list look the same? Why not?' },
        { label: 'Next class', text: 'How did you find out about most of those stories when they happened? For a lot of people, the honest answer is an app. That is where we go next.' }
      ]
    }
  }
};

module.exports = {
  meta: {
    unit: 'News Literacy',
    unitKey: 'news-literacy',
    code: 'NL',
    course: 'CURRENT EVENTS',
    overview: 'Two class days to start the semester. First, what this course is and the five questions it runs on. Then a look back at 2026, watched with those questions in hand. Nothing to turn in yet.',
    terminalQuestion: 'How do you decide whether a news story has earned your trust?'
  },
  topics: [topic, review]
};

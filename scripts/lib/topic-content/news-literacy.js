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
 * One class day, the same as the fall's News Literacy day (Jeff, 2026-12-17: "same
 * number of days as last semester"; the fall schedule has one, August 10). Spring
 * starts January 6, 2027 with this unit.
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
  date: '2027-01-06',
  title: 'How to Read the News',
  subtitle: 'The five questions you will ask about every story this year',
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
    { skill: 'Framing', target: 'I can explain how two outlets reporting the same facts can leave readers with different impressions.' },
    { skill: 'Corroboration', target: 'I can check a surprising claim against a second independent source before repeating it.' }
  ],
  successCriteria: [
    { criteria: 'I can name the outlet, the reporter, and the date on any story I read.' },
    { criteria: 'I can point to the sentence in a story that would change my mind if it turned out to be false.' },
    { criteria: 'I can rewrite a headline two ways, both accurate, that push a reader in opposite directions.' },
    { criteria: 'I can describe the lateral reading steps I took, not just the conclusion I reached.' }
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

  questions: [
    { skill: 'Sourcing',
      text: 'Pick a news story from this week. Name the outlet, the reporter, and the date, then explain how many layers sat between you and the original event when you first encountered it.',
      startHere: 'Look for the reporter\'s name and the date near the top. If the story reached you through a post or an app, count each step back to the outlet.' },
    { skill: 'Claim and Evidence',
      text: 'From that same story, quote one sentence that is a checkable fact and one that is a claim. Explain what evidence would settle the second one.',
      startHere: 'A checkable fact usually has a number, a name, a date or a place you could look up.' },
    { skill: 'Framing',
      text: 'Write two headlines for that story. Both must be accurate, and they must push a reader in opposite directions. Then say which one you would have written without thinking about it, and why.' },
    { skill: 'Framing',
      text: 'Both write-ups contain the same facts and neither states anything false. List every framing choice you can find that differs between them, headline verbs included. Then name which version you found more trustworthy on first read, and try to say honestly why.' },
    { skill: 'Corroboration',
      text: 'Run the six lateral reading steps on any story you have seen this week that surprised you. Report what you found at each step, how long the whole thing took, and whether your view of the story changed. If it did not change, say what would have changed it.' },
    { skill: 'Claim and Evidence',
      text: 'For the two statements in the sort you found hardest to place, name the test you used and explain what extra information would let you decide.' },
    { skill: 'Framing',
      text: 'Should a social platform label a post that is accurate but misleading? Take a position and give your reason. Then write the strongest argument against your position, and say whether it changes your answer.' },
    { skill: 'Metacognition',
      text: 'In one connected paragraph of six to ten sentences, answer all three: Which of the five questions do you personally skip when a story confirms what you already think? Why is "twelve sites reported it" weaker evidence than it sounds? Give an example of a true headline that misleads, and explain how it misleads. Name the specific evidence that would change your mind on the second one.' }
  ],

  modules: {
    read: {
      title: 'The Five Questions',
      summary: 'The first three questions, the words that go with them, and a story of your own to try them on.',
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
      ],
      questions: [1, 2, 3]
    },
    // No clips yet: Week 01 had none, and a clip is never added without a real link.
    watch: null,
    delivery: {
      title: 'Where These Habits Came From',
      summary: 'Five concept cards your teacher projects. Open any card large.',
      cards: [
        { title: 'The verification norm is young',
          bullets: [
            'For most of the history of printed news, the point was partisan advocacy, not neutrality.',
            'Verifying a claim before printing it, and separating news from opinion, hardened into a professional norm largely across the late 1800s and early 1900s.',
            'It was a response to a specific problem: papers competing on sensation were getting caught out.'
          ] },
        { title: 'Wire services made facts portable',
          bullets: [
            'Cooperative wire services sold the same dispatch to papers across the political spectrum.',
            'A story printable by outlets that disagreed had to strip out the advocacy. Commercial pressure pushed toward plainer prose.',
            'So "many outlets carry it" has often meant one wire dispatch, widely reprinted.'
          ] },
        { title: 'Broadcast made the audience one room',
          bullets: [
            'Radio and then television compressed the news into a shared national moment, chosen by a small number of editors.',
            'For a while, most people saw roughly the same stories on the same evening.',
            'That concentrated framing power. Some of what people remember as trustworthiness was a lack of alternatives.'
          ] },
        { title: 'Then publishing became free',
          bullets: [
            'When distribution cost almost nothing, the bottleneck moved from printing to attention.',
            'What competes now is the ability to be clicked, which rewards emotional intensity.',
            'Looking professional became free, so judging a page by its looks stopped working. Lateral reading replaced it.'
          ] },
        { title: 'Which is why the five questions',
          bullets: [
            'Each question targets a failure the history produced: layers between you and the event, claims dressed as facts, invisible framing, and echo mistaken for confirmation.',
            'The fifth question targets you, because people apply scrutiny unevenly, hardest to what they already dislike.',
            'The goal is not cynicism. It is a reader who can tell good reporting from bad.'
          ] }
      ]
    },
    source: {
      title: 'Same Facts, Two Stories',
      summary: 'Two constructed write-ups of one council vote, then six steps of lateral reading on a story you choose.',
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
        label: 'Lateral reading, six steps',
        items: [
          'Open a new tab. Do not evaluate the original page yet, and ignore how professional it looks.',
          'Search the name of the outlet, plus a word like "funding" or "owner". Who pays for it, and who founded it?',
          'Search the central claim itself, in your own words, not the outlet\'s. Who else reports it?',
          'Check whether the other results are independent, or all trace back to the same original report.',
          'Look for the primary source: the study, the filing, the transcript, the actual document being described.',
          'Now go back to the original page, and decide what weight it has earned.'
        ]
      },
      questions: [4, 5]
    },
    trace: null,
    call: {
      title: 'Fact, Claim or Opinion?',
      summary: 'Sort six statements from the council story, then take a position in writing.',
      sort: true,
      questions: [6, 7]
    },
    checkpoint: {
      title: 'Would I Know If I Were Wrong?',
      summary: 'The fifth question, then one connected paragraph and your confidence.',
      chapters: [4],
      confidence: true,
      questions: [8]
    }
  }
};

module.exports = {
  meta: {
    unit: 'News Literacy',
    unitKey: 'news-literacy',
    code: 'NL',
    course: 'CURRENT EVENTS',
    overview: 'One class day that teaches the method the rest of the course uses: five questions to ask about every story, and the habit of checking a claim before repeating it.',
    terminalQuestion: 'How do you decide whether a news story has earned your trust?'
  },
  topics: [topic]
};

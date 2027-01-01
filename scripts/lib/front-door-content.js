'use strict';
/**
 * The front door's unit shelves (revamp Phase 2, docs/revamp/BUILD-PLAN.md).
 *
 * The order is a teaching decision, not a rule (Jeff, 2026-12-17): spring 2027
 * opens on January 5 with News Literacy, then the redesigned Social Media, then The
 * Machine in the Room (Jeff, 2027-01-01). Units that
 * are finished sit on the Earlier units shelf, open for review. Moving a unit
 * between shelves is a one-line change here, then `npm run build:index`.
 *
 * A unit with a content file takes its question and topic count from it, so the
 * card cannot disagree with the unit. `question` here is only for a unit without
 * one (Ukraine), and is the wording the old front door used. `folder` names where
 * the content file lives: unit-content/ by default, topic-content/ for a unit
 * written natively for the topic layout.
 */
module.exports = {
  current: [
    {
      code: 'NL',
      content: 'news-literacy',
      folder: 'topic-content',
      title: 'How to Read the News',
      type: 'Orientation',
      status: 'Up first this spring',
      size: 'Opens January 5'
    },
    {
      code: 'SM',
      content: 'social-media',
      folder: 'topic-content',
      type: 'Investigation',
      status: 'Starts January 11'
    },
    {
      code: 'AI',
      content: 'ai',
      type: 'Investigation',
      status: 'After Social Media'
    }
  ],
  earlier: [
    { code: 'MT', content: 'midterms', type: 'Civics', status: 'Open for review' },
    { code: 'IR', content: 'iran', type: 'Reverse History', status: 'Open for review' },
    {
      code: 'UA',
      name: 'The War in Ukraine',
      href: 'ukraine/index.html',
      type: 'Reverse History',
      status: 'Open for review',
      question: 'Start with the war as it exists now, then trace backward through 2022, 2014 and Ukraine\u2019s post-Soviet choices.',
      size: '6 topics'
    }
  ]
};

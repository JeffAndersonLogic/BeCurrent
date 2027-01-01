'use strict';

/**
 * Social Media, redesigned for spring 2027 (Jeff, 2027-01-01): "the entire unit that
 * was social media before needs to be redesigned into that new module format. Each
 * day is a topic." Written natively for the topic layout (docs/revamp/BUILD-PLAN.md),
 * drawn by scripts/build-topics.js at social-media/.
 *
 * What changed from the fall unit (scripts/lib/unit-content/social-media.js, kept
 * because its Briefs still answer last semester's Canvas assignments):
 *   - The film opens the unit and gets two full days, watched only, nothing filed.
 *   - Four topics follow. "How a Lie Travels" was dropped (Jeff, 2027-01-01).
 *   - Topic 6 is the study guide day. The unit exam is February 1 and is NOT in this
 *     repository: it lives in AndersonLogic-OS, because this one is public.
 *
 * The reading in Topics 3 and 4 and the four positions in Topic 5 are adapted from
 * the fall Briefs. Two things the fall text said are corrected here: the 1990s
 * argument over television DID end in a law (the 1996 Telecommunications Act required
 * the V-chip), and the rules for minors are no longer hypothetical in Indiana.
 *
 * Quoted passages were read in the original on 2027-01-01 and are short excerpts with
 * a link. Anything about Indiana's law carries its date, because a court may change
 * it during the unit. Recheck Topic 5 before teaching it.
 *
 * The film's title is withheld from every student page, schedule entry and Canvas
 * document (withholdTitles, checked by validate.js).
 *
 * Saved-answer keys are new (`bcv2-social-media-s27-...`): nothing a fall student
 * typed can appear for a spring one.
 */

const capture = n => ({
  prefix: `bcv2-social-media-s27-t0${n}-`,
  textKey: 'text-{slot}',
  sortKey: 'sort-{n}',
  slot: `sm27-t${n}-q{n}`,
  label: 'Question {n}',
  sortSlot: `sm27-t${n}-sort`,
  sortLabel: `Social Media Topic ${n} / practice sort`,
  heading: `BeCurrent | Social Media | Topic ${n}`
});

const META_FILING = 'https://fortune.com/company-assets/1548/quartr/annual-report-10-k-b7912-2026-01-29-11-26-03.pdf';

// ── Topic 1: the film ────────────────────────────────────────────────────────
const film = {
  n: 1,
  key: 'sm27-t01',
  page: 'topic-01.html',
  date: '2027-01-11',
  dates: ['2027-01-11', '2027-01-13'],
  submit: false,
  title: 'Somebody Made a Film About This',
  subtitle: 'Your job is not to agree with it',
  skill: 'Sourcing, Persuasion, Cause and Effect',
  question: 'What does this film want you to believe, and how does it try to get you there?',
  withholdTitles: ['The Social Dilemma'],
  capture: capture(1),

  learningTargets: [
    { skill: 'Sourcing', target: 'I can identify who made this film, who speaks in it, and what each of them has to gain.' },
    { skill: 'Persuasion', target: 'I can name a persuasion technique the film uses and explain how it works on a viewer.' },
    { skill: 'Cause and Effect', target: 'I can separate what the film proves from what it only suggests.' }
  ],
  successCriteria: [
    { criteria: 'I can point to one thing in the film that tells me what it wants me to believe.' },
    { criteria: 'I can name one specific scene and the technique it uses on me.' },
    { criteria: 'I can state one claim the film makes that I would want to check.' }
  ],

  chapters: [
    { title: 'Before it starts',
      paragraphs: [
        'We are starting this unit with a film. All of it, over two class days.',
        'Your job is not to agree with it. It is not to disagree with it either. Your job is to take it apart: find out how it works and what it wants from you.',
        'Every film was made by somebody, for a reason, with money from somewhere. That does not make it wrong. It does mean the five questions apply to it, the same as they apply to a news story.',
        'After the film, we spend four classes checking it. Where does the money really come from? What do the apps really count? What does the research really say? And who should get to make the rules?'
      ] },
    { title: 'Acted scenes and real interviews',
      paragraphs: [
        'This film mixes two kinds of scenes. Some are interviews with real people who worked at real companies. Others are acted: written by a screenwriter and played by actors.',
        'An interview can be evidence. An acted scene cannot. It can show you what an idea would feel like, but it cannot show you that the idea is true.',
        'Both kinds will work on you. Notice which one is working when you feel something.'
      ] }
  ],

  questions: [],

  modules: {
    read: {
      title: 'How to Watch This',
      summary: 'A short read before the film starts.',
      chapters: [0, 1],
      terms: [
        ['Documentary', 'A film about real people and events. It is still made from choices: who speaks, what is cut, what music plays.'],
        ['Dramatization', 'A scene that is acted out to show what something might look like.'],
        ['Persuasion technique', 'A method for getting a viewer to feel or believe something, such as scary music, an expert, or a sad story.'],
        ['Claim', 'A statement someone wants you to accept.']
      ]
    },
    watch: {
      title: 'The Film',
      kind: 'Watch together',
      summary: 'We watch the whole thing together, half each day. Nothing to write and nothing to turn in.',
      boxes: [
        { label: 'Day one: keep these in your head', text: [
          'Who is talking? What job did they have, and what do they do now?',
          'What is the film most worried about?',
          'When does the music change, and what does that do to you?'
        ] },
        { label: 'Day two: keep these in your head', text: [
          'Which scenes are acted? What are they there to do?',
          'Which one claim would you most want to check?',
          'Who is missing? Is there anyone you expected to hear from who never speaks?'
        ] },
        { label: 'If you were absent', text: 'The film is only shown in class. Check with your teacher about the part you missed, and read the concept cards on this page.' }
      ]
    },
    delivery: {
      title: 'Take the Film Apart',
      summary: 'Five concept cards your teacher projects: two before the film, three after it.',
      cards: [
        { title: 'The question for the whole unit',
          bullets: [
            'Who should get to decide what a platform is allowed to do to your attention?',
            'You, your parents, the company, or the government?',
            'You will answer this at the end. The film is the first voice you hear, not the last.'
          ] },
        { title: 'Three jobs while you watch',
          bullets: [
            'Who is speaking, and what do they have to gain?',
            'What is this scene doing to make me feel something?',
            'Is this proved, or is it only suggested?'
          ] },
        { title: 'How a film persuades',
          bullets: [
            'Music and lighting tell you how to feel before anyone has made a point.',
            'An insider who changed sides sounds more believable than an outsider.',
            'One family\'s story feels bigger than a number, even when the number covers millions of people.'
          ] },
        { title: 'Proved, or suggested?',
          bullets: [
            'Proved: the film shows you evidence you could check somewhere else.',
            'Suggested: two things are shown side by side, and you connect them yourself.',
            'Suggested things can still be true. They need checking.'
          ] },
        { title: 'What we check next',
          bullets: [
            'Topic 2: where the money comes from.',
            'Topic 3: what the app counts, and what it does with the count.',
            'Topics 4 and 5: what the research says, and who should decide.'
          ] }
      ]
    },
    source: null,
    trace: null,
    call: null,
    checkpoint: {
      title: 'One Claim to Carry Forward',
      kind: 'Closing thought',
      summary: 'Nothing to write today. Pick one thing to remember.',
      boxes: [
        { label: 'When the film ends', text: 'Pick one claim from the film that you want to check. Hold on to it. You will have four classes to find out whether it holds up.' },
        { label: 'One fair question', text: 'The film warns you about products built to hold your attention. What did the film do to hold your attention?' }
      ]
    }
  }
};

// ── Topic 2: money ───────────────────────────────────────────────────────────
const money = {
  n: 2,
  key: 'sm27-t02',
  page: 'topic-02.html',
  date: '2027-01-15',
  title: 'Where the Money Comes From',
  subtitle: 'Follow the money backward, one step at a time',
  skill: 'Cause and Effect',
  question: 'If the app is free, who is paying, and what are they buying?',
  reviewed: '2027-01-01',
  capture: capture(2),

  learningTargets: [
    { skill: 'Cause and Effect', target: 'I can trace the chain that connects me opening a free app to a company getting paid.' },
    { skill: 'Cause and Effect', target: 'I can explain what a company gets from me when I pay it no money at all.' },
    { skill: 'Sourcing', target: 'I can use a company\'s own official documents as evidence about that company.' }
  ],
  successCriteria: [
    { criteria: 'I can build a chain with at least four links and no gap I cannot explain.' },
    { criteria: 'I can name who pays, what they are buying, and what I give.' },
    { criteria: 'I can quote or describe one thing a company says about its own money.' }
  ],

  chapters: [
    { title: 'Free is not the same as no cost',
      paragraphs: [
        'Think of the apps you opened today that did not charge you. Now think about what they cost to run: thousands of employees, buildings full of computers, lawyers. Somebody is paying for all of that. These companies are not charities.',
        'For most big social media apps, the answer is advertisers. A shoe company, a movie studio, a pizza place down the road. They pay the platform to put an ad in front of people.',
        'So the platform has two groups to keep happy. The people who use it, and the people who pay for it. Those are not the same people.'
      ] },
    { title: 'What exactly is being sold?',
      paragraphs: [
        'You may have heard this saying: if it is free, you are the product. It is close, but it is not quite right. Nobody is buying you.',
        'What an advertiser buys is a chance at your attention, aimed at the right person. A bike shop does not want to show its ad to everybody. It wants people nearby who already look at bikes. The platform can find those people, because it has been counting what everyone does.',
        'So you give two things. Your time, because an ad only works if somebody is there to see it. And information about what you do, because that is how the ad gets aimed.',
        'Now look at it from the company\'s side. If you close the app, there is nobody to show the ad to. More time in the app means more ads seen, and more information to aim the next one. That is why keeping you there matters so much. It is not a secret plan. It is how the business works.'
      ] },
    { title: 'Read the chain backward',
      paragraphs: [
        'Start at the end, with a company getting paid. Then keep asking one question: what had to happen right before this?',
        'Each answer is one link. If you cannot say how you got from one link to the next, there is a gap, and a gap means a link is missing.'
      ] }
  ],

  openingVideos: [
    { title: 'How Social Media Apps Use Design Tricks To Hook You',
      source: 'Above the Noise, KQED and PBS',
      url: 'https://www.pbs.org/video/how-social-media-apps-use-design-tricks-to-hook-you-q0unez/',
      thumb: 'assets/images/clips/pbs-above-the-noise-design-tricks.jpg',
      duration: '8:15',
      prompt: 'Which design tricks does it name? For each one, ask how it keeps a person in the app longer.' }
  ],

  desks: [
    { id: 'filing',
      title: 'The company, in its own words',
      directions: 'Every big public company in the United States has to file a yearly report with the government and its investors. It has to say how it makes money and what could go wrong. Both passages come from the report filed in January 2026 by Meta, the company that owns Instagram and Facebook.',
      cards: [
        { id: 'a', title: 'Where the money comes from', author: 'Meta Platforms, annual report (Form 10-K) for 2025', date: 'January 2026',
          excerpt: 'We generate substantially all of our revenue from advertising.',
          location: 'Risk Factors section.', excerptNote: '"Revenue" means the money a company brings in. "Substantially all" means nearly all.',
          summary: 'The same report lists about $196 billion from advertising in 2025, out of about $201 billion in all. That is roughly 98 cents of every dollar.',
          limit: 'This is one company. Other apps may earn money in other ways, such as subscriptions or a cut of sales.',
          url: META_FILING },
        { id: 'b', title: 'What the company worries about', author: 'Meta Platforms, annual report (Form 10-K) for 2025', date: 'January 2026',
          excerpt: 'If we fail to retain existing users or add new users, or if our users decrease their level of engagement with our products, our revenue, financial results, and business may be significantly harmed.',
          location: 'Risk Factors section, in a heading.', excerptNote: '"Retain" means keep. "Engagement" means how much people use and react to the app.',
          summary: 'A risk factor is a warning to investors. Here the company tells them what would hurt its business: people leaving, or people using the apps less.',
          limit: 'It shows that time and use matter to the business. It does not show how any one feature was designed, or what anyone was thinking.',
          url: META_FILING }
      ] }
  ],

  sort: {
    prompt: 'Who pays, and with what? Put each one where it belongs.',
    options: ['Pays money', 'Gives attention and information', 'Gets paid'],
    items: [
      ['A student scrolling a free video app', 'Gives attention and information', 'No money changes hands, but the app gets time it can sell and signals it can use to aim ads.'],
      ['A shoe company running an ad on the app', 'Pays money', 'The advertiser is the paying customer.'],
      ['The company that owns the app, when it shows that ad', 'Gets paid', 'Showing ads is what the advertiser paid for.'],
      ['A local pizza place that pays to boost its post', 'Pays money', 'A boosted post is an ad. Small businesses are customers too.'],
      ['A person who pays every month for a version with no ads', 'Pays money', 'This user is a paying customer. Notice how the business changes when the user is the one who pays.'],
      ['A creator who earns a share of ad money', 'Gets paid', 'The creator helps keep people watching, and gets part of what the ads bring in.']
    ]
  },

  questions: [
    { skill: 'Cause and Effect', text: 'Name one free app you used this week. What does the company get from you, if it is not getting money?',
      startHere: 'Name the app, then name two things you give it.', pushFurther: 'Which of the two is worth more to the company? Explain why.' },
    { skill: 'Cause and Effect', text: 'Name one design trick from the clip. How does it keep a person in the app longer?',
      startHere: 'Name the trick, then finish this: "It keeps you there because..."', pushFurther: 'Say how you would redesign the feature so it was easier to stop.' },
    { skill: 'Sourcing', text: 'Use Source A and Source B. In your own words, what does this company say would hurt it, and why would that hurt?',
      startHere: 'Start with Source B. Then use Source A to explain why people leaving costs money.', pushFurther: 'Why might a report to investors be more honest about this than an advertisement would be?' },
    { skill: 'Independent research', text: 'Pick a different free app, one that Meta does not own. Find an official source that says how it makes money: a page from the company, a help page, or an investor report. Name the source and write what it says.',
      startHere: 'Search the app\'s name plus "how we make money" or "advertising". Check that the page belongs to the company.', pushFurther: 'Does this company depend on ads as much as Meta does? Say what you would need to know to be sure.' },
    { skill: 'Cause and Effect', text: 'Build the chain for the app you chose in Question 1. Start with the company getting paid and go backward to you opening the app. Use at least four links.',
      startHere: 'Number your links. For each one ask: what had to happen right before this?', pushFurther: 'Find the weakest link in your chain. What happens to the rest if it breaks?' },
    { skill: 'Explanation', text: 'CHECKPOINT: "If it is free, you are the product." Explain what this saying gets right and one thing it gets wrong or leaves out. Use one piece of evidence from today.',
      startHere: 'Two parts: what is right about it, then what is missing. Name a source, the clip, or the sort as your evidence.', pushFurther: 'Write a better version of the saying.' }
  ],

  modules: {
    read: {
      title: 'Free Is Not the Same as No Cost',
      summary: 'Who keeps a free app running, and what they are buying.',
      chapters: [0, 1],
      terms: [
        ['Advertiser', 'A business that pays to put its message in front of people.'],
        ['Revenue', 'The money a company brings in.'],
        ['Attention', 'The time and focus you give something. It is what an ad needs.'],
        ['Engagement', 'How much people use and react to an app: watching, liking, sharing, coming back.'],
        ['Targeting', 'Choosing who sees an ad, based on what is known about them.'],
        ['Business model', 'The way a company makes its money.']
      ],
      questions: [1]
    },
    watch: {
      title: 'The Tricks That Keep You There',
      summary: 'One clip on how the design of an app holds your attention.',
      videos: [0],
      questions: [2]
    },
    delivery: {
      title: 'Follow the Money',
      summary: 'Five concept cards your teacher projects. Open any card large.',
      cards: [
        { title: 'Two groups, one app',
          bullets: [
            'The people who use the app mostly do not pay for it.',
            'The people who pay for it are advertisers.',
            'When those two groups want different things, which one does the company listen to?'
          ] },
        { title: 'Nearly all of it is ads',
          bullets: [
            'In 2025, Meta brought in about $201 billion.',
            'About $196 billion of that came from advertising.',
            'That number comes from the company\'s own yearly report.'
          ],
          image: { src: '../assets/images/units/social-media/meta-revenue-2025.svg', width: 960, height: 420,
            alt: 'One bar showing Meta\'s 2025 revenue. Advertising is 196 billion dollars of 201 billion, about 98 percent. Everything else is about 5 billion.',
            credit: 'Drawn for BeCurrent. Data: Meta Platforms, Form 10-K for 2025.' } },
        { title: 'What an advertiser buys',
          bullets: [
            'Not you. A chance at your attention.',
            'Aimed: shown to the people most likely to care.',
            'Meta says advertisers pay by how often an ad is shown, or by actions such as clicks.'
          ] },
        { title: 'Why your time matters so much',
          bullets: [
            'No one in the app means no one to show an ad to.',
            'More time means more ads seen, and more information to aim the next one.',
            'So a feature that keeps you there is worth money, even if nobody calls it that.'
          ] },
        { title: 'Say it as a chain',
          bullets: [
            'A complete answer shows the steps, not just the start and the end.',
            '"They make money off us" is an outcome.',
            '"The app counts what I watch, uses it to aim an ad, and the advertiser pays" is a chain.'
          ] }
      ]
    },
    source: {
      title: 'Read the Company\'s Own Report',
      summary: 'Two passages from an official filing, then you investigate a company of your own.',
      stages: [
        { label: 'Part 1 of 2 · Read the filing', desk: 'filing', questions: [3] },
        { label: 'Part 2 of 2 · Your own research', lead: 'Now do the same thing with a different app. An official page from the company is the best evidence of what the company says.',
          boxes: [{ label: 'Check before you write', text: [
            'Does the page belong to the company? Look at the web address.',
            'Is there a date on it?',
            'If the page is an ad for advertisers, what does it promise them?'
          ] }], questions: [4] }
      ]
    },
    trace: {
      title: 'Build the Chain Backward',
      kind: 'Cause and effect',
      summary: 'From a company getting paid, back to you opening an app.',
      chapters: [2],
      links: [
        { effect: 'The company that owns the app gets paid.', cause: 'An advertiser paid to have its ad shown.' },
        { effect: 'The advertiser chose this app.', cause: 'The app can aim the ad at people likely to care.' },
        { effect: 'The app can aim the ad.', cause: '?' }
      ],
      questions: [5]
    },
    call: {
      title: 'Who Pays, and With What?',
      summary: 'A quick sort. Practice only.',
      sort: true
    },
    checkpoint: {
      title: 'Are You the Product?',
      summary: 'Test a famous saying, then rate how well you understand today.',
      confidence: true,
      questions: [6]
    }
  }
};

// ── Topic 3: the algorithm ───────────────────────────────────────────────────
const algorithm = {
  n: 3,
  key: 'sm27-t03',
  page: 'topic-03.html',
  date: '2027-01-20',
  title: 'Inside the Algorithm Box',
  subtitle: 'What the app counts, and what it does with the count',
  skill: 'Cause and Effect, Hypotheses',
  question: 'Why do two people who open the same app at the same second see different things?',
  reviewed: '2027-01-01',
  capture: capture(3),

  learningTargets: [
    { skill: 'Cause and Effect', target: 'I can name what an app counts about me when I have not posted, liked, or commented on anything.' },
    { skill: 'Cause and Effect', target: 'I can explain the feedback loop that makes an app better at holding my attention the longer I use it.' },
    { skill: 'Hypotheses', target: 'I can explain that a ranking system pushes on a number a person chose, and predict what that choice costs.' }
  ],
  successCriteria: [
    { criteria: 'I can list three signals an app collects without me sending it anything.' },
    { criteria: 'I can explain why two people see different feeds, using the words "signal" and "ranking".' },
    { criteria: 'I can name a number an app could push on, and say what would go wrong with that choice.' }
  ],

  chapters: [
    { title: 'The app is counting, and you are not posting',
      paragraphs: [
        'Last class, your chain had a step where the app finds out what you care about. Today we open that step and look inside.',
        'A signal is anything you do that the app can count. Some signals are obvious. A like is a signal. A comment is a signal. A share is a bigger one.',
        'The quiet ones matter more. How long you watched before you scrolled away. Whether you watched it twice. Whether you turned the sound on. Whether you stopped and went back up. How fast you scrolled past the thing before it.',
        'Notice what the quiet ones have in common. You did not choose to send any of them. You just used the app, and the app counted. You do not have to tell an app anything for it to learn about you. Watching is information.'
      ] },
    { title: 'It is not reading your mind. It is reading the crowd.',
      paragraphs: [
        'People often say the app knows them. Mostly it does not. It knows people who behave like them.',
        'Here is the basic move. The app finds other users whose signals look like yours. Then it shows you things those people stopped on. It is not a guess about your personality. It is a bet based on a crowd.',
        'That is why a feed can feel eerie when nothing spooky has happened. You saw an ad for a water bottle because a lot of people who scroll like you bought that water bottle. Nobody read your thoughts. A computer sorted you into a group.'
      ] },
    { title: 'The loop, and the number nobody voted on',
      paragraphs: [
        'A feedback loop is when the result of something becomes the cause of the next thing. The app shows you something. You stop on it. That stop is a new signal. So the next thing it shows you is better aimed. You stop again.',
        'To optimize means to push a number as high as it will go. Every ranking system pushes on something, and a person picked what. It might be time in the app, or videos finished, or days in a row you come back.',
        'Companies find out what works by running an A/B test. They show version A to some users and version B to others, then keep the one that did better. You have almost certainly been in one of these tests without knowing it.',
        'So the system is not trying to make you happy, and it is not trying to make you miserable. It is trying to move a number that somebody chose. Whether that number is good for you is a separate question, and somebody has to ask it.'
      ] },
    { title: 'Feeds used to be in time order',
      paragraphs: [
        'Ranking means putting things in an order somebody chose. The other option is chronological: newest first, oldest last, no choosing.',
        'Instagram showed posts in time order until 2016. Then it switched to ranking. The company said people were missing most of what was in their feeds, and ranking would help them see what they cared about. That was a real problem, and ranking was a real fix for it. It was also a fix that kept people in the app.',
        'Time order did not disappear. Instagram brought back feeds in time order in 2022, as an option you have to choose.',
        'So the useful question is not "why did ranking win?" It is "why is ranking what you get if you never touch the settings?"'
      ] }
  ],

  openingVideos: [
    { title: 'Who (or What) Controls What You See On Social Media?',
      source: 'Above the Noise, KQED and PBS',
      url: 'https://www.pbs.org/video/who-or-what-controls-what-you-see-on-social-media-9nyoa1/',
      thumb: 'assets/images/clips/pbs-above-the-noise-controls-what-you-see.jpg',
      duration: '8:48',
      prompt: 'Who, or what, decides what shows up in a feed? Listen for what the system is trying to do.' }
  ],

  desks: [
    { id: 'tiktok',
      title: 'How one company explains its own feed',
      directions: 'In 2020, TikTok published an explanation of how its For You feed chooses videos. Read one sentence from it slowly. The company is describing its own product, so this is strong evidence of what it says, and it is also something it chose to publish.',
      cards: [
        { id: 'a', title: 'How TikTok recommends videos #ForYou', author: 'TikTok Newsroom', date: 'June 18, 2020',
          excerpt: 'A strong indicator of interest, such as whether a user finishes watching a longer video from beginning to end, would receive greater weight than a weak indicator, such as whether the video\'s viewer and creator are both in the same country.',
          location: 'From the section on what shapes the feed.', excerptNote: '"Indicator" here means the same thing as signal. "Greater weight" means it counts for more.',
          summary: 'TikTok says some signals count more than others, and that finishing a longer video is one of the strong ones.',
          limit: 'It is from 2020, and it does not give the full recipe or say what has changed since.',
          url: 'https://newsroom.tiktok.com/en-us/how-tiktok-recommends-videos-for-you' }
      ] }
  ],

  sort: {
    prompt: 'Did you send it on purpose, or did the app just count it?',
    options: ['You sent it on purpose', 'The app counted it'],
    items: [
      ['You tapped the heart on a post.', 'You sent it on purpose', 'You meant to react, and you know the app saw it.'],
      ['You watched a video all the way to the end.', 'The app counted it', 'You were only watching. TikTok calls this a strong sign of interest.'],
      ['You left a comment.', 'You sent it on purpose', 'A comment is a choice, and everyone can see it.'],
      ['You scrolled past a post very quickly.', 'The app counted it', 'Skipping is information too. It tells the app what not to show.'],
      ['You followed an account.', 'You sent it on purpose', 'Following is a direct request to see more.'],
      ['You stopped, went back up, and looked again.', 'The app counted it', 'Nobody thinks of this as telling the app anything. The app can count it anyway.']
    ]
  },

  questions: [
    { skill: 'Cause and Effect', text: 'Name three things an app can count about you when you have not posted, liked, or commented on anything.',
      startHere: 'Three things is the whole answer. A list is fine.', pushFurther: 'For each one, say what the app could figure out from it.' },
    { skill: 'Explanation', text: 'According to the clip, who or what controls what shows up in a feed? Use one example from the clip.',
      startHere: 'Name what does the choosing, then give the example.', pushFurther: 'Does the clip think this is a problem? Say how you can tell.' },
    { skill: 'Evidence', text: 'Use the TikTok passage. Why would finishing a long video tell the app more about you than which country you are in?',
      startHere: 'Think about how many people share your country, and how many finished that exact video.', pushFurther: 'What can\'t the app know, even when you watch to the end? Think of a reason somebody might finish a video they did not like.' },
    { skill: 'Independent research', text: 'Pick one app. Find one setting that changes what its feed shows you, using the app itself or the company\'s help pages. Name the setting, say where you found it, and say what it changes.',
      startHere: 'Search the app\'s name plus "help" and "following feed", "reset recommendations" or "not interested".', pushFurther: 'Was the setting easy to find? What does that tell you about what the company wants you to use?' },
    { skill: 'Hypotheses', text: 'Every ranking system pushes on a number that a person chose. If you ran the app, what number would you pick, and what would go wrong with your choice?',
      startHere: 'Pick a number and name one problem with it.', pushFurther: 'Name a number that would be good for users and bad for the company, and explain the conflict.' },
    { skill: 'Cause and Effect', text: 'CHECKPOINT: Two people open the same app at the same second and see different things. Explain why. Use the words "signal" and "feedback loop".',
      startHere: 'Start with what the app counted about each person. Then explain how that changes what it shows next.', pushFurther: 'Say what would happen to the loop if one of them scrolled completely at random for a week.' }
  ],

  modules: {
    read: {
      title: 'The App Is Counting',
      summary: 'What gets counted, how the app uses a crowd, and the loop that follows.',
      chapters: [0, 1, 2],
      terms: [
        ['Signal', 'Anything you do that the app can count.'],
        ['Ranking', 'Putting posts in an order somebody chose, instead of time order.'],
        ['Algorithm', 'A set of steps a computer follows. Here, the steps that choose what you see next.'],
        ['Feedback loop', 'When the result of something becomes the cause of the next thing.'],
        ['Optimize', 'To push a number as high as it will go.'],
        ['A/B test', 'Showing two versions to two groups and keeping the one that does better.'],
        ['Chronological', 'In time order, newest first.']
      ],
      questions: [1]
    },
    watch: {
      title: 'Who Is Choosing?',
      summary: 'One clip on what decides what you see.',
      videos: [0],
      questions: [2]
    },
    delivery: {
      title: 'Open the Box',
      summary: 'Five concept cards your teacher projects. Open any card large.',
      cards: [
        { title: 'Watching is information',
          bullets: [
            'A like is a signal. So is stopping.',
            'The quiet signals come from people who never post a thing.',
            'You send them just by using the app.'
          ] },
        { title: 'A bet based on a crowd',
          bullets: [
            'The app finds people whose signals look like yours.',
            'It shows you what held them.',
            'It does not need to know you. It needs to know people like you.'
          ] },
        { title: 'The loop',
          bullets: [
            'It shows you something. You stop. The stop is a new signal.',
            'The next thing is better aimed, so you stop again.',
            'The longer you use it, the better it aims.'
          ],
          image: { src: '../assets/images/units/social-media/feedback-loop.svg', width: 960, height: 540,
            alt: 'A loop with four steps. One, the app shows you something. Two, you stop and watch. Three, the app counts the stop as a signal. Four, the app uses the signal to aim the next thing, which leads back to step one.',
            credit: 'Drawn for BeCurrent.' } },
        { title: 'Somebody chose the number',
          bullets: [
            'The system pushes on a number: time in the app, videos finished, days in a row.',
            'A person picked that number.',
            'Is the number good for the company? Is it good for you? Those are two questions.'
          ] },
        { title: 'How, not just what',
          bullets: [
            '"The app knows what I like" is an outcome.',
            '"It counted how long I watched, found people like me, and showed me what held them" explains how.',
            'A complete answer in this class explains how.'
          ] }
      ]
    },
    source: {
      title: 'The Company Explains Its Feed',
      summary: 'One sentence from TikTok, then you find the controls yourself.',
      stages: [
        { label: 'Part 1 of 2 · Read it slowly', desk: 'tiktok', questions: [3] },
        { label: 'Part 2 of 2 · Your own research', lead: 'Most apps have at least one setting that changes the feed. Most people never find it. Find one.',
          boxes: [{ label: 'If you do not use any of these apps', text: 'Choose any app and use the company\'s public help pages. You do not need an account, and you should not make one for this.' }],
          questions: [4] }
      ]
    },
    trace: {
      title: 'When Feeds Ran on Time',
      summary: 'The feed you have now was a decision, and other decisions were possible.',
      chapters: [3],
      links: [
        { effect: 'Today, most feeds are ranked unless you change a setting.', cause: 'Companies switched from time order and made ranking what everyone gets first.' },
        { effect: 'Companies switched to ranking.', cause: 'People were missing posts, and ranked feeds kept people in the app. Both reasons pushed the same way.' }
      ]
    },
    call: {
      title: 'Pick the Number',
      summary: 'Sort six signals, then run the app yourself.',
      sort: true,
      questions: [5]
    },
    checkpoint: {
      title: 'Same App, Same Second',
      summary: 'Explain why two feeds are different, then rate how well you understand today.',
      confidence: true,
      questions: [6]
    }
  }
};

// ── Topic 4: effects and the footprint ───────────────────────────────────────
const impact = {
  n: 4,
  key: 'sm27-t04',
  page: 'topic-04.html',
  date: '2027-01-22',
  title: 'The Impact and the Digital Footprint',
  subtitle: 'Evidence about effects, and a record that does not delete',
  skill: 'Corroboration, Cause and Effect',
  question: 'What does social media do to people, and what does it keep?',
  reviewed: '2027-01-01',
  capture: capture(4),

  learningTargets: [
    { skill: 'Cause and Effect', target: 'I can explain the difference between two things happening together and one causing the other.' },
    { skill: 'Corroboration', target: 'I can explain why honest researchers disagree about whether social media harms teenagers.' },
    { skill: 'Generalizing from Evidence', target: 'I can describe what a digital footprint contains, and name parts of it a person cannot delete.' }
  ],
  successCriteria: [
    { criteria: 'I can read a claim about social media and say whether the evidence shows a cause or only a pattern.' },
    { criteria: 'I can compare two sources that seem to disagree, and say what each one actually measured.' },
    { criteria: 'I can name three places a piece of a footprint sits that its owner cannot delete.' }
  ],

  chapters: [
    { title: 'Start with what works',
      paragraphs: [
        'Plenty of people use these apps and are fine, and some are better off for it. So start there.',
        'Connection. If you go through something nobody near you shares, like a rare illness or a move to a new country, these apps are how you find people who do. Information. You can find out what a condition is late at night without having to ask an adult first. Making things. For some people, drawing, filming or building something and showing it to others is how they cope.',
        'A source that lists only benefits is selling something. A source that lists only harms is warning you. When a page has only one column, notice that.'
      ] },
    { title: 'Now the harms, one at a time',
      paragraphs: [
        'Bullying that follows you home. It does not stop when the bell rings, a lot of people can see it, and it stays there to be read again.',
        'Comparison. What you see is chosen. You compare your ordinary Tuesday with the best few seconds of somebody else\'s month.',
        'Lost sleep. The phone competes directly with sleep, and being short on sleep makes almost everything harder.',
        'Notice that each of these can be tested. "Social media is bad for you" cannot be tested, because it does not say what, for whom, or how much. A claim you can test is worth more than one that only sounds serious.'
      ] },
    { title: 'Why honest researchers disagree',
      paragraphs: [
        'Many studies find the same pattern: teenagers who use these apps a lot report more anxiety and sadness than teenagers who use them a little. Three different stories fit that pattern.',
        'One: the apps make people anxious. Two: anxious people use the apps more. Three: something else, like a hard year at home, causes both.',
        'Correlation means two things move together. Causation means one makes the other happen. The pattern is a correlation, and it fits all three stories.',
        'There is a second question: how big is the effect? A real effect can be very small. And an average can hide things. If most people are fine and a few people are hurt badly, the average can look like almost nothing.'
      ] },
    { title: 'The record',
      paragraphs: [
        'Your digital footprint is the trail of information your activity leaves behind. What you posted is in it. So is a lot you never posted: what you searched, what you watched, where your phone was, what you bought.',
        'Treat it as permanent. You can delete your copy. You cannot reach the screenshot somebody took, the repost, or the company\'s own backup.',
        'Other people read it. Employers and colleges may look at public profiles. Companies called data brokers buy information from many places, put it together into a profile, and sell it. You never signed up with them.',
        'It can cost you. In June 2017, Harvard took back admission offers from at least ten incoming students because of messages they had posted in a private Facebook group chat.',
        'It can also help you. A few years of making things, finishing things and helping people is a record too, and it is one you would want somebody to find.'
      ] }
  ],

  openingVideos: [
    { title: 'When Is Your Brain Ready for Social Media?',
      source: 'Above the Noise, KQED and PBS',
      url: 'https://www.pbs.org/video/when-is-your-brain-ready-for-social-media-4ylkbc/',
      thumb: 'assets/images/clips/pbs-above-the-noise-brain-ready.jpg',
      duration: '6:01',
      prompt: 'What does the clip say we know, and what does it say we do not know yet?' },
    { title: 'Teen Voices: Oversharing and Your Digital Footprint',
      source: 'Common Sense Education',
      url: 'https://www.commonsense.org/education/videos/teen-voices-oversharing-and-your-digital-footprint',
      duration: '3:19',
      prompt: 'What do these teenagers say they think about before they post?' }
  ],

  desks: [
    { id: 'research',
      title: 'Three honest sources that do not say the same thing',
      directions: 'Read all three. For each one, find what it actually measured. Two sources can both be right if they measured different things.',
      cards: [
        { id: 'a', title: 'Teens, Social Media and Mental Health', author: 'Pew Research Center, a survey of U.S. teens and their parents', date: 'April 22, 2025',
          summary: 'Pew asked teenagers what they think. 48% said social media has a mostly negative effect on people their age. Only 14% said it has a mostly negative effect on them. 74% said it makes them feel more connected to what is going on in their friends\' lives. 45% said it hurts the amount of sleep they get.',
          limit: 'A survey tells you what people think and report. It does not measure whether social media caused anything.',
          url: 'https://www.pewresearch.org/internet/2025/04/22/teens-social-media-and-mental-health/' },
        { id: 'b', title: 'The association between adolescent well-being and digital technology use', author: 'Amy Orben and Andrew Przybylski, in Nature Human Behaviour', date: 'January 2019',
          excerpt: 'The association we find between digital technology use and adolescent well-being is negative but small, explaining at most 0.4% of the variation in well-being.',
          location: 'From the summary at the top of the study.', excerptNote: '"Adolescent" means teenager. "Association" means the two things move together.',
          summary: 'The researchers used surveys covering more than 350,000 teenagers. More technology use did go with slightly lower well-being. The link was very small.',
          limit: 'It is an average of everyone, so it could hide a smaller group that is hurt a lot. It covers all digital technology, not just social media. It is a correlation.',
          url: 'https://www.nature.com/articles/s41562-018-0506-1' },
        { id: 'c', title: 'Social Media and Youth Mental Health', author: 'The U.S. Surgeon General, a public health advisory', date: 'May 2023',
          summary: 'The country\'s top public health doctor looked at the research and warned that there is not enough evidence to say social media is safe enough for children and teenagers. The advisory also lists benefits, such as connection and self-expression.',
          limit: 'Saying "we cannot be sure it is safe" is not the same as proving it is harmful. It is a warning about what is unknown.',
          url: 'https://www.hhs.gov/surgeongeneral/reports-and-publications/youth-mental-health/social-media/index.html' }
      ] }
  ],

  sort: {
    prompt: 'Could the person in the footprint delete this themselves, everywhere it exists?',
    options: ['Yes, themselves', 'No, not by themselves'],
    items: [
      ['A draft they wrote and never posted or sent', 'Yes, themselves', 'Nobody else has a copy to keep.'],
      ['A photo they posted last year that friends saved', 'No, not by themselves', 'Deleting the post removes their copy. The saved ones are on other people\'s phones.'],
      ['A screenshot a friend took of a private message', 'No, not by themselves', 'It belongs to whoever took it now.'],
      ['A profile of them held by a data broker', 'No, not by themselves', 'They can ask the company to remove it, but the company has to do it.'],
      ['A note saved only on their own device', 'Yes, themselves', 'They have the only copy.'],
      ['A comment of theirs that someone quoted in a repost', 'No, not by themselves', 'The repost is somebody else\'s post.']
    ]
  },

  questions: [
    { skill: 'Cause and Effect', text: 'A headline says: "Teens who scroll more are sadder." Give two different explanations that both fit that headline.',
      startHere: 'Use two of the three stories from the reading.', pushFurther: 'What would a researcher have to do to find out which explanation is right?' },
    { skill: 'Evidence', text: 'Choose one of the two clips. Name one thing it says, and say whether it is a fact you could check or an opinion.',
      startHere: 'Write down the clip\'s title, then one thing somebody in it said.', pushFurther: 'If it is a fact, where would you check it?' },
    { skill: 'Corroboration', text: 'Choose two of the three sources. What did each one actually measure or look at? Can they both be right?',
      startHere: 'Finish this for each source: "This one looked at..." Then compare.', pushFurther: 'In Source A, 48% of teens said it is mostly bad for others, and 14% said it is mostly bad for them. Why might those numbers be so different?' },
    { skill: 'Independent research', text: 'Look yourself up, or look up a public figure if you would rather. Search the name in quotation marks. What kinds of things come up, and who put them there? Do not copy anything private into this box.',
      startHere: 'Describe the kinds of results: a team roster, a news story, an old account. No addresses, no phone numbers, no photos.', pushFurther: 'What would a stranger conclude from only these results? What would they get wrong?' },
    { skill: 'Generalizing from Evidence', text: 'Name three places where a piece of someone\'s footprint could sit that they cannot delete themselves.',
      startHere: 'Three places is the whole answer. The sort can help.', pushFurther: 'Which of the three could matter most five years from now? Explain.' },
    { skill: 'Explanation', text: 'CHECKPOINT: Does social media harm teenagers? Write the most accurate answer you can. Use at least one source from today and the word "correlation".',
      startHere: 'An accurate answer says who, how, and how much. "It depends" is a start. Say what it depends on.', pushFurther: 'Name one finding that would change your answer.' }
  ],

  modules: {
    read: {
      title: 'What It Does to People',
      summary: 'The good, the harms, and why careful people disagree about how big they are.',
      chapters: [0, 1, 2],
      terms: [
        ['Correlation', 'Two things move together.'],
        ['Causation', 'One thing makes the other happen.'],
        ['Effect size', 'How big an effect is, not just whether there is one.'],
        ['Social comparison', 'Measuring yourself against other people.'],
        ['Digital footprint', 'The trail of information your activity leaves behind.'],
        ['Data broker', 'A company that collects information about people, combines it, and sells it.']
      ],
      questions: [1]
    },
    watch: {
      title: 'Two Short Clips',
      summary: 'One on your brain, one on what you share.',
      videos: [0, 1],
      questions: [2]
    },
    delivery: {
      title: 'Read a Disagreement',
      summary: 'Five concept cards your teacher projects. Open any card large.',
      cards: [
        { title: 'Three stories, one pattern',
          bullets: [
            'The apps make people anxious.',
            'Anxious people use the apps more.',
            'Something else causes both. The pattern alone cannot tell you which.'
          ] },
        { title: 'Bad for them, fine for me',
          bullets: [
            '48% of U.S. teens say social media is mostly bad for people their age.',
            '14% say it is mostly bad for them.',
            'Both numbers come from the same teenagers. What could explain the gap?'
          ],
          image: { src: '../assets/images/units/social-media/teens-others-vs-me.svg', width: 960, height: 420,
            alt: 'Two bars. 48 percent of U.S. teens say social media has a mostly negative effect on people their age. 14 percent say it has a mostly negative effect on them personally.',
            credit: 'Drawn for BeCurrent. Data: Pew Research Center, April 2025.' } },
        { title: 'How big is it?',
          bullets: [
            '"There is an effect" and "there is a big effect" are different claims.',
            'One study of more than 350,000 teenagers found a link that was real and very small.',
            'Before you believe a headline, ask how big.'
          ] },
        { title: 'What an average can hide',
          bullets: [
            'If most people are fine and a few are badly hurt, the average looks small.',
            'So "small on average" and "serious for some people" can both be true.',
            'The best question is not "is it harmful?" It is "for whom, and how?"'
          ] },
        { title: 'The record cuts both ways',
          bullets: [
            'You control your copy. You do not control anyone else\'s.',
            'A lot of your footprint is things you never posted.',
            'A record of good work is a footprint too.'
          ] }
      ]
    },
    source: {
      title: 'Three Sources, Three Answers',
      summary: 'A survey, a large study and a public health warning. Then look up a real footprint.',
      stages: [
        { label: 'Part 1 of 2 · Compare the sources', desk: 'research', questions: [3] },
        { label: 'Part 2 of 2 · Your own research', lead: 'Find out what a search turns up.', questions: [4] }
      ]
    },
    trace: null,
    call: {
      title: 'Can You Take It Back?',
      summary: 'Read about the record, then decide what a person can really delete.',
      chapters: [3],
      sort: true,
      questions: [5]
    },
    checkpoint: {
      title: 'The Most Accurate Answer',
      summary: 'Answer a question the headlines get wrong, then rate how well you understand today.',
      confidence: true,
      questions: [6]
    }
  }
};

// ── Topic 5: who decides ─────────────────────────────────────────────────────
const decide = {
  n: 5,
  key: 'sm27-t05',
  page: 'topic-05.html',
  date: '2027-01-26',
  title: 'Who Gets to Decide?',
  subtitle: 'You, your parents, the company, or the government',
  skill: 'Perspective, Generalizing from Evidence',
  question: 'Who should get to decide what a platform is allowed to do to your attention?',
  reviewed: '2027-01-01',
  capture: capture(5),

  learningTargets: [
    { skill: 'Civic Structures', target: 'I can explain what Indiana\'s new social media law requires and why it is being challenged in court.' },
    { skill: 'Perspective', target: 'I can state the strongest case for a position I do not hold.' },
    { skill: 'Generalizing from Evidence', target: 'I can use an earlier argument about media and young people, and say what is the same and what is different.' }
  ],
  successCriteria: [
    { criteria: 'I can name two things the law changes for someone under 16.' },
    { criteria: 'I can write the other side\'s argument so well that someone who holds it would say I got it right.' },
    { criteria: 'I can name evidence that would change my mind.' }
  ],

  chapters: [
    { title: 'This stopped being a what-if',
      paragraphs: [
        'On January 1, 2027, a new social media law took effect in Indiana. Its name is House Enrolled Act 1408. It applies to the biggest platforms.',
        'If you are under 16, a platform needs permission from your parent or guardian before you can have an account. Even with permission, some features have to be off: endless scrolling, videos that play by themselves, counts of likes and shares, and a feed picked for you based on your behavior. A parent also gets a password and can set limits.',
        'The law passed by wide margins: 93 to 0 in the House and 49 to 1 in the Senate. The state\'s attorney general is in charge of enforcing it.',
        'Look at those features again. You studied most of them. The autoplay, the endless scroll and the ranked feed are the loop from Topic 3. The law is aimed at the loop.'
      ] },
    { title: 'The fight over it',
      paragraphs: [
        'In November 2026, a group called NetChoice sued to stop the law. NetChoice speaks for technology companies, and its members include Meta, TikTok and X. It says the law violates the First Amendment, because it puts a barrier between people and speech that is legal to see and share. Judges have blocked similar laws in several other states.',
        'The state says it is protecting children from a product designed to hook them.',
        'As of January 1, 2027, no judge had ruled on the Indiana law. A hearing was set for January 8. By the time you read this, something may have changed. Finding out is part of today\'s work.'
      ] },
    { title: 'A rule from 1996',
      paragraphs: [
        'The most important national rule about platforms is one sentence. It is in a law called Section 230, and it is in today\'s Source Lab. In plain terms: if you post something harmful, you can be held responsible for it, but the platform usually cannot.',
        'People have tried to get around that by asking a different question. Not "what did somebody post?" but "how was the app built?" In March 2026, a jury in Los Angeles decided that Meta and Google, which owns YouTube, were negligent in how they designed their apps, and that this harmed a young woman who started using them as a child. The jury awarded her $6 million. Both companies have appealed, so the case is not finished.'
      ] },
    { title: 'You decide',
      paragraphs: [
        'The case: it is your attention and your phone. The tools exist. You can delete the app, turn off notifications, or switch the feed to time order. Learning to control your own time is part of growing up.',
        'The tradeoff: it is not an even match. The app was built by people whose job is to make it hard to stop. Your side has one person on it.'
      ] },
    { title: 'Your parents decide',
      paragraphs: [
        'The case: parents already make decisions about school, medicine and driving until their children are grown. They know their own child. A company and a lawmaker do not.',
        'The tradeoff: families are different. Some parents will not have the time or the information to do this. And a teenager who cannot talk to their parents about something may lose the place where they could talk about it.'
      ] },
    { title: 'The company decides',
      paragraphs: [
        'The case: the company built it, pays to run it, and understands it best. Companies do change their products when users complain or the news coverage is bad. When an industry makes its own rules, that is called self-regulation.',
        'The tradeoff: the company earns its money from your attention. Fixing the problem could mean earning less.'
      ] },
    { title: 'The government decides',
      paragraphs: [
        'The case: we already do this. Cars must have seat belts. Cigarette ads are banned from television. Each time, people said it should be a personal choice. Very few say so now.',
        'The tradeoff: the same power can be used more than one way. A government that can make a platform protect people can also try to control what people see. And checking everyone\'s age can mean everyone, adults included, has to prove who they are.'
      ] },
    { title: 'We have had this argument before',
      paragraphs: [
        'A precedent is an earlier case people point to when they are deciding a new one. This argument, about a new kind of media and what it does to young people, keeps coming back.',
        '1954: comic books. Senate hearings. The comic book companies made their own code of rules. Later, scholars found serious problems with the most famous research behind the panic.',
        '1985: song lyrics. Senate hearings. The music companies agreed to the parental advisory label you still see on albums.',
        '1993: video games. Hearings again. The game companies created the age ratings that are still on every box.',
        '1996: television violence. This time there was a law. It required new televisions to have the V-chip, which let parents block shows.',
        '2011: video games again. California had made it illegal to sell violent games to minors. The Supreme Court struck that law down and said video games are protected speech.',
        'So these arguments have ended in different ways: sometimes industry rules, sometimes a law that gave parents a tool, and once a law that lost in court. Keep that in mind for Indiana.'
      ] }
  ],

  openingVideos: [
    { title: 'Australia\u2019s social media ban for kids a global test case, even as it faces challenges',
      source: '60 Minutes, CBS News, October 25, 2026',
      url: 'https://www.cbsnews.com/video/australia-social-media-60-minutes-video-2026-10-25/',
      thumb: 'assets/images/clips/cbs-60-minutes-australia-social-media.jpg',
      duration: '13:05',
      prompt: 'What did Australia decide to do? What is making it hard to enforce?',
      note: 'Australia\u2019s rule is different from Indiana\u2019s: people under 16 cannot have accounts on the covered platforms, even if a parent says yes.' }
  ],

  desks: [
    { id: 'indiana',
      title: 'Three voices on the rules',
      directions: 'Sources A and B are on opposite sides of the Indiana law. Neither one is neutral, and both say so. Source C is the national law from 1996.',
      cards: [
        { id: 'a', title: 'For the law', author: 'Indiana Senate Republicans, who supported it', date: '2026',
          excerpt: 'HEA 1408 doesn\'t ban children from using social media, but gives parents and guardians control of their child\'s access to it.',
          location: 'From a page explaining the law.', excerptNote: '',
          summary: 'Supporters say this is about parents and about addictive features, not about keeping teenagers offline. They say companies make money from children who cannot stop.',
          limit: 'It comes from lawmakers explaining their own law. It does not prove the law will work.',
          url: 'https://www.indianasenaterepublicans.com/protecting-kids-from-addictive-social-media' },
        { id: 'b', title: 'Against the law', author: 'ACLU of Indiana, a civil liberties group that opposes it', date: '2026',
          excerpt: 'We all want kids to be safe online, but we oppose HEA 1408\u2019s approach because it conditions access to lawful speech on repeated age and residency verification',
          location: 'From the group\u2019s page on the bill. The sentence continues in the original.', excerptNote: '"Conditions access on" means you have to do it first. "Lawful" means legal.',
          summary: 'Opponents say everyone, adults too, will have to prove their age and give up private information to say or read legal things. They would rather have stronger privacy rules.',
          limit: 'It comes from a group arguing one side. It predicts what will happen, and the law had just begun.',
          url: 'https://www.aclu-in.org/legislation/bills-that-restrict-minor-access-to-social-media-arious/' },
        { id: 'c', title: 'Section 230', author: 'United States law, 47 U.S.C. 230(c)(1)', date: '1996',
          excerpt: 'No provider or user of an interactive computer service shall be treated as the publisher or speaker of any information provided by another information content provider.',
          location: 'Subsection (c)(1).', excerptNote: 'An "interactive computer service" includes a social media site. "Another information content provider" is whoever posted it.',
          summary: 'A platform is usually not legally responsible for what its users post.',
          limit: 'It is about what people post. Courts are still working out how it applies to how an app is designed.',
          url: 'https://www.law.cornell.edu/uscode/text/47/230' }
      ] }
  ],

  questions: [
    { skill: 'Civic Structures', text: 'Name two things Indiana\'s new law changes for someone under 16. For one of them, say which part of the "loop" from Topic 3 it is aimed at.',
      startHere: 'Find the list of features in the reading. Pick one and connect it to keeping people in the app.', pushFurther: 'Is there a feature you would have added to the list, or taken off it?' },
    { skill: 'Cause and Effect', text: 'Australia went first. What did it decide, and what is one thing making it hard to enforce?',
      startHere: 'One sentence for the rule, one for the problem.', pushFurther: 'Would that same problem show up in Indiana? Why or why not?' },
    { skill: 'Perspective', text: 'Use Source A and Source B. What is each side most worried about protecting?',
      startHere: 'Finish both: "Source A wants to protect..." and "Source B wants to protect..."', pushFurther: 'Is there anything both sides agree on? Quote the words that show it.' },
    { skill: 'Independent research', text: 'What is happening with the Indiana law right now? Find a news story from this month. Name the outlet and the date, and say what has changed since January 1.',
      startHere: 'Search "Indiana social media law" and "NetChoice". Check the date before you read.', pushFurther: 'Find a second, independent outlet. Do the two reports match?' },
    { skill: 'Perspective', text: 'Four positions: you decide, your parents decide, the company decides, the government decides. Pick the one you agree with least, and write the strongest case for it.',
      startHere: 'Three or four sentences. Use its best argument, not its weakest.', pushFurther: 'Name one fact that would prove that position right.' },
    { skill: 'Generalizing from Evidence', text: 'CHECKPOINT: Who should get to decide what a platform is allowed to do to your attention? Take a position, give one piece of evidence, name its tradeoff, and say what would change your mind.',
      startHere: 'Four parts: your answer, your evidence, what it costs, and what would change your mind.', pushFurther: 'Use one earlier argument, such as comic books, music or video games. Say one way it is the same and one way it is different.' }
  ],

  modules: {
    read: {
      title: 'The Rules Are Changing Now',
      summary: 'A new Indiana law, a lawsuit, and a jury. Facts here are as of January 1, 2027.',
      chapters: [0, 1, 2],
      terms: [
        ['Regulation', 'The government requires a company to follow certain rules.'],
        ['Self-regulation', 'An industry makes its own rules instead of waiting for the government.'],
        ['First Amendment', 'The part of the Constitution that protects speech, among other things, from the government.'],
        ['Negligent', 'In law, failing to take reasonable care, so that somebody is hurt.'],
        ['Appeal', 'Asking a higher court to review a decision.'],
        ['Tradeoff', 'Something you give up in order to get something else.'],
        ['Precedent', 'An earlier case people point to when deciding a new one.']
      ],
      questions: [1]
    },
    watch: {
      title: 'The Country That Went First',
      summary: '60 Minutes on Australia\'s under-16 rule.',
      videos: [0],
      questions: [2]
    },
    delivery: {
      title: 'Four Answers and a Courtroom',
      summary: 'Five concept cards your teacher projects. Open any card large.',
      cards: [
        { title: 'The question on the table',
          bullets: [
            'Who should decide: you, your parents, the company, or the government?',
            'Thoughtful people hold each one of these.',
            'If one of them looks silly to you, you are picturing the weak version.'
          ] },
        { title: 'What Indiana did',
          bullets: [
            'Since January 1, 2027: under 16, a parent has to say yes.',
            'Even then, endless scroll, autoplay, like counts and a personalized feed are off.',
            'So the law gives power to parents, and it also changes the product.'
          ] },
        { title: 'Why it is in court',
          bullets: [
            'NetChoice, a group for technology companies, says the law blocks legal speech.',
            'The state says it protects children from a product built to hook them.',
            'Two real values are in conflict: safety and speech.'
          ] },
        { title: 'Post or product?',
          bullets: [
            'Section 230 usually protects a platform from being blamed for what people post.',
            'In March 2026, a jury looked at how the apps were built instead, and found Meta and Google negligent.',
            'Both companies appealed. Watch whether "how it was designed" holds up.'
          ] },
        { title: 'Every answer has a tradeoff',
          bullets: [
            'A tradeoff is what you give up to get something else.',
            'An answer with no tradeoff in it is not finished.',
            'You are not graded on your side. You are graded on how well you can state the other one.'
          ] }
      ]
    },
    source: {
      title: 'For, Against, and the Old Rule',
      summary: 'Three short passages, then you find out what has happened since.',
      stages: [
        { label: 'Part 1 of 2 · Read both sides', desk: 'indiana', questions: [3] },
        { label: 'Part 2 of 2 · Your own research', lead: 'This story is still moving. The page you are reading was checked on January 1, 2027. Find out what it is missing.', questions: [4] }
      ]
    },
    trace: {
      title: 'We Have Had This Argument Before',
      summary: 'Comic books, song lyrics, video games and television.',
      chapters: [7]
    },
    call: {
      title: 'Argue the Other Side',
      kind: 'Four positions',
      summary: 'Four answers, each with a real case and a real tradeoff.',
      chapters: [3, 4, 5, 6],
      questions: [5]
    },
    checkpoint: {
      title: 'Your Answer, for Now',
      summary: 'Answer the unit question, then rate how well you understand today.',
      confidence: true,
      questions: [6]
    }
  }
};

// ── Topic 6: the study guide day ─────────────────────────────────────────────
const review = {
  n: 6,
  key: 'sm27-t06',
  page: 'topic-06.html',
  date: '2027-01-28',
  title: 'Study Guide',
  subtitle: 'Build your own review before the unit exam on Monday, February 1',
  skill: 'Review',
  question: 'Could you explain this whole unit to somebody who was not here?',
  reviewed: '2027-01-01',
  capture: capture(6),

  learningTargets: [
    { skill: 'Explanation', target: 'I can explain the whole unit as one connected story, from a free app to a law.' },
    { skill: 'Self-assessment', target: 'I can find the part I understand least and go back to it before the exam.' }
  ],
  successCriteria: [
    { criteria: 'I can write one clear answer for each topic without looking, then check it.' },
    { criteria: 'I can use the key terms correctly in a sentence of my own.' }
  ],

  chapters: [
    { title: 'The unit in one story',
      paragraphs: [
        'You opened a free app. Somebody had to pay for it, and it was not you. Advertisers pay, and what they buy is a chance at your attention, aimed at the right person.',
        'To aim, the app has to know what holds you. So it counts signals: what you like, but also what you finish, what you skip, and where you stop. It finds people who behave like you and shows you what held them. Your reaction becomes the next signal. That is the feedback loop, and it pushes on a number that somebody chose.',
        'What does that do to people? For many, it brings connection and information. For some, real harm. Researchers agree there is a pattern and disagree about how much of it is cause, how big it is, and who it hits. Meanwhile a record builds up, and much of it is out of your hands.',
        'So who should make the rules: you, your parents, the company, or the government? Each answer has a strong case and a tradeoff. Indiana has given its answer, and the courts are deciding whether it can.'
      ] }
  ],

  sort: {
    prompt: 'Self-check: which topic does each idea belong to?',
    options: ['Money', 'The algorithm', 'Effects and footprint', 'Who decides'],
    items: [
      ['An advertiser pays to reach people who already look at bikes.', 'Money', 'Topic 2. This is targeting: what the advertiser is really buying.'],
      ['Finishing a video tells the app more than your country does.', 'The algorithm', 'Topic 3. Some signals count more than others.'],
      ['Two things move together, but one may not cause the other.', 'Effects and footprint', 'Topic 4. That is correlation.'],
      ['A platform is usually not responsible for what its users post.', 'Who decides', 'Topic 5. That is Section 230.'],
      ['A screenshot of your message on someone else\'s phone.', 'Effects and footprint', 'Topic 4. It is part of your footprint, and you cannot delete it.'],
      ['The result of one thing becomes the cause of the next.', 'The algorithm', 'Topic 3. That is a feedback loop.'],
      ['A company warns investors that people using it less would hurt the business.', 'Money', 'Topic 2. Attention is what it sells.'],
      ['An industry writes its own rules before a law can be passed.', 'Who decides', 'Topic 5. That is self-regulation.']
    ]
  },

  questions: [
    { skill: 'Topic 1', text: 'THE FILM. Name one technique the film used to persuade you, and one claim from it that held up, or did not, once you checked it in class.',
      startHere: 'A technique could be music, an expert, or an acted scene. Then pick one claim we came back to.', pushFurther: 'What is the difference between what the film proved and what it only suggested?' },
    { skill: 'Topic 2', text: 'MONEY. Explain how a free app makes money. Use these words: advertiser, attention, targeting.',
      startHere: 'Go in order: who pays, what they get, and how the app aims it.', pushFurther: 'Add the word "engagement" and explain why the company cares about it.' },
    { skill: 'Topic 3', text: 'THE ALGORITHM. Explain how the app decides what to show you next. Use these words: signal, ranking, feedback loop.',
      startHere: 'Start with one signal and follow it all the way around the loop.', pushFurther: 'Explain what "optimize" means here and who picks the number.' },
    { skill: 'Topic 4', text: 'EFFECTS AND FOOTPRINT. Explain the difference between correlation and causation with an example from the unit. Then name two parts of a footprint a person cannot delete.',
      startHere: 'Use "teens who scroll more" as your example if you want to.', pushFurther: 'Explain how an effect can be small on average and still serious for some people.' },
    { skill: 'Topic 5', text: 'WHO DECIDES. Name the four positions. For each one, write its best argument and its tradeoff in a few words.',
      startHere: 'Four lines, one for each: you, your parents, the company, the government.', pushFurther: 'Add what Indiana\'s law does, and which positions it fits.' },
    { skill: 'Self-assessment', text: 'CHECKPOINT: Which part of this unit would be hardest for you to explain on Monday? Go back to that topic, reread one module, and write what you understand now that you did not before.',
      startHere: 'Name the topic and the module you reopened. Then write one thing that is clearer.', pushFurther: 'Write one question you think will be on the exam, and answer it.' }
  ],

  modules: {
    read: {
      title: 'The Unit in One Story',
      summary: 'Four short paragraphs that connect everything, and every key term in one place.',
      chapters: [0],
      terms: [
        ['Claim', 'A statement someone wants you to accept.'],
        ['Advertiser', 'A business that pays to put its message in front of people.'],
        ['Revenue', 'The money a company brings in.'],
        ['Engagement', 'How much people use and react to an app.'],
        ['Targeting', 'Choosing who sees an ad, based on what is known about them.'],
        ['Signal', 'Anything you do that the app can count.'],
        ['Ranking', 'Putting posts in an order somebody chose, instead of time order.'],
        ['Chronological', 'In time order, newest first.'],
        ['Feedback loop', 'When the result of something becomes the cause of the next thing.'],
        ['Optimize', 'To push a number as high as it will go.'],
        ['A/B test', 'Showing two versions to two groups and keeping the one that does better.'],
        ['Correlation', 'Two things move together.'],
        ['Causation', 'One thing makes the other happen.'],
        ['Effect size', 'How big an effect is, not just whether there is one.'],
        ['Digital footprint', 'The trail of information your activity leaves behind.'],
        ['Data broker', 'A company that collects information about people, combines it, and sells it.'],
        ['Regulation', 'The government requires a company to follow certain rules.'],
        ['Self-regulation', 'An industry makes its own rules instead of waiting for the government.'],
        ['Section 230', 'The 1996 law that usually keeps a platform from being blamed for what its users post.'],
        ['First Amendment', 'The part of the Constitution that protects speech, among other things, from the government.'],
        ['Tradeoff', 'Something you give up in order to get something else.'],
        ['Precedent', 'An earlier case people point to when deciding a new one.']
      ]
    },
    watch: null,
    delivery: {
      title: 'Five Ideas to Know Cold',
      summary: 'Five concept cards, one for each topic. Cover the lines and see what you can say first.',
      cards: [
        { title: 'The film: proved or suggested?',
          bullets: [
            'A documentary is made from choices.',
            'An interview can be evidence. An acted scene cannot.',
            'Side by side is not the same as proved.'
          ] },
        { title: 'Money: attention is what gets sold',
          bullets: [
            'Advertisers pay. You give time and information.',
            'About 98 cents of every dollar Meta earned in 2025 came from ads.',
            'Time in the app is worth money, so design follows it.'
          ] },
        { title: 'The algorithm: count, compare, show, repeat',
          bullets: [
            'It counts signals, including the quiet ones.',
            'It compares you with people who behave like you.',
            'It shows what held them, and your reaction starts the loop again.'
          ] },
        { title: 'Effects: for whom, how, and how big?',
          bullets: [
            'Correlation is not causation.',
            'Small on average can still be serious for some people.',
            'A footprint includes things you never posted and cannot delete.'
          ] },
        { title: 'Who decides: four answers, four tradeoffs',
          bullets: [
            'You. Your parents. The company. The government.',
            'Indiana\'s law gives parents the yes or no, and turns some features off.',
            'The argument in court is safety against speech.'
          ] }
      ]
    },
    source: null,
    trace: {
      title: 'The Whole Chain',
      kind: 'Cause and effect',
      summary: 'The unit, read backward. Could you explain every link?',
      links: [
        { effect: 'Indiana passes a law about social media and people under 16.', cause: 'Lawmakers decide that features like endless scroll are harming children.' },
        { effect: 'Apps are full of features that are hard to stop using.', cause: 'The system is built to push a number, such as time in the app.' },
        { effect: 'The company picks that number.', cause: 'More time means more ads seen, and ads are how it gets paid.' }
      ]
    },
    call: {
      title: 'Which Topic Is It?',
      summary: 'Eight ideas to sort. Any you miss tells you where to study.',
      sort: true
    },
    checkpoint: {
      title: 'Your Study Guide',
      kind: 'Your own words',
      summary: 'One box for each topic. Try each one from memory first, then open the topic and fix it.',
      boxes: [
        { label: 'How to use this', text: [
          'Write what you can without looking.',
          'Open that topic in a new tab and check yourself.',
          'Fix your answer here. The fixing is the studying.'
        ] }
      ],
      confidence: true,
      questions: [1, 2, 3, 4, 5, 6]
    }
  }
};

module.exports = {
  meta: {
    unit: 'Social Media',
    unitKey: 'social-media',
    code: 'SM',
    course: 'CURRENT EVENTS',
    exam: '2027-02-01',
    overview: 'How social media actually works: the business, the machine, what it does to people, and who should make the rules. Nobody is going to ask you to delete anything. By the end you should be able to explain how the thing works, which is more than most adults can do.',
    terminalQuestion: 'Who should get to decide what a platform is allowed to do to your attention: you, your parents, the company, or the government?',
    toolbox: [
      { href: 'topic-06.html', title: 'Study guide', note: 'The whole unit in one place, before the exam.' },
      { href: '../daily/index.html', title: 'The Desk', note: 'After lunch: The Lead and Your Pick.' }
    ],
    // The fall's pages, still linked from last semester's Canvas assignments and the
    // Previous Briefs page. build-units.js writes the Briefs; study-guide.html is
    // the fall study guide.
    keep: [
      'study-guide.html',
      'topic-03-brief-the-algorithm.html', 'topic-03-brief-the-algorithm-capture.html',
      'topic-04-brief-effects-and-footprint.html', 'topic-04-brief-effects-and-footprint-capture.html',
      'topic-05-brief-fake-news.html', 'topic-05-brief-fake-news-capture.html',
      'topic-06-brief-who-decides.html', 'topic-06-brief-who-decides-capture.html'
    ]
  },
  topics: [film, money, algorithm, impact, decide, review]
};

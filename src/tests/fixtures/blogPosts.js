const blogPosts = [
  {
    id: 'designing-calm-interfaces',
    title: 'Designing Calm Interfaces Without Drop Shadows',
    publishedAt: '2026-10-14',
    category: 'Design',
    readTime: 5,
    excerpt:
      'How warm surfaces, subtle dividers, and considered typography create hierarchy without visual clutter.',
    content: [
      {
        type: 'paragraph',
        text: 'It is easy for an interface to become a collection of floating cards. A shadow gives an element instant emphasis, but when every section gets one, the page starts to feel noisy before a reader has taken in the content.',
      },
      {
        type: 'paragraph',
        text: 'A calmer approach starts with a small set of surface colors, consistent spacing, and thin dividers. Each one has a clear job: surfaces group related content, spacing sets the rhythm, and dividers separate neighboring ideas.',
      },
      {
        type: 'quote',
        text: 'When every element asks for attention, nothing feels important. A little restraint gives the meaningful details room to stand out.',
      },
      {
        type: 'heading',
        text: 'Let spacing do the organizing',
      },
      {
        type: 'paragraph',
        text: 'Start by grouping related information and leaving more room between groups than between the elements inside them. A subtle change in background or a hairline rule can reinforce that structure without making each section feel like a separate object.',
      },
      {
        type: 'paragraph',
        text: 'The result is not a rule against depth or decoration. It is a reminder to make each visual effect earn its place, so the interface stays quiet enough for its content to be heard.',
      },
    ],
  },
  {
    id: 'plain-sqlite-client-cache',
    title: 'Why a Plain SQLite Cache Can Simplify Client State',
    publishedAt: '2026-08-03',
    category: 'Engineering',
    readTime: 7,
    excerpt:
      'A local database can make cached data easier to query, inspect, and keep consistent across screens.',
    content: [
      {
        type: 'paragraph',
        text: 'Client-side caches often begin as a convenient map of responses. As an application grows, that map can become a second data model: each screen makes assumptions about freshness, relationships, and how updates should propagate.',
      },
      {
        type: 'heading',
        text: 'Make the data model explicit',
      },
      {
        type: 'paragraph',
        text: 'SQLite gives local data a schema and a query language. Related records can be joined instead of copied between cache entries, and a transaction can keep a group of updates together.',
      },
      {
        type: 'quote',
        text: 'A simpler cache is not just fewer lines of code. It is a place where the rules for reading and updating data are visible.',
      },
      {
        type: 'paragraph',
        text: 'This approach is not a fit for every application. It adds a database layer and requires decisions about migrations and synchronization. It is most useful when an app already has meaningful local state and the consistency rules are becoming difficult to explain.',
      },
    ],
  },
  {
    id: 'keyboard-first-web-apps',
    title: 'A Practical Checklist for Keyboard-First Web Apps',
    publishedAt: '2026-05-19',
    category: 'Engineering',
    readTime: 4,
    excerpt:
      'Focus order, visible focus, and predictable escape routes make interactive tools easier to use.',
    content: [
      {
        type: 'paragraph',
        text: 'Keyboard accessibility is easiest to maintain when it is part of the interaction design rather than a final testing step. Every action available by pointer should have a clear keyboard path, and focus should always remain visible.',
      },
      {
        type: 'heading',
        text: 'Check the whole interaction',
      },
      {
        type: 'paragraph',
        text: 'Tab through the page and confirm the order follows the content. Open and close menus with the expected keys, return focus to the control that opened a dialog, and make sure Escape closes temporary UI when it is safe to do so.',
      },
      {
        type: 'quote',
        text: 'A useful keyboard test follows a complete task, not just a tour of focusable elements.',
      },
      {
        type: 'paragraph',
        text: 'Repeat the flow with a screen reader and at a zoomed-in viewport. Those checks often reveal the same underlying problems: unclear labels, focus that moves unexpectedly, or an action that has no understandable name.',
      },
    ],
  },
  {
    id: 'unhurried-reading',
    title: 'On 68-Character Columns and Unhurried Reading',
    publishedAt: '2026-03-08',
    category: 'Notes',
    readTime: 3,
    excerpt:
      'A comfortable measure for prose helps readers keep their place without constraining everything else.',
    content: [
      {
        type: 'paragraph',
        text: 'Long lines make it harder to find the start of the next one. A narrower text column gives the eye a shorter trip and makes paragraphs feel easier to approach.',
      },
      {
        type: 'heading',
        text: 'Give each kind of content its own measure',
      },
      {
        type: 'paragraph',
        text: 'A prose width around 60 to 70 characters is a helpful starting point, not a law. Code, tables, and diagrams may need more room, while captions can often be narrower. Let the content determine its width instead of forcing the entire page into one column.',
      },
      {
        type: 'paragraph',
        text: 'Small layout decisions like this are easy to overlook, but they make a long page feel noticeably more considerate.',
      },
    ],
  },
  {
    id: 'design-tokens-in-practice',
    title: 'Keeping Design Tokens in Step With the Interface',
    publishedAt: '2025-11-22',
    category: 'Design',
    readTime: 6,
    excerpt:
      'A shared set of named values is useful when it stays connected to the decisions teams actually make.',
    content: [
      {
        type: 'paragraph',
        text: 'Design tokens make visual decisions easier to share between design files and code. Over time, though, an unused token can linger long after the interface has moved on, while a one-off value quietly becomes a new convention.',
      },
      {
        type: 'heading',
        text: 'Treat tokens as a maintained interface',
      },
      {
        type: 'paragraph',
        text: 'Give tokens names based on their role, keep the source of truth easy to find, and review changes alongside the components that use them. A small, purposeful set is easier to understand than a large catalog of nearly identical values.',
      },
      {
        type: 'quote',
        text: 'Consistency comes from clear shared decisions, not from making every value technically reusable.',
      },
      {
        type: 'paragraph',
        text: 'Automated checks can catch issues such as missing values or low contrast, but they work best as support for a thoughtful review. The goal is a system that helps people make good choices, not a system that makes every choice for them.',
      },
    ],
  },
  {
    id: 'boring-tools',
    title: 'Boring Tools I Still Reach For',
    publishedAt: '2025-09-11',
    category: 'Notes',
    readTime: 4,
    excerpt:
      'Plain text, small scripts, and familiar tools can be a good foundation for work that needs to last.',
    content: [
      {
        type: 'paragraph',
        text: 'There is a particular comfort in tools that are easy to explain. A text file can be searched anywhere, a small script can be read from top to bottom, and a predictable build command is easy to run again.',
      },
      {
        type: 'heading',
        text: 'Choose tools that fit the problem',
      },
      {
        type: 'paragraph',
        text: 'New tools are worth exploring when they remove real friction. But for a stable, well-understood task, a familiar solution can leave more time for the work that actually needs attention.',
      },
      {
        type: 'paragraph',
        text: 'The best choice is rarely the newest or the oldest one. It is the one the team can maintain, understand, and replace when the problem changes.',
      },
    ],
  },
]

export default blogPosts

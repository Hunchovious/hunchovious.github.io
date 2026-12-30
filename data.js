/* ==========================================================================
   PROJECTS — the only file you need to edit to add, remove or change work.

   Add a project:    copy the TEMPLATE block below, paste it into the list,
                     fill it in. Order in the list = order on the page.
   Remove a project: delete its block, or set  hidden: true  to keep it
                     here but off the page.
   Feature it:       featured: true  puts it on the timeline at the top.

   Images and videos go in  assets/projects/<id>/  and are referenced by
   relative path, e.g. "assets/projects/earnings-pipeline/email.png".
   ========================================================================== */

/* TEMPLATE — copy from here ...
{
  id: "short-id",                 // lowercase-with-dashes, unique; used in the URL (#short-id)
  title: "Project name",
  summary: "One sentence: what it does and for whom.",
  year: 2026,
  status: "Live",                 // Live | In use | In progress | Prototype
  category: "Automation",         // Automation | AI agents | Web apps | Data & modeling
  featured: false,               // featured projects are listed first
  hidden: false,
  group: "",                      // optional: e.g. "Medline" lists it under that heading and puts it on a loading dock in the skyline
  short: "",                      // optional: short name for its spot in the skyline
  problem: "The manual or broken thing this replaced.",
  approach: "What you built and the key decisions.",
  outcome: "What changed: time saved, accuracy, who uses it. Numbers if you have them.",
  ai: "How AI was used and how you checked its work.",
  stack: ["Python", "SQL"],
  demo: {
    type: "screenshots",          // live | video | screenshots | sample | code | none
    url: "",                      // live site, video link, sample file or repo
    images: [],                   // e.g. ["assets/projects/short-id/1.png"]
    caption: "What the demo shows."
  },
  links: [ { label: "Code", url: "" } ]
},
... to here */

/* Links on the train cars in the skyline (and nowhere else you need to edit). */
const LINKS = [
  { label: "LinkedIn", url: "https://www.linkedin.com/in/joe-ruzicka" },
  { label: "Resume", url: "assets/JRuzicka_Resume_2026.pdf" },
  { label: "GitHub", url: "https://github.com/hunchovious" },
  { label: "Email", url: "mailto:josephruzicka01@gmail.com" }
];

/* Headings for grouped lists. Each key matches a project's "group". */
const GROUPS = {
  "Medline": {
    kicker: "Day job",
    title: "At Medline",
    note: "AI tools I built and use on an enterprise warehouse management system rollout. They're internal, so there are no public demos; walkthroughs are available on request."
  }
};

const PROJECTS = [
  {
    id: "morning-brief",
    title: "Premarket morning brief agents",
    short: "Morning brief",
    summary: "Small AI agents that each gather one kind of premarket information and hand it to an aggregator, which posts one plain-language brief to Discord.",
    year: 2026,
    status: "Live",
    category: "AI agents",
    featured: true,
    hidden: false,
    problem: "Getting ready for the market open meant checking news, the economic and earnings calendar, and key price levels across several sites every morning.",
    approach: "Independent agents each own one job and report to an aggregator. A calendar agent lists the next four weeks of market-moving events in Central time. An earnings agent shows which watchlist names report soon. A levels agent maps each ticker's premarket price against prior-day and prior-month highs and lows, with how much room it has. News is split into desk sub-agents (Tesla and SpaceX, semiconductors, mega-caps, Palantir, the broad market) that each write a one-line take and the headlines behind it. A gappers section explains big premarket movers. The brief flags its own data gaps at the top, posts to Discord through a webhook, and runs on free or near-free data sources.",
    outcome: "Live and posting complete briefs to Discord, as in the screenshots. A few data sources are still being tightened, and the brief flags any gaps itself.",
    ai: "Designed the agent split and each agent's instructions, built it with Claude Code, and checked sample briefs against the day's actual news and calendar.",
    stack: ["Python", "Claude Code", "Multi-agent", "Discord webhook", "APIs"],
    demo: {
      type: "screenshots",
      url: "",
      images: [
        "assets/projects/morning-brief/1-calendar.jpg",
        "assets/projects/morning-brief/2-levels.jpg",
        "assets/projects/morning-brief/3-news.jpg",
        "assets/projects/morning-brief/4-gappers.jpg"
      ],
      caption: "A real brief from Dec 1, 2026, posted to Discord: data-quality warnings, the four-week calendar, earnings windows, key levels per ticker, news by desk, and premarket gappers."
    },
    links: []
  },
  {
    id: "daily-game-stash",
    title: "Daily Game Stash",
    short: "Daily Game Stash",
    summary: "A web app that keeps every daily game you play, from word puzzles to maps and music, on one shelf, with streaks that track themselves.",
    year: 2026,
    status: "Live",
    category: "Web apps",
    featured: true,
    hidden: false,
    problem: "People who play several daily games juggle bookmarks and lose track of streaks across a dozen sites.",
    approach: "A Next.js web app built as an illustrated cut-paper room. The bookshelf is the interface: a tear-off Game of the Day calendar, books for Daily Games, a Back Shelf and the Library, plus Your Stats, Friends and Global leaderboards. Opening a game from the shelf keeps your streak automatically, with no account needed, and the room changes with the seasons.",
    outcome: "Live and free to use.",
    ai: "Designed and built with Claude, from the first prototype and logo directions through a roadmap and build log.",
    stack: ["Next.js", "React", "Web app", "Illustration"],
    demo: {
      type: "live",
      url: "https://www.dailygamestash.com",
      images: [
        "assets/projects/daily-game-stash/shelf-desktop.jpg",
        "assets/projects/daily-game-stash/shelf-phone.jpg"
      ],
      caption: "The holiday room on desktop and phone. Open the live site to play."
    },
    links: [ { label: "Visit the site", url: "https://www.dailygamestash.com" } ]
  },
  {
    id: "on-call-bot",
    title: "On-call production assistant",
    short: "On-call bot",
    summary: "An AI assistant that helps on-call teammates diagnose and resolve live production issues on a warehouse system.",
    year: 2026,
    status: "In use",
    category: "AI agents",
    featured: true,
    hidden: false,
    group: "Medline",
    problem: "During on-call shifts on an enterprise WMS rollout at Medline, teammates had to dig through logs and documentation under time pressure to resolve live issues.",
    approach: "Built an assistant that pulls the relevant context for an incident and walks the on-call person toward a diagnosis and fix, with a human approving anything that touches production.",
    outcome: "Used by teammates during real-time incidents.",
    ai: "Designed the instructions and guardrails, tested against real incident types, and kept people in the loop for every production change.",
    stack: ["AI agents", "Oracle SQL", "WMS"],
    demo: {
      type: "none",
      url: "",
      images: [],
      caption: "Internal to Medline, so there's no public demo. A sanitized walkthrough is available on request."
    },
    links: []
  },
  {
    id: "context-agent",
    title: "Context agent",
    short: "Context agent",
    summary: "An agent that feeds AI tools only the project context each task needs, instead of the whole project.",
    year: 2026,
    status: "In use",
    category: "AI agents",
    featured: true,
    hidden: false,
    group: "Medline",
    problem: "AI tools on a large implementation project were being handed far more background than each task needed, which was slow and expensive.",
    approach: "Built an agent that selects and supplies just the project context relevant to the task at hand.",
    outcome: "Cut token usage by hundreds of thousands.",
    ai: "Designed and tuned the agent; checked that trimmed context still produced correct answers.",
    stack: ["AI agents", "Prompt design"],
    demo: { type: "none", url: "", images: [], caption: "Internal to Medline. A sanitized walkthrough is available on request." },
    links: []
  },
  {
    id: "formatting-skill",
    title: "Document formatting skill",
    short: "Formatter",
    summary: "An AI skill that applies team document standards to new documents automatically.",
    year: 2026,
    status: "In use",
    category: "AI agents",
    featured: false,
    hidden: false,
    group: "Medline",
    problem: "Project documents had to be reformatted by hand to match team standards.",
    approach: "Built and improved a reusable skill that applies the standards consistently to new documents.",
    outcome: "Saves hours of manual document work.",
    ai: "Wrote and refined the skill's instructions against real documents.",
    stack: ["AI skills", "Documentation"],
    demo: { type: "none", url: "", images: [], caption: "Internal to Medline. A before-and-after on a dummy document is available on request." },
    links: []
  }
];

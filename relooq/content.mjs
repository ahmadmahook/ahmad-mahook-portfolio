export const metadata = {
  Role: "Sole Product Designer",
  Focus: "Enterprise UX & Design Systems",
  Team: "5 Developers, 1 Product Manager, 1 Designer",
  Timeframe: "8 months, January–August 2024",
  "Project type": "Internal B2B Product",
};

const screen = (name, alt) => ({
  src: "rq-" + name + ".webp",
  dark: name.startsWith("before-") ? null : "rq-" + name + "-dark.webp",
  width: 1920,
  height: 1200,
  alt,
});
export const media = {
  publish: screen(
    "publish",
    "Publish tab with the draft questionnaire and rules available for review.",
  ),
  kit: [],
  logic: [],
  organization: [],
  comparisons: {
    build: {
      label: "Survey creation",
      before: screen(
        "before-build",
        "Question list and Add question inside the administration workspace.",
      ),
      after: screen(
        "build",
        "Survey Studio with persistent question navigation, a multiple-choice editor and a folder tree.",
      ),
    },
    logic: {
      label: "Survey logic",
      before: screen(
        "before-logic",
        "One answer rule configured within Question 03.",
      ),
      after: screen(
        "logic",
        "Three editable if/then cards for skipping questions, hiding a group and ending the interview.",
      ),
    },
    groups: {
      label: "Question organization",
      before: screen(
        "before-groups",
        "A flat table with a group column beside each question.",
      ),
      after: screen(
        "groups",
        "Rating question 05 selected in the Service quality group with independent shuffle controls.",
      ),
    },
  },
};
export const ideas = [
  [
    "application",
    "Dedicated Survey Studio",
    "Separate survey creation from administration.",
  ],
  [
    "flow",
    "Unified Workflow",
    "Keep building, logic and publishing in one workspace.",
  ],
  [
    "list",
    "Persistent Question Navigation",
    "Keep long questionnaires in reach for navigation and reordering.",
  ],
  [
    "flow--branch",
    "Centralized Logic Builder",
    "Show existing if/then rules together for review and editing.",
  ],
  [
    "folder--tree",
    "Hierarchical Question Grouping",
    "Nest question groups inside folders and subfolders.",
  ],
  [
    "shuffle",
    "Selective Randomization",
    "Choose where to shuffle groups or individual questions.",
  ],
  [
    "send",
    "Integrated Publishing",
    "Give publishing its own stage in the studio.",
  ],
];

export const experiences = [
  [
    "settings",
    "Administration",
    "Administrators manage surveys, operators, assignments and internal operations.",
  ],
  [
    "headset",
    "Operator",
    "Operators conduct telephone interviews and record survey responses.",
  ],
];
export const scope = [
  [
    "Survey tools",
    [
      ["flow--branch", "Survey Logic"],
      ["folder--tree", "Survey Organization"],
      ["document", "Survey Builder"],
    ],
  ],
  [
    "Operations",
    [
      ["group", "HR Management"],
      ["phone", "Call Center Management"],
      ["chart--bar", "Reporting & Analytics"],
    ],
  ],
  [
    "Across workflows",
    [
      ["locked", "Roles & Permissions"],
      ["undo", "Error Prevention & Recovery"],
      ["headset", "Operator Experience"],
    ],
  ],
];

export const outcomes = [
  ["Task success", "58%", "81%", "Post-launch usability test"],
  ["Survey completion time", "Baseline", "10–15% less", "System logs"],
  ["Critical errors per session", "3–4", "1", "System logs"],
  ["Critical drop-off points", "2", "0", "Post-launch usability test"],
];

export const story = [
  [
    "flag",
    "The Starting Line",
    "Introduction",
    "I still remember my manager’s welcome on my first day as the company’s first dedicated designer.",
    {
      quote:
        "“We will take the water gun from you and put you behind a machine gun.”",
    },
    "I had never worked in the industry. My first challenge was understanding how a decision in the survey builder changed the course of a phone call.",
  ],
  [
    "diagram",
    "One platform, two experiences",
    "Product ecosystem",
    "ReLOOQ supported computer-assisted telephone interviewing. The rules an administrator set for each answer determined which question an operator asked next.",
    { diagram: "apps" },
    "My work spanned nine areas. The two highlighted below were where survey authors most often needed help.",
    { diagram: "scope" },
  ],
  [
    "task",
    "Where authors got stuck",
    "Research",
    "I watched survey authors use the existing builder, then sent a questionnaire through ReLOOQ itself. Collecting answers before our group discussion let people describe problems independently.",
    { table: [
      ["Measure", "Baseline", "What I observed"],
      ["Task success", "58%", "Authors needed workarounds or developer help."],
      ["Completion time", "Hours", "Long questionnaires made it easy to lose your place."],
      ["Critical errors", "3–4 per session", "Some mistakes required a database fix."],
    ] },
    "In the discussion, authors explained why they hesitated to edit a live survey. They couldn’t predict which questions a change would affect or how to undo it.",
  ],
  [
    "idea",
    "Three priorities for the redesign",
    "Key insights",
    { rows: [
      ["Survey logic", "Authors could start a branch but needed a developer to finish it. They needed to see the condition and destination together."],
      ["Survey organization", "Losing a survey among hundreds of files could mean rebuilding it. Authors needed a predictable folder structure and a reliable way back."],
      ["Unified design language", "Controls behaved differently across the platform. Both teams needed to recognize field states and recover from errors the same way."],
    ] },
  ],
  [
    "search",
    "Patterns worth borrowing",
    "Competitive analysis",
    "Typeform and SurveyMonkey showed how to express a branch as a visual if/then rule. I studied how Notion, Airtable, Qualtrics and Confluence paired folder navigation with search as collections grew.",
  ],
  [
    "grid",
    "A Common Language",
    "Design System",
    "I used IBM Carbon as the starting point for a shared UI kit. Defining tokens, components and interaction states with developers gave us a consistent way to implement both experiences.",
    { showcase: true },
    { gallery: "kit" },
  ],
  [
    "group",
    "What could authors do on their own?",
    "Ideation",
    "In one workshop, the product manager, technical lead and I weighed each idea against three questions. Could authors complete the task independently? Could the platform support it? Would it reduce the need for intervention?",
    { ideas: true },
  ],
  [
    "flow",
    "What We Built",
    "Design Solutions",
    {
      note: "Reconstructed interfaces · The screens below use fictional examples. Drag the divider or use the slider to compare versions. Open Before or After for a full-size view.",
    },
    {
      rows: [
        [
          "Dedicated Survey Studio",
          "In administration, the question list and Add question control competed with HR, reporting and call center tools. I moved survey creation into a dedicated studio with Build Survey, Logic and Publish tabs. The left panel keeps the question list above the selected question’s properties while the center adapts to its answer type.",
        ],
      ],
    },
    { compare: "build" },
    {
      rows: [
        [
          "Survey logic",
          "Survey authors could set a rule inside a question, but there was no single place to see what they had already configured. They often had to run through the whole questionnaire to trace a branch. I brought those rules together in editable if/then cards. Each shows the question, answer and action. A warning marks any rule that ends the interview.",
        ],
      ],
    },
    { compare: "logic" },
    {
      rows: [
        [
          "Survey organization",
          "I reworked the folder hierarchy so survey authors could group related surveys and retrace the same path when they returned to edit one. The structure gave long-running work a predictable home.",
        ],
        [
          "Within a questionnaire",
          "The left list lets survey authors move between questions and reorder them. The right panel shows how questions fit into groups and nested folders. Survey authors can shuffle groups within a folder or questions within a group, keeping the rest in order.",
        ],
      ],
    },
    { compare: "groups" },
    {
      rows: [
        [
          "Publishing",
          "Survey authors set dates and other prerequisites before creating the survey. They could review the questionnaire and its logic in the studio before publishing. Operator assignment stayed in administration.",
        ],
      ],
    },
    { publish: true },
  ],
  [
    "checkmark--outline",
    "Does It Actually Work?",
    "Validation",
    "I repeated the usability test against the original baseline. We also ran a preference test with alternative logic and folder designs to learn which felt most natural to survey authors.",
    {
      table: [
        ["Measure", "Baseline", "Redesign test"],
        ...outcomes.map((row) => row.slice(0, 3)),
      ],
    },
    { chart: true },
  ],
  [
    "chart--bar",
    "Before and After, in Numbers",
    "Impact",
    "I left before launch. The team later shared the results below. They reported the same improvements as the redesign test, this time drawing on post-launch usability testing and system logs.",
    { impact: true },
    "The operational change I cared about most was easy to describe. A survey author could finish setting up the logic without waiting for a developer.",
  ],
  [
    "roadmap",
    "Looking Back to Move Forward",
    "Reflection",
    "My first job changed what I looked for in a design review. I’d learned to examine what happened on a screen. Now I also wanted to know who had to stop working when someone got stuck, and what that interruption cost.",
    "Seeing how business priorities and operational constraints shaped our decisions pushed me toward an MBA. I wanted to understand those forces well enough to make better design decisions.",
    "What stays with me most is the trust behind my manager’s words. I arrived without a portfolio or industry experience, and the team gave me responsibility for tools they depended on every day.",
  ],
];

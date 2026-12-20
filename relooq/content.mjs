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
  ra: screen(
    "ra",
    "Research Assistant dashboard with six dealership research services.",
  ),
  operator: screen(
    "operator",
    "CATI call controls, interview script and sample customer details.",
  ),
  admin: screen(
    "admin",
    "CATI administration with a survey overview and a link to Survey Studio.",
  ),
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

export const applications = [
  [
    "ra",
    "chart--line",
    "Research Assistant (RA)",
    "Automotive dealerships could explore customer insights, track satisfaction, analyze behavior and request research services in one place.",
  ],
  [
    "operator",
    "headset",
    "CATI Operator",
    "Interviewers could manage customer details, conduct telephone interviews and record responses in structured surveys.",
  ],
  [
    "admin",
    "settings",
    "CATI Admin",
    "The internal team managed survey creation, administration and day-to-day business operations here.",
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
    "On my first day as a product designer, my manager told me something I still remember.",
    {
      quote:
        "“We will take the water gun from you and put you behind a machine gun.”",
    },
    "I’d never had an internship or worked in the industry. Now I was the company’s first dedicated designer, responsible for bringing consistency and clarity to three applications. To understand a single screen, I often had to follow the work from one team to another.",
    {
      emphasis:
        "I wasn't designing a single product. I was designing within an entire business.",
    },
  ],
  [
    "diagram",
    "Three Applications, One Foundation",
    "Product Ecosystem",
    "Dealerships used Research Assistant to understand their customers. Behind that service, two sides of the same computer-assisted telephone interviewing (CATI) platform connected the people preparing surveys with the people making calls.",
    {
      note: "These English previews are reconstructions with fictional data and anonymized branding. Open any preview to inspect it at full size.",
    },
    { diagram: "apps" },
  ],
  [
    "tree-view",
    "Understanding the Scale",
    "Scope of Contribution",
    "My work ranged from the tools people used to build a survey to the permissions that determined who could change it. Error recovery and the operator experience cut across those workflows.",
    { diagram: "scope" },
    "I’ll focus on three contributions here. The unified UI kit gave us a common starting point. Survey logic and survey organization show how that foundation translated into daily work.",
  ],
  [
    "list",
    "The Story at a Glance",
    "Summary",
    {
      rows: [
        [
          "Problem",
          "Operators could start building a survey on their own, then get stuck configuring a branch or finding earlier work.",
        ],
        [
          "Action",
          "I redesigned the logic flow and folder hierarchy using a shared set of components and interaction patterns.",
        ],
        [
          "Result",
          "Operators could configure logic directly in the interface. In testing, task success rose from 58% to 81%.",
        ],
      ],
    },
  ],
  [
    "building",
    "Everything You Need to Know Before We Begin",
    "Context",
    "A market research firm ran much of its business through one internal platform. Alongside HR and call center operations sat a survey builder powerful enough to handle long interviews with many possible paths.",
    "An operator had to decide which question came next for each answer. Even a small change meant reasoning through the rest of the interview. Finding the right survey to edit was a challenge in itself.",
  ],
  [
    "document",
    "What We Already Know",
    "Existing Evidence",
    "The team already knew that a complex survey could take hours to prepare. What we needed to understand was where that time went. How much came from writing the questions, and how much came from working around the tool?",
    {
      note: "In retrospect, reports on workplace software from Freshworks (2025) and TeamViewer (2026) describe a similar cost to everyday digital friction. Both appeared after this project. Our decisions in 2024 came from watching operators work.",
    },
  ],
  [
    "task",
    "The First Step",
    "Baseline Usability Test",
    "Before changing the interface, I watched operators work through existing tasks. I paid particular attention to moments when someone had to leave the tool or ask a developer to step in.",
    {
      table: [
        ["Measure", "Baseline", "What I observed"],
        [
          "Task success",
          "58%",
          "Some operators relied on workarounds or developer help.",
        ],
        [
          "Completion time",
          "Hours",
          "Complex surveys demanded sustained work.",
        ],
        [
          "Critical errors",
          "3–4 per session",
          "Recovery required intervention in the database.",
        ],
        [
          "Drop-off points",
          "2",
          "Operators got stuck configuring logic and organizing folders.",
        ],
      ],
    },
  ],
  [
    "list--checked",
    "Every Voice, Without Influence",
    "Survey",
    "I sent a structured questionnaire to the entire operator team using the very survey builder we were about to redesign. I collected individual responses before the group discussion so everyone could answer without hearing a colleague’s opinion first.",
    {
      rows: [
        ["Most cited difficulty", "Configuring survey logic."],
        [
          "Working independently",
          "Operators described needing developer help to finish a branch.",
        ],
        [
          "Finding work",
          "Difficult folder navigation meant operators lost track of surveys.",
        ],
      ],
    },
  ],
  [
    "chat",
    "Reading Between the Lines",
    "Focus Group",
    "In a short, informal discussion, I asked operators to walk me through the points where they got stuck. The distinction between starting a task and finishing it mattered. People could begin setting up logic themselves, then hit a condition they couldn’t resolve.",
    {
      emphasis:
        "Operators were afraid that editing a live survey would break it.",
    },
    "They couldn’t tell how to undo a mistake. Long surveys also made it hard to keep their place. Across hundreds of surveys, losing track of a file could mean doing the same work twice.",
  ],
  [
    "user",
    "A Deliberate Skip",
    "Research Methodology",
    "I skipped formal personas. The operators worked a few desks away and shared the same core tasks. When a question came up, I could sit beside someone and see how they handled it. That gave me a way to check assumptions throughout the project.",
  ],
  [
    "idea",
    "Where All Roads Led",
    "Key Insights",
    {
      rows: [
        [
          "Survey Logic",
          "A decision about the next question had become a technical dependency. Operators needed to understand and change a branch without asking a developer to finish it.",
        ],
        [
          "Survey Organization",
          "The cost of a confusing folder structure showed up as duplicate work. People needed a predictable place to put a survey and a reliable way back to it.",
        ],
        [
          "Unified Design Language",
          "Each application had developed its own visual conventions, components and interaction patterns. As the ecosystem grew, keeping them consistent became harder. We needed a shared foundation that could evolve with all three products.",
        ],
      ],
    },
  ],
  [
    "search",
    "What the Market Already Solved",
    "Competitive Analysis",
    "I looked for familiar patterns that could help operators answer two questions.",
    {
      rows: [
        [
          "Where does this answer lead?",
          "Typeform and SurveyMonkey showed how visual if/then rules could express a branch in the same terms an interviewer would use.",
        ],
        [
          "Where did I put that survey?",
          "In Notion, Airtable, Qualtrics and Confluence, I looked at how workspaces, folders and search work together as collections grow.",
        ],
      ],
    },
  ],
  [
    "grid",
    "A Common Language",
    "Design System",
    "An interviewer and a dealership analyst had different tasks. Both needed to recognize a field, understand its state and know what an action would do.",
    {
      quote:
        "Consistency doesn't mean making everything look the same. It means making different things speak the same language.",
    },
    "I used IBM Carbon as the basis for a product-specific UI kit. I brought visual foundations, reusable components and common interaction patterns together so developers and I could carry the same decisions across all three applications.",
    { showcase: true },
    { gallery: "kit" },
  ],
  [
    "group",
    "One Room, Three Lenses, One Shot",
    "Ideation",
    "With a tight deadline, the product manager, technical lead and I met for one workshop. We evaluated each idea from three perspectives.",
    {
      rows: [
        ["Desirability", "Could an operator finish the task independently?"],
        [
          "Feasibility",
          "Could we support the workflow within the existing platform?",
        ],
        [
          "Viability",
          "Would the change reduce the operational burden on the business?",
        ],
      ],
    },
    { venn: true },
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
    { detail: true },
    {
      rows: [
        [
          "Survey logic",
          "Operators could set a rule inside a question, but there was no single place to see what they had already configured. They often had to run through the whole questionnaire to trace a branch. I brought those rules together in editable if/then cards. Each shows the question, answer and action. A warning marks any rule that ends the interview.",
        ],
      ],
    },
    { compare: "logic" },
    {
      rows: [
        [
          "Survey organization",
          "I reworked the folder hierarchy so operators could group related surveys and retrace the same path when they returned to edit one. The structure gave long-running work a predictable home.",
        ],
        [
          "Within a questionnaire",
          "The left list lets operators move between questions and reorder them. The right panel shows how questions fit into groups and nested folders. Operators can shuffle groups within a folder or questions within a group, keeping the rest in order.",
        ],
      ],
    },
    { compare: "groups" },
    {
      rows: [
        [
          "Publishing",
          "Operators set dates and other prerequisites before creating the survey. They could review the questionnaire and its logic in the studio before publishing. Operator assignment stayed in administration.",
        ],
      ],
    },
    { publish: true },
  ],
  [
    "checkmark--outline",
    "Does It Actually Work?",
    "Validation",
    "I repeated the usability test against the original baseline. We also ran a preference test with alternative logic and folder designs to learn which felt most natural to operators.",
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
    "The operational change I cared about most was easy to describe. An operator could finish setting up survey logic without opening the database or waiting for a developer.",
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

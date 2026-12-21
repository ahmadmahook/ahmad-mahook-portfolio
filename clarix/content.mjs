export const clarix = {
  metadata: {
    Role: "Designer",
    Focus: "Product Design, Service Design",
    Team: "3 Designers, 1 Product Manager",
    Timeline: "6 weeks",
    "Project type": "Mentored Project",
  },
  discovery: {
    label: "Problem Discovery",
    caption: "When innovation comes at a cost",
    title:
      "Nearly 50% of tech professionals struggle with anxiety, depression, or burnout.",
    body: "We reviewed over 50 articles and accounts of working in tech. Long hours, constant connectivity and a lack of support came up repeatedly.",
    source: "We read accounts on Medium, Reddit, Twitter and LinkedIn alongside research from the OECD, WHO and ILO.",
    stats: [
      [
        "1 out of 2 tech professionals experience burnout",
        "Long working hours",
      ],
      [
        "1 out of 3 tech professionals suffer from anxiety disorders",
        "Constant connectivity",
        "High-pressure environment",
      ],
      [
        "1 out of 3 tech professionals is facing depression",
        "Isolation",
        "Lack of support",
      ],
      [
        "1 out of 5 tech professionals have problems with adjustment disorders",
        "The fast-paced and ever-changing tech environment",
      ],
    ],
    question:
      "How might we create a solution that improves mental wellness, reduces burnout, and fosters sustainable productivity among tech professionals?",
  },
  competition: {
    label: "Competitive Analysis",
    caption: "Lyra, Headspace and Calm",
    title: "Another app meant another task.",
    body: "Wellness tools offered support outside the workday. A junior developer waiting for guidance and a team lead juggling deadlines needed help inside the tools they already used. That steered us toward a browser extension.",
  },
  survey: {
    label: "Survey",
    caption: "More than 50 tech professionals",
    title: "Unclear expectations were a leading source of stress.",
    body: "We asked people across roles and seniority levels about pressure at work and the support they wanted.",
    groups: [
      ["Sources of pressure", [
        ["Named unclear expectations as their main stressor", 61],
        ["Cited financial barriers to managing wellbeing", 59],
        ["Worked more than 40 hours a week", 45, true],
        ["Reported poor team collaboration", 43],
      ]],
      ["Support at work", [
        ["Wanted a supportive leader or mentor", 61],
        ["Prioritized flexible hours and workload management", 49],
        ["Considered wellness programs effective", 37],
      ]],
    ],
    note: "The group working over 40 hours reported the most burnout. Less senior respondents reported more demotivation.",
  },
  focus: {
    label: "Focus Group",
    caption: "Behind the numbers",
    title: "“They say, ‘You don’t need to work on that task, go do another one.’ That kind of thing gives me a lot of stress.”",
    body: "Nobody joined our first online session. We lost a day of our six-week project and reconvened the following day. Participants described what happened when an urgent message displaced planned work and how hard it was to ask for help.",
  },
  evidence: {
    label: "Research Insights",
    caption: "Survey, focus group and desk research",
    title: "What made work harder, and what helped?",
    findings: [
      ["list-check", "Unclear responsibilities", "61% named unclear expectations as their main stressor. People described half-written tasks and sudden reassignments that made their contributions feel disposable.", "“a little more precise planning, tasks would be clearer, more specific about what I need to do.”"],
      ["clock", "Deadlines and double duty", "People working over 40 hours reported the most burnout. Participants described covering two roles under unrealistic deadlines. ISACA also reported 73% burnout amid rising workloads."],
      ["users", "Junior staff needed guidance", "61% wanted a supportive leader or mentor. Junior staff described teaching themselves after hours and taking the blame when something went wrong.", "“I studied all night at home to catch up.”"],
      ["calendar", "Control over the week", "49% prioritized flexible hours and manageable workloads. Participants wanted a plan for the following week and the freedom to decide when to take breaks.", "“If a program is done this week, there should be a program for next week… so you know exactly what you’re doing.”"],
      ["messages", "Messages interrupted deep work", "43% cited poor collaboration. Developers and designers described friction between teams, while repeated meeting requests left little time for sustained work.", "“Constant messages: ‘answer this, join this meeting’ it really raised my anxiety being in those situations.”"],
      ["flag", "A launch made progress visible", "Participants described a lift in morale across teams when a product shipped. Seeing the result gave people a reason to take pride in their work.", "“When our product finally launched, the entire company’s atmosphere changed. Even people outside our team felt uplifted; at least we saw an outcome.”"],
    ],
  },
  journey: {
    label: "Journey Mapping",
    caption: "A junior developer’s first six months",
    title: "How enthusiasm turned into a search for a new role",
    stages: [
      ["Challenge seeker", "Volunteers for complex features and asks questions in code reviews.", "Enthusiastic"],
      ["Flying solo", "Hesitates to interrupt senior developers and relies on tutorials.", "Unsupported"],
      ["Skill mismatch", "Gets routine fixes while teammates take on new features.", "Restless"],
      ["Recognition gap", "Sees peers get visible projects without understanding why.", "Overlooked"],
      ["Growth stalls", "Completes assigned work but stops suggesting improvements.", "Disappointed"],
      ["Career review", "Considers asking a former mentor about other opportunities.", "Determined"],
    ],
    body: "A quieter inbox could help this developer concentrate. It couldn’t replace a mentor or explain how the team assigned work.",
  },
  ideas: {
    label: "Ideation",
    caption: "Impact and effort",
    title: "From over 100 ideas to 18 concepts",
    body: "We weighed the potential benefit of each idea against the effort to build it. The matrix helped us decide which concepts to explore in the interface.",
    axes: ["Impact", "Effort"],
    items: [
      [
        "Task Clarifier AI",
        "Quickly turns vague assignments into clear, actionable steps and success metrics staff can review with their manager.",
        false,
      ],
      [
        "Adaptive Calendar",
        "Automatically adjusts priorities and reschedules tasks in staff calendars as new deadlines or urgent work appear or project scope changes.",
        true,
      ],
      [
        "Message Digest AI",
        "Delivers daily summaries of key Slack or email updates, helping staff stay informed in minutes.",
        true,
      ],
      [
        "Invisible Work Agent",
        "Delegates routine admin tasks like reports and emails to an AI assistant for staff.",
        false,
      ],
      [
        "Workplace Extensions",
        "Integrates wellness reminders and workload alerts directly into staff’s everyday tools like Jira, Trello, or Slack.",
        true,
      ],
      [
        "Personal Impact Journal",
        "Helps staff track weekly accomplishments, challenges, and business impact in a private digital journal.",
        false,
      ],
      [
        "Manager Reminders",
        "Nudges managers to check in with staff, offering suggested conversation starters and timing.",
        true,
      ],
      [
        "Buddy Check-In Tool",
        "Pairs staff with a different colleague each week for informal, supportive conversations.",
        true,
      ],
      [
        "Digital Work Hours Guard",
        "Aligns staff tasks with energy peaks and nudges breaks when work patterns become unhealthy.",
        false,
      ],
      [
        "AI Support Chatbot",
        "Delivers real-time, context-aware support for staff facing technical or emotional challenges.",
        false,
      ],
      [
        "Smart Notification Filter",
        "Prioritizes communications so staff see urgent emails and messages first, with less important ones batched for later.",
        false,
      ],
      [
        "Shared Company Dashboard",
        "Displays real-time availability and workload status of staff across the company before colleagues reach out.",
        false,
      ],
      [
        "Capacity Balancer",
        "Visualizes team workload distribution and suggests ways to balance tasks among staff to prevent burnout.",
        false,
      ],
      [
        "Focus Mode + Auto-Responder",
        "Blocks notifications and automatically lets colleagues know when staff will be available again during deep work sessions.",
        true,
      ],
      [
        "Anonymous Suggestion Dashboard",
        "Provides staff with a safe space to submit anonymous feedback and anonymous surveys about workplace stress or management issues.",
        false,
      ],
      [
        "Micro-Break Scheduler",
        "Provides personalized break suggestions, like short walks or breathing exercises or adaptive mindfulness, based on staff activity or when they feel overwhelmed.",
        true,
      ],
      [
        "Stress Index Dashboard",
        "Monitors staff wellness based on work patterns, provides staff with early warnings about burnout risk, and enables sharing of data with managers when needed.",
        false,
      ],
      [
        "Flexible Work Location Tracker",
        "Helps staff discover which environments boost productivity and mood.",
        false,
      ],
    ],
  },
  design: {
    label: "UI Design",
    caption: "Bringing the vision to life",
    title: "Name + Logo",
    body: "ClariX helps tech professionals manage stress, stay focused, and take care of their mental wellness in high-pressure environments. The first part, “Clari”, playfully nods to clarity; the kind of mental clarity that helps you think straight, make decisions, and feel in control; while “X” stands for excellence and innovation.",
    letter: "Letter C",
    brand: "ClariX",
    variants: "Extension look and variants",
    labels: ["Extension", "Hovered", "Focus mode", "Notifications"],
  },
  impact: {
    label: "Impact",
    caption: "What remains to test",
    title: "Can people finish a task with fewer interruptions?",
    body: "We designed the extension to reduce switching between tools and give people control over notifications. We would need to observe it in everyday use to know whether those changes helped people focus or affected burnout.",
  },
  takeaways: {
    label: "Takeaways",
    caption: "Privacy and autonomy",
    title: "Who gets to see a focus session?",
    body: "Working in tech made it tempting to treat my own frustrations as evidence. Hearing how much people needed guidance reminded me how little a tool alone could change.",
    more: ["A personal activity history could also become a tool for micromanagement. The ethical risk is turning time spent in focus mode into a measure of performance. I’d want employees to decide what stays private and what they share."],
  },
};

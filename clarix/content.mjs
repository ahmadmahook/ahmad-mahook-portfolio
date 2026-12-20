export const clarix = {
  metadata: {
    Focus: "Product Design, Service Design",
    Team: "3 Designers, 1 Product Manager",
    Timeframe: "6 weeks",
    "Project type": "Mentored Project",
  },
  intro: {
    label: "Introduction",
    caption: "Setting the stage",
    title: "Summary",
    body: "A product design project into to understand tech professionals burnout not from working too much, but from working in chaos. Through research with product managers, developers, designers, and team leads, we uncovered that constant tool-switching, unclear priorities, and relentless notifications fragment their days before meaningful work begins. We designed a solution that unifies scattered tools, protects focus time, and surfaces what actually matters, giving professionals control over their attention.",
    scope: "Project Scope",
    team: "I worked with two other designers and one product manager over six weeks, designing for tech professionals across roles: smart, driven people who start their day with intention but end it feeling like they ran a marathon without crossing the finish line.",
  },
  discovery: {
    label: "Problem Discovery",
    caption: "When innovation comes at a cost",
    title:
      "Nearly 50% of tech professionals struggle with anxiety, depression, or burnout.",
    body: "While researching the mental health landscape for tech professionals, we read over 50 articles from different sources and went through social media platforms to understand their lived experiences. The depth of the crisis became even clearer when we examined the data:",
    source: "Source:",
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
    caption: "What others are building",
    title: "We're drowning in wellness apps, while real problems go unsolved",
    body: "Looking at the top applications in the mental health and wellness space, we analyzed how they approach supporting tech professionals. Through our competitive benchmarking, we discovered patterns in how these platforms operate and where they fall short. We came to four key conclusions:",
    points: [
      [
        "The Data-Driven Wellness Paradox",
        "Tech professionals want to track their wellness through data and metrics, rather than gamified approaches with scores and rewards that trigger the same perfectionist thinking that caused their burnout in the first place.",
      ],
      [
        "The One-Size-Fits-Nobody Problem",
        "Corporate wellness treats all employees identically, ignoring that a junior developer needs mentorship while a senior PM needs workload boundaries - personalized interventions by role are missing.",
      ],
      [
        "Wellness in the Flow, Not Out of It",
        "Tech workers quit wellness apps not because they don't care about wellness, but because using them feels like extra work. There's a lack of solutions that integrate wellness into their existing tools and workflows.",
      ],
      [
        'Tech Professionals Tend to Not Take Advice from "Outsiders"',
        "Tech workers tend to not trust traditional wellness experts and feel uneasy being vulnerable in groups. They need respected technical voices and problem-solving frameworks, not emotion-focused approaches.",
      ],
    ],
  },
  survey: {
    label: "Survey",
    caption: "Tech professionals share their truth",
    title:
      "Over half of tech professionals are already past their breaking point",
    body: "We surveyed over 50 tech professionals across different roles and seniority levels to capture the scope and nature of mental health challenges in the industry. The responses revealed critical patterns around burnout, workload pressure, and the urgent need for organizational support rather than surface-level wellness solutions.",
    responses: [
      "61% of respondents identify unclear expectations as their main cause of stress.",
      "Approximately 45% of respondents work more than 40 hours per week and report the highest levels of burnout.",
      "61% of respondents explicitly desire a supportive leader or mentor.",
      "49% consider flexible hours and better workload management essential.",
      "59% of respondents cite financial constraints as a barrier to effectively managing their mental wellness at work.",
      "Lower seniority levels correlate with higher demotivation.",
    ],
    additional: "37% view wellness programs effective.",
  },
  focus: {
    label: "Focus Group",
    caption: "Honest conversations about tech life",
    title: "A failed session cost us a critical day of our timeline",
    body: "Our first focus group session had zero attendees. We scrambled to reschedule for the next day, losing a full day and putting us under extreme deadline pressure for the rest of the project. Despite the setback, the rescheduled session delivered insights surveys couldn't capture.",
  },
  evidence: {
    title: "Other key insights we discovered:",
    labels: ["Survey Support", "Focus Group Support", "Desk Research Support"],
    cards: [
      {
        title: "Ambiguity and Role Clarity as a Core Stressor",
        summary:
          "When responsibilities aren’t clear, employees feel like their contributions don’t matter. This sense of being expendable creates anxiety that chips away at both performance and loyalty.",
        survey:
          "cite unclear expectations; repeated mentions of undocumented and half-finished tasks.",
        visual: "61%",
        focus: "Consistent calls for clearer goals, roles, and process flows.",
        quotes: [
          "“a little more precise planning, tasks would be clearer, more specific about what I need to do.”",
          "“They say, ‘ you don’t need to work on that task, go do another one.’ That kind of thing gives me a lot of stress.”",
        ],
        desk: "Role clarity and communication are identified as critical risk-factor areas that need addressing.",
        frequency: "Frequency: High",
      },
      {
        title: "Workload & Time Pressure Linked to Burnout",
        summary:
          "Employees often view time pressure as a sign of disposability, believing that leadership favors short-term results over sustainable growth. Consequently, burnout becomes not just physical exhaustion but a reflection of the workplace culture.",
        survey:
          "The group working >40 hours reports the most burnout; a positive correlation exists between workload/time pressure and the effects of stress.",
        visual: "More hours → More time pressure → More stress → More burnout",
        focus:
          "Heavy workload, unrealistic deadlines, and the pressure from dual roles are frequently cited.",
        quotes: [
          "“Constant messages: ‘answer this, join this meeting’ it really raised my anxiety being in those situations.”",
        ],
        desk: "High-strain jobs (characterized by high demand, low control, and low support) are recognized. ISACA reports 73% burnout amid rising workloads.",
        frequency: "Frequency: High",
      },
      {
        title: "Need for Supportive Leadership & Mentorship",
        summary:
          "Supportive leadership signals to employees that the company values their growth, not just their output. In contrast, a lack of mentorship can be seen as stagnation, leading ambitious staff to look for new opportunities.",
        survey:
          "61% desire a supportive leader/mentor; numerous complaints related to management are noted.",
        visual: "leadership",
        focus:
          "A lack of guidance for junior staff and a desire for consistent oversight and mentorship from the outset are expressed.",
        quotes: [
          "“Even though someone knew more than me, everything was dumped on me. I studied all night at home to catch up. But in the end, all mistakes, all bugs; they blamed me. ‘It’s your code, your fault.’”",
        ],
        desk: "Manager effectiveness is strongly linked to fostering inclusion, demonstrating care, and conducting regular check-ins. Upskilling managers is recommended.",
        frequency: "Frequency: High",
      },
      {
        title:
          "Preference for Structural Interventions (Flexibility, Planning, Workload Management)",
        summary:
          "Workers are calling for systemic changes, recognizing that stress comes from flaws in organizational design rather than personal weakness.",
        survey:
          "Nearly half of respondents (49%) prioritize flexible working hours and workload management, alongside other organizational solutions.",
        visual: "planning",
        focus:
          "Calls for a structured planning cadence, flexible break times, and greater visibility into results are made.",
        quotes: [
          "“If a program is done this week, there should be a program for next week… so you know exactly what you’re doing.”",
        ],
        desk: "Flexible schedules, workload alignment, and managers incorporating wellbeing items into one-on-one discussions are suggested.",
        frequency: "Frequency: High",
      },
      {
        title: "Communication Interruptions & Collaboration Friction",
        summary:
          "Interruptions break deep focus, which employees see as central to doing meaningful work. When specialized teams struggle to collaborate, it reveals cultural barriers and a lack of understanding, leading to increased frustration.",
        survey:
          "cite poor team collaboration; open comments mention ineffective communication.",
        visual: "43%",
        focus:
          "Constant messaging and meetings are reported to raise anxiety; conflicts between development and user experience (Dev-UX) teams are noted.",
        quotes: [
          "“Constant messages: ‘answer this, join this meeting’ it really raised my anxiety being in those situations.”",
        ],
        desk: "Messaging applications can blur work-life boundaries, and frequent context switching is known to reduce actual productivity.",
        frequency: "Frequency: Medium–High",
      },
      {
        title: "Outcome Visibility as an Encouragement",
        summary:
          "Seeing the real impact of their work gives employees meaning and pride. When outcomes stay invisible, effort feels wasted. Launches and milestones act like symbolic rewards, reinforcing identity and belonging.",
        survey: null,
        visual: null,
        focus:
          "Launch events were observed to significantly uplift company atmosphere and team morale.",
        quotes: [
          "“When our product finally launched, the entire company’s atmosphere changed. Even people outside our team felt uplifted; at least we saw an outcome.”",
        ],
        desk: "The role of feedback loops is often discussed in the context of wellbeing and productivity.",
        frequency: "Frequency: Medium",
      },
    ],
  },
  people: {
    label: "Personas",
    caption: "Who we’re designing for",
    title: "Bringing our research to life through 2 user personas.",
    profiles: [
      {
        tags: ["34", "Product Manager", "Senior"],
        bio: "Sara is ambitious and hardworking, but constant team-switching and endless messages blur her work-life balance. Unrealistic deadlines and heavy workload leave her anxious, exhausted, and sleepless.",
        quote:
          "“I want better teamwork, balance, and something that helps me focus on meaningful work without constant interruptions, so I can actually breathe and not feel overwhelmed all the time.”",
        name: "Sara",
        subtitle: "The Overloaded",
      },
      {
        tags: ["25", "Frontend Developer", "Junior"],
        bio: "Alex works long hours in fear of judgment, with unclear expectations and little support. Despite knowing he is capable of more, he is often assigned minimal or unchallenging tasks. His efforts go unnoticed, leaving him anxious, burned out, and stuck without growth.",
        quote:
          "“I want clear guidance and fair support, with meaningful challenges that match my abilities. I need recognition for my effort, not just blame for my mistakes.”",
        name: "Alex",
        subtitle: "The Overlooked",
      },
    ],
  },
  journey: {
    label: "Journey Mapping",
    caption: "Moments that shape the experience",
    title:
      "Lack of mentorship and recognition creates a cycle where junior developers disengage before reaching their potential.",
    body: "Junior developers enter their roles eager to learn and contribute, but without proper guidance and acknowledgment, that initial energy fades. They move from actively seeking challenges to working in isolation, from asking questions to hesitating, from suggesting improvements to staying silent. By the time they reach the point of reevaluating their career, the damage to their engagement and confidence has already been done.",
    context:
      "6 months into new tech role, learning company systems and expectations",
    opportunity: "Opportunity",
    stages: [
      {
        title: "Challenge Seeker",
        steps: [
          "Volunteers for complex features during sprint planning",
          "Studies senior developers' code to understand best practices",
          "Asks technical questions during code reviews",
        ],
        mood: "Enthusiastic and ambitious",
      },
      {
        title: "Flying Solo",
        steps: [
          "Searches for online tutorials to fill knowledge gaps",
          "Hesitates to interrupt busy senior developers with questions",
          "Makes mistakes that could have been prevented with guidance",
        ],
        mood: "Eager but unsupported",
      },
      {
        title: "Skill Mismatch",
        steps: [
          "Completes basic bug fixes while watching others work on interesting features",
          "Suggests improvements to current systems but ideas aren't implemented",
          "Feels capabilities are being underestimated",
        ],
        mood: "Underutilized and restless",
      },
      {
        title: "Recognition Void",
        steps: [
          "Delivers solid work but receives no acknowledgment",
          "Watches peers get assigned to high-visibility projects",
          "Wonders what criteria determine task assignments",
        ],
        mood: "Invisible & questioning worth",
      },
      {
        title: "Growth Stagnation",
        steps: [
          "Completes assigned work efficiently but without engagement",
          "Stops proactively suggesting technical solutions",
          "Researches what skills other companies value in developers",
        ],
        mood: "Disappointed & undervalued",
      },
      {
        title: "Career Reevaluation",
        steps: [
          "Evaluates whether staying will lead to meaningful skill development",
          "Considers reaching out to former mentors for career advice",
          "Weighs staying against seeking role with better growth opportunities",
        ],
        mood: "Determined to find better fit",
      },
    ],
  },
  story: {
    label: "Storyboarding",
    caption: "A day in the life",
    title:
      "Experiencing a day through our persona's eyes exposes where the mental load becomes unsustainable.",
    body: "Walking through a typical workday exposes the moments where pressure builds and support is absent. By tracking our persona from the first urgent notification to the evening relief of peer validation, we can identify when and where meaningful intervention matters most, insights that will shape what we build.",
    panels: [
      [
        "",
        "checking my phone before even getting out of bed. Incredible.. three Slack messages, two emails marked urgent.",
        " I CAN handle it:)",
      ],
      [
        "Everyone seems busy and full of energy. Let?s ",
        "smile and join the morning meeting, I?m just tired and a bit nervous. Deadlines, Team problems and all the things that could go wrong are all around.",
        " Am I really good enough for this job?",
      ],
      [
        "",
        "I?m trying to sound confident, but I can?t help thinking about yesterday?s bug that delayed our release.",
        " The engineering lead looked frustrated; I could sense the tension. ",
        "I felt a wave of guilt?should I have caught the issue sooner?",
      ],
      [
        "",
        "A last-minute request from sales throw my timeline off, I need to snap at a teammate over chat.",
        " The day doesn?t get much easier.",
      ],
      [
        "I?m just texting my friend?another PM?to vent. ",
        "She told me I wasn?t alone, and that helped more than I expected.",
      ],
    ],
  },
  ideas: {
    label: "Ideation",
    caption: "Imagining what could it be",
    title:
      "We filtered through over 100 potential solutions to identify the ones that could truly make a difference.",
    body: "After extensive ideation, we evaluated each solution based on its potential impact on tech professionals' mental health and the effort required to implement it. This allowed us to focus our resources on features that would deliver the greatest value while remaining feasible to build.",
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
  ui: "UI",
  impact: {
    label: "Impact",
    caption: "The outcome of the journey",
    title:
      "We expect ClariX to cut burnout rates by addressing the causes that traditional wellness apps ignore.",
    body: "By targeting the root causes: tool fragmentation, unclear priorities, and constant interruptions, rather than offering generic meditation or tracking features, ClariX is positioned to deliver measurable improvements. We anticipate significant reductions in decision fatigue, fewer context switches during work sessions, and increased time spent on meaningful tasks. Most importantly, we expect users to report feeling more in control of their workday, which our research identified as the critical factor in preventing burnout.",
  },
  takeaways: {
    label: "Takeaways",
    caption: "What we carry forward",
    title:
      "Familiar doesn’t always mean clear, and Not every step in design goes perfectly.",
    body: "Researching within our own community revealed blind spots we didn’t expect. We learned that being close to the problem can cloud perspective; This thought us that designing within your own field demands extra discipline to separate lived experience from broader patterns.",
    more: [
      "Not everything went to plan, but every setback refined our process. Missed sessions, shifting timelines, and quick adjustments reminded us that good design grows through iteration, not perfection.",
      "ClariX also raises important questions about privacy, employee autonomy, and micromanagement. A tool designed to protect focus could become a means of monitoring employees if designed or used irresponsibly.",
      "Recognizing these risks is as important as identifying the problem itself. ClariX is not a final answer, but a starting point for exploring how technology can support healthier working environments without compromising individual autonomy and trust.",
    ],
  },
};

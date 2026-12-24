import { assembly } from "./assembly/content.mjs";
import { metadata, media } from "./relooq/content.mjs";
import { sections as relooqSections } from "./relooq/components.mjs";
import { clarix } from "./clarix/content.mjs";
import { renderClariX } from "./clarix/components.mjs";
import { exploration } from "./details.mjs";
export const projects = [
  {
    visual: "assembly",
    previewAlt: "Purple phone box",
    summaryLead: "I connected shift planning, station assignments and barcode scans so teams could trace a phone from its parts to its shipping carton.",
    summaryHeadlines: ["Paper records split across stations","Mapping the handoffs","One record for each box","Traceability on the line"],
    galleries: true,
    summary: [
      "Operators packed phones by hand. Tracing a missing part meant searching paper records across stations.",
      "As the sole product designer, I interviewed managers and operators and mapped each handoff.",
      "Managers configure one component per station. A tablet shows what to scan next and confirms a match without an extra tap.",
      "Digital records replaced paper on the line. Teams could trace each box to its carton and reported faster processing.",
    ],
    cardArtwork: "assembly-card.webp",
    customStudy: true,
    metadata: assembly.metadata,
    studyIntro: assembly.description,
    nda: true,
    stylesheet: "assembly.css",
    selected: true,
    name: "Mobile Assembly Line",
    title: "From Physical to Digital",
    year: "2026",
    intro: "Digitizing and streamlining assembly-line operations.",
    description:
      "Mapped existing workflows and transformed manual processes into a digital platform, helping teams manage operations through a more structured and efficient system.",
    tags: [
      "Service Design",
      "Enterprise UX",
      "B2B Product Design",
      "SaaS",
      "Workflow Automation",
      "Process Mapping",
    ],
    sections: assembly.sections,
  },
  exploration,
  {
    visual: "relooq",
    previewAlt: "Terracotta folder",
    summaryLead: "I redesigned how survey authors decide which question an interviewer should ask next.",
    summaryHeadlines: ["A branch could stall a survey","Watching authors work","Rules authors could edit","More tasks completed independently"],
    summary: [
      "Survey authors lost track of files and needed developers to finish branching rules for phone interviews.",
      "As the first dedicated designer, I watched authors build surveys and asked where they got stuck.",
      "I designed a shared UI kit, a visual rule builder and a folder hierarchy for finding and organizing surveys.",
      "Task success in usability testing rose from 58% to 81%. Authors could edit branching rules directly.",
    ],
    cardArtwork: "relooq-card.webp",
    customStudy: true,
    metadata,
    galleries: [media.kit, media.logic, media.organization].some(group => group.some(flow => flow.frames?.length)),
    nda: true,
    stylesheet: "relooq.css",
    selected: true,
    name: "ReLOOQ",
    title: "Bringing Order to Complexity",
    year: "2024",
    intro: "Enterprise UX & Design Systems",
    description:
      "Created a shared design system for a call center platform and redesigned how teams organize surveys and manage interview logic.",
    tags: [
      "Enterprise Product Design",
      "B2B",
      "Workflow Design",
      "Information Architecture",
      "End-to-End Design",
      "Design System",
    ],
    sections: relooqSections,
  },
  {
    visual: "clarix",
    previewAlt: "Blue focus toggle",
    summaryLead: "ClariX is a browser extension concept for people juggling messages and shifting priorities.",
    summaryHeadlines: ["Interruptions broke concentration","Listening across roles","A quieter way to work","A concept ready to test"],
    summary: [
      "Messages and changing priorities pulled people away from work before they could settle into it.",
      "I worked with two other designers and a product manager to understand interruptions through a survey and focus group.",
      "Focus Mode silences interruptions. Adaptive Calendar makes room for changing deadlines. Message Digest summarizes what people missed.",
      "We turned more than 100 ideas into a focused set of interface flows. The effect on burnout remains untested.",
    ],
    cardArtwork: "clarix-card.webp",
    customStudy: true,
    galleries: true,
    metadata: clarix.metadata,
    stylesheet: "clarix.css",
    selected: true,
    name: "ClariX",
    title: "Protecting Deep Work",
    year: "2025",
    intro: "Reducing workplace mental pressure for tech professionals.",
    description:
      "Designed a browser extension that brings workplace tools together, reduces notification overload, and helps tech professionals protect their focus and manage their workday.",
    tags: [
      "Product Design",
      "Service Design",
      "Browser Extension",
      "Interaction Design",
      "Productivity & Wellbeing",
    ],
    sections: [{ component: (tool, icon) => renderClariX(clarix, tool, icon) }],
  },
];
export const profile = "I'm a Product Designer who enjoys making complicated things simpler. Over the past three years, I've designed B2B and enterprise products, combining UX research, interaction design, systems thinking and AI-assisted development. I'm currently pursuing an MBA in Strategy Management because I believe understanding the business behind a product is just as important as understanding the people who use it.";
export const cv = {
  Experience: [
    [
      "Taba Telecom",
      "Product Designer",
      "Oct 2024 — Sep 2026 · Full-time · Hybrid",
      "Responsible for the end-to-end design of a B2B manufacturing platform, transforming manual production workflows into digital experiences. Conducted research with managers and operators, mapped service workflows, and designed desktop and tablet interfaces. Designed 15+ features across production management, traceability, barcode operations, permissions and reporting.",
    ],
    [
      "The Top Dogs Studio",
      "Product Designer",
      "Sep 2025 — Nov 2025 · Contract · Remote",
      "Designed user flows and interfaces for a consumer mobile product serving an international client, collaborating with a remote design team.",
    ],
    [
      "ReLOOQ",
      "Junior Product Designer",
      "Jan 2024 — Oct 2024 · Full-time · Hybrid",
      "Redesigned two enterprise platforms serving 500+ users, developed a shared design system and simplified survey and call center workflows. Improved task completion by 15% and reduced user errors by 10% following the redesign rollout.",
    ],
  ],
  "Volunteer Experience": [
    [
      "MarziUXD",
      "Assistant UX Mentor",
      "Nov 2025 — Apr 2026 · Part-time · Remote",
      "Assisted a senior international UX mentor in supporting 50+ aspiring designers through a structured design challenge, group workshops and feedback on case studies.",
    ],
  ],
  Education: [
    [
      "Iran University of Science & Technology",
      "Master of Business Administration (MBA), Strategy Management",
      "2025 — Present",
    ],
    [
      "Allameh Tabataba’i University",
      "Bachelor's degree, Law",
      "2018 — 2023",
    ],
  ],
  Design: ["Experience Design", "UX/UI Design", "Interaction Design", "Service Design", "UX Research", "Design Systems", "Information Architecture", "Prototyping", "Usability Testing"],
  "Product & Business": ["Product Thinking", "AI-assisted Design & Development", "Product Analytics", "KPI Interpretation", "Product Discovery", "Workflow Mapping", "Developer Handoff", "Stakeholder Collaboration"],
  Tools: ["Pen & Paper", "Figma", "Codex", "ChatGPT", "FigJam", "Google Analytics", "Microsoft Clarity", "Jira", "GitHub", "Notion", "Miro", "Framer"],
  Languages: ["Persian (Native)", "English (Full professional proficiency)"],
};
export const chairs = [
  [
    "Bad",
    "You notice what doesn't work.",
    "You sit down, and something feels wrong. The chair is uncomfortable, and instead of focusing on what you came to do, you're thinking about the chair itself.",
    "The design gets in your way.",
  ],
  [
    "Good",
    "You notice how well it works.",
    "You sit on a beautifully designed chair. It's comfortable, thoughtfully made, and pleasant to look at. You appreciate the chair and the designer behind it.",
    "The design earns your attention.",
  ],
  [
    "Great",
    "You simply experience it.",
    "You sit down, have a conversation, read a book, or enjoy a moment of rest. When you're finished, you get up and leave without giving the chair a second thought.",
    "The design disappears into the experience.",
  ],
];
export const extraSections = {};
export const site = "https://ahmadmahook.github.io/ahmad-mahook-portfolio/";
export const email = "ahmadjafarimahook@gmail.com",
  mail = "mailto:" + email,
  phone = "+98 936 535 7036";
export const socials = {
  LinkedIn: "https://www.linkedin.com/in/ahmadmahook/",
  WhatsApp: "https://wa.me/" + phone.replace(/\D/g, ""),
  Email: mail,
  GitHub: "https://github.com/ahmadmahook",
};
export const nav = {
  index: "Home",
  projects: "Projects",
  about: "About",
  cv: "CV",
};
export const copy = {
  name: "Ahmad Mahook",
  role: "Product Designer",
  careerStart: "2023-10",
  logo: "m.",
  hello: "Hi, I'm Ahmad Mahook.",
  headline: "I make things happen.",
  shareDescription: "Exploring complex problems through thoughtful design.",
  intro:
    "I'm drawn to problems bigger than myself. They're the ones that make me a better designer.",
  philosophy: "The best design is the one you never notice.",
  example:
    "To understand how I think about design, let's look at something ordinary: a chair.",
  closing: "I want to design things people never realize were designed.",
  why: "That starts with understanding what people need and giving them room to focus on what matters.",
  selected: "Selected work.",
  work: "A selection of projects where complex problems meet thoughtful design.",
  projects:
    "An ongoing exploration of how design can bring clarity to complexity and create meaningful experiences.",
  about: "I'm drawn to all kinds of things.",
  stage: "You set the stage. Explore whatever you're curious to know about me.",
  signature: "0 → 1 by me. Passionately iterating.",
  version: "V1",
  copyrightYear: 2027,
  contact: "Let's talk",
  related: "Explore more work.",
  nda: "Some details and data in this case study have been modified or omitted to respect confidentiality and non-disclosure agreements.",
  progress: "Case study in development.",
  pdf: "Ahmad-Mahook-CV.pdf",
};
export const profiles = {
  music:
    "https://open.spotify.com/user/1l3jvujgze5gvfge5nykmiic2",
  chess: "https://www.chess.com/member/ahmadmahook",
  cinema: "https://letterboxd.com/ahmadmahook/",
  mahook: "https://maps.google.com/?q=33.178444,59.375917",
  carpet: "https://www.metmuseum.org/art/collection/search/452921",
};
export const topics = [
  {
    id: "design",
    illustration: '<figure class="wada"><img loading="lazy" width="106" height="150" src="wada.webp" alt="Seigensha book cover in peach, green and vermilion"><figcaption><strong>A Dictionary of Color Combinations</strong>Sanzo Wada<p>I find inspiration in unexpected relationships between colors. This book reminds me that colors can surprise me and still feel harmonious.</p><small>From the cover</small><span class="book-palette" role="img" aria-label="Peach, brown, green, yellow and vermilion"><i></i><i></i><i></i><i></i><i></i></span></figcaption></figure>',
    artwork: [480, 480],
    name: "Design philosophy",
    title: "Invisibility by intention.",
    body: "I want to design things that people don't even notice have been designed.\nI first encountered this idea through art, particularly cinema. Beautiful cinematography or editing doesn't always draw attention to itself. Sometimes, its greatest achievement is allowing us to become completely immersed in the story.\nI see a similar quality in Japanese design, particularly in the quiet simplicity of brands like MUJI. Objects that fulfill their purpose without demanding our attention.\nI try to carry this philosophy into my work and my life. To focus less on the picture I'm creating of myself, and more on the problem in front of me.",
    items: [
      [
        "A cup",
        "Something that simply feels natural to hold."
      ],
      [
        "A door handle",
        "An object that quietly communicates how to use it."
      ],
      [
        "A pencil",
        "A tool that disappears into the act of creating."
      ],
      [
        "A lamp",
        "Something we experience through the light it gives."
      ]
    ],
  },
  {
    id: "journey",
    artwork: [500, 500],
    name: "My journey",
    title: "The long way here.",
    body: "I've always been a dreamer, drawn to many different things. Growing up, I never imagined that my path would eventually lead me to design.\nFrom competitive running to studying law, each chapter introduced me to a different way of looking at the world. Although design has become the most important part of my professional life, I never really stopped being curious about everything else.\nAnd I'm still figuring things out.",
    items: [
      [
        "January 2000",
        "The beginning",
        "I was born on a Monday morning, January 17, 2000."
      ],
      [
        "Childhood",
        "A little dreamer",
        "Growing up between the city and the village, imagining possibilities and discovering the world around me."
      ],
      [
        "2015–2016",
        "Life on the track",
        "Competing in middle-distance running and earning one gold and three silver medals."
      ],
      [
        "University",
        "Studying law",
        "Following one of my many interests and exploring a different way of thinking."
      ],
      [
        "Career transition",
        "Finding design",
        "As a product designer at ReLOOQ and Taba Telecom, I worked on survey tools and manufacturing workflows. I also designed mobile interfaces with The Top Dogs Studio."
      ],
      [
        "Present",
        "Thinking beyond design",
        "I’ve been studying Strategy Management in the MBA program at Iran University of Science & Technology since 2025."
      ],
      [
        "Future",
        "Still becoming",
        "There is much more I want to learn, experience and create."
      ]
    ],
  },
  {
    id: "sports",
    artwork: [520, 520],
    name: "Sports",
    title: "Life on the track.",
    body: "Running was a big part of my teenage years. I competed in the 800 and 1500 metres, earning four medals in national junior competitions.\nI loved the simplicity of running. There was a starting line, a finishing line, and everything in between depended on what you were willing to give.\nI haven't run competitively for a long time, but I'd love to find my way back to the track someday.",
    football: [
      "I've supported Chelsea since I was seven. Over the years, football has given me countless moments of joy, disappointment, and everything in between.",
      "Didier Drogba remains my favorite player, and one of my most memorable Chelsea matches is the 2009 Champions League semi-final against Barcelona. Not because of how it ended, but because of the performance itself.",
      "Some attachments stay with you for life."
    ],
  },
  {
    id: "chess",
    artwork: [490, 490],
    name: "Chess",
    title: "The art of thinking ahead.",
    body: "I discovered chess at 23, a little later than most, and quickly fell in love with it. What draws me in is how a game with such simple rules can offer so much depth.\nChess makes me pause, question my assumptions, and reconsider what seems obvious. There is something beautiful about a game in which every decision changes the possibilities ahead.\nI mostly play rapid games, and the Queen's Gambit is my favorite opening. I'm still learning, which is perhaps what I enjoy most about it.",
    link: "View my profile",
    play: "https://www.chess.com/play",
  },
  {
    id: "cinema",
    artwork: [460, 460],
    name: "Cinema",
    title: "The many lives we get to live.",
    body: "What I love most about cinema is its ability to make us experience lives other than our own. For a couple of hours, we can see the world through someone else's eyes.\nI'm particularly drawn to character-driven films. I love films that work on different levels. Someone watching for fun and someone who studies cinema can both find something meaningful in the same film.\nBilly Wilder is my favorite director for precisely this reason. His films are intelligent, deeply human, and remarkably accessible. There is a quiet mastery in making something so sophisticated feel so effortless.",
    link: "View my Letterboxd",
    items: [
      [
        "8½",
        "Federico Fellini",
        1963,
        "8-half"
      ],
      [
        "Some Like It Hot",
        "Billy Wilder",
        1959,
        "some-like-it-hot"
      ],
      [
        "The Godfather",
        "Francis Ford Coppola",
        1972,
        "the-godfather"
      ],
      [
        "Inglourious Basterds",
        "Quentin Tarantino",
        2009,
        "inglourious-basterds"
      ]
    ],
  },
  {
    id: "music",
    artwork: [520, 475],
    link: "Find me on Spotify",
    name: "Music",
    title: "Life sounds better with music.",
    body: "Music is one of those things that makes life feel richer. I love how a collection of sounds can express something that words sometimes cannot, change the way we experience an ordinary moment, or bring us back to a place we had almost forgotten.\nI love classical music for its depth, rock for its energy, and jazz for its freedom. I listen to rock when I walk, jazz when I need to focus, and classical music when I work or simply want to slow down.\nSome pieces stay with me for years. I keep coming back to them, and somehow, there is always something new to discover.",
  },
  {
    id: "carpet",
    artwork: [480, 480],
    name: "Art & Culture",
    title: "Some things are beautiful beyond words.",
    body: "These are some of the images I keep coming back to. <a href='#music'>Music</a> and <a href='#cinema'>Cinema</a> mean so much to me that each has its own topic.",
    groups: [
      ["Painting & prints", "I keep coming back to the distance between Hopper’s quiet houses and Parrish’s imagined creatures. Then there’s Rockwell, who can tell a whole story with the tilt of a boy’s head.", [
        ["checkup","Norman Rockwell","Before the Shot"],
        ["desk","David Hockney","Still Life with TV"],
        ["hopper","Edward Hopper","Lighthouse Village","https://www.clevelandart.org/art/1930.851"],
        ["parrish","Maxfield Parrish","Alarums and Excursions","https://www.clevelandart.org/art/1940.723"],
        ["rockwell","Norman Rockwell","Triple Self-Portrait"]
      ], [
        ["Andrew Wyeth · Christina’s World","https://www.moma.org/collection/works/78455"],
        ["Hasui Kawase · Snow at Zōjōji","https://www.clevelandart.org/art/2001.146"]
      ]],
      ["Photography", "Irving Penn’s portraits and Abbas Attar’s street photography make me slow down. Sometimes it’s the smallest gesture, like the way two feet meet under a table, that keeps me looking.", [
        ["hands","Clasped hands"], ["socks","Heart socks"], ["snow","A horse in the snow"], ["poppies","Among the poppies"], ["cat","Behind the score"]
      ]],
      ["Visual storytelling", "I love film posters that give away almost nothing. Saul Bass took a few black shapes and made Anatomy of a Murder impossible to forget.", [
        ["film0","8½"], ["film1","Some Like It Hot"], ["film2","The Godfather"], ["film3","Inglourious Basterds"]
      ], [["Anatomy of a Murder · Saul Bass at MoMA","https://www.moma.org/collection/works/4824"]], [
        ["Tintin","Even when things go wrong, Tintin stays curious. I love his optimism and the way he keeps looking for a solution.","The Blue Lotus · Hergé","https://www.tintin.com/en/albums/the-blue-lotus"],
        ["Jean-Jacques Sempé","I like following a tiny figure across a big drawing, looking for the little joke Sempé has tucked away.","Music to My Ears · The New Yorker","https://www.newyorker.com/culture/culture-desk/cover-story-music-to-my-ears"]
      ]],
      ["Moving images", "A commercial or music video can tell a complete story in a few minutes. I love watching the Fade Out video as a short film in its own right.", [], [], [
        ["Roy Andersson","I especially love his insurance commercials. Half the pleasure is waiting for the moment when an ordinary situation turns absurd.","Watch the commercial compilation","https://youtu.be/7FN8TcF0qFU"]
      ]],
      ["Album artwork", "When I think of Ode to the Mets, I see the cover of The New Abnormal. I get the same feeling browsing jazz records. The colors come to mind before the first note.", [
        ["track-1BLOVHYYlH4JUHQGcpt75R","The Strokes","The New Abnormal"],
        ["track-2Guj4HKiwv4P9F2N1rpeWL","Matthew Halsall","Colour Yes"]
      ], [
        ["The Smiths · The Queen Is Dead","https://www.rhino.com/product/the-queen-is-dead-0"],
        ["The Smiths · Hatful of Hollow","https://www.rhino.com/product/hatful-of-hollow"],
        ["John Coltrane · Blue Train","https://www.bluenote.com/spotlight/far-from-old-fashioned-blue-train-at-55/"],
        ["Kapitan Korsakov · In the Shade of the Sun on Stuff & Such","https://kapitankorsakov.bandcamp.com/album/stuff-such"]
      ]],
      ["Culture & everyday life","I love the colors and intricate patterns of Iranian carpets, and the patience behind every knot. Cooking lets me explore other cultures at home. I’d love to travel more and taste those dishes where they come from.",[]]
    ],
    link: "The Seley Carpet · The Met",
  },
  {
    id: "mahook",
    artwork: [500, 500],
    name: "Mahook",
    title: "A piece of home.",
    body: "<strong>Mahook <bdi lang='fa'>ماهوک</bdi></strong> <small class='reading'>/mah-hook/ · long vowels</small> is the name of the village where my father was born, and it means “little moon.” I've visited the village myself, and its name has become a small but meaningful part of my identity.",
    link: "Explore location",
  },
  {
    id: "nature",
    artwork: [470, 470],
    name: "Nature",
    title: "Nature is a miracle.",
    body: "I grew up between the city and the village, so nature has been part of my life for as long as I can remember.\nI love watching mountains and the sea, touching the leaves of plants, sitting beneath a tree, and walking through gardens. Something as ordinary as a flower can make me stop and look at it for a surprisingly long time. There is so much life in these seemingly small things.\nWhen I'm designing a digital product, I often look at other products, explore different interfaces, and collect inspiration. When an idea takes shape, I can usually trace it back to something I've seen.\nNature is different. I might spend an afternoon walking among trees, looking at the mountains, or simply sitting somewhere quiet. Ideas begin to appear, but I can't always tell where they came from. It isn't necessarily something I saw. Perhaps it's something I felt.\nThat is one of the things I love most about nature.",
  },
];

export const attribution = {
  nature:
    '<small><a href="https://commons.wikimedia.org/wiki/File:Taro_leaf_underside,_backlit_by_sun.jpg">Taro leaf underside, backlit by sun</a> by Avenue · Resized WebP · <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a></small>',
};

import { assembly } from "./assembly/content.mjs";
import { metadata, media } from "./relooq/content.mjs";
import { sections as relooqSections } from "./relooq/components.mjs";
import { clarix } from "./clarix/content.mjs";
import { renderClariX } from "./clarix/components.mjs";
export const projects = [
  {
    visual: "assembly",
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
  {
    visual: "clarix",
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
    sections: [{ component: (tool) => renderClariX(clarix, tool) }],
  },
  {
    visual: "relooq",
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
      "Established a cohesive design foundation across three enterprise applications and redesigned critical workflows within a complex call center platform.",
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
];
export const cv = {
  Experience: [
    [
      "Taba Telecom",
      "Product Designer",
      "Oct 2024 — Present · Full-time · On-site",
      "Designed a B2B manufacturing platform used by phone assembly-line operators, covering product setup, operator workflows, dashboards, barcode operations, permissions, and activity logs across 15+ features.",
    ],
    [
      "The Top Dogs Studio",
      "Product Designer",
      "Sep 2025 — Dec 2025 · Part-time · Remote",
      "Contributed to UX flows and interface design for a consumer mobile product for an international client as part of a remote design team.",
    ],
    [
      "ReLOOQ",
      "Junior Product Designer",
      "Jan 2024 — Oct 2024 · Full-time · Remote",
      "Redesigned two B2B platforms, a survey maker and a call center tool (admin + operator), for 500+ users, improving task completion by 15% and reducing user errors by 10% after redesign rollout.",
    ],
  ],
  "Volunteer work": [
    [
      "MarziUXD",
      "UX Mentor",
      "Nov 2025 — Apr 2026 · Part-time · Remote",
      "Assisted a senior industry mentor in running a structured design challenge for 50+, guiding them through building case studies and navigating early-career design through group workshops and ongoing feedback.",
    ],
  ],
  Education: [
    [
      "Iran University of Science & Technology",
      "Master of Business Administration (MBA)",
      "Sep 2025 — Sep 2027",
    ],
    [
      "Allameh Tabataba'i University of Tehran",
      "Bachelor's degree, Law",
      "Sep 2018 — Jun 2023",
    ],
  ],
  Skills: [
    "UX Design",
    "UI Design",
    "Interaction Design",
    "UX Research",
    "Product Thinking",
    "Design Systems",
    "AI Product Design",
    "Usability Testing",
    "Product Documentation",
    "Enterprise Products",
    "B2B SaaS",
    "Complex Workflows",
  ],
  Tools: [
    "Pen + Paper",
    "Figma",
    "FigJam",
    "Framer",
    "Notion",
    "Miro",
    "Adobe Photoshop",
    "Adobe Illustrator",
    "Microsoft Clarity",
  ],
  Languages: ["Persian — Native.", "English — Full Professional proficiency."],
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
    "https://open.spotify.com/user/1l3jvujgze5gvfge5nykmiic2?si=bae1a3a248354ec0",
  chess: "https://www.chess.com/member/ahmadmahook",
  cinema: "https://letterboxd.com/ahmadmahook/",
  mahook: "https://maps.google.com/?q=33.178444,59.375917",
  carpet: "https://www.metmuseum.org/art/collection/search/452921",
};
export const topics = [
  {
    id: "design",
    artwork: [480, 480],
    name: "Design philosophy",
    title: "Invisibility is what I strive for.",
    body:
      "Japanese minimalism and MUJI taught me to pay attention to everyday objects. Cinema taught me when to stop. When the editing feels natural, I forget there was ever a cut.\nI try to keep my attention on the problem, even when I’m tempted to think about how solving it will make me look. " +
      copy.closing,
  },
  {
    id: "journey",
    artwork: [500, 500],
    name: "My journey",
    title: "From the track to design.",
    body: "I studied law because I loved it. Design eventually became the work I wanted to do every day. My MBA is a way to understand the business decisions that shape what we design.",
    items: [
      "Monday, January 17, 2000 · Born at 5 a.m.",
      "Childhood · Curious and full of stories",
      "2015–2016 · National junior running medals",
      "2018 · Started studying law",
      "2023 · Graduated in law",
      "2024 · Started working in product design",
      "2025 · Began my MBA",
      "Today · Designing, learning and exploring",
    ],
  },
  {
    id: "sports",
    artwork: [520, 520],
    name: "Sports",
    title: "Blue since seven.",
    body: "I’ve supported Chelsea since I was seven. Didier Drogba is my favorite player. Even now I remember the 2009 Champions League semifinal and the disappointment of that night.\nOn the track I ran the 800 m and 1,500 m. In 2015 and 2016 I won four national junior medals, one gold and three silver. It’s been a while since I ran regularly. I want to get back to it.",
  },
  {
    id: "chess",
    artwork: [490, 490],
    name: "Chess",
    title: "Every move makes you think.",
    body: "I discovered chess at 23. I love the hesitation before a move, when I’m trying to imagine all the ways it could play out.\nI play Rapid on Chess.com. My favorite opening is the Queen’s Gambit.",
    link: "Chess.com · ahmadmahook",
  },
  {
    id: "cinema",
    artwork: [460, 460],
    name: "Cinema",
    title: "A seat for everyone.",
    body: "I love character-driven films. My favorite director is Billy Wilder. I admire a film that draws in someone who rarely goes to the movies and still rewards a lifetime of studying cinema. I want that same depth and accessibility in my work.",
    link: "Letterboxd",
    items: [
      "8½ — Federico Fellini",
      "Some Like It Hot — Billy Wilder",
      "The Godfather — Francis Ford Coppola",
      "Inglourious Basterds — Quentin Tarantino",
    ],
  },
  {
    id: "music",
    artwork: [520, 475],
    link: "Find me on Spotify",
    name: "Music",
    title: "Rock for walking.",
    body: "Jazz helps me focus or unwind. I listen to classical music while I work, too. I keep coming back to Shostakovich and Madrugada. For The Snowstorm, I prefer Vladimir Fedoseyev.\nClassical covers show example recordings.",
    items: [
      "Ode to the Mets — The Strokes",
      "Piano Concerto No. 2, I. Moderato — Sergei Rachmaninoff",
      "The Gadfly Suite — Dmitri Shostakovich",
      "The Snowstorm — Georgy Sviridov",
    ],
  },
  {
    id: "carpet",
    artwork: [480, 480],
    name: "Art & Iranian carpets",
    title: "Just look at them.",
    body: "Some of the most beautiful things on Earth are Iranian carpets. Their patterns, colors, craftsmanship, and astonishing complexity fascinate me.\nArt, in all its forms, is something I'm endlessly curious about.",
    link: "The Seley Carpet · The Met",
  },
  {
    id: "mahook",
    artwork: [500, 500],
    name: "Mahook",
    title: "A little moon.",
    body: "Mahook means little moon. It is also the name of the village where my father was born, and it became part of my family name.\nI've visited the village myself, and its natural surroundings are something I particularly appreciate.",
    link: "33.178444° N, 59.375917° E",
  },
  {
    id: "nature",
    artwork: [470, 470],
    name: "Nature",
    title: "Nature is a miracle.",
    body: "I can find inspiration in another designer's work or discover an interesting idea on a website. But nature inspires me differently.\nWhen I spend time in nature, ideas emerge in ways I cannot trace. Sometimes I stop and look at the details of a leaf, the shape of a tree, the sky, or the mountains.\nThere is something deeply fascinating about finding inspiration without deliberately searching for it.",
  },
];

export const attribution = {
  mahook:
    '<small>Mahook, South Khorasan Province, Iran · Map data from <a href="https://www.naturalearthdata.com/">Natural Earth</a></small>',
  nature:
    '<small><a href="https://commons.wikimedia.org/wiki/File:Taro_leaf_underside,_backlit_by_sun.jpg">Taro leaf underside, backlit by sun</a> by Avenue · Resized WebP · <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a></small>',
};

export const exploration = {
  visual: "details",
  selected: true,
  year: "Ongoing",
  name: "The Details That Matter",
  title: "Small decisions. Complex products.",
  cardArtwork: "details-card.webp",
  previewAlt: "Precision caliper measuring a forest-green block",
  stylesheet: "details.css",
  intro: "An independent design exploration.",
  description:
    "Try seven experiments in navigation, data, error recovery and the decisions that carry a design into production.",
  studyIntro:
    "Working on complex B2B products taught me how much a navigation choice, a confirmation or a table can change someone’s day. This ongoing independent exploration lets you try those decisions for yourself.",
  tags: ["Product Design", "Interaction Design", "Systems Thinking", "Implementation"],
  metadata: {
    Role: "Product Designer",
    Team: "Independent",
    Timeline: "Ongoing",
    Focus: "Product design, interaction design, systems thinking and implementation",
  },
  summaryLead:
    "Seven independent experiments explore small decisions that change how people work with complex products.",
  summaryHeadlines: ["Small choices add up", "Designing both sides", "Try the alternatives", "A work in progress"],
  summary: [
    "An unexplained failure or an extra confirmation can interrupt an otherwise straightforward task.",
    "I chose trade-offs from B2B design and worked with AI to build examples you can change.",
    "Switch roles, change the available space or interrupt a batch update. Each example uses illustrative data.",
    "These are design explorations. Their effects on real teams haven’t been measured.",
  ],
  sections: [{ component: (_, icon) => render(icon) }],
};
const themes = ["complexity", "reality", "production"];
const experiments = [
  [
    "The cost of navigation",
    "How much screen space is worth sacrificing for discoverability?",
    "A support tool grows from three destinations to an entire operations suite.",
    [
      "Frequent tools disappear in a long list.",
      "Unfamiliar icons hide their meaning.",
      "Deep paths bury everyday work.",
    ],
    "Icons leave more room for work once people know them. Labels help newcomers. Groups scale, but add another level to scan.",
    "I keep frequent destinations visible and group the rest when the list becomes hard to scan.",
    1,
  ],
  [
    "One table, different people",
    "Should we design around data or around the decisions people need to make?",
    "The same queue supports dispatch, staffing and quality reviews.",
    ["One wide view makes every role hunt for the next decision."],
    "Tables support comparison, cards focus attention on one job and charts help reveal trends across shifts.",
    "I start with the decision each person has to make and leave room to customize the view.",
    0,
  ],
  [
    "Beyond desktop",
    "Are we adapting the layout or adapting the experience?",
    "A supervisor compares shipments at a desk. On the floor, someone needs to check one box.",
    ["The next action sits beyond the phone’s edge."],
    "Keep feature parity for tasks that move between devices. A bulk route editor can stay on desktop if the floor team only checks individual boxes.",
    "I keep the record and status consistent while changing the path to the action.",
    0,
  ],
  [
    "The right amount of friction",
    "When should we deliberately make an action harder?",
    "Deleting a draft and erasing a workspace have very different consequences.",
    ["Repeated prompts train people to dismiss warnings.", "A single slip can erase shared work."],
    "Undo keeps frequent, recoverable actions fast. Confirmation costs time and attention, so I reserve the strongest checks for irreversible changes.",
    "I want the safeguard to explain exactly what someone stands to lose.",
    1,
  ],
  [
    "When things go wrong",
    "How do we maintain trust when a system doesn’t behave as expected?",
    "A dispatcher updates twelve assignments in one batch.",
    ["Did any save? Retrying everything risks duplicate updates."],
    "Tracking individual results adds implementation work. It also lets a person resume safely instead of guessing what happened.",
    "I show what was saved, what remains and which action is safe to repeat.",
    0,
  ],
  [
    "Beyond the Figma file",
    "How do we communicate design intent beyond visual specifications?",
    "A developer receives a button spec for a form that can take several seconds to save.",
    ["No rule for long translations, pending requests or errors."],
    "A fixed size is easy to inspect. A minimum height and wrapping accommodate longer labels but can move nearby content.",
    "I review edge cases with developers and agree on observable behavior before sign-off.",
    1,
  ],
  [
    "Beyond the prompt",
    "What is the designer’s responsibility when working with AI?",
    "This portfolio was an opportunity to work with AI through several rounds of implementation and review.",
    ["Skipping critique lets a plausible first pass become the final design."],
    "Generating another version is easy. Checking the result on a phone, with a keyboard and under a resource budget takes deliberate work.",
    "I own the direction, design decisions and review. AI helps explore, build and iterate. I judge the rendered result against the brief.",
    2,
  ],
];
const projects = ["Mobile Assembly Line", "ReLOOQ", "ClariX"];
const paths = ["assembly", "relooq", "clarix"];
const stages = [
  [
    "Direction",
    "I set the type, neutral surfaces and motion rules. AI used these constraints to implement shared components.",
  ],
  ["Generation", "I asked for project summaries and comparison annotations. AI generated initial layouts and copy."],
  ["Critique", "I reviewed the result. A sentence above a slider still left readers guessing where to look."],
  [
    "Iteration",
    "I requested arrows on the screens and a compact collection instead of nested tabs. AI revised the layouts and fixed the About animation so the active tile receives the closing image.",
  ],
  [
    "Validation",
    "I set the review criteria. AI ran browser checks and compared layouts across themes. Smaller artwork kept the About page within its weight budget.",
  ],
];
const options = (s) =>
  s
    .split("|")
    .map((x) => `<option>${x}</option>`)
    .join("");
const select = (id, label, s) => `<label>${label} <select id="${id}">${options(s)}</select></label>`;
const button = (id, label) => `<button id="${id}">${label}</button>`;
const status = (id) => `<output id="${id}" aria-live="polite"></output>`;
const reset = '<button type="reset">Reset</button>';
function labs(icon) {
  const destinations = [
    "Home",
    "Inbox",
    "Reports",
    "Customers",
    "Teams",
    "Calendar",
    "Billing",
    "Files",
    "Security",
    "Settings",
    "History",
    "Help",
  ];
  const icons = [
    "home",
    "inbox",
    "chart-bar",
    "users",
    "users-group",
    "calendar",
    "receipt",
    "folder",
    "shield",
    "settings",
    "history",
    "help",
  ];
  return [
    `${select("scale", "Product", "Small|Growing|Complex")}${select("layout", "Sidebar", "Expanded|Collapsed|Grouped")}
 <div class="workspace"><div id="rail">${destinations
   .map(
     (x, i) =>
       (i % 3 ? "" : `<strong>${["Work", "People", "Resources", "Account"][i / 3]}</strong>`) +
       `<button aria-label="${x}" title="${x}">${icon(icons[i])}<span>${x}</span></button>`,
   )
   .join("")}</div>
 <div><small id="goal"></small>${status("place")}<div id="records"></div></div></div>${reset}`,
    `${select("roleView", "View", "Operator|Manager|Analyst")}${select("density", "Density", "Comfortable|Compact")}${select("filterJobs", "Status", "All|Ready|Blocked|Done")}
 <label>Sort by <select id="sortJobs"></select></label><details><summary>Columns</summary><div id="columns"></div></details>
 <div class="scroll" tabindex="0"><table id="jobs"></table></div>${button("bulk", "Complete")}${reset}${status("feedback")}`,
    `${select("device", "Preview", "Mobile|Tablet|Desktop")}${select("approach", "Approach", "Preserve desktop|Adapt workflow")}
 <div class="scroll" tabindex="0"><div id="deviceView"></div></div>${reset}${status("checkedBox")}`,
    `${select("risk", "Delete", "Draft|Group|Workspace")}${button("removeItem", "Delete draft")}
 <div id="promptBox" hidden><p id="warning"></p><label hidden id="verify">Type ERASE <input id="phrase" autocomplete="off"></label>
 ${button("confirmItem", "Confirm deletion")}${button("cancelItem", "Cancel")}</div><button hidden id="undoItem">Undo</button>${reset}${status("removed")}`,
    `${select("scenario", "Response", "Normal|Delayed|Network interruption|Partial success|Insufficient permissions|Conflicting edits")}
 <div id="batch">${Array.from({ length: 12 }, (_, i) => `<span>J${i + 1}</span>`).join("")}</div>
 ${button("sendJobs", "Update 12")}<button hidden id="serverVersion">Keep server shift B</button>${reset}${status("progressJobs")}`,
    `<label>Width <input type="range" min="90" max="460" value="240" id="room"></label>
 <label>Padding <input type="range" min="4" max="28" value="16" id="pad"></label>
 <label>Label <input id="word" value="Save changes"></label>${select("stateView", "State", "Ready|Loading|Disabled|Focus|Error")}
 <div id="sample">${button("saveSample", "Save changes")}</div>${status("messageSample")}
 <label>Developer handoff<textarea readonly rows="8" id="spec"></textarea></label>${button("copySpec", "Copy specification")}${reset}`,
    `<small>Illustrative process diagram · select a stage</small><div class="process">${stages.map(([title], i) => `<button>0${i + 1} · ${title}</button>`).join("")}</div>
 ${stages.map(([title, text]) => `<p><b>${title}</b> · ${text}</p>`).join("")}`,
  ];
}
function problem(i, n, icon) {
  const table = (rows) =>
    `<div class="mock-data" tabindex="0">${rows
      .map(
        (row, j) =>
          `<div>${row
            .split("|")
            .map((cell) => `<span>${cell === "Action" || cell === "Defects" ? "<em>"+cell+"</em>" : cell}</span>`)
            .join("")}</div>`,
      )
      .join("")}</div>`;
  const tools = (names) =>
    names
      .split(" ")
      .map((x) => icon(x))
      .join("");
  const screens = [
    [
      [
        "Operations",
        '<div class="menu-list">Overview<br>Inbox<br>Customers<br>Billing<br><em>More · 14 tools</em></div>',
      ],
      ["Workspace", `<div class="menu-icons">${tools("inbox chart-bar")}<em>${tools("receipt")}</em>${tools("folder")}</div>`],
      ["Administration", "Settings<br>　↳ Tools<br>　　 ↳ Messaging<br>　　　 <em>↳ Inbox</em>"],
    ][n],
    [
      "Dispatch / All jobs",
      table([
        "Job|Due|Owner|State|Units|Defects|Line|Shift|Route",
        "A12|12:00|Mina|Ready|240|2|01|AM|West",
        "B07|09:00|Sam|Blocked|60|7|03|AM|East",
        "C18|08:00|Lee|Ready|180|3|02|AM|East",
      ]),
    ],
    [
      "Shipments / Today",
      table([
        "Box|Item|Route|Dock|Shift|Status|Action",
        "B04|Cable|West|03|A|Ready|Check",
        "B09|Phone|East|01|B|Ready|Check",
      ]),
    ],
    [
      ["Draft 04 / Save", "Save this draft?<br><em>Confirm → Confirm again</em>"],
      ["Workspace / Settings", "12 members · 46 files<br><em>Delete immediately</em>"],
    ][n],
    ["Dispatch / Bulk edit", "Shift A · 12 assignments<br><em>⚠ Error 500</em>"],
    ["Inspect / Primary action", "<b>Save changes</b><br>144 × 44 · Radius 8<br><em>States　Default only</em>"],
    ["Process sketch", "Direction → Generate → <em>Publish</em>"],
  ];
  const [label, body] = screens[i];
  return `<div class="mock mock-${i}"><small>${label}</small><div>${body}</div></div>`;
}
function render(icon) {
  const demos = labs(icon);
  return `<div class="lab"><h2>Seven experiments</h2><p>Choose any question. All demo records and actions are fictional simulations.</p>
 ${themes
   .map(
     (theme, k) => `<h3><span>0${k + 1}</span>Designing for ${theme}</h3>
 ${experiments
   .map(([title, question, situation, problems, cost, view, link], i) =>
     [0, 0, 1, 1, 1, 2, 2][i] !== k
       ? ""
       : `
 <details class="experiment" id="experiment-${i + 1}">
 <summary><span>${title}<small>${question}</small></span>${icon("chevron-down")}</summary>
 <h4>The situation</h4><p>${situation}</p>
 <h4>The problem</h4><div class="problems">${problems.map((note, n) => `<div>${problem(i, n, icon)}<strong>0${n + 1}</strong> ${note}</div>`).join("")}</div>
 <h4 class="try">The experiment</h4><noscript>Enable JavaScript to try the controls.</noscript><form class="bench">${demos[i]}</form>
 <div class="reflection"><div><h4>The trade-off</h4><p>${cost}</p></div><div><h4>My perspective</h4><p>${view}</p></div></div>
 <a href="${paths[link]}.html">Related experience · ${projects[link]} ↗</a>
 </details>`,
   )
   .join("")}`,
   )
   .join("")}</div>`;
}

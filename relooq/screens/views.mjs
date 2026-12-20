import fs from "node:fs";
const icon = (name) =>
  fs.readFileSync("node_modules/@carbon/icons/svg/32/" + name + ".svg", "utf8");
const row = (text, i, cls = "") =>
  `<div class="row ${cls}">${i ? icon(i) : ""}${text}</div>`;
const action = (text, i, cls = "") =>
  `<button class="${cls}">${text}${icon(i)}</button>`;
const title = "Service visit feedback";
const questions = [
  ["Did you visit a service center?", "Single choice"],
  ["How did you book your visit?", "Single choice"],
  ["Which services did you use?", "Multiple choice"],
  ["How long did you wait?", "Single choice"],
  ["How helpful was the team?", "Rating"],
  ["Was your issue resolved?", "Single choice"],
  ["What could we improve?", "Text"],
  ["Would you visit us again?", "Single choice"],
  ["May we contact you?", "Single choice"],
  ["Preferred contact method", "Single choice"],
];
const num = (i) => String(i + 1).padStart(2, "0");
const q = (i) => "Q" + num(i);
const input = (text, i = "chevron--down") =>
  `<div class="field">${text}${i ? icon(i) : ""}</div>`;
const adminNav = [
  ["Overview", "Dashboard", "dashboard"],
  ["", "Analytics", "chart--line"],
  ["People", "HR management", "group"],
  ["", "Roles & permissions", "locked"],
  ["Operations", "Call center", "headset"],
  ["", "Operator assignment", "user--multiple"],
  ["", "Reporting", "report"],
  ["Research", "Survey management", "document"],
  ["", "Survey builder", "edit"],
  ["", "Question groups", "folder"],
  ["System", "Settings", "settings"],
];
function admin(mode) {
  const old = mode !== "admin",
    logic = mode === "logic",
    org = mode === "organization";
  const body = logic
    ? `<div class="panel"><div class="between"><h2>03 &nbsp; Which services did you use?</h2><small>Multiple choice</small></div>
 <div class="tabs"><span>Answers</span><b>Question logic</b><span>Settings</span></div>
 <h3>Configure answer behavior</h3>
 <div class="pair"><div><label>Answer</label>${input("Vehicle inspection")}</div><div><label>Action</label>${input("Skip questions")}</div></div>
 <label>Questions to skip</label>${input("04 &nbsp; How long did you wait?")}
 <hr><div class="between"><span>Question 3 of 10</span>${action("Save rule", "checkmark", "primary")}</div></div>`
    : `<div class="panel"><div class="between"><h2>${org ? "Question order" : "Questions"} <small>10</small></h2>${old ? action("Add question", "add", "primary") : action("Open Survey Studio", "arrow--right", "primary")}</div>
 <table><thead><tr><th>No.</th><th>Question</th><th>Type</th>${org ? "<th>Group</th>" : ""}<th></th></tr></thead><tbody>
 ${questions.map(([question, type], i) => `<tr><td>${num(i)}</td><td>${question}</td><td>${type}</td>${org ? `<td>${i < 3 ? "Visit" : i < 8 ? "Experience" : "Contact"}</td>` : ""}<td>${icon("edit")}&emsp;${icon("overflow-menu--horizontal")}</td></tr>`).join("")}</tbody></table></div>`;
  return `<header>${row("Administration", "application")}<div class="end">${icon("notification")}${row("Administrator", "user--avatar")}</div></header>
 <main class="admin"><nav>${adminNav
   .filter(
     ([, name]) => old || !["Question groups", "Survey builder"].includes(name),
   )
   .map(
     ([group, name, i]) =>
       (group ? `<label>${group}</label>` : "") +
       row(
         name,
         i,
         name === (old ? "Survey builder" : "Survey management")
           ? "selected"
           : "",
       ),
   )
   .join("")}</nav>
 <article><small>Survey management &nbsp; / &nbsp; ${old ? "Survey builder" : "Survey overview"} ${logic ? " &nbsp; / &nbsp; Question 03" : ""}</small>
 <div class="between"><h1>${title}</h1>${action("Test questionnaire", "play")}</div>${body}</article></main>`;
}
const top = (tab) =>
  `<header>${row("Administration", "arrow--left")}<strong>${title}</strong><div class="tabs">${["Build Survey", "Logic", "Publish"].map((x, i) => (i === tab ? `<b>${x}</b>` : `<span>${x}</span>`)).join("")}</div><div class="end">${icon("user--avatar")}</div></header>`;
const choices = [
  "Vehicle inspection",
  "Routine maintenance",
  "Mechanical repair",
  "Other",
];
function studio(org) {
  const index = org ? 4 : 2;
  const list = questions
    .map(([name], i) =>
      row(
        `<small>${num(i)}</small><span>${name}</span>`,
        "draggable",
        i === index ? "selected" : "",
      ),
    )
    .join("");
  const tree = [
    ["Service visit", 0],
    ["Visit details", 1, "01 – 03"],
    ["Experience", 1],
    ["Waiting time", 2, "04"],
    ["Service quality", 2, "05 – 06"],
    ["Follow-up", 2, "07 – 08"],
    ["Contact", 0],
    ["Permission", 1, "09"],
    ["Contact details", 1, "10"],
  ];
  const group = org ? 4 : 1;
  return (
    top(0) +
    `<main class="studio"><aside><div class="between"><h3>Questions</h3><small>10</small></div><div class="scroll">${list}</div>
 ${action("Add question", "add", "wide")}
 <section><h3>Properties</h3><label>Question type</label>${input(questions[index][1])}
 ${row("Required" + icon("checkbox--checked"), "", "between")}
 ${org ? "" : row("Allow multiple answers" + icon("checkbox--checked"), "", "between")}</section></aside>
 <article><small>Service visit &nbsp; / &nbsp; ${org ? "Experience &nbsp; / &nbsp; Service quality" : "Visit details"}</small>
 <div class="between"><h1>Question ${num(index)}</h1>${icon("overflow-menu--horizontal")}</div>
 <div class="panel editor"><label>Question text</label><div class="field large">${questions[index][0]}</div>
 ${
   org
     ? `<h3>Rating scale</h3><div class="scale">${[1, 2, 3, 4, 5].map((x) => `<b>${x}</b>`).join("")}</div>
 <div class="pair"><div><label>Low label</label>${input("Not helpful", "")}</div><div><label>High label</label>${input("Very helpful", "")}</div></div>`
     : `<h3>Answer choices</h3>${choices.map((text) => row(icon("checkbox") + input(text, "") + icon("trash-can"), "draggable", "answer")).join("")}${action("Add answer", "add", "ghost")}`
 }
 </div></article>
 <aside><div class="between"><h3>Question structure</h3>${icon("add")}</div>
 ${tree.map(([name, depth, range], i) => `<div class="branch ${i === group ? "selected" : ""}" style="padding-left:${14 + depth * 18}px">${icon(range ? "list" : "chevron--down")}${range ? "" : icon("folder")}${name}${range ? `<small>${range}</small>` : ""}</div>`).join("")}
 <section><h3>Randomization</h3><label>Folder · ${org ? "Experience" : "Service visit"}</label>${row('Shuffle groups<i class="toggle"></i>', "", "between")}
 <label>Question group · ${tree[group][0]}</label>${row(`Shuffle questions<i class="toggle ${org ? "" : "on"}"></i>`, "", "between")}</section></aside></main>`
  );
}
const rules = [
  [2, "Vehicle inspection", "Skip questions", "Q04 · Wait time"],
  [8, "No", "Hide question group", "Contact details"],
  [0, "No", "Terminate survey", "Ends the interview"],
];
function logic() {
  return (
    top(1) +
    `<main class="logic"><small>${title} &nbsp; / &nbsp; Logic</small>
 <div class="between"><h1>Survey logic <small>03 rules</small></h1>${action("Add rule", "add", "primary")}</div>
 ${rules
   .map(
     ([index, answer, result, target], i) => `<article class="rule">
 <div class="between"><strong>Rule ${num(i)}</strong>${action("Edit", "edit", "ghost")}</div>
 <div class="condition"><b>IF</b><span>${q(index)} &nbsp; ${questions[index][0]}</span><span>${answer}</span></div>
 <div class="condition ${i === 2 ? "caution" : ""}"><b>THEN</b><span>${icon(["skip--forward", "view--off", "warning--alt"][i])}${result}</span><span>${target}</span></div></article>`,
   )
   .join("")}</main>`
  );
}
function publish() {
  return (
    top(2) +
    `<main class="publish"><small>${title} &nbsp; / &nbsp; Publish</small><h1>Publish survey</h1>
 <div class="panel"><div class="between"><h2>${title}</h2><small>Draft</small></div>
 <p>Review the questionnaire and its logic before publishing.</p>
 ${row("Build Survey <small>10 questions</small>" + icon("arrow--right"), "document")}
 ${row("Logic <small>3 rules</small>" + icon("arrow--right"), "flow--branch")}
 <div class="end">${action("Publish survey", "send", "primary")}</div></div></main>`
  );
}
const services = [
  ["Customer history", "recently-viewed", "Review previous service visits."],
  ["Customer profiles", "user--profile", "Explore customer segments."],
  ["Behavior analysis", "chart--scatter", "Compare patterns across visits."],
  ["Satisfaction trends", "chart--line", "Track changes in feedback."],
  ["Phone consultation", "headset", "Discuss findings with an advisor."],
  ["Dissatisfaction drivers", "search", "Identify recurring concerns."],
];
function research() {
  const card = ([name, i, desc]) =>
    `<div class="service" style="grid-column:${services.findIndex((item) => item[0] === name) < 3 ? 1 : 3};grid-row:${(services.findIndex((item) => item[0] === name) % 3) + 1}">${icon(i)}<h3>${name}</h3><p>${desc}</p>${row("View details", "arrow--right")}</div>`;
  return `<header>${row("Research Assistant", "chart--line")}<div class="end">${icon("notification")}${row("Dealership", "user--avatar")}</div></header>
 <main class="admin"><nav>${row("Dashboard", "home", "selected")}<label>Services</label>${services.map(([name, i]) => row(name, i)).join("")}<label>Information</label>${row("About", "information")}${row("Contact", "phone")}</nav>
 <article class="services">${services.slice(0, 3).map(card).join("")}<div class="profile">${icon("user--avatar")}<h2>Research services</h2><p>Customer insights for your dealership</p>${action("About us", "arrow--right")}</div>${services.slice(3).map(card).join("")}</article></main>`;
}
function operator() {
  const fields = [
    ["Customer", "Sample contact"],
    ["Vehicle", "Model A"],
    ["Dealership", "Branch 01"],
    ["Vehicle ID", "DEMO-02"],
    ["City", "Example City"],
    ["Service date", "12 Jun 2024"],
    ["Service provider", "Service center"],
    ["Customer ID", "DEMO-01"],
    ["Phone", "••• ••• ••••"],
    ["Address", "—"],
  ];
  return `<header>${row("CATI Operator", "headset")}<div class="tabs"><span>Dashboard</span><b>Call</b></div><div class="end">${row("Operator", "user--avatar")}</div></header>
 <main class="operator"><article><div class="bar">${action("Set status", "chevron--down")}${action("Edit responses", "edit")}<div class="end">${icon("phone")}${icon("phone--off")}</div></div>
 <div class="script"><small>Interview instructions</small><h1>${title}</h1>
 <p>Hello, I’m calling about your recent service visit. We’d like to hear about your experience at the dealership.</p>
 <p>Please focus on the service you received during this visit. Your answers will help the team understand what went well and what could improve.</p>
 <p>Is this a convenient time to begin?</p>${action("Start call", "phone", "primary")}</div></article>
 <aside><div class="tabs"><b>Customer</b><span>Responses</span><span>Services</span><span>Parts</span></div>${fields.map(([name, value], i) => `<div class="detail"><label>${name}</label>${value}${[0, 1, 8].includes(i) ? icon("edit") : ""}</div>`).join("")}</aside></main>`;
}
export const screens = {
  "before-build": admin("build"),
  "before-logic": admin("logic"),
  "before-groups": admin("organization"),
  build: studio(false),
  groups: studio(true),
  logic: logic(),
  publish: publish(),
  ra: research(),
  operator: operator(),
  admin: admin("admin"),
};

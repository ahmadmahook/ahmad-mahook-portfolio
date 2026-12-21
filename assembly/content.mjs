import { ProjectVisualSurface, controlSamples, scanner, stationExample } from "./components.mjs";
import { galleries } from "../gallery.mjs";
import { administration, operator } from "./flows.mjs";

function presentation(tool) {
  const group = (name, intro, items) => `<div class="flow-group" id="${name.toLowerCase()}">
    <h3>${name}</h3><p>${intro}</p>
    <div class="chips" role="group" aria-label="${name} flows">${items.map(({title}, i) =>
      `<button type="button" class="btn small secondary" aria-pressed="${i===0}">${title}</button>`).join("")}</div>
    ${ProjectVisualSurface(galleries(items, tool))}</div>`;
  return `<section class="flow-picker" id="interfaces">
    ${heading("Interface reconstructions", "One system. Many moving parts.")}
    <p>These reconstructed screens use fictional records and credentials. Where historical details are unavailable, the layouts and access examples are illustrative.</p>
    ${group("Administration","Set up the line, manage accounts and trace a packed box back to its components.",administration)}
    ${emphasis("Every unnecessary interaction slows down the production line.")}
    ${group("Operator","After a successful scan, the operator can pack the part and pass the box along. The tablet returns to the next box automatically, with no confirmation to tap.",operator)}
  </section>`;
}

function systems(icon) {
  const layers = [
    ["adjustments","System configuration","Infrequent changes","Production halls, shifts, roles, permissions and shared reference data"],
    ["users","Operational management","Regular changes","Operator records, device models, lines, stations and assignments"],
    ["barcode","Production execution","Continuous activities","Tablet scans, component registrations and production records"],
  ];
  return `${heading("Systems thinking","How a setting reaches the line")}
    <p>I separated decisions by how often they change. Defining a hall or shift once supplies the choices in line setup. A manager can then assign an operator to a station without retyping shared information.</p>
    ${ProjectVisualSurface(`<ol class="layers">${layers.map(([glyph,title,pace,description],i) =>
      `<li>${icon(glyph)}<div><h3>${title}</h3><small>${pace}</small></div><p>${description}</p>${i<2?icon("arrow-down"):""}</li>`).join("")}</ol>`)}
    <h2>One system. Different responsibilities.</h2>
    <p>People shared an interface. Their role determined which destinations appeared, which records they could see and which actions they could take.</p>
    ${ProjectVisualSurface(`<div class="access">${[["layout-sidebar","Navigation","Which modules appear?"],["eye","Visibility","Which records are shown?"],["lock","Permissions","Can I view or also edit?"]].map(([glyph,title,body])=>`<div>${icon(glyph)}<h3>${title}</h3><p>${body}</p></div>`).join("")}</div>`,true)}`;
}
const images = {
  cover: [1672, 941, "A lavender delivery truck at the loading dock of a compact warehouse."],
  card: [720, 540, "A completed retail box with its own barcode."],
  kit: [840, 473, "An open retail box with a phone, charger and accessories laid out beside it."],
  dock: [600, 400, "A delivery truck at the receiving dock."],
  registration: [600, 400, "An operator scans incoming parts at the receiving bench."],
  line: [900, 461, "Three operators scan and pack different components along one production line."],
  packing: [600, 400, "An operator places a finished phone box into a shipping carton."],
  carton: [840, 560, "One labeled carton holds several individually barcoded phone boxes."],
};

function picture(key) {
  const [width, height, alt] = images[key];
  const image = `<img src="assembly-${key}.${key === "cover" ? "avif" : "webp"}" width="${width}" height="${height}" alt="${alt}" ${key === "cover" ? "" : 'loading="lazy" decoding="async"'}>`;
  if (key !== "kit") return image;
  return `<div class="kit" style="aspect-ratio:${width}/${height}"><template>${image}</template><noscript>${image}</noscript></div>`;
}

const stages = [
  ["dock", "Incoming cargo", "Components arrive at the facility."],
  ["registration", "Component registration", "Staff identify and register the incoming parts."],
  ["line", "Specialized packaging stations", "Operators add one assigned component at a time."],
  ["card", "Completed phone boxes", "The packed retail boxes are ready to be grouped."],
  ["packing", "Final shipping cartons", "Operators pack several phone boxes into a larger carton."],
];

const roles = [
  ["device-desktop", "Administration — Desktop", [
    "Define phone models and their required components.",
    "Manage halls, production lines, operators and shifts.",
    "Assign operators to stations.",
    "Monitor production, review errors and trace each box and its components.",
  ]],
  ["device-tablet", "Operator — Tablet", [
    "Check operator, shift and station information.",
    "Scan the phone box.",
    "Scan the assigned component.",
    "Review the feedback and pass the box to the next station.",
  ]],
];

const list = (items) => items.map(item => `<li>${item}</li>`).join("");
const heading = (label, title) => `<span class="kicker">${label}</span><h2>${title}</h2>`;
const emphasis = text => `<p class="statement">${text}</p>`;
const chapter = (style, render) => ({
  component: (_, icon) => `<section class="${style}">${render(icon)}</section>`,
});

function blueprint(icon) {
  return `${heading("Service blueprint", "Following the box.")}
    ${emphasis("As the box moves forward, its digital identity becomes more complete.")}
    <ol class="stages visual-surface" aria-label="Physical workflow">${stages.map(([image, title, action], i) => `
      <li><div class="stage-index">Physical · 0${i + 1}${i < stages.length - 1 ? icon("arrow-right") : ""}</div>
        ${picture(image)}
        <div><h3>${title}</h3><p>${action}</p></div>
      </li>`).join("")}</ol>
    <div class="interfaces visual-surface"><span class="kicker">Digital system</span>
      <div class="pair">${roles.map(([symbol, title, tasks]) => `
        <div>${icon(symbol)}<h3>${title}</h3><ul>${list(tasks)}</ul></div>`).join("")}</div>
    </div>`;
}

export const assembly = {
  description: "Tracking phones and accessories from the receiving dock to the shipping carton.",
  metadata: {
    Role: "Sole Product Designer & Associate Product Manager",
    Focus: "Service Design & Enterprise UX",
    Team: "Product Manager, Designer, Developers",
    Timeline: "Approximately one year",
    "Project type": "Internal Enterprise Product",
    Platforms: "Desktop & Tablet",
  },
  sections: [
    { component: () => `<figure class="landscape visual-surface">${picture("cover")}<figcaption>From Physical to Digital.<span>A story of a box.</span></figcaption></figure>` },
    chapter("split", () => `<div><h2>Every box has a story.</h2>
      <p>A phone and its accessories arrive at the factory separately. At specialized stations, operators place them into a retail box. By the time the box is ready to ship, its record needs to tell us exactly what went inside.</p>
      <p>Teams relied on paper records and spoken instructions. Our job was to connect that physical work to a digital record that could be traced back to a single box.</p>
      <p class="scope">This release covered production coordination, tracking and packaging. Internal phone hardware assembly and quality assurance were outside its scope.</p></div>${ProjectVisualSurface(picture("kit"))}`),
    chapter("reading", () => `${heading("Context and research", "Understanding the Work Before Designing the Tool")}
      <p>I interviewed managers about scheduling and traceability. Staff and operators walked me through how they registered parts, packed boxes and handled errors. I used those handoffs to map what each station needed to know.</p>`),
    chapter("paper", icon => `${heading("Existing service", "A Process Held Together by Paper")}
      <ol class="manual visual-surface violet">${["Managers gave assignments verbally", "Operators recorded work on paper", "Staff searched records by hand"].map((item, i) => `<li>${item}${i < 2 ? icon("arrow-right") : ""}</li>`).join("")}</ol>
      <p>To trace one phone, staff had to match handwritten entries across stations. Verbal assignments left no shared record of who worked at each station.</p>`),
    chapter("redesign", () => `${heading("Service redesign", "A record that travels with the box")}
      <p>We kept the packing sequence intact. Managers assigned operators digitally, and operators scanned each part as they packed it. Each scan added to the same box record.</p>`),
    chapter("following", blueprint),
    chapter("split hierarchy", icon => `<div>${heading("Barcode hierarchy", "Giving Every Box an Identity")}
      <p>Each phone box has its own barcode. Scanning it brings up the product model and the components registered to that box.</p>
      <p>Several finished boxes go into a shipping carton. Its barcode and labels link it to the boxes inside, so an administrator can retrieve the whole group with one lookup.</p>
      <div class="tree visual-surface"><span class="kicker">Illustrative carton record</span>
        <h3>${icon("barcode")} Carton C-018</h3>
        <ul>${list(["Box B-042 · Model A", "Box B-043 · Model A", "Box B-044 · Model A"])}</ul>
      </div></div>${ProjectVisualSurface(picture("carton"))}`),
    chapter("exceptions", icon => `${heading("Exception handling", "When things don't go as planned")}
      <div class="decision visual-surface">
        <h3>Scan component</h3>${icon("arrow-down")}
        <p>Does the component match the expected component?</p>
        <div class="branches">
          <div>${icon("circle-check")}<h4>Yes</h4><p>Register the component, place it in the box and pass the box to the next station.</p></div>
          <div>${icon("alert-circle")}<h4>No</h4><p>Display a mismatch error. The operator consults the line manager.</p></div>
        </div>
      </div>`),
    chapter("systems", systems),
    chapter("foundations", icon => `${heading("Design foundations", "Two working environments")}
      ${emphasis("The interface had to adapt to the pace of the production line, not the other way around.")}
      <div class="pair visual-surface violet">
        <div>${icon("device-desktop")}<h3>Administration — Desktop</h3><p>Managers needed to compare many records at once. Compact tables kept shifts, assignments and errors in view, with precise controls for configuring stations and monitoring production.</p></div>
        <div>${icon("device-tablet")}<h3>Operator — Tablet</h3><p>Operators had only a glance between scans. Oversized touch targets and large type made the next step easy to find. Immediate, recognizable feedback told them whether to pass the box along or stop for help.</p></div>
      </div>`),
    chapter("table-showcase", icon => `${heading("Administration · Component study", "Keeping the list in view")}
      <p>When checking stations along a line, managers needed to move between nearby records without losing their place. One scrolling list keeps every record available and the column labels in sight.</p>
      ${ProjectVisualSurface(stationExample(icon))}
      <p class="demo-note">Fictional records and provisional navigation. Changes last until you reload the page.</p>
      ${controlSamples()}`),
    chapter("scanner-showcase", icon => `${heading("Operator · Tablet", "A glance between scans")}
      <p>On a moving line, the operator needs to know whether to keep packing or ask for help. Large type, a distinct symbol and a short instruction make each state recognizable.</p>
      ${ProjectVisualSurface(scanner(icon, [
        ["Ready", "scan", "Ready to scan", "Scan the assigned component.", "ready"],
        ["Success", "circle-check", "Component registered", "Place it in the box and pass the box to the next station.", "success"],
        ["Mismatch", "alert-triangle", "Component mismatch", "Stop and check with the line manager.", "error"],
      ]), true)}`),
    { component: presentation },
    chapter("impact", () => `${heading("Impact", "What changed on the line")}
      <p>We developed and deployed the product, and teams used it in production.</p>
      <ul>${list([
        "Digital records replaced paper documentation for the workflows in this release.",
        "Teams could trace individual products and the cartons that contained them.",
        "Administrators could access production information in one place.",
        "Operators had clearer assignments by shift, line and station.",
        "Teams reported faster processing.",
      ])}</ul>`),
    chapter("reading reflection", () => `${heading("Reflection", "Beyond the Screen")}
      <p>Following a box helped me see what had to stay connected at each handoff. The next operator needed the box’s history. A mismatch needed a manager’s judgment. Understanding those responsibilities shaped what I put on each screen.</p>
      ${emphasis("Sometimes, designing a digital product begins far away from a screen.")}`),
  ],
};

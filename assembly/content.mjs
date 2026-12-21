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
  return `<img src="assembly-${key}.${key === "cover" ? "avif" : "webp"}" width="${width}" height="${height}" alt="${alt}" ${key === "cover" ? "" : 'loading="lazy" decoding="async"'}>`;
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
    <ol class="stages" aria-label="Physical workflow">${stages.map(([image, title, action], i) => `
      <li><div class="stage-index">Physical · 0${i + 1}${i < stages.length - 1 ? icon("arrow-right") : ""}</div>
        ${picture(image)}
        <div><h3>${title}</h3><p>${action}</p></div>
      </li>`).join("")}</ol>
    <div class="interfaces"><span class="kicker">Digital system</span>
      <div class="pair">${roles.map(([symbol, title, tasks]) => `
        <div>${icon(symbol)}<h3>${title}</h3><ul>${list(tasks)}</ul></div>`).join("")}</div>
    </div>`;
}

export const assembly = {
  description: "Digitizing production coordination, component tracking and packaging operations within a mobile phone assembly facility.",
  metadata: {
    Role: "Sole Product Designer & Associate Product Manager",
    Focus: "Service Design & Enterprise UX",
    Team: "Product Manager, Designer, Developers",
    Timeframe: "Approximately one year",
    "Project type": "Internal Enterprise Product",
    Platforms: "Desktop & Tablet",
  },
  sections: [
    { component: () => `<figure class="landscape">${picture("cover")}<figcaption>From Physical to Digital.<span>A story of a box.</span></figcaption></figure>` },
    chapter("split", () => `<div><h2>Every box has a story.</h2>
      <p>A phone and its accessories arrive at the factory separately. At specialized stations, operators place them into a retail box. By the time the box is ready to ship, its record needs to tell us exactly what went inside.</p>
      <p>Teams relied on paper records and spoken instructions. Our job was to connect that physical work to a digital record that could be traced back to a single box.</p>
      <p class="scope">This release covered production coordination, tracking and packaging. Internal phone hardware assembly and quality assurance were outside its scope.</p></div>${picture("kit")}`),
    chapter("reading", () => `${heading("Context and research", "Understanding the Work Before Designing the Tool")}
      <p>Over approximately a year, we delivered the product in several versions. I was the sole product designer and associate product manager, working alongside a product manager and developers.</p>
      <p>I spent much of discovery talking with stakeholders, primarily company managers. Interviews with staff and operators helped me understand how people carried out the work on the line.</p>
      ${emphasis("Before designing the software, we had to understand the factory.")}`),
    chapter("paper", icon => `${heading("Existing service", "A Process Held Together by Paper")}
      <ol class="manual">${["Managers gave assignments verbally", "Operators recorded work on paper", "Staff searched records by hand"].map((item, i) => `<li>${item}${i < 2 ? icon("arrow-right") : ""}</li>`).join("")}</ol>
      ${emphasis("The production line was physical. Its information was fragmented.")}
      <div class="insights">${[
        ["files", "Fragmented information", "Production details were spread across handwritten records."],
        ["messages", "Manual coordination", "Operators relied on verbal instructions to know where to work and what to do."],
        ["barcode", "Limited traceability", "Finding the details of an individual product meant piecing together its history."],
      ].map(([symbol, title, body]) => `<div>${icon(symbol)}<h3>${title}</h3><p>${body}</p></div>`).join("")}</div>`),
    chapter("redesign", () => `${heading("Service redesign", "Connecting Two Worlds")}
      <p>We weren't changing how phones were assembled. We were changing how the process was managed, coordinated and recorded.</p>
      <div class="pair">
        <div><h3>Physical production</h3><p>Operators still handle the parts, pack the boxes and pass them between stations. They record each component as they work.</p></div>
        <div><h3>Digital coordination</h3><p>A shared record connects each box to its components as it moves down the line.</p></div>
      </div>`),
    chapter("following", blueprint),
    chapter("split hierarchy", icon => `<div>${heading("Barcode hierarchy", "Giving Every Box an Identity")}
      <p>Each phone box has its own barcode. Scanning it brings up the product model and the components registered to that box.</p>
      <p>Several finished boxes go into a shipping carton. Its barcode and labels link it to the boxes inside, so an administrator can retrieve the whole group with one lookup.</p>
      <div class="tree"><span class="kicker">Illustrative carton record</span>
        <h3>${icon("barcode")} Carton C-018</h3>
        <ul>${list(["Box B-042 · Model A", "Box B-043 · Model A", "Box B-044 · Model A"])}</ul>
      </div></div>${picture("carton")}`),
    chapter("exceptions", icon => `${heading("Exception handling", "When things don't go as planned")}
      <div class="decision">
        <h3>Scan component</h3>${icon("arrow-down")}
        <p>Does the component match the expected component?</p>
        <div class="branches">
          <div>${icon("circle-check")}<h4>Yes</h4><p>Register the component, place it in the box and pass the box to the next station.</p></div>
          <div>${icon("alert-circle")}<h4>No</h4><p>Display a mismatch error. The operator consults the line manager.</p></div>
        </div>
      </div>`),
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

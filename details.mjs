const list = (items, render) => items.map(render).join("");
const choices = (name, title, options) =>
  `<fieldset><legend>${title}</legend>${list(options, (label, i) => `<label><input type="radio" name="${name}" value="${i}" ${i ? "" : "checked"}>${label}</label>`)}</fieldset>`;
const pin = "<sup>1</sup>";
const modules = [
  ["Overview", "home", "North depot", "18 orders due today"],
  ["Customers", "users", "Vale Trading", "Account VT-80 · Net 30"],
  ["Orders", "basket", "SO-771", "Vale Trading · 20 valve kits"],
  [
    "Invoices",
    "receipt",
    "INV-4082",
    "Vale Trading · SO-771 · $1,240 due 28 Jun",
  ],
  ["Payments", "credit-card", "PM-119", "$860 received · 12 Jun"],
  ["Credits", "discount", "CR-023", "Two returns · $124"],
  ["Stock", "box", "Valve kits", "38 units · Bin B-12"],
  ["Transfers", "truck", "TR-129", "North → West · 8 crates"],
  ["Suppliers", "building", "West Metals", "Next delivery · 18 Jun"],
  ["Reports", "chart-bar", "Inventory report", "6 bins awaiting review"],
  ["Access", "key", "Warehouse team", "12 active members"],
  ["Settings", "settings", "Configuration", "Currency · USD"],
];
function navigation(icon) {
  const groups = [
    "Sales",
    "",
    "",
    "Finance",
    "",
    "",
    "Supply",
    "",
    "",
    "Admin",
    "",
    "",
  ];
  return `<div class="controls">${choices("scale", "Product", ["Small", "Growing", "Complex"])}${choices("layout", "Sidebar", ["Expanded", "Collapsed", "Grouped"])}</div>
 <div class="scroll"><div class="workspace"><div>${list(modules, ([name, symbol], i) => `<div>${groups[i] ? `<b>${groups[i]}</b>` : ""}<button aria-label="${name}" title="${name}" aria-pressed="${!i}">${icon(symbol)}<span>${name}</span></button></div>`)}</div>
 <div aria-live="polite">${list(modules, ([name, , title, note], i) => `<div ${i ? "hidden" : ""}><small>North depot / ${name}</small><strong>${title}</strong>${note}${i === 3 ? "<hr>20 × Valve kit · $62 each<hr>Subtotal　$1,240<br>Paid　$0<br><b>Balance　$1,240</b>" : ""}</div>`)}</div></div></div>`;
}
const fields = [
  "Count",
  "Item",
  "Bin",
  "Expected",
  "Found",
  "Status",
  "Owner",
  "Reviewed",
  "Next action",
];
const rows = [
  ["C-41", "Valve kit", "B-12", 40, 38, "Hold", "Leo", "12 Jun", "Recount"],
  ["C-42", "Seal pack", "A-03", 80, 76, "Hold", "Noor", "12 Jun", "Recount"],
  ["C-43", "Hose", "A-11", 32, 32, "Matched", "Mina", "13 Jun", "Release"],
  ["C-44", "Coupling", "B-14", 64, 60, "Hold", "Leo", "14 Jun", "Recount"],
  ["C-45", "Clamp", "C-02", 120, 120, "Matched", "Noor", "14 Jun", "Release"],
  ["C-46", "Gasket", "B-09", 28, 28, "Matched", "Mina", "15 Jun", "Release"],
];
const viewOrder = [0, 2, 8, 1, 5, 6, 3, 4, 7];
function register(demo = false, narrow = false) {
  const order = demo ? viewOrder : fields.map((_, i) => i);
  return `<div class="scroll" tabindex="0" role="region" aria-label="June stock counts"><table><thead><tr>${demo ? "<th>Pick</th>" : ""}${list(
    order.map((i) => fields[i]),
    (f, i) =>
      `<th>${demo ? `<button>${f}</button>` : f + (!narrow && i === 8 ? pin : "")}</th>`,
  )}</tr></thead>
 <tbody>${list(
   rows.slice(0, demo ? 6 : narrow ? 2 : 3),
   (row) =>
     `<tr>${demo ? `<td><input aria-label="Select ${row[0]}" type="checkbox"></td>` : ""}${list(
       order.map((i) => row[i]),
       (v, i) =>
         `<td>${narrow && i === 8 ? `<button data-count="${row[0]}">Request recount</button>` : v}</td>`,
     )}</tr>`,
 )}</tbody></table></div>`;
}
function data() {
  return `<div class="controls">${choices("role", "View", ["Operator", "Manager", "Analyst"])}
 <label>Status<select id="filter"><option>All</option><option>Hold</option><option>Matched</option></select></label>
 <label><input id="dense" type="checkbox">Compact rows</label></div>
 <details><summary>Visible columns</summary><div class="controls">${list(
   viewOrder.slice(1).map((i) => fields[i]),
   (f) => `<label><input type="checkbox">${f}</label>`,
 )}</div></details>
 ${register(true)}<button id="assign" disabled>Assign selected to Mina</button> <output id="assigned"></output>`;
}
function device() {
  return `<div class="controls">${choices("size", "Preview", ["Mobile", "Tablet", "Desktop"])}${choices("flow", "Workflow", ["Full register", "Task first"])}</div>
 <div class="scroll" tabindex="0" role="region" aria-label="Device preview"><div class="device">
 <div class="ribbon">North depot / Counts <span>June · Holds</span></div>
 ${choices("record", "Jump to count", ["Both", "C-41", "C-42"])}${register(false, true)}
 <div class="tickets">${list(rows.slice(0, 2), ([id, item, bin, expected, found]) => `<div><small>${id} / Bin ${bin}</small><strong>${item}</strong>${found} of ${expected} · ${expected - found} short<button data-count="${id}">Request recount</button></div>`)}</div>
 </div></div><output id="receipt">Two counts on hold</output> <button id="clearCounts">Reset</button>`;
}
function friction() {
  return `${choices("risk", "Risk", ["Low", "Medium", "High"])}
 <div class="sheet">${list(
   [
     ["Draft Q-19", "Recoverable for this session."],
     [
       "Contact · Leo Park",
       "Also removes 4 linked notes from the supplier record.",
     ],
     [
       "Supplier SUP-81",
       "Permanently deletes this account and its 18 archived orders. No recovery.",
     ],
   ],
   ([name, impact], i) =>
     `<div ${i ? "hidden" : ""}><strong>${name}</strong>${impact}</div>`,
 )}
 <hr><button id="remove">Delete</button>
 <form hidden id="confirmDelete"><strong>Remove this record and its linked data?</strong><label>Type SUP-81 to confirm<input required pattern="SUP-81" autocomplete="off"></label>
 <button>Confirm deletion</button> <button type="button" id="cancelDelete">Cancel</button></form>
 <output id="removed"></output> <button hidden id="undo">Undo</button> <button id="restore">Reset</button></div>`;
}
function batch() {
  return `<label>Simulated outcome<select id="scenario">${list(["Success", "Delayed response", "Network interruption", "Partial success", "Insufficient permissions", "Conflicting changes"], (v) => `<option>${v}</option>`)}</select></label>
 <div id="batch">${list(Array.from({ length: 12 }), (_, i) => `<div>Bin A-${String(i + 1).padStart(2, "0")}<small>Pending</small></div>`)}</div>
 <p role="status" id="result">0 saved · 12 pending</p>
 <button id="sendJobs">Update 12 bins</button> <button id="resetJobs">Reset</button>`;
}
function handoff() {
  return `<div class="controls"><label>Slot width<input id="slot" type="range" min="128" max="480" value="260"></label>
 <label>Inline padding<input id="inset" type="range" min="8" max="32" value="16"></label>
 <label>Label<input id="caption" value="Release shipment"></label></div>
 <div class="controls"><button id="long">Try long label</button>
 ${choices("mode", "State", ["Ready", "Loading", "Disabled", "Focus"])}</div>
 <div class="scroll"><div id="sample"><button>Release shipment</button></div></div>
 <output id="eventLog"></output>
 <h5>Implementation details</h5><span id="rules" hidden>
Acceptance criteria
• At 128px, wrap long words without clipping. Fall back to “Release shipment” for a blank label.
• Use a native button. Enter and Space activate it. Keep a visible 2px focus ring with 2px clearance.
• While sending, show “Sending…”, set aria-busy and disable repeat activation. Restore the label on completion.
• Disabled actions must ignore clicks and keyboard input.</span><pre id="contract" tabindex="0"></pre><button id="copySpec">Copy specification</button> <output id="copied"></output>`;
}

export function renderLab(icon, studies, notes) {
  const problems = [
    `<div class="workspace"><div>${list([0, 8, 2, 7, 10, 5, 3, 6, 9, 1, 11, 4], (i) => `<div>${modules[i][0]} ${i === 3 ? pin : ""}</div>`)}</div><div><small>Operations / Overview</small><strong>Today’s dispatch</strong>18 orders due<hr>SO-771 · Vale Trading<br>20 valve kits<br>Awaiting payment</div></div>`,
    register(),
    `<div class="phone"><div class="ribbon">Counts / June</div>Export · Columns · Group by ${pin}<hr>${register().replace(pin, "")}</div>`,
    `<div class="pair"><div><small>Quotes / Q-19</small><strong>Discard draft? ${pin}</strong>Recoverable from trash.<hr>Cancel　 Discard</div><div><small>Suppliers / SUP-81</small><strong>18 archived orders</strong>Active account<hr>Delete account <sup>2</sup></div></div>`,
    `<div class="sheet"><small>Inventory / 12 selected</small><strong>Something went wrong. ${pin}</strong>Error 500<hr>Dismiss</div>`,
    `<div class="sheet"><small>Dispatch / Primary action</small><div class="specimen">Release shipment</div><small>180 × 44 px ${pin}　 Radius 8　 Inter 14 / 500</small></div>`,
  ];
  const demos = [navigation, data, device, friction, batch, handoff];
  return `<div class="lab"><h2>Interactive experiments</h2><p>Choose a design decision to explore. All examples and records are illustrative.</p>
 <div class="index" role="group" aria-label="Choose an experiment">${list(studies, ([label, symbol], i) => `<a href="#experiment-${i + 1}"><small>0${i + 1}</small>${icon(symbol)}<span>${label}</span></a>`)}</div>
 <noscript>Read each scenario and trade-off here. Enable JavaScript for the simulations.</noscript>
 ${list(
   studies,
   ([label, , title, question, scenario, problem, task, cost, view], i) => `
 <section class="experiment" tabindex="-1" id="experiment-${i + 1}">
 <small>0${i + 1} / Designing for ${i < 2 ? "complexity" : i < 5 ? "reality" : "production"}</small>
 <h3>${title}</h3>
 <h4>The challenge</h4><b class="question">${question}</b><p>${scenario}</p>
 <figure><h4>The problem</h4><div class="still">${problems[i]}</div><figcaption>${list(problem.split("|"), (note, j) => `<div><sup>${j + 1}</sup> ${note}</div>`)}</figcaption></figure>
 <div class="bench"><h4>The experiment</h4><p>${task}</p>${demos[i](icon)}</div>
 <div class="ending"><div><h4>The trade-off</h4><p>${cost}</p></div><div><h4>My perspective</h4><p>${view}</p>
 ${i === 2 ? '<a href="assembly.html">Related work · Mobile Assembly Line ↗</a>' : ""}</div></div>
 <a href="#story">↑ All experiments</a></section>`,
 )}
 <section id="experiment-7"><small>Personal reflection / Process diagram</small><h2>Beyond the prompt</h2><p>How I worked with AI on this portfolio</p>
 <ol>${list(notes, ([step, body], i) => `<li><small>0${i + 1}</small><b>${step}</b><p>${body}</p></li>`)}</ol></section></div>`;
}

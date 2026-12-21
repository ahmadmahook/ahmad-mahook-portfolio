export function ProjectVisualSurface(content, tint = false, extra = "") {
  return `<div class="visual-surface${tint ? " violet" : ""} ${extra}">${content}</div>`;
}

const each = (items, render) => items.map(render).join("");
const esc = value => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");
const options = choices => each(choices, label => `<option>${esc(label)}</option>`);

export function modal(id, title, body, large = false) {
  return `<dialog class="mal-modal${large ? " large" : ""}" id="${id}" aria-labelledby="${id}-title">
    <h4 id="${id}-title">${title}</h4>${body}</dialog>`;
}

export function notifications(icon) {
  return `<div class="mal-toast" role="status" aria-atomic="true" hidden>
    ${each(["circle-check","alert-triangle","alert-circle"], name => icon(name))}
    <div><b></b><div></div></div><button aria-label="Dismiss notification">${icon("x")}</button>
  </div>`;
}

export function adminShell(icon, workspace, groups) {
  return `<div class="mal admin">
    <div class="rail" role="navigation" aria-label="Example navigation">
      <button class="rail-size" aria-label="Administration · Toggle sidebar" aria-expanded="true" data-tip>${icon("layout-sidebar")}<span>Administration</span></button>
      ${each(groups, ([name, symbol, links]) => `<details open>
        <summary aria-label="${name}" data-tip>${icon(symbol)}<span>${name}</span>${icon("chevron-down")}</summary>
        ${each(links, ([label, glyph, view], i) => `<button data-view="${view}" aria-label="${label}" data-tip aria-pressed="${!i}">${icon(glyph)}<span>${label}</span></button>`)}
      </details>`)}
    </div>
    <div class="workspace">${workspace}</div>
  </div>`;
}

export function dataTable(icon, title, columns, rows, {bulk = false, badge = -1} = {}) {
  const box = label => `<input type="checkbox" aria-label="Select ${esc(label)}">`;
  return `<div class="data-grid" tabindex="0" role="region" aria-label="${title} records">
    <table aria-label="${title}">
      <thead><tr>${bulk ? `<th>${box("all visible rows")}</th>` : ""}
        ${each(columns, (label,i) => `<th scope="col" aria-sort="${i ? "none" : "ascending"}"><button data-sort="${i}">${label}${icon("arrows-sort")}</button></th>`)}
        <th scope="col"><span class="mal-sr">Actions</span></th></tr></thead>
      <tbody>${each(rows, row => `<tr>${bulk ? `<td>${box(row[0])}</td>` : ""}
        ${each(row, (value,i) => `<td data-label="${columns[i]}"><span${i === badge ? ' class="badge"' : ""}>${esc(value)}</span></td>`)}
        <td><button class="row-edit" aria-label="Edit ${esc(row[0])}">${icon("pencil")}</button></td></tr>`)}</tbody>
    </table><div class="empty" hidden>No matches. Try another name, view or line.</div>
  </div>`;
}

export function stationExample(icon) {
  const lines = ["Line A", "Line B", "Line C"];
  const states = ["Active", "Paused"];
  const records = Array.from({length:24}, (_,i) => [
    "Station " + String(i+1).padStart(2,"0"), lines[i%3], states[+(i%5===3)]
  ]);
  const workspace = `
    <div class="table-title"><h3>Stations</h3><output aria-live="polite">24 records</output></div>
    <div class="station-tools">
      <label class="search">${icon("search")}<input type="search" aria-label="Search stations" placeholder="Search stations"></label>
      <div class="filter-anchor">
        <button class="control" aria-expanded="false" aria-controls="line-list">${icon("filter")}<span>All lines</span></button>
        <div id="line-list" hidden>${each(["All lines", ...lines], (line,i) => `<label><input type="radio" name="line" value="${i ? line : ""}" ${i ? "" : "checked"}>${line}</label>`)}</div>
      </div>
      <button class="control primary" data-add>${icon("plus")}Add station</button>
    </div>
    ${dataTable(icon, "Stations", ["Station","Line","Status"], records, {badge:2})}
    ${modal("station-editor", "Add station", `<form>
      <label>Station name<input required maxlength="32" name="station" autofocus></label>
      <label>Line<select name="line">${options(lines)}</select></label>
      <label>Status<select name="state">${options(states)}</select></label>
      <span class="form-error" role="alert"></span>
      <div><button class="control" type="button">Cancel</button><button class="control primary">Save station</button></div>
    </form>`)}
    ${notifications(icon)}`;
  return adminShell(icon, workspace, [["Stations","building-factory-2",[
    ["All stations","layout-grid",""],["Active","player-play","Active"],["Paused","player-pause","Paused"]
  ]]]);
}

export function controlSamples() {
  return `<details class="control-samples"><summary>Compare control sizes</summary>
    ${ProjectVisualSurface(each(["Administration","Operator"], (name,i) => `<div class="mal samples ${i ? "tablet" : ""}">
      <h3>${name}</h3>
      <label>Switch<input type="checkbox" role="switch" checked></label>
      <label>Slider<input type="range" min="0" max="100" value="60"></label>
      <label>Checkbox<input type="checkbox" checked></label>
    </div>`))}
  </details>`;
}

export function operatorShell(title, body) {
  return `<div class="mal tablet operator"><h3 class="op-heading">${title}</h3>${body}</div>`;
}

export function scanner(icon, states) {
  return operatorShell("Component registration", `<fieldset>
    <legend>Preview scan feedback</legend>
    ${each(states, ([label],i) => `<label><input type="radio" name="scan" ${i===0 ? "checked" : ""}>${label}</label>`)}
    ${each(states, ([, symbol, title, text, tone]) => `<div class="scan-state" data-tone="${tone}">
      <div class="scanner-art">${icon("barcode")}${icon(symbol)}</div>
      <h4>${title}</h4><p>${text}</p></div>`)}
  </fieldset>`);
}

// Native lazy loading fetches the kit during the initial tablet render.
const kit = $(".study .kit");
new IntersectionObserver(([entry], observer) => {
  if (!entry.isIntersecting) return;
  kit.replaceChildren(kit.querySelector("template").content);
  observer.disconnect();
}, { rootMargin: "480px" }).observe(kit);

for (const range of all(".mal input[type=range]")) {
  range.oninput = () => range.style.setProperty("--fill", (range.value - range.min) / (range.max - range.min) * 100 + "%");
  range.oninput();
}

for (const admin of all(".mal.admin")) {
  const find = s => admin.querySelector(s);
  const rail = find(".rail-size");
  const compact = matchMedia("(max-width: 1080px)");
  function collapse(value) {
    admin.classList.toggle("compact", value);
    rail.ariaExpanded = String(!value);
  }
  collapse(compact.matches);
  compact.addEventListener("change", () => collapse(compact.matches));
  rail.onclick = () => collapse(rail.ariaExpanded === "true");

  const toast = find(".mal-toast");
  let timer;
  function dismiss() {
    clearTimeout(timer);
    toast.hidden = true;
  }
  toast.querySelector("button").onclick = dismiss;
  function notify(tone, title, description = "") {
    clearTimeout(timer);
    toast.dataset.tone = tone;
    toast.querySelector("b").textContent = title;
    toast.querySelector(":scope > div > div").textContent = description;
    toast.hidden = false;
    if (tone === "success") timer = setTimeout(dismiss, 5000);
  }

  if (!find(".station-tools")) continue;
  const filter = find(".filter-anchor button");
  const list = filter.nextElementSibling;
  function openFilter(open) {
    list.hidden = !open;
    filter.ariaExpanded = String(open);
    if (open) find(".filter-anchor :checked").focus();
  }
  filter.onclick = () => openFilter(list.hidden);
  for (const event of ["pointerdown", "focusin"])
    document.addEventListener(event, e => {
      if (!filter.parentNode.contains(e.target)) openFilter(false);
    });
  list.onkeydown = e => {
    if (e.key === "Escape") {
      openFilter(false);
      filter.focus();
    }
  };

  const grid = find(".data-grid"), body = find("tbody");
  const selectAll = grid.querySelector("th input");
  if (selectAll) selectAll.onchange = () => {
    for (const box of body.querySelectorAll("tr:not([hidden]) input")) box.checked = selectAll.checked;
  };
  const search = find("[type=search]");
  let view = "", line = "", column = 0, direction = 1;
  const cells = row => [...row.querySelectorAll("td span")];
  const values = row => cells(row).map(el => el.textContent);
  function refresh() {
    const term = search.value.trim().toLowerCase();
    let count = 0;
    for (const row of body.rows) {
      const [name, group, state] = values(row);
      cells(row)[2].dataset.tone = state === "Active" ? "success" : "";
      row.hidden = !!((view && state !== view) || (line && group !== line) || !name.toLowerCase().includes(term));
      if (!row.hidden) count++;
    }
    find("output").textContent = count + (count === 1 ? " record" : " records");
    find(".empty").hidden = !!count;
    if (selectAll) selectAll.checked = false;
    grid.scrollTop = 0;
  }
  refresh();
  search.oninput = refresh;
  list.onchange = e => {
    line = e.target.value;
    filter.querySelector("span").textContent = line || "All lines";
    refresh();
  };
  list.onclick = e => {
    if (e.target.matches("input") && e.detail) {
      openFilter(false);
      filter.focus();
    }
  };
  const views = admin.querySelectorAll("[data-view]");
  for (const button of views) button.onclick = () => {
    view = button.dataset.view;
    views.forEach(b => b.ariaPressed = String(b === button));
    if (compact.matches) collapse(true);
    refresh();
  };
  function sort() {
    const rows = [...body.rows];
    rows.sort((a,b) => direction * values(a)[column].localeCompare(values(b)[column], "en", {numeric:true}));
    body.append(...rows);
    refresh();
  }
  for (const b of grid.querySelectorAll("[data-sort]")) b.onclick = () => {
    direction = column === +b.dataset.sort ? -direction : 1;
    column = +b.dataset.sort;
    grid.querySelector("[aria-sort]:not([aria-sort=none])").ariaSort = "none";
    b.parentNode.ariaSort = direction > 0 ? "ascending" : "descending";
    sort();
  };
  const dialog = find("dialog"), form = find("form"), fields = form.elements;
  const error = find(".form-error");
  let current;
  function edit(row) {
    current = row;
    error.textContent = "";
    dismiss();
    dialog.querySelector("h4").textContent = row ? "Edit station" : "Add station";
    [fields.station.value,fields.line.value,fields.state.value] = row ? values(row) : ["",line || "Line A",view || "Active"];
    dialog.showModal();
  }
  find("[data-add]").onclick = () => edit(null);
  body.onclick = e => {
    if (e.target.closest(".row-edit")) edit(e.target.closest("tr"));
  };
  form.querySelector("button").onclick = () => dialog.close();
  form.onsubmit = e => {
    e.preventDefault();
    const name = fields.station.value.trim();
    if (!name || [...body.rows].some(row => row !== current && values(row)[0].toLowerCase() === name.toLowerCase())) {
      error.textContent = "Enter a unique station name.";
      fields.station.focus();
      return;
    }
    const row = current || body.rows[0].cloneNode(true);
    const data = [name,fields.line.value,fields.state.value];
    cells(row).forEach((el,i) => el.textContent = data[i]);
    row.querySelector("button").ariaLabel = "Edit " + name;
    dialog.close();
    if (!current) body.append(row);
    sort();
    if (current && !row.hidden) row.querySelector("button").focus({preventScroll:true});
    if (!row.hidden) grid.scrollTop = row.offsetTop - grid.clientHeight / 2;
    notify(row.hidden ? "warning" : "success", current ? "Station updated" : "Station added",
      row.hidden ? "This record is outside the current filters." : name);
  };
}

for (const group of all(".flow-group")) {
  const chips = [...group.querySelectorAll(".chips button")];
  const galleries = group.querySelectorAll(".gallery");
  function showFlow(i) {
    chips.forEach((chip, j) => {
      chip.ariaPressed = String(i === j);
      galleries[j].hidden = i !== j;
    });
  }
  chips.forEach((chip, i) => chip.onclick = () => showFlow(i));
  showFlow(0);
}

// Keep native links until the shared viewer is near the viewport.
new IntersectionObserver(([entry], observer) => {
  if (!entry.isIntersecting) return;
  observer.disconnect();
  import("./assembly-viewer.js");
}, {rootMargin:"800px"}).observe($(".flow-picker"));

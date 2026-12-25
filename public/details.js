{
  const links = all(".index a");
  function mark() {
    links.forEach((a, i) =>
      a.setAttribute(
        "aria-current",
        String(a.hash === location.hash || (!$(".experiment:target") && !i)),
      ),
    );
  }
  mark();
  addEventListener("hashchange", mark);
  links.forEach(
    (a, i) =>
      (a.onkeydown = (e) => {
        let n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: 5 }[e.key];
        if (n != null) {
          e.preventDefault();
          links[(n + 6) % 6].focus();
        }
      }),
  );
  const radio = (n) => +$(`[name=${n}]:checked`).value;
  const destinations = all(".bench .workspace button");
  function visit(i) {
    destinations.forEach((b, j) => {
      b.ariaPressed = i === j;
      $(".bench .workspace").lastElementChild.children[j].hidden = i !== j;
    });
  }
  destinations.forEach((b, i) => (b.onclick = () => visit(i)));
  all("[name=scale]").forEach((b) => (b.onchange = () => visit(0)));

  const table = $(".bench table"),
    rows = [...table.tBodies[0].rows],
    cols = all(".bench details input"),
    assign = $("#assign");
  function refresh() {
    let n = 0;
    for (let r of rows) {
      r.hidden =
        $("#filter").selectedIndex &&
        r.cells[5].textContent !== $("#filter").value;
      let box = r.querySelector("input");
      if (r.hidden) box.checked = false;
      if (box.checked) n++;
    }
    assign.disabled = !n;
    assign.textContent = "Assign selected to Mina (" + n + ")";
  }
  function view() {
    cols.forEach((c, i) => {
      c.checked = ["234", "4569", "45789"][radio("role")].includes(i + 2);
      c.onchange = () => {
        for (let r of table.rows) r.cells[i + 2].hidden = !c.checked;
      };
      c.onchange();
    });
  }
  view();
  all("[name=role]").forEach((b) => (b.onchange = view));
  $("#filter").onchange = table.onchange = refresh;
  let order;
  all("#experiment-2 .bench th button").forEach(
    (b, i) =>
      (b.onclick = () => {
        let h = b.parentNode,
          up = h.ariaSort !== "ascending";
        if (order) order.ariaSort = null;
        order = h;
        h.ariaSort = up ? "ascending" : "descending";
        table.tBodies[0].append(
          ...rows.sort(
            (a, b) =>
              a.cells[i + 1].textContent.localeCompare(
                b.cells[i + 1].textContent,
                "en",
                { numeric: true },
              ) * (up ? 1 : -1),
          ),
        );
      }),
  );
  assign.onclick = () => {
    let n = 0;
    for (let r of rows) {
      let c = r.querySelector("input");
      if (c.checked) {
        n++;
        r.cells[6].textContent = "Mina";
        c.checked = false;
      }
    }
    if (order) order.ariaSort = null;
    $("#assigned").value = n + " assigned to Mina";
    refresh();
  };
  function recount(id) {
    for (let b of all("[data-count]")) {
      if (!id || b.dataset.count === id) {
        b.disabled = !!id;
        b.textContent = id ? "Requested" : "Request recount";
      }
    }
    $("#receipt").value = id
      ? id + " · Recount requested"
      : "Two counts on hold";
  }
  all("[data-count]").forEach(
    (b) => (b.onclick = () => recount(b.dataset.count)),
  );
  $("#clearCounts").onclick = () => recount();

  const form = $("#confirmDelete"),
    remove = $("#remove");
  function risk(deleted = false, ask = false) {
    let i = radio("risk");
    all(".bench .sheet>div").forEach((d, j) => (d.hidden = deleted || i !== j));
    remove.hidden = ask || deleted;
    form.hidden = !ask;
    form.reset();
    let input = form.querySelector("input");
    input.disabled = input.parentNode.hidden = i !== 2;
    $("#removed").value = deleted
      ? [
          "Draft discarded",
          "Contact and 4 notes removed",
          "Account and 18 orders deleted",
        ][i]
      : "";
    $("#undo").hidden = !deleted || !!i;
    if (deleted) $(i ? "#restore" : "#undo").focus();
    if (ask) (i === 2 ? input : $("#cancelDelete")).focus();
  }
  all("[name=risk]").forEach((b) => (b.onchange = () => risk()));
  all("#restore,#undo,#cancelDelete").forEach(
    (b) =>
      (b.onclick = () => {
        risk();
        remove.focus();
      }),
  );
  remove.onclick = () => risk(!radio("risk"), !!radio("risk"));
  form.onsubmit = (e) => {
    e.preventDefault();
    risk(true);
  };

  let timer,
    retry = false;
  const scenario = $("#scenario"),
    send = $("#sendJobs"),
    result = $("#result");
  function batch(n, action, note = "") {
    retry = !!note;
    all("#batch div").forEach((d, i) => {
      if (n && d.className) return;
      d.className = i < n ? "saved" : "";
      d.lastChild.textContent = i < n ? "Saved" : "Pending";
    });
    result.textContent = n + " saved · " + (12 - n) + " pending. " + note;
    send.disabled = !action;
    send.textContent = action || "Complete";
  }
  scenario.onchange = $("#resetJobs").onclick = () => {
    clearTimeout(timer);
    batch(0, "Update 12 bins");
  };
  send.onclick = () => {
    let i = scenario.selectedIndex;
    if (!retry && i) {
      if (i === 1) {
        send.disabled = true;
        send.textContent = "Saving…";
        result.textContent = "Awaiting receipt for 12 bins. Wait or reset.";
        timer = setTimeout(() => batch(12), 3000);
      }
      if (i === 2) batch(0, "Reconnect and retry", "Offline before upload.");
      if (i === 3)
        batch(9, "Retry 3 bins", "A-10 through A-12 timed out before upload.");
      if (i === 4)
        batch(0, "Switch to supervisor and save", "Read-only access.");
      if (i === 5)
        batch(
          11,
          "Keep newer count",
          "A-12 now has 42 units. Your count was 40.",
        );
    } else batch(12, null, i === 5 ? "Kept 42 units for A-12." : "");
  };

  const sample = $("#sample button"),
    label = $("#caption"),
    spec = $("#contract");
  let loading;
  function paint() {
    clearTimeout(loading);
    let i = radio("mode"),
      w = $("#slot").value + "px",
      p = $("#inset").value + "px";
    sample.disabled = i === 1 || i === 2;
    sample.ariaBusy = i === 1;
    sample.textContent =
      i === 1 ? "Sending…" : label.value.trim() || "Release shipment";
    sample.parentNode.style.width = w;
    sample.style.paddingInline = p;
    sample.className = i === 3 ? "focused" : "";
    $("#eventLog").value = $("#copied").value = "";
    spec.textContent = `Slot ${w} · ${sample.textContent}
State ${["Ready", "Loading", "Disabled", "Focus"][i]}
button {
 box-sizing: border-box;
 --space: ${p};
 --radius: 8px;
 padding: 8px var(--space);
 border-radius: var(--radius);
 width: 100%;
 min-height: 44px;
 overflow-wrap: anywhere;
}
${$("#rules").textContent}`;
  }
  all("#experiment-6 input").forEach((b) => (b.oninput = paint));
  $("#long").onclick = () => {
    label.value = "Release shipment and notify the receiving warehouse";
    paint();
  };
  sample.onclick = () => {
    let modes = all("[name=mode]");
    modes[1].checked = true;
    paint();
    loading = setTimeout(() => {
      if (modes[1].checked) {
        modes[0].checked = true;
        paint();
        $("#eventLog").value = "Simulation complete";
      }
    }, 1200);
  };
  $("#copySpec").onclick = async () => {
    try {
      await navigator.clipboard.writeText(spec.textContent);
      $("#copied").value = "Copied";
    } catch {
      getSelection().selectAllChildren(spec);
      $("#copied").value = "Selection ready for manual copy";
    }
  };
  paint();
}

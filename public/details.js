;(() => {
  const forms = all(".bench"),
    index = (e) => e.selectedIndex,
    bind = (i, draw) => {
      const f = forms[i]
      f.oninput = draw
      f.onreset = () => setTimeout(() => draw(), 0)
      draw()
    }
  forms.forEach((f) => {
    f.onsubmit = (e) => e.preventDefault()
    f.querySelectorAll("button:not([type])").forEach((b) => (b.type = "button"))
  })
  {
    const buttons = all("#rail button")
    function show(b) {
      buttons.forEach((x) => (x.ariaPressed = x == b))
      $("#place").value = b.title == $("#goal").dataset.task ? "Found " + b.title : b.title
      $("#records").textContent = [
        "3 new alerts",
        "7 unread",
        "Weekly totals",
        "42 accounts",
        "4 teams",
        "Today",
        "2 invoices",
        "6 documents",
        "Sign-in log",
        "Preferences",
        "Last update",
        "Support",
      ][buttons.indexOf(b)]
    }
    buttons.forEach((b) => (b.onclick = () => show(b)))
    bind(0, () => {
      let count = [3, 6, 12][index($("#scale"))],
        g = $("#goal")
      $("#rail").className = $("#layout").value
      buttons.forEach((b, i) => (b.hidden = i >= count))
      g.dataset.task = buttons[count - 1].title
      g.textContent = "Find " + g.dataset.task
      show(buttons[0])
    })
  }
  {
    const [role, density, filter, sort] = forms[1].querySelectorAll("select"),
      cols = $("#columns"),
      bulk = $("#bulk"),
      out = $("#feedback")
    const names = ["Job", "Status", "Due", "Owner", "Units", "Defects"]
    let data, keys
    function draw(e) {
      if (!e)
        data = [
          ["A12", "Ready", 12, "Mina", 240, 2],
          ["B07", "Blocked", 9, "Sam", 60, 7],
          ["C18", "Ready", 8, "Lee", 180, 3],
          ["D41", "Done", 14, "Mina", 300, 0],
        ]
      let r = index(role)
      if (!e || e.target == role) {
        keys = [
          [2, 1, 4],
          [1, 3, 2],
          [5, 4, 3],
        ][r]
        cols.innerHTML = names
          .map((n, i) =>
            i ? `<label><input type=checkbox value=${i} ${keys.includes(i) ? "checked" : ""}>${n}</label>` : "",
          )
          .join("")
        sort.innerHTML = names.map((n) => "<option>" + n + "</option>").join("")
        sort.selectedIndex = keys[0]
        bulk.textContent = ["Complete", "Assign to Jo", "Flag for review"][r]
      }
      out.value = ""
      let k = index(sort),
        fields = [0, ...new Set([...keys, 1, 2, 3, 4, 5].filter((n) => cols.children[n - 1].firstChild.checked))]
      $("#jobs").className = density.value
      $("#jobs").innerHTML =
        "<thead><tr><th>Pick</th>" +
        fields.map((n) => "<th>" + names[n] + "</th>").join("") +
        "</tr></thead><tbody>" +
        data
          .filter((a) => !index(filter) || a[1] == filter.value)
          .sort((a, b) => String(a[k]).localeCompare(b[k], "en", { numeric: true }) * (k > 3 ? -1 : 1))
          .map(
            (a) =>
              `<tr><td><input aria-label="Select ${a[0]}" type=checkbox value=${a[0]} ${!r && a[1] != "Ready" ? "disabled" : ""}></td>` +
              fields
                .map(
                  (n) =>
                    "<td>" +
                    (n == 1 ? { Ready: "● ", Blocked: "▲ ", Done: "✓ " }[a[n]] : "") +
                    a[n] +
                    (n == 2 ? ":00" : "") +
                    (n == 0 && a[6] ? " ⚑" : "") +
                    "</td>",
                )
                .join("") +
              "</tr>",
          )
          .join("") +
        "</tbody>"
    }
    bind(1, (e) => {
      if (!e || !e.target.closest("table")) draw(e)
    })
    bulk.onclick = () => {
      let chosen = all("#jobs :checked")
      chosen.forEach((c) => {
        let a = data.find((x) => x[0] == c.value),
          r = index(role)
        a[[1, 3, 6][r]] = ["Done", "Jo", 1][r]
      })
      draw({})
      out.value = chosen.length
        ? bulk.textContent + " · " + chosen.map((c) => c.value).join(", ")
        : "Select eligible jobs first."
    }
  }
  {
    const box = $("#deviceView"),
      out = $("#checkedBox")
    let done = []
    bind(2, (e) => {
      if (!e) done = []
      let d = index($("#device")),
        adapt = index($("#approach")),
        cards = adapt && d < 2
      box.style.width = [280, 560, 850][d] + "px"
      box.innerHTML =
        (cards ? "Today / Check boxes" : "Operations / Shipments / Today") +
        '<div class="scroll"><div class="' +
        (cards ? "boxes" : "wide") +
        '">' +
        ["B04", "B09", "B13"]
          .map(
            (x, i) =>
              `<div><b>${x}</b><span>${["Cable", "Phone", "Case"][i]}</span><span>Dock 0${i + 1}</span>${cards ? "" : "<span>West · Shift A</span>"}<button ${done.includes(x) ? "disabled" : ""}>${done.includes(x) ? "Checked" : "Check " + x}</button></div>`,
          )
          .join("") +
        "</div></div>"
      out.value = done.length + " of 3 checked"
      box.querySelectorAll("button").forEach(
        (b) =>
          (b.onclick = () => {
            done.push(b.textContent.slice(-3))
            forms[2].oninput({})
          }),
      )
    })
  }
  {
    const [risk, del, input, yes, no, undo] = forms[3].elements,
      p = $("#promptBox"),
      out = $("#removed")
    function start() {
      del.disabled = false
      p.hidden = undo.hidden = true
      input.value = out.value = ""
      del.textContent = "Delete " + risk.value
    }
    bind(3, (e) => (e?.target == input ? (yes.disabled = input.value != "ERASE") : start()))
    no.onclick = undo.onclick = start
    yes.onclick = () => {
      out.value = risk.value + " deleted."
      p.hidden = true
    }
    del.onclick = () => {
      del.disabled = true
      let r = index(risk)
      if (!r) {
        undo.hidden = false
        out.value = "Draft deleted."
        return
      }
      p.hidden = false
      $("#verify").hidden = r == 1
      yes.disabled = r == 2
      input.value = ""
      $("#warning").textContent =
        r == 1 ? "Delete this group and unlink 4 records?" : "Permanently erase all workspace data? No undo."
    }
  }
  {
    const s = $("#scenario"),
      b = $("#sendJobs"),
      o = $("#progressJobs"),
      cells = all("#batch span")
    const alt = $("#serverVersion")
    alt.onclick = () => {
      b.click()
      o.value = "Keeping shift B…"
    }
    let timer
    bind(4, () => {
      clearTimeout(timer)
      alt.hidden = true
      s.disabled = b.disabled = false
      cells.forEach((c) => (c.className = ""))
      b.textContent = "Update 12"
      o.value = ""
    })
    b.onclick = () => {
      let i = s.disabled ? 0 : index(s)
      alt.hidden = true
      s.disabled = b.disabled = true
      o.value = "Saving…"
      timer = setTimeout(
        () => {
          let n = [12, 12, 0, 9, 0, 11][i]
          cells.slice(all("#batch .saved").length, n).forEach((c) => (c.className = "saved"))
          o.value =
            n +
            " of 12 saved. " +
            ([
              "",
              "",
              "Offline. Changes retained.",
              "3 failed.",
              "Read only. Switch to a simulated editor.",
              "J12 changed. Your shift A or server shift B?",
            ][i] || "")
          alt.hidden = i != 5
          b.disabled = n == 12
          b.textContent = [
            "Saved",
            "Saved",
            "Reconnect and retry",
            "Retry 3",
            "Switch to editor and retry",
            "Keep my shift A",
          ][i]
        },
        i == 1 ? 2200 : 450,
      )
    }
  }
  {
    const [w, p, l, s, b, , t, c] = forms[5].elements,
      o = $("#messageSample")
    let timer
    bind(5, () => {
      clearTimeout(timer)
      let i = index(s),
        css = "width:" + w.value + "px;max-width:100%;min-height:44px;padding:" + p.value + "px;overflow-wrap:anywhere"
      b.style.cssText = css
      b.textContent = i == 1 ? "Saving…" : l.value.trim() || "Save"
      b.disabled = i == 1 || i == 2
      b.className = i == 3 ? "focus" : ""
      o.value = i == 4 ? "Failed. Your changes are safe. Retry." : ""
      t.value =
        "button {" +
        css +
        ";background:var(--case-color)}\nTab to focus. Enter or Space submits once. Disable while saving. Preserve input on error. Announce results in a live region. Verify wrapping at 200% zoom."
    })
    b.onclick = () => {
      b.disabled = true
      o.value = "Saving…"
      timer = setTimeout(() => {
        b.disabled = false
        o.value = "Saved"
      }, 1200)
    }
    c.onclick = async () => {
      try {
        await navigator.clipboard.writeText(t.value)
        o.value = "Copied"
      } catch {
        t.select()
        o.value = "Press Ctrl+C"
      }
    }
  }
  const steps = all(".process button")
  steps.forEach(
    (b, i) =>
      (b.onclick = () =>
        steps.forEach((x, j) => {
          x.ariaPressed = i == j
          all(".process ~ p")[j].hidden = i != j
        })),
  )
  steps[0].click()
})()

for (const box of document.querySelectorAll(".comparison")) {
  const [main, bar] = box.querySelectorAll("input");
  const [mask, line] = box.querySelectorAll(".compare-line path");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let center = 50,
    edge = 50,
    frame,
    drag = false,
    last = 0;
  function draw() {
    // Both paths share a midpoint at the pointer. Only the ends lag.
    const curve = `M${edge} 0C${edge} 28 ${center} 26 ${center} 50S${edge} 72 ${edge} 100`;
    line.setAttribute("d", curve);
    mask.setAttribute("d", curve + "H0V0Z");
  }
  function settle(now) {
    const elapsed = Math.min(50, now - last);
    last = now;
    edge += (center - edge) * (1 - Math.exp(-elapsed / (drag ? 84 : 48)));
    if (Math.abs(edge - center) < 0.03 || reduced.matches) edge = center;
    draw();
    frame = edge === center ? 0 : requestAnimationFrame(settle);
  }
  function update(value) {
    center = +value;
    box.style.setProperty("--split", center + "%");
    for (const input of [main, bar]) {
      input.value = value;
      input.setAttribute("aria-valuetext", value + "% before");
    }
    const lag = drag && !reduced.matches ? 3 : 0;
    edge = Math.max(center - lag, Math.min(center + lag, edge));
    draw();
    if (!frame && edge !== center) {
      last = performance.now();
      frame = requestAnimationFrame(settle);
    }
  }
  main.onpointerdown = bar.onpointerdown = (event) => {
    drag = true;
    event.target.setPointerCapture(event.pointerId);
  };
  main.onlostpointercapture = bar.onlostpointercapture = () => (drag = false);
  main.oninput = bar.oninput = (event) => update(event.target.value);
  for (const slider of [main, bar])
    slider.onkeydown = (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (
        ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)
      ) {
        event.preventDefault();
        update(
          Math.min(
            100,
            Math.max(0, center + (/Left|Down/.test(event.key) ? -1 : 1)),
          ),
        );
      }
    };
  box.querySelector(".center").onclick = () => {
    drag = false;
    update(50);
  };
  const expand = box.querySelector(".expand");
  expand.hidden = !document.fullscreenEnabled;
  expand.onclick = () =>
    document.fullscreenElement
      ? document.exitFullscreen()
      : box.requestFullscreen();
  box.onfullscreenchange = () =>
    (expand.textContent = document.fullscreenElement
      ? "Exit full screen"
      : "Full screen");
  update(50);
}

const grid = $(".topics"),
  tiles = all(".tiles a"),
  close = $("#close");
let origin, position, flight;
function bounds(image) {
  const { x, y, width, height } = image.getBoundingClientRect();
  // Hidden lazy images may not have intrinsic dimensions yet.
  const scale = Math.min(width / image.getAttribute("width"), height / image.getAttribute("height"));
  return { x: x + width / 2, y: y + height / 2, scale };
}
function fly(image, from) {
  const to = bounds(image);
  if (!to.scale || !Number.isFinite(to.scale)) return;
  const copy = image.cloneNode();
  copy.className = "flying";
  copy.loading = "eager";
  copy.style.left = to.x + "px";
  copy.style.top = to.y + "px";
  document.body.append(copy);
  image.style.visibility = "hidden";
  const move = copy.animate([from, to].map(p => ({
    transform: `translate(-50%, -50%) translate(${p.x-to.x}px,${p.y-to.y}px) scale(${p.scale})`,
  })), { duration: 500, fill: "both", easing: "cubic-bezier(.22,.7,.25,1)" });
  flight = () => {
    move.onfinish = null;
    move.cancel();
    copy.remove();
    image.style.visibility = "";
    flight = null;
  };
  move.onfinish = flight;
}
addEventListener("resize", () => flight?.());
function topic() {
  flight?.();
  const current = tiles.find((a) => a.hash === location.hash);
  const expanded = origin && $(".panel:not([hidden]) h2 img");
  const source = current ? !origin && current.querySelector("img") : expanded;
  const from = source?.naturalWidth && !matchMedia("(prefers-reduced-motion: reduce)").matches
    ? bounds(source) : null;
  if (current && !origin) {
    origin = current;
    position = scrollY;
  }
  grid.classList.toggle("open", !!current);
  tiles.forEach((a) => {
    a.ariaExpanded = String(a === current);
    $(a.hash).hidden = a !== current;
  });
  if (current) {
    const panel = $(current.hash);
    // Align late native fragment scrolling with the topic controls.
    panel.style.scrollMarginTop = panel.offsetTop + "px";
    panel.focus({ preventScroll: true });
    grid.scrollIntoView({ behavior: "instant" });
    if (from?.scale) fly(panel.querySelector("h2 img"), from);
  } else if (origin) {
    origin.focus({ preventScroll: true });
    scrollTo({ top: position, behavior: "instant" });
    // Direct links have no previous tile position to return to.
    const rect = origin.getBoundingClientRect();
    if (rect.bottom <= 56 || rect.top >= innerHeight)
      origin.scrollIntoView({ block: "center", behavior: "instant" });
    if (from?.scale) fly(origin.querySelector("img"), from);
    origin = null;
  }
}
if (grid) {
  for (const a of tiles)
    a.onclick = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
      e.preventDefault();
      history[origin ? "replaceState" : "pushState"](null, "", a.hash);
      topic();
    };
  close.onclick = () => {
    history.replaceState(null, "", location.pathname + location.search);
    topic();
  };
  addEventListener("hashchange", topic);
  if (location.hash)
    addEventListener(
      "load",
      () =>
        requestAnimationFrame(() => {
          if (origin) grid.scrollIntoView({ behavior: "instant" });
        }),
      { once: true },
    );
  topic();
  grid.classList.add("ready");
}
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && origin && !e.defaultPrevented && !e.target.closest("dialog")) close.click();
});

const game = $(".gambit"), controls = $(".moves");
const [reset, prev, next] = controls.querySelectorAll("button");
const pawns = [$("#d2"), $("#d7"), $("#c2")];
let step = 0;
function showMove(n) {
  step = Math.max(0, Math.min(3, n));
  pawns.forEach((pawn, i) => {
    pawn.style.transform = "translateY(" + (step <= i ? 0 : i === 1 ? 200 : -200) + "%)";
    pawn.classList.toggle("last", step === i + 1);
  });
  $("output").value = ["Starting position", "1. d4", "1. d4 d5", "1. d4 d5 2. c4"][step];
  reset.ariaDisabled = prev.ariaDisabled = String(!step);
  next.ariaDisabled = String(step === 3);
}
controls.hidden = false;
reset.onclick = () => showMove(0);
prev.onclick = () => showMove(step - 1);
next.onclick = () => showMove(step + 1);
game.onkeydown = e => {
  if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
  if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
    e.preventDefault();
    showMove(step + (e.key === "ArrowLeft" ? -1 : 1));
  }
};
showMove(0);

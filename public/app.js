const $ = (s) => document.querySelector(s),
  all = (s) => [...document.querySelectorAll(s)];
const root = document.documentElement,
  system = matchMedia("(prefers-color-scheme:dark)");

function theme(dark) {
  root.dataset.theme = dark ? "dark" : "light";
  $("#theme").ariaLabel = "Switch to " + (dark ? "light" : "dark") + " mode";
}
let manual = !!root.dataset.theme;
theme(manual ? root.dataset.theme === "dark" : system.matches);
system.onchange = () => {
  if (!manual) theme(system.matches);
};
$("#theme").onclick = () => {
  manual = true;
  theme(root.dataset.theme === "light");
  try {
    localStorage.theme = root.dataset.theme;
  } catch {}
  tip.hidden = true;
};
const menu = $("#menu"),
  links = $("nav");
function toggle(open) {
  menu.setAttribute("aria-expanded", String(open));
  links.classList.toggle("shown", open);
  if (open) links.querySelector("a").focus();
}
menu.onclick = () => toggle(!links.classList.contains("shown"));
document.addEventListener("click", (e) => {
  if (!menu.contains(e.target)) toggle(false);
});
document.addEventListener("focusin", (e) => {
  if (!e.target.closest("header")) toggle(false);
});
const tip = document.createElement("span");
tip.id = "tip";
tip.hidden = true;
tip.ariaHidden = "true";
document.body.append(tip);
for (const el of all("[data-tip]")) {
  el.onfocus = el.onmouseenter = () => {
    if (!el.matches(":focus-visible") && !matchMedia("(hover:hover)").matches)
      return;
    tip.hidden = false;
    tip.textContent = el.getAttribute("aria-label");
    const b = el.getBoundingClientRect();
    tip.style.left =
      Math.max(
        8,
        Math.min(
          innerWidth - tip.offsetWidth - 8,
          b.left + (b.width - tip.offsetWidth) / 2,
        ),
      ) + "px";
    tip.style.top = (b.top > 50 ? b.top - 44 : b.bottom + 8) + "px";
  };
  el.onblur = el.onmouseleave = () => (tip.hidden = true);
}
function scrollState() {
  $("header").classList.toggle("floating", scrollY > 24);
  $("#up").classList.toggle("show", scrollY > innerHeight);
  tip.hidden = true;
}
addEventListener("scroll", scrollState, { passive: true });
scrollState();
if ($("#print")) $("#print").onclick = () => print();
if ($("#back") && document.referrer) {
  const ref = new URL(document.referrer);
  if (
    [
      new URL("./", location).href,
      new URL("index.html", location).href,
    ].includes(ref.href)
  )
    $("#back").href = "./#work";
}
const picker = all(".picker button"),
  scenes = all(".demo article");
function select(i) {
  $(".picker")?.style.setProperty("--choice", i);
  picker.forEach((b, j) => {
    b.ariaPressed = String(i === j);
    scenes[j].hidden = i !== j;
  });
}
picker.forEach((b, i) => (b.onclick = () => select(i)));
select(0);
$(".demo")?.classList.add("ready");
if (
  "IntersectionObserver" in window &&
  !matchMedia("(prefers-reduced-motion:reduce)").matches
) {
  const observer = new IntersectionObserver((entries) => {
    for (const e of entries)
      if (e.isIntersecting) {
        e.target.classList.remove("wait");
        observer.unobserve(e.target);
      }
  });
  for (const el of all(".art")) {
    el.classList.add("wait");
    observer.observe(el);
  }
}
const grid = $(".topics"),
  tiles = all(".tiles a"),
  close = $("#close");
let origin, position;
function topic() {
  const current = tiles.find((a) => a.hash === location.hash);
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
    // Native fragment scrolling can run after focus and font layout.
    // Align its target with the top of the topic controls too.
    panel.style.scrollMarginTop = panel.offsetTop + "px";
    panel.focus({ preventScroll: true });
    grid.scrollIntoView({ behavior: "instant" });
  } else if (origin) {
    origin.focus({ preventScroll: true });
    scrollTo({ top: position, behavior: "instant" });
    origin = null;
  }
}
if (grid) {
  for (const a of tiles)
    a.onclick = (e) => {
      if (e.ctrlKey || e.metaKey) return;
      e.preventDefault();
      history[origin ? "replaceState" : "pushState"](null, "", a.hash);
      topic();
    };
  close.onclick = () => {
    history.replaceState(null, "", location.pathname);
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
}
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    tip.hidden = true;
    if (links.classList.contains("shown")) {
      toggle(false);
      menu.focus();
    } else if (origin) close.click();
  }
});

// Preserve the underlying illustration and the topic text on media errors.
for (const image of all(".picture img")) {
  const fallback = () => (image.hidden = true);
  image.addEventListener("error", fallback);
  if (image.complete && !image.naturalWidth) fallback();
}

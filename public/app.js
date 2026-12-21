const $ = (s) => document.querySelector(s),
  all = (s) => [...document.querySelectorAll(s)];
function updateTheme(t) {
  syncTheme(t);
  $("#theme").ariaLabel = "Switch to " + (root.dataset.theme === "dark" ? "light" : "dark") + " mode";
}
const restore = () => updateTheme();
system.onchange = restore;
addEventListener("pageshow", restore);
addEventListener("storage", restore);
restore();
$("#theme").onclick = () => {
  updateTheme(root.dataset.theme === "light" ? "dark" : "light");
  try { localStorage.theme = root.dataset.theme; } catch {}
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
  if (!links.contains(e.target) && e.target !== menu) toggle(false);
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
for (const dismiss of all(".alert button")) {
  dismiss.hidden = false;
  dismiss.onclick = () => dismiss.closest(".alert").remove();
}
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !e.target.closest("dialog")) {
    tip.hidden = true;
    if (links.classList.contains("shown")) {
      toggle(false);
      menu.focus();
      e.preventDefault();
    }
  }
});

// Keep the underlying illustration on media errors.
for (const image of all(".picture img, .panel img")) {
  const fallback = () => (image.hidden = true);
  image.addEventListener("error", fallback);
  if (image.complete && !image.naturalWidth) fallback();
}

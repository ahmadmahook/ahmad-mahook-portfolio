function syncPreviewTheme() {
  const mode = document.documentElement.dataset.theme === "dark" ? "Dark" : "Light";
  document.querySelector('.rq-demo input[value="' + mode + '"]').checked = true;
}
new MutationObserver(syncPreviewTheme).observe(document.documentElement, {
  attributeFilter: ["data-theme"],
});
syncPreviewTheme();

const demo = document.querySelector(".rq-demo form");
const feedback = demo.querySelector('[role="status"]');
const slider = demo.querySelector('[type="range"]');
demo.oninput = () => {
  demo.querySelector("output").value = slider.value;
  feedback.textContent = "";
};
demo.onsubmit = (event) => {
  event.preventDefault();
  feedback.textContent = "Sample settings applied.";
};
demo.onreset = () => {
  feedback.textContent = "Defaults restored.";
};
const hint = demo.querySelector(".hint");
hint.onkeydown = (event) => {
  if (event.key === "Escape") hint.classList.add("dismissed");
};
for (const event of ["pointerenter", "focusin", "click"]) {
  hint.addEventListener(event, () => hint.classList.remove("dismissed"));
}

export function picker(label, choices) {
  return `<div class="picker" role="group" aria-label="${label}">${choices.map((name, i) =>
    `<button type="button" aria-pressed="${i === 0}">${name}</button>`
  ).join("")}</div>`;
}

import { galleries } from "../gallery.mjs";
import { flows } from "./flows.mjs";
import media from "./media.json" with { type: "json" };
const list = (items, render) => items.map(render).join("");
const esc = (s) =>
  s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");
function image(name, alt = "") {
  const [type, width, height] = media[name];
  return `<img loading="lazy" decoding="async" src="clarix-${name}.${type}" width="${width}" height="${height}" alt="${esc(alt)}">`;
}
const para = (text) => `<p>${esc(text)}</p>`;
function section(data, content = "", kind = "") {
  return `<section class="cx-block${kind ? " " + kind : ""}">
    <h2><span>${esc(data.label)}</span><small>${esc(data.caption)}</small></h2>
    <h3>${esc(data.title)}</h3>
    ${data.body ? para(data.body) : ""}${content}</section>`;
}
function charts(survey) {
  return `<div class="cx-pairs">${list(survey.groups, ([heading, rows]) =>
    `<figure class="cx-card"><figcaption>${heading}</figcaption>${list(rows, ([label, value, approximate]) =>
      `<div class="cx-bar">${label}<b>${approximate ? "≈" : ""}${value}%</b><i style="--value:${value}%"></i></div>`)}</figure>`)}</div>${para(survey.note)}`;
}
function timeline(journey) {
  return `<ol class="cx-journey">${list(journey.stages, ([title, action, mood], i) =>
    `<li><small>0${i+1}</small><h4>${title}</h4>${para(action)}<b>${image("face"+i)}${mood}</b></li>`)}</ol>`;
}
function concepts(ideas) {
  return `<details class="cx-concepts"><summary>Read all concepts</summary>
    <div class="cx-pairs">${list(ideas.items, ([title, body, star]) => `<article class="cx-card"><h4>${esc(title)}${star ? ' <span aria-label="Starred">★</span>' : ""}</h4>${para(body)}</article>`)}</div></details>`;
}
export function renderClariX(c, tool, icon) {
  const { discovery, competition, survey, focus, journey, ideas, design } = c;
  return `<div class="cx">
    ${section(discovery, `<div class="cx-stats">${list(discovery.stats, ([finding, ...factors], i) =>
      `<figure>${image("stat"+i)}<figcaption>${finding}</figcaption><small>${factors.join(" · ")}</small></figure>`)}</div><small>${discovery.source}</small><blockquote class="cx-question">${discovery.question}</blockquote>`)}
    ${section(competition)}
    ${section(survey, charts(survey))}
    ${section(focus, image("focus", "Participants in the rescheduled online focus group"), "cx-session")}
    ${section(c.evidence, `<div class="cx-evidence">${list(c.evidence.findings, ([symbol, title, body, quote]) =>
      `<article>${icon(symbol)}<h4>${title}</h4>${para(body)}${quote ? `<blockquote>${esc(quote)}</blockquote>` : ""}</article>`)}</div>`)}
    ${section(journey, timeline(journey))}
    ${section(ideas, concepts(ideas))}
    ${section(
      { ...design, body: null },
      `<div class="cx-brand"><figure><img loading="lazy" src="clarix.svg" alt="ClariX logo" width="249" height="228"><figcaption>${design.letter} + ${image("spark", "Sparkle")}</figcaption></figure>
      <div><h4>${design.brand.slice(0, -1)}<em>X</em></h4>${para(design.body).replace("ClariX", "<em>ClariX</em>").replace("“Clari”", "<em>“Clari”</em>").replace("“X”", "<em>“X”</em>")}</div></div>
      <h3>${design.variants}</h3><div class="cx-variants">${list(design.labels, (label, i) => `<figure>${image("variant" + i)}<figcaption>${label}</figcaption></figure>`)}</div>`,
      "cx-identity",
    )}
    <section class="cx-block cx-ui" aria-label="ClariX interface galleries">${galleries(flows, tool)}</section>
    ${section(c.impact)}
    ${section(c.takeaways, list(c.takeaways.more, para))}
  </div>`;
}

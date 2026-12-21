import { showcase } from "./showcase.mjs";
import fs from "node:fs";
import {
  experiences,
  ideas,
  scope,
  media,
  outcomes,
  story,
} from "./content.mjs";
import { galleries } from "../gallery.mjs";
import { ImageComparison } from "../comparison.mjs";

const icon = (name) =>
  fs
    .readFileSync("node_modules/@carbon/icons/svg/32/" + name + ".svg", "utf8")
    .replace("<svg ", '<svg aria-hidden="true" ');
const foundation =
  '<div class="foundation">Shared design system &amp; UI kit</div>';
function preview(asset) {
  const variant = (src, cls) =>
    `<a class="${cls}" href="${src}"><img width="1280" height="800" loading="lazy" decoding="async" src="${src}" alt="${asset.alt}"><span>View full size ↗</span></a>`;
  return `<div class="rq-preview">${variant(asset.src, "plate-day")}${variant(asset.dark, "plate-night")}</div>`;
}
function architecture(type) {
  if (type === "apps")
    return `<div class="architecture"><div class="apps">${experiences.map(([i, title, body]) => `<div>${icon(i)}<h3>${title}</h3><p>${body}</p></div>`).join("")}</div>${foundation}</div>`;
  return `<div class="architecture">${scope.map(([title, items]) => `<h3>${title}</h3><div class="modules">${items.map(([i, label]) => `<div class="${["Survey Logic", "Survey Organization"].includes(label) ? "featured" : ""}">${icon(i)}${label}</div>`).join("")}</div>`).join("")}${foundation}</div>`;
}
function block(item, tool) {
  if (typeof item === "string") return `<p>${item}</p>`;
  if (item.showcase) return showcase(icon);
  if (item.ideas)
    return (
      '<div class="ideas">' +
      ideas
        .map(
          ([i, title, body]) =>
            `<div>${icon(i)}<h3>${title}</h3><p>${body}</p></div>`,
        )
        .join("") +
      "</div>"
    );
  if (item.publish) return preview(media.publish);

  if (item.quote) return `<blockquote>${item.quote}</blockquote>`;
  if (item.note) return `<aside>${item.note}</aside>`;
  if (item.emphasis) return `<p class="emphasis">${item.emphasis}</p>`;
  if (item.diagram) return architecture(item.diagram);
  if (item.rows)
    return `<div class="findings">${item.rows.map(([heading, body]) => `<div><h3>${heading}</h3><p>${body}</p></div>`).join("")}</div>`;
  if (item.table) {
    const [head, ...rows] = item.table;
    return `<table><thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${rows.map(([h, a, b]) => `<tr><th scope="row">${h}</th><td>${a}</td><td>${b}</td></tr>`).join("")}</tbody></table>`;
  }
  if (item.chart)
    return `<figure><figcaption>Task success in usability testing</figcaption>${["Baseline", "Redesign"].map((label, i) => `<div>${label}<span><i style="width:${outcomes[0][i + 1]}"></i></span>${outcomes[0][i + 1]}</div>`).join("")}</figure>`;
  if (item.impact)
    return `<div class="impact">${outcomes.map(([label, from, to, source], i) => `<div><h3>${label}</h3><strong>${i === 1 ? to : from + " → " + to}</strong><small>${source}</small></div>`).join("")}</div>`;
  if (item.compare) return ImageComparison(media.comparisons[item.compare]);
  const flows = media[item.gallery].filter((flow) => flow.frames?.length);
  return flows.length ? galleries(flows, tool) : "";
}
export const sections = story.map(([i, title, label, ...blocks]) => ({
  component: (tool) =>
    `<section class="chapter"${label === "Design Solutions" ? ' id="solutions"' : ""}><div class="heading">${icon(i)}<h2>${title}</h2><small>${label}</small></div>${blocks.map((item) => block(item, tool)).join("")}</section>`,
}));

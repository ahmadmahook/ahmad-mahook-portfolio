import { showcase } from "./showcase.mjs";
import fs from "node:fs";
import {
  applications,
  ideas,
  scope,
  media,
  outcomes,
  story,
} from "./content.mjs";
import { galleries } from "../gallery.mjs";
import { ImageComparison, themed } from "../comparison.mjs";

const icon = (name) =>
  fs
    .readFileSync("node_modules/@carbon/icons/svg/32/" + name + ".svg", "utf8")
    .replace("<svg ", '<svg aria-hidden="true" ');
const foundation =
  '<div class="foundation">Shared design system &amp; UI kit</div>';
function preview(asset, compact = false) {
  if (!asset) return "";
  const variant = (src, cls) =>
    `<a class="${cls}" href="${src}"><img width="1280" height="800" loading="lazy" decoding="async" src="${compact ? src.replace(/(-dark)?\.webp$/, "-preview$1.webp") : src}" alt="${asset.alt}"><span>View full size ↗</span></a>`;
  return `<div class="rq-preview">${variant(asset.src, "plate-day")}${variant(asset.dark, "plate-night")}</div>`;
}
function venn() {
  return `<svg class="venn" role="img" aria-label="The selected ideas combined desirability, feasibility and viability." viewBox="0 0 450 370">
 <defs><clipPath id="need"><circle cx="225" cy="114" r="108"/></clipPath><clipPath id="fit"><circle cx="150" cy="244" r="108"/></clipPath></defs>
 <g stroke="currentColor" fill="currentColor" fill-opacity=".035">
 <circle cx="225" cy="114" r="108"/><circle cx="150" cy="244" r="108"/><circle cx="300" cy="244" r="108"/></g>
 <g clip-path="url(#need)"><g clip-path="url(#fit)"><circle cx="300" cy="244" r="108" fill="var(--study-accent)"/></g></g>
 <g text-anchor="middle" fill="currentColor"><text x="225" y="100">Desirability</text><text x="125" y="270">Feasibility</text><text x="325" y="270">Viability</text></g></svg>`;
}
function architecture(type) {
  if (type === "apps")
    return `<div class="architecture"><div class="apps"><b>Dealerships</b><b>Call center platform</b>${applications.map(([key, i, title, body]) => `<div>${icon(i)}<h3>${title}</h3><p>${body}</p>${preview(media[key], true)}</div>`).join("")}</div>${foundation}</div>`;
  return `<div class="architecture">${scope.map(([title, items]) => `<h3>${title}</h3><div class="modules">${items.map(([i, label]) => `<div class="${["Survey Logic", "Survey Organization"].includes(label) ? "featured" : ""}">${icon(i)}${label}</div>`).join("")}</div>`).join("")}${foundation}</div>`;
}
function block(item, tool) {
  if (typeof item === "string") return `<p>${item}</p>`;
  if (item.showcase) return showcase(icon);
  if (item.venn) return venn();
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
  if (item.detail)
    return (
      '<div class="rq-detail">' +
      ["before-add", "add"]
        .map(
          (key, i) =>
            `<div>${themed({ src: "rq-" + key + ".webp", dark: i ? "rq-add-dark.webp" : null, width: 438, height: 156, alt: "Add question control" })}<small>${i ? "After · Fixed below navigation" : "Before · Above the question table"}</small></div>`,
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

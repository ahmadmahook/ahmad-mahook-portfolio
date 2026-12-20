import fs from "node:fs";
import {
  copy as c,
  mail,
  nav,
  socials,
  chairs,
  projects,
  extraSections,
  cv,
  email,
  phone,
  topics,
  profiles,
  attribution,
} from "./content.mjs";
import { art, chair, illustration } from "./art.mjs";
import { activity } from "./activity.mjs";
import albums from "./albums.json" with { type: "json" };
const list = (items, render) => items.map(render).join("");
const esc = (s) =>
  s.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
export const icon = (name) =>
  fs
    .readFileSync(
      `node_modules/@tabler/icons/icons/outline/${name}.svg`,
      "utf8",
    )
    .replace("<svg", '<svg aria-hidden="true"')
    .replace('stroke-width="2"', 'stroke-width="1.5"');
export function button(text, url, kind = "", symbol = "", attrs = "") {
  const tag = url ? "a" : "button";
  return `<${tag} class="btn ${kind}" ${url ? `href="${url}"` : ""} ${attrs}>${text}${symbol ? icon(symbol) : ""}</${tag}>`;
}
const tool = (label, symbol, url, attrs = "") =>
  button(
    "",
    url,
    "ghost only",
    symbol,
    `aria-label="${label}" data-tip ${attrs}`,
  );
export const identity = `<a class="identity" href="./"><b>${c.logo}</b><span>${c.name.replace(" ", "<br>")}</span></a>`;
const talk = button(c.contact, mail, "talk", "arrow-up-right");
export function header(id) {
  return `<a class="skip" href="#main">Skip to content</a><header><div class="bar">${identity}
<nav id="links">${list(Object.entries(nav), ([key, text]) => `<a href="${key === "index" ? "./" : key + ".html"}" ${id === key ? 'aria-current="page"' : ""}>${text}</a>`)}${talk}</nav>
<div class="tools">${tool("Switch theme", "moon", "", 'id="theme"').replace("</button>", icon("sun") + "</button>")}${talk}${tool("Menu", "menu-2", "", 'id="menu" aria-controls="links" aria-expanded="false"')}</div></div></header>`;
}
export const footer = `<footer><a class="big" href="${mail}">${c.contact.toLowerCase()}. ${icon("arrow-up-right")}</a>
<div class="row">${identity}<div class="social">${list(Object.entries(socials), ([label, url]) => `<a href="${url}">${label}${icon("arrow-up-right")}</a>`)}</div></div>
<div class="row signature"><span>${c.signature}</span><span>${c.version} / © ${c.copyrightYear}</span></div></footer>${tool("Back to top", "arrow-up", "#top", 'id="up"')}`;
const tags = (items) =>
  `<div class="tags">${list(items, (t) => `<span>${t}</span>`)}</div>`;
const projectId = (p) => p.id || p.visual;
export function work(home = false) {
  return `<section id="work"><${home ? "h2" : "h1"}>${home ? c.selected : nav.projects + "."}</${home ? "h2" : "h1"}><p>${home ? c.work : c.projects}</p>
${list(
  projects.filter((p) => !home || p.selected).sort((a, b) => b.year - a.year),
  (p) =>
    `<article class="project"><div class="row"><div><small>${p.name} · ${p.year}</small><${home ? "h3" : "h2"} class="project-title">${p.title}${p.nda ? ` <span class="nda">${icon("lock")}NDA</span>` : ""}</${home ? "h3" : "h2"}></div>${button("Explore", projectId(p) + ".html", "secondary", "arrow-up-right", `aria-label="Explore ${p.name}"`)}</div><div class="inside"><div><${home ? "h4" : "h3"}>${p.intro}</${home ? "h4" : "h3"}><p>${p.description}</p>${tags(p.tags)}</div>${art(p)}</div></article>`,
)}</section>`;
}
function relatedCard(p) {
  return `<a class="related-card" href="${projectId(p)}.html">
    <div class="related-cover">${art(p)}</div>
    <h3 class="related-title">${p.name}</h3><p>${p.title}</p>
    <div class="row"><small>${p.year}</small><span>${icon("arrow-up-right")}</span></div>
  </a>`;
}
export function related(current) {
  const others = projects.filter((p) => projectId(p) !== projectId(current));
  return others.length ? `<section class="related"><h2>${c.related}</h2><div class="project-grid">${list(others, relatedCard)}</div></section>` : "";
}

const symbols = {
  information: "info-circle",
  warning: "alert-circle",
  success: "circle-check",
  error: "circle-x",
};
export function alert({ variant = "information", title, description, action, dismiss }) {
  return `<div class="alert ${variant}" role="note">${icon(symbols[variant])}<div>
    ${title ? `<strong>${esc(title)}</strong>` : ""}
    ${description ? esc(description) : ""}
    ${action ? `<a href="${esc(action.href)}">${esc(action.label)}</a>` : ""}
    </div>${dismiss ? `<button type="button" hidden aria-label="Dismiss">${icon("x")}</button>` : ""}</div>`;
}
const disclosure = () => alert({ variant: "warning", description: c.nda });
export function study(p) {
  const id = projectId(p);
  const title = p.customStudy ? `<span>${p.name}</span> &mdash; ${p.title}` : p.name;
  const metadata = { Year: p.year, ...(p.metadata || { Focus: p.title }) };
  const overview = p.customStudy ? "" : `${art(p)}<p>${p.description}</p>${tags(p.tags)}`;
  return `<article class="study ${id}">${tool("Back to projects", "arrow-left", "projects.html", 'id="back"')}<h1>${title}</h1><p>${p.studyIntro ?? (p.visual === "relooq" ? p.description : p.intro)}</p><dl>${list(Object.entries(metadata), ([label,value]) => `<div><dt>${label}</dt><dd>${esc(value)}</dd></div>`)}</dl>
    ${p.nda ? disclosure() : ""}${overview}
    ${p.sections.length ? sections(p.sections) : `<p>${c.progress}</p>`}
    ${sections(extraSections[id] || [])}</article>`;
}
export const sections = (rows) =>
  list(rows, ({ title, body, component }) =>
    component ? component(tool, icon) : `<section><h2>${title}</h2><p>${body}</p></section>`,
  );

function semanticReview() {
  const scales = list(["error", "warning", "success"], (name) =>
    `<h3>${name}</h3><div class="swatches">${list([25, 50, 100, 200, 300, 400, 500, 600, 700, 800, 900], (step) =>
      `<span style="--sample:var(--${name}-${step})">--${name}-${step}</span>`)}</div>`);
  return `<section class="semantic"><h2>Semantic colors</h2>${scales}<h2>Alerts</h2>
    ${alert({ title: "Information", description: "The project overview is available.", action: { href: "projects.html", label: "Browse projects" } })}
    ${disclosure()}
    ${alert({ variant: "success", description: "Changes saved.", dismiss: true })}
    ${alert({ variant: "error", description: "Unable to save changes. Please try again." })}</section>`;
}
export function home() {
  return `<section class="hero"><img fetchpriority="high" src="portrait.jpg" width="640" height="640" alt="${c.name}"><div><div class="hello"><span>${c.hello}</span> <span class="badge">${c.role}</span></div><h1>${c.headline}</h1><p>${c.intro}</p><div class="actions">${button("View projects", "#work", "large", "arrow-down-right")}${button("Download CV", c.pdf, "secondary large", "download", "download")}</div></div></section>
<section class="thinking"><h2>${c.philosophy}</h2><p>${c.example}</p><div class="demo"><div class="picker" role="group" aria-label="Chair design">${list(chairs, ([name], i) => `<button type="button" aria-pressed="${i === 0}">${name}</button>`)}</div><div aria-live="polite">${list(chairs, ([name, title, body, end], i) => `<article><div>${chair(i)}</div><div><h3>${title}</h3><p>${body}</p><strong>${end}</strong></div></article>`)}</div></div><h3>${c.closing}</h3><p>${c.why}</p></section>${work(true)}`;
}
export function resume() {
  return `<article class="resume"><h1>${c.name}</h1><p>${c.role}</p><address>${email} · ${phone} · ${socials.LinkedIn}</address><div class="actions">${button("Print / Save as PDF", "", "secondary", "printer", 'id="print"')}${button("Email me", mail, "ghost", "arrow-up-right")}</div>
${list(Object.entries(cv), ([heading, items]) => `<section><h2>${heading}</h2>${Array.isArray(items[0]) ? list(items, ([org, role, date, body]) => `<div><h3>${org}</h3>${role}<small>${date}</small>${body ? `<p>${body}</p>` : ""}</div>`) : tags(items)}</section>`)}</article>`;
}
function details({ id, items, link }) {
  let result = attribution[id] || "";
  if (id === "journey")
    result = `<ol>${list(items, (t) => `<li>${t}</li>`)}</ol>`;
  if (["cinema", "music"].includes(id)) {
    const music = id === "music";
    result = `<div class="covers">${list(items, (item, i) => {
      const img = `<img loading="lazy" width="180" height="${music ? 180 : 270}" src="${music ? "album" : "film"}${i}.webp" alt="">`;
      return music
        ? `<a href="${esc(albums[i].url)}">${img}${item}<small>${esc(albums[i].artist)}</small></a>`
        : `<div>${img}${item}</div>`;
    })}</div>`;
  }
  if (["cinema", "chess"].includes(id))
    result += `<p class="stat">${esc(activity(id))}</p>`;
  return (
    result +
    (link && profiles[id]
      ? button(
          link,
          profiles[id],
          id === "music" ? "ghost" : "secondary",
          "arrow-up-right",
        )
      : "")
  );
}
function topicCover({ id, artwork }) {
  if (!artwork) return illustration(id);
  const [width, height] = artwork;
  return `<img class="topic-cover" src="about-${id}.avif" width="${width}" height="${height}" loading="lazy" decoding="async" alt="">`;
}

export function about() {
  return `<h1>${c.about}</h1><p>${c.stage}</p><div class="topics"><div class="tiles">${list(topics, (t) => `<a href="#${t.id}" class="${t.id}" aria-controls="${t.id}"><span class="picture">${topicCover(t)}</span><span>${t.name}${icon("arrows-maximize")}</span></a>`)}</div>
${tool("Minimize topic", "arrows-minimize", "", 'id="close"')}
${list(topics, (t) => `<article tabindex="-1" id="${t.id}" class="panel ${t.id}"><div class="picture">${illustration(t.id, true)}</div><div><h2>${t.title}</h2>${list(t.body.split("\n"), (p) => `<p>${p}</p>`)}</div><div class="extra">${details(t)}</div></article>`)}</div>`;
}
export function preview() {
  return `<h1>Components</h1>${list(["small", "", "large"], (size) => `<div class="actions">${list(["primary", "secondary", "accent", "ghost"], (kind) => button(kind, "", kind + " " + size, "arrow-up-right"))}${button("", "", "ghost only " + size, "sun", 'aria-label="Sun"')}</div>`)}<div class="actions">${button("Disabled", "", "", "", "disabled")}${button("Loading", "", "", "loader", 'disabled aria-busy="true"')}<span class="badge">Neutral</span><span class="badge blue">Blue</span></div>${tags(projects[0].tags)}${semanticReview()}<hr>${work(true)}`;
}

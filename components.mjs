import { picker } from "./picker.mjs";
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

} from "./content.mjs";
import { art, chair, illustration } from "./art.mjs";
import { editorial, landscape } from "./editorial.mjs";
import { activity } from "./activity.mjs";
import tracks from "./albums.json" with { type: "json" };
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
    `<article class="project"><div class="row"><div><small>${p.name} · ${p.year}</small><${home ? "h3" : "h2"} class="project-title">${p.title}${badges(p)}</${home ? "h3" : "h2"}></div>${button("Explore", projectId(p) + ".html", "secondary", "arrow-up-right", `aria-label="Explore ${p.name}"`)}</div><div class="inside"><div><${home ? "h4" : "h3"}>${p.intro}</${home ? "h4" : "h3"}><p>${p.description}</p>${tags(p.tags)}</div>${art(p)}</div></article>`,
)}</section>`;
}
function badges(p, includeNda = true) {
  const nda = includeNda && p.nda ? `<span class="nda">${icon("lock")}NDA</span>` : "";
  const status = p.status ? `<span class="badge warning">${esc(p.status)}</span>` : "";
  return nda || status ? ` <span class="statuses">${nda}${status}</span>` : "";
}

function relatedCard(p) {
  return `<a class="related-card" href="${projectId(p)}.html">
    <div class="related-cover">${art(p)}</div>
    <h3 class="related-title">${p.name}${badges(p)}</h3><p>${p.title}</p>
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
function projectSummary({ summary: items, summaryLead, summaryHeadlines }) {
  const title = "Short on time?";
  const intro = "Here's the short version of what I worked on, how I approached it, and what came out of it.";
  const end = "If you'd like to know more, here's the full story.";
  const labels = ["The challenge", "My contribution", "The solution", "The outcome"];
  const icons = ["target", "user", "layout", "flag"];
  const words = [title, summaryLead, ...summaryHeadlines, intro, ...labels, ...items, end].join(" ").split(/\s+/).length;
  return `<details class="brief" open>
    <summary><strong>${title}</strong><span>${icon("clock")}${Math.ceil(words / 200)} min read</span>${icon("chevron-down")}</summary>
    <div><h2 class="brief-lead">${esc(summaryLead)}</h2><p>${intro}</p>
    <div class="brief-grid">${list(items, (item,i) => `<div><b>${icon(icons[i])}${labels[i]}</b><h3>${esc(summaryHeadlines[i])}</h3><p>${esc(item)}</p></div>`)}</div>
    <div class="brief-end"><p>${end}</p>${button("Continue reading", "#story", "secondary", "arrow-down")}</div></div>
  </details>`;
}

function caseStudyHeader(p) {
  const { Role, Team, Timeline, Focus, "Project type": type, Platforms } = p.metadata;
  const fields = { Year: p.year, Role, Team, Timeline, Focus: [Focus, type, Platforms].filter(Boolean).join(" · ") };
  return `<div class="case-header">
    ${tool("Back to projects", "arrow-left", "projects.html", 'id="back"')}
    <h1><span>${esc(p.name)}</span>: ${esc(p.title)}</h1>
    <p>${p.studyIntro ?? (p.visual === "relooq" ? p.description : p.intro)}</p>
    <dl>${list(Object.entries(fields), ([label,value]) => `<div><dt>${label}</dt><dd>${esc(value)}</dd></div>`)}</dl>
    ${p.nda ? disclosure() : ""}${projectSummary(p)}
  </div>`;
}

export function study(p) {
  const id = projectId(p);
  return `<article class="study ${id}">${caseStudyHeader(p)}
    ${p.sections.length ? sections(p.sections).replace(">", ' id="story" tabindex="-1">') : `<p>${c.progress}</p>`}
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
export function completedYears(date = new Date()) {
  const [year, month] = c.careerStart.split("-").map(Number);
  return date.getUTCFullYear() - year - Number(date.getUTCMonth() + 1 < month);
}

export function home() {
  return `<section class="hero"><img fetchpriority="high" src="portrait.jpg" width="640" height="640" alt="${c.name}"><div><div class="hello"><span>${c.hello}</span> <span class="role-badges"><span class="badge">${c.role}</span><span class="badge">${completedYears()}+ years</span></span></div><h1>${c.headline}</h1><p>${c.intro}</p><div class="actions">${button("View projects", "#work", "large", "arrow-down-right")}${button("Download CV", c.pdf, "secondary large", "download", "download")}</div></div></section>
<section class="thinking"><h2>${c.philosophy}</h2><p>${c.example}</p><div class="demo">${picker("Chair design", chairs.map(([name]) => name))}<div aria-live="polite">${list(chairs, ([name, title, body, end], i) => `<article><div>${chair(i)}</div><div><h3>${title}</h3><p>${body}</p><strong>${end}</strong></div></article>`)}</div></div><h3>${c.closing}</h3><p>${c.why}</p></section>${work(true)}`;
}
export function resume() {
  return `<article class="resume"><h1>${c.name}</h1><p>${c.role}</p><address>${email} · ${phone} · ${socials.LinkedIn}</address><div class="actions">${button("Print / Save as PDF", "", "secondary", "printer", 'id="print"')}${button("Email me", mail, "ghost", "arrow-up-right")}</div>
${list(Object.entries(cv), ([heading, items]) => `<section><h2>${heading}</h2>${Array.isArray(items[0]) ? list(items, ([org, role, date, body]) => `<div><h3>${org}</h3>${role}<small>${date}</small>${body ? `<p>${body}</p>` : ""}</div>`) : tags(items)}</section>`)}</article>`;
}
function topicCover({ id, artwork }) {
  if (!artwork) return illustration(id);
  const [width, height] = artwork;
  return `<img class="topic-cover" src="about-${id}.avif" width="${width}" height="${height}" loading="lazy" decoding="async" alt="">`;
}

function profile({ id, link, play }) {
  const platform = { music: "Spotify", chess: "Chess.com", cinema: "Letterboxd" }[id];
  return `<aside class="profile" aria-label="${platform} profile">
    <img src="pic.webp" alt="" width="560" height="560" loading="lazy">
    <strong>${c.name}</strong><small>${id === "cinema" ? "ahmadmahook" : platform}</small>
    ${id === "chess" ? `<p>${esc(activity()).replace(" \u00b7 ", "<br>")}</p>` : ""}
    ${button(link, profiles[id], "platform", "arrow-up-right")}
    ${play ? button("Play a game", play, "secondary", "arrow-up-right") : ""}
  </aside>`;
}

function collection() {
  return `<section class="repeat"><svg width="0" height="0" style="position:absolute" aria-hidden="true">${icon("arrow-up-right").replace("<svg ", '<symbol id="outward" ').replace("</svg>", "</symbol>")}</svg><h3>On repeat.</h3>${list(tracks, ({ id, title, artist }) =>
    `<a href="https://open.spotify.com/track/${id}">
      <span class="album"><img loading="lazy" width="112" height="112" src="track-${id}.webp" alt=""></span>
      <span>${esc(title)}<small>${esc(artist)}</small></span><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#outward"/></svg>
    </a>`
  ) || "<p>No tracks available.</p>"}</section>`;
}

function gambit() {
  const files = [..."abcdefgh"];
  const back = ["rook", "knight", "bishop", "queen", "king", "bishop", "knight", "rook"];
  const pieces = list([8, 7, 2, 1], rank => list(files, (file, i) => {
    const piece = rank === 1 || rank === 8 ? back[i] : "pawn";
    return `<svg id="${file}${rank}" class="${rank > 4 ? "black" : "white"}" style="grid-area:${9-rank}/${i+1}" viewBox="0 0 24 24"><use href="pieces.svg#${piece}"/></svg>`;
  }));
  return `<section class="gambit" aria-label="Queen's Gambit">
    <h3>Queen's Gambit</h3><p>1. d4 d5 2. c4</p>
    <div class="board" aria-hidden="true">${pieces}
      ${list(files, (file,i) => `<span style="grid-area:8/${i+1}">${file}</span><b style="grid-area:${i+1}/1">${8-i}</b>`)}
    </div>
    <div class="moves" hidden>${tool("Reset position","rotate-2")}${tool("Previous move","chevron-left")}<output>Starting position</output>${tool("Next move","chevron-right")}</div>
  </section>`;
}

function panel(t) {
  const heading = `<h2 id="${t.id}-title">${topicCover(t)}${t.title}</h2>`;
  const copy = heading + list(t.body.split("\n"), p => `<p>${p}</p>`);
  const social = ["music", "chess"].includes(t.id);
  const intro = `<div class="essay">${copy}</div>`;
  const body = social
    ? `<div>${copy}${t.id === "music" ? collection() : gambit()}</div>${profile(t)}`
    : (t.id === "cinema" ? `<div class="screen">${intro}${profile(t)}</div>` : intro) +
      (t.id === "nature" ? landscape : "") + editorial[t.id](t);
  return `<article tabindex="-1" aria-labelledby="${t.id}-title" id="${t.id}" class="panel ${t.id}">${body}</article>`;
}

export function about() {
  return `<h1>${c.about}</h1><p>${c.stage}</p><div class="topics"><div class="tiles">${list(topics, (t) => `<a href="#${t.id}" class="${t.id}" aria-controls="${t.id}"><span class="picture">${topicCover(t)}</span><span>${t.name}${icon("arrows-maximize")}</span></a>`)}</div>
${tool("Minimize topic", "arrows-minimize", "", 'id="close"')}
${list(topics, panel)}</div>`;
}
export function preview() {
  return `<h1>Components</h1>${list(["small", "", "large"], (size) => `<div class="actions">${list(["primary", "secondary", "accent", "ghost"], (kind) => button(kind, "", kind + " " + size, "arrow-up-right"))}${button("", "", "ghost only " + size, "sun", 'aria-label="Sun"')}</div>`)}<div class="actions">${button("Disabled", "", "", "", "disabled")}${button("Loading", "", "", "loader", 'disabled aria-busy="true"')}<span class="badge">Neutral</span><span class="badge blue">Blue</span></div>${tags(projects[0].tags)}${semanticReview()}<hr>${work(true)}`;
}

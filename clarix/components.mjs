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
function section(data, content = "", kind = "", before = "") {
  return `<section class="cx-block${kind ? " " + kind : ""}">
    <h2><span>${esc(data.label)}</span><small>${esc(data.caption)}</small></h2>
    <h3>${esc(data.title).replace("50%", "<em>50%</em>")}</h3>
    ${before}${data.body ? para(data.body) : ""}${content}</section>`;
}
const chart = (visual) => {
  if (!visual) return "";
  if (visual.endsWith("%"))
    return `<b class="cx-ring" style="--amount:${visual}">${visual}</b>`;
  if (visual.includes("→")) return `<div class="cx-flow">${visual}</div>`;
  return image(
    visual,
    "Survey responses comparing leadership, work hours, workload, wellness, counseling, training and other support.",
  );
};
function evidence({ title, labels, cards }) {
  return `<section class="cx-block"><h2 class="cx-title">${title}</h2>
    <div class="cx-evidence">${list(
      cards,
      (item) => `<article class="cx-card">
      <div class="cx-summary"><h3>${esc(item.title)}</h3>${para(item.summary)}</div>
      ${item.survey ? `<h4>${labels[0]}</h4>${item.visual.includes("→") ? para(item.survey) + chart(item.visual) : chart(item.visual) + para(item.survey)}` : ""}
      <h4 class="cx-focus">${labels[1]}</h4>${para(item.focus)}
      ${list(item.quotes, (q) => `<blockquote>${esc(q)}</blockquote>`)}
      <h4 class="cx-desk">${labels[2]}</h4>${para(item.desk)}
      <small>${item.frequency}</small></article>`,
    )}</div></section>`;
}
function profile(person) {
  return `<article class="cx-card"><div><div class="cx-badges">${list(person.tags, (t) => `<span>${t}</span>`)}</div>
    ${para(person.bio)}<blockquote>${person.quote}</blockquote></div>
    <div>${image(person.name.toLowerCase())}<h4>${person.name}</h4>${person.subtitle}</div></article>`;
}
function timeline(journey) {
  return `<div class="cx-context">${image("junior")}${journey.context}</div>
    <div class="cx-journey">${list(
      journey.stages,
      (stage, i) => `<article style="--stage:${i + 1}">
      <h4>${stage.title}</h4><ul>${list(stage.steps, (s) => `<li>${esc(s)}</li>`)}</ul>
      <div>${image("face" + i)}${esc(stage.mood)}</div></article>`,
    )}
      ${image("curve", "Engagement drops through growth stagnation and picks up at career reevaluation.")}
      <strong>${journey.opportunity}</strong></div>`;
}
function matrix(ideas) {
  return `<a class="cx-matrix" href="clarix-matrix.webp" aria-label="View full-size impact and effort matrix">${image("matrix", "Impact versus effort for the 18 shortlisted concepts")}</a>
    <details><summary>${ideas.axes.join(" × ")} · Read all concepts</summary>
    <div class="cx-pairs">${list(ideas.items, ([title, body, star]) => `<article class="cx-card"><h4>${esc(title)}${star ? ' <span aria-label="Starred">★</span>' : ""}</h4>${para(body)}</article>`)}</div></details>`;
}
export function renderClariX(c, tool) {
  const {
    intro,
    discovery,
    competition,
    survey,
    focus,
    people,
    journey,
    story,
    ideas,
    design,
  } = c;
  return `<div class="cx">
    ${section(intro, `<h3>${intro.scope}</h3>${para(intro.team)}`)}
    ${section(
      discovery,
      `<div class="cx-stats">${list(discovery.stats, ([text, ...tags], i) => `<figure>${image("stat" + i)}<figcaption>${text}</figcaption>${list(tags, (t) => `<span>${t}</span>`)}</figure>`)}</div>
      <blockquote class="cx-question">${discovery.question}</blockquote>`,
      "",
      `<div class="cx-source">${discovery.source}<div role="img" aria-label="Medium, Twitter, LinkedIn, Reddit, OECD, WHO, ILO and other research sources">${Array.from({ length: 8 }, (_, i) => image("avatar" + i)).join("")}</div></div>`,
    )}
    ${section(
      competition,
      `<div class="cx-apps">${list(["Lyra", "Headspace", "", "", "", "Calm", ""], (name, i) => image("app" + i, name))}</div>
      <div class="cx-pairs">${list(competition.points, ([title, body]) => `<article class="cx-card"><h4>${esc(title)}</h4>${para(body)}</article>`)}</div>`,
    )}
    ${section(survey, `<div class="cx-results">${list(survey.responses, (text, i) => `<figure>${image("survey" + i)}<figcaption>${text}${i === 3 ? "<br><br>" + survey.additional : ""}</figcaption></figure>`)}</div>`)}
    ${section(focus, image("focus", "Participants in the rescheduled online focus group"), "cx-session")}
    ${evidence(c.evidence)}
    ${section(people, `<div class="cx-office">${image("office", "Sara and Alex at their workstations in a shared office.")}</div><div class="cx-pairs cx-profiles">${list(people.profiles, profile)}</div>`)}
    ${section(journey, timeline(journey))}
    ${section(story, `<div class="cx-scenes">${list(story.panels, (parts, i) => `<figure>${image("story" + i, ["Urgent messages before getting out of bed", "Morning meeting", "Worries about deadlines and release issues", "A last-minute request interrupts focused work", "A friend offers reassurance"][i])}<figcaption>${list(parts, (part, j) => (j % 2 ? `<strong>${esc(part)}</strong>` : esc(part)))}</figcaption></figure>`)}</div>`)}
    ${section(ideas, matrix(ideas))}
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

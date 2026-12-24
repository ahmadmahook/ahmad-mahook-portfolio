import { picker } from "./picker.mjs";
import credits from "./photography.json" with { type: "json" };
import { attribution, profiles } from "./content.mjs";

const plants = {
  cypress: "Persian cypress",
  plane: "Oriental plane tree (Chenar)",
  willow: "Weeping willow",
  pomegranate: "Pomegranate",
  jasmine: "Jasmine",
  rose: "Damask rose",
  narcissus: "Narcissus",
};
const rugs = {
  seley: "The Seley Carpet, Iran",
  pattern: "Floral motifs around the central medallion",
  knots: "Knotted wool and warp threads in Mahan",
  weaver: "A weaver following a pattern in Isfahan",
};
const img = (src, alt = "", w = 600, h = w) =>
  `<img loading="lazy" decoding="async" src="${src}" width="${w}" height="${h}" alt="${alt}">`;
const photos = set => `<div class="photos">${Object.entries(set).map(([id,label]) =>
  `<a href="${id}.webp">${img(id+"-small.avif",label)}<span aria-hidden="true">${label}</span></a>`
).join("")}</div>`;
function sources(set, extra = "") {
  return `<details class="credits"><summary>Photography credits</summary><small>Resized and cropped for this page.</small>${Object.entries(set).map(([key,title]) => {
    const [url,author,license,terms] = credits[key];
    return `<small><a href="${url}">${title}</a> · ${author} · <a href="${terms}">${license}</a></small>`;
  }).join("")}${extra}</details>`;
}
const drawing = (view, paths) => `<svg aria-hidden="true" viewBox="${view}" fill="none" stroke="currentColor">${paths}</svg>`;

function design(t) {
  const files = ["about-design.avif","lever.webp","pencil.webp","lamp.webp"];
  return `<h3>Beautifully ordinary things.</h3><div class="ordinary">${t.items.map(([label,desc],i) =>
    `<figure>${img(files[i])}<figcaption>${label}<small>${desc}</small></figcaption></figure>`).join("")}</div>
    <section class="study-cup"><h3>What you notice. What you don't.</h3>
    <p>You pick it up, drink your tea and put it down.</p>
    <div class="porcelain">${img(files[0],"Ivory ceramic cup")}
    <details><summary class="btn secondary"><span>Look a little closer</span><span>Hide details</span></summary>
    <div class="notes">${drawing("0 0 600 320",'<path pathLength="1" d="M248 83L194 54H140"/><path pathLength="1" d="M350 129L400 75H455"/><path pathLength="1" d="M238 170L184 222H138"/><path pathLength="1" d="M337 252L403 270H455"/>')}
    <div>The rim<small>Comfort when drinking.</small></div><div>The material<small>Texture and warmth.</small></div>
    <div>The proportions<small>Ease of holding.</small></div><div>The base<small>Stability on a surface.</small></div></div></details></div></section>`;
}
function journey(t) {
  return `<ol class="pathway">${t.items.map(([period,label,body],i) => {
    const [art, w, h] = [
      ["journey-sprout.avif",243,310],
      ["journey-airplane.avif",350,220],
      ["medals.webp",756,252],
      ["journey-scales.avif",350,308],
      ["journey-sketchbook.avif",350,252],
      ["about-design.avif",480,480],
      ["journey-road.avif",350,218],
    ][i];
    return `<li><div><small>${period}</small><h3>${label}</h3><p>${body}</p></div>${img(art,"",w,h)}</li>`;
  }).join("")}</ol>`;
}
function sports(t) {
  const track = drawing("0 0 500 260",Array.from({length:7},(_,i)=>
    `<rect x="${10+i*8}" y="${10+i*8}" width="${480-i*16}" height="${240-i*16}" rx="${120-i*8}"/>`).join("")+
    '<path d="M365 10V58M365 202V250M346 10V58"/><circle cx="365" cy="230" r="7" fill="currentColor"/>');
  return `<section class="race"><div>${track}<strong>800 m · 1500 m</strong></div>
    <div>${img("medals.webp","Illustration of one gold and three silver medals",756,252)}
    <h3>1 gold · 3 silver</h3><small>National junior competitions<br>2015–2016</small></div></section>
    <section class="football"><div><h3>${img("chelsea.webp","Chelsea FC",44)}Blue since seven.</h3>
    ${t.football.map(p=>`<p>${p}</p>`).join("")}</div>
    <figure>${img("drogba-small.webp","Didier Drogba carrying the Champions League trophy",450,614)}
    <figcaption>Didier Drogba, 2012</figcaption></figure></section>${sources({drogba:"Didier Drogba"})}`;
}
function cinema(t) {
  return `<h3>Four films I always come back to.</h3><div class="posters">${t.items.map(([name,director,year,slug],i)=>
    `<a href="https://letterboxd.com/film/${slug}/">${img("film"+i+".webp","",240,360)}${name}<small>${director}<br>${year}</small></a>`).join("")}</div>`;
}
function mahook(t) {
  return `<figure class="terrain"><div role="img" aria-label="Topography around Mahook in South Khorasan, Iran. The central marker is at approximately 1,970 metres above sea level."></div>
    <figcaption>33.178444° N · 59.375917° E <a href="${profiles.mahook}">${t.link} ↗</a></figcaption></figure>
    <small>20 m contours · <a href="https://github.com/tilezen/joerd/blob/master/docs/attribution.md">Mapzen terrain</a> · SRTM and GMTED2010 courtesy of the U.S. Geological Survey</small>`;
}
function nature() {
  return `<section class="ideas"><h3>Where do ideas come from?</h3>
    ${picker("Inspiration", ["Looking at design", "Being in nature"])}
    <p>I can usually trace the origins of an idea.</p><p>The idea arrives, but I cannot always explain how it found me.</p>
    <div class="canvas" aria-hidden="true">
      <div class="ordered">
        ${drawing("0 0 600 320", `<g stroke="var(--text)" stroke-width="2">
          <path opacity=".4" d="M163 56C277 56 220 160 343 160M163 160H343M163 264C277 264 220 160 343 160"/>
          <g fill="var(--raised)" stroke="var(--rule)"><rect x="22" y="18" width="141" height="76" rx="12"/><rect x="22" y="122" width="141" height="76" rx="12"/><rect x="22" y="226" width="141" height="76" rx="12"/><rect x="343" y="59" width="234" height="202" rx="20"/></g>
          <g opacity=".55" stroke-width="7" stroke-linecap="round"><path d="M80 49H139M80 64H112M411 96H525M411 111H467"/><path opacity=".5" d="M45 161H139M370 165H548"/></g>
          <g fill="var(--text)" fill-opacity=".55" stroke="none"><circle cx="54" cy="56" r="15"/><circle fill="var(--blue-500)" fill-opacity=".8" cx="383" cy="103" r="15"/><rect x="43" y="249" width="99" height="30" rx="15"/><rect fill="var(--blue-500)" fill-opacity=".8" x="369" y="199" width="182" height="36" rx="18"/></g>
          <g fill="var(--raised)"><circle cx="104" cy="161" r="10"/><circle cx="482" cy="165" r="10"/></g>
          <path stroke="white" stroke-width="4" stroke-linecap="round" d="M74 264H111M431 217H489"/>
        </g>`)}
      </div>
      <div class="organic">${img("forest.webp","Autumn in the Hyrcanian forest",1000,689)}<i>✦</i><i>✦</i><i>✦</i></div>
    </div>
  </section>
    <h3>Things I could look at for hours.</h3>${photos(plants)}
    <p class="garden">One day, I'd love to have a garden of my own.</p>
    ${sources({...plants,hills:"Tuscan hills",forest:"Hyrcanian forest"},attribution.nature)}`;
}
function collection([name, text, pictures, links = [], features = []]) {
  const reference = ([title, href]) => `<a href="${href}">${title} ↗</a>`;
  return `<section class="collection"><h3>${name}</h3>
    ${name === "Visual storytelling" ? "<h4>Film posters</h4>" : ""}
    <p>${text}</p>
    ${pictures.length ? `<div class="art-strip" tabindex="0" role="group" aria-label="${name}">${pictures.map(([file, label, title, source]) =>
      `<figure>${img(file+".webp",title || label,240,240)}<figcaption>${source ? reference([label,source]) : label}${title ? "<br>"+title : ""}</figcaption></figure>`).join("")}</div>` : ""}
    ${links.length ? `<div class="art-sources">${links.map(reference).join("")}</div>` : ""}
    ${features.length ? `<div class="art-features">${features.map(([heading, copy, title, url]) =>
      `<div><h4>${heading}</h4><p>${copy}</p>${reference([title,url])}</div>`).join("")}</div>` : ""}
  </section>`;
}
export const editorial = {
  design, journey, sports, cinema, nature, mahook,
  carpet: t => t.groups.map(collection).join("") + photos(rugs) + `<a href="${profiles.carpet}">${t.link} ↗</a>` +
    sources({weaver:rugs.weaver,knots:rugs.knots},"<small>Photographs from my collection · photographers unidentified. Hopper and Parrish · Cleveland Museum of Art, CC0.</small><small>The Seley Carpet and detail · The Metropolitan Museum of Art, public domain.</small>"),
};
export const landscape = img("hills.avif","A solitary cypress on the rolling hills of Tuscany",1400,636);

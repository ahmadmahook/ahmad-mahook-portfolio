import fs from "node:fs";
import { renderShare, metadata } from "./share.mjs";
import { site, copy as c, nav, projects, extraSections } from "./content.mjs";
import {
  header,
  footer,
  home,
  study,
  related,
  resume,
  about,
  preview,
  work,
  button,
  sections,
} from "./components.mjs";
const base = (process.env.SITE_URL || site).replace(/\/?$/, "/");
const write = (name, data) => fs.writeFileSync("dist/" + name, data);
fs.mkdirSync("dist", { recursive: true });
for (const file of fs.readdirSync("dist")) fs.unlinkSync("dist/" + file);
fs.cpSync("public", "dist", { recursive: true });
for (const file of ["style.css", "about.css", "editorial.css", "lightbox.css"])
  write(file, fs.readFileSync("public/" + file, "utf8").replace(/^[ \t]+|(?<=[;{])\s+|\s+(?=})/gm, ""));
for (const file of ["app.js", "about.js", "chairs.js", "details.js"])
  write(file, fs.readFileSync("public/" + file, "utf8").replace(/^ +/gm, ""));
write("details.css", ["public/brief.css","public/details.css"].map(file => fs.readFileSync(file,"utf8")).join("\n"));
write("clarix.css", fs.readFileSync("public/brief.css", "utf8") + "\n" + fs.readFileSync("clarix/style.css", "utf8"));
for (const name of fs.readdirSync("clarix/assets"))
  fs.copyFileSync("clarix/assets/" + name, "dist/clarix-" + name);
for (const name of fs.readdirSync("relooq/assets"))
  fs.copyFileSync("relooq/assets/" + name, "dist/rq-" + name);
write("assembly.css", ["public/brief.css", "public/project-identities.css", "assembly/style.css", "assembly/components.css"]
  .map(file => fs.readFileSync(file, "utf8")).join("\n"));
write("relooq.css", ["public/brief.css", "public/project-identities.css", "relooq/style.css", "relooq/showcase.css"]
  .map(file => fs.readFileSync(file, "utf8")).join("\n"));
fs.cpSync("assembly/assets", "dist", { recursive:true });
write("assembly.js", fs.readFileSync("assembly/components.js","utf8").replace(/^ +/gm, ""));
write("assembly-viewer.js", ["public/lightbox.js","public/gallery.js"].map(file => fs.readFileSync(file,"utf8")).join("\n"));
fs.copyFileSync("relooq/showcase.js", "dist/relooq.js");
const assets = {
  "inter.woff2":
    "@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
};
for (const weight of [400, 500, 600])
  assets["mono" + weight + ".woff2"] =
    `@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-${weight}-normal.woff2`;
for (const [file, source] of Object.entries(assets))
  fs.copyFileSync("node_modules/" + source, "dist/" + file);
for (const pkg of [
  "@fontsource-variable/inter",
  "@fontsource/ibm-plex-mono",
  "@tabler/icons",
  "@carbon/icons",
])
  fs.copyFileSync(
    "node_modules/" + pkg + "/LICENSE",
    "dist/" + (pkg === "@carbon/icons" ? "carbon-icons" : pkg.split("/")[1]) + "-license.txt",
  );
write(
  "mark.svg",
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" rx="12" fill="#171717"/><text x="5" y="33" font-family="Arial,sans-serif" font-weight="700" font-size="33" fill="white">${c.logo}</text></svg>`,
);
const pieces = ["pawn", "rook", "knight", "bishop", "queen", "king"].map(piece => {
  const name = piece === "pawn" ? "chess" : "chess-" + piece;
  const svg = fs.readFileSync("node_modules/@tabler/icons/icons/filled/" + name + ".svg", "utf8");
  return svg.replace(/<svg[^>]*>/, '<symbol id="' + piece + '" viewBox="0 0 24 24">').replace("</svg>", "</symbol>");
});
write("pieces.svg", '<svg xmlns="http://www.w3.org/2000/svg">' + pieces.join("") + '</svg>');
const previews = await renderShare();
const pages = {
  index: [c.role, c.intro, home()],
  projects: [nav.projects, c.projects, work()],
  about: [nav.about, c.stage, about()],
  cv: [
    nav.cv,
    c.name + " · " + c.role + " — Experience, education and skills.",
    resume(),
  ],
  components: ["Components", "Portfolio design system.", preview()],
  404: [
    "Page not found",
    "Return to the portfolio.",
    "<h1>Page not found.</h1>" + button("Home", "./"),
  ],
};
for (const p of projects) pages[p.id || p.visual] = [
  p.metaTitle || p.name + " — " + p.title + " · " + c.role,
  p.metaDescription || p.summaryLead,
  study(p),
];
const urls = [];
for (const [id, [label, desc, body]] of Object.entries(pages)) {
  const project = projects.find((p) => (p.id || p.visual) === id);
  const url = base + (id === "index" ? "" : id + ".html"),
    title = c.name + " — " + label;
  const hide = ["404", "components"].includes(id);
  const { file, alt } = project ? previews[id] : previews[id] ?? previews.index;
  if (!hide) urls.push(url);
  write(
    id + ".html",
    `<!doctype html><html lang="en" id="top"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">${id === "404" ? `<base href="${base}">` : ""}
<title>${title}</title><meta name="description" content="${desc.replaceAll("&", "&amp;").replaceAll('"', "&quot;")}">${hide ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
${metadata({ title, description: id === "index" ? c.shareDescription : desc, url, image: base + file, alt })}
<link rel="icon" href="mark.svg"><script>
const root = document.documentElement, system = matchMedia("(prefers-color-scheme:dark)");
root.classList.add("js");
function syncTheme(t) {
  if (!t) try { t = localStorage.theme } catch {}
  root.dataset.theme = /^(dark|light)$/.test(t) ? t : system.matches ? "dark" : "light";
}
syncTheme();
</script>
<link rel="preload" href="inter.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="mono500.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="style.css">${project?.stylesheet ? `<link rel="stylesheet" href="${project.stylesheet}">` : ""}${id === "assembly" ? '<link rel="stylesheet" href="lightbox.css"><link rel="stylesheet" href="gallery.css">' : project?.galleries || id === "relooq" || id === "about" ? '<link rel="stylesheet" href="lightbox.css"><script defer src="lightbox.js"></script>' : ""}${project?.galleries && id !== "assembly" ? '<link rel="stylesheet" href="gallery.css"><script defer src="gallery.js"></script>' : ""}${body.includes('class="comparison"') ? '<link rel="stylesheet" href="comparison.css"><script defer src="comparison.js"></script>' : ""}${id === "relooq" ? '<script defer src="relooq.js"></script>' : ""}<script defer src="app.js"></script>${id === "details" ? '<script defer src="details.js"></script>' : ""}${id === "assembly" ? '<script defer src="assembly.js"></script>' : ""}${id === "about" ? '<link rel="stylesheet" href="about.css"><link rel="stylesheet" href="editorial.css"><script defer src="about.js"></script>' : ""}${["index","about"].includes(id) ? '<script defer src="chairs.js"></script>' : ""}</head><body>${header(project ? "projects" : id)}<main id="main" class="${id}">${body}${project ? related(project) : sections(extraSections[id] || [])}</main>${footer}</body></html>`.replace(/<a\b(?![^>]*\btarget=)([^>]*?\bhref=["']https?:\/\/)/gi, '<a target="_blank" rel="noopener noreferrer"$1'),
  );
}
write(
  "sitemap.xml",
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map((url) => `<url><loc>${url}</loc></url>`).join("")}</urlset>`,
);
write(
  "robots.txt",
  "User-agent: *\nAllow: /\nSitemap: " + base + "sitemap.xml\n",
);

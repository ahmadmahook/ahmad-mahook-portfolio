import fs from "node:fs";
import sharp from "sharp";
import { site, copy as c, nav, projects, extraSections } from "./content.mjs";
import {
  header,
  footer,
  home,
  study,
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
])
  fs.copyFileSync(
    "node_modules/" + pkg + "/LICENSE",
    "dist/" + pkg.split("/")[1] + "-license.txt",
  );
write(
  "mark.svg",
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" rx="12" fill="#171717"/><text x="5" y="33" font-family="Arial,sans-serif" font-weight="700" font-size="33" fill="white">${c.logo}</text></svg>`,
);
await sharp("public/portrait.jpg")
  .resize(630, 630)
  .extend({ right: 570, background: "#171717" })
  .composite([
    {
      input: Buffer.from(
        `<svg width="1200" height="630"><g fill="white" font-family="sans-serif"><text x="680" y="310" font-size="56">${c.name}</text><text x="680" y="370" font-size="36">${c.role}</text></g></svg>`,
      ),
    },
  ])
  .jpeg()
  .toFile("dist/share.jpg");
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
for (const p of projects) pages[p.id || p.visual] = [p.name, p.intro, study(p)];
const urls = [];
for (const [id, [label, desc, body]] of Object.entries(pages)) {
  const url = base + (id === "index" ? "" : id + ".html"),
    title = c.name + " — " + label;
  const hide = ["404", "components"].includes(id);
  if (!hide) urls.push(url);
  write(
    id + ".html",
    `<!doctype html><html lang="en" id="top"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">${id === "404" ? `<base href="${base}">` : ""}
<title>${title}</title><meta name="description" content="${desc}">${hide ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
<meta property="og:title" content="${title}"><meta property="og:type" content="website"><meta property="og:url" content="${url}"><meta property="og:description" content="${desc}"><meta property="og:image" content="${base}share.jpg">
<link rel="icon" href="mark.svg"><script>document.documentElement.classList.add("js");try{const t=localStorage.theme;if(t)document.documentElement.dataset.theme=t}catch{}</script>
<link rel="preload" href="inter.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="mono500.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="style.css"><script defer src="app.js"></script></head><body>${header(projects.some((p) => (p.id || p.visual) === id) ? "projects" : id)}<main id="main" class="${id}">${body}${sections(extraSections[id] || [])}</main>${footer}</body></html>`,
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

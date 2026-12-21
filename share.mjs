import { chromium } from "playwright-core";
import { createHash } from "node:crypto";
import fs from "node:fs";
import { copy, projects, nav } from "./content.mjs";
import { identity } from "./components.mjs";

const width = 1200,
  height = 630;
const asset = (file, type) =>
  `data:${type};base64,${fs.readFileSync("dist/" + file).toString("base64")}`;

// Render the site's own identity, portrait, type and theme offline.
export async function renderShare() {
  const css = fs
    .readFileSync("dist/style.css", "utf8")
    .replace(
      /url\(([-\w]+\.woff2)\)/g,
      (_, font) => `url(${asset(font, "font/woff2")})`,
    );
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    const page = await browser.newPage({
      viewport: { width, height },
      colorScheme: "light",
      reducedMotion: "reduce",
    });
    await page.setContent(`<!doctype html><html lang="en"><meta charset="utf-8"><style>
${css}
body{display:grid;grid-template-columns:490px 1fr;align-items:center;gap:64px;padding:70px}
img{border-radius:var(--radius)}
.identity{transform:scale(1.6);transform-origin:left center;margin:12px 0 56px}
h1{font-size:92px;line-height: .99;letter-spacing:-.055em;text-wrap:initial}
.badge{width:fit-content;margin-top:40px;font-size:22px;line-height:32px;padding:6px 16px}
</style><body><img width="490" height="490" src="${asset("portrait.jpg", "image/jpeg")}" alt=""><div>${identity}<h1>${copy.headline}</h1><span class="badge">${copy.role}</span></div></body></html>`);
    await page.evaluate(async () => {
      await document.fonts.ready;
      if (
        !document.fonts.check("500 92px Inter") ||
        !document.fonts.check("500 22px Plex") ||
        document.body.scrollHeight > 630 ||
        document.body.scrollWidth > 1200
      )
        throw Error("Check sharing template fonts or text fit");
    });
    const data = await page.screenshot({
      type: "jpeg",
      quality: 94,
      animations: "disabled",
    });
    const file = `share-${createHash("sha256").update(data).digest("hex").slice(0, 12)}.jpg`;
    fs.writeFileSync("dist/" + file, data);
    // Older social caches still request the original unversioned URL.
    fs.writeFileSync("dist/share.jpg", data);
    const previews = {
      index: { file, alt: `${copy.name}, ${copy.role}. ${copy.headline}` },
    };
    const cards = projects.map(p => p.cardArtwork);
    const objects = ["chess", "music", "cinema"].map(id => "about-" + id + ".avif");
    const layouts = [
      ["projects", nav.projects, cards, "Purple phone box, blue focus toggle and terracotta folder"],
      ["about", "About Me", objects, "Chess, music and cinema"],
      ["cv", copy.name, [], copy.role],
      ...projects.map(p => [p.visual, p.name, [p.cardArtwork], {
        clarix: "Blue focus toggle",
        relooq: "Terracotta folder",
        assembly: "Purple phone box",
      }[p.visual]]),
    ];
    for (const [id, title, images, caption] of layouts) {
      const art = images.map(src =>
        `<img src="${asset(src, "image/" + src.split(".").pop())}" alt="">`
      ).join("");
      await page.setContent(`<!doctype html><meta charset="utf-8"><style>
${css}
body{height:630px;display:grid;align-content:center;justify-items:center;gap:24px}
h1{font-size:68px;line-height:1.04;letter-spacing:-.05em;margin:0}
p{font:500 24px Plex;color:var(--text);margin:0}
figure{margin:0;display:flex;align-items:center;justify-content:center}
img{width:350px;height:290px;object-fit:contain}
img:only-child{width:540px;height:370px}
.cv h1{font-size:104px}
.cv p{font-size:32px}
</style><body class="${id}">${art ? "<figure>" + art + "</figure>" : ""}
<h1>${title}</h1><p>${art ? copy.name + " \u00b7 " : ""}${copy.role}</p></body>`);
      await page.evaluate(async () => {
        await document.fonts.ready;
        await Promise.all([...document.images].map(img => img.decode()));
      });
      const jpeg = await page.screenshot({ type: "jpeg", quality: 90 });
      const hash = createHash("sha256").update(jpeg).digest("hex").slice(0, 12);
      const filename = `share-${id}-${hash}.jpg`;
      fs.writeFileSync("dist/" + filename, jpeg);
      previews[id] = { file: filename, alt: title + " \u2014 " + caption };
    }
    return previews;
  } finally {
    await browser.close();
  }
}

export function metadata({ title, description, url, image, alt }) {
  const properties = {
    "og:title": title,
    "og:type": "website",
    "og:url": url,
    "og:description": description,
    "og:image": image,
    ...(image.startsWith("https:") && { "og:image:secure_url": image }),
    "og:image:width": width,
    "og:image:height": height,
    "og:image:type": "image/jpeg",
    "og:image:alt": alt,
    "twitter:card": "summary_large_image",
    "twitter:title": title,
    "twitter:description": description,
    "twitter:image": image,
    "twitter:image:alt": alt,
  };
  return Object.entries(properties)
    .map(
      ([key, value]) =>
        `<meta ${key.startsWith("og:") ? "property" : "name"}="${key}" content="${String(value).replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;")}">`,
    )
    .join("\n");
}

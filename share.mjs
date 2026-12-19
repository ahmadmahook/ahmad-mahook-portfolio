import { chromium } from "playwright-core";
import { createHash } from "node:crypto";
import fs from "node:fs";
import { copy } from "./content.mjs";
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
    return file;
  } finally {
    await browser.close();
  }
}

export function metadata({ title, description, url, image }) {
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
    "og:image:alt": `${copy.name}, ${copy.role}. ${copy.headline}`,
    "twitter:card": "summary_large_image",
    "twitter:title": title,
    "twitter:description": description,
    "twitter:image": image,
    "twitter:image:alt": `${copy.name}, ${copy.role}. ${copy.headline}`,
  };
  return Object.entries(properties)
    .map(
      ([key, value]) =>
        `<meta ${key.startsWith("og:") ? "property" : "name"}="${key}" content="${String(value).replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;")}">`,
    )
    .join("\n");
}

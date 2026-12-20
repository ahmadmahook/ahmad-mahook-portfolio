// Run node relooq/screens/render.mjs with Chrome installed to refresh the local WebP plates.
import fs from "node:fs";
import { chromium } from "playwright-core";
import sharp from "sharp";
import { themeTokens } from "../showcase.mjs";
import { screens } from "./views.mjs";

const css = fs.readFileSync(new URL("screens.css", import.meta.url), "utf8");
const font = (name, weight, path) =>
  `@font-face{font-family:${name};font-weight:${weight};src:url(data:font/woff2;base64,${fs.readFileSync("node_modules/" + path, "base64")})}`;
const fonts =
  font(
    "Inter",
    "100 900",
    "@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  ) +
  font(
    "Plex",
    500,
    "@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2",
  );
const browser = await chromium.launch({ channel: "chrome" });
fs.mkdirSync("relooq/assets", { recursive: true });
try {
  const page = await browser.newPage({
    viewport: { width: 1280, height: 800 },
    deviceScaleFactor: 1.5,
  });
  for (const [name, html] of Object.entries(screens)) {
    const old = name.startsWith("before");
    for (const theme of old ? ["light"] : ["light", "dark"]) {
      await page.setContent(
        `<!doctype html><html lang="en"><style>${fonts}${css}</style><body class="${old ? "legacy" : ""}" style="color-scheme:${theme};${themeTokens}">${html}</body></html>`,
      );
      await page.evaluate(() => document.fonts.ready);
      const overflow = await page.evaluate(() =>
        [
          ...document.querySelectorAll(
            "body,main,aside,article,section,nav,header",
          ),
        ]
          .filter(
            (e) =>
              e.scrollHeight > e.clientHeight + 1 ||
              e.scrollWidth > e.clientWidth + 1,
          )
          .map((e) => [
            e.className,
            e.scrollHeight,
            e.clientHeight,
            e.scrollWidth,
            e.clientWidth,
          ]),
      );
      if (overflow.length) console.warn(name, overflow);
      const save = (buffer, key) =>
        sharp(buffer)
          .webp({ lossless: true, effort: 5 })
          .toFile(
            `relooq/assets/${key}${theme === "dark" ? "-dark" : ""}.webp`,
          );
      const frame = await page.screenshot();
      await save(frame, name);
      if (["ra", "operator", "admin"].includes(name))
        await sharp(frame)
          .resize(640)
          .webp({ quality: 90, effort: 5 })
          .toFile(
            `relooq/assets/${name}-preview${theme === "dark" ? "-dark" : ""}.webp`,
          );
      if (name === "before-build" || name === "build") {
        const control = await page
          .locator(old ? ".panel button" : ".wide")
          .boundingBox();
        await save(
          await page.screenshot({
            clip: {
              x: old ? 956 : 0,
              y: control.y - (old ? 30 : 54),
              width: 292,
              height: 104,
            },
          }),
          old ? "before-add" : "add",
        );
      }
    }
  }
} finally {
  await browser.close();
}

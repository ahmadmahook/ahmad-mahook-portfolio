import { chromium } from "playwright-core";
import fs from "node:fs";
import assert from "node:assert/strict";
import lighthouse from "lighthouse";
import { server } from "./server.mjs";
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--remote-debugging-port=9228"],
});
const url = "http://127.0.0.1:4174/";
async function verifyRefinements(p) {
  await p.goto(url);
  for (let i = 0; i < 2; i++) {
    if (i) await p.reload();
    assert.equal(
      await p
        .locator(".hero")
        .evaluate(
          (el) =>
            el
              .getAnimations({ subtree: true })
              .filter((a) => a.animationName === "intro").length,
        ),
      6,
    );
  }
  await p.waitForTimeout(1400);
  const checkBar = async (floating) => {
    const result = await p.evaluate(() => {
      const rect = (s) => document.querySelector(s).getBoundingClientRect();
      const h = rect("header"),
        cta = rect(".tools .talk"),
        nav = rect("nav");
      return [
        h.height,
        Math.round((h.width / innerWidth) * 100),
        h.top,
        cta.height,
        Math.round(h.right - cta.right),
        cta.top - h.top,
        Math.round(Math.abs(nav.x + nav.width / 2 - innerWidth / 2)),
      ];
    });
    assert.deepEqual(result, [
      56,
      floating ? 92 : 100,
      floating ? 12 : 0,
      36,
      10,
      10,
      0,
    ]);
  };
  await checkBar(false);
  await p.evaluate(() => scrollTo({ top: 860, behavior: "instant" }));
  await p.waitForTimeout(850);
  await checkBar(true);
  await p.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
  await p.waitForTimeout(850);
  await checkBar(false);
  for (const name of ["Good", "Great", "Bad"]) {
    const b = p.getByRole("button", { name, exact: true });
    await b.focus();
    await p.keyboard.press("Space");
    assert.equal(await b.getAttribute("aria-pressed"), "true");
  }
  for (const card of await p.locator(".project").all()) {
    const art = card.locator(".art");
    await p.mouse.move(1, 1);
    await art.evaluate((el) =>
      el.scrollIntoView({ block: "center", behavior: "instant" }),
    );
    await p.waitForTimeout(1650);
    const position = () =>
      art.evaluate((el) => [
        getComputedStyle(el).translate,
        ...[...el.children].map((c) => getComputedStyle(c).transform),
      ]);
    const before = await position();
    assert.notEqual(before[2], "none");
    for (let i = 0; i < 3; i++) {
      await art.hover();
      await p.mouse.move(1, 1);
    }
    await p.waitForTimeout(580);
    assert.deepEqual(await position(), before);
  }
  await p.route("**/leaf.webp", (route) => route.abort());
  await p.goto(url + "about.html#nature");
  await p.waitForSelector("#nature img[hidden]", { state: "attached" });
  assert(await p.locator("#nature svg").isVisible());
}

const review = process.env.REVIEW;
const js =
  fs.statSync("dist/app.js").size +
  fs.readFileSync("dist/index.html", "utf8").match(/<script>(.*?)<\/script>/)[1]
    .length;
let worst = 0,
  shift = 0;
const errors = [];
try {
  for (const width of review
    ? [375, 768, 1440, 320, 390, 1024, 1280, 1920]
    : [375, 768, 1440])
    for (const colorScheme of ["light", "dark"]) {
      const p = await browser.newPage({
        viewport: { width, height: 900 },
        colorScheme,
        hasTouch: width < 1000,
      });
      p.on("pageerror", (e) => errors.push(String(e)));
      p.setDefaultTimeout(4500);
      await p.addInitScript(() => {
        window.cls = 0;
        new PerformanceObserver((l) =>
          l.getEntries().forEach((e) => {
            if (!e.hadRecentInput) window.cls += e.value;
          }),
        ).observe({ type: "layout-shift", buffered: true });
      });
      for (const file of fs
        .readdirSync("dist")
        .filter((f) => f.endsWith(".html"))
        .sort((a, b) =>
          a === "index.html" ? -1 : b === "index.html" ? 1 : 0,
        )) {
        await p.goto(url + file);
        await p.evaluate(() => document.fonts.ready);
        await p.evaluate(
          () =>
            new Promise((r) =>
              requestAnimationFrame(() => requestAnimationFrame(() => r())),
            ),
        );
        const [overflow, size, cls] = await p.evaluate(() => [
          document.documentElement.scrollWidth - innerWidth,
          performance
            .getEntriesByType("resource")
            .reduce(
              (n, r) => n + r.decodedBodySize,
              performance.getEntriesByType("navigation")[0].decodedBodySize,
            ),
          window.cls,
        ]);
        if (cls > 0.02) console.log("shift", width, file, cls);
        worst = Math.max(worst, size);
        shift = Math.max(shift, cls);
        if (overflow || size > 350 * 1024)
          errors.push([width, file, overflow, size]);
        if (review && [375, 768, 1440].includes(width))
          await p.screenshot({
            animations: "disabled",
            path: file + width + colorScheme + ".test.png",
            fullPage: true,
          });
        if (file === "about.html") {
          await p.locator(".tiles a").first().focus();
          await p.keyboard.press("Enter");
          for (const a of await p.locator(".tiles a").all()) {
            await a.evaluate((el) => el.click());
            assert.equal(await p.locator(".panel:visible").count(), 1);
            assert(
              await p.evaluate(() => document.activeElement.matches(".panel")),
            );
            if (
              await p.evaluate(
                () => document.documentElement.scrollWidth > innerWidth,
              )
            )
              errors.push([width, await a.textContent()]);
          }
          await p.keyboard.press("Escape");
          assert(
            await p
              .locator(".tiles a")
              .first()
              .evaluate((a) => a === document.activeElement),
          );
        }
      }
      console.log(width, colorScheme, worst, shift, errors.slice(0, 3));
      if (width === 375 || width === 1440) {
        if (width === 1440 && colorScheme === "light")
          await verifyRefinements(p);
        await p.emulateMedia({ reducedMotion: "reduce" });
        await p.goto(url);
        await p.keyboard.press("Tab");
        assert(
          await p
            .locator(".skip")
            .evaluate((a) => a === document.activeElement),
        );
        if (width === 375) {
          await p.click("#menu");
          await p.keyboard.press("Escape");
          assert.equal(await p.locator("nav").isVisible(), false);
        }
        assert.equal(
          await p
            .locator(".hero h1")
            .evaluate((el) => getComputedStyle(el).animationName),
          "none",
        );
        assert.equal(await p.locator("#theme svg:visible").count(), 1);
        await p.click("#theme");
        assert(
          await p
            .locator(
              "#theme .icon-tabler-" +
                (colorScheme === "light" ? "sun" : "moon"),
            )
            .isVisible(),
        );
        await p.reload();
        assert.notEqual(
          await p.locator("html").getAttribute("data-theme"),
          colorScheme,
        );
        await p.getByText("Great", { exact: true }).click();
        assert.equal(await p.locator(".demo article:visible").count(), 1);
        await p.evaluate(() => scrollTo(0, 1600));
        await p.waitForSelector(".floating");
        assert.deepEqual(
          await p
            .locator("header")
            .evaluate((el) => [
              el.offsetHeight,
              getComputedStyle(el).backdropFilter,
              getComputedStyle(el).transitionDuration,
            ]),
          [56, "blur(16px) saturate(1.2)", "0s"],
        );
        await p.click("#up");
        await p.waitForFunction(() => scrollY === 0);
        const dl = p.waitForEvent("download");
        await p.click("[download]");
        assert(
          fs
            .readFileSync(await (await dl).path())
            .equals(fs.readFileSync("public/Ahmad-Mahook-CV.pdf")),
        );
        await p.goto(url + "cv.html");
        await p.emulateMedia({ media: "print" });
        assert(await p.locator("address").isVisible());
        assert(!(await p.locator("header").isVisible()));
        const pdf = await p.pdf({ preferCSSPageSize: true });
        console.log(
          "print pages",
          pdf.toString("latin1").match(/\/Type \/Page\b/g)?.length,
        );
      }
      await p.close();
    }
  const page = await browser.newPage();
  await page.goto(url);
  console.log(
    "max bytes, JS, CLS",
    worst,
    js,
    shift,
    "frame gap max and count over 25ms",
    await page.evaluate(
      () =>
        new Promise((resolve) => {
          let last,
            gaps = [];
          function measure(t) {
            if (last) gaps.push(t - last);
            last = t;
            scrollBy(0, 14);
            if (gaps.length < 100) requestAnimationFrame(measure);
            else
              resolve([Math.max(...gaps), gaps.filter((x) => x > 25).length]);
          }
          requestAnimationFrame(measure);
        }),
    ),
  );
  await page.close();
  const plain = await browser.newPage({
    javaScriptEnabled: false,
    viewport: { width: 320, height: 800 },
  });
  await plain.goto(url);
  assert.equal(await plain.locator(".demo article:visible").count(), 3);
  assert(await plain.locator("nav").isVisible());
  await plain.goto(url + "about.html");
  assert.equal(await plain.locator(".panel:visible").count(), 9);
  await plain.close();
  const deep = await browser.newPage({ viewport: { width: 320, height: 800 } });
  await deep.goto(url + "about.html#music");
  await deep.waitForTimeout(900);
  assert((await deep.locator(".tiles").boundingBox()).y >= 56);
  await deep.close();
  if (!process.env.QUICK) {
    const { lhr } = await lighthouse(url, {
      port: 9228,
      onlyCategories: ["performance", "accessibility", "best-practices", "seo"],
    });
    console.log(
      Object.values(lhr.categories).map((c) => [c.title, c.score]),
      lhr.audits["largest-contentful-paint"].displayValue,
      lhr.audits["cumulative-layout-shift"].displayValue,
    );
    console.log(
      lhr.categories.accessibility.auditRefs.filter(
        (a) => lhr.audits[a.id].score === 0,
      ),
    );
    fs.writeFileSync("lighthouse.json", JSON.stringify(lhr));
  }
  assert.deepEqual(errors, []);
  assert(js < 10240 && shift <= 0.1);
} finally {
  await browser.close();
  server.close();
}

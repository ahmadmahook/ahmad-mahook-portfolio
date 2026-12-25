import { study, completedYears } from "./components.mjs";
import { projects, profiles, copy } from "./content.mjs";
import sharp from "sharp";
import { chromium } from "playwright-core";
import fs from "node:fs";
import assert from "node:assert/strict";
import lighthouse from "lighthouse";
import { server } from "./server.mjs";
import { verifyLab } from "./scripts/details-test.mjs";
assert.equal(completedYears(new Date("2026-09-30")), 2);
assert.equal(completedYears(new Date("2026-10-01")), 3);
assert.equal(completedYears(new Date("2027-10-01")), 4);
assert(study({ ...projects[0], nda: true }).includes(copy.nda));
assert(!study({ ...projects[0], nda: false }).includes(copy.nda));
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--remote-debugging-port=9228"],
});
const url = "http://127.0.0.1:" + (process.env.PORT || 4174) + "/";
async function verifySurfaces(p, dark) {
  const cards = await p.locator(".project, .related-card").evaluateAll((nodes) =>
    nodes.map((card) => {
      const frame = getComputedStyle(card);
      const inside = getComputedStyle(card.querySelector(".inside, .related-cover"));
      return [
        frame.backgroundColor,
        inside.backgroundColor,
        frame.borderColor,
        inside.borderColor,
        frame.color,
        getComputedStyle(card.querySelector("p")).color,
        frame.backgroundImage.includes("repeating-linear-gradient"),
      ];
    }),
  );
  assert(cards.length);
  const rgb = (n) => `rgb(${n}, ${n}, ${n})`;
  const palette = dark
    ? [38, 29, 64, 64, 250, 163]
    : [245, 255, 212, 212, 23, 82];
  for (const card of cards) assert.deepEqual(card, [...palette.map(rgb), true]);
}
async function verifyCards(p) {
  const cards = await p.locator(".project").all();
  for (const card of cards) {
    await card.scrollIntoViewIfNeeded();
    const art = card.locator(".art > *");
    assert.equal(await art.count(), 1);
    const position = await art.boundingBox();
    await card.hover();
    assert.deepEqual(await art.boundingBox(), position);
    assert.equal(await art.evaluate((el) => el.getAnimations({ subtree: true }).length), 0);
  }
}
async function verifyRefinements(p) {
  await p.goto(url);
  for (let i = 0; i < 2; i++) {
    if (i) await p.reload();
    await p.waitForFunction(
      () =>
        document.querySelector(".hero").getAnimations({ subtree: true })
          .length === 6,
    );
    const frames = await p.locator(".hero").evaluate((el) =>
      el
        .getAnimations({ subtree: true })
        .filter((a) => a.animationName === "intro")
        .map((a) => {
          const effect = a.effect;
          return [
            effect.getTiming().duration,
            effect.getTiming().delay,
            effect.getKeyframes()[0].transform,
          ];
        }),
    );
    assert.deepEqual(
      frames,
      Array.from({ length: 6 }, (_, i) => [850, i * 110, "translateY(-14px)"]),
    );
  }
  await p
    .locator(".hero")
    .evaluate((el) =>
      Promise.all(el.getAnimations({ subtree: true }).map((a) => a.finished)),
    );
  assert.equal(
    await p
      .locator(".hero h1")
      .evaluate((el) => getComputedStyle(el).transform),
    "none",
  );
  const og = await p
    .locator('meta[property="og:image"]')
    .getAttribute("content");
  assert.match(og, /^https?:.*share-[a-f0-9]{12}\.jpg$/);
  const { width, height } = await sharp(
    "dist/" + og.split("/").pop(),
  ).metadata();
  assert.deepEqual([width, height], [1200, 630]);
  assert.equal(
    await p.locator('meta[property="og:description"]').getAttribute("content"),
    copy.shareDescription,
  );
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
  await verifyCards(p);
  await p.locator('header nav a[href="projects.html"]').click();
  assert.equal(
    await p
      .locator("h1")
      .evaluate((el) => getComputedStyle(el).animationDuration),
    "0.85s",
  );
  await verifyCards(p);
  await p.goto(url + "about.html#journey");
  assert.equal(await p.locator(".pathway li").count(), 7);
  assert.deepEqual(await p.locator(".pathway li").first().evaluate(el => [
    getComputedStyle(el).borderLeftWidth, getComputedStyle(el, "::before").borderRightWidth
  ]), ["0px","2px"]);
  await p.route("**/forest.webp", (route) => route.abort());
  await p.goto(url + "about.html#nature");
  const organic = p.getByRole("button", { name: "Being in nature" });
  await organic.focus();
  await p.keyboard.press("Space");
  assert.equal(await organic.getAttribute("aria-pressed"), "true");
  await p.waitForSelector("#nature img[hidden]", { state: "attached" });
  assert.equal(await p.locator("#nature .organic svg").count(), 0);
  assert(await p.locator("#nature .organic i").first().isVisible());
}

const review = process.env.REVIEW;
const js = Math.max(...fs.readdirSync("dist")
  .filter(file => file.endsWith(".html"))
  .map(file => [...fs.readFileSync("dist/" + file, "utf8")
    .matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)]
    .reduce((bytes, [, attrs, inline]) => {
      const src = attrs.match(/src="([^"]+)"/)?.[1];
      return bytes + (src ? fs.statSync("dist/" + src).size : Buffer.byteLength(inline));
    }, 0)));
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
        const current = projects.find((item) => (item.id || item.visual) + ".html" === file);
        assert.equal(await p.locator("footer .signature span:last-child").textContent(),
          `${copy.version} / © ${copy.copyrightYear}`);
        if (current || file === "index.html" || file === "projects.html") {
          await verifySurfaces(p, colorScheme === "dark");
          if (!current) {
            const items = projects.filter((item) => file !== "index.html" || item.selected);
            assert.equal(await p.locator("#work > article.project").count(), items.length);
            for (const item of items) {
              const card = p.locator(".project").filter({ hasText: item.name });
              assert.equal(await card.locator(".art img").getAttribute("src"), item.cardArtwork);
              assert.equal(await card.locator(".badge.warning").count(), item.status ? 1 : 0);
              assert.equal(await card.locator(".project-title .nda").count(), item.nda ? 1 : 0);
              assert.equal(await card.locator(".inside p").textContent(), item.description);
              assert.deepEqual(await card.locator(".tags span").allTextContents(), item.tags);
              assert.equal(await card.locator(".secondary").getAttribute("href"),
                (item.id || item.visual) + ".html");
              const cols = await card.locator(".inside").evaluate((el) =>
                getComputedStyle(el).gridTemplateColumns.split(" ").length);
              assert.equal(cols, width <= 820 ? 1 : 2);
            }
          } else {
            assert.deepEqual(await p.locator(".case-header dt").allTextContents(), ["Year", "Role", "Team", "Timeline", "Focus"]);
            assert.match(await p.locator(".brief summary").textContent(), /The essentials, in a minute\.\s*1 min read/);
            assert.equal(await p.locator(".brief[open]").count(), 0);
            await p.locator(".brief summary").click();
            assert.equal(await p.locator(".brief[open] .brief-grid > div").count(), 4);
            assert.equal(await p.locator(".brief a").getAttribute("href"), "#story");
            assert.equal(await p.locator("#story").count(), 1);
            const cols = await p.locator(".related .project-grid").evaluate((el) =>
              getComputedStyle(el).gridTemplateColumns.split(" ").length);
            assert.equal(cols, projects.length - 1);
            if (width <= 390) assert(await p.locator(".related .project-grid").evaluate(el => el.scrollWidth > el.clientWidth));
            assert.equal(await p.locator(".related a").count(), projects.length - 1);
            for (const project of projects.filter(item => item !== current)) {
              const target = (project.id || project.visual) + ".html";
              const recommendation = p.locator(`.related a[href="${target}"]`);
              assert.equal(await recommendation.locator(".nda").count(), project.nda ? 1 : 0);
              assert.equal(await recommendation.locator(".badge.warning").count(), project.status ? 1 : 0);
              assert.equal(await p.locator(`.related a[href="${target}"] .art img`).getAttribute("src"), project.cardArtwork);
            }
            assert.equal(await p.locator(`.related a[href="${file}"]`).count(), 0);
          }
        }
        if (file === "assembly.html" || file === "relooq.html") {
          const assembly = file === "assembly.html";
          const identity = await p.locator(".study").evaluate((study) => [
            getComputedStyle(study).getPropertyValue("--study-accent").trim(),
            getComputedStyle(study).fontFamily.split(",")[0],
            getComputedStyle(study.querySelector("dt")).fontFamily.split(",")[0],
            getComputedStyle(study).backgroundColor === getComputedStyle(document.body).backgroundColor,
          ]);
          assert.deepEqual(identity, [
            assembly ? "#7A5AF8" : "#EF6820", "Inter", "Plex", true,
          ]);
        }
        if (file === "assembly.html") {
          assert.equal(await p.locator(".study h1").textContent(), "Mobile Assembly Line: From Physical to Digital");
          assert.equal(await p.locator(".study dl div").count(), 5);
          assert.equal(await p.locator(".case-header:has(dl + .alert.warning + .brief[open]) + .landscape").count(), 1);
          assert.equal(await p.locator(".stages > li").count(), 5);
          assert.equal(await p.locator(".stages + .interfaces .pair > div").count(), 2);
          assert.equal(await p.locator(".foundations .pair > div").count(), 2);
          assert.equal(await p.locator(".data-grid tbody tr").count(), 24);
          assert.equal(await p.locator(".flow-group .gallery:visible").count(), 2);
          assert(await p.locator(".data-grid").evaluate(el =>
            el.scrollHeight > el.clientHeight && el.scrollWidth === el.clientWidth));
          if (width === 375 || width === 1440) {
            await p.locator(".rail-size").press("Enter");
            await p.locator("[data-view=Paused]").press("Enter");
            assert.equal(await p.locator("tbody tr:visible").count(), 5);
            await p.locator('[data-view=""]').press("Enter");
            await p.locator(".search input").fill("03");
            assert.equal(await p.locator("tbody tr:visible").count(), 1);
            await p.locator(".search input").fill("");
            await p.locator("[data-sort]").first().press("Enter");
            assert.equal(await p.locator("tbody td").first().innerText(), "Station 24");
            await p.locator(".filter-anchor button").press("Enter");
            await p.keyboard.press("ArrowDown");
            await p.keyboard.press("Escape");
            assert.equal(await p.locator("tbody tr:visible").count(), 8);
            const add = p.locator("[data-add]");
            await add.press("Enter");
            await p.keyboard.press("Escape");
            assert(await add.evaluate(el => document.activeElement === el));
            await add.press("Enter");
            await p.locator("[name=station]").fill("Test station");
            await p.locator("[name=station]").press("Enter");
            assert.equal(await p.locator("tbody tr:visible").count(), 9);
            assert.equal(await p.locator(".mal-toast b").textContent(), "Station added");
            assert.equal(await p.locator(".mal-toast > div > div").textContent(), "Test station");
            await p.locator("[name=scan]").last().press("Space");
            assert.equal(await p.locator(".scan-state:visible h4").innerText(), "Component mismatch");
            await p.reload();
          }
          assert.deepEqual(await p.evaluate(() =>
            [".landscape figcaption", ".following h2", ".statement", ".stages h3"].map(selector =>
              getComputedStyle(document.querySelector(selector)).fontFamily.split(",")[0].replaceAll('"', ""))),
            ["Source Serif 4", "Source Serif 4", "Source Serif 4", "Inter"]);
          assert.equal(await p.locator(".interfaces li").count(), 8);
          assert.equal(await p.locator(".branches h4").count(), 2);
          assert.equal(await p.locator(".record,.setup,.station").count(), 0);
          assert.equal(await p.locator(".study > .statuses .warning").count(), 0);
          assert.equal(await p.locator(".interfaces img").count(), 0);
          if (review && [375, 768, 1440].includes(width))
            await p.locator(".study img").evaluateAll(images => Promise.all(images.map(img => {
              img.loading = "eager";
              return img.decode();
            })));
        }
        if (file === "relooq.html") {
          assert.deepEqual(await p.locator(".apps h3").allTextContents(), ["Administration", "Operator"]);
          assert.equal(await p.locator(".apps img, .rq-detail, .study > .art").count(), 0);
          const scheme = () => p.locator(".rq-demo").evaluate(el => getComputedStyle(el).colorScheme);
          assert.equal(await scheme(), colorScheme);
          await p.click("#theme");
          assert.equal(await scheme(), colorScheme === "light" ? "dark" : "light");
          await p.click("#theme");
          assert.equal(await scheme(), colorScheme);
          assert.equal(await p.locator(".ideas > div").count(), 7);
          assert.equal(await p.locator(".decisions, .marked").count(), 0);
          assert.equal(await p.locator(".comparison").count(), 3);
          assert.equal(await p.locator(".compare-frame img:visible").count(), 6);
        }
        if (file === "clarix.html") {
          assert.equal(await p.locator(".study h1").textContent(), "ClariX: Protecting Deep Work");
          assert.equal(await p.locator(".study dl div").count(), 5);
          assert.equal(await p.locator(".cx-ui > h2").count(), 0);
          assert.equal(await p.locator(".cx-ui > .gallery").count(), 7);
          assert.equal(await p.locator(".cx-evidence article").count(), 6);
          assert.equal(await p.locator(".cx-journey li").count(), 6);
          assert.equal(await p.locator(".cx details article").count(), 18);
          assert.equal(await p.locator(".cx-bar").count(), 7);
          assert(await p.evaluate(() =>
            ["Fraunces", "Satoshi"].every((name) =>
              [...document.fonts].some((font) => font.family === name && font.status === "loaded"))));
          if (review && [375, 768, 1440].includes(width))
            await p.locator(".cx img").evaluateAll((imgs) => Promise.all(imgs.map((img) => {
              img.loading = "eager";
              return img.decode();
            })));
        }
        if (file === "components.html") {
          assert.equal(await p.locator(".alert").count(), 4);
          assert.equal(await p.locator(".swatches span").count(), 33);
        }
        if (file === "index.html") {
          assert.equal(await p.locator(".role-badges .badge").last().textContent(), completedYears() + "+ years");
          const options = await p
            .locator(".picker button")
            .evaluateAll((buttons) =>
              buttons.map((b) => [
                b.textContent,
                b.childElementCount,
                b.offsetWidth,
                b.offsetHeight,
                getComputedStyle(b).fontWeight,
              ]),
            );
          assert.deepEqual(options, [
            ["Bad", 0, 72, 36, "500"],
            ["Good", 0, 72, 36, "400"],
            ["Great", 0, 72, 36, "400"],
          ]);
        }
        if (review && [375, 768, 1440].includes(width)) {
          await p.locator(".art img").evaluateAll((images) => Promise.all(images.map((img) => {
            img.loading = "eager";
            return img.decode();
          })));
          await p.screenshot({
            timeout: 30000,
            animations: "disabled",
            path: file + width + colorScheme + ".test.png",
            fullPage: true,
          });
        }
        if (file === "about.html") {
          assert.equal(await p.locator(".tiles .topic-cover").count(), 9);
          assert.equal(await p.locator(".tiles .mahook img").getAttribute("src"), "about-mahook.avif");
          assert.equal(await p.locator("#mahook .terrain [role=img]").count(), 1);
          await p.locator(".tiles .topic-cover").evaluateAll(images =>
            Promise.all(images.map(image => image.decode())));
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
              .last()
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
        await verifySurfaces(p, colorScheme === "light");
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
        const great = p.getByRole("button", { name: "Great", exact: true });
        if (width === 375) await great.tap();
        else await great.click();
        assert.equal(await great.getAttribute("aria-pressed"), "true");
        assert.equal(
          await p
            .locator(".picker")
            .evaluate(
              (el) =>
                new DOMMatrix(getComputedStyle(el, "::before").transform).m41,
            ),
          144,
        );
        assert.equal(await p.locator(".demo article:visible").count(), 1);
        assert.equal(await p.locator(".demo article:visible img").getAttribute("src"), "chair-great.webp");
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
        assert.equal(await p.locator(".resume address").count(), 0);
        assert.equal(await p.locator(".resume h2").first().textContent(), "Professional Summary");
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
  assert.equal(await plain.locator(".repeat a").count(), 13);
  assert.equal(await plain.locator(".board svg").count(), 32);
  assert.equal(await plain.locator(".moves").isVisible(), false);
  await plain.goto(url + "clarix.html");
  assert.equal(await plain.locator(".gallery .frame").count(), 7);
  assert.equal(await plain.locator(".thumbnails a").count(), 20);
  await plain.goto(url + "relooq.html");
  assert.equal(await plain.locator(".chapter h2:visible").count(), 11);
  assert.equal(await plain.locator(".modules .featured").count(), 2);
  assert.equal(await plain.locator(".impact strong").count(), 4);
  assert.equal(await plain.locator(".inventory table:visible").count(), 5);
  assert.equal(await plain.locator(".compare-bar a:visible").count(), 6);
  assert.equal(await plain.locator(".rq-demo input:visible").count(), 9);
  assert.equal(await plain.locator(".study h1").textContent(), "ReLOOQ: Bringing Order to Complexity");
  await plain.close();
  const deep = await browser.newPage({ viewport: { width: 320, height: 800 } });
  await deep.goto(url + "about.html#music");
  await deep.waitForTimeout(900);
  assert((await deep.locator(".tiles").boundingBox()).y >= 56);
  if (profiles.music)
    assert.equal(
      await deep
        .getByRole("link", { name: "Find me on Spotify" })
        .getAttribute("href"),
      profiles.music,
    );
  await deep.emulateMedia({ reducedMotion: "reduce" });
  await deep.keyboard.press("Escape");
  assert(await deep.locator(".tiles .music:focus").count());
  const musicCard = await deep.locator(".tiles .music").boundingBox();
  assert(musicCard.y < 800 && musicCard.y + musicCard.height > 56);
  await deep.locator(".tiles .chess").focus();
  await deep.keyboard.press("Enter");
  assert.equal(await deep.locator(".flying").count(), 0);
  await deep.getByRole("button", { name: "Next move" }).focus();
  for (const [key, position] of [
    ["Enter", "1. d4"],
    ["Space", "1. d4 d5"],
    ["ArrowRight", "1. d4 d5 2. c4"],
    ["ArrowRight", "1. d4 d5 2. c4"],
    ["ArrowLeft", "1. d4 d5"],
  ]) {
    await deep.keyboard.press(key);
    assert.equal(await deep.locator(".moves output").textContent(), position);
  }
  await deep.getByRole("button", { name: "Reset position" }).click();
  assert.equal(await deep.locator(".moves output").textContent(), "Starting position");
  await deep.close();
  const touch = await browser.newPage({
    hasTouch: true,
    viewport: { width: 390, height: 840 },
  });
  await touch.goto(url + "projects.html");
  for (const card of await touch.locator(".project").all()) {
    await card.scrollIntoViewIfNeeded();
    assert.equal(
      await card
        .locator(".art")
        .evaluate((el) => getComputedStyle(el).translate),
      "none",
    );
  }
  await touch.locator('.project a[href="clarix.html"]').tap();
  await touch.waitForURL("**/clarix.html");
  async function checkPreview(selector, close) {
    const opener = touch.locator(selector).first();
    await opener.evaluate(el => el.scrollIntoView({block:"center", behavior:"instant"}));
    const y = await touch.evaluate(() => scrollY);
    await opener.press("Enter");
    const dialog = touch.locator("dialog[open]");
    await dialog.waitFor();
    assert(await dialog.locator("[data-close]").evaluate(el => el === document.activeElement));
    await dialog.locator("img").evaluate(img => img.decode());
    await close(dialog);
    await dialog.waitFor({state:"detached"});
    assert(await opener.evaluate(el => el === document.activeElement));
    assert(Math.abs(y - await touch.evaluate(() => scrollY)) <= 1);
  }
  const toggle = touch.locator(".brief summary");
  assert.equal(await toggle.evaluate(el => el.parentNode.open), false);
  await toggle.press("Space");
  await touch.locator(".brief[open] a").tap();
  await touch.waitForURL("**/clarix.html#story");
  assert.equal(await touch.locator(".cx-stats figure").count(), 4);
  await touch.locator(".cx-concepts summary").press("Enter");
  assert.equal(await touch.locator(".cx-concepts article:visible").count(), 18);
  await touch.locator(".cx-concepts summary").press("Enter");
  const galleries = await touch.locator(".gallery").all();
  assert.equal(galleries.length, 7);
  for (const [i, gallery] of galleries.entries()) {
    const total = [7, 3, 1, 4, 2, 2, 2][i];
    const next = gallery.locator("[data-next]");
    const prev = gallery.locator("[data-prev]");
    if (total === 1) {
      assert(!await next.isVisible());
    } else {
      assert(await prev.isDisabled());
      await next.tap();
      assert.equal(await gallery.locator(".frame-bar span").textContent(), "02 / 0" + total);
      await gallery.locator(".thumbnails a").last().tap();
      assert(await next.isDisabled());
    }
    await gallery.locator("[data-expand]").tap();
    await gallery.locator("dialog[open]").waitFor();
    await touch.keyboard.press("Home");
    if (total > 1) assert(await prev.isDisabled());
    await touch.keyboard.press("Escape");
    await gallery.locator(":scope > .viewer").waitFor();
  }
  await touch.locator('.related a[href="assembly.html"]').tap();
  await touch.waitForURL("**/assembly.html");
  await touch.locator('.related a[href="relooq.html"]').tap();
  await touch.waitForURL("**/relooq.html");
  await checkPreview(".rq-preview a:visible", dialog => dialog.locator("[data-close]").tap());
  await checkPreview(".compare-bar a:visible", () => touch.keyboard.press("Escape"));
  const comparison = touch.locator(".comparison").first();
  await comparison.locator("input").last().press("End");
  assert.equal(await comparison.locator("input").first().inputValue(), "100");
  await comparison.locator(".center").tap();
  assert.equal(await comparison.locator("input").last().inputValue(), "50");
  await touch.goto(url + "details.html");
  assert.equal(await touch.locator(".index a:visible").count(), 6);
  for (const link of await touch.locator(".index a").all()) {
    await link.tap();
    await touch.waitForSelector(await link.getAttribute("href"));
    assert.equal(await touch.locator(".bench:visible").count(), 1);
    assert(await touch.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  }
  await touch.locator(".index a").nth(4).tap();
  await touch.selectOption("#scenario", "Partial success");
  await touch.tap("#sendJobs");
  await touch.waitForSelector("#batch .saved:nth-child(9)");
  assert.equal(await touch.locator("#batch .saved").count(), 9);
  await touch.tap("#sendJobs");
  await touch.waitForSelector("#batch .saved:nth-child(12)");
  await touch.close();
  await verifyLab(browser, url);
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
} catch (error) {
  if (process.env.GITHUB_ACTIONS) {
    const line = error.stack.match(/test\.mjs:(\d+)/)?.[1] || 1;
    const summary = error.message
      .split("\n")
      .slice(0, 15)
      .join(" ")
      .slice(0, 400);
    console.error(`::error file=test.mjs,line=${line}::${summary}`);
  }
  throw error;
} finally {
  await browser.close();
  server.close();
}

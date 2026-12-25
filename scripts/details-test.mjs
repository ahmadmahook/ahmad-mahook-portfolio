import assert from "node:assert/strict";

export async function verifyLab(browser, url) {
  const p = await browser.newPage({
    reducedMotion: "reduce",
    viewport: { width: 375, height: 844 },
    hasTouch: true,
  });
  const errors = [];
  p.on("pageerror", (error) => errors.push(error.message));
  p.setDefaultTimeout(3500);
  const go = async (i) => {
    await p
      .locator(".index a")
      .nth(i - 1)
      .click();
    await p.waitForSelector("#experiment-" + i + ":target");
    assert.equal(await p.locator(".experiment:visible").count(), 1);
  };
  const choose = (name, i) =>
    p.locator(`[name=${name}]`).nth(i).locator("..").click();
  const count = async (selector, n) =>
    assert.equal(await p.locator(selector).count(), n);
  const check = async (selector, text) =>
    assert.match(await p.textContent(selector), text);
  await p.goto(url + "details.html#experiment-2");
  await count("#experiment-2:visible", 1);
  await p.locator(".index a").nth(1).press("ArrowLeft");
  await p.keyboard.press("Enter");
  await p.waitForSelector("#experiment-1:target");
  for (const [i, n] of [4, 8, 12].entries()) {
    await choose("scale", i);
    await choose("layout", i);
    await count(".bench .workspace button:visible", n);
    await p.click('[aria-label="Invoices"]');
    await check(".bench .workspace div[aria-live]>div:visible", /INV-4082/);
  }
  await go(2);
  await p.selectOption("#filter", "Hold");
  await count(".bench tbody tr:visible", 3);
  await p.check("#dense");
  for (const id of [41, 42]) await p.check(`[aria-label="Select C-${id}"]`);
  await p.click("#assign");
  await choose("role", 1);
  await count('.bench td:visible:text-is("Mina")', 2);
  await choose("role", 2);
  await p.click('.bench th button:text-is("Found")');
  await check(".bench tbody tr:visible >> nth=0", /C-41/);
  await p.click('.bench th button:text-is("Found")');
  await check(".bench tbody tr:visible >> nth=0", /C-42/);
  await p.click(".bench summary");
  await p.check('.bench details label:has-text("Owner") input');
  await count('.bench td:visible:text-is("Mina")', 2);
  await go(3);
  await p.click('.device table [data-count="C-41"]');
  await choose("flow", 1);
  assert(await p.isDisabled('.tickets [data-count="C-41"]'));
  await choose("record", 2);
  await count(".tickets>div:visible", 1);
  await p.click('.tickets [data-count="C-42"]');
  for (let i of [1, 2, 0]) {
    await choose("size", i);
    assert(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
  }
  await p.click("#clearCounts");
  await count("[data-count]:disabled", 0);
  await go(4);
  await p.click("#remove");
  await p.click("#undo");
  for (let i of [1, 2]) {
    await choose("risk", i);
    await p.click("#remove");
    await p.click("#cancelDelete");
    await p.click("#remove");
    if (i === 2) {
      await p.click("#confirmDelete button");
      await count("#confirmDelete:visible", 1);
      await p.fill("#confirmDelete input", "SUP-81");
    }
    await p.click("#confirmDelete button");
    await check("#removed", i === 1 ? /4 notes/ : /18 orders/);
    await p.click("#restore");
  }
  await go(5);
  for (let [i, n] of [12, 0, 0, 9, 0, 11].entries()) {
    await p.selectOption("#scenario", { index: i });
    await p.click("#sendJobs");
    await count("#batch .saved", n);
    if (i === 1)
      await p.waitForSelector("#batch .saved:nth-child(12)", { timeout: 5500 });
    else if (i) await p.click("#sendJobs");
    await count("#batch .saved", 12);
  }
  await go(6);
  await p.press("#slot", "Home");
  await p.press("#inset", "End");
  await p.click("#long");
  await check("#contract", /128px[\s\S]*32px/);
  await p.fill("#caption", "");
  await check("#sample button", /Release shipment/);
  for (let i of [1, 2, 3]) {
    await choose("mode", i);
    assert.equal(await p.isDisabled("#sample button"), i !== 3);
  }
  await p.click("#sample button");
  assert(await p.isDisabled("#sample button"));
  await p.waitForSelector("#sample button:enabled");
  await p.click("#copySpec");
  await p.waitForSelector("#copied:not(:empty)");
  assert.deepEqual(errors, []);
  await p.close();
  const plain = await browser.newPage({ javaScriptEnabled: false });
  await plain.goto(url + "details.html#experiment-5");
  assert(await plain.isVisible("#experiment-5 .ending"));
  await plain.close();
}

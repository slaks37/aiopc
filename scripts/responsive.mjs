import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
const url = "http://127.0.0.1:3727";
const output = process.env.SCREEN_DIR || "../screenshots";
const errors = [];
try {
  const p = await browser.newPage({
    baseURL: url,
    viewport: { width: 1440, height: 920 },
  });
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text().slice(0, 160));
  });
  await p.goto("/");
  await p.locator(".ready canvas").waitFor({ timeout: 14000 });
  await p.mouse.move(1200, 300);
  await p.locator("#jalur h2").evaluate((el) => el.scrollIntoView());
  await p.locator("#jalur canvas").waitFor({ timeout: 15000 });
  await p.waitForTimeout(1700);
  await p.screenshot({ path: output + "/tracks-3d.png" });
  await p.getByText("Job Creator", { exact: false }).first().click();
  await p.locator(".growDesk canvas").waitFor({ timeout: 17000 });
  await p
    .locator(".growDesk")
    .evaluate((el) =>
      el.parentElement.parentElement.scrollIntoView({ block: "center" }),
    );
  await p.waitForTimeout(1300);
  await p.screenshot({ path: output + "/growth-3d.png" });
  await p.close();
  console.log("3D loaded");
  const fallback = await browser.newPage({ baseURL: url });
  await fallback.addInitScript(() => {
    const context = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (t, ...args) {
      return t.includes("webgl") ? null : context.call(this, t, ...args);
    };
  });
  await fallback.goto("/");
  await fallback.waitForTimeout(2400);
  assert.equal(await fallback.locator("canvas").count(), 0);
  assert.ok(await fallback.locator(".person").isVisible());
  await fallback.close();
  const plain = await browser.newPage({
    javaScriptEnabled: false,
    baseURL: url,
  });
  await plain.goto("/");
  assert.equal(
    await plain
      .locator("h1")
      .innerText()
      .then((s) => s.includes("Create Your")),
    true,
  );
  assert.ok(await plain.locator('a[href="/assessment"]').first().isVisible());
  await plain.close();
  console.log("No WebGL / no JS content OK");
  const test = await browser.newPage({ baseURL: url, reducedMotion: "reduce" });
  for (const path of [
    "/",
    "/program",
    "/physical-commerce",
    "/digital-business",
    "/registration",
    "/partnership",
    "/assessment",
    "/faq",
    "/terms",
    "/privacy",
    "/opportunities",
    "/admin",
  ]) {
    await test.goto(path);
    await test.waitForLoadState("networkidle");
    for (const width of [360, 390, 430, 768, 1024, 1280, 1440, 1920]) {
      await test.setViewportSize({ width, height: 860 });
      const extra = await test.evaluate(
        () => document.documentElement.scrollWidth - innerWidth,
      );
      if (extra)
        errors.push([
          path,
          width,
          extra,
          await test.evaluate(() =>
            Array.from(document.querySelectorAll("main *"))
              .filter((e) => e.getBoundingClientRect().right > innerWidth + 5)
              .map((e) => e.tagName + "." + e.className)
              .slice(0, 4),
          ),
        ]);
    }
  }
  console.log("Responsive checks", errors);
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}

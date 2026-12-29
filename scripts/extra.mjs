import { chromium } from "playwright";
import fs from "node:fs";
import assert from "node:assert/strict";
const base = "http://127.0.0.1:3727";
if (!fs.readFileSync(".env.local", "utf8").includes("LOCAL_DB=1"))
  throw Error("Mode lokal diperlukan");
const browser = await chromium.launch({ channel: "chrome" });
const ctx = await browser.newContext({
  baseURL: base,
  reducedMotion: "reduce",
  viewport: { width: 1440, height: 920 },
});
const page = await ctx.newPage();
page.setDefaultTimeout(6000);
const post = (action, data, origin = base) =>
  ctx.request.post("/api/" + action, { data, headers: { origin } });
const output = process.env.SCREEN_DIR || "../screenshots";
const snap = async (name) =>
  page.screenshot({ path: output + "/" + name + ".png" });
const go = async (path) => {
  await page.goto(path);
  await page.waitForLoadState("networkidle");
};
try {
  for (let n = 0; n < 6; n++) {
    await go("/assessment?start=" + n);
    assert.ok((await page.locator("h1").innerText()).includes("tujuan"));
  }
  await go("/assessment?new=1");
  await page.locator(".answers button").first().click();
  page.on("dialog", (d) => d.accept());
  await page.getByRole("button", { name: "Ulangi" }).click();
  assert.equal(await page.locator(".answers [aria-pressed=true]").count(), 0);
  console.log("6 profile starts + restart OK");
  for (const n of [0, 1]) {
    await go("/assessment?new=1");
    const choices = n
      ? [0, 0, 8, 5, 0, 11, 0, 0, 0, 6, 0, 5, 0, 0]
      : Array(14).fill(0);
    for (const [i, j] of choices.entries()) {
      await page.locator(".answers button").nth(j).click();
      await page
        .getByRole("button", { name: i === 13 ? "Lihat hasil" : "Lanjut" })
        .click();
    }
    await page
      .getByText(n ? "Dua jalur sama menariknya" : "The Commerce Builder", {
        exact: true,
      })
      .waitFor();
    assert.equal(await page.locator(".catalog article").count(), 3);
  }
  console.log("Physical and balanced results OK");
  await go("/registration");
  if (await page.getByText("Tolak", { exact: true }).count())
    await page.getByText("Tolak", { exact: true }).click();
  await snap("registration");
  await go("/partnership");
  await snap("partnership");
  await go("/");
  for (const [selector, name] of [
    [".trackgrid", "workspaces"],
    ["#partner", "team"],
    [".town", "industry"],
    [".orange h2", "closing"],
  ]) {
    await page
      .locator(selector)
      .first()
      .evaluate((e) => e.scrollIntoView({ block: "center" }));
    await page.waitForTimeout(350);
    await snap(name);
  }
  assert.equal((await post("admin", {}, "https://example.test")).status(), 403);
  const auth = await post("login", {
    email: "editor@localhost.test",
    password: fs.readFileSync(".local/access", "utf8").trim(),
  });
  assert.equal(auth.status(), 200);
  const upload = await post("upload", {
    section: "media",
    image: fs.readFileSync("public/art/people1.webp").toString("base64"),
  });
  assert.equal(upload.status(), 200);
  const path = (await upload.json()).image;
  assert.equal((await ctx.request.get(path)).status(), 200);
  const privateCtx = await browser.newContext({ baseURL: base });
  assert.equal((await privateCtx.request.get(path)).status(), 404);
  const draft = await post("admin", { section: "media", op: "read" });
  const cur = await draft.json();
  const res = await post("admin", {
    section: "media",
    op: "draft",
    revision: cur.revision,
    items: [{ title: "Demo", image: path, alt: "Gambar uji" }],
  });
  assert.equal(res.status(), 200);
  assert.equal(
    (
      await post("admin", {
        section: "media",
        op: "publish",
        revision: cur.revision,
      })
    ).status(),
    409,
  );
  const pub = await post("admin", {
    section: "media",
    op: "publish",
    revision: (await res.json()).revision,
  });
  assert.equal(pub.status(), 200);
  assert.equal((await privateCtx.request.get(path)).status(), 200);
  const revert = await post("admin", {
    section: "media",
    op: "draft",
    revision: (await pub.json()).revision,
    items: cur.live,
  });
  assert.equal(
    (
      await post("admin", {
        section: "media",
        op: "publish",
        revision: (await revert.json()).revision,
      })
    ).status(),
    200,
  );
  assert.equal((await privateCtx.request.get(path)).status(), 404);
  await privateCtx.close();
  console.log(
    "Private media upload, conflict, publish, restore, origin check OK",
  );
  if (process.env.VERIFY_EVENTS === "1") {
    assert.equal(
      (
        await post("events", {
          event: "page_view",
          path: "/",
          utm: { utm_source: "campus" },
        })
      ).status(),
      200,
    );
    assert.equal(
      (
        await post("events", {
          event: "page_view",
          path: "/",
          utm: { phone: "example" },
        })
      ).status(),
      400,
    );
    const stats = await (
      await post("admin", { section: "analytics_events", op: "read" })
    ).json();
    assert.ok(stats.rows.some((item) => item.utm.utm_source === "campus"));
    console.log("Analytics allowlist OK");
  }
} finally {
  await browser.close();
}

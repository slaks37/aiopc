import { chromium } from "playwright";
import { AxeBuilder } from "@axe-core/playwright";
import fs from "node:fs";
import assert from "node:assert/strict";
const base = "http://127.0.0.1:3727",
  out = process.env.SCREEN_DIR || "../screenshots";
if (!fs.readFileSync(".env.local", "utf8").includes("LOCAL_DB=1"))
  throw Error("Hanya untuk mode uji lokal.");
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ channel: "chrome" });
const ctx = await browser.newContext({
  viewport: { width: 1280, height: 800 },
  reducedMotion: "reduce",
  baseURL: base,
});
const page = await ctx.newPage();
let errors = [];
page.on("pageerror", (e) => errors.push(e.message));
page.on("response", (res) => {
  if (res.status() >= 400 && !res.url().includes("/api/"))
    errors.push(res.status() + " " + res.url());
});
page.setDefaultTimeout(7000);
const go = async (path) => {
  await page.goto(path);
  await page.waitForLoadState("networkidle");
};
const btn = (name) => page.getByRole("button", { name, exact: true });
const snap = async (name) =>
  page.screenshot({ path: out + "/" + name + ".png", animations: "disabled" });
const post = async (action, data, session = ctx.request) =>
  session.post(base + "/api/" + action, { data, headers: { origin: base } });
const admin = async (section, op = "read", args = {}) => {
  const res = await post("admin", { section, op, ...args });
  if (!res.ok())
    throw Error(
      section + " " + op + " " + res.status() + " " + (await res.text()),
    );
  return res.json();
};
async function audit() {
  const a = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  console.log(
    "axe",
    new URL(page.url()).pathname,
    JSON.stringify(
      a.violations.map((v) => [v.id, v.nodes.length, v.nodes[0].target]),
    ),
  );
}
try {
  await go("/");
  assert.equal(await page.locator("canvas").count(), 0);
  await audit();
  const urls = new Set([
    "/admin",
    "/assessment/result",
    "/registration/success",
    "/sitemap.xml",
    "/robots.txt",
  ]);
  for (const route of [
    "/",
    "/program",
    "/physical-commerce",
    "/digital-business",
    "/opportunities",
    "/registration",
    "/partnership",
    "/privacy",
    "/terms",
    "/faq",
    "/assessment",
  ]) {
    const res = await ctx.request.get(route);
    assert.equal(res.status(), 200, route);
    const html = await res.text();
    assert.ok(html.includes('rel="canonical"'));
    for (const m of html.matchAll(/href="(\/[^"]*)"/g))
      if (!m[1].includes("_next")) urls.add(m[1]);
  }
  for (const path of urls) {
    const r = await ctx.request.get(path);
    assert.equal(r.status(), 200, path);
    if (path.includes("#"))
      assert.ok(
        (await r.text()).includes('id="' + path.split("#")[1] + '"'),
        path,
      );
  }
  assert.equal((await ctx.request.get("/unknown-url")).status(), 404);
  console.log("Links OK", urls.size);
  await btn("Jalur Bisnis").focus();
  await page.keyboard.press("Enter");
  await page.keyboard.press("Escape");
  assert.equal(
    await btn("Jalur Bisnis").getAttribute("aria-expanded"),
    "false",
  );
  await page.locator(".steps button", { hasText: "Seller" }).click();
  for (const name of ["Logo UMKM", "Kopi kantor", "Sparepart motor"]) {
    await btn(name).click();
    assert.equal(await page.locator(".teamFlow").count(), 1);
    assert.equal(await page.locator(".division").count(), 8);
    assert.equal(await page.locator(".estimate").count(), 0);
  }
  await page.locator(".division").first().click();
  assert.equal(await page.locator(".workGroup span").count(),6);
  await page.locator(".divisionDetail a").click();
  await page.locator(".quote").waitFor();
  assert.match(await page.locator(".quote").innerText(), /Rp230\.000/);
  await page.locator("#hasil-ai").evaluate(el=>el.scrollIntoView());
  await snap("journey");
  await page.locator("#kurikulum summary").first().click();
  await page.locator("#kurikulum").scrollIntoViewIfNeeded();
  await snap("curriculum");
  await go("/opportunities");
  await btn("Bisnis digital").click();
  await btn("Filter lain").click();
  for (const f of await page.locator(".marketFilters select").all()) {
    await f.selectOption({ index: 1 });
    await btn("Hapus filter").click();
  }
  await page.locator(".marketTable summary").first().click();
  await snap("explorer");
  await page.setViewportSize({ width: 390, height: 844 });
  await btn("Menu navigasi").click();
  await page.locator('nav a[href="/assessment"]').click();
  await page.locator(".answers").waitFor();
  await snap("assessment-mobile");
  await go("/assessment?start=4");
  assert.ok((await page.locator("h1").innerText()).includes("tujuan"));
  await btn("Kembali").click();
  const sequence = [0, 4, 2, 2, 4, 4, 4, 0, 0, 6, 0, 4, 1, 1];
  for (const [i, option] of sequence.entries()) {
    const inputs = page.locator(".answers button");
    await inputs.nth(option).click();
    if (i === 2) {
      await inputs.nth(0).click();
      await inputs.nth(1).click();
      assert.ok(await inputs.nth(3).isDisabled());
      await inputs.nth(0).click();
      await inputs.nth(1).click();
      await page.reload();
      await inputs.nth(option).waitFor();
      assert.equal(
        await inputs.nth(option).getAttribute("aria-pressed"),
        "true",
      );
    }
    await btn(i === 13 ? "Lihat hasil" : "Lanjut").click();
  }
  await page.getByText("The Digital Builder", { exact: true }).waitFor();
  await snap("result-mobile");
  await page.setViewportSize({ width: 1440, height: 920 });
  await snap("result");
  const wait = page.waitForEvent("download");
  await page.locator("button", { hasText: "Simpan laporan" }).click();
  const download = await wait;
  assert.ok(
    fs
      .readFileSync(await download.path(), "utf8")
      .includes("The Digital Builder"),
  );
  console.log("Assessment, persistence, mobile, report OK");
  await page.getByText("Mulai Perjalanan Bisnismu").click();
  await page.locator("form").waitFor();
  await btn("Kirim minat").click();
  await page.locator("[aria-invalid=true]").first().waitFor();
  await audit();
  const email = "test-" + Date.now() + "@example.test";
  async function form(partner) {
    for (const [k, v] of Object.entries({
      name: "Contoh Lokal",
      email,
      city: "Surabaya",
      phone: "081234567890",
      goal: "Belajar pemasaran",
    }))
      await page.locator("input[name=" + k + "]").fill(v);
    if (partner) await page.locator("input[name=status]").fill("Usaha Contoh");
    for (const el of await page.locator("form select").all())
      if (!(await el.inputValue())) await el.selectOption({ index: 1 });
    await page.locator("[name=privacy]").check();
    if (!partner) await page.locator("#attach").check();
    const req = page.waitForResponse((res) => res.url().endsWith("/api/leads"));
    await btn(partner ? "Kirim permintaan" : "Kirim minat").click();
    const r = await req;
    assert.equal(r.status(), 201);
    await page.locator("h1", { hasText: "disimpan" }).waitFor();
    return r.request().postDataJSON();
  }
  const body = await form(false);
  assert.equal((await post("leads", body)).status(), 409);
  assert.equal(
    (await post("leads", { ...body, privacy: false })).status(),
    400,
  );
  await go("/partnership");
  await form(true);
  console.log("Leads, consent, duplicate, partnership OK");
  assert.equal(
    (
      await post("admin", { section: "registration_leads", op: "read" })
    ).status(),
    403,
  );
  const session = await browser.newContext();
  const login = async (email, key, c = ctx) => {
    const res = await post(
      "login",
      { email, password: fs.readFileSync(".local/" + key, "utf8").trim() },
      c.request,
    );
    assert.equal(res.status(), 200, await res.text());
  };
  await login("read@localhost.test", "analyst", session);
  assert.equal(
    (
      await post(
        "admin",
        { section: "registration_leads", op: "read" },
        session.request,
      )
    ).status(),
    403,
  );
  assert.equal(
    (
      await post(
        "admin",
        {
          section: "assessment_results",
          op: "status",
          id: "a",
          status: "arsip",
        },
        session.request,
      )
    ).status(),
    403,
  );
  await session.close();
  await login("editor@localhost.test", "access");
  const leads = await admin("registration_leads");
  assert.equal(leads.rows[0].email, email);
  assert.equal(leads.rows[0].marketing, false);
  assert.equal(
    (await admin("assessment_results")).rows[0].profile,
    "The Digital Builder",
  );
  assert.equal((await admin("partnership_inquiries")).rows[0].email, email);
  await admin("registration_leads", "status", {
    status: "arsip",
    id: leads.rows[0].id,
  });
  await go("/admin");
  await btn("Hero").click();
  await page.locator(".tools").waitFor();
  await snap("admin");
  const section = "faq",
    current = await admin(section);
  assert.equal(current.draft, null);
  const marker = "Contoh QA " + Date.now(),
    items = [
      ...current.live,
      { title: marker, body: "Contoh publikasi lokal." },
    ];
  const draft = await admin(section, "draft", {
    items,
    revision: current.revision,
  });
  assert.ok(!(await (await ctx.request.get("/faq")).text()).includes(marker));
  assert.ok(
    (await (await ctx.request.get("/admin/preview?page=faq")).text()).includes(
      marker,
    ),
  );
  const pub = await admin(section, "publish", draft);
  assert.ok((await (await ctx.request.get("/faq")).text()).includes(marker));
  const back = await admin(section, "draft", {
    items: current.live,
    revision: pub.revision,
  });
  await admin(section, "publish", back);
  assert.ok(!(await (await ctx.request.get("/faq")).text()).includes(marker));
  await post("logout", {});
  assert.equal(
    (await post("admin", { section: "faq", op: "read" })).status(),
    403,
  );
  console.log("RBAC, private draft, publish, archive, restore, logout OK");
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}

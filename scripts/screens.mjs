import { chromium } from "playwright";
import fs from "node:fs";
import sharp from "sharp";
const folder = process.env.SCREEN_DIR || "../screenshots";
fs.mkdirSync(folder, { recursive: true });
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
const sizes = [
  [1440, 920],
  [1920, 1080],
  [1280, 800],
  [1024, 768],
  [768, 1024],
  [430, 932],
  [390, 844],
  [360, 800],
];
const input = [];
for (const [index, [width, height]] of sizes.entries()) {
  const page = await browser.newPage({ viewport: { width, height } });
  page.on("pageerror", (e) => console.log("ERROR", e.message));
  page.on("console", (m) => {
    if (m.type() === "error") console.log("ERROR", m.text().slice(0, 160));
  });
  await page.goto("http://127.0.0.1:3727/", { waitUntil: "load" });
  if (index === 0) {
    await page.locator(".ready canvas").waitFor({ timeout: 18000 });
    await page.waitForTimeout(750);
  } else await page.waitForTimeout(1490);
  const file = folder + "/" + width + "x" + height + ".png";
  await page.screenshot({ path: file, animations: "disabled" });
  console.log(
    width,
    await page.evaluate(() => [
      document.body.scrollWidth,
      document.querySelector(".art").className,
      document.querySelector(".strip").offsetTop,
    ]),
  );
  input.push({
    input: await sharp(file)
      .resize({ width: 360, height: 480, fit: "contain", background: "#ddd" })
      .png()
      .toBuffer(),
    top: Math.floor(index / 4) * 480,
    left: (index % 4) * 360,
  });
  await page.close();
}
await sharp({
  create: { width: 1440, height: 960, channels: 3, background: "#eee" },
})
  .composite(input)
  .png()
  .toFile(folder + "/overview.png");
await browser.close();

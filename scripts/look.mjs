import { chromium } from "playwright";
const b = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
const p = await b.newPage({ viewport: { width: 1440, height: 920 } });
p.on("pageerror", (e) => console.log(e.message));
p.on("console", (msg) => {
  if (["warning", "error"].includes(msg.type()))
    console.log(msg.text().slice(0, 280));
});
await p.goto("http://127.0.0.1:3727/");
await p.waitForTimeout(1600);
await p.screenshot({ path: "../../work/pre.png" });
await p.waitForTimeout(5500);
console.log(await p.locator(".art").getAttribute("class"));
await p.screenshot({ path: "../../work/post.png" });
await p.setViewportSize({ width: 390, height: 844 });
await p.waitForTimeout(900);
await p.screenshot({ path: "../../work/mobile.png" });
await b.close();

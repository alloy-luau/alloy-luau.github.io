import puppeteer from "puppeteer-core";
const out = process.argv[2];
const browser = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome-stable", headless: true, args: ["--no-sandbox", "--hide-scrollbars"] });
const page = await browser.newPage();
await page.setViewport({ width: 1400, height: 900, deviceScaleFactor: 2 });
await page.goto("http://127.0.0.1:1750/", { waitUntil: "networkidle0" });
await new Promise((r) => setTimeout(r, 4500));
// A striped backdrop behind the hero, to see the lens work.
await page.evaluate(() => {
  document.querySelector(".hero-ground").style.background = "repeating-linear-gradient(90deg,#f7d774 0 18px,#2b2148 18px 36px)";
  document.body.style.background = "repeating-linear-gradient(90deg,#f7d774 0 18px,#2b2148 18px 36px)";
});
await new Promise((r) => setTimeout(r, 1200));
const shot = async (sel, name, hover) => {
  const el = await page.$(sel); if (!el) { console.log("missing", sel); return; }
  await el.evaluate((e) => e.scrollIntoView({ block: "center" }));
  await new Promise((r) => setTimeout(r, 600));
  if (hover) { await el.hover(); await new Promise((r) => setTimeout(r, 700)); }
  await el.screenshot({ path: `${out}/${name}.png` });
  console.log("shot", name);
};
await shot("a.glass", "s-button");
await shot("a.glass", "s-button-hover", true);
await shot("#strict .grid > :nth-child(6)", "s-lints");
await browser.close();

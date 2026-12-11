import puppeteer from "puppeteer-core";
const out = process.argv[2] ?? "shots";
import { mkdirSync } from "node:fs";
mkdirSync(out, { recursive: true });
const browser = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome-stable", headless: true, args: ["--no-sandbox", "--hide-scrollbars"] });
const page = await browser.newPage();
await page.setViewport({ width: 1400, height: 900, deviceScaleFactor: 2 });
await page.goto("http://127.0.0.1:1750/", { waitUntil: "networkidle0" });
await new Promise((r) => setTimeout(r, 4500));
const shot = async (sel, name, opts = {}) => {
  const el = await page.$(sel);
  if (!el) { console.log("missing", sel); return; }
  await el.evaluate((e) => e.scrollIntoView({ block: "center" }));
  await new Promise((r) => setTimeout(r, 900));
  if (opts.hover) { await el.hover(); await new Promise((r) => setTimeout(r, 700)); }
  await el.screenshot({ path: `${out}/${name}.png`, captureBeyondViewport: false });
  console.log("shot", name);
};
await shot("header", "el-header");
await shot("a.glass", "el-button");
await shot("a.glass", "el-button-hover", { hover: true });
await page.mouse.move(0, 0);
await shot("#strict .grid", "el-cards");
await shot("#strict .grid > :nth-child(6)", "el-lints-card", { hover: true });
await shot("#chapters .glass", "el-chapters");
await shot("#install", "el-install-section");
await page.goto("http://127.0.0.1:1750/docs/", { waitUntil: "networkidle0" });
await new Promise((r) => setTimeout(r, 1500));
await page.click(".search input");
await new Promise((r) => setTimeout(r, 400));
await shot(".search", "el-search");
await browser.close();

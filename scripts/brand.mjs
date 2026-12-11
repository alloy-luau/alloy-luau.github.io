// Renders the brand images of the site from their HTML sources in
// scripts/brand, with headless Chrome. `npm run brand` runs it. Set
// CHROME to use another browser binary.
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

import puppeteer from "puppeteer-core";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

/** The source page, the file under public/, the size in px, and
 *  whether the corners are round and clear. */
const JOBS = [
  ["banner.html", "alloy-embed-banner.png", 1200, 630, false],
  ["icon.html", "icon.png", 512, 512, true],
  ["icon.html", "apple-icon.png", 180, 180, false],
];

const browser = await puppeteer.launch({
  executablePath: process.env.CHROME ?? "/usr/bin/google-chrome-stable",
  headless: true,
  args: ["--no-sandbox", "--hide-scrollbars"],
});

for (const [source, out, width, height, round] of JOBS) {
  const page = await browser.newPage();

  await page.setViewport({ width, height, deviceScaleFactor: 1 });
  await page.goto(pathToFileURL(join(root, "scripts", "brand", source)).href, { waitUntil: "networkidle0" });
  await page.evaluate(() => document.fonts.ready);

  if (round) await page.evaluate(() => document.body.classList.add("round"));

  await page.screenshot({ path: join(root, "public", out), omitBackground: round });
  await page.close();
  console.log(`public/${out} ${width}x${height}`);
}

await browser.close();

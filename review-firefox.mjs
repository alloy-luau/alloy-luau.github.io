import puppeteer from "puppeteer-core";
const out = process.argv[2];
const browser = await puppeteer.launch({ browser: "firefox", executablePath: "/usr/bin/firefox", headless: true });
const page = await browser.newPage();
page.on("pageerror", (e) => console.log("pageerror:", e.message));
page.on("console", (m) => { if (m.type() === "error" || m.type() === "warn") console.log("console:", m.type(), m.text().slice(0, 200)); });
await page.setViewport({ width: 1400, height: 900 });
await page.goto("http://127.0.0.1:1750/", { waitUntil: "networkidle0" });
await new Promise((r) => setTimeout(r, 4000));
const info = await page.evaluate(() => {
  const glass = document.querySelector("a.glass");
  return {
    supportsUrl: CSS.supports("backdrop-filter", "url(#x)"),
    glassBackdrop: glass ? getComputedStyle(glass).backdropFilter : "no glass",
    glassInline: glass ? glass.style.backdropFilter : "",
    h1: document.querySelector("h1")?.textContent?.slice(0, 30),
    lensCount: document.querySelectorAll("filter[id^=lens-]").length,
  };
});
console.log(JSON.stringify(info));
const docs = await page.$("header nav a");
const b = await docs.boundingBox();
const onTop = await page.evaluate(([x, y]) => { const e = document.elementFromPoint(x, y); return e ? e.tagName + "." + String(e.className).slice(0, 50) : "none"; }, [b.x + b.width / 2, b.y + b.height / 2]);
console.log("on top of Docs:", onTop);
const header = await page.$("header");
await header.screenshot({ path: `${out}/ff-header.png` });
await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2);
await new Promise((r) => setTimeout(r, 2000));
console.log("url after click:", page.url());
await browser.close();

import { chromium } from "playwright";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
await page.waitForTimeout(1200);
const card = page.locator(".perspective-1000").first();
const box = await card.boundingBox();
await page.mouse.move(box.x + box.width * 0.2, box.y + box.height * 0.1);
await page.waitForTimeout(600);
console.log(
  await card.evaluate((el) => {
    const glare = el.querySelector("[style*='radial-gradient']");
    const s = glare ? getComputedStyle(glare) : null;
    return {
      radius: s?.borderRadius,
      overflow: s?.overflow,
      opacity: s?.opacity,
    };
  })
);
await card.screenshot({ path: "C:/Users/Samriddha/AppData/Local/Temp/opencode/shots/fix-card-only.png" });
await browser.close();

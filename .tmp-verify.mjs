import { chromium } from "playwright";

const browser = await chromium.launch();
const out = "C:/Users/Samriddha/AppData/Local/Temp/opencode/shots";

// Desktop hero hover
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
  await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
  await page.waitForTimeout(1500);
  const card = page.locator(".perspective-1000").first();
  const box = await card.boundingBox();
  await page.mouse.move(box.x + box.width * 0.5, box.y + box.height * 0.22);
  await page.waitForTimeout(700);
  await page.screenshot({ path: `${out}/fix-hero-hover.png` });
  await page.mouse.move(box.x + box.width * 0.82, box.y + box.height * 0.7);
  await page.waitForTimeout(600);
  await page.screenshot({ path: `${out}/fix-hero-hover2.png` });
  const text = await page.locator("body").innerText();
  console.log("em/en dashes in text:", /[\u2013\u2014]/.test(text));
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  console.log("overflow desktop:", overflow, "errors:", errors);
  await page.close();
}

// Scroll ambience snapshots
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
  await page.waitForTimeout(1200);
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  for (const [name, ratio] of [["amb-top", 0.02], ["amb-mid", 0.45], ["amb-bottom", 0.82]]) {
    await page.evaluate((y) => window.scrollTo(0, y), Math.round(height * ratio));
    await page.waitForTimeout(1200);
    const positions = await page.evaluate(() =>
      [...document.querySelectorAll(".fixed.inset-0.-z-10 .grid-lines, .fixed.inset-0.-z-10 [class*='animate-aurora']")]
        .slice(0, 3)
        .map((el) => getComputedStyle(el).backgroundPositionY)
    );
    console.log(name, positions);
    await page.screenshot({ path: `${out}/${name}.png` });
  }
  await page.close();
}

// Mobile overflow
{
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
  await page.waitForTimeout(900);
  const dims = await page.evaluate(() => ({
    doc: document.documentElement.scrollWidth,
    win: window.innerWidth,
  }));
  const text = await page.locator("body").innerText();
  console.log("mobile", dims, "dashes:", /[\u2013\u2014]/.test(text));
  await page.screenshot({ path: `${out}/fix-mobile-hero.png` });
  await page.close();
}

await browser.close();
console.log("done");

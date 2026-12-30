// Re-take the Orimiru demo screenshot used on the Projects section.
//   node scripts/capture-orimiru.mjs [x y]     (x, y = where to tap inside the photo, 0–1)
// The screenshot shows Kento's own public demo site; the sample photo in it is a U.S. Department
// of Agriculture photo (public domain). Review the PNG before committing it.
import { chromium } from '@playwright/test';

const URL =
  'https://orimiru.github.io/vision-playground/playground/count-anything?sample=vegetable-stand&lang=' +
  (process.env.DEMO_LANG ?? 'en');
const OUT = new globalThis.URL('../src/assets/projects/orimiru-count-anything.png', import.meta.url).pathname;
const [fx = 0.36, fy = 0.6] = process.argv.slice(2).map(Number);

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 2, locale: 'en-US' });
await page.goto(URL, { waitUntil: 'networkidle' });
const canvas = page.locator('canvas').first();
await canvas.waitFor({ state: 'visible', timeout: 30_000 });
await page.waitForTimeout(1500);
const box = await canvas.boundingBox();
await page.mouse.click(box.x + box.width * fx, box.y + box.height * fy);
await page.waitForTimeout(1500);
// Clip to the photo itself (with the highlighted matches). The result panel is left out
// on purpose: the site states the count in its own caption.
const b = await canvas.boundingBox();
await page.screenshot({ path: OUT, clip: { x: b.x, y: b.y, width: b.width, height: b.height }, fullPage: true });
const found = await page
  .locator('text=/^Found$/')
  .locator('xpath=following-sibling::*[1]')
  .innerText()
  .catch(() => '?');
console.log(`count shown on the page: ${found.split(/\s/)[0]}`);
console.log(`saved ${OUT} (tap at ${fx}, ${fy})`);
await browser.close();

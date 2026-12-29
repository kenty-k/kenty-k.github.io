// Take review screenshots of the built site into screenshots/ (git-ignored).
//   npm run build && npm run screenshots            → key pages, key sizes
//   npm run screenshots -- --all                    → every size in SIZES
//   BASE_URL=http://127.0.0.1:4321 npm run screenshots   (use a server that is already running)
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { chromium } from '@playwright/test';

const SIZES = [
  [375, 812],
  [390, 844],
  [430, 932],
  [768, 1024],
  [1440, 900],
  [1920, 1080],
];
const all = process.argv.includes('--all');
const sizes = all ? SIZES : [SIZES[1], SIZES[4]];
const pages = [
  ['home', '/en/'],
  ['home', '/ja/'],
  ['card', '/en/card/'],
  ['card', '/ja/card/'],
  ['404', '/404.html'],
];
const out = new URL('../screenshots/', import.meta.url).pathname;
mkdirSync(out, { recursive: true });

let server;
let base = process.env.BASE_URL;
if (!base) {
  const port = 4391;
  base = `http://127.0.0.1:${port}`;
  server = spawn('node', [new URL('./serve.mjs', import.meta.url).pathname, 'dist', String(port)], { stdio: 'ignore' });
  for (let i = 0; i < 50; i++) {
    try {
      if ((await fetch(base)).ok) break;
    } catch {
      await new Promise((r) => setTimeout(r, 200));
    }
  }
}

const browser = await chromium.launch();
try {
  for (const theme of ['light', 'dark']) {
    for (const [w, h] of sizes) {
      const ctx = await browser.newContext({
        viewport: { width: w, height: h },
        deviceScaleFactor: w < 800 ? 2 : 1,
        colorScheme: theme,
        reducedMotion: 'reduce',
      });
      const page = await ctx.newPage();
      for (const [name, url] of pages) {
        if (theme === 'dark' && name === '404') continue;
        const lang = url.includes('/ja/') ? 'ja' : 'en';
        await page.goto(base + url, { waitUntil: 'networkidle' });
        await page.evaluate(() => document.fonts.ready);
        const stem = `${out}${name}-${lang}-${w}x${h}-${theme}`;
        await page.screenshot({ path: `${stem}.png` }); // first screen
        if (name === 'home') {
          // Scroll through once so lazy-loaded images are present in the full-page capture.
          await page.evaluate(async () => {
            for (let y = 0; y < document.body.scrollHeight; y += 600) {
              window.scrollTo(0, y);
              await new Promise((r) => setTimeout(r, 40));
            }
            window.scrollTo(0, 0);
          });
          await page.waitForLoadState('networkidle');
          await page.screenshot({ path: `${stem}-full.png`, fullPage: true });
        }
      }
      await ctx.close();
    }
  }
} finally {
  await browser.close();
  server?.kill();
}
console.log(`screenshots written to ${out}`);

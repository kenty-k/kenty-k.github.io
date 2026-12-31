// Keep the personal site's demo list in step with the live Orimiru site.
//   npm run sync:orimiru           read the live Playground page, rewrite src/data/orimiru-demos.json
//   npm run sync:orimiru -- --check   exit 1 if the snapshot differs from the live site (no write)
// The list is read from what is actually published (titles, one-line descriptions, order and
// beta marks, in both languages), so only demos that are live can appear. A demo listed in
// `excludeDemos` in src/content/projects/orimiru.md is left out of the site.
// .github/workflows/sync-orimiru.yml runs this every day and redeploys when the list changed.
import { readFileSync, writeFileSync } from 'node:fs';
import { chromium } from '@playwright/test';

const BASE = 'https://orimiru.github.io/vision-playground';
const OUT = new URL('../src/data/orimiru-demos.json', import.meta.url).pathname;
const check = process.argv.includes('--check');

async function read(page, lang) {
  await page.goto(`${BASE}/playground?lang=${lang}`, { waitUntil: 'networkidle', timeout: 60_000 });
  await page.locator('[data-testid^="demo-card-"]').first().waitFor({ timeout: 30_000 });
  return page.locator('[data-testid^="demo-card-"]').evaluateAll((cards) =>
    cards.map((c) => ({
      id: c.getAttribute('data-testid').replace('demo-card-', ''),
      title: c.querySelector('h3')?.textContent?.trim() ?? '',
      description: c.querySelector('h3 + p')?.textContent?.trim() ?? '',
      badge: c.querySelector('.aspect-\\[16\\/10\\] > span')?.textContent?.trim() ?? '',
    })),
  );
}

const browser = await chromium.launch();
let en, ja;
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  en = await read(page, 'en');
  ja = await read(page, 'ja');
} finally {
  await browser.close();
}

// Refuse to write anything that looks wrong: an empty or partial read must never empty the site's list.
const problems = [];
if (en.length < 5) problems.push(`only ${en.length} demos found`);
if (en.length !== ja.length || en.some((d, i) => d.id !== ja[i]?.id))
  problems.push('English and Japanese lists differ');
for (const d of [...en, ...ja]) {
  if (!/^[a-z0-9-]+$/.test(d.id) || !d.title || !d.description) problems.push(`incomplete entry "${d.id}"`);
  if (/demos\.[a-z-]+\.(title|tagline)/.test(d.title + d.description)) problems.push(`untranslated text in "${d.id}"`);
}
if (problems.length) {
  console.error(`sync-orimiru: not updating — ${[...new Set(problems)].join('; ')}`);
  process.exit(2);
}

const demos = en.map((d, i) => ({
  id: d.id,
  url: `${BASE}/playground/${d.id}`,
  title: { en: d.title, ja: ja[i].title },
  description: { en: d.description, ja: ja[i].description },
  beta: /beta/i.test(d.badge),
}));
const next = JSON.stringify({ source: `${BASE}/playground`, demos }, null, 2) + '\n';
let current = '';
try {
  current = readFileSync(OUT, 'utf8');
} catch {
  /* first run */
}
if (next === current) {
  console.log(`sync-orimiru: up to date (${demos.length} demos)`);
} else if (check) {
  console.error(
    `sync-orimiru: the live site has ${demos.length} demos and differs from the snapshot — run "npm run sync:orimiru"`,
  );
  process.exit(1);
} else {
  writeFileSync(OUT, next);
  console.log(`sync-orimiru: wrote ${demos.length} demos to src/data/orimiru-demos.json`);
}

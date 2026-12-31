import { expect, test, type Page } from '@playwright/test';
import syncedDemos from '../../src/data/orimiru-demos.json' with { type: 'json' };

const isNarrow = (page: Page) => (page.viewportSize()?.width ?? 0) < 768;

/** No horizontal scrolling at any supported width. */
async function expectNoOverflow(page: Page) {
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow, 'page must not scroll horizontally').toBeLessThanOrEqual(1);
}

test.describe('home', () => {
  test('shows who, what and the three ways forward on the first screen', async ({ page }) => {
    await page.goto('/en/');
    await expect(page.getByRole('heading', { level: 1, name: 'Kento Kawai' })).toBeVisible();
    await expect(page.locator('header [data-logo]')).toBeVisible();
    await expect(page.getByText('AI & Robotics Research Engineer').first()).toBeVisible();
    await expect(page.getByText('Exploring how machines perceive, learn')).toBeVisible();
    await expect(page.getByRole('link', { name: /Explore my work/ })).toBeInViewport();
    await expect(page.getByRole('link', { name: /Try AI demos/ })).toBeInViewport();
    await expectNoOverflow(page);
  });

  test('every section is present and the page never overflows', async ({ page }) => {
    await page.goto('/en/');
    for (const id of ['about', 'research', 'projects', 'experience', 'exploring', 'beyond', 'contact']) {
      await expect(page.locator(`section#${id}`)).toHaveCount(1);
    }
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await expect(page.getByText('do not represent my employer')).toBeVisible();
    await expectNoOverflow(page);
    await page.goto('/ja/');
    await expectNoOverflow(page);
  });

  test('navigation scrolls to a section (mobile menu on narrow screens)', async ({ page }) => {
    await page.goto('/en/');
    if (isNarrow(page)) {
      const button = page.getByRole('button', { name: 'Menu' });
      await button.click();
      await expect(button).toHaveAttribute('aria-expanded', 'true');
      await page.locator('#mobile-menu').getByRole('link', { name: 'Projects' }).click();
      await expect(page.locator('#mobile-menu')).toBeHidden();
    } else {
      await expect(page.getByRole('button', { name: 'Menu' })).toBeHidden();
      await page.getByRole('navigation', { name: 'Primary' }).first().getByRole('link', { name: 'Projects' }).click();
    }
    await expect(page).toHaveURL(/#projects$/);
    await expect(page.getByRole('heading', { name: 'Independent projects' })).toBeInViewport();
  });

  test('mobile menu closes with Escape', async ({ page }) => {
    test.skip(!isNarrow(page), 'desktop has no menu button');
    await page.goto('/en/');
    await page.getByRole('button', { name: 'Menu' }).click();
    await expect(page.locator('#mobile-menu')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('#mobile-menu')).toBeHidden();
  });

  test('language switch keeps the section being read and is remembered', async ({ page }) => {
    await page.goto('/en/#projects');
    // wait for the smooth scroll to the anchor to settle
    await expect
      .poll(() => page.evaluate(() => document.getElementById('projects')!.getBoundingClientRect().top))
      .toBeLessThan(120);
    // el.click() rather than Playwright's click(): its scroll-into-view step scrolls a sticky
    // header's link towards the top of the document, which a real tap never does.
    await page.locator('header a[data-lang-switch]').evaluate((el: HTMLElement) => el.click());
    await expect(page).toHaveURL(/\/ja\/#projects$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'ja');
    await expect(page.getByRole('heading', { name: '個人プロジェクト' })).toBeInViewport();
    // "/" now follows the remembered choice
    await page.goto('/');
    await expect(page).toHaveURL(/\/ja\/$/);
  });

  test('theme toggle switches and persists', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'light' });
    await page.goto('/en/');
    const html = page.locator('html');
    await expect(html).toHaveAttribute('data-theme', 'light');
    const light = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    await page.locator('header [data-theme-toggle]').click();
    await expect(html).toHaveAttribute('data-theme', 'dark');
    const dark = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    expect(dark).not.toBe(light);
    await page.reload();
    await expect(html).toHaveAttribute('data-theme', 'dark');
  });

  test('follows the OS dark setting on first visit', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.goto('/en/');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  });

  test('external links open safely in a new tab', async ({ page }) => {
    await page.goto('/en/');
    const external = page.locator('a[href^="http"]:not([href^="http://127.0.0.1"])');
    const n = await external.count();
    expect(n).toBeGreaterThan(5);
    for (let i = 0; i < n; i++) {
      const a = external.nth(i);
      await expect(a).toHaveAttribute('target', '_blank');
      await expect(a).toHaveAttribute('rel', /noopener/);
      expect(await a.getAttribute('href')).toMatch(/^https:\/\//);
    }
  });

  test('Orimiru is featured with working demo links', async ({ page }) => {
    await page.goto('/en/');
    const project = page.locator('[data-project="orimiru"]');
    await expect(project.getByRole('heading', { name: 'Orimiru' })).toBeVisible();
    await expect(project.getByText('Independent project ·')).toBeVisible();
    await expect(project.locator('[data-cta="spotlight"]')).toHaveAttribute(
      'href',
      'https://orimiru.github.io/vision-playground/playground/count-anything?sample=vegetable-stand',
    );
    await expect(project.locator('[data-cta="project"]')).toHaveAttribute(
      'href',
      'https://orimiru.github.io/vision-playground/',
    );
    await expect(page.locator('[data-cta="demo"]')).toHaveAttribute('href', /orimiru\.github\.io/);
    // the demo list mirrors the snapshot of the live Orimiru site (spotlight demo not repeated)
    const listed = await project
      .locator('[data-demo-list] a')
      .evaluateAll((as) => as.map((a) => a.getAttribute('href')));
    expect(listed).toEqual(syncedDemos.demos.filter((d) => d.id !== 'count-anything').map((d) => d.url));
    const img = project.locator('img').first();
    await img.scrollIntoViewIfNeeded();
    await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
  });

  test('verified publications are listed with the author highlighted', async ({ page }) => {
    await page.goto('/en/');
    const pubs = page.locator('[data-publication]');
    await expect(pubs).toHaveCount(2);
    const pub = pubs.first(); // featured paper comes first
    await expect(
      pub.getByRole('heading', { name: 'Efficient Burst Super-Resolution with One-step Diffusion' }),
    ).toBeVisible();
    await expect(pub.locator('strong', { hasText: 'Kento Kawai' })).toBeVisible();
    await expect(pub.getByRole('link', { name: /Paper \(PDF\)/ })).toHaveAttribute('href', /openaccess\.thecvf\.com/);
    await pub.getByText('BibTeX').click();
    await expect(pub.locator('pre')).toContainText('@InProceedings{Kawai_2025_CVPR');
    const report = pubs.nth(1);
    await expect(report.getByText('Challenge report', { exact: true })).toBeVisible();
    await expect(report.locator('strong', { hasText: 'Kento Kawai' })).toBeVisible();
  });

  test('configured contact details are shown; unset ones are hidden, never faked', async ({ page }) => {
    await page.goto('/en/');
    const contact = page.locator('#contact');
    await expect(contact.locator('[data-contact="email"] a')).toHaveAttribute(
      'href',
      'mailto:kento.kawai.work@gmail.com',
    );
    await expect(contact.locator('[data-contact="github"] a')).toHaveAttribute('href', 'https://github.com/kenty-k');
    await expect(contact.locator('[data-contact="orimiru"]')).toBeVisible();
    await expect(contact.locator('[data-contact-pending]')).toHaveCount(0);
    await expect(contact.locator('[data-contact="linkedin"] a')).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/kento-kawai-80744936a/',
    );
    for (const key of ['googleScholar', 'x']) {
      await expect(contact.locator(`[data-contact="${key}"]`)).toHaveCount(0);
    }
    await expect(page.locator('a[href*="scholar.google"]')).toHaveCount(0);
  });

  test('profile photo is shown and loads', async ({ page }) => {
    await page.goto('/en/');
    const photo = page.locator('[data-profile-photo]');
    await expect(photo).toBeVisible();
    await expect(photo).toHaveAttribute('alt', 'Kento Kawai');
    await expect.poll(() => photo.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
    await expect(page.locator('.burst svg')).toBeVisible();
    // the illustration is decorative: hidden from assistive technology, no caption
    await expect(page.locator('.burst')).toHaveAttribute('aria-hidden', 'true');
    await expect(page.locator('.burst')).toHaveText('');
  });

  test('share button copies the link where the share sheet is unavailable', async ({ page, browserName }) => {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, 'share', { value: undefined, configurable: true });
      (window as unknown as { __copied: string[] }).__copied = [];
      Object.defineProperty(navigator, 'clipboard', {
        value: { writeText: async (t: string) => void (window as unknown as { __copied: string[] }).__copied.push(t) },
        configurable: true,
      });
    });
    await page.goto('/en/');
    await page.locator('#contact [data-share]').click();
    await expect(page.locator('#contact [data-share-label]')).toHaveText('Link copied');
    const copied = await page.evaluate(() => (window as unknown as { __copied: string[] }).__copied);
    expect(copied[0], browserName).toMatch(/\/en\/$/);
  });

  test('share button uses the native share sheet when present', async ({ page }) => {
    await page.addInitScript(() => {
      (window as unknown as { __shared: unknown[] }).__shared = [];
      Object.defineProperty(navigator, 'share', {
        value: async (d: unknown) => void (window as unknown as { __shared: unknown[] }).__shared.push(d),
        configurable: true,
      });
    });
    await page.goto('/ja/');
    await page.locator('#contact [data-share]').click();
    const shared = await page.evaluate(() => (window as unknown as { __shared: { url: string }[] }).__shared);
    expect(shared[0].url).toMatch(/\/ja\/$/);
  });
});

test.describe('language routing', () => {
  test('"/" sends Japanese browsers to /ja/', async ({ browser }) => {
    const ctx = await browser.newContext({ locale: 'ja-JP' });
    const page = await ctx.newPage();
    await page.goto('/');
    await expect(page).toHaveURL(/\/ja\/$/);
    await expect(page.getByRole('heading', { level: 1, name: '河合 健斗' })).toBeVisible();
    await ctx.close();
  });

  test('"/" sends everyone else to /en/', async ({ browser }) => {
    const ctx = await browser.newContext({ locale: 'fr-FR' });
    const page = await ctx.newPage();
    await page.goto('/');
    await expect(page).toHaveURL(/\/en\/$/);
    await ctx.close();
  });

  test('"/card/" redirects to the card in the right language', async ({ browser }) => {
    const ctx = await browser.newContext({ locale: 'ja-JP' });
    const page = await ctx.newPage();
    await page.goto('/card/');
    await expect(page).toHaveURL(/\/ja\/card\/$/);
    await ctx.close();
  });

  test('"/" works without JavaScript', async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false });
    const page = await ctx.newPage();
    await page.goto('/');
    await expect(page).toHaveURL(/\/en\/$/);
    await ctx.close();
  });
});

test.describe('quick profile card', () => {
  for (const lang of ['en', 'ja'] as const) {
    test(`fits the essentials on the first screen (${lang})`, async ({ page }) => {
      await page.goto(`/${lang}/card/`);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(lang === 'ja' ? '河合 健斗' : 'Kento Kawai');
      await expect(page.getByText(lang === 'ja' ? 'Kento Kawai' : '河合 健斗').first()).toBeVisible();
      for (const key of ['demo', 'vcard', 'full']) {
        await expect(page.locator(`[data-card="${key}"]`)).toBeInViewport({ ratio: 1 });
      }
      await expect(page.locator('[data-card="demo"]')).toHaveAttribute(
        'href',
        /count-anything\?sample=vegetable-stand$/,
      );
      await expect(page.locator('[data-profile-photo]')).toBeVisible();
      await expect(page.locator('[data-monogram]')).toHaveCount(0);
      await expectNoOverflow(page);
    });
  }

  test('tap targets are at least 44px tall', async ({ page }) => {
    await page.goto('/en/card/');
    for (const el of await page.locator('a.btn, button.btn, [data-card-links] a').all()) {
      const box = await el.boundingBox();
      expect(box?.height ?? 0).toBeGreaterThanOrEqual(44);
    }
  });

  test('"Full profile" leads to the home page', async ({ page }) => {
    await page.goto('/en/card/');
    await page.locator('[data-card="full"]').click();
    await expect(page).toHaveURL(/\/en\/$/);
  });

  test('vCard downloads and contains only public details', async ({ page, request }) => {
    await page.goto('/en/card/');
    const link = page.locator('[data-card="vcard"]');
    await expect(link).toHaveAttribute('download', 'kento-kawai.vcf');
    const res = await request.get((await link.getAttribute('href')) ?? '');
    expect(res.status()).toBe(200);
    const text = await res.text();
    expect(text).toMatch(/^BEGIN:VCARD\r\nVERSION:3\.0\r\n/);
    expect(text).toContain('FN:Kento Kawai');
    expect(text).toContain('N:Kawai;Kento;;;');
    expect(text).toContain('河合 健斗');
    expect(text).toContain('https://orimiru.github.io/vision-playground/');
    expect(text.trimEnd()).toMatch(/END:VCARD$/);
    expect(text).toContain('EMAIL;TYPE=INTERNET:kento.kawai.work@gmail.com');
    expect(text).toContain('https://github.com/kenty-k');
    expect(text).not.toMatch(/^(TEL|ADR|BDAY|ORG)[;:]/m);
    expect(text).not.toMatch(/toyota\.co\.jp/i);
  });
});

test.describe('seo and metadata', () => {
  test('each language has title, description, canonical, hreflang and Open Graph', async ({ page }) => {
    for (const lang of ['en', 'ja'] as const) {
      await page.goto(`/${lang}/`);
      await expect(page).toHaveTitle(/Kento Kawai/);
      expect((await page.locator('meta[name="description"]').getAttribute('content'))?.length).toBeGreaterThan(40);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://site.test/${lang}/`);
      await expect(page.locator('link[hreflang="en"]')).toHaveAttribute('href', 'https://site.test/en/');
      await expect(page.locator('link[hreflang="ja"]')).toHaveAttribute('href', 'https://site.test/ja/');
      await expect(page.locator('link[hreflang="x-default"]')).toHaveAttribute('href', 'https://site.test/');
      await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', 'https://site.test/og.png');
      await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary_large_image');
      await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
    }
  });

  test('Person structured data is valid and free of unset links', async ({ page }) => {
    await page.goto('/en/');
    const data = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent()) ?? '{}');
    expect(data['@type']).toBe('Person');
    expect(data.name).toBe('Kento Kawai');
    expect(data.alternateName).toBe('河合 健斗');
    expect(data.url).toBe('https://site.test/en/');
    for (const url of data.sameAs ?? []) expect(url).toMatch(/^https:\/\//);
  });

  test('static files: og image, favicon, robots.txt, sitemap', async ({ request }) => {
    for (const path of ['/og.png', '/favicon.svg', '/favicon.ico', '/icons/apple-touch-icon.png']) {
      expect((await request.get(path)).status(), path).toBe(200);
    }
    const robots = await (await request.get('/robots.txt')).text();
    expect(robots).toContain('Sitemap: https://site.test/sitemap-index.xml');
    const sitemap = await (await request.get('/sitemap-0.xml')).text();
    expect(sitemap).toContain('https://site.test/en/');
    expect(sitemap).toContain('https://site.test/ja/card/');
    expect(sitemap).toContain('hreflang="ja"');
  });
});

test.describe('404', () => {
  test('unknown URLs show the not-found page with a way home', async ({ page }) => {
    const res = await page.goto('/en/no-such-page/');
    expect(res?.status()).toBe(404);
    await expect(page.getByRole('heading', { level: 1, name: 'Page not found' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'ページが見つかりません' })).toBeVisible();
    await page.getByRole('link', { name: 'Go to the home page' }).click();
    await expect(page).toHaveURL(/\/en\/$/);
  });
});

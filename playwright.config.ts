import { existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { defineConfig, webkit } from '@playwright/test';

// E2E runs against a production build made with a throw-away public URL, so canonical URLs,
// hreflang, the sitemap and robots.txt are exercised. It is built into dist-e2e/ — never
// into dist/, so a test build cannot be deployed by mistake.
const PORT = Number(process.env.E2E_PORT ?? 4322);
export const E2E_SITE_URL = 'https://site.test';

// On hosts without WebKit's system libraries, `npm run setup:webkit` stages them in
// .tools/webkit-libs and WebKit is started through scripts/webkit-run.sh.
const webkitLibs = resolve(import.meta.dirname, '.tools/webkit-libs');
const webkitLaunch = existsSync(webkitLibs)
  ? {
      executablePath: resolve(import.meta.dirname, 'scripts/webkit-run.sh'),
      env: {
        ...process.env,
        SITE_WEBKIT_LIBS: webkitLibs,
        SITE_WEBKIT_DIR: dirname(webkit.executablePath()),
      } as Record<string, string>,
    }
  : {};

const size = (width: number, height: number) => ({ viewport: { width, height } });
const mobile = { isMobile: true, hasTouch: true, deviceScaleFactor: 2 };

export default defineConfig({
  testDir: './tests/e2e',
  outputDir: 'test-results',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list']],
  timeout: 30_000,
  use: {
    baseURL: `http://127.0.0.1:${PORT}`,
    trace: 'retain-on-failure',
    locale: 'en-US',
  },
  webServer: {
    command: `npx astro build --outDir dist-e2e && node scripts/verify-build.mjs dist-e2e && node scripts/serve.mjs dist-e2e ${PORT}`,
    url: `http://127.0.0.1:${PORT}/en/`,
    reuseExistingServer: false,
    timeout: 180_000,
    env: { SITE_URL: E2E_SITE_URL, ASTRO_TELEMETRY_DISABLED: '1' },
  },
  projects: [
    // Chromium at every size the site is designed for
    { name: 'chromium-375', use: { browserName: 'chromium', ...size(375, 812), ...mobile } },
    { name: 'chromium-390', use: { browserName: 'chromium', ...size(390, 844), ...mobile } },
    { name: 'chromium-430', use: { browserName: 'chromium', ...size(430, 932), ...mobile } },
    { name: 'chromium-768', use: { browserName: 'chromium', ...size(768, 1024) } },
    { name: 'chromium-1440', use: { browserName: 'chromium', ...size(1440, 900) } },
    { name: 'chromium-1920', use: { browserName: 'chromium', ...size(1920, 1080) } },
    // WebKit (Safari engine) at the phone and desktop sizes
    { name: 'webkit-390', use: { browserName: 'webkit', ...size(390, 844), ...mobile, launchOptions: webkitLaunch } },
    { name: 'webkit-1440', use: { browserName: 'webkit', ...size(1440, 900), launchOptions: webkitLaunch } },
  ],
});

// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { resolveSite } from './src/config/site.resolve.mjs';

const { url, base } = resolveSite();

// https://astro.build/config
export default defineConfig({
  // `site` stays undefined until a public URL is set in src/config/site.config.json
  // (or SITE_URL). Canonical URLs, hreflang, the sitemap and QR codes all depend on it.
  site: url || undefined,
  base,
  trailingSlash: 'always',
  integrations: url
    ? [
        sitemap({
          // "/" and "/card/" only redirect to a language; keep them out of the sitemap.
          filter: (page) => /\/(en|ja)\//.test(page),
          i18n: { defaultLocale: 'en', locales: { en: 'en', ja: 'ja' } },
        }),
      ]
    : [],
  vite: { plugins: [tailwindcss()] },
  devToolbar: { enabled: false },
});

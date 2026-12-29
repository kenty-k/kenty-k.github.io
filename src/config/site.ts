/**
 * Site-level settings. Edit `site.config.json` (not this file) to set the public URL.
 */
import config from './site.config.json';
import { resolveSite } from './site.resolve.mjs';

// The JSON is imported (not read from disk) so it survives bundling.
const resolved = resolveSite(process.env, config);

export const site = {
  /** Public origin, e.g. https://username.github.io — '' until configured. */
  url: resolved.url,
  /** Base path, '/' for <username>.github.io or a custom domain. */
  base: resolved.base,
  isPublic: resolved.isPublic,
  name: 'Kento Kawai',
  locales: ['en', 'ja'] as const,
  defaultLocale: 'en' as const,
  /** Shown in the footer. Build time, so it follows every deploy. */
  lastUpdated: new Date(),
};

export type Locale = (typeof site.locales)[number];

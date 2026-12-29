// Single place that decides the public URL of the site.
// Used by astro.config.mjs, the QR generator and the build verifier (plain Node, no TS).
//
// Priority: SITE_URL / SITE_BASE env  >  customDomain  >  url  >  githubUsername
// Nothing is guessed: with everything empty, `url` is '' and URL-dependent output
// (canonical, hreflang, sitemap, QR codes) is skipped rather than pointing somewhere wrong.
import { readFileSync } from 'node:fs';

/** Read site.config.json from disk (Node scripts and astro.config.mjs only). */
export function loadSiteConfig() {
  return JSON.parse(readFileSync(new URL('./site.config.json', import.meta.url), 'utf8'));
}

const clean = (u) => u.trim().replace(/\/+$/, '');

export function resolveSite(env = process.env, config = loadSiteConfig()) {
  let url = '';
  if (env.SITE_URL) url = clean(env.SITE_URL);
  else if (config.customDomain) url = `https://${clean(config.customDomain).replace(/^https?:\/\//, '')}`;
  else if (config.url) url = clean(config.url);
  else if (config.githubUsername) url = `https://${config.githubUsername.trim()}.github.io`;

  if (url && !/^https?:\/\/[^\s/]+$/.test(url)) {
    throw new Error(`Site URL must be an origin like https://example.com (got "${url}"). Put sub-paths in "base".`);
  }

  let base = (env.SITE_BASE ?? config.base ?? '/').trim() || '/';
  if (!base.startsWith('/')) base = `/${base}`;
  if (!base.endsWith('/')) base = `${base}/`;

  return { url, base, customDomain: (config.customDomain || '').trim(), isPublic: Boolean(url) };
}

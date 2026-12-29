import type { APIRoute } from 'astro';
import { site } from '../config/site.ts';
import { absoluteUrl } from '../i18n/index.ts';

// Until a public URL is configured the build is a preview: keep crawlers out.
export const GET: APIRoute = () => {
  const lines = site.isPublic
    ? ['User-agent: *', 'Allow: /', '', `Sitemap: ${absoluteUrl('/sitemap-index.xml')}`]
    : ['User-agent: *', 'Disallow: /'];
  return new Response(lines.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};

/**
 * /downloads/kento-kawai.vcf — generated from src/config/profile.ts at build time.
 * Unset contact details are simply absent; there is no phone number or address field.
 */
import type { APIRoute } from 'astro';
import { profile } from '../../config/profile.ts';
import { site } from '../../config/site.ts';
import { absoluteUrl } from '../../i18n/index.ts';
import { buildVCard } from '../../lib/vcard.ts';

export const GET: APIRoute = () => {
  const l = profile.links;
  const body = buildVCard({
    givenName: profile.givenName,
    familyName: profile.familyName,
    fullName: profile.name,
    nativeName: profile.nameJa,
    title: profile.role.en,
    email: l.email,
    urls: [
      { label: 'Website', url: absoluteUrl('/') ?? '' },
      { label: 'LinkedIn', url: l.linkedin },
      { label: 'GitHub', url: l.github },
      { label: 'Google Scholar', url: l.googleScholar },
      { label: 'Orimiru (AI demos)', url: l.orimiru },
    ],
    note: 'Computer vision, robot learning, physical AI. Personal contact card.',
    revision: site.lastUpdated.toISOString().replace(/\.\d+Z$/, 'Z'),
  });
  return new Response(body, {
    headers: {
      'Content-Type': 'text/vcard; charset=utf-8',
      'Content-Disposition': 'attachment; filename="kento-kawai.vcf"',
    },
  });
};

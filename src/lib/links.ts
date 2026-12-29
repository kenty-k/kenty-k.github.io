import { profile, type LinkKey } from '../config/profile.ts';

export interface ContactLink {
  key: LinkKey;
  href: string;
  /** Short human-readable form of the destination, e.g. "github.com/name". */
  display: string;
  external: boolean;
}

const ORDER: LinkKey[] = ['email', 'linkedin', 'github', 'googleScholar', 'x', 'orimiru', 'orimiruGithub'];

function isValidEmail(v: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

/**
 * Contact links that are actually configured. Empty values are dropped, so an unset
 * LinkedIn or e-mail never renders as a dead or made-up link.
 */
export function contactLinks(links: Record<LinkKey, string> = profile.links, only?: LinkKey[]): ContactLink[] {
  const out: ContactLink[] = [];
  for (const key of only ?? ORDER) {
    const value = (links[key] ?? '').trim();
    if (!value) continue;
    if (key === 'email') {
      if (!isValidEmail(value)) throw new Error(`profile.links.email is not a valid address: "${value}"`);
      out.push({ key, href: `mailto:${value}`, display: value, external: false });
      continue;
    }
    let url: URL;
    try {
      url = new URL(value);
    } catch {
      throw new Error(`profile.links.${key} must be a full URL (https://…), got "${value}"`);
    }
    if (url.protocol !== 'https:') throw new Error(`profile.links.${key} must use https`);
    const display = `${url.hostname.replace(/^www\./, '')}${url.pathname.replace(/\/$/, '')}`;
    out.push({ key, href: url.toString(), display, external: true });
  }
  return out;
}

/** True when at least one way to reach Kento directly (not just a project link) is set. */
export function hasDirectContact(links: Record<LinkKey, string> = profile.links): boolean {
  return (['email', 'linkedin', 'github', 'x'] as LinkKey[]).some((k) => (links[k] ?? '').trim());
}

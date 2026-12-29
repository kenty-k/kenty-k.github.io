import { describe, expect, it } from 'vitest';
import { resolveSite } from '../../src/config/site.resolve.mjs';
import { contactLinks, hasDirectContact } from '../../src/lib/links.ts';
import { qrTargets } from '../../scripts/generate-qr.mjs';
import { ui } from '../../src/i18n/ui.ts';
import { profile } from '../../src/config/profile.ts';

const none = { email: '', linkedin: '', github: '', googleScholar: '', x: '', orimiru: '', orimiruGithub: '' };

describe('resolveSite', () => {
  it('stays empty when nothing is configured — no guessed URL', () => {
    expect(resolveSite({}, { url: '', base: '/', githubUsername: '', customDomain: '' })).toMatchObject({
      url: '',
      base: '/',
      isPublic: false,
    });
  });
  it('derives <username>.github.io', () => {
    expect(resolveSite({}, { githubUsername: 'someone' }).url).toBe('https://someone.github.io');
  });
  it('prefers a custom domain, and SITE_URL over everything', () => {
    expect(resolveSite({}, { githubUsername: 'someone', customDomain: 'kento.dev' }).url).toBe('https://kento.dev');
    expect(resolveSite({ SITE_URL: 'https://x.test/' }, { customDomain: 'kento.dev' }).url).toBe('https://x.test');
  });
  it('normalises the base path', () => {
    expect(resolveSite({}, { url: 'https://a.test', base: 'repo' }).base).toBe('/repo/');
  });
  it('rejects a URL with a path', () => {
    expect(() => resolveSite({}, { url: 'https://a.test/repo' })).toThrow(/origin/);
  });
});

describe('contactLinks', () => {
  it('returns nothing for empty settings', () => {
    expect(contactLinks(none)).toEqual([]);
    expect(hasDirectContact(none)).toBe(false);
  });
  it('builds mailto and display text', () => {
    const links = contactLinks({ ...none, email: 'me@kento.dev', github: 'https://github.com/someone/' });
    expect(links).toEqual([
      { key: 'email', href: 'mailto:me@kento.dev', display: 'me@kento.dev', external: false },
      { key: 'github', href: 'https://github.com/someone/', display: 'github.com/someone', external: true },
    ]);
  });
  it('fails loudly on malformed values instead of rendering a broken link', () => {
    expect(() => contactLinks({ ...none, linkedin: 'linkedin.com/in/x' })).toThrow(/full URL/);
    expect(() => contactLinks({ ...none, email: 'not-an-address' })).toThrow(/valid address/);
    expect(() => contactLinks({ ...none, github: 'http://github.com/x' })).toThrow(/https/);
  });
});

describe('qrTargets', () => {
  it('generates no code for this site until a public URL exists', () => {
    const { targets, skipped } = qrTargets(
      { url: '', base: '/' },
      { ...none, orimiru: 'https://orimiru.github.io/vision-playground/' },
    );
    expect(targets.map((t) => t.name)).toEqual(['vision-playground']);
    expect(skipped.map((s) => s.name)).toEqual(['home', 'card', 'linkedin']);
  });
  it('uses the configured URL and base', () => {
    const { targets } = qrTargets(
      { url: 'https://kento.dev', base: '/' },
      { ...none, linkedin: 'https://www.linkedin.com/in/x' },
    );
    expect(targets).toEqual([
      { name: 'home', url: 'https://kento.dev/' },
      { name: 'card', url: 'https://kento.dev/card/' },
      { name: 'linkedin', url: 'https://www.linkedin.com/in/x' },
    ]);
  });
  it('refuses local or placeholder hosts', () => {
    expect(() => qrTargets({ url: 'https://site.test', base: '/' }, none)).toThrow(/non-public/);
    expect(() => qrTargets({ url: 'http://kento.dev', base: '/' }, none)).toThrow(/https/);
  });
});

describe('content rules', () => {
  it('English and Japanese interface strings have the same keys', () => {
    expect(Object.keys(ui.ja).sort()).toEqual(Object.keys(ui.en).sort());
  });
  it('profile holds no employer e-mail address', () => {
    expect(JSON.stringify(profile)).not.toMatch(/toyota\.co\.jp|toyota-ti\.ac\.jp/i);
  });
});

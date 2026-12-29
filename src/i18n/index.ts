import { site, type Locale } from '../config/site.ts';
import { ui, type UiKey } from './ui.ts';

export const locales = site.locales;
export type { Locale };

export function isLocale(value: string | undefined): value is Locale {
  return (locales as readonly string[]).includes(value ?? '');
}

/** Translator for interface strings. */
export function useT(lang: Locale) {
  return (key: UiKey): string => ui[lang][key];
}

/** Pick the right language from a `{ en, ja }` content field. */
export function pick<T>(value: { en: T; ja: T }, lang: Locale): T {
  return value[lang];
}

export const otherLocale = (lang: Locale): Locale => (lang === 'en' ? 'ja' : 'en');

/** Site-internal path with the configured base, e.g. path('/en/card/') → '/en/card/'. */
export function path(p: string): string {
  const base = site.base.replace(/\/$/, '');
  return `${base}${p.startsWith('/') ? p : `/${p}`}`;
}

/** Absolute URL for canonical / hreflang / Open Graph. undefined until a site URL is set. */
export function absoluteUrl(p: string): string | undefined {
  return site.url ? `${site.url}${path(p)}` : undefined;
}

export function formatDate(date: Date, lang: Locale): string {
  return new Intl.DateTimeFormat(lang === 'ja' ? 'ja-JP' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'Asia/Tokyo',
  }).format(date);
}

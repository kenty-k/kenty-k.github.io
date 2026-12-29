export interface ResolvedSite {
  url: string;
  base: string;
  customDomain: string;
  isPublic: boolean;
}
export function resolveSite(
  env?: Record<string, string | undefined>,
  config?: { url?: string; base?: string; githubUsername?: string; customDomain?: string },
): ResolvedSite;
export function loadSiteConfig(): { url?: string; base?: string; githubUsername?: string; customDomain?: string };

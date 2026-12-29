export function qrTargets(
  site: { url: string; base: string },
  links: Record<string, string>,
): { targets: { name: string; url: string }[]; skipped: { name: string; reason: string }[] };
export function generate(
  outDir: string,
  site: { url: string; base: string },
  links: Record<string, string>,
): ReturnType<typeof qrTargets>;

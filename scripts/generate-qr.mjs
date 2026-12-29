// Generate QR codes locally (SVG + 2048px PNG) into qr/ — no external service involved.
//   npm run generate:qr
// Codes for this site are produced only once a public URL is configured in
// src/config/site.config.json (or SITE_URL): a QR code printed on a business card cannot be
// corrected later, so nothing is generated for an address that is not final.
import { mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import QRCode from 'qrcode';
import { resolveSite } from '../src/config/site.resolve.mjs';

/** Decide which codes can be generated. Pure — unit-tested in tests/unit/qr.test.ts. */
export function qrTargets(site, links) {
  const targets = [];
  const skipped = [];
  const base = site.url ? `${site.url}${site.base}` : '';
  const add = (name, url, reason) => (url ? targets.push({ name, url }) : skipped.push({ name, reason }));
  add('home', base, 'site URL not configured');
  add('card', base ? `${base}card/` : '', 'site URL not configured');
  add('vision-playground', links.orimiru, 'profile.links.orimiru is empty');
  add('linkedin', links.linkedin, 'profile.links.linkedin is empty');
  for (const t of targets) {
    const u = new URL(t.url);
    if (u.protocol !== 'https:') throw new Error(`QR target "${t.name}" must be https (got ${t.url})`);
    if (/^(localhost|127\.|0\.0\.0\.0)/.test(u.hostname) || /\.(test|example|invalid|local)$/.test(u.hostname)) {
      throw new Error(`QR target "${t.name}" points to a non-public host (${u.hostname})`);
    }
  }
  return { targets, skipped };
}

export async function generate(outDir, site, links) {
  const { targets, skipped } = qrTargets(site, links);
  rmSync(outDir, { recursive: true, force: true });
  mkdirSync(outDir, { recursive: true });
  // Error correction "Q" (25%) survives print wear; margin 4 is the standard quiet zone.
  const opts = { errorCorrectionLevel: 'Q', margin: 4, color: { dark: '#1c1d1fff', light: '#ffffffff' } };
  for (const t of targets) {
    writeFileSync(`${outDir}/${t.name}.svg`, await QRCode.toString(t.url, { ...opts, type: 'svg' }));
    writeFileSync(`${outDir}/${t.name}.png`, await QRCode.toBuffer(t.url, { ...opts, type: 'png', width: 2048 }));
  }
  writeFileSync(
    `${outDir}/README.txt`,
    [
      'QR codes generated ' + new Date().toISOString(),
      '',
      ...targets.map((t) => `${t.name}: ${t.url}`),
      ...skipped.map((s) => `${s.name}: NOT GENERATED (${s.reason})`),
      '',
    ].join('\n'),
  );
  return { targets, skipped };
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { profile } = await import('../src/config/profile.ts');
  const out = new URL('../qr', import.meta.url).pathname;
  const { targets, skipped } = await generate(out, resolveSite(), profile.links);
  for (const t of targets) console.log(`  ✓ qr/${t.name}.svg  qr/${t.name}.png  → ${t.url}`);
  for (const s of skipped) console.log(`  – ${s.name}: not generated (${s.reason})`);
  if (skipped.some((s) => s.name === 'home')) {
    console.log('\nSet "githubUsername", "url" or "customDomain" in src/config/site.config.json, then run this again.');
  }
  console.log('\nScan every code with a phone before sending anything to print.');
}

// Runs after `astro build`. Fails the build when the output breaks a project rule:
//   - draft content leaked into the public site
//   - an employer e-mail address or a placeholder link slipped in
//   - Japanese text contains stray spaces from line-wrapped source
// Usage: node scripts/verify-build.mjs [distDir]
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';
import { resolveSite } from '../src/config/site.resolve.mjs';

const root = new URL('..', import.meta.url).pathname;
const dist = join(root, process.argv[2] ?? 'dist');
if (!existsSync(dist)) {
  console.error(`verify-build: ${dist} does not exist — run the build first`);
  process.exit(1);
}

const walk = (dir) =>
  readdirSync(dir).flatMap((f) => (statSync(join(dir, f)).isDirectory() ? walk(join(dir, f)) : [join(dir, f)]));
const files = walk(dist);
const pages = files
  .filter((f) => /\.(html|vcf|txt|xml)$/.test(f))
  .map((f) => ({ file: relative(dist, f), text: readFileSync(f, 'utf8') }));
const errors = [];
const warnings = [];

// 1. Drafts: titles of draft entries must not appear anywhere in the output.
const contentDir = join(root, 'src/content');
for (const f of walk(contentDir).filter((f) => f.endsWith('.md'))) {
  const src = readFileSync(f, 'utf8');
  const fm = src.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '';
  const isDraft = /^draft:\s*true\s*$/m.test(fm) || /^status:\s*draft\s*$/m.test(fm);
  if (!isDraft) continue;
  const title = fm.match(/^title:\s*['"]?(.+?)['"]?\s*$/m)?.[1];
  if (!title) continue;
  for (const p of pages)
    if (p.text.includes(title)) errors.push(`draft "${title}" (${relative(root, f)}) appears in ${p.file}`);
}

// 2. Things that must never be published.
const forbidden = [
  [/[\w.+-]+@(?:mail\.)?toyota\.co\.jp/i, 'employer e-mail address'],
  [/@toyota-ti\.ac\.jp/i, 'university e-mail address'],
  [/https?:\/\/(?:www\.)?example\.(?:com|org|net)/i, 'placeholder URL'],
  [/(?:name|you|your-?name|username)@example\./i, 'placeholder e-mail'],
  [/lorem ipsum/i, 'placeholder text'],
  [/\bTEL[;:]/, 'phone number in vCard'],
  [/\bADR[;:]/, 'postal address in vCard'],
  [/\bBDAY[;:]/, 'birthday in vCard'],
];
for (const p of pages)
  for (const [re, what] of forbidden) if (re.test(p.text)) errors.push(`${what} found in ${p.file}`);

// 3. Japanese pages: a space right after 。 or 、 means a paragraph was hard-wrapped in the source.
for (const p of pages.filter((p) => p.file.startsWith('ja/'))) {
  const body = p.text.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<[^>]+>/g, '');
  const hit = body.match(/.{0,12}[。、] [^\s<].{0,8}/);
  if (hit)
    errors.push(
      `stray space in Japanese text of ${p.file}: “${hit[0]}” — keep each Japanese paragraph on one source line`,
    );
}

// 4. Image metadata: EXIF/GPS must not ship.
for (const f of files.filter((f) => /\.(jpe?g|png|webp|avif)$/i.test(f))) {
  const buf = readFileSync(f);
  if (buf.includes(Buffer.from('Exif\0\0')))
    errors.push(`${relative(dist, f)} contains EXIF metadata — export the image without metadata`);
}

// 4b. Source images are public once the repository is: no EXIF there either.
for (const f of walk(join(root, 'src/assets')).filter(
  (f) => /\.(jpe?g|png|webp|avif|heic)$/i.test(f) && !/\/IMG_/.test(f),
)) {
  if (readFileSync(f).includes(Buffer.from('Exif\0\0')))
    errors.push(`${relative(root, f)} contains EXIF metadata — re-export it without metadata before committing`);
}

// 5. Public URL.
const site = resolveSite();
if (!site.isPublic) {
  warnings.push(
    'no public URL configured (src/config/site.config.json) — pages are marked noindex; canonical, hreflang, sitemap and QR codes are skipped. Fine for local work, not for deployment.',
  );
} else {
  if (!existsSync(join(dist, 'sitemap-index.xml')))
    errors.push('sitemap-index.xml is missing although a site URL is set');
  const home = pages.find((p) => p.file === 'en/index.html')?.text ?? '';
  if (!home.includes(`rel="canonical" href="${site.url}`))
    errors.push('canonical URL on /en/ does not match the configured site URL');
}

for (const w of warnings) console.warn(`verify-build: warning — ${w}`);
if (errors.length) {
  for (const e of errors) console.error(`verify-build: ERROR — ${e}`);
  process.exit(1);
}
console.log(`verify-build: ok (${pages.length} text files, ${files.length} files checked)`);

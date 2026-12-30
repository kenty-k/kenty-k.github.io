// Render the link-preview image (public/og.png, 1200×630).
//   node scripts/generate-og.mjs
// Text is drawn with the fonts installed on this machine, so run it again and look at the
// result after changing the name or role. The outputs are committed.
import { readFileSync } from 'node:fs';
import sharp from 'sharp';

const root = new URL('..', import.meta.url).pathname;
const { profile } = await import('../src/config/profile.ts');

// The same figure as the hero illustration (src/lib/rings.ts): thin displaced rings around the logo.
const { rings } = await import('../src/lib/rings.ts');
const markData = readFileSync(`${root}src/assets/logo/mark.png`).toString('base64');
const figure = () => {
  const { C, MARK, markOffset, ghosts } = rings;
  const thin = ghosts
    .map(
      (g) =>
        `<ellipse cx="${C + g.dx}" cy="${C + g.dy}" rx="${g.rx}" ry="${g.ry}" transform="rotate(${g.rot} ${C + g.dx} ${C + g.dy})" fill="none" stroke="${g.accent ? '#2a5aa7' : '#c9c5bb'}" stroke-width="1.3" opacity="${g.accent ? 0.6 : 1}"/>`,
    )
    .join('');
  return `${thin}<image x="${markOffset}" y="${markOffset}" width="${MARK}" height="${MARK}" href="data:image/png;base64,${markData}"/>`;
};

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#faf9f6"/>
  <g font-family="Inter, 'Helvetica Neue', Arial, 'Noto Sans CJK JP', 'Noto Sans JP', sans-serif" fill="#1c1d1f">
    <text x="80" y="150" font-family="'DejaVu Sans Mono', Menlo, monospace" font-size="22" letter-spacing="3" fill="#5c6066">${esc(profile.role.en.toUpperCase())}</text>
    <text x="76" y="268" font-size="104" font-weight="700" letter-spacing="-1.5">${esc(profile.name)}</text>
    <text x="80" y="326" font-size="34" fill="#5c6066">${esc(profile.nameJa)}</text>
    <text x="80" y="446" font-size="36" font-weight="500">Exploring how machines perceive, learn,</text>
    <text x="80" y="494" font-size="36" font-weight="500">and interact with the physical world.</text>
    <text x="80" y="566" font-size="24" fill="#5c6066">Computer Vision · Robot Learning · Physical AI</text>
  </g>
  <g transform="translate(752 95) scale(1.1)">${figure()}</g>
</svg>`;
await sharp(Buffer.from(og)).png({ compressionLevel: 9 }).toFile(`${root}public/og.png`);

// Icons and the favicon come from the logo: see scripts/generate-logo.mjs.
console.log('wrote public/og.png');

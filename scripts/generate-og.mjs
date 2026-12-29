// Render the link-preview image (public/og.png, 1200×630) and the raster icons.
//   node scripts/generate-og.mjs
// Text is drawn with the fonts installed on this machine, so run it again and look at the
// result after changing the name or role. The outputs are committed.
import { writeFileSync, mkdirSync } from 'node:fs';
import sharp from 'sharp';

const root = new URL('..', import.meta.url).pathname;
const { profile } = await import('../src/config/profile.ts');

// Same idea as the hero illustration: coarse shifted frames → one fine image.
const scene = (x, y) => {
  const r = Math.hypot(x - 0.42, y - 0.58);
  return (0.5 + 0.5 * Math.cos(r * 21)) * Math.max(0, 1 - r * 1.15);
};
const cells = (n, size, dx, dy, fill, k) => {
  let s = '';
  const c = size / n;
  for (let j = 0; j < n; j++)
    for (let i = 0; i < n; i++) {
      const v = scene((i + 0.5) / n + dx, (j + 0.5) / n + dy);
      const pad = n < 12 ? 2 : 0;
      s += `<rect x="${(i * c + pad).toFixed(1)}" y="${(j * c + pad).toFixed(1)}" width="${(c - 2 * pad + 0.3).toFixed(1)}" height="${(c - 2 * pad + 0.3).toFixed(1)}" rx="${pad}" fill="${fill}" opacity="${(0.05 + v * k).toFixed(3)}"/>`;
    }
  return s;
};
const frame = (ox, oy, dx, dy) =>
  `<g transform="translate(${ox} ${oy})"><rect width="230" height="230" rx="5" fill="#faf9f6" stroke="#c9c5bb"/>${cells(7, 230, dx, dy, '#1c1d1f', 0.6)}</g>`;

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
  <g transform="translate(800 96) scale(0.62)">
    ${frame(0, 0, 0, 0)}${frame(22, 18, 0.07, 0)}${frame(44, 36, 0, 0.07)}${frame(66, 54, 0.07, 0.07)}
  </g>
  <path d="M1010 208 v44 M1000 242 l10 10 10 -10" fill="none" stroke="#5c6066" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
  <g transform="translate(905 280)"><rect width="210" height="210" rx="5" fill="#faf9f6"/>${cells(30, 210, 0, 0, '#2a5aa7', 0.92)}<rect width="210" height="210" rx="5" fill="none" stroke="#2a5aa7" stroke-width="2"/></g>
</svg>`;
await sharp(Buffer.from(og)).png({ compressionLevel: 9 }).toFile(`${root}public/og.png`);

const icon = (size) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64">
  <rect width="64" height="64" fill="#1c1d1f"/>
  <rect x="14" y="14" width="22" height="22" rx="3" fill="#8fb4f0" opacity=".45"/>
  <rect x="21" y="21" width="22" height="22" rx="3" fill="#8fb4f0" opacity=".7"/>
  <rect x="28" y="28" width="22" height="22" rx="3" fill="#faf9f6"/>
</svg>`;
mkdirSync(`${root}public/icons`, { recursive: true });
await sharp(Buffer.from(icon(180)))
  .png()
  .toFile(`${root}public/icons/apple-touch-icon.png`);
// favicon.ico: a 32×32 PNG inside a minimal ICO container (accepted by all current browsers).
const png32 = await sharp(Buffer.from(icon(32)))
  .png()
  .toBuffer();
const header = Buffer.alloc(22);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(1, 4);
header.writeUInt8(32, 6);
header.writeUInt8(32, 7);
header.writeUInt8(0, 8);
header.writeUInt8(0, 9);
header.writeUInt16LE(1, 10);
header.writeUInt16LE(32, 12);
header.writeUInt32LE(png32.length, 14);
header.writeUInt32LE(22, 18);
writeFileSync(`${root}public/favicon.ico`, Buffer.concat([header, png32]));
console.log('wrote public/og.png, public/icons/apple-touch-icon.png, public/favicon.ico');

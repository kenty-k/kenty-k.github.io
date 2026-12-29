// Render the link-preview image (public/og.png, 1200×630) and the raster icons.
//   node scripts/generate-og.mjs
// Text is drawn with the fonts installed on this machine, so run it again and look at the
// result after changing the name or role. The outputs are committed.
import { writeFileSync, mkdirSync } from 'node:fs';
import sharp from 'sharp';

const root = new URL('..', import.meta.url).pathname;
const { profile } = await import('../src/config/profile.ts');

// The same figure as the hero illustration (src/lib/burst.ts), drawn with the light palette.
const { burst } = await import('../src/lib/burst.ts');
const figure = () => {
  const { S, ISO, top, baseY, cx, corners, layers, dots, r3 } = burst;
  const guides = corners
    .map(
      ([x, y]) =>
        `<line x1="${r3(x)}" y1="${r3(top + y)}" x2="${r3(x)}" y2="${r3(baseY + y)}" stroke="#c9c5bb" stroke-dasharray="2 4"/>`,
    )
    .join('');
  const base = `<g transform="translate(${r3(cx)} ${baseY})"><g transform="${ISO}"><rect width="${S}" height="${S}" fill="#e6edf8" fill-opacity=".55"/>${dots
    .map((d) => `<circle cx="${d.x}" cy="${d.y}" r="${d.r}" fill="#2a5aa7"/>`)
    .join('')}<rect width="${S}" height="${S}" fill="none" stroke="#2a5aa7" stroke-width="1.2"/></g></g>`;
  const planes = layers
    .slice()
    .reverse()
    .map(
      (l) =>
        `<g transform="translate(${r3(cx)} ${baseY - l.lift})"><g transform="${ISO}"><g transform="translate(${l.ox} ${l.oy})"><rect width="${S}" height="${S}" fill="#faf9f6" fill-opacity=".86"/>${l.cells
          .map(
            (c) =>
              `<rect x="${c.x + 1}" y="${c.y + 1}" width="${r3(l.size - 2)}" height="${r3(l.size - 2)}" rx="1.5" fill="#1c1d1f" opacity="${r3(0.04 + c.v * 0.42)}"/>`,
          )
          .join('')}<rect width="${S}" height="${S}" fill="none" stroke="#c9c5bb" stroke-width=".9"/></g></g></g>`,
    )
    .join('');
  return guides + base + planes;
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
  <g transform="translate(790 62) scale(1.22)">${figure()}</g>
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

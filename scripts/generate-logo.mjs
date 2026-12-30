// Derive every logo asset from the source artwork in src/assets/logo/ (a dark mark on white).
//   node scripts/generate-logo.mjs
// Outputs (all committed):
//   src/assets/logo/mark.png            transparent mark, used as a CSS mask in the header (takes the text colour)
//   public/favicon.svg, favicon.ico     mark on a warm-white tile, readable on light and dark browser chrome
//   public/icons/apple-touch-icon.png
import { readdirSync, writeFileSync, mkdirSync } from 'node:fs';
import sharp from 'sharp';

const root = new URL('..', import.meta.url).pathname;
const dir = `${root}src/assets/logo/`;
const source = readdirSync(dir).find((f) => /\.(png|jpe?g|webp)$/i.test(f) && f !== 'mark.png');
if (!source) throw new Error(`put the logo artwork (dark on white) in ${dir}`);

// White → transparent: alpha is the darkness of each pixel; colour is the artwork's own ink.
const trimmed = await sharp(`${dir}${source}`).flatten({ background: '#ffffff' }).trim({ threshold: 20 }).toBuffer();
const { data, info } = await sharp(trimmed)
  .resize(1024, 1024, { fit: 'contain', background: '#ffffff' })
  .removeAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });
const INK = [11, 21, 32];
const rgba = Buffer.alloc(info.width * info.height * 4);
for (let i = 0, j = 0; i < data.length; i += 3, j += 4) {
  const lum = (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) / 255;
  rgba[j] = INK[0];
  rgba[j + 1] = INK[1];
  rgba[j + 2] = INK[2];
  rgba[j + 3] = Math.round(Math.min(1, Math.max(0, (1 - lum - 0.04) / 0.86)) * 255); // near-white paper becomes fully transparent;
}
const mark = await sharp(rgba, { raw: { width: info.width, height: info.height, channels: 4 } })
  .png({ compressionLevel: 9 })
  .toBuffer();
writeFileSync(`${dir}mark.png`, mark);

// Tile icons: the mark at 76% on warm white.
const tile = async (size, radius) => {
  const inner = Math.round(size * 0.76);
  const bg = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${radius}" fill="#faf9f6"/></svg>`,
  );
  return sharp(bg)
    .composite([{ input: await sharp(mark).resize(inner, inner).toBuffer(), gravity: 'centre' }])
    .png()
    .toBuffer();
};
mkdirSync(`${root}public/icons`, { recursive: true });
writeFileSync(`${root}public/icons/apple-touch-icon.png`, await tile(180, 0));
const png128 = await tile(128, 28);
writeFileSync(
  `${root}public/favicon.svg`,
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><image width="128" height="128" href="data:image/png;base64,${png128.toString('base64')}"/></svg>\n`,
);
// favicon.ico: a 32×32 PNG inside a minimal ICO container.
const png32 = await tile(32, 7);
const header = Buffer.alloc(22);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(1, 4);
header.writeUInt8(32, 6);
header.writeUInt8(32, 7);
header.writeUInt16LE(1, 10);
header.writeUInt16LE(32, 12);
header.writeUInt32LE(png32.length, 14);
header.writeUInt32LE(22, 18);
writeFileSync(`${root}public/favicon.ico`, Buffer.concat([header, png32]));
console.log(
  `from "${source}": src/assets/logo/mark.png, public/favicon.svg, public/favicon.ico, public/icons/apple-touch-icon.png`,
);

/**
 * Geometry of the hero illustration, built around the logo: several thin, slightly
 * displaced rings (separate observations of the same thing) settle into the one bold,
 * bound ring of the logo. Shared by the page component (BurstVisual.astro) and the
 * link-preview image (scripts/generate-og.mjs) so both show the same figure.
 */
const SIZE = 400; // square view box
const MARK = 236; // side of the logo inside it, centred
const RX = 98; // centre line of the logo's ring, measured on the artwork
const RY = 102;

const r2 = (n: number) => +n.toFixed(2);

// Six ghosts, displaced around the centre on a slightly irregular orbit.
const ghosts = [0, 1, 2, 3, 4, 5].map((k) => {
  const angle = (k / 6) * Math.PI * 2 + 0.5;
  const dist = 26 + (k % 3) * 15;
  const scale = [1.06, 0.94, 1.12, 1, 0.9, 1.08][k];
  return {
    k,
    dx: r2(Math.cos(angle) * dist),
    dy: r2(Math.sin(angle) * dist),
    rx: r2(RX * scale),
    ry: r2(RY * scale),
    rot: [-7, 5, -3, 8, -5, 3][k],
    accent: k % 2 === 1,
  };
});

export const rings = { SIZE, MARK, RX, RY, C: SIZE / 2, markOffset: (SIZE - MARK) / 2, ghosts };

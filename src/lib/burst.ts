/**
 * Geometry of the hero illustration: four coarse, slightly shifted samplings of one scene
 * floating above the plane they resolve into (the idea behind burst super-resolution).
 * Shared by the page component (BurstVisual.astro) and the link-preview image
 * (scripts/generate-og.mjs), so both always show the same figure.
 * Everything is computed — no image asset, no experimental data.
 */

// The "scene": two interfering ripples, value 0..1 over the unit square.
const scene = (x: number, y: number) => {
  const a = Math.cos(Math.hypot(x - 0.3, y - 0.36) * 19);
  const b = Math.cos(Math.hypot(x - 0.76, y - 0.7) * 15);
  const edge = Math.min(x, y, 1 - x, 1 - y);
  return Math.max(0, Math.min(1, (0.5 + 0.27 * a + 0.23 * b) * Math.min(1, edge * 9 + 0.25)));
};

const S = 168; // side of each plane before projection
const COARSE = 6;
const FINE = 30;
const GAP = 52; // vertical distance between observation planes
const BASE_GAP = 88; // clear air between the lowest observation and the resolved plane
const F = 0.36; // vertical foreshortening of the isometric view (flatter than true 30°)
const r3 = (n: number) => +n.toFixed(2);

// Coarse observation: each cell averages the scene under it, sampled at a sub-cell shift.
function coarse(dx: number, dy: number) {
  const out: { x: number; y: number; v: number }[] = [];
  const c = S / COARSE;
  for (let j = 0; j < COARSE; j++)
    for (let i = 0; i < COARSE; i++) {
      let sum = 0;
      for (let a = 0; a < 4; a++)
        for (let b = 0; b < 4; b++) sum += scene((i + (a + 0.5) / 4 + dx) / COARSE, (j + (b + 0.5) / 4 + dy) / COARSE);
      out.push({ x: r3(i * c), y: r3(j * c), v: sum / 16 });
    }
  return { cells: out, size: c };
}
const shifts = [
  [0, 0],
  [0.5, 0],
  [0, 0.5],
  [0.5, 0.5],
];
const layers = shifts.map(([dx, dy], k) => ({
  ...coarse(dx, dy),
  k,
  lift: BASE_GAP + (shifts.length - 1 - k) * GAP,
  ox: r3(dx * 7),
  oy: r3(dy * 7),
}));

// Resolved plane: a halftone — dot radius follows the scene.
const step = S / FINE;
const dots: { x: number; y: number; r: number }[] = [];
for (let j = 0; j < FINE; j++)
  for (let i = 0; i < FINE; i++) {
    const v = scene((i + 0.5) / FINE, (j + 0.5) / FINE);
    if (v > 0.06) dots.push({ x: r3((i + 0.5) * step), y: r3((j + 0.5) * step), r: r3(0.35 + v * step * 0.5) });
  }

// Isometric projection of the unit plane; the origin of each plane is its top corner.
const ISO = `matrix(0.866 ${F} -0.866 ${F} 0 0)`;
const W = S * 1.732;
const H = 2 * F * S;
const top = 14;
const baseY = top + BASE_GAP + (shifts.length - 1) * GAP;
const cx = W / 2 + 8;
const viewW = W + 16;
const viewH = baseY + H + 14;
// Projected corners (left, right, bottom) used for the guide lines.
const corners = [
  [cx - 0.866 * S, F * S],
  [cx + 0.866 * S, F * S],
  [cx, 2 * F * S],
];

export const burst = { S, F, ISO, top, baseY, cx, viewW, viewH, corners, layers, dots, r3 };

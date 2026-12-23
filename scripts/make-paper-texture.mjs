// Generates public/textures/paper.webp: the site's seamless rough-paper tile.
// Run: node scripts/make-paper-texture.mjs
//
// Random noise is filtered into short, slightly tilted ridges lit from above,
// like pressed paper fibre. Every step wraps at the edges, so the tile repeats
// without a seam. Shown at 640x560 CSS px (2.5x density) by `bg-paper-grain`.
import sharp from "sharp";

const W = 1600;
const H = 1400;
const PAPER = [0xf3, 0xef, 0xe6]; // keep in sync with --color-paper
const STRENGTH = 2.8; // standard deviation in 8-bit levels; higher = rougher
const TILT = (-12 * Math.PI) / 180;
const ALONG = 4.4; // ridge softness along / across the grain, in tile px
const ACROSS = 2.5;

// Seeded, so re-running gives the same tile.
let seed = 20261;
function random() {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

const noise = Float32Array.from({ length: W * H }, () => random() - 0.5);

// Derivative-of-Gaussian kernel: slope across the grain = light from above.
const R = 14;
const kernel = [];
for (let y = -R; y <= R; y++) {
  for (let x = -R; x <= R; x++) {
    const u = x * Math.cos(TILT) + y * Math.sin(TILT);
    const v = -x * Math.sin(TILT) + y * Math.cos(TILT);
    const k = v * Math.exp(-(u * u) / (2 * ALONG ** 2) - (v * v) / (2 * ACROSS ** 2));
    if (Math.abs(k) > 1e-3) kernel.push([x, y, k]);
  }
}

// Noise with a wrapped border, so the hot loop needs no modulo.
const PW = W + 2 * R;
const padded = new Float32Array(PW * (H + 2 * R));
for (let y = 0; y < H + 2 * R; y++) {
  const row = ((y - R + H) % H) * W;
  for (let x = 0; x < PW; x++) padded[y * PW + x] = noise[row + ((x - R + W) % W)];
}

const relief = new Float32Array(W * H);
for (let y = 0; y < H; y++) {
  const out = y * W;
  for (const [kx, ky, k] of kernel) {
    const from = (y + ky + R) * PW + kx + R;
    for (let x = 0; x < W; x++) relief[out + x] += k * padded[from + x];
  }
}

// Patchiness: smooth, wrapping noise makes some areas rougher than others.
const GX = 16;
const GY = 14;
const grid = Float32Array.from({ length: GX * GY }, random);
const ease = (t) => t * t * (3 - 2 * t);
function patch(x, y) {
  const gx = (x / W) * GX;
  const gy = (y / H) * GY;
  const x0 = Math.floor(gx);
  const y0 = Math.floor(gy);
  const fx = ease(gx - x0);
  const fy = ease(gy - y0);
  const at = (i, j) => grid[(j % GY) * GX + (i % GX)];
  const top = at(x0, y0) * (1 - fx) + at(x0 + 1, y0) * fx;
  const bottom = at(x0, y0 + 1) * (1 - fx) + at(x0 + 1, y0 + 1) * fx;
  return top * (1 - fy) + bottom * fy;
}
let sum = 0;
for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    const i = y * W + x;
    relief[i] *= 0.55 + 0.9 * patch(x, y);
    sum += relief[i] ** 2;
  }
}

const scale = STRENGTH / Math.sqrt(sum / (W * H));
const pixels = Buffer.alloc(W * H * 3);
for (let i = 0; i < W * H; i++) {
  for (let c = 0; c < 3; c++) {
    pixels[i * 3 + c] = Math.max(0, Math.min(255, Math.round(PAPER[c] + relief[i] * scale)));
  }
}

const info = await sharp(pixels, { raw: { width: W, height: H, channels: 3 } })
  .webp({ quality: 90, effort: 6 })
  .toFile("public/textures/paper.webp");
console.log(`public/textures/paper.webp ${(info.size / 1024).toFixed(0)} KB`);

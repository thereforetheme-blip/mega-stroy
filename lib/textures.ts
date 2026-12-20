/**
 * Procedural texture generator for placeholder materials.
 * Each texture is ONE repeat of the product pattern; the 3D wall repeats it
 * according to the product's real tile size (MaterialSpec.tileWmm/tileHmm),
 * so textures are never stretched. When the admin uploads a real texture photo
 * (MaterialSpec.textureUrl) it is used instead.
 */
import type { MaterialSpec } from "./types";

const SIZE = typeof window !== "undefined" && window.innerWidth < 768 ? 384 : 512;

function hex(c: string): [number, number, number] {
  const h = c.replace("#", "");
  const n = parseInt(h.length === 3 ? h.split("").map((x) => x + x).join("") : h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
const clamp = (v: number) => (v < 0 ? 0 : v > 255 ? 255 : v);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

// Small deterministic value noise
function hash(x: number, y: number, s: number) {
  let h = x * 374761393 + y * 668265263 + s * 982451653;
  h = (h ^ (h >>> 13)) * 1274126177;
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}
function noise(x: number, y: number, s = 1) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash(xi, yi, s), b = hash(xi + 1, yi, s), c = hash(xi, yi + 1, s), d = hash(xi + 1, yi + 1, s);
  return mix(mix(a, b, u), mix(c, d, u), v);
}
// tileable noise over [0,1)² with period p
function tnoise(u: number, v: number, p: number, s = 1) {
  const x = u * p, y = v * p;
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = x - xi, yf = y - yi;
  const uu = xf * xf * (3 - 2 * xf), vv = yf * yf * (3 - 2 * yf);
  const w = (i: number) => ((i % p) + p) % p;
  const a = hash(w(xi), w(yi), s), b = hash(w(xi + 1), w(yi), s), c = hash(w(xi), w(yi + 1), s), d = hash(w(xi + 1), w(yi + 1), s);
  return mix(mix(a, b, uu), mix(c, d, uu), vv);
}
function fbm(u: number, v: number, p: number, s = 1) {
  return tnoise(u, v, p, s) * 0.55 + tnoise(u, v, p * 2, s + 7) * 0.3 + tnoise(u, v, p * 4, s + 13) * 0.15;
}

export interface TextureCanvases {
  color: HTMLCanvasElement;
  bump: HTMLCanvasElement | null;
}

const cache = new Map<string, TextureCanvases>();

export function materialKey(m: MaterialSpec) {
  return `${m.pattern}|${m.base}|${m.accent}`;
}

/** Returns { value 0..1 brightness/accent mix, height 0..1 } per pixel. */
type Sampler = (u: number, v: number) => { t: number; shade: number; h: number };

function sampler(m: MaterialSpec): Sampler {
  switch (m.pattern) {
    case "chevron": {
      // Chevron / V pattern with diagonal grain — modelled on the Mega Stroy bamboo panel.
      const bands = 6;
      return (u, v) => {
        const left = u < 0.5;
        const d = v + Math.abs(u - 0.5); // V shape
        const f = d * bands;
        const band = Math.floor(f);
        const fr = f - band;
        const groove = fr < 0.035 || fr > 0.985 ? 1 : 0;
        const seam = Math.abs(u - 0.5) < 0.004 ? 1 : 0;
        // grain runs along the chevron arm direction
        const along = left ? u + v : v - u;
        const grain = Math.sin(along * 90 + fbm(u, v, 8, band + 3) * 9) * 0.5 + 0.5;
        const stripTone = hash(band, left ? 1 : 2, 5) * 0.22;
        const shade = 0.88 + stripTone - grain * 0.12;
        return { t: Math.max(groove, seam) * 0.9 + grain * 0.18, shade, h: groove || seam ? 0 : 0.6 + grain * 0.1 };
      };
    }
    case "herringbone": {
      return (u, v) => {
        const col = u < 0.5 ? 0 : 1;
        const lu = (u % 0.5) * 2;
        const dir = col === 0 ? 1 : -1;
        const d = (v * 2 + lu * dir * 0.5 + 4) % 1;
        const f = d * 4;
        const band = Math.floor(f);
        const fr = f - band;
        const groove = fr < 0.04 || lu < 0.02 ? 1 : 0;
        const grain = Math.sin((lu * dir + v) * 60 + fbm(u, v, 8, band) * 8) * 0.5 + 0.5;
        const shade = 0.9 + hash(band, col, 9) * 0.18 - grain * 0.1;
        return { t: groove * 0.9 + grain * 0.15, shade, h: groove ? 0 : 0.6 };
      };
    }
    case "slats": {
      return (u, v) => {
        const gap = u > 0.78 ? 1 : 0;
        const edge = 1 - Math.min(1, Math.abs(u - 0.39) / 0.39);
        const grain = Math.sin(v * 140 + fbm(u, v, 6, 2) * 10 + u * 8) * 0.5 + 0.5;
        return { t: gap ? 1 : grain * 0.2, shade: gap ? 1 : 0.85 + edge * 0.15 - grain * 0.08, h: gap ? 0 : 0.7 + edge * 0.3 };
      };
    }
    case "flute": {
      return (u, v) => {
        const c = Math.cos((u - 0.5) * Math.PI); // half-round
        const groove = u < 0.04 || u > 0.96 ? 1 : 0;
        const grain = fbm(u * 0.3, v, 6, 4);
        return { t: groove * 0.8 + (1 - c) * 0.35 + grain * 0.1, shade: 0.75 + c * 0.3, h: c };
      };
    }
    case "wave": {
      return (u, v) => {
        const w = Math.sin((v + Math.sin(u * Math.PI * 2) * 0.12) * Math.PI * 2 * 3);
        return { t: (1 - (w * 0.5 + 0.5)) * 0.3, shade: 0.9 + w * 0.09, h: w * 0.5 + 0.5 };
      };
    }
    case "geometric": {
      return (u, v) => {
        const du = Math.abs(((u * 2) % 1) - 0.5), dv = Math.abs(((v * 2) % 1) - 0.5);
        const facet = du > dv ? (((u * 2) % 1) < 0.5 ? 1 : -1) : (((v * 2) % 1) < 0.5 ? 0.5 : -0.5);
        const ridge = Math.abs(du - dv) < 0.012 ? 1 : 0;
        return { t: (facet < 0 ? 0.45 : 0.1) + ridge * 0.3, shade: 0.85 + facet * 0.13, h: 1 - Math.max(du, dv) * 2 };
      };
    }
    case "marble": {
      return (u, v) => {
        const turb = fbm(u, v, 4, 11) * 6 + fbm(u, v, 9, 3) * 1.5;
        const vein = Math.pow(1 - Math.abs(Math.sin((u * 2.2 + v * 1.3) * Math.PI + turb)), 18);
        const fine = Math.pow(1 - Math.abs(Math.sin((u * 5 - v * 3) * Math.PI + turb * 1.7)), 40) * 0.5;
        const cloud = fbm(u, v, 5, 21);
        return { t: Math.min(1, vein * 0.9 + fine), shade: 0.94 + cloud * 0.08, h: 0.5 };
      };
    }
    default:
      return (u, v) => {
        const n = fbm(u, v, 16, 1);
        return { t: n * 0.12, shade: 0.97 + n * 0.05, h: 0.5 };
      };
  }
}

export function generateTexture(m: MaterialSpec): TextureCanvases {
  const key = materialKey(m);
  const hit = cache.get(key);
  if (hit) return hit;
  const color = document.createElement("canvas");
  color.width = color.height = SIZE;
  const ctx = color.getContext("2d")!;
  const img = ctx.createImageData(SIZE, SIZE);
  const withBump = m.pattern !== "plain" && m.pattern !== "marble";
  const bump = withBump ? document.createElement("canvas") : null;
  let bimg: ImageData | null = null;
  if (bump) { bump.width = bump.height = SIZE; bimg = bump.getContext("2d")!.createImageData(SIZE, SIZE); }
  const [br, bg, bb] = hex(m.base);
  const [ar, ag, ab] = hex(m.accent);
  const s = sampler(m);
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      const { t, shade, h } = s(x / SIZE, y / SIZE);
      const i = (y * SIZE + x) * 4;
      img.data[i] = clamp(mix(br, ar, t) * shade);
      img.data[i + 1] = clamp(mix(bg, ag, t) * shade);
      img.data[i + 2] = clamp(mix(bb, ab, t) * shade);
      img.data[i + 3] = 255;
      if (bimg) { const g = clamp(h * 255); bimg.data[i] = bimg.data[i + 1] = bimg.data[i + 2] = g; bimg.data[i + 3] = 255; }
    }
  }
  ctx.putImageData(img, 0, 0);
  if (bump && bimg) bump.getContext("2d")!.putImageData(bimg, 0, 0);
  const out = { color, bump };
  cache.set(key, out);
  return out;
}

const swatchCache = new Map<string, string>();
/** Small preview image (data URL) of a material, tiled 2×2, for product cards. */
export function swatchUrl(m: MaterialSpec, px = 220): string {
  const k = materialKey(m) + px;
  const hit = swatchCache.get(k);
  if (hit) return hit;
  const { color } = generateTexture(m);
  const c = document.createElement("canvas");
  c.width = c.height = px;
  const ctx = c.getContext("2d")!;
  const reps = Math.max(1, Math.min(4, Math.round(600 / Math.max(m.tileWmm, 1))));
  const repsY = Math.max(1, Math.min(4, Math.round(600 / Math.max(m.tileHmm, 1))));
  const pat = ctx.createPattern(color, "repeat")!;
  pat.setTransform(new DOMMatrix().scale(px / reps / SIZE, px / repsY / SIZE));
  ctx.fillStyle = pat;
  ctx.fillRect(0, 0, px, px);
  const url = c.toDataURL("image/jpeg", 0.85);
  swatchCache.set(k, url);
  return url;
}

/**
 * Built-in demo catalogue. Used when Supabase is not configured, and as the
 * initial data inserted by supabase/seed.sql. Prices are PLACEHOLDERS — the admin
 * replaces them with real Mega Stroy prices from the dashboard.
 */
import type { Category, DesignState, LightItem, Product, Template } from "./types";

export const CATEGORIES: Category[] = [
  { id: "bamboo", name: "Bambuk paneller", kind: "panel", sort: 1 },
  { id: "mdf", name: "MDF paneller", kind: "panel", sort: 2 },
  { id: "pvc", name: "PVC paneller", kind: "panel", sort: 3 },
  { id: "3d", name: "Dekorativ 3D paneller", kind: "panel", sort: 4 },
  { id: "molding", name: "Diywal moldingleri", kind: "molding", sort: 5 },
  { id: "led", name: "LED jaqtılandırıw", kind: "light", sort: 6 },
  { id: "lamps", name: "Dekorativ diywal shıraları", kind: "light", sort: 7 },
];

const P = (p: Product): Product => ({ active: true, imageUrl: null, ...p });

export const PRODUCTS: Product[] = [
  // ── Bamboo (BMB-CH-01 is modelled on the Mega Stroy reference photo: natural chevron)
  P({ id: "bmb-ch-01", code: "BMB-CH-01", name: "Bambuk shevron, tábiyiy", category: "bamboo", color: "Tábiyiy ashıq qońır", widthMm: 1220, heightMm: 2800, thicknessMm: 8, price: 420000, unit: "sheet", availability: "in_stock",
    material: { pattern: "chevron", base: "#c9a173", accent: "#8a6440", tileWmm: 300, tileHmm: 300, roughness: 0.55 } }),
  P({ id: "bmb-ch-02", code: "BMB-CH-02", name: "Bambuk shevron, bal reń", category: "bamboo", color: "Bal reń", widthMm: 1220, heightMm: 2800, thicknessMm: 8, price: 435000, unit: "sheet", availability: "in_stock",
    material: { pattern: "chevron", base: "#d4a35e", accent: "#94642a", tileWmm: 300, tileHmm: 300, roughness: 0.5 } }),
  P({ id: "bmb-ch-03", code: "BMB-CH-03", name: "Bambuk shevron, karbonizat", category: "bamboo", color: "Qara qońır", widthMm: 1220, heightMm: 2800, thicknessMm: 8, price: 450000, unit: "sheet", availability: "low_stock",
    material: { pattern: "chevron", base: "#7a5233", accent: "#3e2616", tileWmm: 300, tileHmm: 300, roughness: 0.5 } }),
  P({ id: "bmb-hb-04", code: "BMB-HB-04", name: "Bambuk «jelke» naǵıs, ashıq", category: "bamboo", color: "Ashıq tábiyiy", widthMm: 1220, heightMm: 2800, thicknessMm: 8, price: 445000, unit: "sheet", availability: "in_stock",
    material: { pattern: "herringbone", base: "#d8b88e", accent: "#9c7a50", tileWmm: 240, tileHmm: 480, roughness: 0.55 } }),
  P({ id: "bmb-sl-05", code: "BMB-SL-05", name: "Bambuk reyka, tábiyiy", category: "bamboo", color: "Tábiyiy", widthMm: 600, heightMm: 2800, thicknessMm: 12, price: 310000, unit: "sheet", availability: "in_stock",
    material: { pattern: "slats", base: "#c89c6a", accent: "#2b2118", tileWmm: 120, tileHmm: 1000, roughness: 0.6 } }),
  P({ id: "bmb-sl-06", code: "BMB-SL-06", name: "Bambuk reyka, jańǵaq", category: "bamboo", color: "Jańǵaq reń", widthMm: 600, heightMm: 2800, thicknessMm: 12, price: 330000, unit: "sheet", availability: "in_stock",
    material: { pattern: "slats", base: "#6b4630", accent: "#1c1410", tileWmm: 120, tileHmm: 1000, roughness: 0.6 } }),
  // ── MDF
  P({ id: "mdf-fl-01", code: "MDF-FL-01", name: "MDF qırlı panel, emen", category: "mdf", color: "Emen", widthMm: 1200, heightMm: 2800, thicknessMm: 18, price: 520000, unit: "sheet", availability: "in_stock",
    material: { pattern: "flute", base: "#b8875a", accent: "#7a5434", tileWmm: 40, tileHmm: 1000, roughness: 0.6 } }),
  P({ id: "mdf-fl-02", code: "MDF-FL-02", name: "MDF qırlı panel, grafit", category: "mdf", color: "Grafit qara", widthMm: 1200, heightMm: 2800, thicknessMm: 18, price: 540000, unit: "sheet", availability: "in_stock",
    material: { pattern: "flute", base: "#2b2d31", accent: "#0f1012", tileWmm: 40, tileHmm: 1000, roughness: 0.45 } }),
  P({ id: "mdf-pl-03", code: "MDF-PL-03", name: "MDF mat, bej", category: "mdf", color: "Jıllı bej", widthMm: 1220, heightMm: 2800, thicknessMm: 16, price: 380000, unit: "sheet", availability: "in_stock",
    material: { pattern: "plain", base: "#e3d4bd", accent: "#cdb999", tileWmm: 1000, tileHmm: 1000, roughness: 0.85 } }),
  P({ id: "mdf-sl-04", code: "MDF-SL-04", name: "MDF reyka, jańǵaq (kiyiz ústinde)", category: "mdf", color: "Jańǵaq / qara kiyiz", widthMm: 600, heightMm: 2700, thicknessMm: 21, price: 610000, unit: "sheet", availability: "low_stock",
    material: { pattern: "slats", base: "#5c3b26", accent: "#111111", tileWmm: 75, tileHmm: 1000, roughness: 0.6 } }),
  // ── PVC
  P({ id: "pvc-mb-01", code: "PVC-MB-01", name: "PVC mramor Calacatta", category: "pvc", color: "Aq mramor, altın tamırlı", widthMm: 1220, heightMm: 2800, thicknessMm: 3, price: 290000, unit: "sheet", availability: "in_stock",
    material: { pattern: "marble", base: "#f1ede6", accent: "#a88d63", tileWmm: 1220, tileHmm: 1400, roughness: 0.2 } }),
  P({ id: "pvc-mb-02", code: "PVC-MB-02", name: "PVC mramor Nero", category: "pvc", color: "Qara mramor", widthMm: 1220, heightMm: 2800, thicknessMm: 3, price: 295000, unit: "sheet", availability: "in_stock",
    material: { pattern: "marble", base: "#1d1e21", accent: "#d9d4cc", tileWmm: 1220, tileHmm: 1400, roughness: 0.2 } }),
  P({ id: "pvc-fl-03", code: "PVC-FL-03", name: "PVC qırlı panel, aq", category: "pvc", color: "Aq", widthMm: 160, heightMm: 2900, thicknessMm: 12, price: 68000, unit: "piece", availability: "in_stock",
    material: { pattern: "flute", base: "#f2f0ec", accent: "#c9c5bd", tileWmm: 32, tileHmm: 1000, roughness: 0.5 } }),
  P({ id: "pvc-pl-04", code: "PVC-PL-04", name: "PVC satin, bej", category: "pvc", color: "Bej", widthMm: 1220, heightMm: 2800, thicknessMm: 3, price: 240000, unit: "sheet", availability: "in_stock",
    material: { pattern: "plain", base: "#d9c6a8", accent: "#c4ad89", tileWmm: 1000, tileHmm: 1000, roughness: 0.6 } }),
  // ── 3D panels
  P({ id: "3d-wv-01", code: "3D-WV-01", name: "3D panel «Tolqın»", category: "3d", color: "Mat aq", widthMm: 500, heightMm: 500, thicknessMm: 20, price: 45000, unit: "piece", availability: "in_stock",
    material: { pattern: "wave", base: "#efece6", accent: "#bdb7ac", tileWmm: 500, tileHmm: 500, roughness: 0.8 } }),
  P({ id: "3d-gm-02", code: "3D-GM-02", name: "3D panel «Romb»", category: "3d", color: "Qum bej", widthMm: 500, heightMm: 500, thicknessMm: 20, price: 48000, unit: "piece", availability: "in_stock",
    material: { pattern: "geometric", base: "#e2d3bb", accent: "#b39f80", tileWmm: 500, tileHmm: 500, roughness: 0.8 } }),
  // ── Moldings (length in widthMm)
  P({ id: "mld-01", code: "MLD-01", name: "Molding jińishke, altın", category: "molding", color: "Altın", widthMm: 2400, heightMm: 15, thicknessMm: 8, price: 38000, unit: "piece", availability: "in_stock",
    material: { pattern: "plain", base: "#c9a45c", accent: "#9c7a3a", tileWmm: 1000, tileHmm: 1000, roughness: 0.3, metalness: 0.9 } }),
  P({ id: "mld-02", code: "MLD-02", name: "Molding mat qara", category: "molding", color: "Qara", widthMm: 2400, heightMm: 20, thicknessMm: 10, price: 32000, unit: "piece", availability: "in_stock",
    material: { pattern: "plain", base: "#1a1a1a", accent: "#000000", tileWmm: 1000, tileHmm: 1000, roughness: 0.6 } }),
  P({ id: "mld-03", code: "MLD-03", name: "Molding klassik aq", category: "molding", color: "Aq", widthMm: 2400, heightMm: 40, thicknessMm: 15, price: 29000, unit: "piece", availability: "in_stock",
    material: { pattern: "plain", base: "#f4f2ee", accent: "#d8d4cc", tileWmm: 1000, tileHmm: 1000, roughness: 0.7 } }),
  // ── LED
  P({ id: "led-st-01", code: "LED-ST-01", name: "Jasırın LED lenta 12V", category: "led", color: "Jıllı / neytral / salqın", widthMm: 1000, heightMm: 10, thicknessMm: 2, price: 35000, unit: "m", availability: "in_stock", light: { kind: "strip", watts: 9.6 } }),
  P({ id: "led-ln-02", code: "LED-LN-02", name: "Sızıqlı shıra profili", category: "led", color: "Qara profil", widthMm: 1200, heightMm: 30, thicknessMm: 20, price: 185000, unit: "piece", availability: "in_stock", light: { kind: "linear", watts: 18 } }),
  P({ id: "led-bl-03", code: "LED-BL-03", name: "Televizor arqa jaqtılıq toplamı", category: "led", color: "—", widthMm: 3000, heightMm: 10, thicknessMm: 2, price: 120000, unit: "set", availability: "in_stock", light: { kind: "backlight", watts: 12 } }),
  // ── Lamps (LMP-CP-01 is modelled on the Mega Stroy reference photo: vertical capsule)
  P({ id: "lmp-cp-01", code: "LMP-CP-01", name: "Kapsula LED diywal shırası", category: "lamps", color: "Shampan altın", widthMm: 90, heightMm: 600, thicknessMm: 70, price: 365000, unit: "piece", availability: "in_stock", light: { kind: "capsule", watts: 12 } }),
  P({ id: "lmp-cp-02", code: "LMP-CP-02", name: "Kapsula LED diywal shırası, qara", category: "lamps", color: "Mat qara", widthMm: 90, heightMm: 600, thicknessMm: 70, price: 355000, unit: "piece", availability: "low_stock", light: { kind: "capsule", watts: 12 } }),
  P({ id: "lmp-sc-03", code: "LMP-SC-03", name: "Dóńgelek diywal bra", category: "lamps", color: "Latun", widthMm: 180, heightMm: 180, thicknessMm: 90, price: 240000, unit: "piece", availability: "in_stock", light: { kind: "sconce", watts: 8 } }),
];

let _id = 0;
export const uid = () => `l${Date.now().toString(36)}${(_id++).toString(36)}`;

const light = (productId: string, kind: LightItem["kind"], x: number, y: number, extra: Partial<LightItem> = {}): LightItem => ({
  id: uid(), productId, kind, x, y, rotation: 0, scale: kind === "strip" || kind === "linear" ? 1.2 : 1, on: true, temp: "warm", intensity: 0.7, ...extra,
});

export function emptyDesign(width = 4, height = 2.8, tvInches = 65, color = "#ece6dc"): DesignState {
  const side = Math.round(width * 0.27 * 100) / 100;
  return {
    name: "Meniń TV diywalım",
    wall: { width, height, color },
    tvInches,
    tvHeight: 1.25,
    showTv: true,
    sections: {
      left: { productId: null, width: side, tint: "#ffffff", moldingId: null },
      center: { productId: null, width: width - side * 2, tint: "#ffffff", moldingId: null },
      right: { productId: null, width: side, tint: "#ffffff", moldingId: null },
    },
    lights: [],
    qtyOverrides: {},
  };
}

function tpl(id: string, name: string, description: string, f: (d: DesignState) => void, sort: number): Template {
  const d = emptyDesign();
  d.name = name;
  f(d);
  return { id, name, description, design: d, sort };
}

export const TEMPLATES: Template[] = [
  tpl("modern-wood", "Zamanagóy aǵash TV diywal", "Qaptallarda emen qırlı MDF, televizor artında tábiyiy bambuk shevron hám jıllı kapsula shıralar.", (d) => {
    d.sections.left.productId = "mdf-fl-01";
    d.sections.center.productId = "bmb-ch-01";
    d.sections.right.productId = "mdf-fl-01";
    d.lights = [light("lmp-cp-01", "capsule", -1.25, 1.55), light("lmp-cp-01", "capsule", 1.25, 1.55)];
  }, 1),
  tpl("luxury-marble-bamboo", "Lyuks mramor hám bambuk", "Ortada altın ramkalı Calacatta mramor, eki qaptalda bal reń bambuk shevron.", (d) => {
    d.sections.left.productId = "bmb-ch-02";
    d.sections.center.productId = "pvc-mb-01";
    d.sections.center.moldingId = "mld-01";
    d.sections.right.productId = "bmb-ch-02";
    d.lights = [light("led-bl-03", "backlight", 0, 1.25, { intensity: 0.5 }), light("lmp-sc-03", "sconce", -1.45, 1.7), light("lmp-sc-03", "sconce", 1.45, 1.7)];
  }, 2),
  tpl("minimal-beige", "Minimalist bej", "Tınısh satin bej betler hám televizor ústinde bir sızıqlı shıra.", (d) => {
    d.wall.color = "#efe8dc";
    d.sections.left.productId = "pvc-pl-04";
    d.sections.center.productId = "mdf-pl-03";
    d.sections.right.productId = "pvc-pl-04";
    d.lights = [light("led-ln-02", "linear", 0, 2.15, { scale: 1.6, temp: "neutral", intensity: 0.6 })];
  }, 3),
  tpl("dark-modern", "Qarańǵı zamanagóy", "Grafit qırlı MDF, qara Nero mramor hám salqın jasırın LED sızıqlar.", (d) => {
    d.wall.color = "#3a3d42";
    d.sections.left.productId = "mdf-fl-02";
    d.sections.center.productId = "pvc-mb-02";
    d.sections.center.moldingId = "mld-02";
    d.sections.right.productId = "mdf-fl-02";
    d.lights = [light("led-st-01", "strip", 0, 2.3, { scale: 1.9, temp: "cool", intensity: 0.8 }), light("led-st-01", "strip", 0, 0.35, { scale: 1.9, temp: "cool", intensity: 0.6 })];
  }, 4),
  tpl("led-luxury", "LED jaqtılı lyuks", "Karbonizat bambuk, tolqın 3D paneller, arqa jaqtılı televizor hám kapsula shıralar.", (d) => {
    d.wall.color = "#2a2622";
    d.sections.left.productId = "3d-wv-01";
    d.sections.center.productId = "bmb-ch-03";
    d.sections.center.moldingId = "mld-01";
    d.sections.right.productId = "3d-wv-01";
    d.lights = [
      light("led-bl-03", "backlight", 0, 1.25, { intensity: 0.9 }),
      light("lmp-cp-01", "capsule", -1.25, 1.5, { intensity: 0.85 }),
      light("lmp-cp-01", "capsule", 1.25, 1.5, { intensity: 0.85 }),
      light("led-st-01", "strip", 0, 2.45, { scale: 1.8, intensity: 0.7 }),
    ];
  }, 5),
];

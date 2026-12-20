export type Pattern =
  | "chevron"
  | "herringbone"
  | "slats"
  | "flute"
  | "wave"
  | "geometric"
  | "marble"
  | "plain";

/** How a product looks on the 3D wall. */
export interface MaterialSpec {
  pattern: Pattern;
  /** Main colour (hex). */
  base: string;
  /** Secondary colour: grooves, veins, grain (hex). */
  accent: string;
  /** Real-world size of ONE repeat of the pattern, in millimetres (prevents stretching). */
  tileWmm: number;
  tileHmm: number;
  roughness?: number;
  metalness?: number;
  /** Optional photo/scan texture uploaded by the admin. Replaces the procedural texture. */
  textureUrl?: string | null;
}

export type LightKind = "capsule" | "sconce" | "strip" | "linear" | "backlight";

export interface LightSpec {
  kind: LightKind;
  watts?: number;
}

export type Availability = "in_stock" | "low_stock" | "out_of_stock";
export type Unit = "sheet" | "piece" | "m" | "set";

export interface Category {
  id: string; // slug
  name: string;
  kind: "panel" | "molding" | "light";
  sort: number;
}

export interface Product {
  id: string;
  code: string;
  name: string;
  category: string; // Category.id
  color: string;
  widthMm: number;
  heightMm: number;
  thicknessMm: number;
  price: number; // UZS per unit
  unit: Unit;
  availability: Availability;
  imageUrl?: string | null;
  material?: MaterialSpec | null;
  light?: LightSpec | null;
  active?: boolean;
}

export type SectionKey = "left" | "center" | "right";

export interface SectionState {
  productId: string | null;
  /** Width in metres (center = wall width − left − right). */
  width: number;
  /** Optional tint multiplied over the texture (hex). */
  tint: string;
  /** Molding frame product, if any. */
  moldingId: string | null;
}

export type ColorTemp = "warm" | "neutral" | "cool";

export interface LightItem {
  id: string;
  productId: string;
  kind: LightKind;
  /** Position on the wall, metres. x: from wall centre, y: from floor. */
  x: number;
  y: number;
  rotation: number; // degrees
  scale: number; // size multiplier, strips/linear: length in metres
  on: boolean;
  temp: ColorTemp;
  intensity: number; // 0..1
}

export interface DesignState {
  name: string;
  wall: { width: number; height: number; color: string };
  tvInches: number;
  tvHeight: number; // centre of TV from floor, metres
  showTv: boolean;
  sections: Record<SectionKey, SectionState>;
  lights: LightItem[];
  qtyOverrides: Record<string, number>;
}

export interface Template {
  id: string;
  name: string;
  description: string;
  design: DesignState;
  sort?: number;
}

export interface ProjectLine {
  product: Product;
  qty: number;
  autoQty: number;
  total: number;
  note: string;
}

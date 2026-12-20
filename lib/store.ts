"use client";
import { create } from "zustand";
import { emptyDesign, uid } from "./seed";
import type { DesignState, LightItem, Product, SectionKey } from "./types";

export type Selection = { type: "section"; key: SectionKey } | { type: "light"; id: string } | { type: "wall" } | null;

const MIN_SECTION = 0.3;
const LS_CURRENT = "megastroy:current";
export const LS_SAVED = "megastroy:saved";

export const clone = <T,>(v: T): T => JSON.parse(JSON.stringify(v));

interface Store {
  design: DesignState;
  selection: Selection;
  dragging: string | null;
  showDims: boolean;
  canvas: HTMLCanvasElement | null;
  started: boolean;

  setStarted: (v: boolean) => void;
  load: (d: DesignState) => void;
  select: (s: Selection) => void;
  setDragging: (id: string | null) => void;
  setShowDims: (v: boolean) => void;
  setCanvas: (c: HTMLCanvasElement | null) => void;

  setName: (n: string) => void;
  setWall: (w: Partial<DesignState["wall"]>) => void;
  setTv: (p: Partial<Pick<DesignState, "tvInches" | "tvHeight" | "showTv">>) => void;
  setSectionWidth: (key: "left" | "right", w: number) => void;
  updateSection: (key: SectionKey, p: Partial<DesignState["sections"]["left"]>) => void;
  applyProduct: (p: Product) => void;
  addLight: (p: Product) => void;
  updateLight: (id: string, p: Partial<LightItem>) => void;
  duplicateLight: (id: string) => void;
  removeLight: (id: string) => void;
  removeProduct: (productId: string) => void;
  setQty: (productId: string, qty: number | null) => void;
}

function fitSections(d: DesignState) {
  const W = d.wall.width;
  const s = d.sections;
  const maxSide = Math.max(MIN_SECTION, (W - MIN_SECTION) / 2);
  s.left.width = Math.min(Math.max(MIN_SECTION, s.left.width), maxSide);
  s.right.width = Math.min(Math.max(MIN_SECTION, s.right.width), maxSide);
  s.center.width = Math.max(MIN_SECTION, W - s.left.width - s.right.width);
  // keep lights inside the wall
  for (const l of d.lights) {
    l.x = Math.max(-W / 2 + 0.05, Math.min(W / 2 - 0.05, l.x));
    l.y = Math.max(0.05, Math.min(d.wall.height - 0.05, l.y));
  }
  d.tvHeight = Math.max(0.5, Math.min(d.wall.height - 0.3, d.tvHeight));
}

function persist(d: DesignState) {
  try { localStorage.setItem(LS_CURRENT, JSON.stringify(d)); } catch { /* storage unavailable */ }
}

export function readCurrent(): DesignState | null {
  try { const s = localStorage.getItem(LS_CURRENT); return s ? (JSON.parse(s) as DesignState) : null; } catch { return null; }
}

export const useDesign = create<Store>((set, get) => {
  const mut = (f: (d: DesignState) => void) => {
    const d = clone(get().design);
    f(d);
    fitSections(d);
    persist(d);
    set({ design: d });
  };
  return {
    design: emptyDesign(),
    selection: null,
    dragging: null,
    showDims: false,
    canvas: null,
    started: false,

    setStarted: (v) => set({ started: v }),
    load: (d) => { const c = clone(d); c.qtyOverrides ??= {}; fitSections(c); persist(c); set({ design: c, selection: null, started: true }); },
    select: (s) => set({ selection: s }),
    setDragging: (id) => set({ dragging: id }),
    setShowDims: (v) => set({ showDims: v }),
    setCanvas: (c) => set({ canvas: c }),

    setName: (n) => mut((d) => { d.name = n; }),
    setWall: (w) => mut((d) => {
      const oldW = d.wall.width;
      Object.assign(d.wall, w);
      if (w.width && oldW) {
        const k = w.width / oldW; // scale side sections proportionally
        d.sections.left.width *= k; d.sections.right.width *= k;
        for (const l of d.lights) l.x *= k;
      }
    }),
    setTv: (p) => mut((d) => { Object.assign(d, p); }),
    setSectionWidth: (key, w) => mut((d) => { d.sections[key].width = w; }),
    updateSection: (key, p) => mut((d) => { Object.assign(d.sections[key], p); }),

    applyProduct: (p) => {
      if (p.light) return get().addLight(p);
      const sel = get().selection;
      const key: SectionKey = sel?.type === "section" ? sel.key : "center";
      mut((d) => {
        if (p.category === "molding") d.sections[key].moldingId = p.id;
        else d.sections[key].productId = p.id;
      });
      set({ selection: { type: "section", key } });
    },
    addLight: (p) => {
      const kind = p.light!.kind;
      const d0 = get().design;
      if (kind === "backlight" && d0.lights.some((l) => l.kind === "backlight")) return; // one per TV
      const n = d0.lights.filter((l) => l.productId === p.id).length;
      const W = d0.wall.width;
      const item: LightItem = {
        id: uid(), productId: p.id, kind,
        x: kind === "capsule" || kind === "sconce" ? (n % 2 === 0 ? -1 : 1) * Math.min(1.3, W / 2 - 0.3) : 0,
        y: kind === "strip" || kind === "linear" ? d0.wall.height - 0.35 - n * 0.2 : kind === "backlight" ? d0.tvHeight : 1.55,
        rotation: 0,
        scale: kind === "strip" ? Math.min(2, W * 0.5) : kind === "linear" ? p.widthMm / 1000 : 1,
        on: true, temp: "warm", intensity: 0.7,
      };
      mut((d) => { d.lights.push(item); });
      set({ selection: { type: "light", id: item.id } });
    },
    updateLight: (id, p) => mut((d) => { const l = d.lights.find((x) => x.id === id); if (l) Object.assign(l, p); }),
    duplicateLight: (id) => {
      const src = get().design.lights.find((x) => x.id === id);
      if (!src || src.kind === "backlight") return;
      const copy = { ...clone(src), id: uid(), x: src.x + 0.3 };
      mut((d) => { d.lights.push(copy); });
      set({ selection: { type: "light", id: copy.id } });
    },
    removeLight: (id) => { mut((d) => { d.lights = d.lights.filter((l) => l.id !== id); }); set({ selection: null }); },
    removeProduct: (productId) => mut((d) => {
      for (const k of ["left", "center", "right"] as SectionKey[]) {
        if (d.sections[k].productId === productId) d.sections[k].productId = null;
        if (d.sections[k].moldingId === productId) d.sections[k].moldingId = null;
      }
      d.lights = d.lights.filter((l) => l.productId !== productId);
      delete d.qtyOverrides[productId];
    }),
    setQty: (productId, qty) => mut((d) => { if (qty == null) delete d.qtyOverrides[productId]; else d.qtyOverrides[productId] = Math.max(1, Math.round(qty)); }),
  };
});

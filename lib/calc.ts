import type { DesignState, Product, ProjectLine, SectionKey } from "./types";

/** Cutting/waste allowance applied to panel quantities. */
export const WASTE = 0.1;

export const SECTION_KEYS: SectionKey[] = ["left", "center", "right"];

export function tvSize(inches: number) {
  const d = inches * 0.0254;
  const k = Math.sqrt(16 * 16 + 9 * 9);
  return { w: (d * 16) / k, h: (d * 9) / k };
}

/**
 * Approximate quantities from real product dimensions.
 * NOTE: estimates only — final quantities are confirmed by Mega Stroy after measuring.
 */
export function projectLines(d: DesignState, byId: Map<string, Product>): ProjectLine[] {
  const acc = new Map<string, { auto: number; notes: string[] }>();
  const add = (id: string, q: number, note: string) => {
    const e = acc.get(id) ?? { auto: 0, notes: [] };
    e.auto += q; e.notes.push(note); acc.set(id, e);
  };
  const H = d.wall.height;

  // Panels: area-based per section
  const panelArea = new Map<string, number>();
  for (const k of SECTION_KEYS) {
    const s = d.sections[k];
    if (s.productId && byId.has(s.productId)) panelArea.set(s.productId, (panelArea.get(s.productId) ?? 0) + s.width * H);
  }
  for (const [id, area] of panelArea) {
    const p = byId.get(id)!;
    const unitArea = (p.widthMm / 1000) * (p.heightMm / 1000);
    if (unitArea > 0) add(id, Math.ceil((area * (1 + WASTE)) / unitArea), `${area.toFixed(2)} m² + ${WASTE * 100}% waste`);
  }

  // Moldings: perimeter of the frame (inset 6 cm)
  for (const k of SECTION_KEYS) {
    const s = d.sections[k];
    if (!s.moldingId || !byId.has(s.moldingId)) continue;
    const p = byId.get(s.moldingId)!;
    const per = 2 * (Math.max(0, s.width - 0.12) + Math.max(0, H - 0.12));
    const len = p.widthMm / 1000 || 2.4;
    add(s.moldingId, Math.ceil((per * 1.05) / len), `${per.toFixed(2)} m frame (${k})`);
  }

  // Lights
  for (const l of d.lights) {
    const p = byId.get(l.productId);
    if (!p) continue;
    if (p.unit === "m") add(p.id, Math.ceil(l.scale * 1.05 * 10) / 10, `${l.scale.toFixed(2)} m`);
    else add(p.id, 1, "1 pc");
  }

  const lines: ProjectLine[] = [];
  for (const [id, e] of acc) {
    const product = byId.get(id)!;
    const autoQty = product.unit === "m" ? Math.round(e.auto * 10) / 10 : Math.ceil(e.auto);
    const qty = d.qtyOverrides[id] ?? autoQty;
    lines.push({ product, qty, autoQty, total: qty * product.price, note: e.notes.join(", ") });
  }
  return lines.sort((a, b) => a.product.category.localeCompare(b.product.category));
}

export const fmtMoney = (n: number) => `${Math.round(n).toLocaleString("ru-RU").replace(/,/g, " ")} so'm`;
export const fmtM = (m: number) => `${m.toFixed(2)} m`;
export const fmtCm = (m: number) => `${Math.round(m * 100)} cm`;
export const unitLabel: Record<string, string> = { sheet: "sheet", piece: "pc", m: "m", set: "set" };
export const availLabel: Record<string, { text: string; cls: string }> = {
  in_stock: { text: "In stock", cls: "bg-emerald-50 text-emerald-700" },
  low_stock: { text: "Low stock", cls: "bg-amber-50 text-amber-700" },
  out_of_stock: { text: "Out of stock", cls: "bg-rose-50 text-rose-700" },
};

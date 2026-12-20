"use client";
import { useMemo, useState } from "react";
import ProductThumb from "@/components/ProductThumb";
import { Icon } from "@/components/icons";
import { useDesign } from "@/lib/store";
import { availLabel, fmtCm, fmtMoney, tvSize, unitLabel } from "@/lib/calc";
import type { Category, ColorTemp, Product, ProjectLine, SectionKey } from "@/lib/types";

const SECTION_NAME: Record<SectionKey, string> = { left: "Left section", center: "Center section", right: "Right section" };

/* ── Catalog ───────────────────────────────────────────────────────────── */

export function CatalogPanel({ categories, products, onPicked }: { categories: Category[]; products: Product[]; onPicked?: () => void }) {
  const [cat, setCat] = useState(categories[0]?.id ?? "bamboo");
  const [q, setQ] = useState("");
  const selection = useDesign((s) => s.selection);
  const sections = useDesign((s) => s.design.sections);
  const applyProduct = useDesign((s) => s.applyProduct);
  const category = categories.find((c) => c.id === cat);
  const list = useMemo(() => products.filter((p) => (q ? `${p.name} ${p.code} ${p.color}`.toLowerCase().includes(q.toLowerCase()) : p.category === cat)), [products, cat, q]);
  const target: SectionKey = selection?.type === "section" ? selection.key : "center";
  const usedIds = new Set(Object.values(sections).flatMap((s) => [s.productId, s.moldingId]));

  return (
    <div className="flex h-full flex-col">
      <div className="space-y-3 border-b border-navy-900/5 p-4">
        <input className="input" placeholder="Search by name or code…" value={q} onChange={(e) => setQ(e.target.value)} />
        {!q && (
          <div className="-mx-1 flex gap-1.5 overflow-x-auto pb-1">
            {categories.map((c) => (
              <button key={c.id} onClick={() => setCat(c.id)} className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold transition ${c.id === cat ? "bg-navy-900 text-white" : "bg-beige-100 text-navy-900/70 hover:bg-beige-200"}`}>{c.name}</button>
            ))}
          </div>
        )}
        {category && category.kind !== "light" && !q && (
          <p className="text-xs text-navy-900/55">Tap a product to apply it to the <b className="text-navy-900">{SECTION_NAME[target].toLowerCase()}</b>. Select a section on the wall to change the target.</p>
        )}
        {category?.kind === "light" && !q && <p className="text-xs text-navy-900/55">Tap to add to the wall, then drag it into place.</p>}
      </div>
      <div className="panel-scroll flex-1 space-y-2 overflow-y-auto p-3">
        {list.length === 0 && <p className="p-4 text-center text-sm text-navy-900/50">No products found.</p>}
        {list.map((p) => {
          const out = p.availability === "out_of_stock";
          return (
            <button key={p.id} disabled={out} onClick={() => { applyProduct(p); onPicked?.(); }}
              className={`group flex w-full items-center gap-3 rounded-xl border bg-white p-2 text-left transition hover:border-wood-400 hover:shadow-md disabled:opacity-50 ${usedIds.has(p.id) ? "border-wood-400 ring-2 ring-wood-400/20" : "border-navy-900/5"}`}>
              <ProductThumb product={p} className="h-16 w-16 shrink-0 rounded-lg" />
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-semibold">{p.name}</div>
                <div className="text-[11px] text-navy-900/50">{p.code} · {p.color}</div>
                <div className="text-[11px] text-navy-900/50">{p.widthMm}×{p.heightMm}×{p.thicknessMm} mm</div>
                <div className="mt-1 flex items-center justify-between gap-2">
                  <span className="whitespace-nowrap text-[13px] font-bold">{fmtMoney(p.price)}<span className="text-[11px] font-normal text-navy-900/50"> /{unitLabel[p.unit]}</span></span>
                  <span className={`whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] font-semibold ${availLabel[p.availability].cls}`}>{availLabel[p.availability].text}</span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ── Settings ──────────────────────────────────────────────────────────── */

function Row({ label, value, children }: { label: string; value?: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between"><span className="label !mb-0">{label}</span>{value && <span className="text-xs font-semibold tabular-nums">{value}</span>}</div>
      {children}
    </div>
  );
}

function NumberM({ value, min, max, step = 0.05, onChange }: { value: number; min: number; max: number; step?: number; onChange: (v: number) => void }) {
  const [txt, setTxt] = useState<string | null>(null);
  return (
    <div className="relative">
      <input type="number" inputMode="decimal" className="input pr-8" min={min} max={max} step={step}
        value={txt ?? value.toFixed(2)}
        onChange={(e) => setTxt(e.target.value)}
        onBlur={() => { const v = parseFloat(String(txt).replace(",", ".")); if (!isNaN(v)) onChange(Math.min(max, Math.max(min, v))); setTxt(null); }}
        onKeyDown={(e) => { if (e.key === "Enter") (e.target as HTMLInputElement).blur(); }} />
      <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-navy-900/40">m</span>
    </div>
  );
}

const TV_SIZES = [43, 50, 55, 65, 75, 85, 98];

function WallSettings() {
  const d = useDesign((s) => s.design);
  const setWall = useDesign((s) => s.setWall);
  const setTv = useDesign((s) => s.setTv);
  const setSectionWidth = useDesign((s) => s.setSectionWidth);
  const showDims = useDesign((s) => s.showDims);
  const setShowDims = useDesign((s) => s.setShowDims);
  const W = d.wall.width;
  const tv = tvSize(d.tvInches);
  return (
    <div className="space-y-5">
      <h3 className="font-display text-xl">Wall &amp; TV</h3>
      <div className="grid grid-cols-2 gap-3">
        <Row label="Width"><NumberM value={W} min={1.5} max={10} onChange={(v) => setWall({ width: v })} /></Row>
        <Row label="Height"><NumberM value={d.wall.height} min={2} max={4.5} onChange={(v) => setWall({ height: v })} /></Row>
      </div>
      <Row label="Wall colour">
        <div className="flex items-center gap-2">
          {["#ece6dc", "#f5f3ef", "#d9cdb8", "#3a3d42", "#2a2622", "#c8d0d6"].map((c) => (
            <button key={c} onClick={() => setWall({ color: c })} className={`h-8 w-8 rounded-full border-2 ${d.wall.color === c ? "border-wood-500" : "border-white"} shadow`} style={{ background: c }} aria-label={c} />
          ))}
          <input type="color" value={d.wall.color} onChange={(e) => setWall({ color: e.target.value })} className="h-8 w-10 cursor-pointer rounded" />
        </div>
      </Row>
      <Row label="Left section" value={fmtCm(d.sections.left.width)}>
        <input type="range" min={0.3} max={(W - 0.3) / 2} step={0.01} value={d.sections.left.width} onChange={(e) => setSectionWidth("left", +e.target.value)} />
      </Row>
      <Row label="Right section" value={fmtCm(d.sections.right.width)}>
        <input type="range" min={0.3} max={(W - 0.3) / 2} step={0.01} value={d.sections.right.width} onChange={(e) => setSectionWidth("right", +e.target.value)} />
      </Row>
      <div className="rounded-xl bg-beige-100 px-3 py-2 text-xs">Center section: <b>{fmtCm(d.sections.center.width)}</b></div>
      <label className="flex items-center justify-between rounded-xl border border-navy-900/5 bg-white px-3 py-2.5 text-sm font-medium">
        Show TV <input type="checkbox" checked={d.showTv} onChange={(e) => setTv({ showTv: e.target.checked })} className="h-4 w-4 accent-[#a87b4f]" />
      </label>
      {d.showTv && (
        <>
          <Row label="TV size" value={`${fmtCm(tv.w)} × ${fmtCm(tv.h)}`}>
            <div className="grid grid-cols-4 gap-1.5">
              {TV_SIZES.map((s) => <button key={s} onClick={() => setTv({ tvInches: s })} className={`rounded-lg py-1.5 text-xs font-semibold ${d.tvInches === s ? "bg-navy-900 text-white" : "bg-beige-100"}`}>{s}″</button>)}
            </div>
          </Row>
          <Row label="TV centre height" value={fmtCm(d.tvHeight)}>
            <input type="range" min={0.6} max={d.wall.height - 0.4} step={0.01} value={d.tvHeight} onChange={(e) => setTv({ tvHeight: +e.target.value })} />
          </Row>
        </>
      )}
      <label className="flex items-center justify-between rounded-xl border border-navy-900/5 bg-white px-3 py-2.5 text-sm font-medium">
        Measurement tool <input type="checkbox" checked={showDims} onChange={(e) => setShowDims(e.target.checked)} className="h-4 w-4 accent-[#a87b4f]" />
      </label>
    </div>
  );
}

function SectionSettings({ k, byId, moldings }: { k: SectionKey; byId: Map<string, Product>; moldings: Product[] }) {
  const d = useDesign((s) => s.design);
  const s = d.sections[k];
  const updateSection = useDesign((st) => st.updateSection);
  const setSectionWidth = useDesign((st) => st.setSectionWidth);
  const select = useDesign((st) => st.select);
  const p = s.productId ? byId.get(s.productId) : undefined;
  const W = d.wall.width;
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h3 className="font-display text-xl">{SECTION_NAME[k]}</h3>
        <button onClick={() => select({ type: "wall" })} className="text-xs font-semibold text-wood-500">Wall settings</button>
      </div>
      <div className="flex gap-1.5">
        {(["left", "center", "right"] as SectionKey[]).map((kk) => (
          <button key={kk} onClick={() => select({ type: "section", key: kk })} className={`flex-1 rounded-lg py-1.5 text-xs font-semibold capitalize ${kk === k ? "bg-navy-900 text-white" : "bg-beige-100"}`}>{kk}</button>
        ))}
      </div>
      {p ? (
        <div className="flex items-center gap-3 rounded-xl border border-navy-900/5 bg-white p-2">
          <ProductThumb product={p} className="h-14 w-14 rounded-lg" />
          <div className="min-w-0 flex-1">
            <div className="truncate text-sm font-semibold">{p.name}</div>
            <div className="text-[11px] text-navy-900/50">{p.code} · {p.widthMm}×{p.heightMm} mm</div>
          </div>
          <button onClick={() => updateSection(k, { productId: null })} className="rounded-lg p-2 text-rose-600 hover:bg-rose-50" aria-label="Remove panel">{Icon.trash}</button>
        </div>
      ) : (
        <p className="rounded-xl border border-dashed border-navy-900/15 p-4 text-center text-sm text-navy-900/55">No panel yet — pick one from the catalog.</p>
      )}
      <Row label="Section size" value={`${fmtCm(s.width)} × ${fmtCm(d.wall.height)}`}>
        {k === "center"
          ? <p className="text-xs text-navy-900/50">Centre width follows the wall width minus left and right sections.</p>
          : <input type="range" min={0.3} max={(W - 0.3) / 2} step={0.01} value={s.width} onChange={(e) => setSectionWidth(k, +e.target.value)} />}
      </Row>
      {p && (
        <Row label="Colour tint">
          <div className="flex items-center gap-2">
            {["#ffffff", "#f2e2c9", "#e0c7a6", "#b9a48c", "#8f8f8f"].map((c) => (
              <button key={c} onClick={() => updateSection(k, { tint: c })} className={`h-8 w-8 rounded-full border-2 ${s.tint === c ? "border-wood-500" : "border-white"} shadow`} style={{ background: c }} aria-label={`tint ${c}`} />
            ))}
            <input type="color" value={s.tint} onChange={(e) => updateSection(k, { tint: e.target.value })} className="h-8 w-10 cursor-pointer rounded" />
          </div>
          <p className="mt-1 text-[11px] text-navy-900/45">White = original product colour.</p>
        </Row>
      )}
      <Row label="Decorative border / molding">
        <select className="input" value={s.moldingId ?? ""} onChange={(e) => updateSection(k, { moldingId: e.target.value || null })}>
          <option value="">None</option>
          {moldings.map((m) => <option key={m.id} value={m.id}>{m.name} — {fmtMoney(m.price)}</option>)}
        </select>
      </Row>
    </div>
  );
}

const TEMPS: { id: ColorTemp; label: string; c: string }[] = [
  { id: "warm", label: "Warm", c: "#ffb36b" }, { id: "neutral", label: "Neutral", c: "#fff0db" }, { id: "cool", label: "Cool", c: "#d6e6ff" },
];

function LightSettings({ id, byId }: { id: string; byId: Map<string, Product> }) {
  const d = useDesign((s) => s.design);
  const l = d.lights.find((x) => x.id === id);
  const update = useDesign((s) => s.updateLight);
  const dup = useDesign((s) => s.duplicateLight);
  const remove = useDesign((s) => s.removeLight);
  if (!l) return null;
  const p = byId.get(l.productId);
  const W = d.wall.width, H = d.wall.height;
  const linear = l.kind === "strip" || l.kind === "linear";
  const backlight = l.kind === "backlight";
  return (
    <div className="space-y-5">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="font-display text-xl">{p?.name ?? "Light"}</h3>
          <div className="text-xs text-navy-900/50">{p?.code}</div>
        </div>
        <label className="flex items-center gap-2 text-sm font-semibold">
          {l.on ? "On" : "Off"}
          <button onClick={() => update(id, { on: !l.on })} className={`relative h-6 w-11 rounded-full transition ${l.on ? "bg-wood-500" : "bg-navy-900/20"}`} aria-label="Toggle light">
            <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition ${l.on ? "left-[22px]" : "left-0.5"}`} />
          </button>
        </label>
      </div>
      <Row label="Light colour">
        <div className="grid grid-cols-3 gap-1.5">
          {TEMPS.map((t) => (
            <button key={t.id} onClick={() => update(id, { temp: t.id })} className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold ${l.temp === t.id ? "bg-navy-900 text-white" : "bg-beige-100"}`}>
              <span className="h-3 w-3 rounded-full border border-black/10" style={{ background: t.c }} />{t.label}
            </button>
          ))}
        </div>
      </Row>
      <Row label="Brightness" value={`${Math.round(l.intensity * 100)}%`}>
        <input type="range" min={0.05} max={1} step={0.01} value={l.intensity} onChange={(e) => update(id, { intensity: +e.target.value })} />
      </Row>
      {!backlight && (
        <>
          <Row label="Horizontal position" value={fmtCm(l.x + W / 2) + " from left"}>
            <input type="range" min={-W / 2 + 0.05} max={W / 2 - 0.05} step={0.01} value={l.x} onChange={(e) => update(id, { x: +e.target.value })} />
          </Row>
          <Row label="Height from floor" value={fmtCm(l.y)}>
            <input type="range" min={0.05} max={H - 0.05} step={0.01} value={l.y} onChange={(e) => update(id, { y: +e.target.value })} />
          </Row>
          <Row label="Rotation" value={`${l.rotation}°`}>
            <input type="range" min={-90} max={90} step={1} value={l.rotation} onChange={(e) => update(id, { rotation: +e.target.value })} />
          </Row>
          <Row label={linear ? "Length" : "Size"} value={linear ? `${l.scale.toFixed(2)} m` : `${Math.round(l.scale * 100)}%`}>
            <input type="range" min={linear ? 0.3 : 0.6} max={linear ? W : 1.6} step={0.01} value={l.scale} onChange={(e) => update(id, { scale: +e.target.value })} />
          </Row>
        </>
      )}
      {backlight && <p className="text-xs text-navy-900/55">The backlight follows the TV automatically.</p>}
      <div className="grid grid-cols-2 gap-2">
        {!backlight && <button onClick={() => dup(id)} className="btn btn-ghost !py-2 text-navy-900">{Icon.copy} Duplicate</button>}
        <button onClick={() => remove(id)} className={`btn btn-ghost !py-2 text-rose-600 ${backlight ? "col-span-2" : ""}`}>{Icon.trash} Delete</button>
      </div>
      {!backlight && <p className="text-[11px] text-navy-900/45">Tip: drag the lamp directly on the 3D wall to move it.</p>}
    </div>
  );
}

export function SettingsPanel({ byId, moldings }: { byId: Map<string, Product>; moldings: Product[] }) {
  const selection = useDesign((s) => s.selection);
  return (
    <div className="panel-scroll h-full overflow-y-auto p-5">
      {selection?.type === "section" ? <SectionSettings k={selection.key} byId={byId} moldings={moldings} />
        : selection?.type === "light" ? <LightSettings id={selection.id} byId={byId} />
          : <WallSettings />}
    </div>
  );
}

/* ── Project summary ───────────────────────────────────────────────────── */

export function SummaryTable({ lines, total }: { lines: ProjectLine[]; total: number }) {
  const setQty = useDesign((s) => s.setQty);
  const removeProduct = useDesign((s) => s.removeProduct);
  if (!lines.length) return <p className="py-6 text-center text-sm text-navy-900/50">Your project is empty. Add products from the catalog.</p>;
  return (
    <div>
      <div className="space-y-1.5">
        {lines.map((l) => (
          <div key={l.product.id} className="flex items-center gap-3 rounded-xl bg-white p-2 text-sm">
            <ProductThumb product={l.product} className="h-10 w-10 shrink-0 rounded-lg" />
            <div className="min-w-0 flex-1">
              <div className="truncate font-semibold">{l.product.name}</div>
              <div className="text-[11px] text-navy-900/50">{l.product.code} · {fmtMoney(l.product.price)} / {unitLabel[l.product.unit]}</div>
            </div>
            <div className="flex items-center gap-1">
              <input type="number" min={1} step={l.product.unit === "m" ? 0.1 : 1} value={l.qty}
                onChange={(e) => setQty(l.product.id, e.target.value === "" ? null : +e.target.value)}
                className="w-16 rounded-lg border border-beige-200 px-2 py-1 text-right text-sm tabular-nums" title={`Auto estimate: ${l.autoQty} (${l.note})`} />
              <span className="w-8 text-[11px] text-navy-900/50">{unitLabel[l.product.unit]}</span>
            </div>
            <div className="hidden w-32 text-right font-semibold tabular-nums sm:block">{fmtMoney(l.total)}</div>
            <button onClick={() => removeProduct(l.product.id)} className="rounded-lg p-1.5 text-navy-900/40 hover:bg-rose-50 hover:text-rose-600" aria-label="Remove">{Icon.close}</button>
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-baseline justify-between border-t border-navy-900/10 pt-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-navy-900/60">Estimated cost</span>
        <span className="font-display text-2xl font-semibold">{fmtMoney(total)}</span>
      </div>
      <p className="mt-1 text-[11px] leading-snug text-navy-900/45">Estimate only. Quantities are approximate (product size + 10% cutting allowance) and are not guaranteed installation quantities. Mega Stroy confirms the final list after measuring.</p>
    </div>
  );
}

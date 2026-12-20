"use client";
import { useMemo, useState } from "react";
import ProductThumb from "@/components/ProductThumb";
import { Icon } from "@/components/icons";
import { useDesign } from "@/lib/store";
import { availLabel, fmtCm, fmtMoney, tvSize, unitLabel } from "@/lib/calc";
import type { Category, ColorTemp, Product, ProjectLine, SectionKey } from "@/lib/types";

const SECTION_NAME: Record<SectionKey, string> = { left: "Shep bólim", center: "Oraylıq bólim", right: "Oń bólim" };
const SECTION_SHORT: Record<SectionKey, string> = { left: "Shep", center: "Oray", right: "Oń" };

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
      <div className="space-y-2.5 border-b border-navy-900/5 px-4 pb-3 lg:space-y-3 lg:p-4">
        <input className="input hidden lg:block" placeholder="Atı yamasa kodı boyınsha izlew…" value={q} onChange={(e) => setQ(e.target.value)} />
        {!q && (
          <div className="-mx-1 flex gap-1.5 overflow-x-auto pb-1">
            {categories.map((c) => (
              <button key={c.id} onClick={() => setCat(c.id)} className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold transition ${c.id === cat ? "bg-navy-900 text-white" : "bg-beige-100 text-navy-900/70 hover:bg-beige-200"}`}>{c.name}</button>
            ))}
          </div>
        )}
        {category && category.kind !== "light" && !q && (
          <p className="hidden text-xs text-navy-900/55 lg:block">Ónim <b className="text-navy-900">{SECTION_NAME[target].toLowerCase()}</b>ge qoyıladı. Basqa bólimdi tańlaw ushın diywaldaǵı bólimdi basıń.</p>
        )}
        {category?.kind === "light" && !q && <p className="hidden text-xs text-navy-900/55 lg:block">Basıń — diywalǵa qosıladı, keyin barmaq penen kerekli jerge súyreń.</p>}
      </div>
      <div className="panel-scroll grid flex-1 auto-rows-min grid-cols-2 gap-2 overflow-y-auto p-3 lg:block lg:space-y-2">
        {list.length === 0 && <p className="col-span-2 p-4 text-center text-sm text-navy-900/50">Ónim tabılmadı.</p>}
        {list.map((p) => {
          const out = p.availability === "out_of_stock";
          return (
            <button key={p.id} disabled={out} onClick={() => { applyProduct(p); onPicked?.(); }}
              className={`group flex w-full flex-col items-stretch gap-2 rounded-xl border bg-white p-2 text-left lg:flex-row lg:items-center lg:gap-3 transition hover:border-wood-400 hover:shadow-md disabled:opacity-50 ${usedIds.has(p.id) ? "border-wood-400 ring-2 ring-wood-400/20" : "border-navy-900/5"}`}>
              <ProductThumb product={p} className="h-20 w-full shrink-0 rounded-lg lg:h-16 lg:w-16" />
              <div className="min-w-0 flex-1">
                <div className="line-clamp-2 text-sm font-semibold leading-snug lg:truncate">{p.name}</div>
                <div className="hidden text-[11px] text-navy-900/50 lg:block">{p.code} · {p.color}</div>
                <div className="text-[11px] text-navy-900/50">{p.widthMm}×{p.heightMm}×{p.thicknessMm} mm</div>
                <div className="mt-1 flex flex-wrap items-center justify-between gap-1">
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
      <h3 className="font-display text-xl">Diywal hám televizor</h3>
      <div className="grid grid-cols-2 gap-3">
        <Row label="Eni"><NumberM value={W} min={1.5} max={10} onChange={(v) => setWall({ width: v })} /></Row>
        <Row label="Biyikligi"><NumberM value={d.wall.height} min={2} max={4.5} onChange={(v) => setWall({ height: v })} /></Row>
      </div>
      <Row label="Diywal reńi">
        <div className="flex items-center gap-2">
          {["#ece6dc", "#f5f3ef", "#d9cdb8", "#3a3d42", "#2a2622", "#c8d0d6"].map((c) => (
            <button key={c} onClick={() => setWall({ color: c })} className={`h-8 w-8 rounded-full border-2 ${d.wall.color === c ? "border-wood-500" : "border-white"} shadow`} style={{ background: c }} aria-label={c} />
          ))}
          <input type="color" value={d.wall.color} onChange={(e) => setWall({ color: e.target.value })} className="h-8 w-10 cursor-pointer rounded" />
        </div>
      </Row>
      <Row label="Shep bólim" value={fmtCm(d.sections.left.width)}>
        <input type="range" min={0.3} max={(W - 0.3) / 2} step={0.01} value={d.sections.left.width} onChange={(e) => setSectionWidth("left", +e.target.value)} />
      </Row>
      <Row label="Oń bólim" value={fmtCm(d.sections.right.width)}>
        <input type="range" min={0.3} max={(W - 0.3) / 2} step={0.01} value={d.sections.right.width} onChange={(e) => setSectionWidth("right", +e.target.value)} />
      </Row>
      <div className="rounded-xl bg-beige-100 px-3 py-2 text-xs">Oraylıq bólim: <b>{fmtCm(d.sections.center.width)}</b></div>
      <label className="flex items-center justify-between rounded-xl border border-navy-900/5 bg-white px-3 py-2.5 text-sm font-medium">
        Televizordı kórsetiw <input type="checkbox" checked={d.showTv} onChange={(e) => setTv({ showTv: e.target.checked })} className="h-4 w-4 accent-[#a87b4f]" />
      </label>
      {d.showTv && (
        <>
          <Row label="Televizor ólshemi" value={`${fmtCm(tv.w)} × ${fmtCm(tv.h)}`}>
            <div className="grid grid-cols-4 gap-1.5">
              {TV_SIZES.map((s) => <button key={s} onClick={() => setTv({ tvInches: s })} className={`rounded-lg py-2.5 text-sm font-semibold ${d.tvInches === s ? "bg-navy-900 text-white" : "bg-beige-100"}`}>{s}″</button>)}
            </div>
          </Row>
          <Row label="Televizor biyikligi (ortası)" value={fmtCm(d.tvHeight)}>
            <input type="range" min={0.6} max={d.wall.height - 0.4} step={0.01} value={d.tvHeight} onChange={(e) => setTv({ tvHeight: +e.target.value })} />
          </Row>
        </>
      )}
      <label className="flex items-center justify-between rounded-xl border border-navy-900/5 bg-white px-3 py-2.5 text-sm font-medium">
        Ólshew quralı <input type="checkbox" checked={showDims} onChange={(e) => setShowDims(e.target.checked)} className="h-4 w-4 accent-[#a87b4f]" />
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
        <button onClick={() => select({ type: "wall" })} className="text-xs font-semibold text-wood-500">Diywal sazlawları</button>
      </div>
      <div className="flex gap-1.5">
        {(["left", "center", "right"] as SectionKey[]).map((kk) => (
          <button key={kk} onClick={() => select({ type: "section", key: kk })} className={`flex-1 rounded-lg py-2.5 text-sm font-semibold ${kk === k ? "bg-navy-900 text-white" : "bg-beige-100"}`}>{SECTION_SHORT[kk]}</button>
        ))}
      </div>
      {p ? (
        <div className="flex items-center gap-3 rounded-xl border border-navy-900/5 bg-white p-2">
          <ProductThumb product={p} className="h-14 w-14 rounded-lg" />
          <div className="min-w-0 flex-1">
            <div className="truncate text-sm font-semibold">{p.name}</div>
            <div className="text-[11px] text-navy-900/50">{p.code} · {p.widthMm}×{p.heightMm} mm</div>
          </div>
          <button onClick={() => updateSection(k, { productId: null })} className="rounded-lg p-2 text-rose-600 hover:bg-rose-50" aria-label="Paneldi alıp taslaw">{Icon.trash}</button>
        </div>
      ) : (
        <p className="rounded-xl border border-dashed border-navy-900/15 p-4 text-center text-sm text-navy-900/55">Panel ele tańlanbaǵan — katalogtan tańlań.</p>
      )}
      <Row label="Bólim ólshemi" value={`${fmtCm(s.width)} × ${fmtCm(d.wall.height)}`}>
        {k === "center"
          ? <p className="text-xs text-navy-900/50">Oraylıq bólim eni = diywal eni − shep hám oń bólimler.</p>
          : <input type="range" min={0.3} max={(W - 0.3) / 2} step={0.01} value={s.width} onChange={(e) => setSectionWidth(k, +e.target.value)} />}
      </Row>
      {p && (
        <Row label="Reń tusi">
          <div className="flex items-center gap-2">
            {["#ffffff", "#f2e2c9", "#e0c7a6", "#b9a48c", "#8f8f8f"].map((c) => (
              <button key={c} onClick={() => updateSection(k, { tint: c })} className={`h-8 w-8 rounded-full border-2 ${s.tint === c ? "border-wood-500" : "border-white"} shadow`} style={{ background: c }} aria-label={`tint ${c}`} />
            ))}
            <input type="color" value={s.tint} onChange={(e) => updateSection(k, { tint: e.target.value })} className="h-8 w-10 cursor-pointer rounded" />
          </div>
          <p className="mt-1 text-[11px] text-navy-900/45">Aq = ónimniń óz reńi.</p>
        </Row>
      )}
      <Row label="Dekorativ ramka / molding">
        <select className="input" value={s.moldingId ?? ""} onChange={(e) => updateSection(k, { moldingId: e.target.value || null })}>
          <option value="">Joq</option>
          {moldings.map((m) => <option key={m.id} value={m.id}>{m.name} — {fmtMoney(m.price)}</option>)}
        </select>
      </Row>
    </div>
  );
}

const TEMPS: { id: ColorTemp; label: string; c: string }[] = [
  { id: "warm", label: "Jıllı", c: "#ffb36b" }, { id: "neutral", label: "Neytral", c: "#fff0db" }, { id: "cool", label: "Salqın", c: "#d6e6ff" },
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
          <h3 className="font-display text-xl">{p?.name ?? "Shıra"}</h3>
          <div className="text-xs text-navy-900/50">{p?.code}</div>
        </div>
        <label className="flex items-center gap-2 text-sm font-semibold">
          {l.on ? "Jaǵıq" : "Óshik"}
          <button onClick={() => update(id, { on: !l.on })} className={`relative h-6 w-11 rounded-full transition ${l.on ? "bg-wood-500" : "bg-navy-900/20"}`} aria-label="Shıranı jaǵıw / óshiriw">
            <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition ${l.on ? "left-[22px]" : "left-0.5"}`} />
          </button>
        </label>
      </div>
      <Row label="Jaqtılıq reńi">
        <div className="grid grid-cols-3 gap-1.5">
          {TEMPS.map((t) => (
            <button key={t.id} onClick={() => update(id, { temp: t.id })} className={`flex items-center justify-center gap-1.5 rounded-lg py-2.5 text-sm font-semibold ${l.temp === t.id ? "bg-navy-900 text-white" : "bg-beige-100"}`}>
              <span className="h-3 w-3 rounded-full border border-black/10" style={{ background: t.c }} />{t.label}
            </button>
          ))}
        </div>
      </Row>
      <Row label="Jaqtılıǵı" value={`${Math.round(l.intensity * 100)}%`}>
        <input type="range" min={0.05} max={1} step={0.01} value={l.intensity} onChange={(e) => update(id, { intensity: +e.target.value })} />
      </Row>
      {!backlight && (
        <>
          <Row label="Gorizontal ornı" value={"shepten " + fmtCm(l.x + W / 2)}>
            <input type="range" min={-W / 2 + 0.05} max={W / 2 - 0.05} step={0.01} value={l.x} onChange={(e) => update(id, { x: +e.target.value })} />
          </Row>
          <Row label="Edennen biyikligi" value={fmtCm(l.y)}>
            <input type="range" min={0.05} max={H - 0.05} step={0.01} value={l.y} onChange={(e) => update(id, { y: +e.target.value })} />
          </Row>
          <Row label="Burılıw" value={`${l.rotation}°`}>
            <input type="range" min={-90} max={90} step={1} value={l.rotation} onChange={(e) => update(id, { rotation: +e.target.value })} />
          </Row>
          <Row label={linear ? "Uzınlıǵı" : "Ólshemi"} value={linear ? `${l.scale.toFixed(2)} m` : `${Math.round(l.scale * 100)}%`}>
            <input type="range" min={linear ? 0.3 : 0.6} max={linear ? W : 1.6} step={0.01} value={l.scale} onChange={(e) => update(id, { scale: +e.target.value })} />
          </Row>
        </>
      )}
      {backlight && <p className="text-xs text-navy-900/55">Arqa jaqtılıq televizorǵa avtomat túrde baylanǵan.</p>}
      <div className="grid grid-cols-2 gap-2">
        {!backlight && <button onClick={() => dup(id)} className="btn btn-ghost !py-2 text-navy-900">{Icon.copy} Nusqa alıw</button>}
        <button onClick={() => remove(id)} className={`btn btn-ghost !py-2 text-rose-600 ${backlight ? "col-span-2" : ""}`}>{Icon.trash} Óshiriw</button>
      </div>
      {!backlight && <p className="text-[11px] text-navy-900/45">Keńes: shıranı 3D diywaldıń ústinde barmaq penen súyrep jılıstırıń.</p>}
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
  if (!lines.length) return <p className="py-6 text-center text-sm text-navy-900/50">Joybarıńız bos. Katalogtan ónim qosıń.</p>;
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
                className="w-16 rounded-lg border border-beige-200 px-2 py-2 text-right text-base tabular-nums" title={`Avtomat esap: ${l.autoQty} (${l.note})`} />
              <span className="w-8 text-[11px] text-navy-900/50">{unitLabel[l.product.unit]}</span>
            </div>
            <div className="hidden w-32 text-right font-semibold tabular-nums sm:block">{fmtMoney(l.total)}</div>
            <button onClick={() => removeProduct(l.product.id)} className="rounded-lg p-1.5 text-navy-900/40 hover:bg-rose-50 hover:text-rose-600" aria-label="Alıp taslaw">{Icon.close}</button>
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-baseline justify-between border-t border-navy-900/10 pt-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-navy-900/60">Shama menen bahası</span>
        <span className="font-display text-2xl font-semibold">{fmtMoney(total)}</span>
      </div>
      <p className="mt-1 text-[11px] leading-snug text-navy-900/45">Bul tek shama menen esap. Muǵdarlar ónim ólshemi + 10% kesiw qorı boyınsha esaplanǵan hám ornatıw ushın kepillengen muǵdar emes. Aqırǵı dizimdi Mega Stroy ólshep bolǵannan keyin tastıyıqlaydı.</p>
    </div>
  );
}

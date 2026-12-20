"use client";
import { useEffect, useState } from "react";
import { emptyDesign } from "@/lib/seed";
import { readCurrent, useDesign } from "@/lib/store";
import { deleteSaved, listSaved, type SavedDesign } from "@/lib/orders";
import { swatchUrl } from "@/lib/textures";
import type { Product, Template } from "@/lib/types";
import { Icon } from "@/components/icons";

export function TemplatePreview({ t, byId, className = "" }: { t: Template; byId: Map<string, Product>; className?: string }) {
  const [urls, setUrls] = useState<(string | null)[]>([null, null, null]);
  useEffect(() => {
    const s = t.design.sections;
    setUrls([s.left, s.center, s.right].map((x) => {
      const p = x.productId ? byId.get(x.productId) : undefined;
      return p?.imageUrl ?? (p?.material ? swatchUrl(p.material, 160) : null);
    }));
  }, [t, byId]);
  const s = t.design.sections;
  const W = t.design.wall.width;
  const hasBacklight = t.design.lights.some((l) => l.kind === "backlight");
  return (
    <div className={`relative flex overflow-hidden ${className}`} style={{ background: t.design.wall.color }}>
      {[s.left, s.center, s.right].map((x, i) => (
        <div key={i} className="h-full bg-cover bg-center" style={{ width: `${(x.width / W) * 100}%`, backgroundImage: urls[i] ? `url(${urls[i]})` : undefined, outline: x.moldingId ? "2px solid rgba(201,164,92,.8)" : undefined, outlineOffset: -8 }} />
      ))}
      <div className="absolute left-1/2 top-[38%] h-[30%] w-[30%] -translate-x-1/2 -translate-y-1/2 rounded-sm bg-black" style={{ boxShadow: hasBacklight ? "0 0 24px 8px rgba(255,180,110,.6)" : "0 6px 16px rgba(0,0,0,.35)" }} />
      <div className="absolute bottom-[8%] left-1/2 h-[10%] w-[40%] -translate-x-1/2 bg-[#f2eee8] shadow" />
    </div>
  );
}

export default function StartScreen({ templates, byId }: { templates: Template[]; byId: Map<string, Product> }) {
  const load = useDesign((s) => s.load);
  const [w, setW] = useState("4");
  const [h, setH] = useState("2.8");
  const [tv, setTv] = useState(65);
  const [color, setColor] = useState("#ece6dc");
  const [err, setErr] = useState<string | null>(null);
  const [saved, setSaved] = useState<SavedDesign[]>([]);
  const [hasCurrent, setHasCurrent] = useState(false);
  useEffect(() => { setSaved(listSaved()); setHasCurrent(!!readCurrent()); }, []);

  const create = () => {
    const W = parseFloat(w.replace(",", ".")), H = parseFloat(h.replace(",", "."));
    if (!(W >= 1.5 && W <= 10)) return setErr("Diywal eni 1,5 hám 10 m aralıǵında bolıwı kerek.");
    if (!(H >= 2 && H <= 4.5)) return setErr("Diywal biyikligi 2 hám 4,5 m aralıǵında bolıwı kerek.");
    load(emptyDesign(W, H, tv, color));
  };

  return (
    <div className="panel-scroll h-full overflow-y-auto bg-beige-50">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
        <div className="fade-up text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-wood-500">3D TV diywal konstruktorı</p>
          <h1 className="font-display mt-2 text-[28px] leading-tight sm:text-5xl">Qalay baslaymız?</h1>
        </div>
        {hasCurrent && (
          <div className="mt-6 flex justify-center">
            <button className="btn btn-ghost text-navy-900" onClick={() => { const c = readCurrent(); if (c) load(c); }}>Aldıńǵı dizayndı dawam ettiriw {Icon.arrow}</button>
          </div>
        )}

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.6fr_1fr]">
          <section>
            <div className="mb-4 flex items-center gap-3"><span className="grid h-7 w-7 place-items-center rounded-full bg-navy-900 text-xs font-bold text-white">A</span><h2 className="text-lg font-semibold">Tayar dizaynlar</h2></div>
            <div className="grid gap-4 sm:grid-cols-2">
              {templates.map((t) => (
                <button key={t.id} onClick={() => load(t.design)} className="group overflow-hidden rounded-2xl border border-navy-900/5 bg-white text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-xl">
                  <TemplatePreview t={t} byId={byId} className="aspect-[16/9]" />
                  <div className="p-4">
                    <div className="font-semibold">{t.name}</div>
                    <p className="mt-1 line-clamp-2 text-xs text-navy-900/55">{t.description}</p>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-wood-500">3D redaktorda ashıw {Icon.arrow}</span>
                  </div>
                </button>
              ))}
            </div>
          </section>

          <section>
            <div className="mb-4 flex items-center gap-3"><span className="grid h-7 w-7 place-items-center rounded-full bg-navy-900 text-xs font-bold text-white">B</span><h2 className="text-lg font-semibold">Nólden jaratıw</h2></div>
            <div className="space-y-4 rounded-2xl border border-navy-900/5 bg-white p-5 shadow-sm">
              <div className="grid grid-cols-2 gap-3">
                <div><label className="label">Diywal eni (m)</label><input className="input" inputMode="decimal" value={w} onChange={(e) => setW(e.target.value)} /></div>
                <div><label className="label">Diywal biyikligi (m)</label><input className="input" inputMode="decimal" value={h} onChange={(e) => setH(e.target.value)} /></div>
              </div>
              <div>
                <label className="label">Televizor ólshemi</label>
                <div className="grid grid-cols-4 gap-1.5">
                  {[43, 50, 55, 65, 75, 85, 98].map((s) => <button key={s} onClick={() => setTv(s)} className={`rounded-lg py-2.5 text-sm font-semibold ${tv === s ? "bg-navy-900 text-white" : "bg-beige-100"}`}>{s}″</button>)}
                </div>
              </div>
              <div>
                <label className="label">Diywal reńi (májbúriy emes)</label>
                <div className="flex items-center gap-2">
                  {["#ece6dc", "#f5f3ef", "#d9cdb8", "#3a3d42"].map((c) => <button key={c} onClick={() => setColor(c)} className={`h-8 w-8 rounded-full border-2 shadow ${color === c ? "border-wood-500" : "border-white"}`} style={{ background: c }} aria-label={c} />)}
                  <input type="color" value={color} onChange={(e) => setColor(e.target.value)} className="h-8 w-10 rounded" />
                </div>
              </div>
              {err && <p className="text-sm text-rose-600">{err}</p>}
              <button onClick={create} className="btn btn-primary w-full">3D DIYWALDI JARATIW</button>
            </div>

            {saved.length > 0 && (
              <div className="mt-6">
                <h3 className="mb-2 text-sm font-semibold">Usı qurılmada saqlanǵanlar</h3>
                <div className="space-y-2">
                  {saved.map((s) => (
                    <div key={s.id} className="flex items-center gap-3 rounded-xl border border-navy-900/5 bg-white p-2">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      {s.thumb ? <img src={s.thumb} alt="" className="h-12 w-20 rounded object-cover" /> : <div className="h-12 w-20 rounded bg-beige-100" />}
                      <button className="min-w-0 flex-1 text-left" onClick={() => load(s.design)}>
                        <div className="truncate text-sm font-semibold">{s.name}</div>
                        <div className="text-[11px] text-navy-900/50">{new Date(s.savedAt).toLocaleString()}</div>
                      </button>
                      <button onClick={() => { deleteSaved(s.id); setSaved(listSaved()); }} className="p-2 text-navy-900/40 hover:text-rose-600" aria-label="Saqlanǵan dizayndı óshiriw">{Icon.trash}</button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}

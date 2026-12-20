"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useCatalog } from "@/lib/data";
import { useDesign } from "@/lib/store";
import { projectLines, fmtMoney } from "@/lib/calc";
import { downloadDataUrl, makePdf, saveDesign, snapshot } from "@/lib/orders";
import { CatalogPanel, SettingsPanel, SummaryTable } from "./panels";
import StartScreen from "./StartScreen";
import OrderDialog from "./OrderDialog";
import { Logo } from "@/components/Header";
import { Icon } from "@/components/icons";

const SceneCanvas = dynamic(() => import("./Scene"), {
  ssr: false,
  loading: () => (
    <div className="grid h-full place-items-center">
      <div className="text-center">
        <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-wood-400 border-t-transparent" />
        <p className="mt-3 text-sm text-navy-900/60">Loading 3D scene…</p>
      </div>
    </div>
  ),
});

type MobileTab = "catalog" | "edit" | "project" | null;

function Toast({ msg }: { msg: string | null }) {
  if (!msg) return null;
  return <div className="fixed left-1/2 top-20 z-50 -translate-x-1/2 rounded-full bg-navy-900 px-4 py-2 text-sm text-white shadow-xl">{msg}</div>;
}

function hasWebGL() {
  try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); } catch { return false; }
}

export default function Designer() {
  const cat = useCatalog();
  const params = useSearchParams();
  const started = useDesign((s) => s.started);
  const setStarted = useDesign((s) => s.setStarted);
  const load = useDesign((s) => s.load);
  const design = useDesign((s) => s.design);
  const setName = useDesign((s) => s.setName);
  const applyProduct = useDesign((s) => s.applyProduct);
  const showDims = useDesign((s) => s.showDims);
  const setShowDims = useDesign((s) => s.setShowDims);
  const selection = useDesign((s) => s.selection);
  const canvas = useDesign((s) => s.canvas);
  const [tab, setTab] = useState<MobileTab>(null);
  const [summaryOpen, setSummaryOpen] = useState(false);
  const [resetKey, setResetKey] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const [order, setOrder] = useState<{ open: boolean; image: string | null }>({ open: false, image: null });
  const [webgl, setWebgl] = useState(true);
  const [busy, setBusy] = useState(false);

  useEffect(() => setWebgl(hasWebGL()), []);

  const byId = useMemo(() => new Map((cat?.products ?? []).map((p) => [p.id, p])), [cat]);
  const moldings = useMemo(() => (cat?.products ?? []).filter((p) => p.category === "molding"), [cat]);
  const lines = useMemo(() => projectLines(design, byId), [design, byId]);
  const total = lines.reduce((s, l) => s + l.total, 0);

  // deep links: /designer?template=id  or  /designer?product=id
  useEffect(() => {
    if (!cat) return;
    const t = params.get("template");
    const p = params.get("product");
    if (t) { const tpl = cat.templates.find((x) => x.id === t); if (tpl) load(tpl.design); }
    else if (p) { const prod = byId.get(p); if (prod) { if (!started) setStarted(true); applyProduct(prod); } }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cat]);

  // on mobile, open the edit sheet when something is selected on the wall
  useEffect(() => { if (selection && typeof window !== "undefined" && window.innerWidth < 1024 && tab !== "catalog") setTab("edit"); }, [selection]); // eslint-disable-line react-hooks/exhaustive-deps

  const flash = (m: string) => { setToast(m); setTimeout(() => setToast(null), 2600); };

  const doSave = async () => {
    setBusy(true);
    const r = await saveDesign(design, canvas, total);
    setBusy(false);
    flash(r.cloud ? "Design saved (device + Mega Stroy)" : r.local ? (r.error ? `Saved on this device. Cloud save failed: ${r.error}` : "Design saved on this device") : "Could not save design");
  };
  const doImage = () => { const u = snapshot(canvas, 2400); if (u) downloadDataUrl(u, `mega-stroy-${Date.now()}.jpg`); else flash("Could not capture image"); };
  const doPdf = async () => { setBusy(true); try { await makePdf(design, lines, total, snapshot(canvas, 1600)); } catch (e) { flash(`PDF failed: ${(e as Error).message}`); } setBusy(false); };
  const doOrder = () => setOrder({ open: true, image: snapshot(canvas, 1600) });

  if (!cat) return <div className="grid h-dvh place-items-center text-sm text-navy-900/60">Loading catalogue…</div>;

  const actions = (
    <div className="grid grid-cols-2 gap-2 lg:flex lg:flex-nowrap">
      <button onClick={doSave} disabled={busy} className="btn btn-ghost whitespace-nowrap !px-3.5 !py-2 !text-xs text-navy-900">Save</button>
      <button onClick={doImage} className="btn btn-ghost whitespace-nowrap !px-3.5 !py-2 !text-xs text-navy-900">Image</button>
      <button onClick={doPdf} disabled={busy} className="btn btn-ghost whitespace-nowrap !px-3.5 !py-2 !text-xs text-navy-900">PDF</button>
      <button onClick={doOrder} className="btn btn-brand col-span-2 whitespace-nowrap !px-4 !py-2 !text-xs">Send to Mega Stroy</button>
    </div>
  );

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-beige-50">
      <Toast msg={toast} />
      {/* top bar */}
      <header className="z-30 flex h-14 shrink-0 items-center justify-between gap-3 border-b border-navy-900/5 bg-white px-3 sm:px-5">
        <div className="flex min-w-0 items-center gap-4">
          <Logo size="sm" />
          {started && <input value={design.name} onChange={(e) => setName(e.target.value)} className="hidden min-w-0 max-w-56 rounded-lg border border-transparent px-2 py-1 text-sm font-semibold hover:border-beige-200 focus:border-wood-400 focus:outline-none md:block" aria-label="Design name" />}
        </div>
        <div className="flex items-center gap-1.5">
          {started && (
            <>
              <button onClick={() => setShowDims(!showDims)} className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${showDims ? "bg-wood-400 text-navy-950" : "bg-beige-100"}`}>{Icon.ruler}<span className="hidden sm:inline">Measure</span></button>
              <button onClick={() => setResetKey((k) => k + 1)} className="flex items-center gap-1.5 rounded-full bg-beige-100 px-3 py-1.5 text-xs font-semibold">{Icon.rotate}<span className="hidden sm:inline">Reset view</span></button>
              <button onClick={() => setStarted(false)} className="rounded-full bg-beige-100 px-3 py-1.5 text-xs font-semibold">New</button>
            </>
          )}
        </div>
      </header>

      {cat.error && <div className="bg-amber-50 px-4 py-1.5 text-center text-xs text-amber-800">{cat.error}</div>}

      {!started ? (
        <div className="min-h-0 flex-1"><StartScreen templates={cat.templates} byId={byId} /></div>
      ) : !webgl ? (
        <div className="grid flex-1 place-items-center p-6 text-center">
          <div><h2 className="font-display text-2xl">3D is not available on this device</h2><p className="mt-2 text-sm text-navy-900/60">Your browser does not support WebGL. Please try an up-to-date Chrome, Safari or Firefox.</p></div>
        </div>
      ) : (
        <div className="relative flex min-h-0 flex-1">
          {/* desktop left: catalog */}
          <aside className="hidden w-[310px] shrink-0 border-r border-navy-900/5 bg-beige-50 lg:block">
            <CatalogPanel categories={cat.categories} products={cat.products} />
          </aside>

          {/* center: 3D */}
          <main className="relative min-w-0 flex-1">
            <SceneCanvas products={byId} resetKey={resetKey} className="!absolute inset-0 touch-none" />
            <div className="pointer-events-none absolute left-3 top-3 hidden rounded-full bg-white/80 px-3 py-1.5 text-[11px] text-navy-900/60 backdrop-blur sm:block">Drag to rotate · scroll to zoom · click a section or lamp to edit</div>
            <div className="pointer-events-none absolute right-3 top-3 rounded-2xl bg-navy-900/90 px-3 py-2 text-right text-white shadow-lg lg:hidden">
              <div className="text-[10px] uppercase tracking-wider text-white/60">Estimated</div>
              <div className="text-sm font-bold">{fmtMoney(total)}</div>
            </div>

            {/* desktop bottom: summary */}
            <div className="absolute inset-x-3 bottom-3 hidden lg:block">
              <div className="mx-auto max-w-4xl rounded-2xl border border-navy-900/5 bg-beige-50/95 shadow-2xl backdrop-blur">
                <div className="flex items-center justify-between gap-3 px-4 py-3">
                  <button onClick={() => setSummaryOpen(!summaryOpen)} className="flex items-center gap-2 whitespace-nowrap text-sm font-semibold">
                    {Icon.list} Selected products ({lines.length}) <span className={`transition ${summaryOpen ? "rotate-180" : ""}`}>▾</span>
                  </button>
                  <div className="flex items-center gap-4">
                    <div className="whitespace-nowrap text-right"><div className="text-[10px] uppercase tracking-wider text-navy-900/50">Estimated cost</div><div className="font-display text-lg font-semibold">{fmtMoney(total)}</div></div>
                    {actions}
                  </div>
                </div>
                {summaryOpen && <div className="panel-scroll max-h-[38vh] overflow-y-auto border-t border-navy-900/5 p-3"><SummaryTable lines={lines} total={total} /></div>}
              </div>
            </div>
          </main>

          {/* desktop right: settings */}
          <aside className="hidden w-[320px] shrink-0 border-l border-navy-900/5 bg-white lg:block">
            <SettingsPanel byId={byId} moldings={moldings} />
          </aside>

          {/* mobile sheet */}
          {tab && (
            <div className="absolute inset-x-0 bottom-0 z-20 flex max-h-[58%] flex-col rounded-t-3xl border-t border-navy-900/5 bg-beige-50 shadow-[0_-12px_40px_rgba(0,0,0,.15)] lg:hidden">
              <div className="flex items-center justify-between px-4 pt-3">
                <div className="mx-auto h-1 w-10 rounded-full bg-navy-900/15" />
                <button onClick={() => setTab(null)} className="absolute right-3 top-2 rounded-full p-2" aria-label="Close panel">{Icon.close}</button>
              </div>
              <div className="min-h-0 flex-1 overflow-hidden">
                {tab === "catalog" && <CatalogPanel categories={cat.categories} products={cat.products} onPicked={() => setTab(null)} />}
                {tab === "edit" && <SettingsPanel byId={byId} moldings={moldings} />}
                {tab === "project" && <div className="panel-scroll h-full overflow-y-auto p-4"><SummaryTable lines={lines} total={total} /><div className="mt-4">{actions}</div></div>}
              </div>
            </div>
          )}
        </div>
      )}

      {/* mobile bottom navigation */}
      {started && webgl && (
        <nav className="z-30 grid shrink-0 grid-cols-3 border-t border-navy-900/5 bg-white pb-[env(safe-area-inset-bottom)] lg:hidden">
          {([["catalog", "Products", Icon.grid], ["edit", "Edit", Icon.sliders], ["project", "Project", Icon.list]] as const).map(([id, label, icon]) => (
            <button key={id} onClick={() => setTab(tab === id ? null : id)} className={`flex flex-col items-center gap-0.5 py-2.5 text-[11px] font-semibold ${tab === id ? "text-wood-500" : "text-navy-900/60"}`}>
              {icon}{label}{id === "project" && lines.length > 0 && <span className="absolute ml-8 -mt-1 rounded-full bg-wood-400 px-1.5 text-[9px] text-navy-950">{lines.length}</span>}
            </button>
          ))}
        </nav>
      )}

      <OrderDialog open={order.open} onClose={() => setOrder({ open: false, image: null })} design={design} lines={lines} total={total} image={order.image} />
    </div>
  );
}

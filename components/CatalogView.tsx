"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useCatalog } from "@/lib/data";
import { availLabel, fmtMoney, unitLabel } from "@/lib/calc";
import ProductThumb from "./ProductThumb";

export default function CatalogView() {
  const cat = useCatalog();
  const params = useSearchParams();
  const [c, setC] = useState<string>("all");
  useEffect(() => { const q = params.get("c"); if (q) setC(q); }, [params]);
  const list = (cat?.products ?? []).filter((p) => c === "all" || p.category === c);
  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-wood-500">Dúkanımızdaǵı haqıyqıy ónimler</p>
      <h1 className="font-display mt-2 text-4xl sm:text-5xl">Ónimler katalogı</h1>
      {cat?.error && <p className="mt-4 rounded-xl bg-amber-50 p-3 text-sm text-amber-800">{cat.error}</p>}
      <div className="mt-8 flex gap-2 overflow-x-auto pb-2">
        {[{ id: "all", name: "Barlıǵı" }, ...(cat?.categories ?? [])].map((x) => (
          <button key={x.id} onClick={() => setC(x.id)} className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold ${c === x.id ? "bg-navy-900 text-white" : "bg-white text-navy-900/70 shadow-sm"}`}>{x.name}</button>
        ))}
      </div>
      {!cat ? <p className="py-20 text-center text-sm text-navy-900/50">Júklenbekte…</p> : (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {list.map((p) => (
            <article key={p.id} className="overflow-hidden rounded-2xl border border-navy-900/5 bg-white shadow-sm transition hover:shadow-xl">
              <ProductThumb product={p} className="aspect-[4/3] w-full" />
              <div className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <h2 className="font-semibold leading-snug">{p.name}</h2>
                  <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ${availLabel[p.availability].cls}`}>{availLabel[p.availability].text}</span>
                </div>
                <dl className="mt-3 grid grid-cols-2 gap-y-1 text-xs text-navy-900/60">
                  <dt>Kod</dt><dd className="text-right font-medium text-navy-900">{p.code}</dd>
                  <dt>Reńi</dt><dd className="truncate text-right font-medium text-navy-900">{p.color}</dd>
                  <dt>Ólshemi</dt><dd className="text-right font-medium text-navy-900">{p.widthMm}×{p.heightMm}×{p.thicknessMm} mm</dd>
                </dl>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-lg font-bold">{fmtMoney(p.price)}<span className="text-xs font-normal text-navy-900/50"> / {unitLabel[p.unit]}</span></span>
                  <Link href={`/designer/?product=${p.id}`} className="rounded-full bg-beige-100 px-3 py-1.5 text-xs font-semibold hover:bg-wood-400">3D de kóriw</Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}

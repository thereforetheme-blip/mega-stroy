"use client";
import Link from "next/link";
import { useMemo } from "react";
import { useCatalog } from "@/lib/data";
import { projectLines, fmtMoney } from "@/lib/calc";
import { TemplatePreview } from "./designer/StartScreen";

export default function DesignsView() {
  const cat = useCatalog();
  const byId = useMemo(() => new Map((cat?.products ?? []).map((p) => [p.id, p])), [cat]);
  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-wood-500">Qánigeler tárepinen jaratılǵan</p>
      <h1 className="font-display mt-2 text-4xl sm:text-5xl">Tayar TV diywal dizaynları</h1>
      <p className="mt-3 max-w-xl text-navy-900/60">Qálegen dizayndı 3D redaktorda ashıń — hár bir material, shıra hám ólshemdi ózgertiw múmkin.</p>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {(cat?.templates ?? []).map((t) => {
          const total = projectLines(t.design, byId).reduce((s, l) => s + l.total, 0);
          return (
            <article key={t.id} className="overflow-hidden rounded-3xl border border-navy-900/5 bg-white shadow-sm">
              <TemplatePreview t={t} byId={byId} className="aspect-[16/9]" />
              <div className="flex flex-wrap items-end justify-between gap-4 p-6">
                <div className="max-w-md">
                  <h2 className="font-display text-2xl">{t.name}</h2>
                  <p className="mt-1 text-sm text-navy-900/60">{t.description}</p>
                  <p className="mt-2 text-xs text-navy-900/50">{t.design.wall.width} × {t.design.wall.height} m diywal · <b className="text-navy-900">{fmtMoney(total)}</b> (shama menen)</p>
                </div>
                <Link href={`/designer/?template=${t.id}`} className="btn btn-primary">3D de ashıw</Link>
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}

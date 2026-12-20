"use client";
import { useState } from "react";
import { submitOrder } from "@/lib/orders";
import { supabaseConfigured } from "@/lib/supabase";
import { fmtMoney, unitLabel } from "@/lib/calc";
import type { DesignState, ProjectLine } from "@/lib/types";
import { Icon } from "@/components/icons";

export default function OrderDialog({ open, onClose, design, lines, total, image }: {
  open: boolean; onClose: () => void; design: DesignState; lines: ProjectLine[]; total: number; image: string | null;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("+998 ");
  const [address, setAddress] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");
  if (!open) return null;

  const phoneOk = phone.replace(/\D/g, "").length >= 9;
  const send = async () => {
    if (!name.trim() || !phoneOk) { setState("error"); setMsg("Please enter your name and a valid phone number."); return; }
    if (!lines.length) { setState("error"); setMsg("Add at least one product to your project first."); return; }
    setState("sending"); setMsg("");
    try {
      const r = await submitOrder({ name, phone, address, design, lines, total, image });
      setState("done"); setMsg(`Order #${r.id.slice(0, 8).toUpperCase()} received. Mega Stroy will call you to confirm measurements and the final price.`);
    } catch (e) {
      setState("error"); setMsg((e as Error).message);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-navy-950/60 p-0 backdrop-blur-sm sm:items-center sm:p-6" onClick={onClose}>
      <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-beige-50 p-6 shadow-2xl sm:rounded-3xl" onClick={(e) => e.stopPropagation()}>
        <div className="mb-4 flex items-start justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-wood-500">Send project</p>
            <h2 className="font-display text-2xl">Send to Mega Stroy</h2>
          </div>
          <button onClick={onClose} className="rounded-full p-2 hover:bg-navy-900/5" aria-label="Close">{Icon.close}</button>
        </div>

        {state === "done" ? (
          <div className="rounded-2xl bg-emerald-50 p-6 text-center text-emerald-800">
            <div className="text-lg font-semibold">Thank you!</div>
            <p className="mt-1 text-sm">{msg}</p>
            <button onClick={onClose} className="btn btn-primary mt-5">Back to designer</button>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            <div className="space-y-3">
              {!supabaseConfigured && <p className="rounded-xl bg-amber-50 p-3 text-xs text-amber-800">Online ordering is not connected yet. The store must configure Supabase before orders can be received.</p>}
              <div><label className="label">Your name *</label><input className="input" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" /></div>
              <div><label className="label">Phone number *</label><input className="input" value={phone} onChange={(e) => setPhone(e.target.value)} inputMode="tel" autoComplete="tel" /></div>
              <div><label className="label">Address (optional)</label><textarea className="input min-h-20" value={address} onChange={(e) => setAddress(e.target.value)} /></div>
              {state === "error" && <p className="rounded-xl bg-rose-50 p-3 text-sm text-rose-700">{msg}</p>}
              <button onClick={send} disabled={state === "sending"} className="btn btn-primary w-full">{state === "sending" ? "Sending…" : "SEND PROJECT"}</button>
            </div>
            <div className="space-y-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {image && <img src={image} alt="Project" className="aspect-video w-full rounded-xl object-cover" />}
              <div className="rounded-xl bg-white p-3 text-xs">
                {lines.map((l) => (
                  <div key={l.product.id} className="flex justify-between gap-2 py-1">
                    <span className="truncate">{l.product.code} · {l.product.name} × {l.qty} {unitLabel[l.product.unit]}</span>
                    <span className="shrink-0 font-semibold">{fmtMoney(l.total)}</span>
                  </div>
                ))}
                <div className="mt-2 flex justify-between border-t border-navy-900/10 pt-2 text-sm font-bold"><span>Estimated total</span><span>{fmtMoney(total)}</span></div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

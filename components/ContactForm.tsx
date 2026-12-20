"use client";
import { useState } from "react";
import { sb, supabaseConfigured } from "@/lib/supabase";

export default function ContactForm() {
  const [f, setF] = useState({ name: "", phone: "+998 ", message: "" });
  const [st, setSt] = useState<{ s: "idle" | "sending" | "ok" | "err"; m?: string }>({ s: "idle" });
  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!f.name.trim() || f.phone.replace(/\D/g, "").length < 9) return setSt({ s: "err", m: "Atıńızdı hám durıs telefon nomerin jazıń." });
    if (!supabaseConfigured) return setSt({ s: "err", m: "Onlayn xabar ele qosılmaǵan. Bizge qońıraw etiń." });
    setSt({ s: "sending" });
    const { error } = await sb().from("messages").insert({ name: f.name.trim(), phone: f.phone.trim(), message: f.message.trim() });
    setSt(error ? { s: "err", m: error.message } : { s: "ok" });
  };
  if (st.s === "ok") return <div className="rounded-3xl bg-emerald-50 p-8 text-emerald-800"><div className="font-display text-2xl">Raxmet!</div><p className="mt-2">Xabarıńız qabıl etildi, sizge qońıraw etemiz.</p></div>;
  return (
    <form onSubmit={send} className="space-y-4 rounded-3xl border border-navy-900/5 bg-white p-6 shadow-sm">
      <div><label className="label">Atıńız *</label><input className="input" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></div>
      <div><label className="label">Telefon *</label><input className="input" inputMode="tel" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} /></div>
      <div><label className="label">Xabar</label><textarea className="input min-h-32" value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} /></div>
      {st.s === "err" && <p className="rounded-xl bg-rose-50 p-3 text-sm text-rose-700">{st.m}</p>}
      <button className="btn btn-primary w-full" disabled={st.s === "sending"}>{st.s === "sending" ? "Jiberilmekte…" : "XABAR JIBERIW"}</button>
    </form>
  );
}

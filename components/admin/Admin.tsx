"use client";
import { useCallback, useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { BUCKET_PRODUCTS, BUCKET_PROJECTS, sb, supabaseConfigured } from "@/lib/supabase";
import { fromRow, toRow, loadCatalog, type ProductRow } from "@/lib/data";
import { readCurrent } from "@/lib/store";
import { fmtMoney } from "@/lib/calc";
import type { Category, DesignState, Pattern, Product } from "@/lib/types";
import ProductThumb from "@/components/ProductThumb";
import { Logo } from "@/components/Header";

type Tab = "products" | "categories" | "templates" | "orders" | "projects" | "messages" | "settings";

function useErr() {
  const [err, setErr] = useState<string | null>(null);
  return { err, setErr, run: async (f: () => Promise<unknown>) => { setErr(null); try { await f(); } catch (e) { setErr((e as Error).message); } } };
}
const check = <T,>(r: { data: T; error: { message: string } | null }) => { if (r.error) throw new Error(r.error.message); return r.data; };

/* ── Login ─────────────────────────────────────────────────────────────── */
function Login() {
  const [mode, setMode] = useState<"in" | "up">("in");
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [info, setInfo] = useState<string | null>(null);
  const { err, setErr, run } = useErr();
  const [busy, setBusy] = useState(false);
  const submit = (e: React.FormEvent) => {
    e.preventDefault(); setBusy(true); setInfo(null);
    run(async () => {
      if (mode === "in") { const r = await sb().auth.signInWithPassword({ email, password: pw }); if (r.error) throw r.error; }
      else {
        if (pw.length < 8) throw new Error("Password must be at least 8 characters.");
        const r = await sb().auth.signUp({ email, password: pw, options: { emailRedirectTo: window.location.href } });
        if (r.error) throw r.error;
        if (!r.data.session) setInfo("Account created. Open the confirmation link sent to your email, then sign in here.");
      }
    }).finally(() => setBusy(false));
  };
  return (
    <form className="mx-auto mt-20 max-w-sm space-y-4 rounded-3xl bg-white p-8 shadow-xl" onSubmit={submit}>
      <Logo />
      <h1 className="font-display text-2xl">{mode === "in" ? "Admin sign in" : "Create admin account"}</h1>
      <div><label className="label">Email</label><input className="input" type="email" value={email} onChange={(e) => { setEmail(e.target.value); setErr(null); }} autoComplete="username" required /></div>
      <div><label className="label">Password</label><input className="input" type="password" value={pw} onChange={(e) => setPw(e.target.value)} autoComplete={mode === "in" ? "current-password" : "new-password"} required /></div>
      {err && <p className="rounded-xl bg-rose-50 p-3 text-sm text-rose-700">{err}</p>}
      {info && <p className="rounded-xl bg-emerald-50 p-3 text-sm text-emerald-800">{info}</p>}
      <button className="btn btn-primary w-full" disabled={busy}>{busy ? "Please wait…" : mode === "in" ? "Sign in" : "Create account"}</button>
      <button type="button" className="w-full text-center text-xs font-semibold text-wood-700" onClick={() => { setMode(mode === "in" ? "up" : "in"); setErr(null); setInfo(null); }}>
        {mode === "in" ? "First time? Create the admin account" : "Already have an account? Sign in"}
      </button>
    </form>
  );
}

/* ── Settings (Telegram) ───────────────────────────────────────────────── */
function Settings() {
  const [st, setSt] = useState<{ token_set: boolean; chat_id: string } | null>(null);
  const [token, setToken] = useState("");
  const [chat, setChat] = useState("");
  const [ok, setOk] = useState<string | null>(null);
  const { err, run } = useErr();
  const load = useCallback(() => run(async () => { const d = check(await sb().rpc("telegram_status")) as { token_set: boolean; chat_id: string }; setSt(d); setChat(d.chat_id); }), []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { load(); }, [load]);
  return (
    <div className="max-w-xl space-y-4">
      <div className="space-y-3 rounded-2xl bg-white p-5">
        <h2 className="font-display text-xl">Telegram notifications</h2>
        <p className="text-sm text-navy-900/60">Every new order and contact message is sent to this Telegram chat, with the project image.</p>
        <ol className="list-decimal space-y-1 pl-5 text-xs text-navy-900/60">
          <li>In Telegram open <b>@BotFather</b> → /newbot → copy the bot token.</li>
          <li>Add the bot to your staff group (or write to it directly).</li>
          <li>Chat ID: forward a message from the group to <b>@userinfobot</b> (groups start with -100…).</li>
        </ol>
        <div className="rounded-xl bg-beige-100 px-3 py-2 text-xs">Status: {st ? (st.token_set && st.chat_id ? <b className="text-emerald-700">connected</b> : <b className="text-amber-700">not connected</b>) : "…"}</div>
        <div><label className="label">Bot token {st?.token_set && "(saved — leave empty to keep)"}</label><input className="input" type="password" autoComplete="off" value={token} onChange={(e) => setToken(e.target.value)} placeholder="123456789:AA…" /></div>
        <div><label className="label">Chat ID</label><input className="input" value={chat} onChange={(e) => setChat(e.target.value)} placeholder="-1001234567890" /></div>
        <div className="flex gap-2">
          <button className="btn btn-primary !py-2" onClick={() => run(async () => { check(await sb().rpc("set_telegram", { bot_token: token.trim(), chat_id: chat.trim() })); setToken(""); setOk("Saved."); load(); })}>Save</button>
          <button className="btn btn-ghost !py-2" onClick={() => run(async () => { check(await sb().rpc("telegram_test")); setOk("Test message sent — check Telegram (it may take a few seconds)."); })}>Send test message</button>
        </div>
        {ok && <p className="text-sm text-emerald-700">{ok}</p>}
        {err && <p className="rounded-xl bg-rose-50 p-3 text-sm text-rose-700">{err}</p>}
      </div>
    </div>
  );
}

/* ── Products ──────────────────────────────────────────────────────────── */
const PATTERNS: Pattern[] = ["chevron", "herringbone", "slats", "flute", "wave", "geometric", "marble", "plain"];
const blankProduct = (category: string): Product => ({
  id: "", code: "", name: "", category, color: "", widthMm: 1220, heightMm: 2800, thicknessMm: 8, price: 0, unit: "sheet", availability: "in_stock", active: true, imageUrl: null,
  material: { pattern: "plain", base: "#d9c6a8", accent: "#a88d63", tileWmm: 1000, tileHmm: 1000, roughness: 0.6, metalness: 0 }, light: null,
});

async function uploadPublic(file: File, folder: string) {
  const path = `${folder}/${Date.now()}-${file.name.replace(/[^a-z0-9.]+/gi, "-").toLowerCase()}`;
  check(await sb().storage.from(BUCKET_PRODUCTS).upload(path, file, { contentType: file.type, upsert: false }));
  return sb().storage.from(BUCKET_PRODUCTS).getPublicUrl(path).data.publicUrl;
}

function ProductForm({ initial, categories, onDone }: { initial: Product; categories: Category[]; onDone: () => void }) {
  const [p, setP] = useState<Product>(initial);
  const { err, run } = useErr();
  const [busy, setBusy] = useState(false);
  const kind = categories.find((c) => c.id === p.category)?.kind ?? "panel";
  const m = p.material ?? blankProduct("").material!;
  const setM = (x: Partial<NonNullable<Product["material"]>>) => setP({ ...p, material: { ...m, ...x } });
  const num = (v: string) => (v === "" ? 0 : Number(v));

  const save = () => { setBusy(true); run(async () => {
    if (!p.code.trim() || !p.name.trim()) throw new Error("Code and name are required.");
    const row = toRow({ ...p, id: p.id || p.code.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-"), material: kind === "light" ? null : m, light: kind === "light" ? (p.light ?? { kind: "capsule" }) : null });
    check(await sb().from("products").upsert(row));
    onDone();
  }).finally(() => setBusy(false)); };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-navy-950/50" onClick={onDone}>
      <div className="h-full w-full max-w-lg overflow-y-auto bg-beige-50 p-6" onClick={(e) => e.stopPropagation()}>
        <h2 className="font-display text-2xl">{initial.id ? "Edit product" : "Add product"}</h2>
        <div className="mt-5 grid grid-cols-2 gap-3">
          <div><label className="label">Code *</label><input className="input" value={p.code} onChange={(e) => setP({ ...p, code: e.target.value })} /></div>
          <div><label className="label">Category</label><select className="input" value={p.category} onChange={(e) => setP({ ...p, category: e.target.value })}>{categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></div>
          <div className="col-span-2"><label className="label">Name *</label><input className="input" value={p.name} onChange={(e) => setP({ ...p, name: e.target.value })} /></div>
          <div className="col-span-2"><label className="label">Colour</label><input className="input" value={p.color} onChange={(e) => setP({ ...p, color: e.target.value })} /></div>
          <div><label className="label">Width mm {kind === "molding" && "(length)"}</label><input className="input" type="number" value={p.widthMm} onChange={(e) => setP({ ...p, widthMm: num(e.target.value) })} /></div>
          <div><label className="label">Height mm</label><input className="input" type="number" value={p.heightMm} onChange={(e) => setP({ ...p, heightMm: num(e.target.value) })} /></div>
          <div><label className="label">Thickness mm</label><input className="input" type="number" value={p.thicknessMm} onChange={(e) => setP({ ...p, thicknessMm: num(e.target.value) })} /></div>
          <div><label className="label">Price (so&apos;m)</label><input className="input" type="number" value={p.price} onChange={(e) => setP({ ...p, price: num(e.target.value) })} /></div>
          <div><label className="label">Unit</label><select className="input" value={p.unit} onChange={(e) => setP({ ...p, unit: e.target.value as Product["unit"] })}>{["sheet", "piece", "m", "set"].map((u) => <option key={u}>{u}</option>)}</select></div>
          <div><label className="label">Availability</label><select className="input" value={p.availability} onChange={(e) => setP({ ...p, availability: e.target.value as Product["availability"] })}><option value="in_stock">In stock</option><option value="low_stock">Low stock</option><option value="out_of_stock">Out of stock</option></select></div>
          <label className="col-span-2 flex items-center gap-2 text-sm"><input type="checkbox" checked={p.active !== false} onChange={(e) => setP({ ...p, active: e.target.checked })} /> Visible on the website</label>
          <div className="col-span-2">
            <label className="label">Product photo</label>
            <div className="flex items-center gap-3">
              <ProductThumb product={p} className="h-16 w-16 rounded-lg" />
              <input type="file" accept="image/*" onChange={(e) => { const f = e.target.files?.[0]; if (f) run(async () => setP({ ...p, imageUrl: await uploadPublic(f, "photos") })); }} className="text-xs" />
              {p.imageUrl && <button className="text-xs text-rose-600" onClick={() => setP({ ...p, imageUrl: null })}>Remove</button>}
            </div>
          </div>
        </div>

        {kind === "light" ? (
          <div className="mt-6 rounded-2xl bg-white p-4">
            <label className="label">Light type</label>
            <select className="input" value={p.light?.kind ?? "capsule"} onChange={(e) => setP({ ...p, light: { ...(p.light ?? {}), kind: e.target.value as NonNullable<Product["light"]>["kind"] } })}>
              <option value="capsule">Vertical capsule lamp</option><option value="sconce">Round sconce</option><option value="strip">Hidden LED strip (price per m)</option><option value="linear">Linear light</option><option value="backlight">TV backlight</option>
            </select>
          </div>
        ) : (
          <div className="mt-6 space-y-3 rounded-2xl bg-white p-4">
            <div className="text-sm font-semibold">3D material</div>
            <div className="grid grid-cols-2 gap-3">
              <div className="col-span-2"><label className="label">Pattern</label><select className="input" value={m.pattern} onChange={(e) => setM({ pattern: e.target.value as Pattern })}>{PATTERNS.map((x) => <option key={x}>{x}</option>)}</select></div>
              <div><label className="label">Main colour</label><input type="color" className="h-10 w-full rounded" value={m.base} onChange={(e) => setM({ base: e.target.value })} /></div>
              <div><label className="label">Accent colour</label><input type="color" className="h-10 w-full rounded" value={m.accent} onChange={(e) => setM({ accent: e.target.value })} /></div>
              <div><label className="label">Pattern repeat W mm</label><input className="input" type="number" value={m.tileWmm} onChange={(e) => setM({ tileWmm: num(e.target.value) || 100 })} /></div>
              <div><label className="label">Pattern repeat H mm</label><input className="input" type="number" value={m.tileHmm} onChange={(e) => setM({ tileHmm: num(e.target.value) || 100 })} /></div>
              <div><label className="label">Roughness 0–1</label><input className="input" type="number" step="0.05" value={m.roughness ?? 0.6} onChange={(e) => setM({ roughness: num(e.target.value) })} /></div>
              <div><label className="label">Metalness 0–1</label><input className="input" type="number" step="0.05" value={m.metalness ?? 0} onChange={(e) => setM({ metalness: num(e.target.value) })} /></div>
              <div className="col-span-2">
                <label className="label">Real texture photo (optional, seamless square)</label>
                <input type="file" accept="image/*" className="text-xs" onChange={(e) => { const f = e.target.files?.[0]; if (f) run(async () => setM({ textureUrl: await uploadPublic(f, "textures") })); }} />
                {m.textureUrl && <p className="mt-1 text-xs">Texture uploaded · <button className="text-rose-600" onClick={() => setM({ textureUrl: null })}>remove</button></p>}
                <p className="mt-1 text-[11px] text-navy-900/50">One photo = one pattern repeat of the size above. It replaces the generated texture on the 3D wall.</p>
              </div>
            </div>
          </div>
        )}
        {err && <p className="mt-4 rounded-xl bg-rose-50 p-3 text-sm text-rose-700">{err}</p>}
        <div className="mt-6 flex gap-2"><button className="btn btn-primary flex-1" onClick={save} disabled={busy}>{busy ? "Saving…" : "Save product"}</button><button className="btn btn-ghost" onClick={onDone}>Cancel</button></div>
      </div>
    </div>
  );
}

function Products({ categories }: { categories: Category[] }) {
  const [list, setList] = useState<Product[]>([]);
  const [edit, setEdit] = useState<Product | null>(null);
  const [filter, setFilter] = useState("all");
  const { err, run } = useErr();
  const refresh = useCallback(() => run(async () => { setList((check(await sb().from("products").select("*").order("code")) as ProductRow[]).map(fromRow)); loadCatalog(true); }), []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { refresh(); }, [refresh]);
  const shown = list.filter((p) => filter === "all" || p.category === filter);
  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <select className="input !w-auto" value={filter} onChange={(e) => setFilter(e.target.value)}><option value="all">All categories</option>{categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select>
        <button className="btn btn-primary !py-2" onClick={() => setEdit(blankProduct(filter === "all" ? categories[0]?.id ?? "bamboo" : filter))}>+ Add product</button>
      </div>
      {err && <p className="mb-3 rounded-xl bg-rose-50 p-3 text-sm text-rose-700">{err}</p>}
      <div className="overflow-x-auto rounded-2xl bg-white">
        <table className="w-full text-sm">
          <thead className="bg-beige-100 text-left text-xs uppercase tracking-wider text-navy-900/60"><tr><th className="p-3"></th><th className="p-3">Code</th><th className="p-3">Name</th><th className="p-3">Size mm</th><th className="p-3 text-right">Price</th><th className="p-3">Stock</th><th className="p-3"></th></tr></thead>
          <tbody>
            {shown.map((p) => (
              <tr key={p.id} className={`border-t border-navy-900/5 ${p.active === false ? "opacity-50" : ""}`}>
                <td className="p-2"><ProductThumb product={p} className="h-10 w-10 rounded" /></td>
                <td className="p-3 font-mono text-xs">{p.code}</td>
                <td className="p-3 font-medium">{p.name}</td>
                <td className="p-3 text-xs">{p.widthMm}×{p.heightMm}×{p.thicknessMm}</td>
                <td className="p-3 text-right tabular-nums">{fmtMoney(p.price)}</td>
                <td className="p-3">
                  <select className="rounded border border-beige-200 px-1 py-0.5 text-xs" value={p.availability} onChange={(e) => run(async () => { check(await sb().from("products").update({ availability: e.target.value }).eq("id", p.id)); refresh(); })}>
                    <option value="in_stock">In stock</option><option value="low_stock">Low</option><option value="out_of_stock">Out</option>
                  </select>
                </td>
                <td className="whitespace-nowrap p-3 text-right">
                  <button className="mr-3 text-xs font-semibold text-wood-700" onClick={() => setEdit(p)}>Edit</button>
                  <button className="text-xs font-semibold text-rose-600" onClick={() => { if (confirm(`Delete ${p.code}? This cannot be undone.`)) run(async () => { check(await sb().from("products").delete().eq("id", p.id)); refresh(); }); }}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {edit && <ProductForm initial={edit} categories={categories} onDone={() => { setEdit(null); refresh(); }} />}
    </div>
  );
}

/* ── Categories ────────────────────────────────────────────────────────── */
function Categories({ categories, refresh }: { categories: Category[]; refresh: () => void }) {
  const [c, setC] = useState<Category>({ id: "", name: "", kind: "panel", sort: categories.length + 1 });
  const { err, run } = useErr();
  return (
    <div className="max-w-2xl space-y-4">
      <div className="rounded-2xl bg-white">
        {categories.map((x) => (
          <div key={x.id} className="flex items-center justify-between border-b border-navy-900/5 p-3 text-sm last:border-0">
            <span><b>{x.name}</b> <span className="text-xs text-navy-900/50">({x.id} · {x.kind})</span></span>
            <button className="text-xs text-rose-600" onClick={() => { if (confirm(`Delete category ${x.name}? Products in it must be moved first.`)) run(async () => { check(await sb().from("categories").delete().eq("id", x.id)); refresh(); }); }}>Delete</button>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-3 rounded-2xl bg-white p-4 sm:grid-cols-4">
        <input className="input" placeholder="slug (e.g. wpc)" value={c.id} onChange={(e) => setC({ ...c, id: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "") })} />
        <input className="input" placeholder="Name" value={c.name} onChange={(e) => setC({ ...c, name: e.target.value })} />
        <select className="input" value={c.kind} onChange={(e) => setC({ ...c, kind: e.target.value as Category["kind"] })}><option value="panel">Panel</option><option value="molding">Molding</option><option value="light">Light</option></select>
        <button className="btn btn-primary !py-2" onClick={() => run(async () => { if (!c.id || !c.name) throw new Error("Slug and name are required."); check(await sb().from("categories").insert(c)); setC({ id: "", name: "", kind: "panel", sort: categories.length + 2 }); refresh(); })}>Add</button>
      </div>
      {err && <p className="rounded-xl bg-rose-50 p-3 text-sm text-rose-700">{err}</p>}
    </div>
  );
}

/* ── Templates ─────────────────────────────────────────────────────────── */
function Templates() {
  const [list, setList] = useState<{ id: string; name: string; description: string; sort: number }[]>([]);
  const [f, setF] = useState({ name: "", description: "" });
  const { err, run } = useErr();
  const refresh = useCallback(() => run(async () => setList(check(await sb().from("templates").select("id,name,description,sort").order("sort")) as typeof list)), []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { refresh(); }, [refresh]);
  const current = typeof window !== "undefined" ? readCurrent() : null;
  return (
    <div className="max-w-3xl space-y-4">
      <div className="rounded-2xl bg-white">
        {list.map((t) => (
          <div key={t.id} className="flex items-center justify-between border-b border-navy-900/5 p-3 text-sm last:border-0">
            <span><b>{t.name}</b><br /><span className="text-xs text-navy-900/50">{t.description}</span></span>
            <button className="text-xs text-rose-600" onClick={() => { if (confirm(`Delete template ${t.name}?`)) run(async () => { check(await sb().from("templates").delete().eq("id", t.id)); refresh(); }); }}>Delete</button>
          </div>
        ))}
      </div>
      <div className="space-y-3 rounded-2xl bg-white p-4">
        <div className="text-sm font-semibold">Add template from the designer</div>
        <p className="text-xs text-navy-900/55">Build the wall in the 3D designer on this device, then come back here. Current design: <b>{current ? `${current.name} (${current.wall.width} × ${current.wall.height} m)` : "none"}</b></p>
        <input className="input" placeholder="Template name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
        <textarea className="input" placeholder="Short description" value={f.description} onChange={(e) => setF({ ...f, description: e.target.value })} />
        <button className="btn btn-primary !py-2" disabled={!current} onClick={() => run(async () => {
          if (!f.name) throw new Error("Name is required.");
          const design: DesignState = { ...current!, name: f.name, qtyOverrides: {} };
          check(await sb().from("templates").insert({ id: f.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") + "-" + Date.now().toString(36), name: f.name, description: f.description, design, sort: list.length + 1 }));
          setF({ name: "", description: "" }); refresh(); loadCatalog(true);
        })}>Save current design as template</button>
      </div>
      {err && <p className="rounded-xl bg-rose-50 p-3 text-sm text-rose-700">{err}</p>}
    </div>
  );
}

/* ── Orders / projects / messages ──────────────────────────────────────── */
function SignedImage({ path }: { path: string | null }) {
  const [url, setUrl] = useState<string | null>(null);
  useEffect(() => { if (path) sb().storage.from(BUCKET_PROJECTS).createSignedUrl(path, 3600).then((r) => setUrl(r.data?.signedUrl ?? null)); }, [path]);
  if (!path) return <div className="aspect-video w-full rounded-lg bg-beige-100" />;
  // eslint-disable-next-line @next/next/no-img-element
  return url ? <a href={url} target="_blank" rel="noreferrer"><img src={url} alt="" className="aspect-video w-full rounded-lg object-cover" /></a> : <div className="aspect-video w-full animate-pulse rounded-lg bg-beige-100" />;
}

interface OrderRow { id: string; created_at: string; customer_name: string; phone: string; address: string | null; items: { code: string; name: string; qty: number; unit: string; total: number }[]; estimated_total: number; image_path: string | null; status: string }

function Orders() {
  const [list, setList] = useState<OrderRow[]>([]);
  const { err, run } = useErr();
  const refresh = useCallback(() => run(async () => setList(check(await sb().from("orders").select("*").order("created_at", { ascending: false }).limit(200)) as OrderRow[])), []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { refresh(); }, [refresh]);
  return (
    <div className="space-y-4">
      {err && <p className="rounded-xl bg-rose-50 p-3 text-sm text-rose-700">{err}</p>}
      {list.length === 0 && <p className="text-sm text-navy-900/50">No orders yet.</p>}
      {list.map((o) => (
        <div key={o.id} className="grid gap-4 rounded-2xl bg-white p-4 md:grid-cols-[260px_1fr]">
          <SignedImage path={o.image_path} />
          <div>
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <div className="font-semibold">{o.customer_name} · <a className="text-wood-700" href={`tel:${o.phone.replace(/\s/g, "")}`}>{o.phone}</a></div>
                <div className="text-xs text-navy-900/50">#{o.id.slice(0, 8).toUpperCase()} · {new Date(o.created_at).toLocaleString()} {o.address && `· ${o.address}`}</div>
              </div>
              <select className="input !w-auto !py-1 text-xs" value={o.status} onChange={(e) => run(async () => { check(await sb().from("orders").update({ status: e.target.value }).eq("id", o.id)); refresh(); })}>
                {["new", "contacted", "measured", "confirmed", "completed", "cancelled"].map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div className="mt-3 text-xs">
              {o.items.map((i, k) => <div key={k} className="flex justify-between border-b border-navy-900/5 py-1"><span>{i.code} · {i.name} × {i.qty} {i.unit}</span><span>{fmtMoney(i.total)}</span></div>)}
              <div className="mt-1 flex justify-between font-bold"><span>Estimated total</span><span>{fmtMoney(Number(o.estimated_total))}</span></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function Projects() {
  const [list, setList] = useState<{ id: string; created_at: string; name: string; estimated_total: number; image_path: string | null }[]>([]);
  const { err, run } = useErr();
  useEffect(() => { run(async () => setList(check(await sb().from("projects").select("id,created_at,name,estimated_total,image_path").order("created_at", { ascending: false }).limit(200)) as typeof list)); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div>
      {err && <p className="mb-3 rounded-xl bg-rose-50 p-3 text-sm text-rose-700">{err}</p>}
      {list.length === 0 && <p className="text-sm text-navy-900/50">No saved customer projects yet.</p>}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p) => (
          <div key={p.id} className="rounded-2xl bg-white p-3">
            <SignedImage path={p.image_path} />
            <div className="mt-2 text-sm font-semibold">{p.name}</div>
            <div className="text-xs text-navy-900/50">{new Date(p.created_at).toLocaleString()} · {fmtMoney(Number(p.estimated_total))}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Messages() {
  const [list, setList] = useState<{ id: string; created_at: string; name: string; phone: string; message: string }[]>([]);
  const { err, run } = useErr();
  useEffect(() => { run(async () => setList(check(await sb().from("messages").select("*").order("created_at", { ascending: false }).limit(200)) as typeof list)); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className="max-w-3xl space-y-2">
      {err && <p className="rounded-xl bg-rose-50 p-3 text-sm text-rose-700">{err}</p>}
      {list.length === 0 && <p className="text-sm text-navy-900/50">No messages yet.</p>}
      {list.map((m) => <div key={m.id} className="rounded-2xl bg-white p-4 text-sm"><b>{m.name}</b> · {m.phone} <span className="text-xs text-navy-900/50">· {new Date(m.created_at).toLocaleString()}</span><p className="mt-1 whitespace-pre-wrap text-navy-900/70">{m.message}</p></div>)}
    </div>
  );
}

function NotAdmin({ email, onClaimed }: { email: string; onClaimed: () => void }) {
  const [none, setNone] = useState<boolean | null>(null);
  const { err, run } = useErr();
  useEffect(() => { sb().rpc("admins_exist").then(({ data }) => setNone(data === false)); }, []);
  return (
    <div className="mx-auto mt-16 max-w-md rounded-3xl bg-white p-8 text-center shadow">
      <p className="text-sm">Signed in as <b>{email}</b>, but this account is not an admin.</p>
      {none && (
        <div className="mt-4 rounded-2xl bg-beige-100 p-4 text-sm">
          <p>No admin exists yet. Make this account the store administrator?</p>
          <button className="btn btn-brand mt-3" onClick={() => run(async () => { const ok = check(await sb().rpc("claim_first_admin")); if (ok) onClaimed(); else throw new Error("An admin already exists."); })}>Make me the admin</button>
        </div>
      )}
      {err && <p className="mt-3 rounded-xl bg-rose-50 p-3 text-sm text-rose-700">{err}</p>}
      <button className="btn btn-ghost mt-4" onClick={() => sb().auth.signOut()}>Sign out</button>
    </div>
  );
}

/* ── Shell ─────────────────────────────────────────────────────────────── */
export default function Admin() {
  const [session, setSession] = useState<Session | null | undefined>(undefined);
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [tab, setTab] = useState<Tab>("orders");
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    if (!supabaseConfigured) return;
    const c = sb();
    c.auth.getSession().then(({ data }) => setSession(data.session));
    const { data } = c.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);
  useEffect(() => {
    if (!session) { setIsAdmin(null); return; }
    sb().rpc("is_admin").then(({ data, error }) => setIsAdmin(!error && data === true));
  }, [session]);
  const loadCats = useCallback(() => { sb().from("categories").select("*").order("sort").then(({ data }) => setCategories((data as Category[]) ?? [])); }, []);
  useEffect(() => { if (isAdmin) loadCats(); }, [isAdmin, loadCats]);

  if (!supabaseConfigured) {
    return (
      <div className="mx-auto mt-16 max-w-xl rounded-3xl bg-white p-8 shadow">
        <Logo />
        <h1 className="font-display mt-6 text-2xl">Admin dashboard is not connected</h1>
        <p className="mt-2 text-sm text-navy-900/65">Create a Supabase project, run <code>supabase/schema.sql</code>, then set <code>NEXT_PUBLIC_SUPABASE_URL</code> and <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> and rebuild. See README.md.</p>
      </div>
    );
  }
  if (session === undefined) return <p className="p-10 text-center text-sm">Loading…</p>;
  if (!session) return <Login />;
  if (isAdmin === null) return <p className="p-10 text-center text-sm">Checking permissions…</p>;
  if (!isAdmin) return <NotAdmin email={session.user.email ?? ""} onClaimed={() => setIsAdmin(true)} />;

  const TABS: [Tab, string][] = [["orders", "Orders"], ["projects", "Customer projects"], ["products", "Products"], ["categories", "Categories"], ["templates", "Templates"], ["messages", "Messages"], ["settings", "Telegram"]];
  return (
    <div className="min-h-dvh">
      <header className="sticky top-0 z-30 border-b border-navy-900/5 bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
          <Logo />
          <div className="flex items-center gap-3 text-xs"><span className="hidden text-navy-900/50 sm:inline">{session.user.email}</span><button className="btn btn-ghost !px-3 !py-1.5" onClick={() => sb().auth.signOut()}>Sign out</button></div>
        </div>
        <nav className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 pb-2">
          {TABS.map(([id, l]) => <button key={id} onClick={() => setTab(id)} className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-semibold ${tab === id ? "bg-navy-900 text-white" : "text-navy-900/60"}`}>{l}</button>)}
        </nav>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-6">
        {tab === "products" && <Products categories={categories} />}
        {tab === "categories" && <Categories categories={categories} refresh={loadCats} />}
        {tab === "templates" && <Templates />}
        {tab === "orders" && <Orders />}
        {tab === "projects" && <Projects />}
        {tab === "messages" && <Messages />}
        {tab === "settings" && <Settings />}
      </main>
    </div>
  );
}

// Supabase Edge Function: sends a Telegram message to the store admin for every new order / message.
// Called by a Postgres trigger (pg_net) on INSERT into public.orders / public.messages.
// Bot token + chat id are entered by the admin in the dashboard (Settings) and kept in private.config.
// Deploy: supabase functions deploy notify-telegram --no-verify-jwt
import { createClient } from "jsr:@supabase/supabase-js@2";

const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);

const money = (n: number) => `${Math.round(n).toLocaleString("ru-RU")} so'm`;
const esc = (s: string) => String(s ?? "").replace(/[<>&]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;" }[c]!));

Deno.serve(async (req) => {
  const { data: cfg, error } = await admin.rpc("notify_config");
  if (error || !cfg) return new Response("config unavailable", { status: 500 });
  if (!cfg.webhook_secret || req.headers.get("x-webhook-secret") !== cfg.webhook_secret) return new Response("forbidden", { status: 403 });
  const TOKEN = cfg.tg_token, CHAT = cfg.tg_chat;
  if (!TOKEN || !CHAT) return new Response("telegram not configured");
  const { table, record: r } = await req.json();
  let text = "";
  let photo: string | null = null;

  if (table === "orders") {
    const items = (r.items ?? []).map((i: { code: string; name: string; qty: number; unit: string }) => `• ${esc(i.code)} ${esc(i.name)} × ${i.qty} ${i.unit}`).join("\n");
    text = `🧱 <b>New 3D TV wall order</b>\n#${String(r.id).slice(0, 8).toUpperCase()}\n\n👤 ${esc(r.customer_name)}\n📞 ${esc(r.phone)}${r.address ? `\n📍 ${esc(r.address)}` : ""}\n\n${items}\n\n💰 Estimated: <b>${money(Number(r.estimated_total))}</b>`;
    if (r.image_path) {
      const { data } = await admin.storage.from("project-images").createSignedUrl(r.image_path, 60 * 60 * 24 * 7);
      photo = data?.signedUrl ?? null;
    }
  } else if (table === "test") {
    text = "✅ <b>MEGA STROY</b>: Telegram notifications are working.";
  } else if (table === "messages") {
    text = `✉️ <b>New message</b>\n👤 ${esc(r.name)}\n📞 ${esc(r.phone)}\n\n${esc(r.message)}`;
  } else {
    return new Response("ignored");
  }

  const api = `https://api.telegram.org/bot${TOKEN}`;
  const res = photo
    ? await fetch(`${api}/sendPhoto`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ chat_id: CHAT, photo, caption: text.slice(0, 1024), parse_mode: "HTML" }) })
    : await fetch(`${api}/sendMessage`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ chat_id: CHAT, text, parse_mode: "HTML" }) });
  return new Response(await res.text(), { status: res.ok ? 200 : 502 });
});

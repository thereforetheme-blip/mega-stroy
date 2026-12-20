-- MEGA STROY 3D Interior Designer — database schema
-- Run in Supabase → SQL Editor (once). Then run supabase/seed.sql for demo products.

-- ── Admins ────────────────────────────────────────────────────────────────
create table if not exists public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.admins enable row level security;

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;
grant execute on function public.is_admin() to anon, authenticated;

create policy "admins read self" on public.admins for select to authenticated using (user_id = auth.uid());

-- ── Catalogue ─────────────────────────────────────────────────────────────
create table if not exists public.categories (
  id text primary key,
  name text not null,
  kind text not null check (kind in ('panel','molding','light')),
  sort int not null default 0
);

create table if not exists public.products (
  id text primary key,
  code text not null unique,
  name text not null,
  category text not null references public.categories(id) on update cascade,
  color text not null default '',
  width_mm numeric not null default 0,
  height_mm numeric not null default 0,
  thickness_mm numeric not null default 0,
  price numeric not null default 0 check (price >= 0),
  unit text not null default 'sheet' check (unit in ('sheet','piece','m','set')),
  availability text not null default 'in_stock' check (availability in ('in_stock','low_stock','out_of_stock')),
  image_url text,
  material jsonb,
  light jsonb,
  active boolean not null default true,
  updated_at timestamptz not null default now()
);

create table if not exists public.templates (
  id text primary key,
  name text not null,
  description text not null default '',
  design jsonb not null,
  sort int not null default 0
);

alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.templates enable row level security;

create policy "public read categories" on public.categories for select using (true);
create policy "public read active products" on public.products for select using (active or public.is_admin());
create policy "public read templates" on public.templates for select using (true);
create policy "admin write categories" on public.categories for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin write products" on public.products for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin write templates" on public.templates for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- ── Customer data (anyone can create, only admins can read) ───────────────
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null default 'TV wall',
  design jsonb not null,
  image_path text,
  estimated_total numeric not null default 0
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  customer_name text not null check (char_length(customer_name) between 1 and 120),
  phone text not null check (char_length(phone) between 7 and 30),
  address text check (address is null or char_length(address) <= 500),
  design jsonb not null,
  items jsonb not null default '[]',
  estimated_total numeric not null default 0,
  image_path text,
  status text not null default 'new' check (status in ('new','contacted','measured','confirmed','completed','cancelled'))
);

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 1 and 120),
  phone text not null check (char_length(phone) between 7 and 30),
  message text not null default '' check (char_length(message) <= 4000)
);

alter table public.projects enable row level security;
alter table public.orders enable row level security;
alter table public.messages enable row level security;

create policy "anyone create project" on public.projects for insert to anon, authenticated with check (true);
create policy "anyone create order" on public.orders for insert to anon, authenticated with check (status = 'new');
create policy "anyone create message" on public.messages for insert to anon, authenticated with check (true);
create policy "admin read projects" on public.projects for select to authenticated using (public.is_admin());
create policy "admin manage orders" on public.orders for all to authenticated using (public.is_admin()) with check (public.is_admin());
create policy "admin read messages" on public.messages for select to authenticated using (public.is_admin());

-- ── Storage ───────────────────────────────────────────────────────────────
insert into storage.buckets (id, name, public) values ('product-images', 'product-images', true) on conflict (id) do nothing;
insert into storage.buckets (id, name, public) values ('project-images', 'project-images', false) on conflict (id) do nothing;

create policy "public read product images" on storage.objects for select using (bucket_id = 'product-images');
create policy "admin write product images" on storage.objects for insert to authenticated with check (bucket_id = 'product-images' and public.is_admin());
create policy "admin update product images" on storage.objects for update to authenticated using (bucket_id = 'product-images' and public.is_admin());
create policy "admin delete product images" on storage.objects for delete to authenticated using (bucket_id = 'product-images' and public.is_admin());

create policy "anyone upload project images" on storage.objects for insert to anon, authenticated
  with check (bucket_id = 'project-images' and (storage.foldername(name))[1] in ('orders','projects'));
create policy "admin read project images" on storage.objects for select to authenticated using (bucket_id = 'project-images' and public.is_admin());

-- ── First admin: the first signed-in user may claim admin while none exists ─
create or replace function public.claim_first_admin() returns boolean
language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then return false; end if;
  if exists (select 1 from public.admins) then return false; end if;
  insert into public.admins (user_id) values (auth.uid());
  return true;
end $$;
grant execute on function public.claim_first_admin() to authenticated;

create or replace function public.admins_exist() returns boolean
language sql stable security definer set search_path = public as $$ select exists (select 1 from public.admins); $$;
grant execute on function public.admins_exist() to anon, authenticated;

-- ── Telegram notifications (token kept in a private schema) ──────────────
create extension if not exists pg_net;
create schema if not exists private;
revoke all on schema private from public, anon, authenticated;
create table if not exists private.config (key text primary key, value text not null default '');
insert into private.config (key, value) values ('webhook_secret', encode(extensions.gen_random_bytes(24), 'hex')) on conflict (key) do nothing;

create or replace function public.set_telegram(bot_token text, chat_id text) returns void
language plpgsql security definer set search_path = public, private as $$
begin
  if not public.is_admin() then raise exception 'not allowed'; end if;
  insert into private.config (key, value) values ('tg_token', coalesce(bot_token, '')), ('tg_chat', coalesce(chat_id, ''))
  on conflict (key) do update set value = excluded.value;
end $$;
revoke execute on function public.set_telegram(text, text) from public, anon;
grant execute on function public.set_telegram(text, text) to authenticated;

create or replace function public.telegram_status() returns jsonb
language plpgsql stable security definer set search_path = public, private as $$
begin
  if not public.is_admin() then raise exception 'not allowed'; end if;
  return jsonb_build_object(
    'token_set', coalesce((select value <> '' from private.config where key = 'tg_token'), false),
    'chat_id', coalesce((select value from private.config where key = 'tg_chat'), ''));
end $$;
revoke execute on function public.telegram_status() from public, anon;
grant execute on function public.telegram_status() to authenticated;

-- used by the edge function (service role only)
create or replace function public.notify_config() returns jsonb
language sql stable security definer set search_path = private as $$
  select jsonb_object_agg(key, value) from private.config;
$$;
revoke execute on function public.notify_config() from public, anon, authenticated;
grant execute on function public.notify_config() to service_role;

create or replace function private.notify_telegram() returns trigger
language plpgsql security definer set search_path = private, public as $$
declare url text; secret text;
begin
  select value into url from private.config where key = 'fn_url';
  select value into secret from private.config where key = 'webhook_secret';
  if url is null or url = '' then return new; end if;
  perform net.http_post(url := url,
    headers := jsonb_build_object('content-type', 'application/json', 'x-webhook-secret', secret),
    body := jsonb_build_object('table', tg_table_name, 'record', to_jsonb(new)));
  return new;
end $$;

drop trigger if exists orders_notify on public.orders;
create trigger orders_notify after insert on public.orders for each row execute function private.notify_telegram();
drop trigger if exists messages_notify on public.messages;
create trigger messages_notify after insert on public.messages for each row execute function private.notify_telegram();
-- after deploying the function:  insert into private.config values ('fn_url','https://<ref>.supabase.co/functions/v1/notify-telegram') on conflict (key) do update set value = excluded.value;

create or replace function public.telegram_test() returns void
language plpgsql security definer set search_path = private, public as $$
declare url text; secret text;
begin
  if not public.is_admin() then raise exception 'not allowed'; end if;
  select value into url from private.config where key = 'fn_url';
  select value into secret from private.config where key = 'webhook_secret';
  perform net.http_post(url := url, headers := jsonb_build_object('content-type','application/json','x-webhook-secret',secret), body := jsonb_build_object('table','test','record','{}'::jsonb));
end $$;
revoke execute on function public.telegram_test() from public, anon;
grant execute on function public.telegram_test() to authenticated;

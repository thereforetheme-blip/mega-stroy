// Generates supabase/seed.sql from lib/seed.ts:  node --experimental-strip-types scripts/gen-seed.ts
import { writeFileSync } from "node:fs";
import { CATEGORIES, PRODUCTS, TEMPLATES } from "../lib/seed.ts";

const q = (v: unknown) => v === null || v === undefined ? "null" : typeof v === "number" || typeof v === "boolean" ? String(v) : `'${String(v).replace(/'/g, "''")}'`;
const j = (v: unknown) => v == null ? "null" : `${q(JSON.stringify(v))}::jsonb`;
let sql = "-- Demo catalogue (placeholder prices). Safe to re-run.\n";
for (const c of CATEGORIES) sql += `insert into public.categories (id,name,kind,sort) values (${q(c.id)},${q(c.name)},${q(c.kind)},${c.sort}) on conflict (id) do update set name=excluded.name, kind=excluded.kind, sort=excluded.sort;\n`;
for (const p of PRODUCTS) sql += `insert into public.products (id,code,name,category,color,width_mm,height_mm,thickness_mm,price,unit,availability,image_url,material,light,active) values (${[p.id,p.code,p.name,p.category,p.color,p.widthMm,p.heightMm,p.thicknessMm,p.price,p.unit,p.availability,p.imageUrl ?? null].map(q).join(",")},${j(p.material)},${j(p.light)},true) on conflict (id) do nothing;\n`;
for (const t of TEMPLATES) sql += `insert into public.templates (id,name,description,design,sort) values (${q(t.id)},${q(t.name)},${q(t.description)},${j(t.design)},${t.sort ?? 0}) on conflict (id) do nothing;\n`;
writeFileSync(new URL("../supabase/seed.sql", import.meta.url), sql);
console.log("supabase/seed.sql written");

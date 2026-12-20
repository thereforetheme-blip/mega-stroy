"use client";
import { useEffect, useState } from "react";
import { CATEGORIES, PRODUCTS, TEMPLATES } from "./seed";
import { sb, supabaseConfigured } from "./supabase";
import type { Category, Product, Template } from "./types";

/* ── DB row mapping (snake_case in Postgres) ─────────────────────────── */
export interface ProductRow {
  id: string; code: string; name: string; category: string; color: string;
  width_mm: number; height_mm: number; thickness_mm: number; price: number; unit: string;
  availability: string; image_url: string | null; material: Product["material"]; light: Product["light"]; active: boolean;
}
export const fromRow = (r: ProductRow): Product => ({
  id: r.id, code: r.code, name: r.name, category: r.category, color: r.color,
  widthMm: Number(r.width_mm), heightMm: Number(r.height_mm), thicknessMm: Number(r.thickness_mm),
  price: Number(r.price), unit: r.unit as Product["unit"], availability: r.availability as Product["availability"],
  imageUrl: r.image_url, material: r.material, light: r.light, active: r.active,
});
export const toRow = (p: Product): ProductRow => ({
  id: p.id, code: p.code, name: p.name, category: p.category, color: p.color,
  width_mm: p.widthMm, height_mm: p.heightMm, thickness_mm: p.thicknessMm, price: p.price, unit: p.unit,
  availability: p.availability, image_url: p.imageUrl ?? null, material: p.material ?? null, light: p.light ?? null, active: p.active ?? true,
});

export interface Catalog {
  categories: Category[];
  products: Product[];
  templates: Template[];
  source: "supabase" | "demo";
  error?: string;
}

const DEMO: Catalog = { categories: CATEGORIES, products: PRODUCTS, templates: TEMPLATES, source: "demo" };

let cache: Promise<Catalog> | null = null;

export async function loadCatalog(force = false): Promise<Catalog> {
  if (!supabaseConfigured) return DEMO;
  if (cache && !force) return cache;
  cache = (async () => {
    try {
      const c = sb();
      const [cats, prods, tpls] = await Promise.all([
        c.from("categories").select("*").order("sort"),
        c.from("products").select("*").eq("active", true).order("code"),
        c.from("templates").select("*").order("sort"),
      ]);
      if (cats.error) throw cats.error;
      if (prods.error) throw prods.error;
      if (tpls.error) throw tpls.error;
      return {
        categories: cats.data as Category[],
        products: (prods.data as ProductRow[]).map(fromRow),
        templates: tpls.data as Template[],
        source: "supabase" as const,
      };
    } catch (e) {
      cache = null;
      return { ...DEMO, error: `Katalogtı bazadan júklew múmkin bolmadı (${(e as Error).message}). Úlgi ónimler kórsetilmekte.` };
    }
  })();
  return cache;
}

export function useCatalog() {
  const [cat, setCat] = useState<Catalog | null>(null);
  useEffect(() => {
    let alive = true;
    loadCatalog().then((c) => alive && setCat(c));
    return () => { alive = false; };
  }, []);
  return cat;
}

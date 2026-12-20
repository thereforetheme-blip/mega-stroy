"use client";
import { BUCKET_PROJECTS, sb, supabaseConfigured } from "./supabase";
import { LS_SAVED } from "./store";
import type { DesignState, ProjectLine } from "./types";
import { fmtMoney, unitLabel } from "./calc";

export function snapshot(canvas: HTMLCanvasElement | null, maxW = 1600): string | null {
  if (!canvas) return null;
  try {
    if (canvas.width <= maxW) return canvas.toDataURL("image/jpeg", 0.9);
    const c = document.createElement("canvas");
    c.width = maxW; c.height = Math.round((canvas.height / canvas.width) * maxW);
    c.getContext("2d")!.drawImage(canvas, 0, 0, c.width, c.height);
    return c.toDataURL("image/jpeg", 0.9);
  } catch { return null; }
}

export function downloadDataUrl(url: string, filename: string) {
  const a = document.createElement("a");
  a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove();
}

async function dataUrlToBlob(url: string) { return (await fetch(url)).blob(); }

async function uploadImage(folder: "orders" | "projects", dataUrl: string): Promise<string | null> {
  const c = sb();
  const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.jpg`;
  const { error } = await c.storage.from(BUCKET_PROJECTS).upload(path, await dataUrlToBlob(dataUrl), { contentType: "image/jpeg" });
  if (error) throw new Error(`Image upload failed: ${error.message}`);
  return path; // private bucket: admin reads it via signed URL
}

export interface SavedDesign { id: string; name: string; savedAt: string; design: DesignState; thumb: string | null }

export function listSaved(): SavedDesign[] {
  try { return JSON.parse(localStorage.getItem(LS_SAVED) || "[]"); } catch { return []; }
}
export function deleteSaved(id: string) {
  localStorage.setItem(LS_SAVED, JSON.stringify(listSaved().filter((s) => s.id !== id)));
}

/** Saves on this device, and also to the store's database when Supabase is connected. */
export async function saveDesign(design: DesignState, canvas: HTMLCanvasElement | null, total: number): Promise<{ local: boolean; cloud: boolean; error?: string }> {
  const thumb = snapshot(canvas, 480);
  const entry: SavedDesign = { id: `d${Date.now()}`, name: design.name || "My TV wall", savedAt: new Date().toISOString(), design, thumb };
  let local = false;
  try {
    const all = [entry, ...listSaved()].slice(0, 20);
    localStorage.setItem(LS_SAVED, JSON.stringify(all));
    local = true;
  } catch { /* quota */ }
  if (!supabaseConfigured) return { local, cloud: false };
  try {
    const full = snapshot(canvas);
    const image_path = full ? await uploadImage("projects", full) : null;
    const { error } = await sb().from("projects").insert({ name: entry.name, design, image_path, estimated_total: total });
    if (error) throw error;
    return { local, cloud: true };
  } catch (e) {
    return { local, cloud: false, error: (e as Error).message };
  }
}

export interface OrderInput { name: string; phone: string; address: string; design: DesignState; lines: ProjectLine[]; total: number; image: string | null }

export async function submitOrder(o: OrderInput): Promise<{ id: string }> {
  if (!supabaseConfigured) throw new Error("Online ordering is not connected yet (Supabase is not configured). Please call Mega Stroy or use the contact page.");
  const image_path = o.image ? await uploadImage("orders", o.image) : null;
  const items = o.lines.map((l) => ({ id: l.product.id, code: l.product.code, name: l.product.name, qty: l.qty, unit: l.product.unit, price: l.product.price, total: l.total }));
  // id generated here: anonymous customers may insert orders but not read them back (RLS)
  const id = crypto.randomUUID();
  const { error } = await sb().from("orders").insert({
    id, customer_name: o.name.trim(), phone: o.phone.trim(), address: o.address.trim() || null,
    design: o.design, items, estimated_total: o.total, image_path,
  });
  if (error) throw new Error(error.message);
  return { id };
}

export async function makePdf(design: DesignState, lines: ProjectLine[], total: number, image: string | null) {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const navy: [number, number, number] = [11, 22, 38];
  doc.setFillColor(...navy); doc.rect(0, 0, 210, 26, "F");
  doc.setTextColor(255, 255, 255);
  try {
    const logo = await fetch(`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/logo-white.png`).then((r) => r.blob()).then((b) => new Promise<string>((res) => { const fr = new FileReader(); fr.onload = () => res(fr.result as string); fr.readAsDataURL(b); }));
    doc.addImage(logo, "PNG", 12, 3, 49, 20);
  } catch { doc.setFont("helvetica", "bold"); doc.setFontSize(18); doc.text("MEGA STROY", 14, 15); }
  doc.setFont("helvetica", "normal"); doc.setFontSize(10);
  doc.text("3D TV Wall Project Summary", 196, 12, { align: "right" });
  doc.text(new Date().toLocaleDateString("en-GB"), 196, 19, { align: "right" });
  doc.setTextColor(...navy);
  let y = 34;
  doc.setFontSize(13); doc.setFont("helvetica", "bold"); doc.text(design.name || "TV wall project", 14, y); y += 6;
  doc.setFontSize(10); doc.setFont("helvetica", "normal");
  doc.text(`Wall: ${design.wall.width.toFixed(2)} m x ${design.wall.height.toFixed(2)} m   TV: ${design.tvInches}"   Sections: L ${design.sections.left.width.toFixed(2)} m / C ${design.sections.center.width.toFixed(2)} m / R ${design.sections.right.width.toFixed(2)} m`, 14, y);
  y += 5;
  if (image) {
    const w = 182, h = 182 * 0.56;
    try { doc.addImage(image, "JPEG", 14, y, w, h); y += h + 6; } catch { /* ignore */ }
  }
  doc.setFont("helvetica", "bold");
  doc.setFillColor(243, 236, 225); doc.rect(14, y - 4, 182, 7, "F");
  doc.text("Code", 16, y); doc.text("Product", 44, y); doc.text("Qty", 128, y, { align: "right" }); doc.text("Unit price", 160, y, { align: "right" }); doc.text("Total", 194, y, { align: "right" });
  y += 7; doc.setFont("helvetica", "normal");
  for (const l of lines) {
    if (y > 275) { doc.addPage(); y = 20; }
    doc.text(l.product.code, 16, y);
    doc.text(doc.splitTextToSize(l.product.name, 74)[0], 44, y);
    doc.text(`${l.qty} ${unitLabel[l.product.unit]}`, 128, y, { align: "right" });
    doc.text(fmtMoney(l.product.price), 160, y, { align: "right" });
    doc.text(fmtMoney(l.total), 194, y, { align: "right" });
    y += 6;
  }
  y += 2; doc.setDrawColor(...navy); doc.line(14, y, 196, y); y += 7;
  doc.setFont("helvetica", "bold"); doc.setFontSize(12);
  doc.text("ESTIMATED TOTAL", 16, y); doc.text(fmtMoney(total), 194, y, { align: "right" });
  y += 8; doc.setFont("helvetica", "normal"); doc.setFontSize(8.5); doc.setTextColor(90, 90, 90);
  doc.text(doc.splitTextToSize("This is an estimated cost. Quantities are approximate, calculated from product dimensions with a 10% cutting allowance, and are not guaranteed installation quantities. Final quantities and prices are confirmed by Mega Stroy after measurement.", 182), 14, y);
  doc.save(`mega-stroy-${(design.name || "project").replace(/\s+/g, "-").toLowerCase()}.pdf`);
}

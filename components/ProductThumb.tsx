"use client";
import { useEffect, useRef, useState } from "react";
import { swatchUrl } from "@/lib/textures";
import type { Product } from "@/lib/types";
import { TEMP_ICON } from "./icons";

// Generate swatches one at a time, only when visible, so phones stay responsive.
let queue: Promise<void> = Promise.resolve();
const later = (fn: () => void) => { queue = queue.then(() => new Promise<void>((r) => setTimeout(() => { fn(); r(); }, 0))); };

/** Product photo if uploaded, otherwise a rendered swatch of its 3D material. */
export default function ProductThumb({ product, className = "" }: { product: Product; className?: string }) {
  const [src, setSrc] = useState<string | null>(product.imageUrl ?? null);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (product.imageUrl) { setSrc(product.imageUrl); return; }
    const m = product.material;
    if (!m || !ref.current) return;
    let alive = true;
    const io = new IntersectionObserver((es) => {
      if (es.some((e) => e.isIntersecting)) { io.disconnect(); later(() => { if (alive) setSrc(swatchUrl(m)); }); }
    }, { rootMargin: "200px" });
    io.observe(ref.current);
    return () => { alive = false; io.disconnect(); };
  }, [product.imageUrl, product.material]);
  if (product.light && !product.imageUrl) {
    return (
      <div className={`grid place-items-center bg-gradient-to-br from-navy-800 to-navy-950 ${className}`}>
        {TEMP_ICON(product.light.kind)}
      </div>
    );
  }
  return (
    <div ref={ref} className={`overflow-hidden bg-beige-200 ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {src && <img src={src} alt={product.name} className="h-full w-full object-cover" loading="lazy" />}
    </div>
  );
}

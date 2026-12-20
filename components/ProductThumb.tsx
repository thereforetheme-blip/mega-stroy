"use client";
import { useEffect, useState } from "react";
import { swatchUrl } from "@/lib/textures";
import type { Product } from "@/lib/types";
import { TEMP_ICON } from "./icons";

/** Product photo if uploaded, otherwise a rendered swatch of its 3D material. */
export default function ProductThumb({ product, className = "" }: { product: Product; className?: string }) {
  const [src, setSrc] = useState<string | null>(product.imageUrl ?? null);
  useEffect(() => {
    if (product.imageUrl) { setSrc(product.imageUrl); return; }
    if (product.material) setSrc(swatchUrl(product.material));
  }, [product.imageUrl, product.material]);
  if (product.light && !product.imageUrl) {
    return (
      <div className={`grid place-items-center bg-gradient-to-br from-navy-800 to-navy-950 ${className}`}>
        {TEMP_ICON(product.light.kind)}
      </div>
    );
  }
  return src ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={product.name} className={`object-cover ${className}`} loading="lazy" />
  ) : <div className={`bg-beige-200 ${className}`} />;
}

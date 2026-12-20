"use client";
import dynamic from "next/dynamic";
import { useMemo } from "react";
import { PRODUCTS, TEMPLATES } from "@/lib/seed";

const SceneCanvas = dynamic(() => import("./designer/Scene"), { ssr: false, loading: () => <div className="h-full w-full animate-pulse bg-navy-800" /> });

export default function HeroScene() {
  const byId = useMemo(() => new Map(PRODUCTS.map((p) => [p.id, p])), []);
  const t = TEMPLATES.find((x) => x.id === "led-luxury")!;
  return <SceneCanvas products={byId} design={t.design} interactive={false} autoRotate className="pointer-events-none !absolute inset-0" />;
}

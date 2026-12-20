"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Icon } from "./icons";

const NAV = [
  { href: "/designer/", label: "3D konstruktor" },
  { href: "/catalog/", label: "Katalog" },
  { href: "/designs/", label: "Tayar dizaynlar" },
  { href: "/about/", label: "Biz haqqımızda" },
  { href: "/contact/", label: "Baylanıs" },
];

export const asset = (p: string) => `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${p}`;

export function Logo({ light = false, size = "md" }: { light?: boolean; size?: "sm" | "md" | "lg" }) {
  const h = size === "lg" ? "h-14" : size === "sm" ? "h-8" : "h-10";
  return (
    <Link href="/" className="flex shrink-0 items-center" aria-label="MEGA STROY — home">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={asset(light ? "/logo-white.png" : "/logo-orange.jpg")} alt="MEGA STROY" className={`${h} w-auto ${light ? "" : "rounded-lg"}`} />
    </Link>
  );
}

export default function Header({ dark = false }: { dark?: boolean }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className={`sticky top-0 z-40 border-b backdrop-blur ${dark ? "border-white/10 bg-navy-950/85 text-white" : "border-navy-900/5 bg-beige-50/85"}`}>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Logo light={dark} />
        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className={`rounded-full px-3.5 py-2 text-sm font-medium transition ${path?.startsWith(n.href.replace(/\/$/, "")) ? (dark ? "bg-white/10" : "bg-navy-900/5") : "opacity-75 hover:opacity-100"}`}>{n.label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/designer/" className="btn btn-brand hidden sm:inline-flex !py-2.5">3D DIZAYNDI BASLAW</Link>
          <button className="grid h-11 w-11 place-items-center rounded-lg lg:hidden" onClick={() => setOpen(!open)} aria-label="Menyu">{Icon.menu}</button>
        </div>
      </div>
      {open && (
        <nav className={`border-t px-4 py-3 lg:hidden ${dark ? "border-white/10" : "border-navy-900/5"}`}>
          {NAV.map((n) => <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-3.5 text-base font-medium">{n.label}</Link>)}
          <Link href="/designer/" onClick={() => setOpen(false)} className="btn btn-brand mt-2 w-full !py-3.5">3D DIZAYNDI BASLAW</Link>
        </nav>
      )}
    </header>
  );
}

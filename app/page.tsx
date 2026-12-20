import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroScene from "@/components/HeroScene";
import { CATEGORIES } from "@/lib/seed";

const STEPS = [
  { n: "01", t: "Choose a start", d: "Open a ready-made design or enter your wall's width, height and TV size." },
  { n: "02", t: "Pick real products", d: "Apply bamboo, MDF, PVC and 3D panels to the left, centre and right sections." },
  { n: "03", t: "Light it up", d: "Place capsule lamps, sconces, hidden LED strips and a TV backlight." },
  { n: "04", t: "Get your estimate", d: "See quantities and an estimated price, then send the project to Mega Stroy." },
];

export default function Home() {
  return (
    <>
      <Header dark />
      <section className="relative isolate overflow-hidden bg-navy-950 text-white">
        <div className="absolute inset-0 opacity-90"><HeroScene /></div>
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/70 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-navy-950 to-transparent" />
        <div className="relative mx-auto flex min-h-[86vh] max-w-7xl flex-col justify-center px-6 py-24">
          <p className="fade-up text-xs font-semibold uppercase tracking-[0.3em] text-brand-500">Mega Stroy · 3D Interior Designer</p>
          <h1 className="fade-up font-display mt-5 max-w-3xl text-5xl leading-[1.05] sm:text-7xl" style={{ animationDelay: ".1s" }}>DESIGN YOUR DREAM TV WALL</h1>
          <p className="fade-up mt-6 max-w-xl text-lg text-white/70" style={{ animationDelay: ".2s" }}>Create your own interior using real products from MEGA STROY.</p>
          <div className="fade-up mt-10 flex flex-wrap gap-3" style={{ animationDelay: ".3s" }}>
            <Link href="/designer/" className="btn btn-brand !px-8 !py-4 text-base">START 3D DESIGN</Link>
            <Link href="/designs/" className="btn btn-ghost !px-8 !py-4 text-base text-white/90">View ready-made designs</Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-wood-500">How it works</p>
          <h2 className="font-display mt-3 text-4xl">From empty wall to finished design in minutes</h2>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s) => (
            <div key={s.n} className="rounded-3xl border border-navy-900/5 bg-white p-6 shadow-sm">
              <div className="font-display text-3xl text-wood-400">{s.n}</div>
              <div className="mt-4 font-semibold">{s.t}</div>
              <p className="mt-2 text-sm leading-relaxed text-navy-900/60">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-beige-100">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-4xl">Product categories</h2>
            <Link href="/catalog/" className="text-sm font-semibold text-wood-700">Full catalog →</Link>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-7">
            {CATEGORIES.map((c) => (
              <Link key={c.id} href={`/catalog/?c=${c.id}`} className="rounded-2xl bg-white p-5 text-sm font-semibold shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">{c.name}</Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 text-center">
        <h2 className="font-display mx-auto max-w-2xl text-4xl">See it on your wall before you buy</h2>
        <p className="mx-auto mt-4 max-w-xl text-navy-900/60">Every panel and lamp in the designer is a real product from our store, with real dimensions and prices.</p>
        <Link href="/designer/" className="btn btn-brand mt-8 !px-8 !py-4">START 3D DESIGN</Link>
      </section>
      <Footer />
    </>
  );
}

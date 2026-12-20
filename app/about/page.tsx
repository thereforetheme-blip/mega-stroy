import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = { title: "About — MEGA STROY" };

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <section className="mx-auto max-w-4xl px-6 py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-wood-500">About Mega Stroy</p>
          <h1 className="font-display mt-3 text-4xl sm:text-5xl">Materials for interiors people remember</h1>
          <p className="mt-6 text-lg leading-relaxed text-navy-900/70">MEGA STROY is a construction materials and interior decoration store. We stock decorative bamboo panels, MDF and PVC panels, 3D wall panels, moldings, LED lighting and designer wall lamps — everything needed to build a modern TV wall.</p>
          <p className="mt-4 leading-relaxed text-navy-900/70">Our 3D designer lets you try these products on your own wall before buying. When you are happy with the result, send the project to us: our team checks the measurements, confirms quantities and prepares your order.</p>
        </section>
        <section className="bg-navy-950 text-white">
          <div className="mx-auto grid max-w-6xl gap-8 px-6 py-16 sm:grid-cols-3">
            {[["Real products", "Every item in the designer is in our store, with real sizes and prices."], ["Expert advice", "We help you choose materials, lighting and quantities."], ["One-stop order", "Panels, moldings, LED and lamps — collected in one visit."]].map(([t, d]) => (
              <div key={t}><div className="font-display text-2xl text-wood-400">{t}</div><p className="mt-2 text-sm text-white/65">{d}</p></div>
            ))}
          </div>
        </section>
        <section className="py-20 text-center"><Link href="/designer/" className="btn btn-primary !px-8 !py-4">START 3D DESIGN</Link></section>
      </main>
      <Footer />
    </>
  );
}

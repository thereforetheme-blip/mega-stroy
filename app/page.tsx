import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroScene from "@/components/HeroScene";
import { CATEGORIES } from "@/lib/seed";

const STEPS = [
  { n: "01", t: "Baslawdı tańlań", d: "Tayar dizayndı ashıń yamasa diywalıńızdıń eni, biyikligi hám televizor ólshemin kiritiń." },
  { n: "02", t: "Haqıyqıy ónimlerdi tańlań", d: "Bambuk, MDF, PVC hám 3D panellerdi shep, oraylıq hám oń bólimlerge qoyıń." },
  { n: "03", t: "Jaqtılandırıń", d: "Kapsula shıralar, bra, jasırın LED lentalar hám televizor arqa jaqtılıǵın ornatıń." },
  { n: "04", t: "Bahasın biliń", d: "Muǵdar hám shama menen bahanı kóriń, keyin joybardı Mega Stroyǵa jiberiń." },
];

export default function Home() {
  return (
    <>
      <Header dark />
      <section className="relative isolate overflow-hidden bg-navy-950 text-white">
        <div className="absolute inset-0 opacity-90"><HeroScene /></div>
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/70 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-navy-950 to-transparent" />
        <div className="relative mx-auto flex min-h-[80vh] max-w-7xl flex-col justify-center px-5 py-16 sm:px-6 sm:py-24">
          <p className="fade-up text-xs font-semibold uppercase tracking-[0.3em] text-brand-500">Mega Stroy · 3D interyer konstruktorı</p>
          <h1 className="fade-up font-display mt-5 max-w-3xl text-[40px] leading-[1.05] sm:text-7xl" style={{ animationDelay: ".1s" }}>ÁRMANIŃIZDAǴI TV DIYWALIN JOBALAŃ</h1>
          <p className="fade-up mt-6 max-w-xl text-lg text-white/70" style={{ animationDelay: ".2s" }}>MEGA STROY dúkanınıń haqıyqıy ónimleri menen óz interyerińizdi jaratıń.</p>
          <div className="fade-up mt-10 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: ".3s" }}>
            <Link href="/designer/" className="btn btn-brand !px-8 !py-4 text-base">3D DIZAYNDI BASLAW</Link>
            <Link href="/designs/" className="btn btn-ghost !px-8 !py-4 text-base text-white/90">Tayar dizaynlardı kóriw</Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-wood-500">Qalay isleydi</p>
          <h2 className="font-display mt-3 text-4xl">Bos diywaldan tayar dizaynǵa shekem bir neshe minutta</h2>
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
            <h2 className="font-display text-4xl">Ónim túrleri</h2>
            <Link href="/catalog/" className="text-sm font-semibold text-wood-700">Tolıq katalog →</Link>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-7">
            {CATEGORIES.map((c) => (
              <Link key={c.id} href={`/catalog/?c=${c.id}`} className="rounded-2xl bg-white p-5 text-sm font-semibold shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">{c.name}</Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 text-center">
        <h2 className="font-display mx-auto max-w-2xl text-4xl">Satıp alıwdan aldın diywalıńızda kóriń</h2>
        <p className="mx-auto mt-4 max-w-xl text-navy-900/60">Konstruktordaǵı hár bir panel hám shıra — dúkanımızdaǵı haqıyqıy ónim, haqıyqıy ólshemleri hám bahası menen.</p>
        <Link href="/designer/" className="btn btn-brand mt-8 !px-8 !py-4">3D DIZAYNDI BASLAW</Link>
      </section>
      <Footer />
    </>
  );
}

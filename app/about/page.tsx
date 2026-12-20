import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = { title: "Biz haqqımızda — MEGA STROY" };

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <section className="mx-auto max-w-4xl px-6 py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-wood-500">Mega Stroy haqqında</p>
          <h1 className="font-display mt-3 text-4xl sm:text-5xl">Este qalatuǵın interyer ushın materiallar</h1>
          <p className="mt-6 text-lg leading-relaxed text-navy-900/70">MEGA STROY — qurılıs materialları hám interyer bezew dúkanı. Bizde dekorativ bambuk paneller, MDF hám PVC paneller, 3D diywal panelleri, moldingler, LED jaqtılandırıw hám dizaynerlik diywal shıraları bar — zamanagóy TV diywal ushın kerekli hámme nárse.</p>
          <p className="mt-4 leading-relaxed text-navy-900/70">Bizdiń 3D konstruktor bul ónimlerdi satıp alıwdan aldın óz diywalıńızda kórip shıǵıwǵa múmkinshilik beredi. Nátiyje unasa, joybardı bizge jiberiń: xızmetkerlerimiz ólshemlerdi tekseredi, muǵdardı tastıyıqlaydı hám buyırtpańızdı tayarlaydı.</p>
        </section>
        <section className="bg-navy-950 text-white">
          <div className="mx-auto grid max-w-6xl gap-8 px-6 py-16 sm:grid-cols-3">
            {[["Haqıyqıy ónimler", "Konstruktordaǵı hár bir zat dúkanımızda bar, haqıyqıy ólshem hám bahası menen."], ["Qánige keńesi", "Material, jaqtılandırıw hám muǵdardı tańlawǵa járdem beremiz."], ["Bir jerden buyırtpa", "Paneller, moldingler, LED hám shıralar — bárin bir barıwda alasız."]].map(([t, d]) => (
              <div key={t}><div className="font-display text-2xl text-wood-400">{t}</div><p className="mt-2 text-sm text-white/65">{d}</p></div>
            ))}
          </div>
        </section>
        <section className="py-20 text-center"><Link href="/designer/" className="btn btn-brand !px-8 !py-4">3D DIZAYNDI BASLAW</Link></section>
      </main>
      <Footer />
    </>
  );
}

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import { SITE } from "@/lib/site";

export const metadata = { title: "Baylanıs — MEGA STROY" };

export default function Page() {
  return (
    <>
      <Header />
      <main className="mx-auto grid max-w-6xl gap-10 px-6 py-16 lg:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-wood-500">Baylanıs hám buyırtpa</p>
          <h1 className="font-display mt-3 text-4xl sm:text-5xl">Diywalıńızdı birge quramız</h1>
          <p className="mt-4 text-navy-900/65">3D de dizayn jasadıńız ba? Onı konstruktordaǵı <b>«Mega Stroyǵa jiberiw»</b> túymesi arqalı jiberiń. Basqa sorawlar bolsa, xabar qaldırıń — ózimiz qońıraw etemiz.</p>
          <dl className="mt-8 space-y-4 text-sm">
            <div><dt className="label">Telefon</dt><dd className="text-lg font-semibold"><a href={`tel:${SITE.phone.replace(/\s/g, "")}`}>{SITE.phone}</a></dd></div>
            <div><dt className="label">Mánzil</dt><dd>{SITE.address}</dd></div>
            <div><dt className="label">Jumıs waqtı</dt><dd>{SITE.hours}</dd></div>
            <div className="flex gap-3 pt-2"><a className="btn btn-ghost !py-2" href={SITE.telegram}>Telegram</a><a className="btn btn-ghost !py-2" href={SITE.instagram}>Instagram</a></div>
          </dl>
        </div>
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}

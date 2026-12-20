import Link from "next/link";
import { Logo } from "./Header";

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-white/70">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo light />
          <p className="mt-4 max-w-sm text-sm leading-relaxed">Qurılıs materialları hám interyer bezewi. Dúkanımızdaǵı haqıyqıy ónimler menen TV diywalıńızdı 3D de jobalań — keyin hámmesin bir barıwda buyırtpa etiń.</p>
        </div>
        <div className="text-sm">
          <div className="mb-3 font-semibold text-white">Bólimler</div>
          <ul className="space-y-2">
            <li><Link href="/designer/">3D TV diywal konstruktorı</Link></li>
            <li><Link href="/catalog/">Ónimler katalogı</Link></li>
            <li><Link href="/designs/">Tayar dizaynlar</Link></li>
          </ul>
        </div>
        <div className="text-sm">
          <div className="mb-3 font-semibold text-white">Dúkan</div>
          <ul className="space-y-2">
            <li><Link href="/about/">Mega Stroy haqqında</Link></li>
            <li><Link href="/contact/">Baylanıs hám buyırtpa</Link></li>
            <li><Link href="/admin/">Admin</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs">© {new Date().getFullYear()} MEGA STROY. Konstruktordaǵı bahalar shama menen esaplanǵan.</div>
    </footer>
  );
}

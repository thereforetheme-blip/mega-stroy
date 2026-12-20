import Link from "next/link";
import { Logo } from "./Header";

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-white/70">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo light />
          <p className="mt-4 max-w-sm text-sm leading-relaxed">Construction materials and interior decoration. Design your TV wall in 3D with real products from our store — then order everything in one visit.</p>
        </div>
        <div className="text-sm">
          <div className="mb-3 font-semibold text-white">Explore</div>
          <ul className="space-y-2">
            <li><Link href="/designer/">3D TV Wall Designer</Link></li>
            <li><Link href="/catalog/">Product Catalog</Link></li>
            <li><Link href="/designs/">Ready-made designs</Link></li>
          </ul>
        </div>
        <div className="text-sm">
          <div className="mb-3 font-semibold text-white">Store</div>
          <ul className="space-y-2">
            <li><Link href="/about/">About Mega Stroy</Link></li>
            <li><Link href="/contact/">Contact &amp; Order</Link></li>
            <li><Link href="/admin/">Admin</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs">© {new Date().getFullYear()} MEGA STROY. Prices shown in the designer are estimates.</div>
    </footer>
  );
}

import { Suspense } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CatalogView from "@/components/CatalogView";

export const metadata = { title: "Katalog — MEGA STROY" };

export default function Page() {
  return (
    <>
      <Header />
      <Suspense fallback={null}><CatalogView /></Suspense>
      <Footer />
    </>
  );
}

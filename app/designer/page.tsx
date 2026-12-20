import { Suspense } from "react";
import Designer from "@/components/designer/Designer";

export const metadata = { title: "3D TV diywal konstruktorı — MEGA STROY" };

export default function Page() {
  return <Suspense fallback={null}><Designer /></Suspense>;
}

import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MEGA STROY — 3D TV diywal konstruktorı",
  description: "MEGA STROY dúkanınıń haqıyqıy bambuk, MDF, PVC panelleri, moldingleri hám LED jaqtılandırıwı menen TV diywalıńızdı 3D de jobalań.",
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#ee801b" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="kaa">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Playfair+Display:wght@500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}

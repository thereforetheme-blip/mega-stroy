import type { NextConfig } from "next";

// Static export: the site is pure static files + Supabase (database, auth, storage).
// Works on Vercel, Netlify, GitHub Pages or any static host.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;

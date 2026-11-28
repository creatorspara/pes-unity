import fs from "node:fs";
import path from "node:path";
import type { NextConfig } from "next";
import type { RedirectMapping } from "./src/types/content";

function loadMigrationRedirects(): Array<{
  source: string;
  destination: string;
  permanent: boolean;
}> {
  const filePath = path.join(process.cwd(), "content", "migration", "redirects.json");
  if (!fs.existsSync(filePath)) return [];
  try {
    const raw = JSON.parse(fs.readFileSync(filePath, "utf8")) as RedirectMapping[];
    return raw.map((item) => ({
      source: item.source,
      destination: item.destination,
      permanent: item.permanent,
    }));
  } catch {
    return [];
  }
}

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "blogger.googleusercontent.com" },
      { protocol: "https", hostname: "i.ibb.co" },
      { protocol: "https", hostname: "cdn.cdkeys.com" },
    ],
  },
  async redirects() {
    return loadMigrationRedirects();
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;

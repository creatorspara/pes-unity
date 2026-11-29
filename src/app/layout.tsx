import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { AdsterraManager } from "@/components/ads/AdsterraManager";
import { getSiteUrl } from "@/lib/site";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "PES Unity — Your Football. Your Rules. | PES Modding Platform",
    template: "%s | PES Unity",
  },
  description:
    "A premier PES modding platform built by modders, for football fans. Est. 2020. Download stadium packs, Sider tools, kits, faces, scoreboards, and tutorials.",
  keywords: [
    "PES Unity",
    "PES 2017 mods",
    "PES 2018 mods",
    "eFootball mods",
    "PES stadium pack",
    "Sider tools",
    "PES kitpack",
    "PES scoreboard",
    "football gaming community",
  ],
  openGraph: {
    type: "website",
    siteName: "PES Unity",
    title: "PES Unity — Your Football. Your Rules.",
    description:
      "A premier PES modding platform built by modders, for football fans. Stadium packs, Sider tools, kits, faces, scoreboards, and tutorials.",
    images: ["/images/fallback-pitch.svg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "PES Unity — Your Football. Your Rules.",
    description:
      "Stadium packs, Sider tools, kits, faces, scoreboards, and football modding guides. Est. 2020.",
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="relative min-h-screen bg-[#0B0D14] text-[#F8FAFC] antialiased">
        {/* Global ambient background grid + Unity Violet & Pitch Green aura */}
        <div
          aria-hidden="true"
          className="bg-grid-pattern pointer-events-none fixed inset-0 -z-20 opacity-90"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-[560px] bg-[radial-gradient(ellipse_75%_55%_at_50%_-10%,rgba(121,87,255,0.22),rgba(11,13,20,0))]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none fixed right-0 bottom-0 -z-10 h-[420px] w-[420px] bg-[radial-gradient(circle_at_bottom_right,rgba(49,196,141,0.09),rgba(11,13,20,0))]"
        />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-xl focus:bg-[#7957FF] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="min-h-[65vh]">
          {children}
        </main>
        <AdsterraManager />
        <Footer />
      </body>
    </html>
  );
}

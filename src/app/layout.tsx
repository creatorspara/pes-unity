import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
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
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "PES Unity — Football Gaming Community & Mod Platform",
    template: "%s | PES Unity",
  },
  description:
    "Your Football. Your Game. Your Experience. Download verified stadium packs, Sider tools, kitpacks, facepacks, scoreboards, and guides for PES 2017, PES 2018, PES 2020, PES 2021, and eFootball.",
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
    title: "PES Unity — Football Gaming Community & Mod Platform",
    description:
      "Preserved PES 2017, PES 2018, PES 2020, PES 2021, and eFootball mods, stadium packs, tools, and tutorials.",
    images: ["/images/fallback-pitch.svg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "PES Unity — Football Gaming Community",
    description:
      "Stadium packs, Sider tools, kits, faces, scoreboards, and football modding guides.",
  },
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/logo/pes-unity-mark.svg",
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
      <body className="relative min-h-screen bg-[#090910] text-[#F8FAFC] antialiased">
        {/* Global ambient background grid + soft violet radial lighting */}
        <div
          aria-hidden="true"
          className="bg-grid-pattern pointer-events-none fixed inset-0 -z-20 opacity-90"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-[560px] bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(112,71,255,0.22),rgba(9,9,16,0))]"
        />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-xl focus:bg-[#7047FF] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="min-h-[65vh]">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

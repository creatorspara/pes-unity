import type { Metadata } from "next";
import { Barlow, Barlow_Condensed, JetBrains_Mono } from "next/font/google";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { getSiteUrl } from "@/lib/site";
import "./globals.css";

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-barlow",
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
    default: "PES Unity — Independent Football Gaming Platform & Mod Archive",
    template: "%s | PES Unity",
  },
  description:
    "Making PES more realistic since 2020. Discover preserved stadium packs, Sider tools, kitpacks, facepacks, scoreboards, and modding guides for PES 2017, PES 2018, PES 2020, PES 2021, and eFootball.",
  keywords: [
    "PES Unity",
    "PES 2017 mods",
    "PES 2018 mods",
    "eFootball mods",
    "PES stadium pack",
    "Sider tools",
    "PES kitpack",
    "PES scoreboard",
    "football gaming patches",
  ],
  openGraph: {
    type: "website",
    siteName: "PES Unity",
    title: "PES Unity — Independent Football Gaming Platform & Mod Archive",
    description:
      "Preserved PES 2017, PES 2018, PES 2020, PES 2021, and eFootball mods, stadium packs, tools, and tutorials.",
    images: ["/images/fallback-pitch.svg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "PES Unity — Independent Football Gaming Platform",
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
      className={`${barlowCondensed.variable} ${barlow.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#090A0C] text-[#F4F5F7] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-[#D9232E] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
        >
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main-content" className="min-h-[60vh]">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}

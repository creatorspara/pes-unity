import Link from "next/link";
import { BrandLogo } from "@/components/shared/BrandLogo";

const MOD_LINKS = [
  { href: "/category/stadiums", label: "Stadiums & Pressrooms" },
  { href: "/category/tools-and-sider", label: "Tools & Sider Utilities" },
  { href: "/category/patches-and-mod-packs", label: "Patches & Mod Packs" },
  { href: "/category/kits", label: "Kits & Body Mods" },
  { href: "/category/faces-and-tattoos", label: "Faces & Tattoos" },
  { href: "/category/scoreboards-and-menus", label: "Scoreboards & Menus" },
  { href: "/category/graphics-and-adboards", label: "Graphics & Adboards" },
];

const EDITION_LINKS = [
  { href: "/category/pes-2017", label: "PES 2017" },
  { href: "/category/pes-2018", label: "PES 2018" },
  { href: "/category/pes-2020", label: "PES 2020" },
  { href: "/category/pes-2021", label: "PES 2021" },
  { href: "/category/efootball", label: "eFootball / PES 2022" },
];

const PLATFORM_LINKS = [
  { href: "/downloads", label: "All Downloads" },
  { href: "/posts", label: "Latest Releases" },
  { href: "/tutorials", label: "Tutorials & Guides" },
  { href: "/search", label: "Search Archive" },
  { href: "/about", label: "About & Editing Team" },
  { href: "/contact", label: "Contact & Link Reports" },
];

export function Footer() {
  return (
    <footer className="mt-24 border-t border-white/[0.08] bg-[#0B0B14]/90 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <BrandLogo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#CBD5E1]">
              Making PES more realistic since 2020. PES Unity is a modern football gaming
              community and curated mod archive preserving stadium servers, Sider tools, kits,
              scoreboards, facepacks, and tutorials.
            </p>
            <div className="mt-5 flex flex-wrap gap-2 text-xs text-[#C4B5FD]">
              <span className="rounded-full border border-[#7047FF]/30 bg-[#7047FF]/10 px-3 py-1">
                Est. 2020
              </span>
              <span className="rounded-full border border-white/[0.08] bg-[#10101A] px-3 py-1 text-[#8E95B0]">
                Original URLs Preserved
              </span>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-semibold tracking-wider text-[#F8FAFC] uppercase">
              Mod Categories
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {MOD_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#8E95B0] transition-colors hover:text-[#A78BFA]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="font-display text-sm font-semibold tracking-wider text-[#F8FAFC] uppercase">
              Editions
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {EDITION_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#8E95B0] transition-colors hover:text-[#A78BFA]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-semibold tracking-wider text-[#F8FAFC] uppercase">
              Platform
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {PLATFORM_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#8E95B0] transition-colors hover:text-[#A78BFA]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-6 text-xs text-[#8E95B0] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} PES Unity. Independent Football Gaming Platform &amp;
            Mod Archive.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/sitemap.xml" className="hover:text-[#F8FAFC]">
              Sitemap
            </Link>
            <Link href="/robots.txt" className="hover:text-[#F8FAFC]">
              Robots
            </Link>
            <a
              href="https://pesunity.blogspot.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#A78BFA]"
            >
              Original Blogger Archive
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

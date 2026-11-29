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
    <footer className="mt-24 border-t border-white/[0.08] bg-[#0D1019]/95 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <BrandLogo showTagline size="md" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#CBD5E1]">
              A premier PES modding platform{" "}
              <span className="font-medium text-[#31C48D]">
                built by modders, for football fans
              </span>
              . Preserving stadium servers, Sider tools, kits, scoreboards, facepacks, and
              tutorials since 2020.
            </p>
            <div className="mt-5 inline-flex items-center gap-3 overflow-hidden rounded-xl border border-white/[0.1] bg-[#141824] px-4 py-2">
              <span className="h-3 w-1.5 -skew-x-12 bg-[#7957FF]" aria-hidden="true" />
              <span className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#F8FAFC] uppercase">
                MAKE EVERY MATCH MATTER
              </span>
              <span className="h-3 w-1.5 -skew-x-12 bg-[#31C48D]" aria-hidden="true" />
            </div>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-mono text-xs font-semibold tracking-wider text-[#F8FAFC] uppercase">
              <span className="text-[#7957FF]">/</span> Mod Categories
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
            <h2 className="font-mono text-xs font-semibold tracking-wider text-[#F8FAFC] uppercase">
              <span className="text-[#31C48D]">/</span> Editions
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {EDITION_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#8E95B0] transition-colors hover:text-[#31C48D]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-mono text-xs font-semibold tracking-wider text-[#F8FAFC] uppercase">
              <span className="text-[#7957FF]">/</span> Platform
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
              className="hover:text-[#31C48D]"
            >
              Original Blogger Archive
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

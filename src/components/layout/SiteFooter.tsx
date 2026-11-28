import Link from "next/link";
import { BrandLogo } from "@/components/shared/BrandLogo";

const MOD_LINKS = [
  { href: "/category/stadiums", label: "Stadiums & Pressrooms" },
  { href: "/category/tools-and-sider", label: "Tools & Sider Modules" },
  { href: "/category/patches-and-mod-packs", label: "Patches & Mod Packs" },
  { href: "/category/kits", label: "Kits & Body Mods" },
  { href: "/category/faces-and-tattoos", label: "Faces & Tattoos" },
  { href: "/category/scoreboards-and-menus", label: "Scoreboards & Menus" },
  { href: "/category/graphics-and-adboards", label: "Graphics & Adboards" },
];

const PLATFORM_LINKS = [
  { href: "/posts", label: "Latest Releases" },
  { href: "/downloads", label: "Downloads Library" },
  { href: "/tutorials", label: "Tutorials & Guides" },
  { href: "/search", label: "Search Archive" },
  { href: "/about", label: "About & Editing Team" },
  { href: "/contact", label: "Contact & Link Reports" },
];

const EDITION_LINKS = [
  { href: "/category/pes-2017", label: "PES 2017" },
  { href: "/category/pes-2018", label: "PES 2018" },
  { href: "/category/pes-2020", label: "PES 2020" },
  { href: "/category/pes-2021", label: "PES 2021" },
  { href: "/category/efootball", label: "eFootball / PES 2022" },
];

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-[#232732] bg-[#111318]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <BrandLogo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#B2B8C4]">
              Making PES more realistic since 2020. PES Unity is an independent football gaming
              publication preserving stadium packs, Sider tools, kits, scoreboards, facepacks,
              and modding guides across Pro Evolution Soccer and eFootball.
            </p>
            <div className="mt-5 flex flex-wrap gap-2 text-xs text-[#848C9C]">
              <span className="rounded border border-[#232732] bg-[#171A21] px-2.5 py-1">
                Est. 2020
              </span>
              <span className="rounded border border-[#232732] bg-[#171A21] px-2.5 py-1">
                Original Blogger URLs Preserved
              </span>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-bold tracking-wider text-[#F4F5F7] uppercase">
              Mod Categories
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {MOD_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#B2B8C4] transition-colors hover:text-[#F4F5F7]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="font-display text-sm font-bold tracking-wider text-[#F4F5F7] uppercase">
              Editions
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {EDITION_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#B2B8C4] transition-colors hover:text-[#F4F5F7]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-bold tracking-wider text-[#F4F5F7] uppercase">
              Platform
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {PLATFORM_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#B2B8C4] transition-colors hover:text-[#F4F5F7]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#232732] pt-6 text-xs text-[#848C9C] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} PES Unity. Independent Football Gaming Publication &amp;
            Mod Archive.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/sitemap.xml" className="hover:text-[#F4F5F7]">
              Sitemap
            </Link>
            <Link href="/robots.txt" className="hover:text-[#F4F5F7]">
              Robots
            </Link>
            <a
              href="https://pesunity.blogspot.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F4F5F7]"
            >
              Original Blogger Archive
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

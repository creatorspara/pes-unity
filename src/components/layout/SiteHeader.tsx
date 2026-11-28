"use client";

import { Menu, Search, X } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BrandLogo } from "@/components/shared/BrandLogo";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/posts", label: "Releases" },
  { href: "/downloads", label: "Downloads" },
  { href: "/tutorials", label: "Tutorials" },
  { href: "/category", label: "Categories" },
  { href: "/about", label: "About" },
];

const QUICK_EDITIONS = [
  { href: "/category/pes-2017", label: "PES 2017" },
  { href: "/category/pes-2018", label: "PES 2018" },
  { href: "/category/pes-2020", label: "PES 2020" },
  { href: "/category/pes-2021", label: "PES 2021" },
  { href: "/category/efootball", label: "eFootball" },
  { href: "/category/tools-and-sider", label: "Tools & Sider" },
  { href: "/category/stadiums", label: "Stadiums" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const mobileOpen = openForPath === pathname;
  const [query, setQuery] = useState("");
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!mobileOpen) return;
    closeBtnRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenForPath(null);
        menuBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    router.push(trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : "/search");
    setOpenForPath(null);
  };

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#232732] bg-[#111318]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <BrandLogo />

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative rounded-md px-3 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? "text-[#F4F5F7]"
                    : "text-[#B2B8C4] hover:bg-[#171A21] hover:text-[#F4F5F7]"
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3 -bottom-[13px] h-[2px] bg-[#D9232E]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <form onSubmit={handleSearchSubmit} role="search" className="hidden sm:block">
            <label htmlFor="header-search" className="sr-only">
              Search PES Unity mods and tutorials
            </label>
            <div className="relative">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#848C9C]"
              />
              <input
                id="header-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search mods, patches..."
                className="h-9 w-48 rounded-md border border-[#232732] bg-[#090A0C] pr-3 pl-9 text-sm text-[#F4F5F7] placeholder-[#848C9C] transition-colors focus:border-[#D9232E] focus:outline-none md:w-60"
              />
            </div>
          </form>

          <Link
            href="/search"
            aria-label="Search archive"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#232732] bg-[#171A21] text-[#B2B8C4] transition-colors hover:border-[#323846] hover:text-[#F4F5F7] sm:hidden"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
          </Link>

          <button
            ref={menuBtnRef}
            type="button"
            onClick={() => setOpenForPath(pathname)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label="Open navigation menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#232732] bg-[#171A21] text-[#F4F5F7] transition-colors hover:border-[#323846] hover:bg-[#1F242E] lg:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Sub-navigation quick edition strip on larger viewports */}
      <div className="hidden border-t border-[#1A1E27] bg-[#0D0F13] lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-8 py-1.5 text-xs">
          <div className="flex flex-wrap items-center gap-1">
            <span className="mr-2 font-semibold text-[#848C9C]">Editions &amp; Hubs:</span>
            {QUICK_EDITIONS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded px-2 py-1 font-medium transition-colors ${
                  pathname === item.href
                    ? "bg-[#D9232E] text-white"
                    : "text-[#B2B8C4] hover:bg-[#171A21] hover:text-[#F4F5F7]"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
          <Link
            href="/contact"
            className="font-medium text-[#848C9C] transition-colors hover:text-[#F4F5F7]"
          >
            Submit Mod / Report Link
          </Link>
        </div>
      </div>
    </header>

    {/* Mobile Drawer (rendered outside sticky backdrop-blur header so fixed inset-0 spans full viewport) */}
    {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed inset-0 z-50 flex flex-col bg-[#090A0C]/98 p-4 backdrop-blur-md lg:hidden"
        >
          <div className="flex items-center justify-between border-b border-[#232732] pb-4">
            <BrandLogo compact />
            <button
              ref={closeBtnRef}
              type="button"
              onClick={() => {
                setOpenForPath(null);
                menuBtnRef.current?.focus();
              }}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#232732] bg-[#171A21] text-[#F4F5F7]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <form onSubmit={handleSearchSubmit} role="search" className="mt-4">
            <label htmlFor="mobile-search" className="sr-only">
              Search mods and guides
            </label>
            <div className="flex gap-2">
              <input
                id="mobile-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search mods, patches, tutorials..."
                className="h-11 flex-1 rounded-md border border-[#323846] bg-[#111318] px-3 text-sm text-[#F4F5F7] placeholder-[#848C9C]"
              />
              <button
                type="submit"
                className="h-11 rounded-md bg-[#D9232E] px-4 text-sm font-semibold text-white hover:bg-[#B91C26]"
              >
                Search
              </button>
            </div>
          </form>

          <nav aria-label="Mobile menu" className="mt-6 flex flex-1 flex-col gap-1 overflow-y-auto">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`flex min-h-[44px] items-center justify-between rounded-md px-3 text-base font-semibold ${
                  isActive(item.href)
                    ? "bg-[#171A21] text-[#F4F5F7] ring-1 ring-[#D9232E]"
                    : "text-[#B2B8C4] hover:bg-[#111318] hover:text-[#F4F5F7]"
                }`}
              >
                <span>{item.label}</span>
                {isActive(item.href) && (
                  <span className="h-2 w-2 rounded-full bg-[#D9232E]" aria-hidden="true" />
                )}
              </Link>
            ))}

            <div className="mt-5 border-t border-[#232732] pt-4">
              <p className="mb-2 px-3 text-xs font-semibold text-[#848C9C] uppercase">
                Browse by Edition &amp; Mod Type
              </p>
              <div className="flex flex-wrap gap-2 px-2">
                {QUICK_EDITIONS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="rounded-md border border-[#232732] bg-[#111318] px-3 py-2 text-xs font-medium text-[#B2B8C4] hover:border-[#323846] hover:text-[#F4F5F7]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="mt-auto border-t border-[#232732] pt-4">
              <Link
                href="/contact"
                className="flex min-h-[44px] items-center justify-center rounded-md border border-[#323846] bg-[#171A21] px-4 text-sm font-semibold text-[#F4F5F7]"
              >
                Contact &amp; Broken Link Reports
              </Link>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}

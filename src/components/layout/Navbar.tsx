"use client";

import { Menu, Search, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { SearchBar } from "@/components/search/SearchBar";
import { BrandLogo } from "@/components/shared/BrandLogo";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/downloads", label: "Downloads" },
  { href: "/paste", label: "Pastes" },
  { href: "/category", label: "Categories" },
  { href: "/tutorials", label: "Tutorials" },
  { href: "/about", label: "About" },
];

export function Navbar() {
  const pathname = usePathname();
  const [openMenuPath, setOpenMenuPath] = useState<string | null>(null);
  const [openSearchPath, setOpenSearchPath] = useState<string | null>(null);
  const mobileOpen = openMenuPath === pathname;
  const searchOpen = openSearchPath === pathname;

  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!mobileOpen) return;
    closeBtnRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenuPath(null);
        menuBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  useEffect(() => {
    if (!searchOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenSearchPath(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [searchOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#0B0D14]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <BrandLogo />

          <div className="flex items-center gap-2 sm:gap-3">
            <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
              {NAV_LINKS.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`rounded-xl px-3.5 py-2 text-sm font-medium transition-colors ${
                      active
                        ? "bg-[#7957FF]/15 text-[#F8FAFC] ring-1 ring-[#7957FF]/40"
                        : "text-[#CBD5E1] hover:bg-white/[0.05] hover:text-[#F8FAFC]"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={() => setOpenSearchPath(searchOpen ? null : pathname)}
              aria-expanded={searchOpen}
              aria-label="Toggle search bar"
              className={`inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border transition-colors ${
                searchOpen
                  ? "border-[#7957FF] bg-[#7957FF]/20 text-[#F8FAFC]"
                  : "border-white/[0.08] bg-[#141824] text-[#CBD5E1] hover:border-[#7957FF]/50 hover:text-[#F8FAFC]"
              }`}
            >
              {searchOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Search className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <button
              ref={menuBtnRef}
              type="button"
              onClick={() => setOpenMenuPath(pathname)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label="Open navigation menu"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-white/[0.08] bg-[#141824] text-[#F8FAFC] transition-colors hover:border-[#7957FF]/50 md:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {searchOpen && (
          <div className="border-t border-white/[0.08] bg-[#0D0D18]/95 px-4 py-3 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl">
              <SearchBar autoFocus onSubmitted={() => setOpenSearchPath(null)} />
            </div>
          </div>
        )}
      </header>

      {/* Mobile Drawer outside backdrop-blur header so fixed inset-0 fills full viewport */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 flex flex-col bg-[#0B0D14]/98 p-4 backdrop-blur-xl md:hidden"
        >
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
            <BrandLogo showBadge={false} />
            <button
              ref={closeBtnRef}
              type="button"
              onClick={() => {
                setOpenMenuPath(null);
                menuBtnRef.current?.focus();
              }}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-white/[0.1] bg-[#141824] text-[#F8FAFC]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-4">
            <SearchBar onSubmitted={() => setOpenMenuPath(null)} />
          </div>

          <nav aria-label="Mobile menu" className="mt-6 flex flex-1 flex-col gap-1.5 overflow-y-auto">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex min-h-[46px] items-center justify-between rounded-xl px-4 text-base font-medium transition-colors ${
                    active
                      ? "bg-[#7957FF]/15 text-[#F8FAFC] ring-1 ring-[#7957FF]/50"
                      : "text-[#CBD5E1] hover:bg-white/[0.05] hover:text-[#F8FAFC]"
                  }`}
                >
                  <span>{link.label}</span>
                  {active && (
                    <span className="h-2 w-2 rounded-full bg-[#7957FF]" aria-hidden="true" />
                  )}
                </Link>
              );
            })}

            <Link
              href="/posts"
              className="mt-2 flex min-h-[46px] items-center rounded-xl px-4 text-base font-medium text-[#CBD5E1] hover:bg-white/[0.05] hover:text-[#F8FAFC]"
            >
              All Releases
            </Link>
            <Link
              href="/contact"
              className="flex min-h-[46px] items-center rounded-xl px-4 text-base font-medium text-[#CBD5E1] hover:bg-white/[0.05] hover:text-[#F8FAFC]"
            >
              Contact &amp; Report Link
            </Link>
          </nav>
        </div>
      )}
    </>
  );
}

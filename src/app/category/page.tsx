import { FolderOpen, Gamepad2, Tag } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { getAllCategorySummaries } from "@/lib/content";

export const metadata: Metadata = {
  title: "Categories & Original Blogger Labels",
  description:
    "Explore PES Unity mods organized by football gaming edition, normalized mod category, and original Blogger taxonomy labels.",
  alternates: {
    canonical: "/category",
  },
};

export default function CategoriesDirectoryPage() {
  const allSummaries = getAllCategorySummaries();
  const normalized = allSummaries.filter((c) => c.kind === "normalized");
  const editions = allSummaries.filter((c) => c.kind === "edition");
  const labels = allSummaries.filter((c) => c.kind === "label");

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="mb-10 border-b border-[#232732] pb-6">
        <h1 className="font-display text-3xl font-extrabold text-[#F4F5F7] sm:text-4xl">
          Categories &amp; Archive Taxonomy
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#B2B8C4] sm:text-base">
          Every category listed here maps directly to migrated PES Unity posts—covering both
          normalized mod types and original Blogger labels.
        </p>
      </header>

      {/* Game Editions */}
      <section aria-labelledby="editions-heading">
        <h2
          id="editions-heading"
          className="flex items-center gap-2 font-display text-2xl font-bold text-[#F4F5F7]"
        >
          <Gamepad2 className="h-5 w-5 text-[#D9232E]" aria-hidden="true" />
          <span>By Game Edition</span>
        </h2>
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {editions.map((item) => (
            <Link
              key={item.slug}
              href={`/category/${item.slug}`}
              className="group rounded-lg border border-[#232732] bg-[#111318] p-5 transition-colors hover:border-[#D9232E] hover:bg-[#171A21]"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-2xl font-bold text-[#F4F5F7] group-hover:text-[#F87171]">
                  {item.name}
                </h3>
                <span className="rounded bg-[#171A21] px-2.5 py-1 font-mono text-xs font-semibold text-[#F4F5F7] ring-1 ring-[#323846]">
                  {item.postCount}
                </span>
              </div>
              <p className="mt-2 text-sm text-[#B2B8C4]">{item.description}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Mod Types */}
      <section aria-labelledby="mod-types-heading" className="mt-14">
        <h2
          id="mod-types-heading"
          className="flex items-center gap-2 font-display text-2xl font-bold text-[#F4F5F7]"
        >
          <FolderOpen className="h-5 w-5 text-[#D9232E]" aria-hidden="true" />
          <span>By Mod Type</span>
        </h2>
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {normalized.map((item) => (
            <Link
              key={item.slug}
              href={`/category/${item.slug}`}
              className="group rounded-lg border border-[#232732] bg-[#111318] p-5 transition-colors hover:border-[#D9232E] hover:bg-[#171A21]"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-xl font-bold text-[#F4F5F7] group-hover:text-[#F87171]">
                  {item.name}
                </h3>
                <span className="rounded bg-[#171A21] px-2.5 py-1 font-mono text-xs font-semibold text-[#F4F5F7] ring-1 ring-[#323846]">
                  {item.postCount}
                </span>
              </div>
              <p className="mt-2 text-sm text-[#B2B8C4]">{item.description}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Original Blogger Sub-Labels */}
      {labels.length > 0 && (
        <section aria-labelledby="blogger-labels-heading" className="mt-14">
          <h2
            id="blogger-labels-heading"
            className="flex items-center gap-2 font-display text-2xl font-bold text-[#F4F5F7]"
          >
            <Tag className="h-5 w-5 text-[#D9232E]" aria-hidden="true" />
            <span>Additional Original Blogger Labels</span>
          </h2>
          <div className="mt-5 flex flex-wrap gap-3">
            {labels.map((lbl) => (
              <Link
                key={lbl.slug}
                href={`/category/${lbl.slug}`}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-[#232732] bg-[#111318] px-3.5 py-2 text-sm font-medium text-[#F4F5F7] transition-colors hover:border-[#D9232E] hover:bg-[#171A21]"
              >
                <span>{lbl.name}</span>
                <span className="font-mono text-xs text-[#848C9C]">({lbl.postCount})</span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

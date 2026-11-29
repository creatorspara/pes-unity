import { FolderOpen, Gamepad2, Tag } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { CategoryCard } from "@/components/categories/CategoryCard";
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
      <header className="mb-10 rounded-[20px] border border-white/[0.08] bg-[#141824]/90 p-6 sm:p-8">
        <span className="inline-block rounded-full border border-[#7957FF]/35 bg-[#7957FF]/12 px-3 py-1 text-xs font-semibold text-[#C4B5FD]">
          Content Directory
        </span>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
          Categories &amp; Topics
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#CBD5E1] sm:text-base">
          Browse active PES Unity topics and mod categories as new releases roll out.
        </p>
      </header>

      {editions.length > 0 && (
        <section aria-labelledby="editions-heading" className="mb-16">
          <h2
            id="editions-heading"
            className="flex items-center gap-2 font-display text-2xl font-bold text-[#F8FAFC]"
          >
            <Gamepad2 className="h-5 w-5 text-[#A78BFA]" aria-hidden="true" />
            <span>By Game Edition</span>
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {editions.map((item) => (
              <CategoryCard key={item.slug} category={item} />
            ))}
          </div>
        </section>
      )}

      {normalized.length > 0 && (
        <section aria-labelledby="mod-types-heading">
          <h2
            id="mod-types-heading"
            className="flex items-center gap-2 font-display text-2xl font-bold text-[#F8FAFC]"
          >
            <FolderOpen className="h-5 w-5 text-[#A78BFA]" aria-hidden="true" />
            <span>By Mod Type</span>
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {normalized.map((item) => (
              <CategoryCard key={item.slug} category={item} />
            ))}
          </div>
        </section>
      )}

      {labels.length > 0 && (
        <section aria-labelledby="blogger-labels-heading" className="mt-16">
          <h2
            id="blogger-labels-heading"
            className="flex items-center gap-2 font-display text-2xl font-bold text-[#F8FAFC]"
          >
            <Tag className="h-5 w-5 text-[#A78BFA]" aria-hidden="true" />
            <span>Additional Original Blogger Labels</span>
          </h2>
          <div className="mt-5 flex flex-wrap gap-3">
            {labels.map((lbl) => (
              <Link
                key={lbl.slug}
                href={`/category/${lbl.slug}`}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-white/[0.08] bg-[#141824] px-4 py-2 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-[#7957FF]/60 hover:bg-[#1B2030]"
              >
                <span>{lbl.name}</span>
                <span className="font-mono text-xs text-[#A78BFA]">({lbl.postCount})</span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

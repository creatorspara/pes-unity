import type { Metadata } from "next";
import { SearchClient } from "@/components/search/SearchClient";
import { getSearchablePostIndex } from "@/lib/content";

export const metadata: Metadata = {
  title: "Search Mods, Patches & Tutorials",
  description:
    "Search across all migrated PES Unity releases by mod title, compatibility, Blogger label, creator credits, or download provider.",
  alternates: {
    canonical: "/search",
  },
};

interface SearchPageProps {
  searchParams: Promise<{ q?: string; category?: string; edition?: string }>;
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const params = await searchParams;
  const items = getSearchablePostIndex();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="mb-8 rounded-[20px] border border-white/[0.08] bg-[#141824]/90 p-6 sm:p-8">
        <span className="inline-block rounded-full border border-[#7957FF]/35 bg-[#7957FF]/12 px-3 py-1 text-xs font-semibold text-[#C4B5FD]">
          Archive Discovery
        </span>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
          Search PES Unity Mods
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#CBD5E1] sm:text-base">
          Filter releases by title, mod category, game edition, original Blogger label, or
          download host.
        </p>
      </header>

      <SearchClient
        items={items}
        initialQuery={params.q ?? ""}
        initialCategory={params.category ?? "all"}
        initialEdition={params.edition ?? "all"}
      />
    </div>
  );
}

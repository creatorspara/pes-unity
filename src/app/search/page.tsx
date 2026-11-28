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
      <header className="mb-8">
        <h1 className="font-display text-3xl font-extrabold text-[#F4F5F7] sm:text-4xl">
          Search the PES Unity Archive
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#B2B8C4] sm:text-base">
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

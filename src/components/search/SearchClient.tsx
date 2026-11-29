"use client";

import { ArrowUpRight, Download, Search, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";

export interface SearchIndexItem {
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  author: string;
  gameEdition: string;
  primaryCategory: string;
  primaryCategorySlug: string;
  categories: string[];
  originalLabels: string[];
  downloadsCount: number;
  passwords: string[];
  compatibility: string[];
  featuredImage: string | null;
  searchText: string;
}

interface SearchClientProps {
  items: SearchIndexItem[];
  initialQuery: string;
  initialCategory?: string;
  initialEdition?: string;
}

const SUGGESTED_QUERIES = [
  "Stadium",
  "Sider",
  "Scoreboard",
  "Kitpack",
  "Facepack",
  "Selector",
  "Adboard",
  "PES 2018",
  "Tutorial",
];

function highlightMatch(text: string, query: string) {
  const q = query.trim();
  if (!q || q.length < 2) return text;
  const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const regex = new RegExp(`(${escaped})`, "gi");
  const parts = text.split(regex);
  return parts.map((part, idx) =>
    regex.test(part) ? (
      <mark key={idx} className="rounded bg-[#7047FF]/35 px-1 text-[#F8FAFC]">
        {part}
      </mark>
    ) : (
      part
    )
  );
}

export function SearchClient({
  items,
  initialQuery,
  initialCategory = "all",
  initialEdition = "all",
}: SearchClientProps) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);
  const [edition, setEdition] = useState(initialEdition);
  const [onlyDownloads, setOnlyDownloads] = useState(false);

  const availableCategories = useMemo(() => {
    const map = new Map<string, string>();
    for (const item of items) map.set(item.primaryCategorySlug, item.primaryCategory);
    return [...map.entries()].sort((a, b) => a[1].localeCompare(b[1]));
  }, [items]);

  const availableEditions = useMemo(
    () => [...new Set(items.map((i) => i.gameEdition))].sort(),
    [items]
  );

  const filtered = useMemo(() => {
    const terms = query
      .toLowerCase()
      .trim()
      .split(/\s+/)
      .filter(Boolean);

    return items.filter((item) => {
      if (
        category !== "all" &&
        !item.categories.includes(category) &&
        item.primaryCategorySlug !== category
      ) {
        return false;
      }
      if (edition !== "all" && item.gameEdition !== edition) {
        return false;
      }
      if (onlyDownloads && item.downloadsCount === 0) {
        return false;
      }
      if (terms.length > 0) {
        return terms.every((term) => item.searchText.includes(term));
      }
      return true;
    });
  }, [items, query, category, edition, onlyDownloads]);

  const updateUrlQuery = (nextQ: string) => {
    setQuery(nextQ);
    const trimmed = nextQ.trim();
    router.replace(trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : "/search", {
      scroll: false,
    });
  };

  const resetFilters = () => {
    setQuery("");
    setCategory("all");
    setEdition("all");
    setOnlyDownloads(false);
    router.replace("/search", { scroll: false });
  };

  return (
    <div>
      <div className="rounded-[20px] border border-white/[0.08] bg-[#10101A]/90 p-5 sm:p-7">
        <label htmlFor="archive-search-input" className="block text-sm font-semibold text-[#F8FAFC]">
          Search all {items.length} preserved PES Unity releases, labels, and tutorials
        </label>

        <div className="relative mt-3">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-[#8E95B0]"
          />
          <input
            id="archive-search-input"
            type="search"
            value={query}
            onChange={(e) => updateUrlQuery(e.target.value)}
            placeholder="Try: stadium pack, sider, scoreboard, kitpack, Rean Tech, PES 2018..."
            className="h-12 w-full rounded-xl border border-white/[0.12] bg-[#090910] pr-11 pl-12 text-base text-[#F8FAFC] placeholder-[#8E95B0] transition-colors focus:border-[#7047FF] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => updateUrlQuery("")}
              aria-label="Clear search query"
              className="absolute top-1/2 right-3 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-[#8E95B0] hover:text-[#F8FAFC]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-[#8E95B0]">Suggestions:</span>
          {SUGGESTED_QUERIES.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => updateUrlQuery(tag)}
              className={`cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                query.toLowerCase() === tag.toLowerCase()
                  ? "border-[#7047FF] bg-[#7047FF] text-white"
                  : "border-white/[0.08] bg-[#161624] text-[#CBD5E1] hover:border-[#7047FF]/50 hover:text-[#F8FAFC]"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 border-t border-white/[0.08] pt-5 sm:grid-cols-3">
          <div>
            <label htmlFor="search-category" className="block text-xs font-semibold text-[#8E95B0]">
              Mod Category
            </label>
            <select
              id="search-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="mt-1.5 h-10 w-full rounded-xl border border-white/[0.1] bg-[#090910] px-3 text-sm text-[#F8FAFC]"
            >
              <option value="all">All Categories</option>
              {availableCategories.map(([slug, name]) => (
                <option key={slug} value={slug}>
                  {name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="search-edition" className="block text-xs font-semibold text-[#8E95B0]">
              Game Edition
            </label>
            <select
              id="search-edition"
              value={edition}
              onChange={(e) => setEdition(e.target.value)}
              className="mt-1.5 h-10 w-full rounded-xl border border-white/[0.1] bg-[#090910] px-3 text-sm text-[#F8FAFC]"
            >
              <option value="all">All Editions</option>
              {availableEditions.map((ed) => (
                <option key={ed} value={ed}>
                  {ed}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-end">
            <label className="flex h-10 w-full cursor-pointer items-center gap-2.5 rounded-xl border border-white/[0.1] bg-[#090910] px-3 text-sm text-[#F8FAFC]">
              <input
                type="checkbox"
                checked={onlyDownloads}
                onChange={(e) => setOnlyDownloads(e.target.checked)}
                className="h-4 w-4 accent-[#7047FF]"
              />
              <span>Has Download Links Only</span>
            </label>
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-2 text-sm text-[#CBD5E1]">
        <p aria-live="polite">
          Showing <strong className="text-[#F8FAFC]">{filtered.length}</strong> of {items.length}{" "}
          releases
          {query.trim() ? (
            <>
              {" "}
              for <strong className="text-[#A78BFA]">&ldquo;{query.trim()}&rdquo;</strong>
            </>
          ) : null}
        </p>
        {(query || category !== "all" || edition !== "all" || onlyDownloads) && (
          <button
            type="button"
            onClick={resetFilters}
            className="cursor-pointer text-xs font-semibold text-[#A78BFA] hover:underline"
          >
            Reset all filters
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div
          role="status"
          className="mt-8 rounded-[20px] border border-white/[0.08] bg-[#10101A] p-12 text-center"
        >
          <Search className="mx-auto h-10 w-10 text-[#A78BFA]" aria-hidden="true" />
          <h2 className="mt-3 font-display text-2xl font-bold text-[#F8FAFC]">
            No matching releases found
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#8E95B0]">
            Try searching a shorter keyword like &ldquo;stadium&rdquo;, &ldquo;kitpack&rdquo;, or
            &ldquo;sider&rdquo;, or clear your edition and category filters.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-6 inline-flex min-h-[44px] cursor-pointer items-center rounded-xl bg-[#7047FF] px-5 text-sm font-semibold text-white hover:bg-[#5B33E6]"
          >
            Browse All Releases
          </button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <article key={item.slug} className="saas-card group flex flex-col overflow-hidden">
              <Link
                href={`/posts/${item.slug}`}
                className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.08] bg-[#090910]"
              >
                <Image
                  src={item.featuredImage ?? "/images/fallback-pitch.svg"}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 rounded-full border border-white/[0.15] bg-[#090910]/85 px-2.5 py-0.5 text-[11px] font-semibold text-[#F8FAFC] backdrop-blur-sm">
                  {item.gameEdition}
                </span>
              </Link>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between text-xs">
                  <Link
                    href={`/category/${item.primaryCategorySlug}`}
                    className="rounded-full bg-[#7047FF]/12 px-2.5 py-0.5 font-semibold text-[#C4B5FD] ring-1 ring-[#7047FF]/30 hover:bg-[#7047FF] hover:text-white"
                  >
                    {item.primaryCategory}
                  </Link>
                  <span className="text-[#8E95B0]">{item.publishedAt.slice(0, 10)}</span>
                </div>

                <h3 className="mt-3 line-clamp-2 font-display text-lg font-bold leading-snug text-[#F8FAFC]">
                  <Link href={`/posts/${item.slug}`} className="hover:text-[#A78BFA]">
                    {highlightMatch(item.title, query)}
                  </Link>
                </h3>

                <p className="mt-2 line-clamp-2 flex-1 text-sm text-[#8E95B0]">
                  {highlightMatch(item.excerpt, query)}
                </p>

                {item.originalLabels.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {item.originalLabels.map((lbl) => (
                      <span
                        key={lbl}
                        className="rounded-full border border-white/[0.08] bg-[#090910] px-2.5 py-0.5 text-[11px] text-[#8E95B0]"
                      >
                        {lbl}
                      </span>
                    ))}
                  </div>
                )}

                <div className="mt-4 flex items-center justify-between border-t border-white/[0.08] pt-3.5 text-xs">
                  {item.downloadsCount > 0 ? (
                    <span className="inline-flex items-center gap-1.5 font-medium text-[#CBD5E1]">
                      <Download className="h-3.5 w-3.5 text-[#7047FF]" aria-hidden="true" />
                      {item.downloadsCount} {item.downloadsCount === 1 ? "Link" : "Links"}
                    </span>
                  ) : (
                    <span className="text-[#8E95B0]">{item.author}</span>
                  )}

                  <Link
                    href={`/posts/${item.slug}`}
                    className="inline-flex items-center gap-1 font-semibold text-[#A78BFA] hover:text-[#F8FAFC]"
                  >
                    <span>View Details</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

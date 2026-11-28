"use client";

import { Download, Search, X } from "lucide-react";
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
      <mark key={idx} className="rounded bg-[#D9232E]/30 px-0.5 text-[#F4F5F7]">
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

  const availableEditions = useMemo(() => {
    return [...new Set(items.map((i) => i.gameEdition))].sort();
  }, [items]);

  const filtered = useMemo(() => {
    const terms = query
      .toLowerCase()
      .trim()
      .split(/\s+/)
      .filter(Boolean);

    return items.filter((item) => {
      if (category !== "all" && !item.categories.includes(category) && item.primaryCategorySlug !== category) {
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
      <div className="rounded-[10px] border border-[#232732] bg-[#111318] p-5 sm:p-6">
        <label htmlFor="archive-search-input" className="block text-sm font-semibold text-[#F4F5F7]">
          Search all {items.length} preserved PES Unity releases, labels, and tutorials
        </label>

        <div className="relative mt-3">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3.5 h-5 w-5 -translate-y-1/2 text-[#848C9C]"
          />
          <input
            id="archive-search-input"
            type="search"
            value={query}
            onChange={(e) => updateUrlQuery(e.target.value)}
            placeholder="Try: stadium pack, sider, scoreboard, kitpack, Rean Tech, PES 2018..."
            className="h-12 w-full rounded-md border border-[#323846] bg-[#090A0C] pr-10 pl-11 text-base text-[#F4F5F7] placeholder-[#848C9C] focus:border-[#D9232E] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => updateUrlQuery("")}
              aria-label="Clear search query"
              className="absolute top-1/2 right-2.5 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded text-[#848C9C] hover:text-[#F4F5F7]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-[#848C9C]">Suggestions:</span>
          {SUGGESTED_QUERIES.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => updateUrlQuery(tag)}
              className={`cursor-pointer rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                query.toLowerCase() === tag.toLowerCase()
                  ? "border-[#D9232E] bg-[#D9232E] text-white"
                  : "border-[#232732] bg-[#171A21] text-[#B2B8C4] hover:border-[#323846] hover:text-[#F4F5F7]"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 border-t border-[#232732] pt-4 sm:grid-cols-3">
          <div>
            <label htmlFor="search-category" className="block text-xs font-semibold text-[#848C9C]">
              Mod Category
            </label>
            <select
              id="search-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="mt-1.5 h-10 w-full rounded-md border border-[#232732] bg-[#090A0C] px-3 text-sm text-[#F4F5F7]"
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
            <label htmlFor="search-edition" className="block text-xs font-semibold text-[#848C9C]">
              Game Edition
            </label>
            <select
              id="search-edition"
              value={edition}
              onChange={(e) => setEdition(e.target.value)}
              className="mt-1.5 h-10 w-full rounded-md border border-[#232732] bg-[#090A0C] px-3 text-sm text-[#F4F5F7]"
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
            <label className="flex h-10 w-full cursor-pointer items-center gap-2.5 rounded-md border border-[#232732] bg-[#090A0C] px-3 text-sm text-[#F4F5F7]">
              <input
                type="checkbox"
                checked={onlyDownloads}
                onChange={(e) => setOnlyDownloads(e.target.checked)}
                className="h-4 w-4 accent-[#D9232E]"
              />
              <span>Has Download Links Only</span>
            </label>
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-2 text-sm text-[#B2B8C4]">
        <p aria-live="polite">
          Showing <strong className="text-[#F4F5F7]">{filtered.length}</strong> of {items.length}{" "}
          releases
          {query.trim() ? (
            <>
              {" "}
              for <strong className="text-[#F87171]">&ldquo;{query.trim()}&rdquo;</strong>
            </>
          ) : null}
        </p>
        {(query || category !== "all" || edition !== "all" || onlyDownloads) && (
          <button
            type="button"
            onClick={resetFilters}
            className="cursor-pointer text-xs font-semibold text-[#F87171] hover:underline"
          >
            Reset all filters
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div
          role="status"
          className="mt-8 rounded-[10px] border border-[#232732] bg-[#111318] p-10 text-center"
        >
          <Search className="mx-auto h-10 w-10 text-[#848C9C]" aria-hidden="true" />
          <h2 className="mt-3 font-display text-2xl font-bold text-[#F4F5F7]">
            No matching releases found
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#B2B8C4]">
            Try searching a shorter keyword like &ldquo;stadium&rdquo;, &ldquo;kitpack&rdquo;, or
            &ldquo;sider&rdquo;, or clear your edition and category filters.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 inline-flex min-h-[42px] cursor-pointer items-center rounded-md bg-[#D9232E] px-5 text-sm font-semibold text-white hover:bg-[#B91C26]"
          >
            Browse All Releases
          </button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <article
              key={item.slug}
              className="group flex flex-col overflow-hidden rounded-lg border border-[#232732] bg-[#111318] transition-colors hover:border-[#323846] hover:bg-[#171A21]"
            >
              <Link
                href={`/posts/${item.slug}`}
                className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#232732] bg-[#090A0C]"
              >
                <Image
                  src={item.featuredImage ?? "/images/fallback-pitch.svg"}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span className="absolute top-3 left-3 rounded bg-[#090A0C]/90 px-2 py-0.5 text-[11px] font-bold text-[#F4F5F7] ring-1 ring-[#323846]">
                  {item.gameEdition}
                </span>
              </Link>
              <div className="flex flex-1 flex-col p-4">
                <div className="flex items-center justify-between text-xs">
                  <Link
                    href={`/category/${item.primaryCategorySlug}`}
                    className="font-semibold text-[#F87171] hover:underline"
                  >
                    {item.primaryCategory}
                  </Link>
                  <span className="text-[#848C9C]">{item.publishedAt.slice(0, 10)}</span>
                </div>
                <h3 className="mt-2 line-clamp-2 font-display text-xl font-bold leading-tight text-[#F4F5F7]">
                  <Link href={`/posts/${item.slug}`} className="hover:text-[#F87171]">
                    {highlightMatch(item.title, query)}
                  </Link>
                </h3>
                <p className="mt-2 line-clamp-2 flex-1 text-sm text-[#B2B8C4]">
                  {highlightMatch(item.excerpt, query)}
                </p>
                {item.originalLabels.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {item.originalLabels.map((lbl) => (
                      <span
                        key={lbl}
                        className="rounded border border-[#232732] bg-[#090A0C] px-2 py-0.5 text-[11px] text-[#848C9C]"
                      >
                        {lbl}
                      </span>
                    ))}
                  </div>
                )}
                <div className="mt-4 flex items-center justify-between border-t border-[#232732] pt-3 text-xs text-[#848C9C]">
                  <span>{item.author}</span>
                  {item.downloadsCount > 0 && (
                    <span className="inline-flex items-center gap-1 font-semibold text-[#F4F5F7]">
                      <Download className="h-3.5 w-3.5 text-[#D9232E]" aria-hidden="true" />
                      {item.downloadsCount} {item.downloadsCount === 1 ? "Link" : "Links"}
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

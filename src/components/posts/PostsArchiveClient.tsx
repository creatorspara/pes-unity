"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useMemo, useState } from "react";
import { PostGrid } from "@/components/articles/PostGrid";
import type { MigratedPost } from "@/types/content";

interface PostsArchiveClientProps {
  posts: MigratedPost[];
  pageSize?: number;
}

export function PostsArchiveClient({ posts, pageSize = 12 }: PostsArchiveClientProps) {
  const [edition, setEdition] = useState("all");
  const [category, setCategory] = useState("all");
  const [year, setYear] = useState("all");
  const [page, setPage] = useState(1);

  const editions = useMemo(() => [...new Set(posts.map((p) => p.gameEdition))].sort(), [posts]);
  const years = useMemo(
    () =>
      [...new Set(posts.map((p) => p.publishedAt.slice(0, 4)))].sort((a, b) =>
        b.localeCompare(a)
      ),
    [posts]
  );
  const categories = useMemo(() => {
    const map = new Map<string, string>();
    for (const p of posts) map.set(p.primaryCategorySlug, p.primaryCategory);
    return [...map.entries()].sort((a, b) => a[1].localeCompare(b[1]));
  }, [posts]);

  const filtered = useMemo(() => {
    return posts.filter((p) => {
      if (edition !== "all" && p.gameEdition !== edition) return false;
      if (
        category !== "all" &&
        !p.categories.includes(category as never) &&
        p.primaryCategorySlug !== category
      ) {
        return false;
      }
      if (year !== "all" && !p.publishedAt.startsWith(year)) return false;
      return true;
    });
  }, [posts, edition, category, year]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice((safePage - 1) * pageSize, safePage * pageSize);

  const handleFilterChange = (setter: (v: string) => void, val: string) => {
    setter(val);
    setPage(1);
  };

  return (
    <div>
      <div className="grid grid-cols-1 gap-3 rounded-[20px] border border-white/[0.08] bg-[#10101A]/90 p-5 sm:grid-cols-3">
        <div>
          <label htmlFor="archive-edition" className="block text-xs font-semibold text-[#8E95B0]">
            Edition
          </label>
          <select
            id="archive-edition"
            value={edition}
            onChange={(e) => handleFilterChange(setEdition, e.target.value)}
            className="mt-1.5 h-10 w-full rounded-xl border border-white/[0.1] bg-[#090910] px-3 text-sm text-[#F8FAFC]"
          >
            <option value="all">All Editions ({posts.length})</option>
            {editions.map((ed) => (
              <option key={ed} value={ed}>
                {ed}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="archive-category" className="block text-xs font-semibold text-[#8E95B0]">
            Category
          </label>
          <select
            id="archive-category"
            value={category}
            onChange={(e) => handleFilterChange(setCategory, e.target.value)}
            className="mt-1.5 h-10 w-full rounded-xl border border-white/[0.1] bg-[#090910] px-3 text-sm text-[#F8FAFC]"
          >
            <option value="all">All Categories</option>
            {categories.map(([slug, name]) => (
              <option key={slug} value={slug}>
                {name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="archive-year" className="block text-xs font-semibold text-[#8E95B0]">
            Release Year
          </label>
          <select
            id="archive-year"
            value={year}
            onChange={(e) => handleFilterChange(setYear, e.target.value)}
            className="mt-1.5 h-10 w-full rounded-xl border border-white/[0.1] bg-[#090910] px-3 text-sm text-[#F8FAFC]"
          >
            <option value="all">All Years (2020–2023)</option>
            {years.map((yr) => (
              <option key={yr} value={yr}>
                {yr}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between text-xs text-[#8E95B0]">
        <span>
          Showing {paginated.length} of {filtered.length} releases (Page {safePage} of {totalPages})
        </span>
        {(edition !== "all" || category !== "all" || year !== "all") && (
          <button
            type="button"
            onClick={() => {
              setEdition("all");
              setCategory("all");
              setYear("all");
              setPage(1);
            }}
            className="cursor-pointer font-semibold text-[#A78BFA] hover:underline"
          >
            Reset Filters
          </button>
        )}
      </div>

      {paginated.length === 0 ? (
        <div className="mt-8 rounded-[20px] border border-white/[0.08] bg-[#10101A] p-10 text-center">
          <p className="text-base font-semibold text-[#F8FAFC]">No releases match these criteria.</p>
        </div>
      ) : (
        <div className="mt-6">
          <PostGrid posts={paginated} />
        </div>
      )}

      {totalPages > 1 && (
        <nav aria-label="Archive pagination" className="mt-10 flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-1 rounded-xl border border-white/[0.1] bg-[#10101A] px-3.5 text-sm font-semibold text-[#F8FAFC] transition-colors hover:border-[#7047FF]/60 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            <span>Previous</span>
          </button>

          {Array.from({ length: totalPages }).map((_, idx) => {
            const num = idx + 1;
            const active = num === safePage;
            return (
              <button
                key={num}
                type="button"
                onClick={() => setPage(num)}
                aria-current={active ? "page" : undefined}
                className={`min-h-[40px] min-w-[40px] cursor-pointer rounded-xl border px-3 text-sm font-semibold transition-colors ${
                  active
                    ? "border-[#7047FF] bg-[#7047FF] text-white shadow-[0_0_16px_rgba(112,71,255,0.45)]"
                    : "border-white/[0.1] bg-[#10101A] text-[#CBD5E1] hover:border-[#7047FF]/50 hover:text-[#F8FAFC]"
                }`}
              >
                {num}
              </button>
            );
          })}

          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-1 rounded-xl border border-white/[0.1] bg-[#10101A] px-3.5 text-sm font-semibold text-[#F8FAFC] transition-colors hover:border-[#7047FF]/60 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <span>Next</span>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </nav>
      )}
    </div>
  );
}

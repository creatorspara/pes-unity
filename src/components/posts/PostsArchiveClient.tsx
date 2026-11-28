"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useMemo, useState } from "react";
import { PostCard } from "@/components/articles/PostCard";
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
    () => [...new Set(posts.map((p) => p.publishedAt.slice(0, 4)))].sort((a, b) => b.localeCompare(a)),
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
      if (category !== "all" && !p.categories.includes(category as never) && p.primaryCategorySlug !== category) {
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
      <div className="grid grid-cols-1 gap-3 rounded-[10px] border border-[#232732] bg-[#111318] p-4 sm:grid-cols-3">
        <div>
          <label htmlFor="archive-edition" className="block text-xs font-semibold text-[#848C9C]">
            Edition
          </label>
          <select
            id="archive-edition"
            value={edition}
            onChange={(e) => handleFilterChange(setEdition, e.target.value)}
            className="mt-1 h-10 w-full rounded-md border border-[#232732] bg-[#090A0C] px-3 text-sm text-[#F4F5F7]"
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
          <label htmlFor="archive-category" className="block text-xs font-semibold text-[#848C9C]">
            Category
          </label>
          <select
            id="archive-category"
            value={category}
            onChange={(e) => handleFilterChange(setCategory, e.target.value)}
            className="mt-1 h-10 w-full rounded-md border border-[#232732] bg-[#090A0C] px-3 text-sm text-[#F4F5F7]"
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
          <label htmlFor="archive-year" className="block text-xs font-semibold text-[#848C9C]">
            Release Year
          </label>
          <select
            id="archive-year"
            value={year}
            onChange={(e) => handleFilterChange(setYear, e.target.value)}
            className="mt-1 h-10 w-full rounded-md border border-[#232732] bg-[#090A0C] px-3 text-sm text-[#F4F5F7]"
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

      <div className="mt-4 flex items-center justify-between text-xs text-[#848C9C]">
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
            className="cursor-pointer font-semibold text-[#F87171] hover:underline"
          >
            Reset Filters
          </button>
        )}
      </div>

      {paginated.length === 0 ? (
        <div className="mt-8 rounded-lg border border-[#232732] bg-[#111318] p-10 text-center">
          <p className="text-base font-semibold text-[#F4F5F7]">No releases match these criteria.</p>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {paginated.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <nav aria-label="Archive pagination" className="mt-10 flex items-center justify-center gap-2">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-1 rounded-md border border-[#232732] bg-[#111318] px-3 text-sm font-semibold text-[#F4F5F7] disabled:cursor-not-allowed disabled:opacity-40"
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
                className={`min-h-[40px] min-w-[40px] cursor-pointer rounded-md border px-3 text-sm font-semibold transition-colors ${
                  active
                    ? "border-[#D9232E] bg-[#D9232E] text-white"
                    : "border-[#232732] bg-[#111318] text-[#B2B8C4] hover:border-[#323846] hover:text-[#F4F5F7]"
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
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-1 rounded-md border border-[#232732] bg-[#111318] px-3 text-sm font-semibold text-[#F4F5F7] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <span>Next</span>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </nav>
      )}
    </div>
  );
}

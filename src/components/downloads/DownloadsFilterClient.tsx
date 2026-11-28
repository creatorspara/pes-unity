"use client";

import { ExternalLink, Filter, KeyRound, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { MigratedPost } from "@/types/content";

interface DownloadsFilterClientProps {
  posts: MigratedPost[];
}

export function DownloadsFilterClient({ posts }: DownloadsFilterClientProps) {
  const [search, setSearch] = useState("");
  const [edition, setEdition] = useState("all");
  const [category, setCategory] = useState("all");

  const editions = useMemo(
    () => [...new Set(posts.map((p) => p.gameEdition))].sort(),
    [posts]
  );

  const categories = useMemo(() => {
    const map = new Map<string, string>();
    for (const p of posts) map.set(p.primaryCategorySlug, p.primaryCategory);
    return [...map.entries()].sort((a, b) => a[1].localeCompare(b[1]));
  }, [posts]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return posts.filter((p) => {
      if (edition !== "all" && p.gameEdition !== edition) return false;
      if (category !== "all" && p.primaryCategorySlug !== category) return false;
      if (q) {
        const hay = `${p.title} ${p.primaryCategory} ${p.gameEdition} ${p.downloads
          .map((d) => `${d.provider} ${d.label}`)
          .join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [posts, search, edition, category]);

  return (
    <div>
      <div className="rounded-[10px] border border-[#232732] bg-[#111318] p-4 sm:p-5">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          <div className="relative md:col-span-6">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#848C9C]"
            />
            <input
              type="search"
              aria-label="Filter downloads by mod or provider"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter downloads by title, MediaFire, Drive, Sider..."
              className="h-10 w-full rounded-md border border-[#232732] bg-[#090A0C] pr-3 pl-9 text-sm text-[#F4F5F7] placeholder-[#848C9C]"
            />
          </div>

          <div className="md:col-span-3">
            <select
              aria-label="Filter by game edition"
              value={edition}
              onChange={(e) => setEdition(e.target.value)}
              className="h-10 w-full rounded-md border border-[#232732] bg-[#090A0C] px-3 text-sm text-[#F4F5F7]"
            >
              <option value="all">All Game Editions</option>
              {editions.map((ed) => (
                <option key={ed} value={ed}>
                  {ed}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <select
              aria-label="Filter by mod category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="h-10 w-full rounded-md border border-[#232732] bg-[#090A0C] px-3 text-sm text-[#F4F5F7]"
            >
              <option value="all">All Categories</option>
              {categories.map(([slug, name]) => (
                <option key={slug} value={slug}>
                  {name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between text-xs text-[#848C9C]">
          <span className="inline-flex items-center gap-1.5">
            <Filter className="h-3.5 w-3.5 text-[#F87171]" aria-hidden="true" />
            Showing {filtered.length} downloadable releases with verified original URLs
          </span>
          {(search || edition !== "all" || category !== "all") && (
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setEdition("all");
                setCategory("all");
              }}
              className="cursor-pointer font-semibold text-[#F87171] hover:underline"
            >
              Clear filters
            </button>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-8 rounded-lg border border-[#232732] bg-[#111318] p-10 text-center">
          <p className="text-base font-semibold text-[#F4F5F7]">No downloads match these filters.</p>
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setEdition("all");
              setCategory("all");
            }}
            className="mt-4 cursor-pointer rounded-md bg-[#D9232E] px-4 py-2 text-sm font-semibold text-white"
          >
            Show All Downloads
          </button>
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          {filtered.map((post) => (
            <article
              key={post.slug}
              className="flex flex-col gap-4 rounded-lg border border-[#232732] bg-[#111318] p-4 transition-colors hover:border-[#323846] sm:flex-row sm:items-center sm:p-5"
            >
              <Link
                href={`/posts/${post.slug}`}
                className="relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-md border border-[#232732] bg-[#090A0C] sm:h-28 sm:w-44"
              >
                <Image
                  src={post.featuredImage?.localPath ?? "/images/fallback-pitch.svg"}
                  alt={post.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 176px"
                  className="object-cover"
                />
              </Link>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="rounded bg-[#D9232E] px-2 py-0.5 font-bold text-white">
                    {post.gameEdition}
                  </span>
                  <Link
                    href={`/category/${post.primaryCategorySlug}`}
                    className="font-semibold text-[#F87171] hover:underline"
                  >
                    {post.primaryCategory}
                  </Link>
                  <span className="text-[#848C9C]">• {post.publishedAt.slice(0, 10)}</span>
                  {post.passwords.length > 0 && (
                    <span className="inline-flex items-center gap-1 rounded border border-[#323846] bg-[#171A21] px-2 py-0.5 font-mono text-[11px] text-[#F59E0B]">
                      <KeyRound className="h-3 w-3" aria-hidden="true" />
                      PW: {post.passwords[0]}
                    </span>
                  )}
                </div>

                <h2 className="mt-1.5 font-display text-xl font-bold text-[#F4F5F7]">
                  <Link href={`/posts/${post.slug}`} className="hover:text-[#F87171]">
                    {post.title}
                  </Link>
                </h2>

                <p className="mt-1 line-clamp-2 text-sm text-[#B2B8C4]">{post.excerpt}</p>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {post.downloads.slice(0, 3).map((dl, idx) => (
                    <a
                      key={`${dl.url}-${idx}`}
                      href={dl.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-[#323846] bg-[#171A21] px-3 py-1.5 text-xs font-semibold text-[#F4F5F7] transition-colors hover:border-[#D9232E] hover:bg-[#1F242E]"
                    >
                      <span>{dl.provider}</span>
                      <ExternalLink className="h-3.5 w-3.5 text-[#F87171]" aria-hidden="true" />
                    </a>
                  ))}
                  <Link
                    href={`/posts/${post.slug}`}
                    className="inline-flex min-h-[36px] items-center rounded-md px-3 py-1.5 text-xs font-semibold text-[#B2B8C4] hover:text-[#F4F5F7]"
                  >
                    Install Guide &amp; Details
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

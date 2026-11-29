"use client";

import { ArrowUpRight, ExternalLink, Filter, KeyRound, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { resolveDownloadVariant } from "@/components/downloads/DownloadButton";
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
      <div className="rounded-[20px] border border-white/[0.08] bg-[#10101A]/90 p-5 sm:p-6">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
          <div className="relative md:col-span-6">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#8E95B0]"
            />
            <input
              type="search"
              aria-label="Filter downloads by mod or provider"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter downloads by title, MediaFire, Drive, Sider..."
              className="h-11 w-full rounded-xl border border-white/[0.1] bg-[#090910] pr-3 pl-10 text-sm text-[#F8FAFC] placeholder-[#8E95B0] focus:border-[#7047FF] focus:outline-none"
            />
          </div>

          <div className="md:col-span-3">
            <select
              aria-label="Filter by game edition"
              value={edition}
              onChange={(e) => setEdition(e.target.value)}
              className="h-11 w-full rounded-xl border border-white/[0.1] bg-[#090910] px-3 text-sm text-[#F8FAFC]"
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
              className="h-11 w-full rounded-xl border border-white/[0.1] bg-[#090910] px-3 text-sm text-[#F8FAFC]"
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

        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#8E95B0]">
          <span className="inline-flex items-center gap-1.5">
            <Filter className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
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
              className="cursor-pointer font-semibold text-[#A78BFA] hover:underline"
            >
              Clear filters
            </button>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-8 rounded-[20px] border border-white/[0.08] bg-[#10101A] p-10 text-center">
          <p className="text-base font-semibold text-[#F8FAFC]">No downloads match these filters.</p>
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setEdition("all");
              setCategory("all");
            }}
            className="mt-4 cursor-pointer rounded-xl bg-[#7047FF] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#5B33E6]"
          >
            Show All Downloads
          </button>
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          {filtered.map((post) => (
            <article
              key={post.slug}
              className="saas-card flex flex-col gap-5 p-4 sm:flex-row sm:items-center sm:p-5"
            >
              <Link
                href={`/posts/${post.slug}`}
                className="relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-xl border border-white/[0.08] bg-[#090910] sm:h-32 sm:w-52"
              >
                <Image
                  src={post.featuredImage?.localPath ?? "/images/fallback-pitch.svg"}
                  alt={post.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 208px"
                  className="object-cover transition-transform duration-300 hover:scale-105"
                />
              </Link>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="rounded-full bg-[#7047FF] px-2.5 py-0.5 font-semibold text-white">
                    {post.gameEdition}
                  </span>
                  <Link
                    href={`/category/${post.primaryCategorySlug}`}
                    className="rounded-full bg-[#7047FF]/12 px-2.5 py-0.5 font-semibold text-[#C4B5FD] ring-1 ring-[#7047FF]/30 hover:bg-[#7047FF] hover:text-white"
                  >
                    {post.primaryCategory}
                  </Link>
                  <span className="text-[#8E95B0]">{post.publishedAt.slice(0, 10)}</span>
                  {post.passwords.length > 0 && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#F59E0B]/30 bg-[#161624] px-2.5 py-0.5 font-mono text-[11px] text-[#F59E0B]">
                      <KeyRound className="h-3 w-3" aria-hidden="true" />
                      PW: {post.passwords[0]}
                    </span>
                  )}
                </div>

                <h2 className="mt-2 font-display text-xl font-bold text-[#F8FAFC]">
                  <Link href={`/posts/${post.slug}`} className="hover:text-[#A78BFA]">
                    {post.title}
                  </Link>
                </h2>

                <p className="mt-1 line-clamp-2 text-sm text-[#8E95B0]">{post.excerpt}</p>

                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  {post.downloads.slice(0, 3).map((dl, idx) => {
                    const { variant, displayTitle } = resolveDownloadVariant(dl, idx === 0);
                    return (
                      <a
                        key={`${dl.url}-${idx}`}
                        href={dl.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={
                          variant === "primary"
                            ? "inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#7047FF] px-3.5 py-1.5 text-xs font-semibold text-white shadow-[0_0_18px_rgba(112,71,255,0.4)] transition-colors hover:bg-[#5B33E6]"
                            : "inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-white/[0.14] bg-[#161624] px-3.5 py-1.5 text-xs font-semibold text-[#F8FAFC] transition-colors hover:border-[#7047FF]/60 hover:bg-[#1E1E32]"
                        }
                      >
                        <span>{displayTitle}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    );
                  })}

                  <Link
                    href={`/posts/${post.slug}`}
                    className="inline-flex min-h-[38px] items-center gap-1 rounded-xl border border-white/[0.08] px-3.5 py-1.5 text-xs font-semibold text-[#CBD5E1] transition-colors hover:border-[#7047FF]/50 hover:text-[#F8FAFC]"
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

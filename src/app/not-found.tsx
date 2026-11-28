import { ArrowLeft, Search } from "lucide-react";
import Link from "next/link";
import { getAllPosts } from "@/lib/content";

export default function NotFound() {
  const recentPosts = getAllPosts().slice(0, 4);

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-24">
      <div className="rounded-[10px] border border-[#232732] bg-[#111318] p-8 text-center sm:p-12">
        <span className="inline-block rounded bg-[#D9232E] px-3 py-1 font-mono text-xs font-bold text-white">
          404 • PAGE NOT FOUND
        </span>
        <h1 className="mt-4 font-display text-4xl font-extrabold text-[#F4F5F7] sm:text-5xl">
          Offside — This Release Cannot Be Found
        </h1>
        <p className="mx-auto mt-3 max-w-lg text-base text-[#B2B8C4]">
          The URL you requested does not match an active release or category on PES Unity. Search
          our migrated archive or jump back to recent releases.
        </p>

        <form action="/search" method="GET" className="mx-auto mt-6 flex max-w-md gap-2">
          <label htmlFor="not-found-search" className="sr-only">
            Search PES Unity
          </label>
          <div className="relative flex-1">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#848C9C]"
            />
            <input
              id="not-found-search"
              name="q"
              type="search"
              placeholder="Search mods, tools, stadiums..."
              className="h-11 w-full rounded-md border border-[#323846] bg-[#090A0C] pr-3 pl-9 text-sm text-[#F4F5F7] placeholder-[#848C9C]"
            />
          </div>
          <button
            type="submit"
            className="h-11 cursor-pointer rounded-md bg-[#D9232E] px-5 text-sm font-semibold text-white hover:bg-[#B91C26]"
          >
            Search
          </button>
        </form>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-[#323846] bg-[#171A21] px-4 text-sm font-semibold text-[#F4F5F7] hover:border-[#D9232E]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Homepage</span>
          </Link>
          <Link
            href="/downloads"
            className="inline-flex min-h-[42px] items-center rounded-md border border-[#323846] bg-[#171A21] px-4 text-sm font-semibold text-[#F4F5F7] hover:border-[#D9232E]"
          >
            Browse All Downloads
          </Link>
        </div>
      </div>

      {recentPosts.length > 0 && (
        <div className="mt-10">
          <h2 className="font-display text-xl font-bold text-[#F4F5F7]">Recent Releases</h2>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {recentPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/posts/${post.slug}`}
                className="rounded-lg border border-[#232732] bg-[#111318] p-4 transition-colors hover:border-[#323846] hover:bg-[#171A21]"
              >
                <span className="text-xs font-semibold text-[#F87171]">
                  {post.gameEdition} • {post.primaryCategory}
                </span>
                <p className="mt-1 font-display text-lg font-bold text-[#F4F5F7]">{post.title}</p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

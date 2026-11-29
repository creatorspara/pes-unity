import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { SearchBar } from "@/components/search/SearchBar";
import { getAllPosts } from "@/lib/content";

export default function NotFound() {
  const recentPosts = getAllPosts().slice(0, 4);

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-24">
      <div className="rounded-[20px] border border-[#7957FF]/35 bg-[#141824]/95 p-8 text-center shadow-[0_20px_60px_-24px_rgba(121,87,255,0.4)] sm:p-12">
        <span className="inline-block rounded-full bg-[#7957FF] px-3.5 py-1 font-mono text-xs font-bold text-white">
          404 • PAGE NOT FOUND
        </span>
        <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-[#F8FAFC] sm:text-5xl">
          Offside — This Release Cannot Be Found
        </h1>
        <p className="mx-auto mt-3 max-w-lg text-base text-[#CBD5E1]">
          The URL you requested does not match an active release or category on PES Unity. Search
          our migrated archive or jump back to downloads.
        </p>

        <div className="mx-auto mt-6 max-w-md">
          <SearchBar />
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/[0.12] bg-[#1B2030] px-5 text-sm font-semibold text-[#F8FAFC] hover:border-[#7957FF]"
          >
            <ArrowLeft className="h-4 w-4 text-[#A78BFA]" aria-hidden="true" />
            <span>Back to Homepage</span>
          </Link>
          <Link
            href="/downloads"
            className="inline-flex min-h-[44px] items-center rounded-xl bg-[#7957FF] px-5 text-sm font-semibold text-white hover:bg-[#6442EB]"
          >
            Explore All Downloads
          </Link>
        </div>
      </div>

      {recentPosts.length > 0 && (
        <div className="mt-10">
          <h2 className="font-display text-xl font-bold text-[#F8FAFC]">Recent Releases</h2>
          <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {recentPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/posts/${post.slug}`}
                className="saas-card p-4"
              >
                <span className="text-xs font-semibold text-[#A78BFA]">
                  {post.gameEdition} • {post.primaryCategory}
                </span>
                <p className="mt-1 font-display text-lg font-bold text-[#F8FAFC]">{post.title}</p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

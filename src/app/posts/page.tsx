import type { Metadata } from "next";
import { PostsArchiveClient } from "@/components/posts/PostsArchiveClient";
import { getAllPosts } from "@/lib/content";

export const metadata: Metadata = {
  title: "All Releases & Latest Posts",
  description:
    "Browse the complete chronological archive of PES Unity patches, stadium servers, tools, kits, facepacks, scoreboards, and tutorials.",
  alternates: {
    canonical: "/posts",
  },
};

export default function PostsIndexPage() {
  const posts = getAllPosts();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="mb-8 rounded-[20px] border border-white/[0.08] bg-[#141824]/90 p-6 sm:p-8">
        <span className="inline-block rounded-full border border-[#7957FF]/35 bg-[#7957FF]/12 px-3 py-1 text-xs font-semibold text-[#C4B5FD]">
          Complete Mod Archive
        </span>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
          Latest Releases &amp; Archive
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#CBD5E1] sm:text-base">
          Every unique release preserved from PES Unity (2020–2023), organized by game edition,
          category, and release year.
        </p>
      </header>

      <PostsArchiveClient posts={posts} pageSize={12} />
    </div>
  );
}

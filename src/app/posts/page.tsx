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
      <header className="mb-8 border-b border-[#232732] pb-6">
        <h1 className="font-display text-3xl font-extrabold text-[#F4F5F7] sm:text-4xl">
          Latest Releases &amp; Complete Archive
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#B2B8C4] sm:text-base">
          Every unique post migrated from PES Unity (2020–2023), organized by game edition,
          category, and release year.
        </p>
      </header>

      <PostsArchiveClient posts={posts} pageSize={12} />
    </div>
  );
}

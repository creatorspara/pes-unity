import { BookOpen } from "lucide-react";
import type { Metadata } from "next";
import { PostCard } from "@/components/articles/PostCard";
import { getAllPosts, getTutorialPosts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Tutorials & Installation Guides",
  description:
    "Learn how to install CPK mods with Sider, set up Stadium Server packs, and build custom tifos for PES 2017 and PES modding.",
  alternates: {
    canonical: "/tutorials",
  },
};

export default function TutorialsPage() {
  const tutorials = getTutorialPosts();
  const guidePosts = getAllPosts()
    .filter(
      (p) =>
        !tutorials.some((t) => t.slug === p.slug) &&
        (p.embeds.length > 0 || p.cleanHtml.toLowerCase().includes("how to install"))
    )
    .slice(0, 6);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="mb-8 border-b border-[#232732] pb-6">
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#F87171]">
          <BookOpen className="h-4 w-4" aria-hidden="true" />
          <span>Modding Documentation</span>
        </div>
        <h1 className="mt-1 font-display text-3xl font-extrabold text-[#F4F5F7] sm:text-4xl">
          Tutorials &amp; Installation Guides
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#B2B8C4] sm:text-base">
          Video walkthroughs and step-by-step setup instructions for Sider, Stadium Server, DP
          File List generation, and tifo creation.
        </p>
      </header>

      <section aria-labelledby="core-tutorials-heading">
        <h2 id="core-tutorials-heading" className="mb-5 font-display text-2xl font-bold text-[#F4F5F7]">
          Dedicated Tutorials ({tutorials.length})
        </h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {tutorials.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </section>

      {guidePosts.length > 0 && (
        <section aria-labelledby="setup-guides-heading" className="mt-14">
          <h2 id="setup-guides-heading" className="mb-2 font-display text-2xl font-bold text-[#F4F5F7]">
            Releases Featuring Video Previews &amp; Install Walkthroughs
          </h2>
          <p className="mb-6 text-sm text-[#B2B8C4]">
            Additional PES Unity releases containing detailed setup guides or YouTube previews.
          </p>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {guidePosts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

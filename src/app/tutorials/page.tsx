import { ArrowRight, BookOpen, PlayCircle } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { PostGrid } from "@/components/articles/PostGrid";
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
      <header className="mb-8 rounded-[20px] border border-white/[0.08] bg-[#141824]/90 p-6 sm:p-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#7957FF]/35 bg-[#7957FF]/12 px-3 py-1 text-xs font-semibold text-[#C4B5FD]">
          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Modding Documentation</span>
        </div>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
          Tutorials &amp; Installation Guides
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#CBD5E1] sm:text-base">
          Video walkthroughs and step-by-step setup instructions for Sider, Stadium Server, DP
          File List generation, and tifo creation.
        </p>
      </header>

      {tutorials.length > 0 ? (
        <section aria-labelledby="core-tutorials-heading">
          <h2 id="core-tutorials-heading" className="mb-5 font-display text-2xl font-bold text-[#F8FAFC]">
            Dedicated Tutorials ({tutorials.length})
          </h2>
          <PostGrid posts={tutorials} />
        </section>
      ) : (
        <section
          aria-labelledby="core-tutorials-heading"
          className="rounded-[20px] border border-white/[0.08] bg-[#141824]/90 p-7 sm:p-8"
        >
          <h2 id="core-tutorials-heading" className="font-display text-xl font-bold text-[#F8FAFC]">
            Dedicated Tutorials Coming Soon
          </h2>
          <p className="mt-2 max-w-xl text-sm text-[#CBD5E1]">
            Step-by-step installation walkthroughs for Sider, Stadium Server, and modding tools
            will be published here alongside upcoming mod releases.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/posts/pes-unity-is-back"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-[#7957FF] px-4 text-xs font-semibold text-white hover:bg-[#6442EB]"
            >
              <PlayCircle className="h-4 w-4" aria-hidden="true" />
              <span>Watch &ldquo;We Are Back&rdquo; Video</span>
            </Link>
            <Link
              href="/posts"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-white/[0.12] bg-[#1B2030] px-4 text-xs font-semibold text-[#F8FAFC] hover:border-[#7957FF]/60"
            >
              <span>All Releases</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
            </Link>
          </div>
        </section>
      )}

      {guidePosts.length > 0 && (
        <section aria-labelledby="setup-guides-heading" className="mt-16">
          <h2 id="setup-guides-heading" className="mb-2 font-display text-2xl font-bold text-[#F8FAFC]">
            Featured Video Previews &amp; Guides
          </h2>
          <p className="mb-6 text-sm text-[#8E95B0]">
            PES Unity releases featuring embedded YouTube previews or installation notes.
          </p>
          <PostGrid posts={guidePosts} />
        </section>
      )}
    </div>
  );
}

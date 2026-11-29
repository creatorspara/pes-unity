import { ArrowRight, Download, PlayCircle } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { DownloadsFilterClient } from "@/components/downloads/DownloadsFilterClient";
import { getDownloadPosts } from "@/lib/content";

export const metadata: Metadata = {
  title: "All Downloads Library",
  description:
    "Direct index of all downloadable PES Unity patches, stadium packs, Sider tools, kitpacks, facepacks, and scoreboards with structured links and installation guides.",
  alternates: {
    canonical: "/downloads",
  },
};

export default function DownloadsPage() {
  const downloadPosts = getDownloadPosts();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="mb-8 rounded-[20px] border border-[#7957FF]/35 bg-[#141824]/90 p-6 sm:p-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#7957FF]/35 bg-[#7957FF]/12 px-3 py-1 text-xs font-semibold text-[#C4B5FD]">
          <Download className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Release Downloads Hub</span>
        </div>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
          All Mod Downloads
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#CBD5E1] sm:text-base">
          {downloadPosts.length > 0
            ? `Browse ${downloadPosts.length} downloadable releases with original provider buttons, compatibility notes, and extracted archive passwords.`
            : "PES Unity has just relaunched. New verified mod releases, stadium packs, kits, and Sider tools will appear here soon."}
        </p>
      </header>

      {downloadPosts.length > 0 ? (
        <DownloadsFilterClient posts={downloadPosts} />
      ) : (
        <section
          aria-labelledby="downloads-empty-heading"
          className="rounded-[20px] border border-white/[0.08] bg-[#141824]/90 p-8 text-center sm:p-12"
        >
          <h2
            id="downloads-empty-heading"
            className="font-display text-2xl font-bold text-[#F8FAFC]"
          >
            New Releases Are On The Way
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
            All legacy posts have been cleared for our fresh restart. Watch our official return
            video and stay tuned for the first batch of new PES Unity downloads.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/posts/pes-unity-is-back"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#7957FF] px-5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(121,87,255,0.4)] transition-all hover:bg-[#6442EB]"
            >
              <PlayCircle className="h-4 w-4" aria-hidden="true" />
              <span>Watch &ldquo;We Are Back&rdquo; Video</span>
            </Link>
            <Link
              href="/posts"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/[0.12] bg-[#1B2030] px-5 text-sm font-semibold text-[#F8FAFC] transition-colors hover:border-[#7957FF]/60"
            >
              <span>Browse Releases</span>
              <ArrowRight className="h-4 w-4 text-[#A78BFA]" aria-hidden="true" />
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}

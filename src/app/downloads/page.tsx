import { Download } from "lucide-react";
import type { Metadata } from "next";
import { DownloadsFilterClient } from "@/components/downloads/DownloadsFilterClient";
import { getDownloadPosts } from "@/lib/content";

export const metadata: Metadata = {
  title: "All Downloads Library",
  description:
    "Direct index of all downloadable PES Unity patches, stadium packs, Sider tools, kitpacks, facepacks, and scoreboards with preserved external mirrors and archive passwords.",
  alternates: {
    canonical: "/downloads",
  },
};

export default function DownloadsPage() {
  const downloadPosts = getDownloadPosts();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="mb-8 border-b border-[#232732] pb-6">
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#F87171]">
          <Download className="h-4 w-4" aria-hidden="true" />
          <span>Verified Original Mirror Index</span>
        </div>
        <h1 className="mt-1 font-display text-3xl font-extrabold text-[#F4F5F7] sm:text-4xl">
          All Mod Downloads
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#B2B8C4] sm:text-base">
          Browse {downloadPosts.length} downloadable releases with original provider links,
          compatibility notes, and extracted archive passwords.
        </p>
      </header>

      <DownloadsFilterClient posts={downloadPosts} />
    </div>
  );
}

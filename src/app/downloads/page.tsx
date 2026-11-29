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
      <header className="mb-8 rounded-[20px] border border-[#7047FF]/35 bg-[#10101A]/90 p-6 sm:p-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#7047FF]/35 bg-[#7047FF]/12 px-3 py-1 text-xs font-semibold text-[#C4B5FD]">
          <Download className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Verified Original Mirror Index</span>
        </div>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
          All Mod Downloads
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#CBD5E1] sm:text-base">
          Browse {downloadPosts.length} downloadable releases with original provider buttons,
          compatibility notes, and extracted archive passwords.
        </p>
      </header>

      <DownloadsFilterClient posts={downloadPosts} />
    </div>
  );
}

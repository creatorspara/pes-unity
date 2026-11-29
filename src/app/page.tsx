import { ArrowRight, Clock, Download, Flame, Layers, Sparkles } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { PostGrid } from "@/components/articles/PostGrid";
import { CategoryCard } from "@/components/categories/CategoryCard";
import { FeaturedDownload } from "@/components/downloads/FeaturedDownload";
import { HeroSection } from "@/components/homepage/HeroSection";
import { SearchBar } from "@/components/search/SearchBar";
import {
  getAllCategorySummaries,
  getAllPosts,
  getDownloadPosts,
  getFeaturedDownloadPosts,
  getMigrationReport,
  getPopularPosts,
  getRecentlyUpdatedPosts,
} from "@/lib/content";
import { getSiteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "PES Unity — Football Gaming Community & Mod Platform",
  description:
    "Your Football. Your Game. Your Experience. Download verified stadium packs, Sider tools, kitpacks, facepacks, scoreboards, and tutorials for PES 2017, PES 2018, PES 2020, PES 2021, and eFootball.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  const allPosts = getAllPosts();
  const downloadPosts = getDownloadPosts();
  const featuredDownloads = getFeaturedDownloadPosts(4);
  const latestReleases = allPosts.slice(0, 6);
  const popularDownloads = getPopularPosts(6);
  const recentlyUpdated = getRecentlyUpdatedPosts(6);
  const categories = getAllCategorySummaries().filter(
    (c) => c.kind === "normalized" || c.kind === "edition"
  );
  const report = getMigrationReport();
  const totalPreservedLinks = report?.totalPreservedDownloadLinks ?? downloadPosts.length;

  const siteUrl = getSiteUrl();
  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "PES Unity",
    url: siteUrl,
    description:
      "Independent football gaming community and mod download platform for PES 2017, PES 2018, PES 2020, PES 2021, and eFootball.",
    potentialAction: {
      "@type": "SearchAction",
      target: `${siteUrl}/search?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        {/* Hero */}
        <div className="animate-fade-up">
          <HeroSection
            totalReleases={allPosts.length}
            totalDownloads={downloadPosts.length}
            totalLinks={totalPreservedLinks}
          />
        </div>

        {/* Featured Downloads */}
        <section aria-labelledby="featured-downloads-heading" className="mt-16">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="brand-kicker inline-flex items-center gap-2">
                <span className="text-[#7957FF]">/</span>
                <Sparkles className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
                <span>Highlighted Releases</span>
              </div>
              <h2
                id="featured-downloads-heading"
                className="mt-1 font-display text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl"
              >
                Featured Downloads
              </h2>
            </div>
            <Link
              href="/downloads"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.1] bg-[#141824] px-4 py-2 text-xs font-semibold text-[#CBD5E1] transition-colors hover:border-[#7957FF]/60 hover:text-[#F8FAFC]"
            >
              <span>All {downloadPosts.length} Downloads</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {featuredDownloads.map((post, idx) => (
              <FeaturedDownload key={post.slug} post={post} priority={idx < 2} />
            ))}
          </div>
        </section>

        {/* Latest Releases */}
        <section aria-labelledby="latest-releases-heading" className="mt-20">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="brand-kicker inline-flex items-center gap-2">
                <span className="text-[#31C48D]">/</span>
                <Download className="h-3.5 w-3.5 text-[#31C48D]" aria-hidden="true" />
                <span>Chronological Archive</span>
              </div>
              <h2
                id="latest-releases-heading"
                className="mt-1 font-display text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl"
              >
                Latest Releases
              </h2>
            </div>
            <Link
              href="/posts"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.1] bg-[#141824] px-4 py-2 text-xs font-semibold text-[#CBD5E1] transition-colors hover:border-[#7957FF]/60 hover:text-[#F8FAFC]"
            >
              <span>View All {allPosts.length} Releases</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
            </Link>
          </div>

          <PostGrid posts={latestReleases} />
        </section>

        {/* Browse Categories */}
        <section aria-labelledby="browse-categories-heading" className="mt-20">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="brand-kicker inline-flex items-center gap-2">
                <span className="text-[#7957FF]">/</span>
                <Layers className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
                <span>Mod Taxonomy &amp; Editions</span>
              </div>
              <h2
                id="browse-categories-heading"
                className="mt-1 font-display text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl"
              >
                Browse Categories
              </h2>
            </div>
            <Link
              href="/category"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.1] bg-[#141824] px-4 py-2 text-xs font-semibold text-[#CBD5E1] transition-colors hover:border-[#7957FF]/60 hover:text-[#F8FAFC]"
            >
              <span>All Categories &amp; Labels</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.slice(0, 9).map((cat) => (
              <CategoryCard key={cat.slug} category={cat} />
            ))}
          </div>
        </section>

        {/* Popular Downloads */}
        <section aria-labelledby="popular-downloads-heading" className="mt-20">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="brand-kicker inline-flex items-center gap-2">
                <span className="text-[#7957FF]">/</span>
                <Flame className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
                <span>Community Favorites</span>
              </div>
              <h2
                id="popular-downloads-heading"
                className="mt-1 font-display text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl"
              >
                Popular Downloads
              </h2>
            </div>
            <Link
              href="/downloads"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.1] bg-[#141824] px-4 py-2 text-xs font-semibold text-[#CBD5E1] transition-colors hover:border-[#7957FF]/60 hover:text-[#F8FAFC]"
            >
              <span>Explore Download Hub</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
            </Link>
          </div>

          <PostGrid posts={popularDownloads} />
        </section>

        {/* Recently Updated */}
        <section aria-labelledby="recently-updated-heading" className="mt-20">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="brand-kicker inline-flex items-center gap-2">
                <span className="text-[#31C48D]">/</span>
                <Clock className="h-3.5 w-3.5 text-[#31C48D]" aria-hidden="true" />
                <span>Verified Revisions</span>
              </div>
              <h2
                id="recently-updated-heading"
                className="mt-1 font-display text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl"
              >
                Recently Updated
              </h2>
            </div>
          </div>

          <PostGrid posts={recentlyUpdated} showUpdatedDate />
        </section>

        {/* Quick Search Panel */}
        <section
          aria-labelledby="quick-search-heading"
          className="relative mt-20 overflow-hidden rounded-[20px] border border-[#7957FF]/35 bg-[#141824]/95 p-6 shadow-[0_18px_50px_-24px_rgba(121,87,255,0.45)] sm:p-10"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#7957FF]/25 blur-[90px]"
          />
          <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <h2
                id="quick-search-heading"
                className="font-display text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl"
              >
                Find Any Patch, Stadium Server, or Tool
              </h2>
              <p className="mt-2 text-sm text-[#CBD5E1]">
                Search across every preserved release title, creator credit, compatibility note,
                and original Blogger label.
              </p>
            </div>
            <SearchBar className="w-full max-w-md" />
          </div>
        </section>
      </div>
    </>
  );
}

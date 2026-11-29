import { ArrowRight, Clock, Download, Flame, Layers, Sparkles } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { PostGrid } from "@/components/articles/PostGrid";
import { CategoryCard } from "@/components/categories/CategoryCard";
import { FeaturedDownload } from "@/components/downloads/FeaturedDownload";
import { HeroSection } from "@/components/homepage/HeroSection";
import { SearchBar } from "@/components/search/SearchBar";
import { AdsterraNative } from "@/components/ads/AdsterraNative";
import { ResponsiveAdBanner } from "@/components/ads/ResponsiveAdBanner";
import { SponsoredDirectLink } from "@/components/ads/SponsoredDirectLink";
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

        {/* Top Responsive Ad Banner (728x90 on Desktop, 320x50 on Mobile) */}
        <div className="my-10">
          <ResponsiveAdBanner desktopFormat="728x90" mobileFormat="320x50" />
        </div>

        {/* Featured Downloads */}
        {featuredDownloads.length > 0 && (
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
        )}

        {/* Latest Releases */}
        {latestReleases.length > 0 && (
          <section aria-labelledby="latest-releases-heading" className="mt-16">
            <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
              <div>
                <div className="brand-kicker inline-flex items-center gap-2">
                  <span className="text-[#31C48D]">/</span>
                  <Download className="h-3.5 w-3.5 text-[#31C48D]" aria-hidden="true" />
                  <span>{latestReleases.length === 1 ? "Official Announcement" : "Latest Updates"}</span>
                </div>
                <h2
                  id="latest-releases-heading"
                  className="mt-1 font-display text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl"
                >
                  {latestReleases.length === 1 ? "Latest Announcement" : "Latest Releases"}
                </h2>
              </div>
              <Link
                href="/posts"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.1] bg-[#141824] px-4 py-2 text-xs font-semibold text-[#CBD5E1] transition-colors hover:border-[#7957FF]/60 hover:text-[#F8FAFC]"
              >
                <span>
                  {allPosts.length === 1 ? "View Post Archive" : `View All ${allPosts.length} Releases`}
                </span>
                <ArrowRight className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
              </Link>
            </div>

            {latestReleases.length === 1 && latestReleases[0].embeds[0]?.type === "youtube" ? (
              <div className="overflow-hidden rounded-[20px] border border-[#7957FF]/35 bg-[#141824]/95 shadow-[0_20px_60px_-24px_rgba(121,87,255,0.45)] lg:grid lg:grid-cols-12">
                <div className="relative aspect-video w-full bg-[#07080E] lg:col-span-7">
                  <iframe
                    src={latestReleases[0].embeds[0].src}
                    title={latestReleases[0].embeds[0].title || latestReleases[0].title}
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    referrerPolicy="strict-origin-when-cross-origin"
                    className="h-full w-full border-0"
                  />
                </div>
                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[#7957FF] px-3 py-1 font-mono text-[11px] font-semibold tracking-wider text-white uppercase">
                        WE ARE BACK
                      </span>
                      <span className="rounded-full border border-[#31C48D]/40 bg-[#31C48D]/12 px-3 py-1 text-xs font-medium text-[#31C48D]">
                        {latestReleases[0].primaryCategory}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
                      <Link
                        href={`/posts/${latestReleases[0].slug}`}
                        className="transition-colors hover:text-[#A78BFA]"
                      >
                        {latestReleases[0].title}
                      </Link>
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                      {latestReleases[0].excerpt}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <Link
                      href={`/posts/${latestReleases[0].slug}`}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#7957FF] px-5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(121,87,255,0.4)] transition-all hover:-translate-y-0.5 hover:bg-[#6442EB]"
                    >
                      <span>Open Full Post</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <a
                      href={latestReleases[0].originalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center rounded-xl border border-white/[0.12] bg-[#1B2030] px-4 text-sm font-semibold text-[#F8FAFC] transition-colors hover:border-[#31C48D]/60"
                    >
                      Watch on YouTube
                    </a>
                  </div>
                </div>
              </div>
            ) : (
              <PostGrid posts={latestReleases} />
            )}
          </section>
        )}

        {/* Mid-Page Native Ad Banner */}
        <AdsterraNative className="my-14" />

        {/* Sponsored Gaming Partner Link */}
        <div className="mx-auto -mt-6 mb-14 max-w-4xl">
          <SponsoredDirectLink variant="banner" />
        </div>

        {/* Browse Categories */}
        {categories.length > 0 && (
          <section aria-labelledby="browse-categories-heading" className="mt-20">
            <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
              <div>
                <div className="brand-kicker inline-flex items-center gap-2">
                  <span className="text-[#7957FF]">/</span>
                  <Layers className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
                  <span>Mod Taxonomy &amp; Topics</span>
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
                <span>All Categories</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {categories.slice(0, 9).map((cat) => (
                <CategoryCard key={cat.slug} category={cat} />
              ))}
            </div>
          </section>
        )}

        {/* Popular Downloads */}
        {downloadPosts.length > 0 && popularDownloads.length > 0 && (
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
        )}

        {/* Recently Updated */}
        {recentlyUpdated.length > 0 && (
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
        )}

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
                Search across every PES Unity release title, creator credit, video update, and
                category.
              </p>
            </div>
            <SearchBar className="w-full max-w-md" />
          </div>
        </section>
      </div>
    </>
  );
}

import { ArrowRight, BookOpen, Download, Layers, Search, Wrench } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { PostCard } from "@/components/articles/PostCard";
import {
  getAllCategorySummaries,
  getAllPosts,
  getDownloadPosts,
  getHeroAndFeaturedPosts,
  getPopularPosts,
  getTutorialPosts,
} from "@/lib/content";
import { getSiteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "PES Unity — Independent Football Gaming Platform & Mod Archive",
  description:
    "Making PES more realistic since 2020. Browse preserved stadium packs, Sider tools, kitpacks, facepacks, scoreboards, and tutorials for PES 2017, PES 2018, PES 2020, PES 2021, and eFootball.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  const allPosts = getAllPosts();
  const { lead, secondary } = getHeroAndFeaturedPosts();
  const latestPosts = allPosts.slice(0, 6);
  const popularPosts = getPopularPosts(6);
  const downloadPosts = getDownloadPosts();
  const tutorialPosts = getTutorialPosts();
  const categories = getAllCategorySummaries().filter(
    (c) => c.kind === "normalized" || c.kind === "edition"
  );

  const toolsAndSider = allPosts
    .filter((p) => p.categories.includes("tools-and-sider"))
    .slice(0, 3);
  const stadiumsAndVisuals = allPosts
    .filter(
      (p) =>
        p.categories.includes("stadiums") ||
        p.categories.includes("graphics-and-adboards") ||
        p.categories.includes("kits")
    )
    .slice(0, 6);

  const siteUrl = getSiteUrl();
  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "PES Unity",
    url: siteUrl,
    description:
      "Independent football gaming publication and mod library for PES 2017, PES 2018, PES 2020, PES 2021, and eFootball.",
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

      {/* Editorial Context Strip */}
      <div className="border-b border-[#1A1E27] bg-[#0D0F13]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs text-[#B2B8C4] sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-[#D9232E]" aria-hidden="true" />
            <span>
              <strong className="text-[#F4F5F7]">PES Unity Archive</strong> —{" "}
              {allPosts.length} unique releases &amp; {downloadPosts.length} downloadable mod packs
              preserved from PES Editing Team (Est. 2020)
            </span>
          </div>
          <Link
            href="/downloads"
            className="inline-flex items-center gap-1 font-semibold text-[#F87171] hover:underline"
          >
            <span>Open Downloads Library</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        {/* Hero Asymmetric Showcase */}
        <section aria-labelledby="hero-heading">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1
                id="hero-heading"
                className="font-display text-3xl font-extrabold tracking-tight text-[#F4F5F7] sm:text-4xl"
              >
                Featured Football Gaming Releases
              </h1>
              <p className="mt-1 text-sm text-[#B2B8C4]">
                Curated patches, stadium servers, Sider utilities, and visual overhauls.
              </p>
            </div>
            <Link
              href="/posts"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F87171] hover:underline"
            >
              <span>All {allPosts.length} Releases</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {lead && (
              <div className="lg:col-span-7">
                <PostCard post={lead} variant="hero" priority />
              </div>
            )}
            <div className="flex flex-col justify-between gap-3.5 lg:col-span-5">
              {secondary.map((post) => (
                <PostCard key={post.slug} post={post} variant="compact" />
              ))}
            </div>
          </div>
        </section>

        {/* Category & Edition Navigation Rail */}
        <section
          aria-labelledby="browse-categories-heading"
          className="mt-10 rounded-[10px] border border-[#232732] bg-[#111318] p-4 sm:p-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2
              id="browse-categories-heading"
              className="flex items-center gap-2 font-display text-lg font-bold text-[#F4F5F7]"
            >
              <Layers className="h-4 w-4 text-[#D9232E]" aria-hidden="true" />
              <span>Browse by Game Edition &amp; Mod Category</span>
            </h2>
            <Link
              href="/category"
              className="text-xs font-semibold text-[#F87171] hover:underline"
            >
              View Full Taxonomy
            </Link>
          </div>

          <div className="mt-3.5 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/category/${cat.slug}`}
                className="inline-flex min-h-[36px] items-center gap-2 rounded-md border border-[#232732] bg-[#171A21] px-3 py-1.5 text-xs font-semibold text-[#F4F5F7] transition-colors hover:border-[#D9232E] hover:bg-[#1F242E]"
              >
                <span>{cat.name}</span>
                <span className="rounded bg-[#090A0C] px-1.5 py-0.5 font-mono text-[11px] text-[#848C9C]">
                  {cat.postCount}
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Latest Updates */}
        <section aria-labelledby="latest-updates-heading" className="mt-14">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-[#232732] pb-3">
            <div>
              <h2
                id="latest-updates-heading"
                className="font-display text-2xl font-extrabold text-[#F4F5F7] sm:text-3xl"
              >
                Latest Releases &amp; Updates
              </h2>
              <p className="mt-1 text-sm text-[#B2B8C4]">
                Most recent mods, pressrooms, selectors, and stadium packs published on PES Unity.
              </p>
            </div>
            <Link
              href="/posts"
              className="inline-flex items-center gap-1 text-sm font-semibold text-[#F87171] hover:underline"
            >
              <span>Explore Full Archive</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {latestPosts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </section>

        {/* Popular Downloads Dossier */}
        <section aria-labelledby="popular-downloads-heading" className="mt-16">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-[#232732] pb-3">
            <div>
              <h2
                id="popular-downloads-heading"
                className="flex items-center gap-2 font-display text-2xl font-extrabold text-[#F4F5F7] sm:text-3xl"
              >
                <Download className="h-6 w-6 text-[#D9232E]" aria-hidden="true" />
                <span>Popular Community Downloads</span>
              </h2>
              <p className="mt-1 text-sm text-[#B2B8C4]">
                Most requested mod packs, visual enhancers, and tools from the PES Unity library.
              </p>
            </div>
            <Link
              href="/downloads"
              className="inline-flex items-center gap-1 text-sm font-semibold text-[#F87171] hover:underline"
            >
              <span>View All {downloadPosts.length} Downloads</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {popularPosts.map((post) => (
              <PostCard key={post.slug} post={post} variant="compact" />
            ))}
          </div>
        </section>

        {/* Tools & Sider Utilities */}
        {toolsAndSider.length > 0 && (
          <section aria-labelledby="tools-heading" className="mt-16">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-[#232732] pb-3">
              <div>
                <h2
                  id="tools-heading"
                  className="flex items-center gap-2 font-display text-2xl font-extrabold text-[#F4F5F7] sm:text-3xl"
                >
                  <Wrench className="h-6 w-6 text-[#D9232E]" aria-hidden="true" />
                  <span>Tools, Selectors &amp; Sider Utilities</span>
                </h2>
                <p className="mt-1 text-sm text-[#B2B8C4]">
                  Gameplay switchers, Face ID changers, Manager selectors, and Sider GUIs.
                </p>
              </div>
              <Link
                href="/category/tools-and-sider"
                className="inline-flex items-center gap-1 text-sm font-semibold text-[#F87171] hover:underline"
              >
                <span>All Tools</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {toolsAndSider.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          </section>
        )}

        {/* Stadiums, Kits & Visual Upgrades */}
        {stadiumsAndVisuals.length > 0 && (
          <section aria-labelledby="stadiums-visuals-heading" className="mt-16">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-[#232732] pb-3">
              <div>
                <h2
                  id="stadiums-visuals-heading"
                  className="font-display text-2xl font-extrabold text-[#F4F5F7] sm:text-3xl"
                >
                  Stadiums, Kits &amp; Visual Overhauls
                </h2>
                <p className="mt-1 text-sm text-[#B2B8C4]">
                  Stadium servers, club kitpacks, animated adboards, and pitch enhancements.
                </p>
              </div>
              <Link
                href="/category/stadiums"
                className="inline-flex items-center gap-1 text-sm font-semibold text-[#F87171] hover:underline"
              >
                <span>Explore Stadiums</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {stadiumsAndVisuals.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          </section>
        )}

        {/* Tutorials & Installation Guides */}
        {tutorialPosts.length > 0 && (
          <section aria-labelledby="tutorials-heading" className="mt-16">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-[#232732] pb-3">
              <div>
                <h2
                  id="tutorials-heading"
                  className="flex items-center gap-2 font-display text-2xl font-extrabold text-[#F4F5F7] sm:text-3xl"
                >
                  <BookOpen className="h-6 w-6 text-[#D9232E]" aria-hidden="true" />
                  <span>Tutorials &amp; Modding Guides</span>
                </h2>
                <p className="mt-1 text-sm text-[#B2B8C4]">
                  Learn how to insert CPK files with Sider, create tifos, and install stadium packs.
                </p>
              </div>
              <Link
                href="/tutorials"
                className="inline-flex items-center gap-1 text-sm font-semibold text-[#F87171] hover:underline"
              >
                <span>All Guides</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {tutorialPosts.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          </section>
        )}

        {/* Quick Search Callout */}
        <section
          aria-labelledby="quick-search-heading"
          className="mt-16 rounded-[10px] border border-[#323846] bg-[#111318] p-6 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <h2
                id="quick-search-heading"
                className="font-display text-2xl font-extrabold text-[#F4F5F7]"
              >
                Looking for a Specific Patch, Team Kit, or CPK Tool?
              </h2>
              <p className="mt-1.5 text-sm text-[#B2B8C4]">
                Search across every preserved title, creator credit, compatibility note, and
                Blogger label.
              </p>
            </div>
            <form action="/search" method="GET" className="flex w-full max-w-md gap-2">
              <label htmlFor="home-footer-search" className="sr-only">
                Search archive
              </label>
              <div className="relative flex-1">
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#848C9C]"
                />
                <input
                  id="home-footer-search"
                  name="q"
                  type="search"
                  placeholder="Search Bundesliga, Sider, Rean Tech..."
                  className="h-11 w-full rounded-md border border-[#323846] bg-[#090A0C] pr-3 pl-9 text-sm text-[#F4F5F7] placeholder-[#848C9C]"
                />
              </div>
              <button
                type="submit"
                className="h-11 cursor-pointer rounded-md bg-[#D9232E] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#B91C26]"
              >
                Search
              </button>
            </form>
          </div>
        </section>
      </div>
    </>
  );
}

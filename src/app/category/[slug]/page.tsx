import { ChevronRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PostGrid } from "@/components/articles/PostGrid";
import { getAllCategorySummaries, getCategoryBySlug } from "@/lib/content";
import { getSiteUrl } from "@/lib/site";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllCategorySummaries().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const result = getCategoryBySlug(slug);
  if (!result) return { title: "Category Not Found" };

  return {
    title: `${result.summary.name} — PES Unity Mods`,
    description: result.summary.description,
    alternates: {
      canonical: `/category/${result.summary.slug}`,
    },
  };
}

export default async function CategoryDetailPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const result = getCategoryBySlug(slug);
  if (!result) notFound();

  const { summary, posts } = result;
  const siteUrl = getSiteUrl();

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Categories", item: `${siteUrl}/category` },
      {
        "@type": "ListItem",
        position: 3,
        name: summary.name,
        item: `${siteUrl}/category/${summary.slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <header className="mb-8 rounded-[20px] border border-white/[0.08] bg-[#10101A]/90 p-6 sm:p-8">
          <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1.5 text-xs text-[#8E95B0]">
            <Link href="/" className="hover:text-[#F8FAFC]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <Link href="/category" className="hover:text-[#F8FAFC]">
              Categories
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="text-[#CBD5E1]" aria-current="page">
              {summary.name}
            </span>
          </nav>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full bg-[#7047FF] px-3 py-1 text-xs font-semibold text-white uppercase">
              {summary.kind === "edition"
                ? "Game Edition"
                : summary.kind === "label"
                  ? "Blogger Label"
                  : "Mod Category"}
            </span>
            <span className="font-mono text-xs text-[#A78BFA]">
              {posts.length} {posts.length === 1 ? "Release" : "Releases"}
            </span>
          </div>

          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
            {summary.name}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#CBD5E1] sm:text-base">
            {summary.description}
          </p>
        </header>

        <PostGrid posts={posts} />
      </div>
    </>
  );
}

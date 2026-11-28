import { ChevronRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PostCard } from "@/components/articles/PostCard";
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
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-xs text-[#848C9C]">
          <Link href="/" className="hover:text-[#F4F5F7]">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <Link href="/category" className="hover:text-[#F4F5F7]">
            Categories
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="text-[#B2B8C4]" aria-current="page">
            {summary.name}
          </span>
        </nav>

        <header className="mb-8 border-b border-[#232732] pb-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded bg-[#D9232E] px-2.5 py-0.5 text-xs font-bold text-white uppercase">
              {summary.kind === "edition"
                ? "Game Edition"
                : summary.kind === "label"
                  ? "Blogger Label"
                  : "Mod Category"}
            </span>
            <span className="font-mono text-xs text-[#848C9C]">
              {posts.length} {posts.length === 1 ? "Release" : "Releases"}
            </span>
          </div>
          <h1 className="mt-2 font-display text-3xl font-extrabold text-[#F4F5F7] sm:text-4xl">
            {summary.name}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#B2B8C4] sm:text-base">
            {summary.description}
          </p>
        </header>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </>
  );
}

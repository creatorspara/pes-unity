import { AlertCircle, ArrowLeft, ArrowRight, Calendar, ChevronRight, MessageSquare, Tag, User } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DownloadDossier } from "@/components/articles/DownloadDossier";
import { PostCard } from "@/components/articles/PostCard";
import { ShareActions } from "@/components/articles/ShareActions";
import { slugifyLabel } from "@/lib/categories";
import {
  getAdjacentPosts,
  getAllPostsIncludingDuplicates,
  getPostBySlug,
  getRelatedPosts,
} from "@/lib/content";
import { formatPostDate } from "@/lib/format";
import { getSiteUrl } from "@/lib/site";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllPostsIncludingDuplicates().map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) {
    return { title: "Release Not Found" };
  }

  const canonicalSlug = post.duplicateOf ?? post.slug;
  const ogImage = post.featuredImage?.localPath ?? "/images/fallback-pitch.svg";

  return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: `/posts/${canonicalSlug}`,
    },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [post.author],
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [ogImage],
    },
  };
}

export default async function ArticleDetailPage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const related = getRelatedPosts(post, 4);
  const { previous, next } = getAdjacentPosts(post);
  const siteUrl = getSiteUrl();
  const canonicalUrl = `${siteUrl}/posts/${post.duplicateOf ?? post.slug}`;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: {
      "@type": "Person",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      name: "PES Unity",
      url: siteUrl,
    },
    image: post.featuredImage?.localPath
      ? `${siteUrl}${post.featuredImage.localPath}`
      : `${siteUrl}/images/fallback-pitch.svg`,
    mainEntityOfPage: canonicalUrl,
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      {
        "@type": "ListItem",
        position: 2,
        name: post.primaryCategory,
        item: `${siteUrl}/category/${post.primaryCategorySlug}`,
      },
      { "@type": "ListItem", position: 3, name: post.title, item: canonicalUrl },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <article className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-[#848C9C]">
          <Link href="/" className="hover:text-[#F4F5F7]">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <Link href={`/category/${post.primaryCategorySlug}`} className="hover:text-[#F4F5F7]">
            {post.primaryCategory}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="truncate text-[#B2B8C4]" aria-current="page">
            {post.title}
          </span>
        </nav>

        {post.duplicateOf && (
          <div className="mb-6 flex items-start gap-3 rounded-lg border border-[#323846] bg-[#171A21] p-4 text-sm text-[#B2B8C4]">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#F59E0B]" aria-hidden="true" />
            <p>
              This archive URL matches a duplicate Blogger entry. The canonical article lives at{" "}
              <Link href={`/posts/${post.duplicateOf}`} className="font-semibold text-[#F87171] underline">
                /posts/{post.duplicateOf}
              </Link>
              .
            </p>
          </div>
        )}

        {/* Header */}
        <header className="border-b border-[#232732] pb-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded bg-[#D9232E] px-2.5 py-1 text-xs font-bold text-white">
              {post.gameEdition}
            </span>
            <Link
              href={`/category/${post.primaryCategorySlug}`}
              className="rounded border border-[#323846] bg-[#171A21] px-2.5 py-1 text-xs font-semibold text-[#F4F5F7] hover:border-[#D9232E]"
            >
              {post.primaryCategory}
            </Link>
            {post.originalLabels.map((lbl) => (
              <Link
                key={lbl}
                href={`/category/${slugifyLabel(lbl)}`}
                className="inline-flex items-center gap-1 rounded border border-[#232732] bg-[#111318] px-2.5 py-1 text-xs text-[#B2B8C4] hover:border-[#323846] hover:text-[#F4F5F7]"
              >
                <Tag className="h-3 w-3 text-[#848C9C]" aria-hidden="true" />
                <span>{lbl}</span>
              </Link>
            ))}
          </div>

          <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight text-[#F4F5F7] sm:text-5xl">
            {post.title}
          </h1>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#B2B8C4]">
              <span className="inline-flex items-center gap-1.5">
                <User className="h-4 w-4 text-[#848C9C]" aria-hidden="true" />
                <span>{post.author}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-[#848C9C]" aria-hidden="true" />
                <time dateTime={post.publishedAt}>{formatPostDate(post.publishedAt)}</time>
              </span>
              <span className="font-mono text-xs text-[#848C9C]">
                Origin: {post.originalPath}
              </span>
            </div>

            <ShareActions title={post.title} slug={post.slug} />
          </div>
        </header>

        {/* Featured Image Showcase */}
        {post.featuredImage?.localPath && (
          <figure className="mt-8 overflow-hidden rounded-[10px] border border-[#232732] bg-[#111318]">
            <div className="relative aspect-[16/9] w-full bg-[#090A0C]">
              <Image
                src={post.featuredImage.localPath}
                alt={post.featuredImage.alt || post.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 960px"
                className="object-contain"
              />
            </div>
          </figure>
        )}

        {/* Download Dossier Hub */}
        <DownloadDossier
          title={post.title}
          downloads={post.downloads}
          passwords={post.passwords}
          compatibility={post.compatibility}
          originalUrl={post.originalUrl}
        />

        {/* Preserved Original Article Content */}
        <section aria-label="Article content" className="mt-8 rounded-[10px] border border-[#232732] bg-[#111318] p-5 sm:p-8">
          <div
            className="article-prose"
            dangerouslySetInnerHTML={{ __html: post.cleanHtml }}
          />
        </section>

        {/* Preserved Credits Summary */}
        {post.credits.length > 0 && (
          <section
            aria-label="Mod credits"
            className="mt-6 rounded-lg border border-[#232732] bg-[#111318] p-5"
          >
            <h2 className="font-display text-lg font-bold text-[#F4F5F7]">
              Extracted Credits &amp; Mod Authors
            </h2>
            <ul className="mt-2 flex flex-wrap gap-2 text-xs text-[#B2B8C4]">
              {post.credits.map((credit, idx) => (
                <li
                  key={`${credit}-${idx}`}
                  className="rounded border border-[#232732] bg-[#171A21] px-2.5 py-1"
                >
                  {credit}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Preserved Blogger Community Comments */}
        {post.comments.length > 0 && (
          <section
            aria-labelledby="comments-heading"
            className="mt-8 rounded-[10px] border border-[#232732] bg-[#111318] p-5 sm:p-6"
          >
            <h2
              id="comments-heading"
              className="flex items-center gap-2 font-display text-xl font-bold text-[#F4F5F7]"
            >
              <MessageSquare className="h-5 w-5 text-[#D9232E]" aria-hidden="true" />
              <span>Archived Community Comments ({post.comments.length})</span>
            </h2>
            <p className="mt-1 text-xs text-[#848C9C]">
              Preserved from the original PES Unity Blogger thread.
            </p>
            <ul className="mt-4 space-y-3">
              {post.comments.map((comment) => (
                <li
                  key={comment.id}
                  className="rounded-lg border border-[#232732] bg-[#171A21] p-4"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#F4F5F7]">{comment.author}</span>
                    <time dateTime={comment.publishedAt} className="text-[#848C9C]">
                      {formatPostDate(comment.publishedAt)}
                    </time>
                  </div>
                  <p className="mt-2 text-sm text-[#B2B8C4]">{comment.bodyText}</p>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Previous / Next Navigation */}
        {(previous || next) && (
          <nav
            aria-label="Adjacent releases"
            className="mt-10 grid grid-cols-1 gap-4 border-t border-[#232732] pt-8 sm:grid-cols-2"
          >
            {previous ? (
              <Link
                href={`/posts/${previous.slug}`}
                className="group rounded-lg border border-[#232732] bg-[#111318] p-4 transition-colors hover:border-[#323846] hover:bg-[#171A21]"
              >
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#848C9C]">
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Older Release</span>
                </span>
                <p className="mt-1.5 font-display text-lg font-bold text-[#F4F5F7] group-hover:text-[#F87171]">
                  {previous.title}
                </p>
              </Link>
            ) : (
              <div />
            )}

            {next && (
              <Link
                href={`/posts/${next.slug}`}
                className="group rounded-lg border border-[#232732] bg-[#111318] p-4 text-right transition-colors hover:border-[#323846] hover:bg-[#171A21]"
              >
                <span className="inline-flex items-center justify-end gap-1 text-xs font-semibold text-[#848C9C]">
                  <span>Newer Release</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <p className="mt-1.5 font-display text-lg font-bold text-[#F4F5F7] group-hover:text-[#F87171]">
                  {next.title}
                </p>
              </Link>
            )}
          </nav>
        )}

        {/* Related Releases */}
        {related.length > 0 && (
          <section aria-labelledby="related-heading" className="mt-14">
            <h2
              id="related-heading"
              className="mb-5 font-display text-2xl font-extrabold text-[#F4F5F7]"
            >
              Related Releases &amp; Mods
            </h2>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {related.map((rel) => (
                <PostCard key={rel.slug} post={rel} variant="compact" />
              ))}
            </div>
          </section>
        )}
      </article>
    </>
  );
}

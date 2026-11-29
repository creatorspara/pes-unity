import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PostContent } from "@/components/articles/PostContent";
import { PostHeader } from "@/components/articles/PostHeader";
import { RelatedPosts } from "@/components/articles/RelatedPosts";
import { DownloadPanel } from "@/components/downloads/DownloadPanel";
import {
  getAdjacentPosts,
  getAllPostsIncludingDuplicates,
  getPostBySlug,
  getRelatedPosts,
} from "@/lib/content";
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
        <PostHeader post={post} />

        {post.featuredImage?.localPath && (
          <figure className="mt-8 overflow-hidden rounded-[20px] border border-white/[0.08] bg-[#141824]">
            <div className="relative aspect-[16/9] w-full bg-[#0B0D14]">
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

        <DownloadPanel
          downloads={post.downloads}
          passwords={post.passwords}
          compatibility={post.compatibility}
          originalUrl={post.originalUrl}
        />

        <PostContent
          title={post.title}
          cleanHtml={post.cleanHtml}
          images={post.images}
          credits={post.credits}
          comments={post.comments}
        />

        <RelatedPosts related={related} previous={previous} next={next} />
      </article>
    </>
  );
}

import { Download, PlayCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { formatPostDate } from "@/lib/format";
import type { MigratedPost } from "@/types/content";

interface PostCardProps {
  post: MigratedPost;
  variant?: "hero" | "compact" | "grid";
  priority?: boolean;
}

export function PostCard({ post, variant = "grid", priority = false }: PostCardProps) {
  const imageSrc = post.featuredImage?.localPath ?? "/images/fallback-pitch.svg";
  const imageAlt = post.featuredImage?.alt || post.title;
  const hasVideo = post.embeds.some((e) => e.type === "youtube" || e.type === "blogger-video");

  if (variant === "hero") {
    return (
      <article className="group relative flex h-full min-h-[380px] flex-col justify-end overflow-hidden rounded-[10px] border border-[#232732] bg-[#111318] transition-colors hover:border-[#323846] sm:min-h-[440px]">
        <Link href={`/posts/${post.slug}`} className="absolute inset-0 z-0" aria-label={post.title}>
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            priority={priority}
            sizes="(max-width: 1024px) 100vw, 60vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#090A0C] via-[#090A0C]/75 to-transparent"
          />
        </Link>

        <div className="relative z-10 p-6 sm:p-8">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="rounded bg-[#D9232E] px-2.5 py-1 text-xs font-bold text-white">
              {post.gameEdition}
            </span>
            <Link
              href={`/category/${post.primaryCategorySlug}`}
              className="rounded border border-[#323846] bg-[#111318]/90 px-2.5 py-1 text-xs font-semibold text-[#F4F5F7] hover:border-[#F87171]"
            >
              {post.primaryCategory}
            </Link>
            {post.downloads.length > 0 && (
              <span className="inline-flex items-center gap-1 rounded border border-[#323846] bg-[#111318]/90 px-2.5 py-1 text-xs font-medium text-[#B2B8C4]">
                <Download className="h-3 w-3 text-[#F87171]" aria-hidden="true" />
                {post.downloads.length} {post.downloads.length === 1 ? "Link" : "Links"}
              </span>
            )}
          </div>

          <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#F4F5F7] sm:text-4xl">
            <Link href={`/posts/${post.slug}`} className="hover:underline decoration-[#D9232E] underline-offset-4">
              {post.title}
            </Link>
          </h2>

          <p className="mt-2.5 line-clamp-2 max-w-2xl text-sm text-[#B2B8C4] sm:text-base">
            {post.excerpt}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-medium text-[#848C9C]">
            <span>By {post.author}</span>
            <time dateTime={post.publishedAt}>{formatPostDate(post.publishedAt)}</time>
          </div>
        </div>
      </article>
    );
  }

  if (variant === "compact") {
    return (
      <article className="group flex gap-3.5 rounded-lg border border-[#232732] bg-[#111318] p-3 transition-colors hover:border-[#323846] hover:bg-[#171A21]">
        <Link
          href={`/posts/${post.slug}`}
          className="relative h-20 w-28 shrink-0 overflow-hidden rounded-md border border-[#232732] bg-[#090A0C]"
        >
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            sizes="120px"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </Link>
        <div className="flex min-w-0 flex-1 flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
              <span className="text-[#F87171]">{post.gameEdition}</span>
              <span className="text-[#848C9C]">•</span>
              <span className="text-[#848C9C]">{post.primaryCategory}</span>
            </div>
            <h3 className="mt-1 line-clamp-2 font-display text-base font-bold leading-snug text-[#F4F5F7]">
              <Link href={`/posts/${post.slug}`} className="hover:text-[#F87171]">
                {post.title}
              </Link>
            </h3>
          </div>
          <div className="mt-1 flex items-center justify-between text-xs text-[#848C9C]">
            <time dateTime={post.publishedAt}>{formatPostDate(post.publishedAt)}</time>
            {post.downloads.length > 0 && (
              <span className="inline-flex items-center gap-1 text-[#B2B8C4]">
                <Download className="h-3 w-3 text-[#F87171]" aria-hidden="true" />
                Download
              </span>
            )}
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-[#232732] bg-[#111318] transition-colors hover:border-[#323846] hover:bg-[#171A21]">
      <Link
        href={`/posts/${post.slug}`}
        className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#232732] bg-[#090A0C]"
      >
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <span className="rounded bg-[#090A0C]/90 px-2 py-0.5 text-[11px] font-bold text-[#F4F5F7] ring-1 ring-[#323846]">
            {post.gameEdition}
          </span>
          {hasVideo && (
            <span className="inline-flex items-center gap-1 rounded bg-[#D9232E]/95 px-2 py-0.5 text-[11px] font-semibold text-white">
              <PlayCircle className="h-3 w-3" aria-hidden="true" />
              Video
            </span>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2 text-xs">
          <Link
            href={`/category/${post.primaryCategorySlug}`}
            className="font-semibold text-[#F87171] hover:underline"
          >
            {post.primaryCategory}
          </Link>
          <time dateTime={post.publishedAt} className="text-[#848C9C]">
            {formatPostDate(post.publishedAt)}
          </time>
        </div>

        <h3 className="mt-2 line-clamp-2 font-display text-xl font-bold leading-tight text-[#F4F5F7]">
          <Link href={`/posts/${post.slug}`} className="hover:text-[#F87171]">
            {post.title}
          </Link>
        </h3>

        <p className="mt-2 line-clamp-2 flex-1 text-sm text-[#B2B8C4]">{post.excerpt}</p>

        <div className="mt-4 flex items-center justify-between border-t border-[#232732] pt-3 text-xs text-[#848C9C]">
          <span>{post.author}</span>
          {post.downloads.length > 0 ? (
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#F4F5F7]">
              <Download className="h-3.5 w-3.5 text-[#D9232E]" aria-hidden="true" />
              {post.downloads.length} {post.downloads.length === 1 ? "Mirror" : "Mirrors"}
            </span>
          ) : (
            <span className="font-medium text-[#B2B8C4]">Guide / Post</span>
          )}
        </div>
      </div>
    </article>
  );
}

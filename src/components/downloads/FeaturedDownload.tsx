import { ArrowRight, Calendar, Download } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { formatPostDate } from "@/lib/format";
import type { MigratedPost } from "@/types/content";

interface FeaturedDownloadProps {
  post: MigratedPost;
  priority?: boolean;
}

export function FeaturedDownload({ post, priority = false }: FeaturedDownloadProps) {
  const imageSrc = post.featuredImage?.localPath ?? "/images/fallback-pitch.svg";
  const imageAlt = post.featuredImage?.alt || post.title;
  const dateLabel = post.updatedAt || post.publishedAt;

  return (
    <article className="saas-card group flex h-full flex-col overflow-hidden">
      <Link
        href={`/posts/${post.slug}`}
        className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/[0.08] bg-[#090910]"
      >
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#090910]/85 via-transparent to-transparent"
        />
        <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-2">
          <span className="rounded-full bg-[#7047FF] px-3 py-1 text-xs font-semibold text-white shadow-[0_0_16px_rgba(112,71,255,0.5)]">
            {post.primaryCategory}
          </span>
          <span className="rounded-full border border-white/[0.15] bg-[#090910]/85 px-2.5 py-1 text-xs font-medium text-[#F8FAFC] backdrop-blur-sm">
            {post.gameEdition}
          </span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#8E95B0]">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
            <span>Updated {formatPostDate(dateLabel)}</span>
          </span>
          {post.downloads.length > 0 && (
            <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#C4B5FD]">
              <Download className="h-3.5 w-3.5 text-[#7047FF]" aria-hidden="true" />
              {post.downloads.length} {post.downloads.length === 1 ? "Link" : "Mirrors"}
            </span>
          )}
        </div>

        <h3 className="mt-3 line-clamp-2 font-display text-xl font-bold leading-snug text-[#F8FAFC] sm:text-2xl">
          <Link href={`/posts/${post.slug}`} className="transition-colors hover:text-[#A78BFA]">
            {post.title}
          </Link>
        </h3>

        <p className="mt-2.5 line-clamp-2 flex-1 text-sm leading-relaxed text-[#CBD5E1]">
          {post.excerpt}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-white/[0.08] pt-4">
          <span className="text-xs font-medium text-[#8E95B0]">By {post.author}</span>
          <Link
            href={`/posts/${post.slug}`}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#7047FF]/15 px-3.5 py-2 text-xs font-semibold text-[#C4B5FD] ring-1 ring-[#7047FF]/40 transition-colors hover:bg-[#7047FF] hover:text-white"
          >
            <span>View Details</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}

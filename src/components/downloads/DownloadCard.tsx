import { ArrowUpRight, Calendar, Download, PlayCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { formatPostDate } from "@/lib/format";
import type { MigratedPost } from "@/types/content";

interface DownloadCardProps {
  post: MigratedPost;
  showUpdatedDate?: boolean;
}

export function DownloadCard({ post, showUpdatedDate = false }: DownloadCardProps) {
  const imageSrc = post.featuredImage?.localPath ?? "/images/fallback-pitch.svg";
  const imageAlt = post.featuredImage?.alt || post.title;
  const hasVideo = post.embeds.some((e) => e.type === "youtube" || e.type === "blogger-video");
  const dateIso = showUpdatedDate && post.updatedAt ? post.updatedAt : post.publishedAt;

  return (
    <article className="saas-card group flex h-full flex-col overflow-hidden">
      <Link
        href={`/posts/${post.slug}`}
        className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.08] bg-[#090910]"
      >
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <span className="rounded-full border border-white/[0.15] bg-[#090910]/85 px-2.5 py-0.5 text-[11px] font-semibold text-[#F8FAFC] backdrop-blur-sm">
            {post.gameEdition}
          </span>
          {hasVideo && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#7047FF]/90 px-2.5 py-0.5 text-[11px] font-semibold text-white">
              <PlayCircle className="h-3 w-3" aria-hidden="true" />
              Video
            </span>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-xs">
          <Link
            href={`/category/${post.primaryCategorySlug}`}
            className="rounded-full bg-[#7047FF]/12 px-2.5 py-0.5 font-semibold text-[#C4B5FD] ring-1 ring-[#7047FF]/30 transition-colors hover:bg-[#7047FF] hover:text-white"
          >
            {post.primaryCategory}
          </Link>
          <span className="inline-flex items-center gap-1 text-[#8E95B0]">
            <Calendar className="h-3 w-3" aria-hidden="true" />
            <time dateTime={dateIso}>{formatPostDate(dateIso)}</time>
          </span>
        </div>

        <h3 className="mt-3 line-clamp-2 font-display text-lg font-bold leading-snug text-[#F8FAFC] sm:text-xl">
          <Link href={`/posts/${post.slug}`} className="transition-colors hover:text-[#A78BFA]">
            {post.title}
          </Link>
        </h3>

        <p className="mt-2 line-clamp-2 flex-1 text-sm text-[#8E95B0]">{post.excerpt}</p>

        <div className="mt-4 flex items-center justify-between border-t border-white/[0.08] pt-3.5 text-xs">
          {post.downloads.length > 0 ? (
            <span className="inline-flex items-center gap-1.5 font-medium text-[#CBD5E1]">
              <Download className="h-3.5 w-3.5 text-[#7047FF]" aria-hidden="true" />
              {post.downloads.length} {post.downloads.length === 1 ? "Download" : "Mirrors"}
            </span>
          ) : (
            <span className="text-[#8E95B0]">Guide / Post</span>
          )}

          <Link
            href={`/posts/${post.slug}`}
            className="inline-flex items-center gap-1 font-semibold text-[#A78BFA] transition-colors group-hover:text-[#F8FAFC]"
          >
            <span>View Details</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}

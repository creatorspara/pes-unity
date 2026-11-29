import { AlertCircle, Calendar, ChevronRight, Clock, Tag, User } from "lucide-react";
import Link from "next/link";
import { ShareActions } from "@/components/articles/ShareActions";
import { slugifyLabel } from "@/lib/categories";
import { formatPostDate } from "@/lib/format";
import type { MigratedPost } from "@/types/content";

interface PostHeaderProps {
  post: MigratedPost;
}

export function PostHeader({ post }: PostHeaderProps) {
  const showUpdated =
    post.updatedAt &&
    post.updatedAt.slice(0, 10) !== post.publishedAt.slice(0, 10);

  return (
    <header className="rounded-[20px] border border-white/[0.08] bg-[#141824]/90 p-6 sm:p-8">
      <nav
        aria-label="Breadcrumb"
        className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-[#8E95B0]"
      >
        <Link href="/" className="transition-colors hover:text-[#F8FAFC]">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <Link
          href={`/category/${post.primaryCategorySlug}`}
          className="transition-colors hover:text-[#F8FAFC]"
        >
          {post.primaryCategory}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="truncate text-[#CBD5E1]" aria-current="page">
          {post.title}
        </span>
      </nav>

      {post.duplicateOf && (
        <div className="mb-5 flex items-start gap-3 rounded-xl border border-[#F59E0B]/35 bg-[#1B2030] p-4 text-sm text-[#CBD5E1]">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#F59E0B]" aria-hidden="true" />
          <p>
            This legacy Blogger URL matches an identical duplicate entry. Canonical post:{" "}
            <Link
              href={`/posts/${post.duplicateOf}`}
              className="font-semibold text-[#A78BFA] underline"
            >
              /posts/{post.duplicateOf}
            </Link>
            .
          </p>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-[#7957FF] px-3 py-1 text-xs font-semibold text-white shadow-[0_0_16px_rgba(121,87,255,0.45)]">
          {post.gameEdition}
        </span>
        <Link
          href={`/category/${post.primaryCategorySlug}`}
          className="rounded-full border border-[#7957FF]/35 bg-[#7957FF]/12 px-3 py-1 text-xs font-semibold text-[#C4B5FD] transition-colors hover:bg-[#7957FF] hover:text-white"
        >
          {post.primaryCategory}
        </Link>
        {post.originalLabels.map((lbl) => (
          <Link
            key={lbl}
            href={`/category/${slugifyLabel(lbl)}`}
            className="inline-flex items-center gap-1 rounded-full border border-white/[0.1] bg-[#1B2030] px-2.5 py-1 text-xs text-[#CBD5E1] transition-colors hover:border-[#7957FF]/50 hover:text-[#F8FAFC]"
          >
            <Tag className="h-3 w-3 text-[#8E95B0]" aria-hidden="true" />
            <span>{lbl}</span>
          </Link>
        ))}
      </div>

      <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-5xl sm:leading-[1.1]">
        {post.title}
      </h1>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#CBD5E1]">
          <span className="inline-flex items-center gap-1.5">
            <User className="h-4 w-4 text-[#A78BFA]" aria-hidden="true" />
            <span>{post.author}</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-4 w-4 text-[#A78BFA]" aria-hidden="true" />
            <time dateTime={post.publishedAt}>{formatPostDate(post.publishedAt)}</time>
          </span>
          {showUpdated && (
            <span className="inline-flex items-center gap-1.5 text-xs text-[#8E95B0]">
              <Clock className="h-3.5 w-3.5 text-[#A78BFA]" aria-hidden="true" />
              <span>Updated {formatPostDate(post.updatedAt)}</span>
            </span>
          )}
          {post.originalUrl.includes("blogspot.com") && (
            <span className="font-mono text-xs text-[#8E95B0]">
              Origin: {post.originalPath}
            </span>
          )}
        </div>

        <ShareActions title={post.title} slug={post.slug} />
      </div>
    </header>
  );
}

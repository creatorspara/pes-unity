import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { PostGrid } from "@/components/articles/PostGrid";
import type { MigratedPost } from "@/types/content";

interface RelatedPostsProps {
  related: MigratedPost[];
  previous: MigratedPost | null;
  next: MigratedPost | null;
}

export function RelatedPosts({ related, previous, next }: RelatedPostsProps) {
  return (
    <div className="mt-12 space-y-12">
      {(previous || next) && (
        <nav
          aria-label="Adjacent releases"
          className="grid grid-cols-1 gap-4 border-t border-white/[0.08] pt-8 sm:grid-cols-2"
        >
          {previous ? (
            <Link href={`/posts/${previous.slug}`} className="saas-card group p-5">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8E95B0]">
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Older Release</span>
              </span>
              <p className="mt-2 font-display text-lg font-bold text-[#F8FAFC] transition-colors group-hover:text-[#A78BFA]">
                {previous.title}
              </p>
            </Link>
          ) : (
            <div />
          )}

          {next && (
            <Link href={`/posts/${next.slug}`} className="saas-card group p-5 text-right">
              <span className="inline-flex items-center justify-end gap-1.5 text-xs font-semibold text-[#8E95B0]">
                <span>Newer Release</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <p className="mt-2 font-display text-lg font-bold text-[#F8FAFC] transition-colors group-hover:text-[#A78BFA]">
                {next.title}
              </p>
            </Link>
          )}
        </nav>
      )}

      {related.length > 0 && (
        <section aria-labelledby="related-downloads-heading">
          <h2
            id="related-downloads-heading"
            className="mb-6 font-display text-2xl font-bold tracking-tight text-[#F8FAFC]"
          >
            Related Downloads &amp; Releases
          </h2>
          <PostGrid posts={related} columns={2} />
        </section>
      )}
    </div>
  );
}

import { DownloadCard } from "@/components/downloads/DownloadCard";
import type { MigratedPost } from "@/types/content";

interface PostGridProps {
  posts: MigratedPost[];
  columns?: 2 | 3;
  showUpdatedDate?: boolean;
}

export function PostGrid({
  posts,
  columns = 3,
  showUpdatedDate = false,
}: PostGridProps) {
  const gridCols =
    columns === 2
      ? "grid-cols-1 gap-6 md:grid-cols-2"
      : "grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3";

  return (
    <div className={`grid ${gridCols}`}>
      {posts.map((post) => (
        <DownloadCard key={post.slug} post={post} showUpdatedDate={showUpdatedDate} />
      ))}
    </div>
  );
}

import { permanentRedirect } from "next/navigation";
import { slugifyLabel } from "@/lib/categories";
import { getCategoryBySlug } from "@/lib/content";

interface LegacyLabelRouteProps {
  params: Promise<{ label: string[] }>;
}

export default async function LegacyBloggerLabelRedirect({ params }: LegacyLabelRouteProps) {
  const { label } = await params;
  const joined = decodeURIComponent(label.join("/"));
  const slug = slugifyLabel(joined);
  const existing = getCategoryBySlug(slug);
  if (existing) {
    permanentRedirect(`/category/${existing.summary.slug}`);
  }
  permanentRedirect(`/search?q=${encodeURIComponent(joined)}`);
}

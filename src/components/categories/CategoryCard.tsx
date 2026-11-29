import {
  BookOpen,
  Building2,
  Disc3,
  FolderOpen,
  Gamepad2,
  Monitor,
  Package,
  Palette,
  Shirt,
  Sparkles,
  UserCheck,
  Wrench,
} from "lucide-react";
import Link from "next/link";
import type { CategorySummary } from "@/types/content";

function CategoryGlyph({ slug, kind }: { slug: string; kind: CategorySummary["kind"] }) {
  if (kind === "edition") return <Gamepad2 className="h-5 w-5 text-[#A78BFA]" aria-hidden="true" />;
  switch (slug) {
    case "stadiums":
      return <Building2 className="h-5 w-5 text-[#A78BFA]" aria-hidden="true" />;
    case "tools-and-sider":
      return <Wrench className="h-5 w-5 text-[#A78BFA]" aria-hidden="true" />;
    case "patches-and-mod-packs":
      return <Package className="h-5 w-5 text-[#A78BFA]" aria-hidden="true" />;
    case "kits":
      return <Shirt className="h-5 w-5 text-[#A78BFA]" aria-hidden="true" />;
    case "faces-and-tattoos":
      return <UserCheck className="h-5 w-5 text-[#A78BFA]" aria-hidden="true" />;
    case "scoreboards-and-menus":
      return <Monitor className="h-5 w-5 text-[#A78BFA]" aria-hidden="true" />;
    case "graphics-and-adboards":
      return <Palette className="h-5 w-5 text-[#A78BFA]" aria-hidden="true" />;
    case "tutorials":
      return <BookOpen className="h-5 w-5 text-[#A78BFA]" aria-hidden="true" />;
    case "audio-and-soundtracks":
      return <Disc3 className="h-5 w-5 text-[#A78BFA]" aria-hidden="true" />;
    case "announcements":
      return <Sparkles className="h-5 w-5 text-[#A78BFA]" aria-hidden="true" />;
    default:
      return <FolderOpen className="h-5 w-5 text-[#A78BFA]" aria-hidden="true" />;
  }
}

interface CategoryCardProps {
  category: CategorySummary;
}

export function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link
      href={`/category/${category.slug}`}
      className="saas-card group flex flex-col justify-between p-5"
    >
      <div>
        <div className="flex items-center justify-between gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#7957FF]/30 bg-[#7957FF]/12 transition-colors group-hover:border-[#7957FF]/60 group-hover:bg-[#7957FF]/20">
            <CategoryGlyph slug={category.slug} kind={category.kind} />
          </span>
          <span className="rounded-full border border-white/[0.1] bg-[#0B0D14] px-3 py-1 font-mono text-xs font-semibold text-[#C4B5FD]">
            {category.postCount} {category.postCount === 1 ? "post" : "posts"}
          </span>
        </div>

        <h3 className="mt-4 font-display text-lg font-bold text-[#F8FAFC] transition-colors group-hover:text-[#A78BFA]">
          {category.name}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-sm text-[#8E95B0]">{category.description}</p>
      </div>
    </Link>
  );
}

import postsIndexData from "../../content/posts-index.json";
import teamData from "../../content/pages/team.json";
import reportData from "../../content/migration/report.json";
import { GAME_EDITIONS, getNormalizedCategoryDef, NORMALIZED_CATEGORIES, slugifyLabel } from "@/lib/categories";
import type { CategorySummary, MigratedPost, MigrationReport, TeamMember } from "@/types/content";

export function getAllPostsIncludingDuplicates(): MigratedPost[] {
  return postsIndexData as MigratedPost[];
}

export function getAllPosts(): MigratedPost[] {
  return getAllPostsIncludingDuplicates().filter((post) => !post.duplicateOf);
}

export function getPostBySlug(slug: string): MigratedPost | undefined {
  return getAllPostsIncludingDuplicates().find((post) => post.slug === slug);
}

export function getHeroAndFeaturedPosts(): {
  lead: MigratedPost | undefined;
  secondary: MigratedPost[];
} {
  const posts = getAllPosts();
  const lead =
    posts.find((p) => p.slug === "new-tottenham-hotspur-pressroom-and") ??
    posts[0];
  const secondarySlugs = [
    "manager-selector-v2-2022-download-now",
    "next-gen-premier-league-mod-pack-2021",
    "estadio-do-bonfim-portigal-by-pes-unity",
  ];
  const secondary = secondarySlugs
    .map((s) => posts.find((p) => p.slug === s))
    .filter((p): p is MigratedPost => Boolean(p && p.slug !== lead?.slug));

  while (secondary.length < 3) {
    const next = posts.find(
      (p) => p.slug !== lead?.slug && !secondary.some((s) => s.slug === p.slug)
    );
    if (!next) break;
    secondary.push(next);
  }

  return { lead, secondary };
}

export function getPopularPosts(limit = 6): MigratedPost[] {
  const posts = getAllPosts();
  const ranked = posts
    .filter((p) => typeof p.popularRank === "number")
    .sort((a, b) => (a.popularRank ?? 99) - (b.popularRank ?? 99));

  if (ranked.length >= limit) return ranked.slice(0, limit);

  const rest = posts.filter((p) => !ranked.some((r) => r.slug === p.slug) && p.downloads.length > 0);
  return [...ranked, ...rest].slice(0, limit);
}

export function getDownloadPosts(): MigratedPost[] {
  return getAllPosts().filter((p) => p.downloads.length > 0);
}

export function getFeaturedDownloadPosts(limit = 4): MigratedPost[] {
  const downloadable = getDownloadPosts();
  const preferredSlugs = [
    "new-tottenham-hotspur-pressroom-and",
    "manager-selector-v2-2022-download-now",
    "next-gen-premier-league-mod-pack-2021",
    "estadio-do-bonfim-portigal-by-pes-unity",
  ];
  const featured = preferredSlugs
    .map((s) => downloadable.find((p) => p.slug === s))
    .filter((p): p is MigratedPost => Boolean(p));

  for (const candidate of downloadable) {
    if (featured.length >= limit) break;
    if (!featured.some((f) => f.slug === candidate.slug)) {
      featured.push(candidate);
    }
  }
  return featured.slice(0, limit);
}

export function getRecentlyUpdatedPosts(limit = 6): MigratedPost[] {
  return [...getAllPosts()]
    .filter((p) => Boolean(p.updatedAt))
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
    .slice(0, limit);
}

export function getTutorialPosts(): MigratedPost[] {
  return getAllPosts().filter(
    (p) =>
      p.categories.includes("tutorials") ||
      p.originalLabels.some((l) => l.toLowerCase() === "tutorial")
  );
}

export function getRelatedPosts(post: MigratedPost, limit = 4): MigratedPost[] {
  const posts = getAllPosts().filter((p) => p.slug !== post.slug);
  const scored = posts.map((candidate) => {
    let score = 0;
    if (candidate.primaryCategorySlug === post.primaryCategorySlug) score += 5;
    for (const cat of candidate.categories) {
      if (post.categories.includes(cat)) score += 3;
    }
    for (const lbl of candidate.originalLabels) {
      if (post.originalLabels.includes(lbl)) score += 4;
    }
    if (candidate.gameEdition === post.gameEdition && post.gameEdition !== "General") {
      score += 2;
    }
    if (candidate.featuredImage?.status === "local") score += 1;
    return { candidate, score };
  });

  scored.sort((a, b) => b.score - a.score || new Date(b.candidate.publishedAt).getTime() - new Date(a.candidate.publishedAt).getTime());
  return scored.slice(0, limit).map((s) => s.candidate);
}

export function getAdjacentPosts(post: MigratedPost): {
  previous: MigratedPost | null;
  next: MigratedPost | null;
} {
  const posts = getAllPosts();
  const index = posts.findIndex((p) => p.slug === post.slug);
  if (index === -1) return { previous: null, next: null };
  return {
    next: index > 0 ? posts[index - 1] : null, // newer
    previous: index < posts.length - 1 ? posts[index + 1] : null, // older
  };
}

export function getAllCategorySummaries(): CategorySummary[] {
  const posts = getAllPosts();
  const summaries: CategorySummary[] = [];

  for (const cat of NORMALIZED_CATEGORIES) {
    const count = posts.filter((p) => p.categories.includes(cat.slug)).length;
    if (count > 0) {
      summaries.push({
        slug: cat.slug,
        name: cat.name,
        kind: "normalized",
        description: cat.description,
        postCount: count,
      });
    }
  }

  for (const ed of GAME_EDITIONS) {
    const count = posts.filter((p) => p.gameEdition === ed.name).length;
    if (count > 0) {
      summaries.push({
        slug: ed.slug,
        name: ed.name,
        kind: "edition",
        description: ed.description,
        postCount: count,
      });
    }
  }

  const labelCounts = new Map<string, number>();
  for (const post of posts) {
    for (const lbl of post.originalLabels) {
      labelCounts.set(lbl, (labelCounts.get(lbl) ?? 0) + 1);
    }
  }

  for (const [label, count] of [...labelCounts.entries()].sort((a, b) => b[1] - a[1])) {
    const slug = slugifyLabel(label);
    if (!summaries.some((s) => s.slug === slug)) {
      summaries.push({
        slug,
        name: label,
        kind: "label",
        originalLabel: label,
        description: `Original PES Unity Blogger label "${label}" archive (${count} posts).`,
        postCount: count,
      });
    }
  }

  return summaries;
}

export function getCategoryBySlug(slug: string): {
  summary: CategorySummary;
  posts: MigratedPost[];
} | null {
  const normalizedSlug = slugifyLabel(slug);
  const allPosts = getAllPosts();

  const normDef = getNormalizedCategoryDef(normalizedSlug);
  if (normDef) {
    const matched = allPosts.filter((p) => p.categories.includes(normDef.slug));
    if (matched.length > 0) {
      return {
        summary: {
          slug: normDef.slug,
          name: normDef.name,
          kind: "normalized",
          description: normDef.description,
          postCount: matched.length,
        },
        posts: matched,
      };
    }
  }

  const editionDef = GAME_EDITIONS.find((e) => e.slug === normalizedSlug);
  if (editionDef) {
    const matched = allPosts.filter(
      (p) =>
        p.gameEdition === editionDef.name ||
        p.originalLabels.some((l) => slugifyLabel(l) === normalizedSlug)
    );
    if (matched.length > 0) {
      return {
        summary: {
          slug: editionDef.slug,
          name: editionDef.name,
          kind: "edition",
          description: editionDef.description,
          postCount: matched.length,
        },
        posts: matched,
      };
    }
  }

  // Exact or slugified Blogger label match
  const matchedByLabel = allPosts.filter((p) =>
    p.originalLabels.some((l) => slugifyLabel(l) === normalizedSlug)
  );
  if (matchedByLabel.length > 0) {
    const exactLabel =
      matchedByLabel[0].originalLabels.find((l) => slugifyLabel(l) === normalizedSlug) ?? slug;
    return {
      summary: {
        slug: normalizedSlug,
        name: exactLabel,
        kind: "label",
        originalLabel: exactLabel,
        description: `Original PES Unity Blogger label "${exactLabel}" archive.`,
        postCount: matchedByLabel.length,
      },
      posts: matchedByLabel,
    };
  }

  return null;
}

export function getTeamMembers(): TeamMember[] {
  return teamData as TeamMember[];
}

export function getMigrationReport(): MigrationReport | null {
  return (reportData as MigrationReport) ?? null;
}

export function getSearchablePostIndex() {
  return getAllPosts().map((p) => ({
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt,
    publishedAt: p.publishedAt,
    author: p.author,
    gameEdition: p.gameEdition,
    primaryCategory: p.primaryCategory,
    primaryCategorySlug: p.primaryCategorySlug,
    categories: p.categories,
    originalLabels: p.originalLabels,
    downloadsCount: p.downloads.length,
    passwords: p.passwords,
    compatibility: p.compatibility,
    featuredImage: p.featuredImage?.localPath ?? null,
    searchText: [
      p.title,
      p.excerpt,
      p.primaryCategory,
      p.gameEdition,
      p.author,
      ...p.originalLabels,
      ...p.compatibility,
      ...p.credits,
      ...p.downloads.map((d) => `${d.provider} ${d.label}`),
    ]
      .join(" ")
      .toLowerCase(),
  }));
}

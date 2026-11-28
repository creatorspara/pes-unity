export type GameEdition =
  | "PES 2017"
  | "PES 2018"
  | "PES 2020"
  | "PES 2021"
  | "eFootball"
  | "SP Football Life"
  | "General";

export type NormalizedCategorySlug =
  | "patches-and-mod-packs"
  | "stadiums"
  | "kits"
  | "faces-and-tattoos"
  | "tools-and-sider"
  | "scoreboards-and-menus"
  | "graphics-and-adboards"
  | "tutorials"
  | "audio-and-soundtracks"
  | "announcements";

export interface MigratedImage {
  index: number;
  originalUrl: string;
  localPath: string | null;
  width?: number;
  height?: number;
  alt: string;
  isBase64: boolean;
  status: "local" | "external" | "missing";
  bytes?: number;
  error?: string;
}

export interface MigratedDownload {
  label: string;
  url: string;
  provider: string;
  kind: "direct" | "shortener" | "redirect-page" | "external";
  host: string;
}

export interface MigratedEmbed {
  type: "youtube" | "blogger-video" | "iframe";
  src: string;
  videoId?: string;
  title?: string;
}

export interface MigratedComment {
  id: string;
  author: string;
  publishedAt: string;
  bodyHtml: string;
  bodyText: string;
}

export interface MigratedPost {
  id: string;
  bloggerId: string;
  slug: string;
  originalUrl: string;
  originalPath: string;
  title: string;
  rawTitle: string;
  excerpt: string;
  publishedAt: string;
  updatedAt: string;
  author: string;
  originalLabels: string[];
  gameEdition: GameEdition;
  primaryCategory: string;
  primaryCategorySlug: NormalizedCategorySlug;
  categories: NormalizedCategorySlug[];
  featuredImage: MigratedImage | null;
  images: MigratedImage[];
  embeds: MigratedEmbed[];
  downloads: MigratedDownload[];
  passwords: string[];
  compatibility: string[];
  credits: string[];
  rawHtml: string;
  cleanHtml: string;
  comments: MigratedComment[];
  duplicateOf?: string;
  popularRank?: number;
  featuredOnHome?: boolean;
  needsReview: string[];
  wordCount: number;
  readingTimeMinutes: number;
}

export interface CategorySummary {
  slug: string;
  name: string;
  kind: "normalized" | "label" | "edition";
  description: string;
  postCount: number;
  originalLabel?: string;
}

export interface TeamMember {
  name: string;
  roles: string[];
  contactUrl?: string;
  avatarUrl?: string;
}

export interface RedirectMapping {
  source: string;
  destination: string;
  permanent: boolean;
  kind: "post" | "label" | "page";
  note?: string;
}

export interface MigrationReport {
  generatedAt: string;
  source: "blogger-xml" | "blogger-public-feed";
  totalDiscoveredPosts: number;
  successfullyImportedPosts: number;
  uniqueCanonicalPosts: number;
  failedImports: Array<{ id?: string; url?: string; reason: string }>;
  duplicatePosts: Array<{
    duplicateSlug: string;
    duplicatePath: string;
    canonicalSlug: string;
    canonicalPath: string;
    title: string;
  }>;
  totalImageReferences: number;
  uniqueExternalImages: number;
  base64ImagesExtracted: number;
  downloadedLocalImages: number;
  missingImages: Array<{
    postSlug: string;
    originalUrl: string;
    statusOrError: string;
  }>;
  brokenOrSuspiciousLinks: Array<{
    postSlug: string;
    url: string;
    reason: string;
  }>;
  totalPreservedDownloadLinks: number;
  totalCommentsDiscovered: number;
  preservedComments: number;
  filteredSpamComments: number;
  discoveredLabels: Array<{ label: string; count: number }>;
  normalizedCategories: Array<{ slug: string; name: string; count: number }>;
  urlMappingsCount: number;
  postsFlaggedForReview: Array<{
    slug: string;
    title: string;
    reasons: string[];
  }>;
}

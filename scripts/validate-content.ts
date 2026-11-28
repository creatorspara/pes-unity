import fs from "node:fs";
import path from "node:path";
import type { MigratedPost, RedirectMapping } from "../src/types/content";

const ROOT_DIR = process.cwd();
const CONTENT_DIR = path.join(ROOT_DIR, "content");
const PUBLIC_DIR = path.join(ROOT_DIR, "public");

function validateContent() {
  const indexPath = path.join(CONTENT_DIR, "posts-index.json");
  const redirectsPath = path.join(CONTENT_DIR, "migration", "redirects.json");

  if (!fs.existsSync(indexPath)) {
    throw new Error("Missing content/posts-index.json");
  }

  const posts: MigratedPost[] = JSON.parse(fs.readFileSync(indexPath, "utf8"));
  const slugs = new Set<string>();
  const originalPaths = new Set<string>();
  const errors: string[] = [];
  const warnings: string[] = [];

  for (const post of posts) {
    if (!post.id || !post.slug || !post.title || !post.originalUrl || !post.publishedAt) {
      errors.push(`Post missing required core metadata: ${post.slug || post.id}`);
    }
    if (slugs.has(post.slug)) {
      errors.push(`Duplicate slug detected: ${post.slug}`);
    }
    slugs.add(post.slug);

    if (originalPaths.has(post.originalPath)) {
      errors.push(`Duplicate originalPath detected: ${post.originalPath}`);
    }
    originalPaths.add(post.originalPath);

    if (/data:image\//i.test(post.cleanHtml)) {
      errors.push(`Unextracted inline base64 image remains in cleanHtml for ${post.slug}`);
    }

    if (post.featuredImage?.localPath) {
      const absPath = path.join(PUBLIC_DIR, post.featuredImage.localPath.replace(/^\//, ""));
      if (!fs.existsSync(absPath)) {
        errors.push(`Featured image file missing on disk: ${post.featuredImage.localPath} (${post.slug})`);
      }
    }

    for (const img of post.images) {
      if (img.status === "local" && img.localPath) {
        const absPath = path.join(PUBLIC_DIR, img.localPath.replace(/^\//, ""));
        if (!fs.existsSync(absPath)) {
          errors.push(`Local image file missing on disk: ${img.localPath} (${post.slug})`);
        }
      }
    }

    if (post.downloads.length === 0 && !post.categories.includes("tutorials") && !post.categories.includes("announcements")) {
      warnings.push(`Post "${post.title}" (${post.slug}) has 0 extracted download links.`);
    }
  }

  if (fs.existsSync(redirectsPath)) {
    const redirects: RedirectMapping[] = JSON.parse(fs.readFileSync(redirectsPath, "utf8"));
    for (const r of redirects) {
      if (r.kind === "post") {
        const destSlug = r.destination.replace(/^\/posts\//, "");
        if (!slugs.has(destSlug)) {
          errors.push(`Redirect ${r.source} points to unknown post slug: ${destSlug}`);
        }
      }
    }
  } else {
    errors.push("Missing content/migration/redirects.json");
  }

  console.log(`[PES Unity Validator] Checked ${posts.length} posts.`);
  console.log(`[PES Unity Validator] Warnings (${warnings.length}):`);
  for (const w of warnings.slice(0, 10)) console.log(`  - ${w}`);
  if (errors.length > 0) {
    console.error(`[PES Unity Validator] FAILED with ${errors.length} errors:`);
    for (const e of errors) console.error(`  - ${e}`);
    process.exit(1);
  }
  console.log("[PES Unity Validator] ALL CONTENT VALIDATION CHECKS PASSED.");
}

validateContent();

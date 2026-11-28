import fs from "node:fs";
import path from "node:path";
import { slugifyLabel } from "../src/lib/categories";
import type { MigratedPost, RedirectMapping } from "../src/types/content";

const CONTENT_DIR = path.join(process.cwd(), "content");
const POSTS_INDEX_PATH = path.join(CONTENT_DIR, "posts-index.json");
const REDIRECTS_PATH = path.join(CONTENT_DIR, "migration", "redirects.json");

function generateRedirects() {
  if (!fs.existsSync(POSTS_INDEX_PATH)) {
    throw new Error("content/posts-index.json not found. Run npm run migrate:blogger first.");
  }

  const posts: MigratedPost[] = JSON.parse(fs.readFileSync(POSTS_INDEX_PATH, "utf8"));
  const redirects: RedirectMapping[] = [];
  const seenSources = new Set<string>();

  const pushRedirect = (item: RedirectMapping) => {
    if (seenSources.has(item.source)) return;
    seenSources.add(item.source);
    redirects.push(item);
  };

  // 1. All 61 original Blogger post URLs (/YYYY/MM/slug.html) -> canonical /posts/[slug]
  for (const post of posts) {
    const targetSlug = post.duplicateOf ?? post.slug;
    if (post.originalPath && post.originalPath.startsWith("/")) {
      pushRedirect({
        source: post.originalPath,
        destination: `/posts/${targetSlug}`,
        permanent: true,
        kind: "post",
        note: post.duplicateOf ? `Exact duplicate of ${post.duplicateOf}` : undefined,
      });
    }
  }

  // 2. Original Blogger label routes (/search/label/<Label>)
  const labels = new Set<string>();
  for (const post of posts) {
    for (const lbl of post.originalLabels) labels.add(lbl);
  }
  for (const label of labels) {
    const targetSlug = slugifyLabel(label);
    const encoded = encodeURIComponent(label);
    pushRedirect({
      source: `/search/label/${encoded}`,
      destination: `/category/${targetSlug}`,
      permanent: true,
      kind: "label",
    });
    if (encoded !== label) {
      pushRedirect({
        source: `/search/label/${label}`,
        destination: `/category/${targetSlug}`,
        permanent: true,
        kind: "label",
      });
    }
  }

  // 3. Discovered Blogger static pages (/p/*.html)
  const pageRedirects: RedirectMapping[] = [
    { source: "/p/team-members.html", destination: "/about#team", permanent: true, kind: "page" },
    { source: "/p/update-checker.html", destination: "/posts", permanent: true, kind: "page" },
    { source: "/p/mv-stadium-pack-v3.html", destination: "/category/stadiums", permanent: true, kind: "page" },
    { source: "/p/of-changer-update.html", destination: "/posts/of-changer-v1", permanent: true, kind: "page" },
    { source: "/p/blog-page.html", destination: "/posts", permanent: true, kind: "page" },
    { source: "/p/the-page-had-no-post-yet.html", destination: "/posts", permanent: true, kind: "page" },
    { source: "/feeds/posts/default", destination: "/sitemap.xml", permanent: false, kind: "page" },
  ];
  for (const item of pageRedirects) pushRedirect(item);

  fs.mkdirSync(path.dirname(REDIRECTS_PATH), { recursive: true });
  fs.writeFileSync(REDIRECTS_PATH, JSON.stringify(redirects, null, 2));
  console.log(`[PES Unity Redirects] Generated ${redirects.length} redirect rules in content/migration/redirects.json.`);
}

generateRedirects();

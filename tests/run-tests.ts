import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {
  getAdjacentPosts,
  getAllCategorySummaries,
  getAllPosts,
  getAllPostsIncludingDuplicates,
  getCategoryBySlug,
  getDownloadPosts,
  getMigrationReport,
  getPostBySlug,
  getRelatedPosts,
  getSearchablePostIndex,
  getTeamMembers,
  getTutorialPosts,
} from "../src/lib/content";
import type { RedirectMapping } from "../src/types/content";

function runTests() {
  console.log("[PES Unity Tests] Starting content, media, and routing assertions...");

  const postsDir = path.join(process.cwd(), "content", "posts");
  const postFiles = fs.existsSync(postsDir) ? fs.readdirSync(postsDir) : [];
  assert.deepEqual(
    postFiles,
    ["pes-unity-is-back.json"],
    `Expected only pes-unity-is-back.json in content/posts, found: ${postFiles.join(", ")}`
  );

  const legacyMigratedImagesDir = path.join(process.cwd(), "public", "images", "migrated");
  assert.equal(
    fs.existsSync(legacyMigratedImagesDir),
    false,
    "Legacy public/images/migrated directory must be removed"
  );

  const allIncludingDups = getAllPostsIncludingDuplicates();
  const uniquePosts = getAllPosts();
  assert.equal(allIncludingDups.length, 1, `Expected 1 post total, got ${allIncludingDups.length}`);
  assert.equal(uniquePosts.length, 1, `Expected 1 unique post, got ${uniquePosts.length}`);

  const backPost = getPostBySlug("pes-unity-is-back");
  assert.ok(backPost, "Expected pes-unity-is-back post to exist");
  assert.ok(backPost.title.includes("We Are Back"), `Unexpected post title: ${backPost.title}`);
  assert.equal(backPost.embeds.length, 1, "Expected 1 embedded video");
  assert.equal(backPost.embeds[0].type, "youtube");
  assert.equal(backPost.embeds[0].videoId, "wYWSojN_53Q");
  assert.equal(backPost.embeds[0].src, "https://www.youtube.com/embed/wYWSojN_53Q");
  assert.ok(
    backPost.cleanHtml.includes("https://www.youtube.com/embed/wYWSojN_53Q"),
    "Expected cleanHtml to embed https://www.youtube.com/embed/wYWSojN_53Q"
  );
  assert.ok(
    backPost.cleanHtml.includes("https://youtu.be/wYWSojN_53Q"),
    "Expected cleanHtml to reference https://youtu.be/wYWSojN_53Q"
  );
  assert.ok(!/data:image\//i.test(backPost.cleanHtml), "cleanHtml must not contain base64 images");

  // Ensure local featured cover image exists on disk
  assert.ok(backPost.featuredImage?.status === "local" && backPost.featuredImage.localPath);
  const absImg = path.join(
    process.cwd(),
    "public",
    backPost.featuredImage.localPath.replace(/^\//, "")
  );
  assert.ok(fs.existsSync(absImg), `Missing local cover image file: ${absImg}`);

  // Verify redirects.json contains only valid targets
  const redirectsPath = path.join(process.cwd(), "content", "migration", "redirects.json");
  assert.ok(fs.existsSync(redirectsPath), "redirects.json must exist");
  const redirects = JSON.parse(fs.readFileSync(redirectsPath, "utf8")) as RedirectMapping[];
  assert.ok(redirects.length > 0, "redirects.json must keep legacy utility mappings");
  for (const r of redirects) {
    assert.ok(r.source.startsWith("/"), `Invalid redirect source: ${r.source}`);
    assert.ok(r.destination.startsWith("/"), `Invalid redirect destination: ${r.destination}`);
  }

  // Verify categories resolve cleanly and contain real posts
  const categories = getAllCategorySummaries();
  assert.equal(categories.length, 1, `Expected 1 active category, got ${categories.length}`);
  assert.equal(categories[0].slug, "announcements");
  const resolved = getCategoryBySlug("announcements");
  assert.ok(resolved && resolved.posts.length === 1, "Category route announcements must resolve 1 post");

  // Verify downloads/tutorials/related/adjacent helpers handle 1-post catalog safely
  assert.equal(getDownloadPosts().length, 0);
  assert.equal(getTutorialPosts().length, 0);
  assert.deepEqual(getRelatedPosts(backPost, 4), []);
  assert.deepEqual(getAdjacentPosts(backPost), { previous: null, next: null });

  const searchIndex = getSearchablePostIndex();
  assert.equal(searchIndex.length, 1);
  assert.ok(searchIndex[0].searchText.includes("back"), "Search index must match 'back'");

  const team = getTeamMembers();
  assert.ok(team.length >= 5, "Expected PES Unity team members to remain configured");

  const report = getMigrationReport();
  assert.ok(
    report && report.uniqueCanonicalPosts === 1 && report.downloadedLocalImages === 1,
    "Expected updated platform catalog report reflecting 1 active post"
  );

  console.log("[PES Unity Tests] ALL ASSERTIONS PASSED.");
}

runTests();

import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {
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
  console.log("[PES Unity Tests] Starting content, migration, and routing assertions...");

  const allIncludingDups = getAllPostsIncludingDuplicates();
  const uniquePosts = getAllPosts();
  assert.ok(allIncludingDups.length >= 61, `Expected >= 61 migrated posts, got ${allIncludingDups.length}`);
  assert.equal(uniquePosts.length, 60, `Expected 60 unique canonical posts (1 exact duplicate), got ${uniquePosts.length}`);

  // Verify every original URL has a permanent redirect mapping
  const redirectsPath = path.join(process.cwd(), "content", "migration", "redirects.json");
  assert.ok(fs.existsSync(redirectsPath), "redirects.json must exist");
  const redirects = JSON.parse(fs.readFileSync(redirectsPath, "utf8")) as RedirectMapping[];

  const redirectSources = new Set(redirects.map((r) => r.source));
  for (const post of allIncludingDups) {
    assert.ok(post.id.length > 0, `Missing ID on ${post.slug}`);
    assert.ok(post.title.length > 0, `Missing title on ${post.slug}`);
    assert.ok(post.originalPath.startsWith("/"), `Invalid originalPath on ${post.slug}`);
    assert.ok(
      redirectSources.has(post.originalPath),
      `Missing redirect mapping for original Blogger path: ${post.originalPath}`
    );
    assert.ok(!/data:image\//i.test(post.cleanHtml), `Base64 image left inside cleanHtml of ${post.slug}`);

    // Ensure every preserved download link genuinely originated in rawHtml
    for (const dl of post.downloads) {
      assert.ok(dl.url.startsWith("http"), `Invalid download URL on ${post.slug}: ${dl.url}`);
      const escapedAmp = dl.url.replace(/&/g, "&amp;");
      assert.ok(
        post.rawHtml.includes(dl.url) || post.rawHtml.includes(escapedAmp),
        `Download URL ${dl.url} on ${post.slug} was not found in original Blogger HTML`
      );
    }

    // Ensure local featured image exists on disk if marked local
    if (post.featuredImage?.status === "local" && post.featuredImage.localPath) {
      const absImg = path.join(process.cwd(), "public", post.featuredImage.localPath.replace(/^\//, ""));
      assert.ok(fs.existsSync(absImg), `Missing local image file: ${absImg}`);
    }
  }

  // Verify duplicate detection for RT Scoreboard duplicate pair
  const dupPost = getPostBySlug("pes-2017-rt-scoreboard-uefa-champion-15");
  assert.ok(dupPost, "Expected duplicate post pes-2017-rt-scoreboard-uefa-champion-15 to be preserved");
  assert.equal(dupPost.duplicateOf, "pes-2017-rt-scoreboard-uefa-champion");

  // Verify categories resolve cleanly and contain real posts
  const categories = getAllCategorySummaries();
  assert.ok(categories.length >= 10, "Expected populated categories");
  for (const cat of categories) {
    assert.ok(cat.postCount > 0, `Category ${cat.slug} must have >= 1 post`);
    const resolved = getCategoryBySlug(cat.slug);
    assert.ok(resolved && resolved.posts.length > 0, `Category route ${cat.slug} must resolve`);
  }

  // Verify downloads, tutorials, related posts, team, search index, and migration report
  const downloads = getDownloadPosts();
  assert.ok(downloads.length >= 45, `Expected >= 45 downloadable releases, got ${downloads.length}`);

  const tutorials = getTutorialPosts();
  assert.ok(tutorials.length >= 2, `Expected >= 2 tutorials, got ${tutorials.length}`);

  const lead = uniquePosts[0];
  const related = getRelatedPosts(lead, 4);
  assert.equal(related.length, 4);
  assert.ok(!related.some((r) => r.slug === lead.slug));

  const searchIndex = getSearchablePostIndex();
  assert.equal(searchIndex.length, uniquePosts.length);
  const stadiumMatches = searchIndex.filter((item) => item.searchText.includes("stadium"));
  assert.ok(stadiumMatches.length >= 5, "Search index must match stadium releases");

  const team = getTeamMembers();
  assert.ok(team.length >= 5, "Expected team members extracted from /p/team-members.html");

  const report = getMigrationReport();
  assert.ok(report && report.successfullyImportedPosts === 61, "Expected migration report with 61 imported posts");

  console.log("[PES Unity Tests] ALL ASSERTIONS PASSED.");
}

runTests();

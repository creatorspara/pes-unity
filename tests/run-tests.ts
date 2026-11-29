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

async function runTests() {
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

  // Verify Paste Store & Subdomain functionality
  console.log("[PES Unity Tests] Testing Paste service & download parser...");
  const { createPaste, detectDownloadLinks, getPaste, hashPassword } = await import("../src/lib/paste-store");

  const links = detectDownloadLinks(
    "Check out https://www.mediafire.com/file/mod.rar and https://mega.nz/file/adboards and https://drive.google.com/file/d/123"
  );
  assert.equal(links.length, 3, "Expected 3 parsed download mirrors");
  assert.equal(links[0].provider, "MediaFire");
  assert.equal(links[1].provider, "MEGA");
  assert.equal(links[2].provider, "Google Drive");

  // Test paste creation
  const testPaste = await createPaste({
    title: "Test Sider Script",
    content: 'cpk.root = ".\\livecpk\\Test"\nhttps://mediafire.com/file/sider.rar',
    syntax: "lua",
    password: "pesunitysecret",
  });

  assert.ok(testPaste.id.length >= 6, "Expected valid paste ID");
  assert.equal(testPaste.hasPassword, true);
  assert.equal(testPaste.passwordHash, hashPassword("pesunitysecret"));

  // Reading protected paste without password requires password
  const locked = await getPaste(testPaste.id);
  assert.equal(locked.requiresPassword, true);
  assert.equal(locked.paste?.content, "");

  // Reading with correct password returns content
  const unlocked = await getPaste(testPaste.id, { rawPassword: "pesunitysecret" });
  assert.equal(unlocked.requiresPassword, false);
  assert.ok(unlocked.paste?.content.includes("cpk.root"));
  assert.equal(unlocked.paste?.detectedLinks?.length, 1);

  // Test burn-after-read paste
  const burnPaste = await createPaste({
    title: "One-Time Password Paste",
    content: "SECRET_PASSWORD_123",
    expiry: "burn",
  });
  const firstRead = await getPaste(burnPaste.id);
  assert.equal(firstRead.paste?.content, "SECRET_PASSWORD_123");
  const secondRead = await getPaste(burnPaste.id);
  assert.equal(secondRead.paste, null, "Burn-after-read paste must be null after first read");

  // Test URL-as-password monetization flow
  console.log("[PES Unity Tests] Testing URL shortener password monetization flow...");
  const shortenerPaste = await createPaste({
    title: "Monetized Download - PES 2021 Ballpack",
    content: "Download Second Shortener: https://mega.nz/file/ballpack\nPassword: UNITY",
    password: "https://shrinkearn.com/exampleStep1",
    passwordHint: "Enter the link from Step 1 to unlock the download file",
  });

  const lockedShortener = await getPaste(shortenerPaste.id);
  assert.equal(lockedShortener.requiresPassword, true);
  assert.equal(lockedShortener.paste?.passwordHint, "Enter the link from Step 1 to unlock the download file");

  // Exact URL match
  const unlockExact = await getPaste(shortenerPaste.id, { rawPassword: "https://shrinkearn.com/exampleStep1" });
  assert.equal(unlockExact.requiresPassword, false);
  assert.ok(unlockExact.paste?.content.includes("https://mega.nz/file/ballpack"));

  // Match without protocol (e.g. user pasted shrinkearn.com/exampleStep1)
  const unlockNoProto = await getPaste(shortenerPaste.id, { rawPassword: "shrinkearn.com/exampleStep1" });
  assert.equal(unlockNoProto.requiresPassword, false);

  // Match with trailing slash (e.g. user pasted https://shrinkearn.com/exampleStep1/)
  const unlockTrailingSlash = await getPaste(shortenerPaste.id, { rawPassword: "https://shrinkearn.com/exampleStep1/" });
  assert.equal(unlockTrailingSlash.requiresPassword, false);

  console.log("[PES Unity Tests] ALL ASSERTIONS PASSED.");
}

runTests().catch((err) => {
  console.error(err);
  process.exit(1);
});

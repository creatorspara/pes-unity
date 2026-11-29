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
  const postFiles = fs.existsSync(postsDir) ? fs.readdirSync(postsDir).sort() : [];
  assert.deepEqual(
    postFiles,
    ["pes-unity-is-back.json", "sp-football-life-2027-trainer-v1.json"],
    `Expected pes-unity-is-back.json and sp-football-life-2027-trainer-v1.json in content/posts, found: ${postFiles.join(", ")}`
  );

  const legacyMigratedImagesDir = path.join(process.cwd(), "public", "images", "migrated");
  assert.equal(
    fs.existsSync(legacyMigratedImagesDir),
    false,
    "Legacy public/images/migrated directory must be removed"
  );

  const allIncludingDups = getAllPostsIncludingDuplicates();
  const uniquePosts = getAllPosts();
  assert.equal(allIncludingDups.length, 2, `Expected 2 posts total, got ${allIncludingDups.length}`);
  assert.equal(uniquePosts.length, 2, `Expected 2 unique posts, got ${uniquePosts.length}`);

  // Verify the trainer post exists and has correct data
  const trainerPost = getPostBySlug("sp-football-life-2027-trainer-v1");
  assert.ok(trainerPost, "Expected sp-football-life-2027-trainer-v1 post to exist");
  assert.ok(trainerPost.title.includes("Trainer"), `Unexpected trainer post title: ${trainerPost.title}`);
  assert.equal(trainerPost.downloads.length, 3, "Expected 3 download links on trainer post (Free + No VPN + Ko-fi Premium)");
  assert.equal(trainerPost.downloads[0].url, "https://shrinkme.click/FL27_TRAINER1");
  assert.equal(trainerPost.downloads[1].url, "https://lnbzi.com/095", "Expected No VPN alternative download link");
  assert.equal(
    trainerPost.downloads[2].url,
    "https://ko-fi.com/s/1c5084e4c9",
    "Expected Ko-fi premium subscriber download link"
  );
  assert.equal(trainerPost.passwords.length, 2, "Expected 2 passwords on trainer post");
  assert.equal(trainerPost.passwords[0], "https://shrinkme.click/FL27_TRAINER1");
  assert.equal(trainerPost.passwords[1], "https://lnbzi.com/095");
  assert.equal(trainerPost.primaryCategorySlug, "tools-and-sider");
  assert.equal(trainerPost.gameEdition, "SP Football Life");
  assert.ok(trainerPost.featuredImage?.status === "local" && trainerPost.featuredImage.localPath);
  const absTrainerImg = path.join(
    process.cwd(),
    "public",
    trainerPost.featuredImage.localPath.replace(/^\//, "")
  );
  assert.ok(fs.existsSync(absTrainerImg), `Missing trainer cover image file: ${absTrainerImg}`);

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
  assert.ok(categories.length >= 2, `Expected at least 2 active categories, got ${categories.length}`);
  const catSlugs = categories.map((c) => c.slug);
  assert.ok(catSlugs.includes("tools-and-sider"), "Expected tools-and-sider category");
  assert.ok(catSlugs.includes("announcements"), "Expected announcements category");
  const resolvedTools = getCategoryBySlug("tools-and-sider");
  assert.ok(resolvedTools && resolvedTools.posts.length === 1, "Category route tools-and-sider must resolve 1 post");
  const resolvedAnnouncements = getCategoryBySlug("announcements");
  assert.ok(resolvedAnnouncements && resolvedAnnouncements.posts.length === 1, "Category route announcements must resolve 1 post");

  // Verify downloads/tutorials/related/adjacent helpers
  assert.equal(getDownloadPosts().length, 1, "Expected 1 downloadable post (trainer)");
  assert.equal(getTutorialPosts().length, 0);
  const relatedToTrainer = getRelatedPosts(trainerPost, 4);
  assert.ok(relatedToTrainer.length <= 1);
  assert.deepEqual(getAdjacentPosts(backPost), { previous: null, next: trainerPost });

  const searchIndex = getSearchablePostIndex();
  assert.equal(searchIndex.length, 2, "Expected 2 entries in search index");
  assert.ok(searchIndex.some((item) => item.searchText.includes("trainer")), "Search index must match 'trainer'");

  const team = getTeamMembers();
  assert.ok(team.length >= 5, "Expected PES Unity team members to remain configured");

  const report = getMigrationReport();
  assert.ok(
    report && report.uniqueCanonicalPosts === 2 && report.downloadedLocalImages === 2,
    "Expected updated platform catalog report reflecting 2 active posts"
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

  // Test Adsterra monetization configuration integrity
  console.log("[PES Unity Tests] Testing Adsterra monetization configuration integrity...");
  const { ADSTERRA_CONFIG } = await import("../src/config/ads");

  assert.equal(ADSTERRA_CONFIG.enabled, true, "Adsterra master toggle must be enabled");
  assert.equal(ADSTERRA_CONFIG.socialBar.enabled, true, "Social bar must be enabled by default");
  assert.equal(
    ADSTERRA_CONFIG.socialBar.scriptUrl,
    "https://bauval.org/14/491807f6306dcc65df73c8e0d77e16f6",
    "Social bar script URL must match exact publisher script"
  );

  // Popunder script assertion
  assert.equal(ADSTERRA_CONFIG.popunder.enabled, true, "Popunder must be enabled");
  assert.equal(
    ADSTERRA_CONFIG.popunder.scriptUrl,
    "https://abscloud.org/1/5eaf6cc88d27e2bdca76a02f9c173e9d",
    "Popunder script URL must match exact publisher script"
  );

  assert.equal(ADSTERRA_CONFIG.native.enabled, true, "Native banner must be enabled");
  assert.equal(
    ADSTERRA_CONFIG.native.containerId,
    "container-23c3a4cc568a89d1846694c61794e1a9",
    "Native container ID must match exact publisher element ID"
  );
  assert.equal(
    ADSTERRA_CONFIG.native.scriptUrl,
    "https://bauval.org/21/23c3a4cc568a89d1846694c61794e1a9",
    "Native banner script URL must match exact publisher script"
  );

  // Validate all banner dimensions and exact publisher keys
  const { banners } = ADSTERRA_CONFIG;
  assert.equal(banners["160x300"].key, "5f5ab79fadccbbb68043304b9792c8ea");
  assert.equal(banners["160x300"].width, 160);
  assert.equal(banners["160x300"].height, 300);

  assert.equal(banners["468x60"].key, "4e464ab5cac3cc862cf458fe364db3cc");
  assert.equal(banners["468x60"].width, 468);
  assert.equal(banners["468x60"].height, 60);

  assert.equal(banners["728x90"].key, "33a715d6cb592acaa90e63ea72b3ef68");
  assert.equal(banners["728x90"].width, 728);
  assert.equal(banners["728x90"].height, 90);

  assert.equal(banners["320x50"].key, "ecbf522d39fbe1099ab0d88dae5ce865");
  assert.equal(banners["320x50"].width, 320);
  assert.equal(banners["320x50"].height, 50);

  // Validate Smartlink / Direct Advertising Destination Link
  console.log("[PES Unity Tests] Testing Smartlink advertising link configuration...");
  assert.equal(ADSTERRA_CONFIG.smartlink.enabled, true, "Smartlink must be enabled");
  assert.equal(
    ADSTERRA_CONFIG.smartlink.url,
    "https://araplhn.org/4/1d491c719356f757de40d7dc5e167950",
    "Smartlink URL must match exact requested advertising destination"
  );
  assert.equal(ADSTERRA_CONFIG.directLink.enabled, true, "Direct link alias must be enabled");
  assert.equal(
    ADSTERRA_CONFIG.directLink.url,
    "https://araplhn.org/4/1d491c719356f757de40d7dc5e167950",
    "Direct link URL must match exact requested advertising destination"
  );
  assert.ok(ADSTERRA_CONFIG.smartlink.url.startsWith("https://"), "Smartlink must use secure HTTPS protocol");

  console.log("[PES Unity Tests] ALL ASSERTIONS PASSED.");
}

runTests().catch((err) => {
  console.error(err);
  process.exit(1);
});

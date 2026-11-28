import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import * as cheerio from "cheerio";
import { XMLParser } from "fast-xml-parser";
import sharp from "sharp";
import { classifyPost, NORMALIZED_CATEGORIES, slugifyLabel } from "../src/lib/categories";
import type {
  CategorySummary,
  MigratedComment,
  MigratedDownload,
  MigratedEmbed,
  MigratedImage,
  MigratedPost,
  MigrationReport,
  TeamMember,
} from "../src/types/content";

const BLOG_BASE = "https://pesunity.blogspot.com";
const ROOT_DIR = process.cwd();
const CONTENT_DIR = path.join(ROOT_DIR, "content");
const POSTS_DIR = path.join(CONTENT_DIR, "posts");
const CATEGORIES_DIR = path.join(CONTENT_DIR, "categories");
const PAGES_DIR = path.join(CONTENT_DIR, "pages");
const MIGRATION_DIR = path.join(CONTENT_DIR, "migration");
const IMPORT_DIR = path.join(CONTENT_DIR, "import");
const PUBLIC_IMG_DIR = path.join(ROOT_DIR, "public", "images", "migrated");

const DOWNLOAD_PROVIDERS: Array<{ match: RegExp; provider: string; kind: MigratedDownload["kind"] }> = [
  { match: /mediafire\.com/i, provider: "MediaFire", kind: "direct" },
  { match: /mega\.nz|mega\.co\.nz/i, provider: "MEGA", kind: "direct" },
  { match: /drive\.google\.com|docs\.google\.com/i, provider: "Google Drive", kind: "direct" },
  { match: /modsfire\.com/i, provider: "ModsFire", kind: "direct" },
  { match: /sharemods\.com/i, provider: "ShareMods", kind: "direct" },
  { match: /zippyshare\.com/i, provider: "Zippyshare", kind: "direct" },
  { match: /uploadhaven|pixeldrain|1fichier|gofile\.io|krakenfiles/i, provider: "File Mirror", kind: "direct" },
  { match: /rt-pastemod\.blogspot\.com/i, provider: "RT PasteMod Mirror", kind: "redirect-page" },
  { match: /peslinksafe\.blogspot\.com/i, provider: "PES LinkSafe", kind: "redirect-page" },
  { match: /hackervceh\.blogspot\.com/i, provider: "PesUnity Mirror Page", kind: "redirect-page" },
  { match: /pesunitylink\.blogspot\.com/i, provider: "PesUnity Link Page", kind: "redirect-page" },
  { match: /vichpro\.blogspot\.com|tauvic99\.blogspot\.com/i, provider: "Creator Blog Mirror", kind: "redirect-page" },
  { match: /tii\.ai|tei\.ai|ouo\.io|clk\.today|cutt\.ly|bit\.ly|exe\.app|stfly\.me|gurl\.pw|freenote\.biz|paste\.asia|pastelink\.net|is\.gd/i, provider: "Link Shortener", kind: "shortener" },
];

const POPULAR_SLUGS: Record<string, number> = {
  "colosal-enhancer-v1": 1,
  "out-now-new-bundesliga-stadium-pack": 2,
  "xxxtentacion-sound-track-pack-for-pes": 3,
  "makidans-glossy-log-v1": 4,
  "face-id-changer": 5,
};

const FEATURED_SLUGS = new Set([
  "new-tottenham-hotspur-pressroom-and",
  "manager-selector-v2-2022-download-now",
  "estadio-do-bonfim-portigal-by-pes-unity",
  "xxxtentacion-sound-track-pack-for-pes",
]);

interface RawEntry {
  id: string;
  kind: "post" | "page" | "comment";
  title: string;
  published: string;
  updated: string;
  author: string;
  url: string;
  labels: string[];
  html: string;
  inReplyToHref?: string;
}

function ensureDirs() {
  for (const dir of [POSTS_DIR, CATEGORIES_DIR, PAGES_DIR, MIGRATION_DIR, PUBLIC_IMG_DIR]) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

function stripCombiningDiacritics(input: string): string {
  // Clean Zalgo/combining spam used in a single 2020 title while keeping normal ASCII/Unicode letters intact
  return input
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function isSpamComment(author: string, html: string): boolean {
  const text = cheerio.load(html).text().toLowerCase();
  const authorLower = author.toLowerCase();
  const spamPatterns = [
    /crypto casino/,
    /splintered world of finance/,
    /wisdommaterials\.com/,
    /globalcompaniesinfo\.com/,
    /anderson loan finance/,
    /worktomakemoney\.com/,
    /loan from/,
    /astrology/,
  ];
  if (spamPatterns.some((re) => re.test(text) || re.test(authorLower))) {
    return true;
  }
  return false;
}

function detectImageHostOrButtonImage(url: string): boolean {
  const lower = url.toLowerCase();
  return (
    lower.includes("blogger.googleusercontent.com") ||
    lower.includes("bp.blogspot.com") ||
    lower.includes("googleusercontent.com/img") ||
    /\.(png|jpe?g|gif|webp|bmp)(\?.*)?$/i.test(lower)
  );
}

function isNonDownloadLink(url: string): boolean {
  const lower = url.toLowerCase();
  return (
    lower.startsWith("#") ||
    lower.startsWith("mailto:") ||
    lower.startsWith("javascript:") ||
    lower.includes("creativecommons.org") ||
    lower.includes("ibb.co/album") ||
    lower.includes("i.ibb.co/") ||
    lower.includes("youtube.com") ||
    lower.includes("youtu.be") ||
    lower.includes("facebook.com/sharer") ||
    lower.includes("twitter.com/intent") ||
    detectImageHostOrButtonImage(url)
  );
}

function inferProviderFromUrlAndLabel(url: string, label: string): { provider: string; kind: MigratedDownload["kind"]; host: string } {
  let host = "external";
  try {
    host = new URL(url).hostname.replace(/^www\./, "");
  } catch {
    host = "external";
  }

  for (const rule of DOWNLOAD_PROVIDERS) {
    if (rule.match.test(url)) {
      // Check if label hints at final host like MEDIAFIRE or GOOGLE DRIVE
      const l = label.toLowerCase();
      if (l.includes("mediafire")) return { provider: `MediaFire (via ${host})`, kind: rule.kind, host };
      if (l.includes("drive") || l.includes("gdrive")) return { provider: `Google Drive (via ${host})`, kind: rule.kind, host };
      if (l.includes("mega")) return { provider: `MEGA (via ${host})`, kind: rule.kind, host };
      return { provider: rule.provider, kind: rule.kind, host };
    }
  }

  return { provider: host, kind: "external", host };
}

function extractYouTubeId(url: string): string | undefined {
  const match = url.match(/(?:youtube\.com\/embed\/|youtube\.com\/watch\?v=|youtu\.be\/)([A-Za-z0-9_-]{6,15})/);
  return match?.[1];
}

function extractSlugFromUrl(url: string, fallbackId: string): { originalPath: string; slug: string } {
  try {
    const parsed = new URL(url);
    const originalPath = parsed.pathname;
    const base = path.basename(originalPath, ".html");
    const slug = slugifyLabel(base) || `post-${fallbackId}`;
    return { originalPath, slug };
  } catch {
    return { originalPath: `/post-${fallbackId}.html`, slug: `post-${fallbackId}` };
  }
}

function upgradeBloggerImgUrlForDownload(url: string): string {
  // Blogger thumbnails like /w542-h193/ or /s320/ can often be fetched at /s1600/ for crisp modern retina display
  if (url.includes("blogger.googleusercontent.com/img/") || url.includes("bp.blogspot.com/")) {
    return url.replace(/\/(?:w\d+-h\d+(?:-[a-z]+)*|s\d+(?:-[a-z]+)*)\//i, "/s1600/");
  }
  return url;
}

function safeFileStem(url: string, fallbackIndex: number): string {
  try {
    const parsed = new URL(url);
    const rawName = decodeURIComponent(path.basename(parsed.pathname));
    const stem = rawName.replace(/\.[^.]+$/, "");
    const cleaned = slugifyLabel(stem).slice(0, 60);
    if (cleaned && cleaned !== "img" && cleaned !== "image") return cleaned;
  } catch {
    // ignore
  }
  return `image-${fallbackIndex}`;
}

async function downloadAndOptimizeImage(
  src: string,
  postSlug: string,
  index: number,
  alt: string,
  cache: Map<string, MigratedImage>,
  report: MigrationReport
): Promise<MigratedImage> {
  const isBase64 = src.startsWith("data:");
  const cacheKey = isBase64 ? `b64:${crypto.createHash("sha1").update(src).digest("hex")}` : src;

  const cached = cache.get(cacheKey);
  if (cached) {
    return { ...cached, index, alt: alt || cached.alt };
  }

  const targetDir = path.join(PUBLIC_IMG_DIR, postSlug);
  fs.mkdirSync(targetDir, { recursive: true });
  const hashShort = crypto.createHash("sha1").update(cacheKey).digest("hex").slice(0, 8);
  const stem = isBase64 ? `embedded-${index}` : safeFileStem(src, index);

  // Reuse already-downloaded optimized asset on disk for fast idempotent re-runs
  for (const ext of ["webp", "gif", "png", "jpg"]) {
    const candidateName = `${stem}-${hashShort}.${ext}`;
    const absExisting = path.join(targetDir, candidateName);
    if (fs.existsSync(absExisting)) {
      let width: number | undefined;
      let height: number | undefined;
      const stat = fs.statSync(absExisting);
      try {
        const meta = await sharp(absExisting).metadata();
        width = meta.width;
        height = meta.height;
      } catch {
        // ignore metadata errors on animated/exotic files
      }
      const reused: MigratedImage = {
        index,
        originalUrl: isBase64 ? `inline-base64-${index}` : src,
        localPath: `/images/migrated/${postSlug}/${candidateName}`,
        width,
        height,
        alt,
        isBase64,
        status: "local",
        bytes: stat.size,
      };
      cache.set(cacheKey, reused);
      report.downloadedLocalImages += 1;
      if (isBase64) report.base64ImagesExtracted += 1;
      return reused;
    }
  }

  let buffer: Buffer | null = null;
  let contentType = "";
  let lastError = "";

  if (isBase64) {
    const match = src.match(/^data:(image\/[a-z0-9.+-]+);base64,([\s\S]+)$/i);
    if (!match) {
      return { index, originalUrl: "data:image/base64", localPath: null, alt, isBase64: true, status: "missing", error: "Malformed base64 data URI" };
    }
    contentType = match[1].toLowerCase();
    buffer = Buffer.from(match[2], "base64");
    report.base64ImagesExtracted += 1;
  } else {
    const candidates = [upgradeBloggerImgUrlForDownload(src)];
    if (candidates[0] !== src) candidates.push(src);

    for (const candidate of candidates) {
      let fatalHttp = false;
      for (let attempt = 1; attempt <= 2; attempt++) {
        const controller = new AbortController();
        const timeoutMs = candidate.includes("i.ibb.co") ? 12000 : 7000;
        const timeout = setTimeout(() => controller.abort(), timeoutMs);
        try {
          const res = await fetch(candidate, {
            signal: controller.signal,
            headers: {
              "User-Agent": "Mozilla/5.0 (compatible; PESUnityMigrator/1.0)",
              Accept: "image/avif,image/webp,image/png,image/jpeg,image/*,*/*;q=0.8",
            },
          });
          if (res.ok) {
            const ct = (res.headers.get("content-type") || "").toLowerCase();
            if (ct.startsWith("image/") || ct.includes("octet-stream") || /\.(png|jpe?g|gif|webp|bmp)/i.test(candidate)) {
              const arr = await res.arrayBuffer();
              if (arr.byteLength > 100) {
                buffer = Buffer.from(arr);
                contentType = ct;
                break;
              }
            }
            lastError = `Unexpected content-type: ${ct}`;
          } else {
            lastError = `HTTP ${res.status}`;
            if (res.status === 400 || res.status === 403 || res.status === 404 || res.status === 410) {
              fatalHttp = true;
              break;
            }
          }
        } catch (err) {
          lastError = err instanceof Error ? err.message : String(err);
        } finally {
          clearTimeout(timeout);
        }
      }
      if (buffer || fatalHttp) break;
    }
  }

  if (!buffer) {
    const missing: MigratedImage = {
      index,
      originalUrl: isBase64 ? "data:image/base64" : src,
      localPath: null,
      alt,
      isBase64,
      status: "missing",
      error: lastError || "Fetch failed",
    };
    cache.set(cacheKey, missing);
    report.missingImages.push({
      postSlug,
      originalUrl: missing.originalUrl,
      statusOrError: missing.error ?? "Unavailable",
    });
    return missing;
  }

  try {
    const isAnimatedGif = contentType.includes("gif") || src.toLowerCase().endsWith(".gif");
    if (isAnimatedGif) {
      const filename = `${stem}-${hashShort}.gif`;
      const absOut = path.join(targetDir, filename);
      fs.writeFileSync(absOut, buffer);
      let width: number | undefined;
      let height: number | undefined;
      try {
        const meta = await sharp(buffer).metadata();
        width = meta.width;
        height = meta.height;
      } catch {
        // GIF metadata optional
      }
      const result: MigratedImage = {
        index,
        originalUrl: isBase64 ? `inline-base64-${index}` : src,
        localPath: `/images/migrated/${postSlug}/${filename}`,
        width,
        height,
        alt,
        isBase64,
        status: "local",
        bytes: buffer.length,
      };
      cache.set(cacheKey, result);
      report.downloadedLocalImages += 1;
      return result;
    }

    const image = sharp(buffer, { failOn: "none" });
    const meta = await image.metadata();
    const resized =
      meta.width && meta.width > 1600
        ? image.resize({ width: 1600, withoutEnlargement: true })
        : image;

    const webpBuffer = await resized.webp({ quality: 82 }).toBuffer();
    const outMeta = await sharp(webpBuffer).metadata();
    const filename = `${stem}-${hashShort}.webp`;
    const absOut = path.join(targetDir, filename);
    fs.writeFileSync(absOut, webpBuffer);

    const result: MigratedImage = {
      index,
      originalUrl: isBase64 ? `inline-base64-${index}` : src,
      localPath: `/images/migrated/${postSlug}/${filename}`,
      width: outMeta.width,
      height: outMeta.height,
      alt,
      isBase64,
      status: "local",
      bytes: webpBuffer.length,
    };
    cache.set(cacheKey, result);
    report.downloadedLocalImages += 1;
    return result;
  } catch (err) {
    // Fallback: write raw buffer if sharp couldn't decode format (e.g. exotic BMP/ICO)
    const ext = contentType.includes("png") ? "png" : contentType.includes("jpeg") ? "jpg" : "bin";
    if (ext !== "bin") {
      const filename = `${stem}-${hashShort}.${ext}`;
      fs.writeFileSync(path.join(targetDir, filename), buffer);
      const result: MigratedImage = {
        index,
        originalUrl: isBase64 ? `inline-base64-${index}` : src,
        localPath: `/images/migrated/${postSlug}/${filename}`,
        alt,
        isBase64,
        status: "local",
        bytes: buffer.length,
      };
      cache.set(cacheKey, result);
      report.downloadedLocalImages += 1;
      return result;
    }

    const missing: MigratedImage = {
      index,
      originalUrl: isBase64 ? "data:image/base64" : src,
      localPath: null,
      alt,
      isBase64,
      status: "missing",
      error: `Image decode error: ${err instanceof Error ? err.message : String(err)}`,
    };
    cache.set(cacheKey, missing);
    report.missingImages.push({
      postSlug,
      originalUrl: missing.originalUrl,
      statusOrError: missing.error ?? "Decode failed",
    });
    return missing;
  }
}

async function fetchFromPublicFeeds(): Promise<RawEntry[]> {
  const [postsRes, pagesRes, commentsRes] = await Promise.all([
    fetch(`${BLOG_BASE}/feeds/posts/default?alt=json&max-results=500`),
    fetch(`${BLOG_BASE}/feeds/pages/default?alt=json&max-results=100`),
    fetch(`${BLOG_BASE}/feeds/comments/default?alt=json&max-results=500`),
  ]);

  if (!postsRes.ok) throw new Error(`Failed to fetch posts feed: HTTP ${postsRes.status}`);

  const postsJson = await postsRes.json();
  const pagesJson = pagesRes.ok ? await pagesRes.json() : { feed: { entry: [] } };
  const commentsJson = commentsRes.ok ? await commentsRes.json() : { feed: { entry: [] } };

  const entries: RawEntry[] = [];

  for (const e of postsJson.feed?.entry ?? []) {
    const url = (e.link || []).find((l: { rel: string; href: string }) => l.rel === "alternate")?.href || "";
    entries.push({
      id: e.id?.$t || "",
      kind: "post",
      title: e.title?.$t || "",
      published: e.published?.$t || "",
      updated: e.updated?.$t || e.published?.$t || "",
      author: e.author?.[0]?.name?.$t || "Admin@Vaish",
      url,
      labels: (e.category || []).map((c: { term: string }) => c.term).filter(Boolean),
      html: e.content?.$t || e.summary?.$t || "",
    });
  }

  for (const e of pagesJson.feed?.entry ?? []) {
    const url = (e.link || []).find((l: { rel: string; href: string }) => l.rel === "alternate")?.href || "";
    entries.push({
      id: e.id?.$t || "",
      kind: "page",
      title: e.title?.$t || "",
      published: e.published?.$t || "",
      updated: e.updated?.$t || e.published?.$t || "",
      author: e.author?.[0]?.name?.$t || "Admin@Vaish",
      url,
      labels: [],
      html: e.content?.$t || e.summary?.$t || "",
    });
  }

  for (const e of commentsJson.feed?.entry ?? []) {
    const inReply = e["thr$in-reply-to"]?.href || "";
    entries.push({
      id: e.id?.$t || "",
      kind: "comment",
      title: e.title?.$t || "",
      published: e.published?.$t || "",
      updated: e.updated?.$t || e.published?.$t || "",
      author: e.author?.[0]?.name?.$t || "Anonymous",
      url: "",
      labels: [],
      html: e.content?.$t || "",
      inReplyToHref: inReply,
    });
  }

  return entries;
}

function parseBloggerXml(xmlPath: string): RawEntry[] {
  const xmlText = fs.readFileSync(xmlPath, "utf8");
  const parser = new XMLParser({
    ignoreAttributes: false,
    attributeNamePrefix: "@_",
    textNodeName: "#text",
    parseTagValue: false,
  });
  const doc = parser.parse(xmlText);
  const rawEntries = doc?.feed?.entry;
  const list = Array.isArray(rawEntries) ? rawEntries : rawEntries ? [rawEntries] : [];

  const entries: RawEntry[] = [];
  for (const e of list) {
    const categories = Array.isArray(e.category) ? e.category : e.category ? [e.category] : [];
    const kindCat = categories.find((c: { "@_scheme"?: string; "@_term"?: string }) =>
      String(c["@_scheme"] || "").includes("#kind")
    );
    const kindTerm = String(kindCat?.["@_term"] || "");

    let kind: RawEntry["kind"] | null = null;
    if (kindTerm.endsWith("#post") || (!kindTerm && e.link)) kind = "post";
    else if (kindTerm.endsWith("#page")) kind = "page";
    else if (kindTerm.endsWith("#comment")) kind = "comment";
    else continue; // skip settings / template entries

    // Skip draft posts without alternate URL
    const links = Array.isArray(e.link) ? e.link : e.link ? [e.link] : [];
    const altLink = links.find((l: { "@_rel"?: string; "@_href"?: string }) => l["@_rel"] === "alternate");
    const url = altLink?.["@_href"] || "";
    if (kind === "post" && !url) continue;

    const labels = categories
      .filter((c: { "@_scheme"?: string }) => String(c["@_scheme"] || "").includes("atom/ns#"))
      .map((c: { "@_term"?: string }) => String(c["@_term"] || "").trim())
      .filter(Boolean);

    const html = typeof e.content === "object" ? String(e.content["#text"] || "") : String(e.content || "");
    const title = typeof e.title === "object" ? String(e.title["#text"] || "") : String(e.title || "");
    const authorName =
      typeof e.author === "object"
        ? String(e.author?.name?.["#text"] || e.author?.name || "Admin@Vaish")
        : "Admin@Vaish";

    const inReply = e["thr:in-reply-to"]?.["@_href"] || "";

    entries.push({
      id: String(e.id || ""),
      kind,
      title,
      published: String(e.published || ""),
      updated: String(e.updated || e.published || ""),
      author: authorName,
      url,
      labels,
      html,
      inReplyToHref: inReply ? String(inReply) : undefined,
    });
  }
  return entries;
}

function findXmlBackupFile(explicitArg?: string): string | null {
  if (explicitArg && fs.existsSync(explicitArg)) return path.resolve(explicitArg);
  if (fs.existsSync(IMPORT_DIR)) {
    const xmlFiles = fs.readdirSync(IMPORT_DIR).filter((f) => f.toLowerCase().endsWith(".xml"));
    if (xmlFiles.length > 0) return path.join(IMPORT_DIR, xmlFiles[0]);
  }
  const rootXml = fs.readdirSync(ROOT_DIR).filter((f) => /^blog-.*\.xml$/i.test(f) || f === "blogger-backup.xml");
  if (rootXml.length > 0) return path.join(ROOT_DIR, rootXml[0]);
  return null;
}

function extractPasswords(text: string): string[] {
  const passwords = new Set<string>();
  const matches = text.matchAll(/(?:password|pass|pw)\s*[:=\-]\s*([A-Za-z0-9_@#.\-]{3,40})/gi);
  for (const m of matches) {
    const val = m[1].trim();
    if (!["download", "here", "link", "none", "http", "https"].includes(val.toLowerCase())) {
      passwords.add(val);
    }
  }
  return [...passwords];
}

function extractCompatibility(text: string, labels: string[]): string[] {
  const tags = new Set<string>();
  const full = `${text} ${labels.join(" ")}`;
  if (/pes\s*2017/i.test(full)) tags.add("PES 2017");
  if (/pes\s*2018/i.test(full)) tags.add("PES 2018");
  if (/pes\s*2020/i.test(full)) tags.add("PES 2020");
  if (/pes\s*2021/i.test(full)) tags.add("PES 2021");
  if (/efootball|pes\s*2022/i.test(full)) tags.add("eFootball / PES 2022");
  if (/\bcpk\b/i.test(full)) tags.add("CPK Format");
  if (/\bsider\b/i.test(full)) tags.add("Sider Compatible");
  if (/low\s*[\s\/,&]+\s*med/i.test(full)) tags.add("Low / Med / High PC");
  return [...tags];
}

function extractCredits(text: string): string[] {
  const credits: string[] = [];
  const lines = text.split(/\n+/).map((l) => l.trim()).filter(Boolean);
  let capture = false;
  for (const line of lines) {
    if (/^credits?\b[:\-]?/i.test(line)) {
      const rest = line.replace(/^credits?\b[:\-]?\s*/i, "").trim();
      if (rest) credits.push(rest);
      capture = true;
      continue;
    }
    if (capture) {
      if (/^(?:how to|install|features|download|password|pass|note|mirror)\b/i.test(line) || line.length > 90) {
        capture = false;
      } else {
        credits.push(line);
      }
    }
  }
  return [...new Set(credits)].slice(0, 20);
}

function parseTeamPage(pages: RawEntry[]): TeamMember[] {
  const teamPage = pages.find((p) => p.url.includes("team-members.html") || p.title.toUpperCase().includes("TEAM MEMBERS"));
  if (!teamPage) return [];
  const $ = cheerio.load(teamPage.html);
  $("script, style").remove();

  const lines: string[] = [];
  $("h1, h2, h3, h4, p, div").each((_, el) => {
    const lineText = $(el).text().replace(/\u00a0/g, " ").replace(/\s+/g, " ").trim();
    const href = $(el).find("a[href]").first().attr("href")?.trim();
    if (lineText) {
      lines.push(href ? `${lineText}|||${href}` : lineText);
    }
  });

  const members: TeamMember[] = [];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].split("|||")[0].trim();
    if (/^contact:/i.test(line)) continue;
    const match = line.match(/^([A-Z][A-Z0-9\s]{1,30}?)\s*\((.+)\)$/i);
    if (!match) continue;

    const name = match[1].trim();
    const rolesRaw = match[2].replace(/:\)+$/, "").trim();
    const roles = rolesRaw
      .split(",")
      .map((r) => r.replace(/:\)+$/, "").trim())
      .filter(Boolean);

    let contactUrl: string | undefined;
    const next = lines[i + 1];
    if (next && /^contact:/i.test(next)) {
      contactUrl = next.split("|||")[1]?.trim();
      if (!contactUrl) {
        const urlMatch = next.match(/https?:\/\/\S+/i);
        contactUrl = urlMatch?.[0];
      }
    }

    members.push({ name, roles, contactUrl });
  }

  return members;
}

async function runMigration() {
  ensureDirs();

  const xmlArgIndex = process.argv.indexOf("--xml");
  const xmlPath = findXmlBackupFile(xmlArgIndex !== -1 ? process.argv[xmlArgIndex + 1] : undefined);

  const source: MigrationReport["source"] = xmlPath ? "blogger-xml" : "blogger-public-feed";
  console.log(`[PES Unity Migrator] Source: ${source}${xmlPath ? ` (${xmlPath})` : ` (${BLOG_BASE})`}`);

  const rawEntries = xmlPath ? parseBloggerXml(xmlPath) : await fetchFromPublicFeeds();
  // Process posts oldest-first so original post slugs remain canonical over later duplicates (e.g., *_15)
  const postEntries = rawEntries
    .filter((e) => e.kind === "post")
    .sort((a, b) => new Date(a.published).getTime() - new Date(b.published).getTime());
  const pageEntries = rawEntries.filter((e) => e.kind === "page");
  const commentEntries = rawEntries.filter((e) => e.kind === "comment");

  console.log(`[PES Unity Migrator] Discovered ${postEntries.length} posts, ${pageEntries.length} pages, ${commentEntries.length} comments.`);

  const report: MigrationReport = {
    generatedAt: new Date().toISOString(),
    source,
    totalDiscoveredPosts: postEntries.length,
    successfullyImportedPosts: 0,
    uniqueCanonicalPosts: 0,
    failedImports: [],
    duplicatePosts: [],
    totalImageReferences: 0,
    uniqueExternalImages: 0,
    base64ImagesExtracted: 0,
    downloadedLocalImages: 0,
    missingImages: [],
    brokenOrSuspiciousLinks: [],
    totalPreservedDownloadLinks: 0,
    totalCommentsDiscovered: commentEntries.length,
    preservedComments: 0,
    filteredSpamComments: 0,
    discoveredLabels: [],
    normalizedCategories: [],
    urlMappingsCount: 0,
    postsFlaggedForReview: [],
  };

  // Group verified non-spam comments by post URL
  const commentsByPostUrl = new Map<string, MigratedComment[]>();
  for (const c of commentEntries) {
    if (isSpamComment(c.author, c.html)) {
      report.filteredSpamComments += 1;
      continue;
    }
    const targetUrl = (c.inReplyToHref || "").replace(/^http:/, "https:");
    if (!targetUrl) continue;
    const $c = cheerio.load(c.html);
    $c("script, style").remove();
    const list = commentsByPostUrl.get(targetUrl) ?? [];
    list.push({
      id: c.id.split(".").pop() || crypto.randomUUID(),
      author: c.author,
      publishedAt: c.published,
      bodyHtml: $c.root().html() || c.html,
      bodyText: $c.text().trim(),
    });
    commentsByPostUrl.set(targetUrl, list);
    report.preservedComments += 1;
  }

  const imageCache = new Map<string, MigratedImage>();
  const migratedPosts: MigratedPost[] = [];
  const seenContentHashes = new Map<string, { slug: string; originalPath: string; title: string }>();
  const labelCounts = new Map<string, number>();

  for (const entry of postEntries) {
    try {
      const numericId = entry.id.match(/post-(\d+)/)?.[1] || crypto.createHash("md5").update(entry.id || entry.url).digest("hex").slice(0, 12);
      const { originalPath, slug } = extractSlugFromUrl(entry.url, numericId);

      // Load raw HTML
      const $ = cheerio.load(entry.html || "", null, false);
      $("script, style, object, embed").not("iframe").each((_, el) => {
        // Remove inline script/style injections from WYSIWYG pastes while leaving structural HTML
        $(el).remove();
      });

      // Extract clean plain text BEFORE injecting fallback notices for missing images
      const htmlWithLineBreaks = ($.root().html() || "").replace(/<\/(?:div|p|h[1-6]|li|tr|blockquote)>|<br\s*\/?>/gi, "\n");
      const rawTextWithNewlines = cheerio.load(htmlWithLineBreaks).text().replace(/\u00a0/g, " ");
      const plainText = stripCombiningDiacritics(rawTextWithNewlines.normalize("NFKC")).replace(/\s+/g, " ").trim();

      const needsReview: string[] = [];

      // Normalize empty title (e.g. post #61)
      const rawTitle = entry.title || "";
      let title = stripCombiningDiacritics(rawTitle);
      if (rawTitle !== title && rawTitle.length > 0) {
        needsReview.push("Title contained combining Unicode diacritics (normalized for display while retaining rawTitle)");
      }
      if (!title) {
        const firstLine = $.text().replace(/\u00a0/g, " ").trim().split(/\n+/)[0]?.trim() || "";
        title = firstLine ? firstLine.slice(0, 80) : slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
        needsReview.push("Original Blogger post had an empty <title>; derived display title from body/slug");
      }

      // Extract embeds before sanitizing links
      const embeds: MigratedEmbed[] = [];
      $("iframe").each((_, el) => {
        const src = $(el).attr("src") || "";
        if (!src) {
          $(el).remove();
          return;
        }
        const ytId = extractYouTubeId(src);
        if (ytId) {
          const embedSrc = `https://www.youtube.com/embed/${ytId}`;
          embeds.push({ type: "youtube", src: embedSrc, videoId: ytId, title });
          $(el).replaceWith(
            `<div class="video-embed-wrapper"><iframe src="${embedSrc}" title="${title.replace(/"/g, "&quot;")}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>`
          );
        } else if (src.includes("blogger.com/video.g")) {
          embeds.push({ type: "blogger-video", src, title });
          needsReview.push("Contains legacy Blogger-hosted video iframe (blogger.com/video.g)");
          $(el).replaceWith(
            `<div class="video-embed-wrapper video-embed-legacy"><iframe src="${src}" title="${title.replace(/"/g, "&quot;")}" loading="lazy" allowfullscreen></iframe><p class="video-fallback-note">Legacy Blogger video player — <a href="${src}" target="_blank" rel="noopener noreferrer">open video source</a></p></div>`
          );
        } else {
          embeds.push({ type: "iframe", src, title });
        }
      });

      // Extract download links
      const downloads: MigratedDownload[] = [];
      const seenDownloadUrls = new Set<string>();
      $("a[href]").each((_, el) => {
        const rawHref = ($(el).attr("href") || "").trim();
        if (!rawHref) return;
        if (isNonDownloadLink(rawHref)) return;

        // Ignore pure internal anchors or self-links unless clearly a download redirector
        const textLabel = $(el).text().replace(/\u00a0/g, " ").replace(/\s+/g, " ").trim();
        const imgInside = $(el).find("img");
        let label = textLabel || (imgInside.attr("alt") || "").trim();
        if (!label) {
          const prevText = $(el).parent().prev().text().trim();
          label = prevText && prevText.length < 40 ? prevText : "Download Mirror";
        }
        // Clean raw URL used as link text if short
        if (/^https?:\/\//i.test(label) && label.length > 48) {
          label = "Download Link";
        }

        // Check if link looks suspicious/broken
        if (rawHref.includes("ENTER-SLIDE") || rawHref === "#") {
          report.brokenOrSuspiciousLinks.push({ postSlug: slug, url: rawHref, reason: "Placeholder template link" });
          return;
        }

        if (!seenDownloadUrls.has(rawHref)) {
          seenDownloadUrls.add(rawHref);
          const { provider, kind, host } = inferProviderFromUrlAndLabel(rawHref, label);
          downloads.push({ label, url: rawHref, provider, kind, host });
          if (kind === "shortener") {
            needsReview.push(`Uses link shortener (${host}) for original download URL`);
          }
        }
        // Ensure all retained external links open safely
        if (rawHref.startsWith("http")) {
          $(el).attr("target", "_blank");
          $(el).attr("rel", "noopener noreferrer");
        }
      });
      report.totalPreservedDownloadLinks += downloads.length;

      // Process & localize images concurrently per post (batch size 8)
      const images: MigratedImage[] = [];
      const imgElements = $("img").toArray();
      const validImgTargets = imgElements
        .map((el, idx) => ({
          el,
          idx,
          src: ($(el).attr("src") || "").trim(),
          alt: ($(el).attr("alt") || `${title} preview ${idx + 1}`).trim(),
        }))
        .filter((item) => {
          if (!item.src) {
            $(item.el).remove();
            return false;
          }
          report.totalImageReferences += 1;
          return true;
        });

      const resolvedImages: Array<{ item: (typeof validImgTargets)[number]; imgRecord: MigratedImage }> = [];
      for (let b = 0; b < validImgTargets.length; b += 8) {
        const batch = validImgTargets.slice(b, b + 8);
        const batchResults = await Promise.all(
          batch.map(async (item) => ({
            item,
            imgRecord: await downloadAndOptimizeImage(item.src, slug, item.idx + 1, item.alt, imageCache, report),
          }))
        );
        resolvedImages.push(...batchResults);
      }

      for (const { item, imgRecord } of resolvedImages) {
        const el = item.el;
        images.push(imgRecord);

        if (imgRecord.status === "local" && imgRecord.localPath) {
          $(el).attr("src", imgRecord.localPath);
          $(el).attr("data-original-src", imgRecord.originalUrl);
          $(el).attr("loading", "lazy");
          $(el).removeAttr("border");
          $(el).removeAttr("width");
          $(el).removeAttr("height");
          if (imgRecord.width) $(el).attr("width", String(imgRecord.width));
          if (imgRecord.height) $(el).attr("height", String(imgRecord.height));
          $(el).removeAttr("data-original-width");
          $(el).removeAttr("data-original-height");
          const parentA = $(el).parent("a");
          if (parentA.length) {
            const parentHref = parentA.attr("href") || "";
            if (detectImageHostOrButtonImage(parentHref)) {
              parentA.attr("href", imgRecord.localPath);
              parentA.removeAttr("style");
            }
          }
        } else {
          needsReview.push(`Missing external image (${imgRecord.error || "unavailable"}): ${imgRecord.originalUrl}`);
          $(el).replaceWith(
            `<div class="migrated-image-unavailable" data-original-src="${imgRecord.originalUrl.replace(/"/g, "&quot;")}"><span>Original preview image is no longer hosted by the external provider (${imgRecord.error || "unavailable"}).</span></div>`
          );
        }
      }
      if ((migratedPosts.length + 1) % 10 === 0 || migratedPosts.length + 1 === postEntries.length) {
        console.log(`[PES Unity Migrator] Processed ${migratedPosts.length + 1}/${postEntries.length} posts...`);
      }

      // Clean inline WYSIWYG styles that break dark theme legibility while keeping alignment/structure
      $("[style]").each((_, el) => {
        const style = $(el).attr("style") || "";
        // Preserve text-align center only if helpful, strip black text / white background / fixed font-family
        const isCentered = /text-align\s*:\s*center/i.test(style);
        $(el).removeAttr("style");
        if (isCentered && ($(el).is("div") || $(el).is("p") || $(el).is("h2") || $(el).is("h3"))) {
          $(el).attr("data-align", "center");
        }
      });
      $("font").each((_, el) => {
        $(el).replaceWith($(el).html() || "");
      });
      $("h1").each((_, el) => {
        const inner = $(el).html() || "";
        $(el).replaceWith(`<h2>${inner}</h2>`);
      });

      const cleanHtml = $.root().html()?.trim() || "";
      const excerptSource = plainText
        .replace(/https?:\/\/\S+/g, "")
        .replace(/\s+/g, " ")
        .trim();
      const excerpt =
        excerptSource.length > 185
          ? `${excerptSource.slice(0, 182).trimEnd()}...`
          : excerptSource || `${title} — migrated PES Unity release archive.`;

      const passwords = extractPasswords(plainText);
      const compatibility = extractCompatibility(plainText, entry.labels);
      const credits = extractCredits(rawTextWithNewlines);

      for (const lbl of entry.labels) {
        labelCounts.set(lbl, (labelCounts.get(lbl) ?? 0) + 1);
      }

      const classification = classifyPost({
        title,
        bodyText: plainText,
        originalLabels: entry.labels,
      });

      // Pick best featured image (prefer non-button, reasonably sized local image)
      const featuredImage =
        images.find(
          (img) =>
            img.status === "local" &&
            !img.originalUrl.toLowerCase().includes("creativecommons") &&
            !img.originalUrl.toLowerCase().includes("green_button") &&
            !img.originalUrl.toLowerCase().includes("click-here-to-download") &&
            !img.originalUrl.toLowerCase().includes("mega.png") &&
            (img.width === undefined || img.width >= 150)
        ) ??
        images.find((img) => img.status === "local") ??
        null;

      // Check exact content duplicate
      const contentHash = crypto.createHash("sha256").update(entry.html || "").digest("hex");
      let duplicateOf: string | undefined;
      const existingDup = seenContentHashes.get(contentHash);
      if (existingDup) {
        duplicateOf = existingDup.slug;
        report.duplicatePosts.push({
          duplicateSlug: slug,
          duplicatePath: originalPath,
          canonicalSlug: existingDup.slug,
          canonicalPath: existingDup.originalPath,
          title,
        });
        needsReview.push(`Exact duplicate of ${existingDup.slug}`);
      } else {
        seenContentHashes.set(contentHash, { slug, originalPath, title });
      }

      const words = plainText ? plainText.split(/\s+/).filter(Boolean).length : 0;
      const readingTimeMinutes = Math.max(1, Math.ceil(words / 200));

      const normalizedHttpsUrl = entry.url.replace(/^http:/, "https:");
      const postComments = commentsByPostUrl.get(normalizedHttpsUrl) ?? [];

      const postObj: MigratedPost = {
        id: numericId,
        bloggerId: entry.id,
        slug,
        originalUrl: normalizedHttpsUrl,
        originalPath,
        title,
        rawTitle,
        excerpt,
        publishedAt: entry.published,
        updatedAt: entry.updated,
        author: entry.author,
        originalLabels: entry.labels,
        gameEdition: classification.gameEdition,
        primaryCategory: classification.primaryCategory,
        primaryCategorySlug: classification.primaryCategorySlug,
        categories: classification.categories,
        featuredImage,
        images,
        embeds,
        downloads,
        passwords,
        compatibility,
        credits,
        rawHtml: entry.html,
        cleanHtml,
        comments: postComments,
        duplicateOf,
        popularRank: POPULAR_SLUGS[slug],
        featuredOnHome: FEATURED_SLUGS.has(slug),
        needsReview,
        wordCount: words,
        readingTimeMinutes,
      };

      if (needsReview.length > 0) {
        report.postsFlaggedForReview.push({
          slug,
          title,
          reasons: needsReview,
        });
      }

      migratedPosts.push(postObj);
      report.successfullyImportedPosts += 1;
    } catch (err) {
      report.failedImports.push({
        id: entry.id,
        url: entry.url,
        reason: err instanceof Error ? err.message : String(err),
      });
    }
  }

  // Sort newest first
  migratedPosts.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());

  // Clean old post JSON files so re-runs are 100% clean & idempotent
  for (const existing of fs.readdirSync(POSTS_DIR)) {
    if (existing.endsWith(".json")) fs.unlinkSync(path.join(POSTS_DIR, existing));
  }
  for (const post of migratedPosts) {
    fs.writeFileSync(path.join(POSTS_DIR, `${post.slug}.json`), JSON.stringify(post, null, 2));
  }

  // Write unified index for fast static build reads
  fs.writeFileSync(path.join(CONTENT_DIR, "posts-index.json"), JSON.stringify(migratedPosts, null, 2));

  // Build category summaries (normalized + original labels + editions)
  const uniqueCanonical = migratedPosts.filter((p) => !p.duplicateOf);
  report.uniqueCanonicalPosts = uniqueCanonical.length;

  const categorySummaries: CategorySummary[] = [];
  for (const cat of NORMALIZED_CATEGORIES) {
    const count = uniqueCanonical.filter((p) => p.categories.includes(cat.slug)).length;
    if (count > 0) {
      categorySummaries.push({
        slug: cat.slug,
        name: cat.name,
        kind: "normalized",
        description: cat.description,
        postCount: count,
      });
    }
  }

  for (const [label, count] of [...labelCounts.entries()].sort((a, b) => b[1] - a[1])) {
    const slug = slugifyLabel(label);
    if (!categorySummaries.some((c) => c.slug === slug)) {
      categorySummaries.push({
        slug,
        name: label,
        kind: "label",
        originalLabel: label,
        description: `Original PES Unity Blogger label "${label}" archive (${count} preserved posts).`,
        postCount: count,
      });
    }
  }

  fs.writeFileSync(path.join(CATEGORIES_DIR, "categories.json"), JSON.stringify(categorySummaries, null, 2));

  // Write team members extracted from /p/team-members.html
  const teamMembers = parseTeamPage(pageEntries);
  fs.writeFileSync(path.join(PAGES_DIR, "team.json"), JSON.stringify(teamMembers, null, 2));

  // Finalize report counts
  report.uniqueExternalImages = [...imageCache.values()].filter((i) => !i.isBase64).length;
  report.discoveredLabels = [...labelCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([label, count]) => ({ label, count }));
  report.normalizedCategories = categorySummaries
    .filter((c) => c.kind === "normalized")
    .map((c) => ({ slug: c.slug, name: c.name, count: c.postCount }));
  report.urlMappingsCount = migratedPosts.length + labelCounts.size + 6;

  fs.writeFileSync(path.join(MIGRATION_DIR, "report.json"), JSON.stringify(report, null, 2));

  // Human-readable markdown report
  const mdReport = [
    `# PES Unity Blogger Migration Report`,
    ``,
    `- **Generated**: ${report.generatedAt}`,
    `- **Source**: \`${report.source}\``,
    `- **Total Discovered Posts**: ${report.totalDiscoveredPosts}`,
    `- **Successfully Imported Posts**: ${report.successfullyImportedPosts}`,
    `- **Unique Canonical Posts**: ${report.uniqueCanonicalPosts}`,
    `- **Failed Imports**: ${report.failedImports.length}`,
    `- **Duplicate Posts**: ${report.duplicatePosts.length}`,
    `- **Total Image References**: ${report.totalImageReferences}`,
    `- **Unique External Image URLs**: ${report.uniqueExternalImages}`,
    `- **Inline Base64 Images Extracted**: ${report.base64ImagesExtracted}`,
    `- **Optimized Local Images Saved**: ${report.downloadedLocalImages}`,
    `- **Missing / Expired External Images**: ${report.missingImages.length}`,
    `- **Preserved Download Links**: ${report.totalPreservedDownloadLinks}`,
    `- **Comments Preserved / Spam Filtered**: ${report.preservedComments} kept / ${report.filteredSpamComments} spam filtered`,
    ``,
    `## Duplicate Posts`,
    ...report.duplicatePosts.map(
      (d) => `- \`${d.duplicatePath}\` is an exact content duplicate of \`${d.canonicalPath}\` (*${d.title}*)`
    ),
    ``,
    `## Original Blogger Labels Discovered (${report.discoveredLabels.length})`,
    ...report.discoveredLabels.map((l) => `- **${l.label}**: ${l.count} posts`),
    ``,
    `## Normalized Categories Populated (${report.normalizedCategories.length})`,
    ...report.normalizedCategories.map((c) => `- **${c.name}** (\`/category/${c.slug}\`): ${c.count} posts`),
    ``,
    `## Missing / Expired External Images (${report.missingImages.length})`,
    ...report.missingImages.map((m) => `- \`${m.postSlug}\`: ${m.originalUrl} (${m.statusOrError})`),
    ``,
    `## Posts Flagged for Review (${report.postsFlaggedForReview.length})`,
    ...report.postsFlaggedForReview.map((p) => `- **${p.title}** (\`${p.slug}\`): ${p.reasons.join("; ")}`),
  ].join("\n");

  fs.writeFileSync(path.join(MIGRATION_DIR, "MIGRATION_REPORT.md"), mdReport);

  console.log(`[PES Unity Migrator] Completed! Imported ${report.successfullyImportedPosts}/${report.totalDiscoveredPosts} posts.`);
  console.log(`[PES Unity Migrator] Local images: ${report.downloadedLocalImages}, Missing external images: ${report.missingImages.length}`);
}

runMigration().catch((err) => {
  console.error("[PES Unity Migrator] Fatal error:", err);
  process.exit(1);
});

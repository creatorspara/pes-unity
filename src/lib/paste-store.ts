import crypto from "node:crypto";
import { del, get, put } from "@vercel/blob";
import type { CreatePastePayload, DetectedLink, PasteExpiry, PasteItem } from "@/types/paste";

// In-memory fallback for local dev or tests when BLOB_READ_WRITE_TOKEN is not in the environment
const memoryStore = new Map<string, PasteItem>();

function generateId(): string {
  const chars = "23456789abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ";
  let id = "";
  const randomBytes = crypto.randomBytes(7);
  for (let i = 0; i < 7; i++) {
    id += chars[randomBytes[i] % chars.length];
  }
  return id;
}

export function hashPassword(password: string): string {
  return crypto.createHash("sha256").update(password.trim()).digest("hex");
}

export function normalizePassword(password: string): string {
  let cleaned = password.trim();
  // Strip protocol if it looks like a URL
  cleaned = cleaned.replace(/^https?:\/\//i, "");
  // Strip www.
  cleaned = cleaned.replace(/^www\./i, "");
  // Strip trailing slashes
  cleaned = cleaned.replace(/\/+$/, "");
  return cleaned.trim();
}

export function detectDownloadLinks(content: string): DetectedLink[] {
  const urlRegex = /(https?:\/\/[^\s"'<>]+)/gi;
  const matches = content.match(urlRegex) || [];
  const links: DetectedLink[] = [];
  const seen = new Set<string>();

  for (const rawUrl of matches) {
    const cleanUrl = rawUrl.replace(/[.,;:)\]]+$/, "");
    if (seen.has(cleanUrl)) continue;
    seen.add(cleanUrl);

    const lower = cleanUrl.toLowerCase();
    let provider = "Download Link";
    if (lower.includes("mediafire.com")) provider = "MediaFire";
    else if (lower.includes("mega.nz") || lower.includes("mega.co.nz")) provider = "MEGA";
    else if (lower.includes("drive.google.com")) provider = "Google Drive";
    else if (lower.includes("modsfire.com")) provider = "Modsfire";
    else if (lower.includes("pixeldrain.com")) provider = "Pixeldrain";
    else if (lower.includes("1fichier.com")) provider = "1fichier";
    else if (lower.includes("sharemods.com")) provider = "ShareMods";
    else if (lower.includes("zippyshare.com")) provider = "Zippyshare";
    else if (lower.includes("youtube.com") || lower.includes("youtu.be")) provider = "YouTube";
    else if (lower.includes("github.com")) provider = "GitHub";
    else if (lower.includes("archive.org")) provider = "Internet Archive";
    else continue;

    links.push({
      url: cleanUrl,
      provider,
      label: provider === "YouTube" ? "Watch Video" : `Download via ${provider}`,
    });
  }

  return links;
}

function calculateExpiry(expiry?: PasteExpiry): { expiresAt: string | null; burnAfterRead: boolean } {
  if (expiry === "burn") {
    return { expiresAt: null, burnAfterRead: true };
  }
  if (!expiry || expiry === "never") {
    return { expiresAt: null, burnAfterRead: false };
  }

  const now = Date.now();
  let ms = 0;
  if (expiry === "10m") ms = 10 * 60 * 1000;
  else if (expiry === "1h") ms = 60 * 60 * 1000;
  else if (expiry === "1d") ms = 24 * 60 * 60 * 1000;
  else if (expiry === "7d") ms = 7 * 24 * 60 * 60 * 1000;
  else if (expiry === "30d") ms = 30 * 24 * 60 * 60 * 1000;

  return {
    expiresAt: ms > 0 ? new Date(now + ms).toISOString() : null,
    burnAfterRead: false,
  };
}

export async function createPaste(payload: CreatePastePayload): Promise<PasteItem> {
  const content = (payload.content || "").trim();
  if (!content) {
    throw new Error("Paste content cannot be empty.");
  }

  const id = generateId();
  const { expiresAt, burnAfterRead } = calculateExpiry(payload.expiry);
  const detectedLinks = detectDownloadLinks(content);
  const password = payload.password?.trim();
  const passwordHash = password ? hashPassword(password) : undefined;
  const passwordNormalizedHash = password ? hashPassword(normalizePassword(password)) : undefined;
  const passwordHint = payload.passwordHint?.trim() || undefined;

  const item: PasteItem = {
    id,
    title: (payload.title || "").trim() || "Untitled Paste",
    content,
    syntax: payload.syntax || "text",
    passwordHash,
    passwordNormalizedHash,
    passwordHint,
    hasPassword: Boolean(passwordHash),
    burnAfterRead,
    views: 0,
    expiresAt,
    createdAt: new Date().toISOString(),
    sizeBytes: Buffer.byteLength(content, "utf8"),
    detectedLinks,
  };

  // If BLOB_READ_WRITE_TOKEN is configured in Vercel, upload to Blob store
  if (process.env.BLOB_READ_WRITE_TOKEN) {
    try {
      await put(`pastes/${id}.json`, JSON.stringify(item), {
        access: "public",
        addRandomSuffix: false,
        contentType: "application/json",
      });
    } catch (err) {
      console.warn("[PasteStore] Vercel Blob put failed, falling back to memory:", err);
      memoryStore.set(id, item);
    }
  } else {
    memoryStore.set(id, item);
  }

  return item;
}

export async function getPaste(id: string, options?: { rawPassword?: string; incrementView?: boolean }): Promise<{
  paste: PasteItem | null;
  requiresPassword?: boolean;
  isExpired?: boolean;
}> {
  let item: PasteItem | null = null;

  if (process.env.BLOB_READ_WRITE_TOKEN) {
    try {
      const blobResult = await get(`pastes/${id}.json`, { access: "public" });
      if (blobResult && blobResult.statusCode === 200) {
        const text = await new Response(blobResult.stream).text();
        item = JSON.parse(text) as PasteItem;
      }
    } catch {
      item = memoryStore.get(id) || null;
    }
  } else {
    item = memoryStore.get(id) || null;
  }

  if (!item) {
    return { paste: null };
  }

  // Check expiration
  if (item.expiresAt) {
    const expired = new Date(item.expiresAt).getTime() < Date.now();
    if (expired) {
      // Clean up expired blob if possible
      if (process.env.BLOB_READ_WRITE_TOKEN) {
        try {
          await del(`pastes/${id}.json`);
        } catch {}
      }
      memoryStore.delete(id);
      return { paste: null, isExpired: true };
    }
  }

  // Check password protection
  if (item.hasPassword && item.passwordHash) {
    let isCorrect = false;
    if (options?.rawPassword) {
      const input = options.rawPassword.trim();
      const inputHash = hashPassword(input);
      const normalizedInputHash = hashPassword(normalizePassword(input));

      if (inputHash === item.passwordHash) {
        isCorrect = true;
      } else if (item.passwordNormalizedHash && normalizedInputHash === item.passwordNormalizedHash) {
        isCorrect = true;
      }
    }

    if (!isCorrect) {
      // Return metadata without content, keeping the password hint visible
      return {
        paste: {
          ...item,
          content: "",
          detectedLinks: [],
        },
        requiresPassword: true,
      };
    }
  }

  // Handle burn after read
  if (item.burnAfterRead) {
    if (process.env.BLOB_READ_WRITE_TOKEN) {
      try {
        await del(`pastes/${id}.json`);
      } catch {}
    }
    memoryStore.delete(id);
  } else if (options?.incrementView !== false) {
    // Increment view count
    item.views = (item.views || 0) + 1;
    if (process.env.BLOB_READ_WRITE_TOKEN) {
      try {
        await put(`pastes/${id}.json`, JSON.stringify(item), {
          access: "public",
          addRandomSuffix: false,
          contentType: "application/json",
        });
      } catch {}
    } else {
      memoryStore.set(id, item);
    }
  }

  return { paste: item, requiresPassword: false };
}

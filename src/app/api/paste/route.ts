import { NextResponse } from "next/server";
import { createPaste } from "@/lib/paste-store";
import type { CreatePastePayload } from "@/types/paste";

export async function POST(request: Request) {
  try {
    const body: CreatePastePayload = await request.json();

    if (!body.content || typeof body.content !== "string" || !body.content.trim()) {
      return NextResponse.json(
        { error: "Content is required to create a paste." },
        { status: 400 }
      );
    }

    if (body.content.length > 500_000) {
      return NextResponse.json(
        { error: "Paste content exceeds the 500KB limit." },
        { status: 413 }
      );
    }

    const paste = await createPaste(body);

    const host = request.headers.get("host") || "";
    const isSubdomain =
      host.startsWith("paste.") ||
      host.includes("paste-pesunity") ||
      host.includes("pesunity-paste");

    const baseUrl = host ? `https://${host}` : "";
    const shortUrl = isSubdomain ? `${baseUrl}/${paste.id}` : `https://paste-pesunity.vercel.app/${paste.id}`;
    const directUrl = `${baseUrl}/paste/${paste.id}`;
    const rawUrl = isSubdomain ? `${baseUrl}/raw/${paste.id}` : `${baseUrl}/api/paste/${paste.id}/raw`;

    return NextResponse.json({
      success: true,
      id: paste.id,
      title: paste.title,
      syntax: paste.syntax,
      hasPassword: paste.hasPassword,
      burnAfterRead: paste.burnAfterRead,
      expiresAt: paste.expiresAt,
      shortUrl,
      directUrl,
      rawUrl,
    });
  } catch (error) {
    console.error("[API Create Paste] Error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to create paste" },
      { status: 500 }
    );
  }
}

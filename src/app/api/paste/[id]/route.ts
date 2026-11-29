import { NextResponse } from "next/server";
import { getPaste } from "@/lib/paste-store";

interface RouteProps {
  params: Promise<{ id: string }>;
}

export async function GET(request: Request, { params }: RouteProps) {
  try {
    const { id } = await params;
    const { searchParams } = new URL(request.url);
    const password = searchParams.get("password") || undefined;

    const result = await getPaste(id, { rawPassword: password });

    if (!result.paste) {
      if (result.isExpired) {
        return NextResponse.json({ error: "This paste has expired and is no longer accessible." }, { status: 410 });
      }
      return NextResponse.json({ error: "Paste not found or has already been burned." }, { status: 404 });
    }

    if (result.requiresPassword) {
      return NextResponse.json({
        requiresPassword: true,
        paste: {
          id: result.paste.id,
          title: result.paste.title,
          syntax: result.paste.syntax,
          hasPassword: true,
          createdAt: result.paste.createdAt,
          views: result.paste.views,
          expiresAt: result.paste.expiresAt,
          burnAfterRead: result.paste.burnAfterRead,
          passwordHint: result.paste.passwordHint,
        },
      });
    }

    return NextResponse.json({
      requiresPassword: false,
      paste: result.paste,
    });
  } catch (error) {
    console.error("[API Get Paste] Error:", error);
    return NextResponse.json({ error: "Failed to load paste" }, { status: 500 });
  }
}

export async function POST(request: Request, { params }: RouteProps) {
  try {
    const { id } = await params;
    const body = await request.json().catch(() => ({}));
    const password = body.password || "";

    const result = await getPaste(id, { rawPassword: password });

    if (!result.paste) {
      if (result.isExpired) {
        return NextResponse.json({ error: "This paste has expired." }, { status: 410 });
      }
      return NextResponse.json({ error: "Paste not found." }, { status: 404 });
    }

    if (result.requiresPassword) {
      return NextResponse.json({ error: "Incorrect password. Please try again." }, { status: 401 });
    }

    return NextResponse.json({
      requiresPassword: false,
      paste: result.paste,
    });
  } catch (error) {
    console.error("[API Unlock Paste] Error:", error);
    return NextResponse.json({ error: "Failed to unlock paste" }, { status: 500 });
  }
}

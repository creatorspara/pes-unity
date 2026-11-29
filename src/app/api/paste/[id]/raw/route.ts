import { getPaste } from "@/lib/paste-store";

interface RouteProps {
  params: Promise<{ id: string }>;
}

export async function GET(request: Request, { params }: RouteProps) {
  const { id } = await params;
  const { searchParams } = new URL(request.url);
  const password = searchParams.get("password") || undefined;

  const result = await getPaste(id, { rawPassword: password });

  if (!result.paste) {
    return new Response("Paste not found, burned, or expired.", {
      status: 404,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }

  if (result.requiresPassword) {
    return new Response("This paste is password protected. Please view it in a browser and enter the password.", {
      status: 401,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }

  return new Response(result.paste.content, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store, max-age=0",
    },
  });
}

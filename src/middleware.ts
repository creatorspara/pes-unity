import { type NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const host = request.headers.get("host") || "";
  const url = request.nextUrl.clone();
  const { pathname } = url;

  // Skip static assets and internal next paths
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/images") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  // Check if current request is arriving at a paste subdomain
  const isPasteHost =
    host.startsWith("paste.") ||
    host.includes("paste-pesunity") ||
    host.includes("pesunity-paste") ||
    url.searchParams.get("__subdomain") === "paste";

  if (isPasteHost) {
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-is-paste-subdomain", "true");

    // Root on paste subdomain -> Paste Creator
    if (pathname === "/") {
      url.pathname = "/paste";
      return NextResponse.rewrite(url, { request: { headers: requestHeaders } });
    }

    // Direct paste short URL (e.g., /Xy9z12 or /p/Xy9z12) -> /paste/:id
    const shortMatch = pathname.match(/^\/(?:p\/)?([A-Za-z0-9_-]{6,16})$/);
    if (shortMatch && !["posts", "downloads", "category", "tutorials", "about", "contact", "search", "paste"].includes(shortMatch[1])) {
      url.pathname = `/paste/${shortMatch[1]}`;
      return NextResponse.rewrite(url, { request: { headers: requestHeaders } });
    }

    // Direct raw URL (/raw/:id) -> /api/paste/:id/raw
    const rawMatch = pathname.match(/^\/raw\/([A-Za-z0-9_-]{6,16})$/);
    if (rawMatch) {
      url.pathname = `/api/paste/${rawMatch[1]}/raw`;
      return NextResponse.rewrite(url, { request: { headers: requestHeaders } });
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};

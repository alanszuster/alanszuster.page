import { NextResponse, type NextRequest } from "next/server";

/**
 * English is the default language and has no prefix in its URLs ("/",
 * "/projects/x"); Polish lives under "/pl". The pages themselves sit under
 * app/[lang], so English requests are rewritten internally to "/en/...".
 * Visitors never see "/en": a request for it is redirected to the clean URL.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Next links the English social images at /en/.../opengraph-image, so those
  // must not be redirected to the clean URL.
  if (pathname.startsWith("/en/") && pathname.endsWith("/opengraph-image")) {
    return NextResponse.next();
  }

  if (pathname === "/en" || pathname.startsWith("/en/")) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }

  if (pathname === "/pl" || pathname.startsWith("/pl/")) {
    return NextResponse.next();
  }

  // Paths that start with a UUID belong to BotID (its challenge script and
  // proxy are rewritten by next.config), so they must pass untouched.
  if (/^\/[0-9a-f]{8}-[0-9a-f]{4}-/.test(pathname)) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/en${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Skip the API, Next internals, Vercel's own paths and anything that looks
  // like a file (favicon.ico, sitemap.xml, robots.txt, images, ...).
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};

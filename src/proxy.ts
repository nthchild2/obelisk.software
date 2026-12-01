import { NextResponse, type NextRequest } from "next/server";

/**
 * Maps the public addresses to the routes under app/[lang].
 *
 *   /work      → English (served from /en/work, the address stays /work)
 *   /es/work   → Spanish
 *   /en/work   → "I want English": remembers it and goes to /work
 *
 * A first visit with no remembered choice goes to Spanish when the browser
 * prefers Spanish. The choice is kept in the "lang" cookie.
 */
const COOKIE = "lang";
const ONE_YEAR = 60 * 60 * 24 * 365;

/** True when Spanish ranks above English in an Accept-Language header. */
function prefersSpanish(header: string | null): boolean {
  if (!header) return false;
  const ranked = header
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { lang: tag.toLowerCase().split("-")[0], q: q ? Number(q) : 1 };
    })
    .filter((entry) => entry.lang === "es" || entry.lang === "en")
    .sort((a, b) => b.q - a.q);
  return ranked[0]?.lang === "es";
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Share images are fetched by crawlers at their internal address.
  if (pathname.endsWith("/opengraph-image")) return NextResponse.next();

  if (pathname === "/en" || pathname.startsWith("/en/")) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.replace(/^\/en/, "") || "/";
    const response = NextResponse.redirect(url);
    response.cookies.set(COOKIE, "en", { path: "/", maxAge: ONE_YEAR, sameSite: "lax" });
    return response;
  }

  if (pathname === "/es" || pathname.startsWith("/es/")) return NextResponse.next();

  const choice = request.cookies.get(COOKIE)?.value;
  const spanish = choice
    ? choice === "es"
    : prefersSpanish(request.headers.get("accept-language"));

  const url = request.nextUrl.clone();
  const rest = pathname === "/" ? "" : pathname;

  if (spanish) {
    url.pathname = `/es${rest}`;
    return NextResponse.redirect(url);
  }

  url.pathname = `/en${rest}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Everything except Next's own files, Vercel's (analytics posts to /_vercel/insights/view),
  // API routes and files with an extension.
  matcher: ["/((?!_next|_vercel|api|.*\\..*).*)"],
};

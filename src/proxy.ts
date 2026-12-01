import { NextResponse, type NextRequest } from "next/server";
import { decodeSession, isAdminOnly, SESSION_COOKIE } from "@/lib/session";

/**
 * Optimistic route protection for the mock auth:
 * - /dashboard/* requires a session, otherwise → /login?from=…
 * - admin-only routes send members back to /dashboard
 * - signed-in visitors skip /login
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const session = decodeSession(request.cookies.get(SESSION_COOKIE)?.value);

  if (pathname.startsWith("/dashboard")) {
    if (!session) {
      const url = new URL("/login", request.url);
      url.searchParams.set("from", pathname + search);
      return NextResponse.redirect(url);
    }
    if (session.role !== "admin" && isAdminOnly(pathname)) {
      const url = new URL("/dashboard", request.url);
      url.searchParams.set("denied", "1");
      return NextResponse.redirect(url);
    }
  }

  if (pathname === "/login" && session) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/login"],
};

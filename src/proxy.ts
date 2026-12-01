import { NextResponse, type NextRequest } from "next/server";
import { isAdminOnly, SESSION_COOKIE, verifySessionToken } from "@/lib/session";

/**
 * Route protection, using the signed session cookie:
 * - /dashboard/* requires a valid session, otherwise → /login?from=…
 * - admin-only routes send members back to /dashboard
 * - signed-in visitors skip /login
 */
export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const session = await verifySessionToken(request.cookies.get(SESSION_COOKIE)?.value, process.env.SESSION_SECRET);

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

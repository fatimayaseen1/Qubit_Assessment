/**
 * Mock session helpers shared by the proxy (server) and the browser.
 *
 * The session is a small JSON payload stored in a cookie so `proxy.ts` can
 * redirect before a page renders. This is a demo: the cookie is not signed,
 * so it must not be treated as real security.
 */

export type Role = "admin" | "user";

export type Session = {
  id: string;
  name: string;
  email: string;
  role: Role;
  title: string;
};

export const SESSION_COOKIE = "glowdesk_session";

/** Seven days, in seconds. */
export const SESSION_MAX_AGE = 60 * 60 * 24 * 7;

/** Dashboard routes only admins may open. */
export const ADMIN_ONLY_ROUTES = ["/dashboard/users"];

export function encodeSession(session: Session) {
  return encodeURIComponent(JSON.stringify(session));
}

export function decodeSession(raw: string | undefined | null): Session | null {
  if (!raw) return null;
  try {
    const value = JSON.parse(decodeURIComponent(raw)) as Partial<Session>;
    if (!value.id || !value.email || (value.role !== "admin" && value.role !== "user")) return null;
    return value as Session;
  } catch {
    return null;
  }
}

export function isAdminOnly(pathname: string) {
  return ADMIN_ONLY_ROUTES.some((route) => pathname === route || pathname.startsWith(`${route}/`));
}

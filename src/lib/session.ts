/**
 * Session tokens shared by the proxy and the API routes.
 *
 * A token is `base64url(payload).base64url(HMAC-SHA256(payload, SESSION_SECRET))`.
 * It lives in an HttpOnly cookie, so the browser can't read or forge it:
 * changing the role inside the cookie breaks the signature.
 * Uses Web Crypto, so it runs in both the proxy and Node route handlers.
 */

export type Role = "admin" | "user";

export type Session = {
  id: string;
  name: string;
  email: string;
  role: Role;
  title: string;
  /** Expiry, in ms since epoch. */
  exp: number;
};

export const SESSION_COOKIE = "glowdesk_session";

/** Seven days, in seconds. */
export const SESSION_MAX_AGE = 60 * 60 * 24 * 7;

/** Dashboard routes only admins may open. */
export const ADMIN_ONLY_ROUTES = ["/dashboard/users"];

export function isAdminOnly(pathname: string) {
  return ADMIN_ONLY_ROUTES.some((route) => pathname === route || pathname.startsWith(`${route}/`));
}

const encoder = new TextEncoder();

function toBase64Url(bytes: Uint8Array) {
  let binary = "";
  bytes.forEach((b) => (binary += String.fromCharCode(b)));
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(value: string) {
  const base64 = value.replace(/-/g, "+").replace(/_/g, "/");
  const binary = atob(base64 + "=".repeat((4 - (base64.length % 4)) % 4));
  return Uint8Array.from(binary, (c) => c.charCodeAt(0));
}

async function hmac(data: string, secret: string) {
  const key = await crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, [
    "sign",
  ]);
  return new Uint8Array(await crypto.subtle.sign("HMAC", key, encoder.encode(data)));
}

/** Constant-time comparison of two byte arrays. */
function bytesEqual(a: Uint8Array, b: Uint8Array) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}

export async function createSessionToken(session: Omit<Session, "exp">, secret: string) {
  const payload: Session = { ...session, exp: Date.now() + SESSION_MAX_AGE * 1000 };
  const body = toBase64Url(encoder.encode(JSON.stringify(payload)));
  const signature = toBase64Url(await hmac(body, secret));
  return `${body}.${signature}`;
}

export async function verifySessionToken(token: string | undefined | null, secret: string | undefined) {
  if (!token || !secret) return null;
  const [body, signature] = token.split(".");
  if (!body || !signature) return null;

  try {
    const expected = await hmac(body, secret);
    if (!bytesEqual(expected, fromBase64Url(signature))) return null;

    const session = JSON.parse(new TextDecoder().decode(fromBase64Url(body))) as Session;
    if (session.role !== "admin" && session.role !== "user") return null;
    if (typeof session.exp !== "number" || session.exp < Date.now()) return null;
    return session;
  } catch {
    return null;
  }
}

import { NextResponse } from "next/server";
import { createSessionToken, SESSION_COOKIE, SESSION_MAX_AGE, type Session } from "@/lib/session";
import { getSessionSecret } from "./env";

/** Public user shape returned to the browser (no expiry, no password). */
export function toPublicUser(session: Omit<Session, "exp"> | Session) {
  const { id, name, email, role, title } = session;
  return { id, name, email, role, title };
}

/** JSON response that also sets a freshly signed, HttpOnly session cookie. */
export async function respondWithSession(session: Omit<Session, "exp">) {
  const token = await createSessionToken(session, getSessionSecret());
  const response = NextResponse.json({ user: toPublicUser(session) });
  response.cookies.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
  return response;
}

export function clearSessionCookie(response: NextResponse) {
  response.cookies.set(SESSION_COOKIE, "", { httpOnly: true, path: "/", maxAge: 0 });
  return response;
}

import { NextResponse, type NextRequest } from "next/server";
import { getSessionSecret } from "@/lib/server/env";
import { clearSessionCookie, respondWithSession, toPublicUser } from "@/lib/server/session-cookie";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/session";

async function readSession(request: NextRequest) {
  return verifySessionToken(request.cookies.get(SESSION_COOKIE)?.value, getSessionSecret());
}

/** GET /api/auth/session — the signed-in user, or 401. */
export async function GET(request: NextRequest) {
  const session = await readSession(request);
  if (!session) return clearSessionCookie(NextResponse.json({ user: null }, { status: 401 }));
  return NextResponse.json({ user: toPublicUser(session) });
}

/** PATCH /api/auth/session — update display name / email (profile page). Role can't change. */
export async function PATCH(request: NextRequest) {
  const session = await readSession(request);
  if (!session) return NextResponse.json({ error: "Not signed in." }, { status: 401 });

  const patch = (await request.json().catch(() => ({}))) as { name?: unknown; email?: unknown };
  const name = typeof patch.name === "string" && patch.name.trim() ? patch.name.trim().slice(0, 80) : session.name;
  const email =
    typeof patch.email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(patch.email.trim())
      ? patch.email.trim().toLowerCase()
      : session.email;

  return respondWithSession({ ...toPublicUser(session), name, email });
}

import { NextResponse, type NextRequest } from "next/server";
import { timingSafeEqual } from "node:crypto";
import { getAccounts } from "@/lib/server/env";
import { respondWithSession } from "@/lib/server/session-cookie";

type LoginBody = { email?: string; password?: string };

function safeEqual(a: string, b: string) {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}

function fail(error: string, status = 401) {
  return NextResponse.json({ error }, { status });
}

/** POST /api/auth/login — checks email + password against the admin account in .env. */
export async function POST(request: NextRequest) {
  let body: LoginBody;
  try {
    body = (await request.json()) as LoginBody;
  } catch {
    return fail("Invalid request.", 400);
  }

  const accounts = getAccounts();
  if (accounts.length === 0) {
    return fail("No account is configured. Add ADMIN_EMAIL and ADMIN_PASSWORD to .env.", 500);
  }

  const email = body.email?.trim().toLowerCase() ?? "";
  const password = body.password ?? "";
  const match = accounts.find((a) => a.email === email);
  const account = match && safeEqual(match.password, password) ? match : undefined;

  if (!account) return fail("That email and password don't match.");

  const { password: _password, ...session } = account;
  void _password;
  return respondWithSession(session);
}

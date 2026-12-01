import { NextResponse, type NextRequest } from "next/server";
import { timingSafeEqual } from "node:crypto";
import { getAccounts, isDemoLoginEnabled, type Account } from "@/lib/server/env";
import { respondWithSession } from "@/lib/server/session-cookie";

type LoginBody = { email?: string; password?: string; demo?: "admin" | "user" };

function safeEqual(a: string, b: string) {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}

function fail(error: string, status = 401) {
  return NextResponse.json({ error }, { status });
}

/** POST /api/auth/login — email + password, or `{ demo: role }` when DEMO_LOGIN=true. */
export async function POST(request: NextRequest) {
  let body: LoginBody;
  try {
    body = (await request.json()) as LoginBody;
  } catch {
    return fail("Invalid request.", 400);
  }

  const accounts = getAccounts();
  if (accounts.length === 0) {
    return fail("No accounts are configured. Add ADMIN_* / USER_* values to .env.", 500);
  }

  let account: Account | undefined;

  if (body.demo) {
    if (!isDemoLoginEnabled()) return fail("Demo login is disabled.", 403);
    account = accounts.find((a) => a.role === body.demo);
  } else {
    const email = body.email?.trim().toLowerCase() ?? "";
    const password = body.password ?? "";
    const match = accounts.find((a) => a.email === email);
    if (match && safeEqual(match.password, password)) account = match;
  }

  if (!account) return fail("That email and password don't match.");

  const { password: _password, ...session } = account;
  void _password;
  return respondWithSession(session);
}

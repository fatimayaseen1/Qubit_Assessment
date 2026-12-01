import { demoAccounts } from "@/data/accounts";
import { encodeSession, SESSION_COOKIE, SESSION_MAX_AGE, type Session } from "@/lib/session";

/** Browser-only auth helpers for the mock login. */

const SESSION_EVENT = "glowdesk:session";

export type LoginResult = { ok: true; session: Session } | { ok: false; error: string };

/** Fake network latency so loading states are visible. */
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function login(email: string, password: string): Promise<LoginResult> {
  await wait(700);
  const account = demoAccounts.find((a) => a.email.toLowerCase() === email.trim().toLowerCase());

  if (!account || account.password !== password) {
    return { ok: false, error: "That email and password don't match. Try a demo account below." };
  }

  const session: Session = {
    id: account.id,
    name: account.name,
    email: account.email,
    role: account.role,
    title: account.title,
  };
  setSession(session);
  return { ok: true, session };
}

export function setSession(session: Session) {
  document.cookie = `${SESSION_COOKIE}=${encodeSession(session)}; Path=/; Max-Age=${SESSION_MAX_AGE}; SameSite=Lax`;
  window.dispatchEvent(new Event(SESSION_EVENT));
}

export function logout() {
  document.cookie = `${SESSION_COOKIE}=; Path=/; Max-Age=0; SameSite=Lax`;
  window.dispatchEvent(new Event(SESSION_EVENT));
}

/** Raw cookie value (a stable string, safe for useSyncExternalStore). */
export function readSessionCookie(): string | null {
  const match = document.cookie.split("; ").find((c) => c.startsWith(`${SESSION_COOKIE}=`));
  return match ? match.slice(SESSION_COOKIE.length + 1) : null;
}

export function subscribeSession(callback: () => void) {
  window.addEventListener(SESSION_EVENT, callback);
  window.addEventListener("focus", callback);
  return () => {
    window.removeEventListener(SESSION_EVENT, callback);
    window.removeEventListener("focus", callback);
  };
}

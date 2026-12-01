import type { Role } from "@/lib/session";

/**
 * Browser-side auth client. Credentials are checked by /api/auth/* on the
 * server against values in .env — nothing secret lives in the client bundle.
 */

export type User = {
  id: string;
  name: string;
  email: string;
  role: Role;
  title: string;
};

export type AuthResult = { ok: true; user: User } | { ok: false; error: string };

async function request(path: string, init?: RequestInit): Promise<AuthResult> {
  try {
    const res = await fetch(path, {
      ...init,
      headers: { "Content-Type": "application/json", ...init?.headers },
      credentials: "same-origin",
    });
    const data = (await res.json().catch(() => ({}))) as { user?: User; error?: string };
    if (!res.ok || !data.user) return { ok: false, error: data.error ?? "Something went wrong. Please try again." };
    return { ok: true, user: data.user };
  } catch {
    return { ok: false, error: "Network error. Check your connection and try again." };
  }
}

export function login(email: string, password: string) {
  return request("/api/auth/login", { method: "POST", body: JSON.stringify({ email, password }) });
}

export function demoLogin(role: Role) {
  return request("/api/auth/login", { method: "POST", body: JSON.stringify({ demo: role }) });
}

export function fetchSession() {
  return request("/api/auth/session");
}

export function updateSession(patch: { name?: string; email?: string }) {
  return request("/api/auth/session", { method: "PATCH", body: JSON.stringify(patch) });
}

export async function logout() {
  await fetch("/api/auth/logout", { method: "POST", credentials: "same-origin" }).catch(() => undefined);
}

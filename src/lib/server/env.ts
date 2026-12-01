/**
 * Server-only access to environment variables.
 * Never import this from a client component: none of these values are
 * prefixed with NEXT_PUBLIC_, so they are never sent to the browser.
 */
import type { Role } from "@/lib/session";

export type Account = {
  id: string;
  name: string;
  email: string;
  password: string;
  role: Role;
  title: string;
};

const TITLES: Record<Role, string> = {
  admin: "Brand Owner",
  user: "Store Manager",
};

export function getSessionSecret() {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("SESSION_SECRET is missing or shorter than 32 characters. Add it to .env (see .env.example).");
  }
  return secret;
}

/** Accounts configured in .env. Incomplete entries are skipped. */
export function getAccounts(): Account[] {
  const accounts: Account[] = [];
  const entries: [Role, string][] = [
    ["admin", "ADMIN"],
    ["user", "USER"],
  ];

  for (const [role, prefix] of entries) {
    const email = process.env[`${prefix}_EMAIL`];
    const password = process.env[`${prefix}_PASSWORD`];
    if (!email || !password) continue;
    accounts.push({
      id: `u_${role}`,
      name: process.env[`${prefix}_NAME`] || (role === "admin" ? "Admin" : "Member"),
      email: email.trim().toLowerCase(),
      password,
      role,
      title: TITLES[role],
    });
  }
  return accounts;
}

/** One-click demo login buttons on /login (true only when DEMO_LOGIN=true). */
export function isDemoLoginEnabled() {
  return process.env.DEMO_LOGIN === "true";
}

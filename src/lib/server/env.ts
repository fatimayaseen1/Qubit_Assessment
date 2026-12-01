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

export function getSessionSecret() {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("SESSION_SECRET is missing or shorter than 32 characters. Add it to .env (see .env.example).");
  }
  return secret;
}

/** The admin account configured in .env (ADMIN_EMAIL / ADMIN_PASSWORD / ADMIN_NAME). */
export function getAccounts(): Account[] {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) return [];
  return [
    {
      id: "u_admin",
      name: process.env.ADMIN_NAME || "Admin",
      email: email.trim().toLowerCase(),
      password,
      role: "admin",
      title: "Brand Owner",
    },
  ];
}

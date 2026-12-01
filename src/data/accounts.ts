import type { Role } from "@/lib/session";

export type DemoAccount = {
  id: string;
  name: string;
  email: string;
  password: string;
  role: Role;
  title: string;
};

/**
 * Mock accounts for the demo. There is no backend: credentials are checked
 * client-side and shown on the login page so reviewers can try both roles.
 */
export const demoAccounts: DemoAccount[] = [
  {
    id: "u_admin",
    name: "Sofia Martinez",
    email: "admin@glowdesk.io",
    password: "admin123",
    role: "admin",
    title: "Brand Owner",
  },
  {
    id: "u_member",
    name: "Hannah Lee",
    email: "user@glowdesk.io",
    password: "user123",
    role: "user",
    title: "Store Manager",
  },
];

import { LayoutDashboard, Settings, UserRound, Users, type LucideIcon } from "lucide-react";
import type { Role } from "@/lib/session";

export type NavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
  description: string;
  /** Roles allowed to see the item. Omit for everyone. */
  roles?: Role[];
};

export type NavSection = {
  title: string;
  items: NavItem[];
};

export const dashboardNav: NavSection[] = [
  {
    title: "Workspace",
    items: [
      {
        label: "Overview",
        href: "/dashboard",
        icon: LayoutDashboard,
        description: "Revenue, orders and top shades",
      },
      {
        label: "Users",
        href: "/dashboard/users",
        icon: Users,
        description: "Manage team members and customers",
        roles: ["admin"],
      },
    ],
  },
  {
    title: "Account",
    items: [
      {
        label: "Profile",
        href: "/dashboard/profile",
        icon: UserRound,
        description: "Your name, email and bio",
      },
      {
        label: "Settings",
        href: "/dashboard/settings",
        icon: Settings,
        description: "Notifications, security and preferences",
      },
    ],
  },
];

export function navForRole(role: Role | undefined): NavSection[] {
  return dashboardNav
    .map((section) => ({
      ...section,
      items: section.items.filter((item) => !item.roles || (role !== undefined && item.roles.includes(role))),
    }))
    .filter((section) => section.items.length > 0);
}

export function isNavActive(pathname: string, href: string) {
  return href === "/dashboard" ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
}

/** Title for the current route (used by the top bar). */
export function titleForPath(pathname: string) {
  for (const section of dashboardNav) {
    for (const item of section.items) {
      if (isNavActive(pathname, item.href)) return item.label;
    }
  }
  return "Dashboard";
}

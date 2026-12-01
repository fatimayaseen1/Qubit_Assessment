"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronsLeft, LogOut, Sparkles, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { useAuth } from "@/components/auth/AuthProvider";
import { Avatar } from "@/components/ui/Avatar";
import { Logo, LogoMark } from "@/components/ui/Logo";
import { isNavActive, navForRole } from "@/config/dashboard";
import { cn } from "@/lib/utils";

type SidebarContentProps = {
  collapsed: boolean;
  /** Unique per instance so the active-pill animation doesn't jump between desktop and mobile sidebars. */
  layoutId: string;
  onNavigate?: () => void;
};

function SidebarContent({ collapsed, layoutId, onNavigate }: SidebarContentProps) {
  const pathname = usePathname();
  const { user, isAdmin, logout } = useAuth();
  const sections = navForRole(user?.role);

  return (
    <div className="flex h-full flex-col">
      {/* Brand */}
      <div className={cn("flex h-20 items-center", collapsed ? "justify-center px-3" : "px-6")}>
        {collapsed ? (
          <Link href="/dashboard" aria-label="Glowdesk overview">
            <LogoMark />
          </Link>
        ) : (
          <Logo href="/dashboard" inverted />
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-7 overflow-y-auto px-3 py-4" aria-label="Dashboard">
        {!user
          ? // Skeleton while the session loads
            Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="mx-1 h-10 animate-pulse rounded-xl bg-white/5" />
            ))
          : sections.map((section) => (
              <div key={section.title}>
                {!collapsed && (
                  <p className="mb-2 px-3 text-[11px] font-semibold tracking-[0.18em] text-plum-400 uppercase">
                    {section.title}
                  </p>
                )}
                <ul className="space-y-1">
                  {section.items.map((item) => {
                    const active = isNavActive(pathname, item.href);
                    const Icon = item.icon;
                    return (
                      <li key={item.href} className="group/item relative">
                        <Link
                          href={item.href}
                          onClick={onNavigate}
                          aria-current={active ? "page" : undefined}
                          className={cn(
                            "relative flex h-11 items-center gap-3 rounded-xl text-sm font-medium transition-colors duration-200",
                            collapsed ? "justify-center" : "px-3",
                            active ? "text-white" : "text-plum-300 hover:bg-white/5 hover:text-white",
                          )}
                        >
                          {active && (
                            <motion.span
                              layoutId={layoutId}
                              className="absolute inset-0 rounded-xl bg-gradient-to-r from-blush-500 to-blush-600 shadow-glow"
                              transition={{ type: "spring", stiffness: 420, damping: 34 }}
                            />
                          )}
                          <Icon className="relative size-[18px] shrink-0" />
                          {!collapsed && <span className="relative">{item.label}</span>}
                          {!collapsed && item.roles?.includes("admin") && (
                            <span className="relative ml-auto rounded-md bg-white/10 px-1.5 py-0.5 text-[10px] font-semibold tracking-wide text-champagne-300 uppercase">
                              Admin
                            </span>
                          )}
                        </Link>
                        {/* Tooltip when collapsed */}
                        {collapsed && (
                          <span className="pointer-events-none absolute top-1/2 left-full z-50 ml-3 -translate-y-1/2 rounded-lg bg-plum-900 px-2.5 py-1.5 text-xs whitespace-nowrap text-white opacity-0 shadow-card transition-opacity duration-200 group-hover/item:opacity-100">
                            {item.label}
                          </span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
      </nav>

      {/* Plan card */}
      {!collapsed && isAdmin && (
        <div className="mx-4 mb-4 overflow-hidden rounded-2xl bg-gradient-to-br from-blush-500/25 via-plum-800 to-plum-900 p-4 ring-1 ring-white/10">
          <Sparkles className="size-5 text-champagne-300" />
          <p className="mt-2 text-sm font-semibold text-white">Studio plan</p>
          <p className="mt-0.5 text-xs text-plum-300">7 of 10 seats used · renews Jan 2</p>
          <div className="mt-3 h-1.5 rounded-full bg-white/10">
            <div className="h-full w-[70%] rounded-full bg-gradient-to-r from-blush-400 to-champagne-300" />
          </div>
        </div>
      )}

      {/* User */}
      <div className={cn("border-t border-white/10 p-3", collapsed && "flex flex-col items-center gap-2")}>
        <div className={cn("flex items-center gap-3 rounded-xl", !collapsed && "p-2")}>
          {user ? (
            <Avatar name={user.name} size="sm" />
          ) : (
            <span className="size-8 animate-pulse rounded-full bg-white/10" />
          )}
          {!collapsed && (
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-white">{user?.name ?? "Loading…"}</p>
              <p className="truncate text-xs text-plum-400">{user ? `${user.title} · ${isAdmin ? "Admin" : "Member"}` : ""}</p>
            </div>
          )}
          {!collapsed && (
            <button
              type="button"
              onClick={() => void logout()}
              className="grid size-8 cursor-pointer place-items-center rounded-lg text-plum-400 transition-colors hover:bg-white/10 hover:text-white"
              aria-label="Log out"
              title="Log out"
            >
              <LogOut className="size-4" />
            </button>
          )}
        </div>
        {collapsed && (
          <button
            type="button"
            onClick={() => void logout()}
            className="grid size-9 cursor-pointer place-items-center rounded-lg text-plum-400 transition-colors hover:bg-white/10 hover:text-white"
            aria-label="Log out"
            title="Log out"
          >
            <LogOut className="size-4" />
          </button>
        )}
      </div>
    </div>
  );
}

type SidebarProps = {
  collapsed: boolean;
  onToggleCollapsed: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
};

export function Sidebar({ collapsed, onToggleCollapsed, mobileOpen, onCloseMobile }: SidebarProps) {
  // Lock scroll + close on Escape while the mobile drawer is open.
  useEffect(() => {
    if (!mobileOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onCloseMobile();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen, onCloseMobile]);

  return (
    <>
      {/* Desktop */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 hidden bg-plum-950 transition-[width] duration-300 ease-out lg:block",
          collapsed ? "w-[84px]" : "w-[264px]",
        )}
      >
        <div className="pointer-events-none absolute -top-24 -left-24 size-64 rounded-full bg-blush-600/20 blur-3xl" />
        <div className="relative h-full">
          <SidebarContent collapsed={collapsed} layoutId="sidebar-active-desktop" />
        </div>
        <button
          type="button"
          onClick={onToggleCollapsed}
          className="absolute top-7 -right-3.5 z-10 grid size-7 cursor-pointer place-items-center rounded-full border border-plum-200 bg-ivory text-plum-600 shadow-soft transition-all hover:scale-110 hover:text-plum-900"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          <ChevronsLeft className={cn("size-4 transition-transform duration-300", collapsed && "rotate-180")} />
        </button>
      </aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              className="absolute inset-0 bg-plum-950/50 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onCloseMobile}
            />
            <motion.aside
              className="absolute inset-y-0 left-0 w-[280px] max-w-[85vw] bg-plum-950 shadow-2xl"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 380, damping: 38 }}
              role="dialog"
              aria-modal="true"
              aria-label="Navigation"
            >
              <button
                type="button"
                onClick={onCloseMobile}
                className="absolute top-6 right-4 z-10 grid size-8 cursor-pointer place-items-center rounded-lg text-plum-300 transition-colors hover:bg-white/10 hover:text-white"
                aria-label="Close menu"
              >
                <X className="size-5" />
              </button>
              <SidebarContent collapsed={false} layoutId="sidebar-active-mobile" onNavigate={onCloseMobile} />
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

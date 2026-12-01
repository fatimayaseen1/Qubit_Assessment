"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Bell,
  ChevronDown,
  CornerDownLeft,
  ExternalLink,
  LogOut,
  Menu,
  PackageSearch,
  Search,
  ShoppingBag,
  Star,
  UserPlus,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useAuth } from "@/components/auth/AuthProvider";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { navForRole, titleForPath } from "@/config/dashboard";
import { notifications, type Notification } from "@/data/notifications";
import { useClickOutside } from "@/hooks/useClickOutside";
import { cn } from "@/lib/utils";

const dropdownMotion = {
  initial: { opacity: 0, y: -6, scale: 0.98 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -6, scale: 0.98 },
  transition: { duration: 0.16, ease: "easeOut" as const },
};

/* ───────────── Quick search (jump to a page) ───────────── */

function QuickSearch() {
  const router = useRouter();
  const { user } = useAuth();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [highlight, setHighlight] = useState(0);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const close = useCallback(() => setOpen(false), []);
  useClickOutside(wrapperRef, close, open);

  const results = useMemo(() => {
    const items = navForRole(user?.role).flatMap((s) => s.items);
    const q = query.trim().toLowerCase();
    return q ? items.filter((i) => `${i.label} ${i.description}`.toLowerCase().includes(q)) : items;
  }, [query, user?.role]);

  // ⌘K / Ctrl+K focuses the search.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function go(href: string) {
    router.push(href);
    setQuery("");
    setOpen(false);
    inputRef.current?.blur();
  }

  return (
    <div ref={wrapperRef} className="relative hidden w-full max-w-sm md:block">
      <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-plum-400" />
      <input
        ref={inputRef}
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setHighlight(0);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") {
            e.preventDefault();
            setHighlight((h) => Math.min(h + 1, results.length - 1));
          } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setHighlight((h) => Math.max(h - 1, 0));
          } else if (e.key === "Enter" && results[highlight]) {
            go(results[highlight].href);
          }
        }}
        placeholder="Jump to…"
        className="h-10 w-full rounded-xl border border-plum-100 bg-ivory pr-14 pl-10 text-sm text-plum-900 transition-all placeholder:text-plum-400 hover:border-plum-200 focus:border-blush-300 focus:ring-4 focus:ring-blush-100 focus:outline-none"
        aria-label="Search pages"
        role="combobox"
        aria-expanded={open}
        aria-controls="quick-search-results"
      />
      <kbd className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 rounded-md border border-plum-100 bg-cream px-1.5 py-0.5 font-sans text-[10px] font-medium text-plum-400">
        ⌘K
      </kbd>

      <AnimatePresence>
        {open && (
          <motion.ul
            {...dropdownMotion}
            id="quick-search-results"
            role="listbox"
            className="absolute top-full right-0 left-0 z-50 mt-2 overflow-hidden rounded-2xl border border-plum-100 bg-ivory p-1.5 shadow-card"
          >
            {results.length === 0 ? (
              <li className="px-3 py-6 text-center text-sm text-plum-400">No pages match “{query}”</li>
            ) : (
              results.map((item, i) => {
                const Icon = item.icon;
                return (
                  <li key={item.href} role="option" aria-selected={i === highlight}>
                    <button
                      type="button"
                      onMouseEnter={() => setHighlight(i)}
                      onClick={() => go(item.href)}
                      className={cn(
                        "flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors",
                        i === highlight ? "bg-blush-50" : "hover:bg-plum-50",
                      )}
                    >
                      <span className="grid size-8 place-items-center rounded-lg bg-blush-100 text-blush-600">
                        <Icon className="size-4" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-medium text-plum-900">{item.label}</span>
                        <span className="block truncate text-xs text-plum-400">{item.description}</span>
                      </span>
                      {i === highlight && <CornerDownLeft className="size-3.5 text-plum-400" />}
                    </button>
                  </li>
                );
              })
            )}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ───────────── Notifications ───────────── */

const notificationIcons: Record<Notification["type"], { icon: typeof Bell; className: string }> = {
  order: { icon: ShoppingBag, className: "bg-blush-100 text-blush-600" },
  stock: { icon: PackageSearch, className: "bg-amber-50 text-amber-600" },
  user: { icon: UserPlus, className: "bg-plum-100 text-plum-600" },
  review: { icon: Star, className: "bg-champagne-100 text-champagne-700" },
};

function NotificationsMenu() {
  const [open, setOpen] = useState(false);
  const [unread, setUnread] = useState<Set<string>>(() => new Set(notifications.slice(0, 3).map((n) => n.id)));
  const ref = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setOpen(false), []);
  useClickOutside(ref, close, open);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="relative grid size-10 cursor-pointer place-items-center rounded-xl text-plum-600 transition-colors hover:bg-plum-100/70 hover:text-plum-900"
        aria-label={`Notifications${unread.size ? `, ${unread.size} unread` : ""}`}
        aria-expanded={open}
      >
        <Bell className="size-5" />
        {unread.size > 0 && (
          <span className="absolute top-1.5 right-1.5 grid size-4 place-items-center rounded-full bg-blush-500 text-[10px] font-semibold text-white ring-2 ring-cream">
            {unread.size}
          </span>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            {...dropdownMotion}
            className="absolute top-full right-0 z-50 mt-2 w-[min(22rem,calc(100vw-2rem))] origin-top-right overflow-hidden rounded-2xl border border-plum-100 bg-ivory shadow-card"
          >
            <div className="flex items-center justify-between border-b border-plum-100 px-4 py-3">
              <p className="text-sm font-semibold text-plum-900">Notifications</p>
              <button
                type="button"
                onClick={() => setUnread(new Set())}
                disabled={unread.size === 0}
                className="cursor-pointer text-xs font-medium text-blush-600 transition-colors hover:text-blush-700 disabled:cursor-default disabled:text-plum-300"
              >
                Mark all as read
              </button>
            </div>
            <ul className="max-h-80 divide-y divide-plum-50 overflow-y-auto">
              {notifications.map((n) => {
                const { icon: Icon, className } = notificationIcons[n.type];
                const isUnread = unread.has(n.id);
                return (
                  <li key={n.id}>
                    <button
                      type="button"
                      onClick={() =>
                        setUnread((set) => {
                          const next = new Set(set);
                          next.delete(n.id);
                          return next;
                        })
                      }
                      className={cn(
                        "flex w-full cursor-pointer gap-3 px-4 py-3 text-left transition-colors hover:bg-cream",
                        isUnread && "bg-blush-50/50",
                      )}
                    >
                      <span className={cn("grid size-9 shrink-0 place-items-center rounded-xl", className)}>
                        <Icon className="size-4" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center gap-2">
                          <span className="truncate text-sm font-medium text-plum-900">{n.title}</span>
                          {isUnread && <span className="size-1.5 shrink-0 rounded-full bg-blush-500" />}
                        </span>
                        <span className="block truncate text-xs text-plum-500">{n.description}</span>
                        <span className="mt-0.5 block text-[11px] text-plum-400">{n.time}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ───────────── User menu ───────────── */

function UserMenu() {
  const { user, isAdmin, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setOpen(false), []);
  useClickOutside(ref, close, open);

  if (!user) return <span className="size-10 animate-pulse rounded-full bg-plum-100" />;

  const links = navForRole(user.role).find((s) => s.title === "Account")?.items ?? [];

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex cursor-pointer items-center gap-2.5 rounded-full p-1 transition-colors hover:bg-plum-100/70 sm:pr-3"
        aria-label="Account menu"
        aria-expanded={open}
      >
        <Avatar name={user.name} size="sm" />
        <span className="hidden text-left sm:block">
          <span className="block text-sm leading-tight font-medium text-plum-900">{user.name.split(" ")[0]}</span>
          <span className="block text-[11px] leading-tight text-plum-400">{isAdmin ? "Admin" : "Member"}</span>
        </span>
        <ChevronDown
          className={cn("hidden size-4 text-plum-400 transition-transform sm:block", open && "rotate-180")}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            {...dropdownMotion}
            className="absolute top-full right-0 z-50 mt-2 w-64 origin-top-right overflow-hidden rounded-2xl border border-plum-100 bg-ivory p-1.5 shadow-card"
          >
            <div className="flex items-center gap-3 px-3 py-3">
              <Avatar name={user.name} />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-plum-900">{user.name}</p>
                <p className="truncate text-xs text-plum-500">{user.email}</p>
              </div>
            </div>
            <div className="px-3 pb-3">
              <Badge tone={isAdmin ? "blush" : "plum"}>
                {isAdmin ? "Admin" : "Member"} · {user.title}
              </Badge>
            </div>
            <div className="border-t border-plum-100 py-1.5">
              {links.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={close}
                    className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-plum-700 transition-colors hover:bg-plum-50 hover:text-plum-900"
                  >
                    <Icon className="size-4" /> {item.label}
                  </Link>
                );
              })}
              <Link
                href="/"
                onClick={close}
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-plum-700 transition-colors hover:bg-plum-50 hover:text-plum-900"
              >
                <ExternalLink className="size-4" /> Visit website
              </Link>
            </div>
            <div className="border-t border-plum-100 pt-1.5">
              <button
                type="button"
                onClick={() => void logout()}
                className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-red-600 transition-colors hover:bg-red-50"
              >
                <LogOut className="size-4" /> Log out
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ───────────── Top bar ───────────── */

export function Topbar({ onOpenMobile }: { onOpenMobile: () => void }) {
  const pathname = usePathname();
  const title = titleForPath(pathname);

  return (
    <header className="glass sticky top-0 z-30 border-b border-plum-100/80">
      <div className="flex h-16 items-center gap-3 px-4 sm:h-20 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onOpenMobile}
          className="grid size-10 cursor-pointer place-items-center rounded-xl text-plum-700 transition-colors hover:bg-plum-100/70 lg:hidden"
          aria-label="Open menu"
        >
          <Menu className="size-5" />
        </button>

        <div className="min-w-0 flex-1 md:flex-none md:pr-6">
          <p className="hidden text-xs text-plum-400 sm:block">
            Glowdesk <span className="mx-1">/</span> {title}
          </p>
          <h1 className="truncate font-display text-xl text-plum-900 sm:text-2xl">{title}</h1>
        </div>

        <div className="flex flex-1 items-center justify-end gap-2 sm:gap-3">
          <QuickSearch />
          <NotificationsMenu />
          <span className="hidden h-8 w-px bg-plum-100 sm:block" />
          <UserMenu />
        </div>
      </div>
    </header>
  );
}

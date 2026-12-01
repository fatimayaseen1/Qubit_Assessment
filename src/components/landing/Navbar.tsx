"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Menu, Sparkles, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Button, Container, Logo } from "@/components/ui";
import { navLinks } from "@/data/landing";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  // Glass background once the page is scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the nav link for the section currently in view.
  useEffect(() => {
    const sections = navLinks
      .map((l) => document.querySelector<HTMLElement>(l.href))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // While the mobile menu is open: lock page scroll and close on Escape.
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      {/* Dimmed backdrop behind the mobile menu; tapping it closes the menu. */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="menu-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-40 bg-plum-950/45 backdrop-blur-md lg:hidden"
            aria-hidden
          />
        )}
      </AnimatePresence>

      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 pt-3 pb-3 transition-[background] duration-300 sm:pt-4",
          // Once scrolled, a cream fade behind the floating pill hides content in the gap above it.
          scrolled && !open && "bg-gradient-to-b from-cream from-70% to-transparent",
        )}
      >
        <Container>
          <nav
            className={cn(
              "flex h-16 items-center justify-between rounded-full border px-3 pl-5 transition-all duration-500",
              open
                ? "border-plum-100 bg-ivory shadow-card"
                : scrolled
                  ? "border-plum-100 bg-ivory shadow-soft"
                  : "border-transparent bg-transparent",
            )}
            aria-label="Main"
          >
            <Logo />

            <ul className="hidden items-center gap-1 lg:flex">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={cn(
                      "relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300",
                      active === link.href ? "text-plum-900" : "text-plum-500 hover:text-plum-900",
                    )}
                  >
                    {active === link.href && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 -z-10 rounded-full bg-blush-100"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="hidden items-center gap-2 lg:flex">
              <Button href="/login" variant="ghost" size="sm">
                Log in
              </Button>
              <Button href="/login" size="sm" className="px-5">
                Start free trial
              </Button>
            </div>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className={cn(
                "grid size-10 place-items-center rounded-full transition-colors lg:hidden",
                open ? "bg-plum-900 text-ivory hover:bg-plum-800" : "text-plum-800 hover:bg-plum-100",
              )}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </nav>

          <AnimatePresence>
            {open && (
              <motion.div
                id="mobile-menu"
                initial={{ opacity: 0, y: -12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.98 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="relative mt-3 overflow-hidden rounded-[2rem] border border-plum-100 bg-ivory shadow-[0_30px_80px_-24px_rgb(26_13_30/0.55)] lg:hidden"
              >
                {/* Brand atmosphere: grain + soft blush / champagne glows (same as the hero) */}
                <div className="bg-grain pointer-events-none absolute inset-0 opacity-60" />
                <div className="pointer-events-none absolute -top-24 -right-16 size-64 rounded-full bg-blush-200/60 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-28 -left-16 size-64 rounded-full bg-champagne-100/80 blur-3xl" />

                <div className="relative px-5 pt-6 pb-5 sm:px-8 sm:pt-8">
                  <p className="px-3 text-xs font-semibold tracking-[0.2em] text-blush-600 uppercase">Explore Glowdesk</p>

                  <motion.ul
                    className="mt-3"
                    initial="hidden"
                    animate="show"
                    variants={{ show: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } } }}
                  >
                    {navLinks.map((link, i) => {
                      const isActive = active === link.href;
                      return (
                        <motion.li
                          key={link.href}
                          variants={{
                            hidden: { opacity: 0, x: -14 },
                            show: { opacity: 1, x: 0, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } },
                          }}
                          className="border-b border-plum-100/80 last:border-0"
                        >
                          <a
                            href={link.href}
                            onClick={() => setOpen(false)}
                            aria-current={isActive ? "true" : undefined}
                            className={cn(
                              "group flex items-center gap-4 rounded-2xl px-3 py-3.5 transition-colors duration-200",
                              isActive ? "bg-blush-50" : "hover:bg-blush-50/70 active:bg-blush-100/70",
                            )}
                          >
                            <span
                              className={cn(
                                "w-6 text-xs font-semibold tabular-nums",
                                isActive ? "text-blush-600" : "text-plum-400 group-hover:text-blush-500",
                              )}
                            >
                              {String(i + 1).padStart(2, "0")}
                            </span>
                            <span
                              className={cn(
                                "flex-1 font-display text-[1.65rem] leading-tight sm:text-3xl",
                                isActive ? "text-blush-700 italic" : "text-plum-900",
                              )}
                            >
                              {link.label}
                            </span>
                            <span
                              className={cn(
                                "grid size-9 place-items-center rounded-full transition-all duration-300",
                                isActive
                                  ? "bg-blush-500 text-white"
                                  : "bg-plum-50 text-plum-500 group-hover:translate-x-0.5 group-hover:bg-blush-100 group-hover:text-blush-600",
                              )}
                            >
                              <ArrowUpRight className="size-4" />
                            </span>
                          </a>
                        </motion.li>
                      );
                    })}
                  </motion.ul>
                </div>

                <div className="relative border-t border-plum-100 bg-cream/80 px-5 py-5 sm:px-8">
                  <div className="grid grid-cols-1 gap-2.5 min-[380px]:grid-cols-2">
                    <Button href="/login" variant="outline" size="lg" className="w-full">
                      Log in
                    </Button>
                    <Button href="/login" size="lg" className="w-full">
                      Start free trial <ArrowRight className="hidden size-4 sm:block" />
                    </Button>
                  </div>
                  <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-plum-500">
                    <Sparkles className="size-3.5 text-champagne-500" /> 14-day free trial · No credit card needed
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </Container>
      </header>
    </>
  );
}

"use client";

import { ArrowRight, Check } from "lucide-react";
import { useState, type FormEvent, type ReactNode } from "react";
import { Container, Logo } from "@/components/ui";
import { footerLinks } from "@/data/landing";

/** Minimal brand glyphs (lucide no longer ships brand icons). */
const socials: { label: string; href: string; icon: ReactNode }[] = [
  {
    label: "Instagram",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: "X",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" className="size-4" fill="currentColor">
        <path d="M17.7 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.5 4.7H5.7z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" className="size-4" fill="currentColor">
        <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5M3 9.75h4v11.25H3zm7 0h3.8v1.6h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5c0-1.2-.02-2.73-1.66-2.73-1.67 0-1.93 1.3-1.93 2.64V21h-4z" />
      </svg>
    ),
  },
];

function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setDone(true);
    setEmail("");
  };

  return (
    <form onSubmit={onSubmit} className="mt-6">
      <label htmlFor="newsletter" className="text-sm font-medium text-ivory">
        Beauty-ops tips, monthly
      </label>
      <div className="mt-3 flex rounded-full border border-white/15 bg-white/5 p-1 transition-colors focus-within:border-blush-400">
        <input
          id="newsletter"
          type="email"
          required
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setDone(false);
          }}
          placeholder="you@brand.com"
          className="min-w-0 flex-1 bg-transparent px-4 text-sm text-ivory placeholder:text-plum-400 focus:outline-none"
        />
        <button
          type="submit"
          className="grid size-9 cursor-pointer place-items-center rounded-full bg-blush-500 text-white transition-colors hover:bg-blush-400"
          aria-label="Subscribe"
        >
          {done ? <Check className="size-4" /> : <ArrowRight className="size-4" />}
        </button>
      </div>
      <p className="mt-2 h-4 text-xs text-blush-300" aria-live="polite">
        {done && "You're on the list ✨"}
      </p>
    </form>
  );
}

export function Footer() {
  return (
    <footer className="bg-plum-950 pt-20 pb-10 text-plum-300">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr]">
          <div className="max-w-sm">
            <Logo inverted />
            <p className="mt-4 text-sm leading-relaxed">
              The all-in-one workspace for makeup and beauty brands. Products, shades, stock and sales — beautifully in
              one place.
            </p>
            <Newsletter />
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {footerLinks.map((group) => (
              <div key={group.title}>
                <h3 className="text-sm font-semibold text-ivory">{group.title}</h3>
                <ul className="mt-4 space-y-3">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-sm transition-colors duration-200 hover:text-blush-300"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col-reverse items-center justify-between gap-6 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-xs">© 2026 Glowdesk Inc. All rights reserved.</p>
          <div className="flex items-center gap-6 text-xs">
            <a href="#" className="transition-colors hover:text-ivory">
              Privacy
            </a>
            <a href="#" className="transition-colors hover:text-ivory">
              Terms
            </a>
            <div className="flex gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="grid size-9 place-items-center rounded-full bg-white/5 transition-all duration-300 hover:-translate-y-0.5 hover:bg-blush-500 hover:text-white"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}

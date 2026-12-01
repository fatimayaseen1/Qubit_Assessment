import type { Metadata } from "next";
import { Sparkles, Star } from "lucide-react";
import { LoginForm } from "@/components/auth/LoginForm";
import { Logo } from "@/components/ui";
import { isDemoLoginEnabled } from "@/lib/server/env";

export const metadata: Metadata = {
  title: "Log in",
};

export default function LoginPage() {
  return (
    <main className="grid min-h-screen flex-1 lg:grid-cols-[1.05fr_1fr]">
      {/* Brand panel */}
      <aside className="relative hidden overflow-hidden bg-plum-950 p-12 text-ivory lg:flex lg:flex-col lg:justify-between">
        <div className="pointer-events-none absolute -top-32 -left-32 size-[520px] rounded-full bg-blush-600/30 blur-3xl" />
        <div className="pointer-events-none absolute -right-40 -bottom-40 size-[520px] rounded-full bg-champagne-500/15 blur-3xl" />
        <div className="bg-grain pointer-events-none absolute inset-0 opacity-20" />

        <Logo inverted className="relative" />

        <div className="relative max-w-md">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-plum-200">
            <Sparkles className="size-3.5 text-champagne-300" /> Trusted by 2,000+ beauty brands
          </p>
          <h1 className="mt-6 font-display text-5xl leading-[1.1]">
            Every shade, every store, <span className="text-blush-300 italic">one glowing</span> dashboard.
          </h1>

          {/* Floating mini cards */}
          <div className="relative mt-12 h-44">
            <div className="glass absolute top-0 left-0 w-60 animate-float rounded-2xl border border-white/10 !bg-white/10 p-4 shadow-card">
              <p className="text-xs text-plum-200">Revenue this month</p>
              <p className="mt-1 text-2xl font-semibold">$84,210</p>
              <p className="mt-1 text-xs text-emerald-300">+12.4% vs last month</p>
            </div>
            <div className="glass absolute top-16 right-0 w-56 animate-float rounded-2xl border border-white/10 !bg-white/10 p-4 shadow-card [animation-delay:-3s]">
              <p className="text-xs text-plum-200">Top shade</p>
              <div className="mt-2 flex items-center gap-3">
                <span className="size-8 rounded-full bg-[#b8475d] ring-2 ring-white/40" />
                <div>
                  <p className="text-sm font-semibold">Rose Velvet 04</p>
                  <p className="text-xs text-plum-300">1,204 sold</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <figure className="relative max-w-md">
          <div className="flex text-champagne-300">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="size-4 fill-current" />
            ))}
          </div>
          <blockquote className="mt-3 text-plum-100">
            &ldquo;We used to track 400 lipstick shades in spreadsheets. Glowdesk cut our stock-outs in half.&rdquo;
          </blockquote>
          <figcaption className="mt-3 text-sm text-plum-300">Sofia Martinez · Founder, Rouge Atelier</figcaption>
        </figure>
      </aside>

      {/* Form panel */}
      <section className="bg-grain relative flex items-center justify-center px-5 py-12 sm:px-10">
        <div className="pointer-events-none absolute top-0 right-0 h-72 w-72 rounded-full bg-blush-200/50 blur-3xl" />
        <div className="relative w-full max-w-md">
          <Logo className="mb-10 lg:hidden" />
          <LoginForm demoEnabled={isDemoLoginEnabled()} />
        </div>
      </section>
    </main>
  );
}

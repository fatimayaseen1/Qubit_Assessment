"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { AlertTriangle, ArrowRight, PlayCircle, ShoppingBag, Sparkles, Star } from "lucide-react";
import { useRef } from "react";
import { Button, Container } from "@/components/ui";
import { DashboardPreview } from "./DashboardPreview";

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease },
});

export function Hero() {
  const previewRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: previewRef, offset: ["start end", "center center"] });
  // Preview starts tilted back and straightens as it scrolls into view.
  const rotateX = useTransform(scrollYProgress, [0, 1], [18, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.92, 1]);

  return (
    <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 lg:pb-28">
      {/* Background glow + grain */}
      <div className="bg-grain pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-gradient-to-br from-blush-200/70 via-champagne-100/60 to-plum-100/50 blur-3xl" />

      <Container className="relative">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div {...fadeUp(0)}>
            <a
              href="#features"
              className="group inline-flex items-center gap-2 rounded-full border border-blush-200 bg-ivory/80 py-1 pr-3 pl-1 text-xs font-medium text-plum-700 shadow-soft transition-colors hover:border-blush-300"
            >
              <span className="flex items-center gap-1 rounded-full bg-blush-500 px-2 py-0.5 text-white">
                <Sparkles className="size-3" /> New
              </span>
              AI shade matching is here
              <ArrowRight className="size-3 transition-transform group-hover:translate-x-0.5" />
            </a>
          </motion.div>

          <motion.h1
            {...fadeUp(0.1)}
            className="mt-7 font-display text-[2.6rem] leading-[1.05] tracking-tight text-plum-900 sm:text-6xl lg:text-7xl"
          >
            Run your beauty brand <span className="text-gradient italic">beautifully.</span>
          </motion.h1>

          <motion.p
            {...fadeUp(0.2)}
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-plum-500 sm:text-lg"
          >
            Glowdesk is the all-in-one workspace for makeup brands. Manage products, shades, stock and sales from one
            elegant dashboard — and always know what your customers love next.
          </motion.p>

          <motion.div {...fadeUp(0.3)} className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href="/login" size="lg" className="w-full sm:w-auto">
              Start 14-day free trial <ArrowRight className="size-4" />
            </Button>
            <Button href="#how-it-works" variant="outline" size="lg" className="w-full sm:w-auto">
              <PlayCircle className="size-4" /> See how it works
            </Button>
          </motion.div>

          <motion.div
            {...fadeUp(0.4)}
            className="mt-8 flex flex-col items-center justify-center gap-3 text-sm text-plum-500 sm:flex-row"
          >
            <div className="flex -space-x-2">
              {["from-blush-300 to-blush-500", "from-champagne-300 to-blush-300", "from-plum-300 to-plum-500", "from-blush-200 to-champagne-500"].map(
                (g) => (
                  <span key={g} className={`size-8 rounded-full bg-gradient-to-br ring-2 ring-cream ${g}`} />
                ),
              )}
            </div>
            <div className="flex items-center gap-2">
              <span className="flex text-champagne-500">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-current" />
                ))}
              </span>
              Loved by 2,000+ beauty brands
            </div>
          </motion.div>
        </div>

        {/* Product preview */}
        <div ref={previewRef} className="relative mx-auto mt-16 max-w-6xl [perspective:1600px] sm:mt-20">
          <motion.div style={{ rotateX, scale }} className="origin-top">
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.45, ease }}
            >
              <DashboardPreview />
            </motion.div>
          </motion.div>

          {/* Floating notification cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 1, ease }}
            className="absolute top-1/3 -left-4 hidden lg:block xl:-left-14"
          >
            <div className="flex animate-float bg-ivory items-center gap-3 rounded-2xl border border-plum-100 p-3 pr-5 shadow-card">
              <span className="grid size-10 place-items-center rounded-xl bg-amber-50 text-amber-600">
                <AlertTriangle className="size-5" />
              </span>
              <div>
                <p className="text-xs text-plum-500">Low stock alert</p>
                <p className="text-sm font-semibold text-plum-900">Rose Velvet 04 · 12 left</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 1.2, ease }}
            className="absolute -right-4 bottom-16 hidden lg:block xl:-right-12"
          >
            <div className="flex animate-float bg-ivory items-center gap-3 rounded-2xl border border-plum-100 p-3 pr-5 shadow-card [animation-delay:-3s]">
              <span className="grid size-10 place-items-center rounded-xl bg-blush-100 text-blush-600">
                <ShoppingBag className="size-5" />
              </span>
              <div>
                <p className="text-xs text-plum-500">New order · just now</p>
                <p className="text-sm font-semibold text-plum-900">+$128.00 from Paris</p>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

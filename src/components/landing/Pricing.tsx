"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import { useState } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { Badge, Button, Container, SectionHeading } from "@/components/ui";
import { plans, YEARLY_DISCOUNT, type Plan } from "@/data/landing";
import { cn } from "@/lib/utils";

type Billing = "monthly" | "yearly";

function PlanPrice({ plan, billing }: { plan: Plan; billing: Billing }) {
  if (plan.monthly === null) {
    return <p className="font-display text-5xl">Custom</p>;
  }
  const price = billing === "yearly" ? Math.round(plan.monthly * (1 - YEARLY_DISCOUNT)) : plan.monthly;

  return (
    <div className="flex items-end gap-1">
      <span className="font-display text-5xl">$</span>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={price}
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.25 }}
          className="font-display text-5xl tabular-nums"
        >
          {price}
        </motion.span>
      </AnimatePresence>
      <span className="mb-1.5 text-sm opacity-70">/ month</span>
    </div>
  );
}

export function Pricing() {
  const [billing, setBilling] = useState<Billing>("monthly");

  return (
    <section id="pricing" className="scroll-mt-24 py-24 sm:py-32">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Pricing"
            title="Simple plans that grow with your glow"
            description="Start free for 14 days. No credit card required, cancel anytime."
          />
        </Reveal>

        {/* Billing toggle */}
        <Reveal delay={0.1} className="mt-10 flex justify-center">
          <div className="relative inline-flex rounded-full border border-plum-100 bg-ivory p-1 shadow-soft">
            {(["monthly", "yearly"] as const).map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setBilling(option)}
                className={cn(
                  "relative z-10 flex cursor-pointer items-center gap-2 rounded-full px-5 py-2 text-sm font-medium capitalize transition-colors duration-300",
                  billing === option ? "text-ivory" : "text-plum-500 hover:text-plum-900",
                )}
                aria-pressed={billing === option}
              >
                {billing === option && (
                  <motion.span
                    layoutId="billing-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-plum-900"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                {option}
                {option === "yearly" && (
                  <span
                    className={cn(
                      "rounded-full px-1.5 py-0.5 text-[10px] font-semibold",
                      billing === "yearly" ? "bg-blush-500 text-white" : "bg-blush-100 text-blush-700",
                    )}
                  >
                    −20%
                  </span>
                )}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-14 grid items-center gap-6 lg:grid-cols-3">
          {plans.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 0.1}>
              <article
                className={cn(
                  "group relative flex flex-col rounded-[2rem] p-8 transition-all duration-500 ease-out hover:-translate-y-1.5",
                  plan.highlighted
                    ? "bg-plum-950 text-ivory shadow-[0_30px_80px_-20px_rgb(42_23_48/0.6)] lg:scale-105 lg:py-12"
                    : "border border-plum-100 bg-ivory text-plum-900 shadow-soft hover:border-blush-200 hover:shadow-card",
                )}
              >
                {plan.highlighted && (
                  <>
                    <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[2rem]">
                      <div className="absolute -top-20 -right-20 size-64 rounded-full bg-blush-500/30 blur-3xl transition-transform duration-700 group-hover:scale-125" />
                    </div>
                    <Badge tone="champagne" className="absolute -top-3 left-1/2 -translate-x-1/2 shadow-soft">
                      <Sparkles className="size-3" /> Most popular
                    </Badge>
                  </>
                )}

                <div className="relative">
                  <h3 className="text-lg font-semibold">{plan.name}</h3>
                  <p className={cn("mt-1 text-sm", plan.highlighted ? "text-plum-300" : "text-plum-500")}>
                    {plan.description}
                  </p>

                  <div className="mt-6 h-14">
                    <PlanPrice plan={plan} billing={billing} />
                  </div>
                  <p className={cn("mt-1 h-5 text-xs", plan.highlighted ? "text-plum-300" : "text-plum-500")}>
                    {plan.monthly !== null && billing === "yearly" && "Billed yearly"}
                  </p>

                  <Button
                    href="/login"
                    variant={plan.highlighted ? "accent" : "outline"}
                    className="mt-6 w-full"
                  >
                    {plan.cta}
                  </Button>

                  <ul className="mt-8 space-y-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-sm">
                        <span
                          className={cn(
                            "mt-0.5 grid size-5 shrink-0 place-items-center rounded-full",
                            plan.highlighted ? "bg-blush-500/20 text-blush-300" : "bg-blush-100 text-blush-600",
                          )}
                        >
                          <Check className="size-3" strokeWidth={3} />
                        </span>
                        <span className={plan.highlighted ? "text-plum-100" : "text-plum-600"}>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

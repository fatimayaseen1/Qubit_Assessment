"use client";

import { AnimatePresence, motion } from "framer-motion";
import { MessageCircleHeart, Plus } from "lucide-react";
import { useId, useState } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { Button, Container, SectionHeading } from "@/components/ui";
import { faqs } from "@/data/landing";
import { cn } from "@/lib/utils";

function FAQItem({
  question,
  answer,
  open,
  onToggle,
}: {
  question: string;
  answer: string;
  open: boolean;
  onToggle: () => void;
}) {
  const id = useId();
  return (
    <div
      className={cn(
        "rounded-2xl border transition-colors duration-300",
        open ? "border-blush-200 bg-ivory shadow-soft" : "border-plum-100 bg-ivory/60 hover:border-plum-200",
      )}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={id}
        className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left"
      >
        <span className="font-medium text-plum-900">{question}</span>
        <span
          className={cn(
            "grid size-8 shrink-0 place-items-center rounded-full transition-all duration-300",
            open ? "rotate-45 bg-blush-500 text-white" : "bg-blush-50 text-blush-600",
          )}
        >
          <Plus className="size-4" />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-6 text-sm leading-relaxed text-plum-500">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-24 py-24 sm:py-32">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            align="left"
            eyebrow="FAQ"
            title="Questions, answered"
            description="Everything you need to know before you start. Can't find what you're looking for?"
          />
          <div className="mt-8 flex flex-wrap items-center gap-4 rounded-3xl border border-plum-100 bg-gradient-to-br from-blush-50 to-champagne-100/60 p-5">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-ivory text-blush-600 shadow-soft">
              <MessageCircleHeart className="size-6" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-plum-900">Still curious?</p>
              <p className="text-sm text-plum-500">Our beauty-ops team replies within a few hours.</p>
            </div>
            <Button href="mailto:hello@glowdesk.io" variant="primary" size="sm" className="w-full sm:w-auto">
              Contact us
            </Button>
          </div>
        </Reveal>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <Reveal key={faq.question} delay={i * 0.05}>
              <FAQItem
                question={faq.question}
                answer={faq.answer}
                open={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? null : i)}
              />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

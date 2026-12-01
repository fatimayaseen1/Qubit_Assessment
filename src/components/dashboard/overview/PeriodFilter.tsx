"use client";

import { motion } from "framer-motion";
import { periods, type Period } from "@/data/analytics";
import { cn } from "@/lib/utils";

export function PeriodFilter({ value, onChange }: { value: Period; onChange: (p: Period) => void }) {
  return (
    <div
      role="radiogroup"
      aria-label="Date range"
      className="inline-flex rounded-full border border-plum-100 bg-ivory p-1 shadow-soft"
    >
      {periods.map((p) => {
        const active = p.value === value;
        return (
          <button
            key={p.value}
            type="button"
            role="radio"
            aria-checked={active}
            title={p.long}
            onClick={() => onChange(p.value)}
            className={cn(
              "relative cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-200",
              active ? "text-ivory" : "text-plum-500 hover:text-plum-900",
            )}
          >
            {active && (
              <motion.span
                layoutId="period-pill"
                className="absolute inset-0 rounded-full bg-plum-900"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            )}
            <span className="relative">{p.label}</span>
          </button>
        );
      })}
    </div>
  );
}

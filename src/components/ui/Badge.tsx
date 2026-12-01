import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const tones = {
  blush: "bg-blush-100 text-blush-700 ring-blush-200",
  plum: "bg-plum-100 text-plum-700 ring-plum-200",
  champagne: "bg-champagne-100 text-champagne-700 ring-champagne-300",
  success: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  warning: "bg-amber-50 text-amber-700 ring-amber-200",
  danger: "bg-red-50 text-red-700 ring-red-200",
  neutral: "bg-plum-50 text-plum-600 ring-plum-100",
} as const;

export type BadgeTone = keyof typeof tones;

type BadgeProps = ComponentProps<"span"> & {
  tone?: BadgeTone;
  /** Shows a small status dot before the label. */
  dot?: boolean;
};

export function Badge({ tone = "blush", dot, className, children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset",
        tones[tone],
        className,
      )}
      {...props}
    >
      {dot && <span className="size-1.5 rounded-full bg-current" aria-hidden />}
      {children}
    </span>
  );
}

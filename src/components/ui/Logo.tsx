import Link from "next/link";
import { useId } from "react";
import { cn } from "@/lib/utils";

type LogoProps = {
  href?: string;
  className?: string;
  /** Light variant for dark backgrounds. */
  inverted?: boolean;
  /** Hide the wordmark (icon only). */
  iconOnly?: boolean;
};

export function LogoMark({ className }: { className?: string }) {
  // Unique gradient id: several logos can be on one page (some hidden), and a
  // duplicate id inside a display:none subtree breaks the fill.
  const gradientId = `glowdesk-mark-${useId().replace(/:/g, "")}`;
  return (
    <svg viewBox="0 0 32 32" className={cn("size-8", className)} aria-hidden>
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--color-blush-400)" />
          <stop offset="60%" stopColor="var(--color-blush-600)" />
          <stop offset="100%" stopColor="var(--color-plum-700)" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="10" fill={`url(#${gradientId})`} />
      {/* Stylised lipstick bullet + sparkle */}
      <path d="M12 24v-8.5c0-2.5 1.6-4.6 4-5.5 2.4.9 4 3 4 5.5V24z" fill="white" fillOpacity="0.95" />
      <rect x="10.5" y="22.5" width="11" height="3" rx="1.2" fill="white" fillOpacity="0.6" />
      <path d="M24 6.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z" fill="var(--color-champagne-300)" />
    </svg>
  );
}

export function Logo({ href = "/", className, inverted, iconOnly }: LogoProps) {
  return (
    <Link href={href} className={cn("group inline-flex items-center gap-2.5", className)} aria-label="Glowdesk home">
      <LogoMark className="transition-transform duration-300 group-hover:rotate-[-6deg] group-hover:scale-105" />
      {!iconOnly && (
        <span className={cn("font-display text-xl font-semibold tracking-tight", inverted ? "text-ivory" : "text-plum-900")}>
          Glowdesk
        </span>
      )}
    </Link>
  );
}

import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

const variants = {
  primary:
    "bg-plum-900 text-ivory shadow-soft hover:bg-plum-800 hover:shadow-glow hover:-translate-y-0.5",
  accent:
    "bg-blush-500 text-white shadow-soft hover:bg-blush-600 hover:shadow-glow hover:-translate-y-0.5",
  secondary: "bg-blush-100 text-blush-800 hover:bg-blush-200",
  outline:
    "border border-plum-200 bg-ivory/60 text-plum-900 hover:border-plum-400 hover:bg-ivory",
  ghost: "text-plum-700 hover:bg-plum-100/70 hover:text-plum-900",
  danger: "bg-red-600 text-white hover:bg-red-700",
} as const;

const sizes = {
  sm: "h-9 px-3.5 text-sm gap-1.5",
  md: "h-11 px-5 text-sm gap-2",
  lg: "h-13 px-7 text-base gap-2.5",
  icon: "h-10 w-10 justify-center",
} as const;

export type ButtonVariant = keyof typeof variants;
export type ButtonSize = keyof typeof sizes;

type BaseProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
};

type ButtonAsButton = BaseProps & Omit<ComponentProps<"button">, keyof BaseProps> & { href?: undefined };
type ButtonAsLink = BaseProps & Omit<ComponentProps<typeof Link>, keyof BaseProps> & { href: string };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

export function buttonClasses(variant: ButtonVariant = "primary", size: ButtonSize = "md", className?: string) {
  return cn(
    "inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full font-medium whitespace-nowrap",
    "transition-all duration-300 ease-out active:translate-y-0 active:scale-[0.98]",
    "disabled:pointer-events-none disabled:opacity-50",
    variants[variant],
    sizes[size],
    className,
  );
}

/** Pill button. Renders a Next.js `Link` when `href` is provided. */
export function Button({ variant, size, className, children, ...rest }: ButtonProps) {
  const classes = buttonClasses(variant, size, className);

  if (typeof rest.href === "string") {
    const linkProps = rest as Omit<ButtonAsLink, keyof BaseProps>;
    return (
      <Link {...linkProps} className={classes}>
        {children}
      </Link>
    );
  }

  const { type = "button", ...buttonProps } = rest as Omit<ButtonAsButton, keyof BaseProps>;
  return (
    <button type={type} {...buttonProps} className={classes}>
      {children}
    </button>
  );
}

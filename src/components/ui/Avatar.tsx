import { cn } from "@/lib/utils";

const gradients = [
  "from-blush-300 to-blush-600",
  "from-champagne-300 to-blush-400",
  "from-plum-300 to-plum-600",
  "from-blush-200 to-plum-400",
  "from-champagne-300 to-champagne-700",
  "from-blush-400 to-plum-700",
];

const sizes = {
  sm: "size-8 text-xs",
  md: "size-10 text-sm",
  lg: "size-14 text-lg",
  xl: "size-24 text-3xl",
} as const;

export function initials(name: string) {
  return (
    name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]!.toUpperCase())
      .join("") || "?"
  );
}

/** Stable gradient per name, so the same person always gets the same colour. */
function gradientFor(name: string) {
  let hash = 0;
  for (const char of name) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return gradients[hash % gradients.length];
}

type AvatarProps = {
  name: string;
  size?: keyof typeof sizes;
  className?: string;
};

export function Avatar({ name, size = "md", className }: AvatarProps) {
  return (
    <span
      className={cn(
        "grid shrink-0 place-items-center rounded-full bg-gradient-to-br font-semibold text-white select-none",
        gradientFor(name),
        sizes[size],
        className,
      )}
      aria-hidden
    >
      {initials(name)}
    </span>
  );
}

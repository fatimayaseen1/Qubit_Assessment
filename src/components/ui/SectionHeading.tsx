import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
};

/** Eyebrow + serif title + supporting copy, used to open every landing section. */
export function SectionHeading({ eyebrow, title, description, align = "center", className }: SectionHeadingProps) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-blush-600 uppercase">{eyebrow}</p>
      )}
      <h2 className="font-display text-3xl leading-tight text-plum-900 sm:text-4xl lg:text-5xl">{title}</h2>
      {description && <p className="mt-4 text-base leading-relaxed text-plum-500 sm:text-lg">{description}</p>}
    </div>
  );
}

import { useId, type ComponentProps } from "react";
import { cn } from "@/lib/utils";

type TextareaProps = ComponentProps<"textarea"> & {
  label?: string;
  error?: string;
  hint?: string;
  containerClassName?: string;
};

export function Textarea({ label, error, hint, id, className, containerClassName, maxLength, value, ...props }: TextareaProps) {
  const autoId = useId();
  const textareaId = id ?? autoId;
  const length = typeof value === "string" ? value.length : 0;

  return (
    <div className={cn("space-y-1.5", containerClassName)}>
      {label && (
        <label htmlFor={textareaId} className="block text-sm font-medium text-plum-800">
          {label}
        </label>
      )}
      <textarea
        id={textareaId}
        value={value}
        maxLength={maxLength}
        aria-invalid={error ? true : undefined}
        className={cn(
          "min-h-28 w-full resize-y rounded-xl border bg-ivory px-3.5 py-3 text-sm text-plum-900 transition-all duration-200",
          "placeholder:text-plum-300 focus:ring-4 focus:outline-none",
          error
            ? "border-red-300 focus:border-red-400 focus:ring-red-100"
            : "border-plum-200 hover:border-plum-300 focus:border-blush-400 focus:ring-blush-100",
          className,
        )}
        {...props}
      />
      <div className="flex justify-between gap-3 text-xs">
        {error ? <p className="text-red-600">{error}</p> : <p className="text-plum-400">{hint}</p>}
        {maxLength && (
          <p className={cn("shrink-0 tabular-nums", length > maxLength * 0.9 ? "text-amber-600" : "text-plum-400")}>
            {length}/{maxLength}
          </p>
        )}
      </div>
    </div>
  );
}

import { useId, type ComponentProps, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type InputProps = ComponentProps<"input"> & {
  label?: string;
  error?: string;
  hint?: string;
  /** Icon shown inside the field on the left. */
  icon?: ReactNode;
  /** Element shown inside the field on the right (e.g. a toggle button). */
  trailing?: ReactNode;
  containerClassName?: string;
};

export function Input({ label, error, hint, icon, trailing, id, className, containerClassName, ...props }: InputProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const describedBy = error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined;

  return (
    <div className={cn("space-y-1.5", containerClassName)}>
      {label && (
        <label htmlFor={inputId} className="block text-sm font-medium text-plum-800">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <span className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-plum-500 [&>svg]:size-4">
            {icon}
          </span>
        )}
        <input
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={cn(
            "h-11 w-full rounded-xl border bg-ivory px-3.5 text-sm text-plum-900 transition-all duration-200",
            "placeholder:text-plum-400 focus:ring-4 focus:outline-none",
            error
              ? "border-red-300 focus:border-red-400 focus:ring-red-100"
              : "border-plum-200 hover:border-plum-300 focus:border-blush-400 focus:ring-blush-100",
            icon && "pl-10",
            trailing && "pr-11",
            className,
          )}
          {...props}
        />
        {trailing && <span className="absolute top-1/2 right-1.5 -translate-y-1/2">{trailing}</span>}
      </div>
      {error ? (
        <p id={`${inputId}-error`} className="text-xs text-red-600">
          {error}
        </p>
      ) : hint ? (
        <p id={`${inputId}-hint`} className="text-xs text-plum-500">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

import { ChevronDown } from "lucide-react";
import { useId, type ComponentProps } from "react";
import { cn } from "@/lib/utils";

type Option = { value: string; label: string };

type SelectProps = Omit<ComponentProps<"select">, "children"> & {
  label?: string;
  /** Visually hide the label (still read by screen readers). */
  hideLabel?: boolean;
  error?: string;
  options: readonly Option[];
  /** Optional first option, e.g. "All roles". */
  placeholder?: string;
  containerClassName?: string;
};

export function Select({
  label,
  hideLabel,
  error,
  options,
  placeholder,
  id,
  className,
  containerClassName,
  ...props
}: SelectProps) {
  const autoId = useId();
  const selectId = id ?? autoId;

  return (
    <div className={cn("space-y-1.5", containerClassName)}>
      {label && (
        <label htmlFor={selectId} className={cn("block text-sm font-medium text-plum-800", hideLabel && "sr-only")}>
          {label}
        </label>
      )}
      <div className="relative">
        <select
          id={selectId}
          aria-invalid={error ? true : undefined}
          className={cn(
            "h-11 w-full cursor-pointer appearance-none rounded-xl border bg-ivory pr-10 pl-3.5 text-sm text-plum-900 transition-all duration-200",
            "focus:ring-4 focus:outline-none",
            error
              ? "border-red-300 focus:border-red-400 focus:ring-red-100"
              : "border-plum-200 hover:border-plum-300 focus:border-blush-400 focus:ring-blush-100",
            className,
          )}
          {...props}
        >
          {placeholder !== undefined && <option value="">{placeholder}</option>}
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-plum-400" />
      </div>
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}

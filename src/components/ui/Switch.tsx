"use client";

import { useId } from "react";
import { cn } from "@/lib/utils";

type SwitchProps = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  description?: string;
  disabled?: boolean;
};

/** Accessible toggle row: label + description on the left, switch on the right. */
export function Switch({ checked, onChange, label, description, disabled }: SwitchProps) {
  const id = useId();
  return (
    <div className="flex items-start justify-between gap-4 py-4">
      <div className="min-w-0">
        <label htmlFor={id} className="cursor-pointer text-sm font-medium text-plum-900">
          {label}
        </label>
        {description && <p className="mt-0.5 text-sm text-plum-500">{description}</p>}
      </div>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={cn(
          "relative mt-0.5 inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors duration-300",
          "focus-visible:ring-4 focus-visible:ring-blush-100 disabled:cursor-not-allowed disabled:opacity-50",
          checked ? "bg-blush-500" : "bg-plum-200",
        )}
      >
        <span
          className={cn(
            "inline-block size-5 rounded-full bg-white shadow-soft transition-transform duration-300 ease-out",
            checked ? "translate-x-[22px]" : "translate-x-0.5",
          )}
        />
      </button>
    </div>
  );
}

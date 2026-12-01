import { AlertTriangle, CheckCircle2, XCircle } from "lucide-react";
import type { StockStatus, TopShade } from "@/data/analytics";
import { cn, formatCurrency } from "@/lib/utils";

const stockStyles: Record<StockStatus, { label: string; icon: typeof CheckCircle2; className: string }> = {
  "in-stock": { label: "In stock", icon: CheckCircle2, className: "bg-emerald-50 text-emerald-700" },
  low: { label: "Low stock", icon: AlertTriangle, className: "bg-amber-50 text-amber-700" },
  out: { label: "Sold out", icon: XCircle, className: "bg-red-50 text-red-700" },
};

export function TopShades({ shades, scale = 1 }: { shades: TopShade[]; scale?: number }) {
  return (
    <section className="rounded-3xl border border-plum-100 bg-ivory p-5 shadow-soft sm:p-6" aria-labelledby="shades-title">
      <h3 id="shades-title" className="text-base font-semibold text-plum-900">
        Top shades
      </h3>
      <p className="mt-1 text-sm text-plum-500">Best sellers by units this period</p>

      <ul className="mt-5 divide-y divide-plum-50">
        {shades.map((shade, i) => {
          const stock = stockStyles[shade.stock];
          const StockIcon = stock.icon;
          return (
            <li key={shade.name} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
              <span className="w-4 text-xs font-medium text-plum-300 tabular-nums">{i + 1}</span>
              <span
                className="size-9 shrink-0 rounded-full shadow-soft ring-2 ring-white"
                style={{ backgroundColor: shade.color }}
                aria-hidden
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-plum-900">{shade.name}</p>
                <p className="truncate text-xs text-plum-400">
                  {Math.round(shade.units * scale).toLocaleString("en-US")} sold · {shade.product}
                </p>
              </div>
              <div className="flex flex-col items-end gap-1">
                <span className="text-sm font-semibold text-plum-900 tabular-nums">
                  {formatCurrency(shade.revenue * scale)}
                </span>
                <span
                  className={cn(
                    "inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[11px] font-medium",
                    stock.className,
                  )}
                >
                  <StockIcon className="size-3" aria-hidden /> {stock.label}
                </span>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

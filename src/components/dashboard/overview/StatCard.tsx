import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import type { Stat } from "@/data/analytics";
import { chartColors } from "@/config/chart";
import { cn, formatCompact, formatCurrency } from "@/lib/utils";

export function formatStatValue(stat: Pick<Stat, "value" | "format">) {
  if (stat.format === "percent") return `${stat.value.toFixed(1)}%`;
  if (stat.format === "currency") {
    return stat.value >= 100_000 ? `$${formatCompact(stat.value)}` : formatCurrency(stat.value);
  }
  return stat.value >= 10_000 ? formatCompact(stat.value) : Math.round(stat.value).toLocaleString("en-US");
}

/** 12-point trend line: de-emphasised line, current period marked in the accent. */
function Sparkline({ values }: { values: number[] }) {
  const w = 120;
  const h = 36;
  const pad = 5;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const points = values.map((v, i) => [
    pad + (i / (values.length - 1)) * (w - pad * 2),
    pad + (1 - (v - min) / span) * (h - pad * 2),
  ]);
  const d = points.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  const [lx, ly] = points[points.length - 1];

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-9 w-[120px]" aria-hidden>
      <path d={d} fill="none" stroke={chartColors.muted} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={lx} cy={ly} r={4} fill={chartColors.current} stroke={chartColors.surface} strokeWidth={2} />
    </svg>
  );
}

export function StatCard({ stat, periodLabel }: { stat: Stat; periodLabel: string }) {
  const up = stat.delta >= 0;
  const good = up === stat.upIsGood;
  const Arrow = up ? ArrowUpRight : ArrowDownRight;

  return (
    <div className="group rounded-3xl border border-plum-100 bg-ivory p-5 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-blush-200 hover:shadow-card">
      <p className="text-sm text-plum-500">{stat.label}</p>
      <div className="mt-3 flex items-end justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-[1.75rem] leading-none font-semibold tracking-tight text-plum-900">
            {formatStatValue(stat)}
          </p>
          <p className="mt-3 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs">
            <span
              className={cn(
                "inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 font-semibold",
                good ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700",
              )}
            >
              <Arrow className="size-3.5" aria-hidden />
              {up ? "+" : "−"}
              {Math.abs(stat.delta * 100).toFixed(1)}%
            </span>
            <span className="text-plum-500">vs previous {periodLabel}</span>
          </p>
        </div>
        <Sparkline values={stat.trend} />
      </div>
    </div>
  );
}

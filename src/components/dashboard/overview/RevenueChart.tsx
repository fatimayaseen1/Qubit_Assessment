"use client";

import { BarChart3, Table2 } from "lucide-react";
import { useMemo, useState } from "react";
import { Area, CartesianGrid, ComposedChart, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { chartColors } from "@/config/chart";
import type { RevenuePoint } from "@/data/analytics";
import { cn, formatCurrency } from "@/lib/utils";

type TooltipRow = { dataKey?: unknown; value?: unknown };

/** Crosshair readout: values lead, series names follow, keyed with line strokes. */
function RevenueTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: ReadonlyArray<TooltipRow>;
  label?: unknown;
}) {
  if (!active || !payload?.length) return null;
  const value = (key: string) => Number(payload.find((p) => p.dataKey === key)?.value ?? 0);
  const current = value("revenue");
  const previous = value("previous");
  const change = previous ? (current - previous) / previous : 0;

  return (
    <div className="min-w-44 rounded-xl border border-plum-100 bg-ivory px-3.5 py-3 shadow-card">
      <p className="text-xs text-plum-400">{String(label)}</p>
      <div className="mt-2 space-y-1.5">
        {[
          { key: "revenue", name: "This period", value: current, color: chartColors.current },
          { key: "previous", name: "Previous period", value: previous, color: chartColors.previous },
        ].map((row) => (
          <div key={row.key} className="flex items-center gap-2.5">
            <span className="h-0.5 w-3 rounded-full" style={{ backgroundColor: row.color }} />
            <span className="text-sm font-semibold text-plum-900 tabular-nums">{formatCurrency(row.value)}</span>
            <span className="text-xs text-plum-500">{row.name}</span>
          </div>
        ))}
      </div>
      <p className={cn("mt-2 text-xs font-medium", change >= 0 ? "text-emerald-700" : "text-red-700")}>
        {change >= 0 ? "+" : "−"}
        {Math.abs(change * 100).toFixed(1)}% vs previous
      </p>
    </div>
  );
}

function Legend() {
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-plum-600">
      <span className="flex items-center gap-2">
        <span className="h-2.5 w-3.5 rounded-sm" style={{ backgroundColor: chartColors.current }} />
        This period
      </span>
      <span className="flex items-center gap-2">
        <span className="h-0.5 w-3.5 rounded-full" style={{ backgroundColor: chartColors.previous }} />
        Previous period
      </span>
    </div>
  );
}

/** Round axis: 4 clean steps (1, 2, 2.5 or 5 × 10ⁿ) covering the data. */
function niceTicks(max: number, steps = 4) {
  const raw = max / steps;
  const magnitude = 10 ** Math.floor(Math.log10(raw || 1));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * magnitude).find((s) => s >= raw) ?? raw;
  return Array.from({ length: steps + 1 }, (_, i) => i * step);
}

const compactAxis = (v: number) =>
  v >= 1000 ? `$${new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(v)}` : `$${v}`;

type RevenueChartProps = {
  data: RevenuePoint[];
  total: number;
  delta: number;
  title: string;
};

export function RevenueChart({ data, total, delta, title }: RevenueChartProps) {
  const [view, setView] = useState<"chart" | "table">("chart");
  const ticks = useMemo(() => niceTicks(Math.max(...data.map((d) => Math.max(d.revenue, d.previous)))), [data]);

  return (
    <section className="rounded-3xl border border-plum-100 bg-ivory p-5 shadow-soft sm:p-6" aria-labelledby="revenue-title">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h3 id="revenue-title" className="text-base font-semibold text-plum-900">
            {title}
          </h3>
          <p className="mt-1 flex flex-wrap items-baseline gap-x-2">
            <span className="text-2xl font-semibold tracking-tight text-plum-900">{formatCurrency(total)}</span>
            <span className={cn("text-sm font-medium", delta >= 0 ? "text-emerald-700" : "text-red-700")}>
              {delta >= 0 ? "+" : "−"}
              {Math.abs(delta * 100).toFixed(1)}% vs previous period
            </span>
          </p>
        </div>

        <div className="inline-flex rounded-xl border border-plum-100 bg-cream p-0.5" role="group" aria-label="View">
          {(
            [
              { key: "chart", icon: BarChart3, label: "Chart" },
              { key: "table", icon: Table2, label: "Table" },
            ] as const
          ).map(({ key, icon: Icon, label }) => (
            <button
              key={key}
              type="button"
              onClick={() => setView(key)}
              aria-pressed={view === key}
              className={cn(
                "flex cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors",
                view === key ? "bg-ivory text-plum-900 shadow-soft" : "text-plum-500 hover:text-plum-900",
              )}
            >
              <Icon className="size-3.5" /> {label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4">
        <Legend />
      </div>

      {view === "chart" ? (
        <div className="mt-4 h-72 sm:h-80" role="img" aria-label={`${title} chart, this period versus previous period`}>
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
              <defs>
                <linearGradient id="revenue-wash" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={chartColors.current} stopOpacity={0.14} />
                  <stop offset="100%" stopColor={chartColors.current} stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} stroke={chartColors.grid} strokeWidth={1} />
              <XAxis
                dataKey="label"
                tickLine={false}
                axisLine={{ stroke: chartColors.grid }}
                tick={{ fill: chartColors.axis, fontSize: 12 }}
                tickMargin={10}
                minTickGap={24}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                tick={{ fill: chartColors.axis, fontSize: 12 }}
                tickFormatter={compactAxis}
                ticks={ticks}
                domain={[0, ticks[ticks.length - 1]]}
                width={56}
              />
              <Tooltip
                content={(props) => <RevenueTooltip {...props} />}
                cursor={{ stroke: chartColors.axis, strokeWidth: 1 }}
              />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke={chartColors.current}
                strokeWidth={2}
                fill="url(#revenue-wash)"
                activeDot={{ r: 5, fill: chartColors.current, stroke: chartColors.surface, strokeWidth: 2 }}
                dot={false}
                animationDuration={700}
              />
              <Line
                type="monotone"
                dataKey="previous"
                stroke={chartColors.previous}
                strokeWidth={2}
                strokeLinecap="round"
                dot={false}
                activeDot={{ r: 4, fill: chartColors.previous, stroke: chartColors.surface, strokeWidth: 2 }}
                animationDuration={700}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <div className="mt-4 max-h-80 overflow-auto rounded-xl border border-plum-100">
          <table className="w-full text-sm">
            <thead className="sticky top-0 bg-cream text-left text-xs text-plum-500">
              <tr>
                <th className="px-4 py-2.5 font-medium">Period</th>
                <th className="px-4 py-2.5 text-right font-medium">This period</th>
                <th className="px-4 py-2.5 text-right font-medium">Previous</th>
                <th className="px-4 py-2.5 text-right font-medium">Change</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-plum-50">
              {data.map((row) => {
                const change = (row.revenue - row.previous) / row.previous;
                return (
                  <tr key={row.label} className="transition-colors hover:bg-cream/60">
                    <td className="px-4 py-2.5 text-plum-700">{row.label}</td>
                    <td className="px-4 py-2.5 text-right font-medium text-plum-900 tabular-nums">
                      {formatCurrency(row.revenue)}
                    </td>
                    <td className="px-4 py-2.5 text-right text-plum-600 tabular-nums">{formatCurrency(row.previous)}</td>
                    <td
                      className={cn(
                        "px-4 py-2.5 text-right tabular-nums",
                        change >= 0 ? "text-emerald-700" : "text-red-700",
                      )}
                    >
                      {change >= 0 ? "+" : "−"}
                      {Math.abs(change * 100).toFixed(1)}%
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

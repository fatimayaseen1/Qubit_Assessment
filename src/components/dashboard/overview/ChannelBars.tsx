import { TrendingUp } from "lucide-react";
import { chartColors } from "@/config/chart";
import type { Channel } from "@/data/analytics";
import { formatCurrency } from "@/lib/utils";

/** Ranked horizontal bars, one series → one colour. Value sits at the bar tip. */
export function ChannelBars({ channels, total }: { channels: Channel[]; total: number }) {
  const ranked = [...channels].sort((a, b) => b.share - a.share);
  const max = ranked[0]?.share ?? 1;

  return (
    <section
      className="flex h-full flex-col rounded-3xl border border-plum-100 bg-ivory p-5 shadow-soft sm:p-6"
      aria-labelledby="channels-title"
    >
      <h3 id="channels-title" className="text-base font-semibold text-plum-900">
        Sales by channel
      </h3>
      <p className="mt-1 text-sm text-plum-500">Share of revenue this period</p>

      <ul className="mt-6 space-y-5">
        {ranked.map((channel) => {
          const amount = total * channel.share;
          return (
            <li key={channel.name}>
              <div className="mb-2 flex items-baseline justify-between gap-3 text-sm">
                <span className="text-plum-700">{channel.name}</span>
                <span className="font-semibold text-plum-900 tabular-nums">{Math.round(channel.share * 100)}%</span>
              </div>
              <div
                className="group relative h-2.5 rounded-r-[4px] bg-plum-50"
                tabIndex={0}
                aria-label={`${channel.name}: ${formatCurrency(amount)}, ${Math.round(channel.share * 100)}% of revenue`}
              >
                <div
                  className="h-full rounded-r-[4px] transition-[filter] duration-200 group-hover:brightness-110 group-focus-visible:brightness-110"
                  style={{ width: `${(channel.share / max) * 100}%`, backgroundColor: chartColors.current }}
                />
                {/* Hover / focus readout */}
                <span className="pointer-events-none absolute -top-9 left-0 rounded-lg border border-plum-100 bg-ivory px-2.5 py-1 text-xs whitespace-nowrap opacity-0 shadow-card transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <span className="font-semibold text-plum-900">{formatCurrency(amount)}</span>{" "}
                  <span className="text-plum-500">{channel.name}</span>
                </span>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="mt-auto pt-6">
        <p className="flex items-start gap-3 rounded-2xl bg-cream px-4 py-3 text-sm text-plum-600">
          <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-emerald-50 text-emerald-700">
            <TrendingUp className="size-4" />
          </span>
          <span>
            <span className="font-semibold text-plum-900">{ranked[0]?.name}</span> drives almost half your revenue.
            Retail partners grew fastest this period.
          </span>
        </p>
      </div>
    </section>
  );
}

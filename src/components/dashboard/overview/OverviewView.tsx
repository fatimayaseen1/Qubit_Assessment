"use client";

import { Download, Eye } from "lucide-react";
import { useMemo, useState, useSyncExternalStore } from "react";
import { useAuth } from "@/components/auth/AuthProvider";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import {
  channels,
  getRevenueSeries,
  getStats,
  memberStore,
  periods,
  recentOrders,
  topShades,
  type Period,
  type RevenuePoint,
} from "@/data/analytics";
import { PageHeader } from "../PageHeader";
import { ChannelBars } from "./ChannelBars";
import { PeriodFilter } from "./PeriodFilter";
import { RecentOrders } from "./RecentOrders";
import { RevenueChart } from "./RevenueChart";
import { StatCard } from "./StatCard";
import { StoreGoal } from "./StoreGoal";
import { TopShades } from "./TopShades";

/** Time-of-day greeting, read on the client only (the page is prerendered). */
function useGreeting() {
  return useSyncExternalStore(
    () => () => {},
    () => {
      const hour = new Date().getHours();
      return hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
    },
    () => "Welcome back",
  );
}

function downloadCsv(filename: string, rows: RevenuePoint[]) {
  const csv = ["Period,This period (USD),Previous period (USD)", ...rows.map((r) => `"${r.label}",${r.revenue},${r.previous}`)].join(
    "\n",
  );
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const link = Object.assign(document.createElement("a"), { href: url, download: filename });
  link.click();
  URL.revokeObjectURL(url);
}

export function OverviewView() {
  const { user, isAdmin } = useAuth();
  const toast = useToast();
  const greeting = useGreeting();
  const [period, setPeriod] = useState<Period>("30d");

  const scope = isAdmin ? "brand" : "store";
  const periodMeta = periods.find((p) => p.value === period)!;
  const periodWord = period === "12m" ? "year" : period === "7d" ? "week" : "month";

  const series = useMemo(() => getRevenueSeries(period, scope), [period, scope]);
  const stats = useMemo(() => getStats(period, scope), [period, scope]);
  const revenue = stats[0];
  const monthRevenue = useMemo(() => getStats("30d", "store")[0].value, []);

  const firstName = user?.name.split(" ")[0];

  return (
    <>
      <PageHeader
        title={
          <>
            {greeting}
            {firstName && <>, {firstName}</>} <span aria-hidden>✨</span>
          </>
        }
        description={
          isAdmin
            ? "Here's how your brand is glowing across every store and channel."
            : `Here's how ${memberStore.name} is performing.`
        }
      />

      {/* Filters: one row, scoping everything below */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <PeriodFilter value={period} onChange={setPeriod} />
          <span className="text-sm text-plum-500">{periodMeta.long}</span>
        </div>
        {isAdmin ? (
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              downloadCsv(`glowdesk-revenue-${period}.csv`, series);
              toast({ title: "Report downloaded", description: `Revenue · ${periodMeta.long.toLowerCase()}` });
            }}
          >
            <Download className="size-4" /> Export CSV
          </Button>
        ) : (
          <span className="inline-flex items-center gap-2 rounded-full bg-plum-100 px-3 py-1.5 text-xs font-medium text-plum-700">
            <Eye className="size-3.5" /> {memberStore.name} · read-only
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.key} stat={stat} periodLabel={periodWord} />
        ))}
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-3">
        <div className="min-w-0 xl:col-span-2">
          <RevenueChart
            data={series}
            total={revenue.value}
            delta={revenue.delta}
            title={isAdmin ? "Revenue analytics" : `${memberStore.name} revenue`}
          />
        </div>
        {isAdmin ? (
          <ChannelBars channels={channels} total={revenue.value} />
        ) : (
          <StoreGoal store={memberStore.name} revenue={monthRevenue} goal={memberStore.goal} />
        )}
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-3">
        <div className="min-w-0 xl:col-span-2">
          <RecentOrders
            orders={isAdmin ? recentOrders : recentOrders.filter((o) => o.city === "Paris" || o.city === "London")}
            subtitle={isAdmin ? undefined : `Latest purchases at ${memberStore.name}`}
          />
        </div>
        <TopShades shades={topShades} scale={isAdmin ? 1 : 0.19} />
      </div>
    </>
  );
}

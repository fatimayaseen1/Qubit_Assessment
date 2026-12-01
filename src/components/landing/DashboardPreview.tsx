import {
  Bell,
  Boxes,
  LayoutDashboard,
  Package,
  Search,
  Settings,
  ShoppingBag,
  TrendingUp,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";

const stats = [
  { label: "Revenue", value: "$84,210", change: "+12.4%" },
  { label: "Orders", value: "1,284", change: "+8.1%" },
  { label: "Customers", value: "9,412", change: "+5.7%" },
  { label: "Low stock", value: "7 SKUs", change: "Reorder", warn: true },
];

const topShades = [
  { name: "Rose Velvet 04", type: "Matte lipstick", color: "#b8475d", sales: 92 },
  { name: "Honey Glow 220", type: "Serum foundation", color: "#d4a373", sales: 78 },
  { name: "Plum Noir 12", type: "Satin lipstick", color: "#5e2a4a", sales: 64 },
  { name: "Peach Dew", type: "Cream blush", color: "#f2a488", sales: 51 },
];

const navItems = [LayoutDashboard, Package, ShoppingBag, Users, Boxes, Settings];

/** Smooth revenue curve for the mockup chart (viewBox 0 0 400 140). */
const linePath =
  "M0,110 C30,104 50,92 80,96 S130,70 160,74 S210,52 240,58 S290,30 320,36 S370,14 400,18";
const areaPath = `${linePath} L400,140 L0,140 Z`;

/** Static, decorative dashboard mockup used in the landing hero. */
export function DashboardPreview({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-[28px] border border-plum-100 bg-ivory shadow-[0_40px_120px_-30px_rgb(42_23_48/0.35)]",
        className,
      )}
      aria-label="Glowdesk dashboard preview"
      role="img"
    >
      {/* Window chrome */}
      <div className="flex items-center gap-2 border-b border-plum-100 bg-cream/70 px-4 py-3">
        <span className="size-2.5 rounded-full bg-blush-300" />
        <span className="size-2.5 rounded-full bg-champagne-300" />
        <span className="size-2.5 rounded-full bg-plum-200" />
        <div className="mx-auto hidden w-64 items-center gap-2 rounded-full bg-ivory px-3 py-1 text-[11px] text-plum-400 ring-1 ring-plum-100 sm:flex">
          <Search className="size-3" /> app.glowdesk.io/dashboard
        </div>
      </div>

      <div className="flex">
        {/* Mini sidebar */}
        <aside className="hidden w-16 shrink-0 flex-col items-center gap-3 border-r border-plum-100 bg-plum-950 py-5 md:flex">
          <div className="mb-2 size-8 rounded-xl bg-gradient-to-br from-blush-400 to-plum-600" />
          {navItems.map((Icon, i) => (
            <span
              key={i}
              className={cn(
                "grid size-9 place-items-center rounded-xl text-plum-300",
                i === 0 && "bg-white/10 text-white",
              )}
            >
              <Icon className="size-4" />
            </span>
          ))}
        </aside>

        <div className="min-w-0 flex-1 p-4 sm:p-6">
          {/* Top bar */}
          <div className="mb-5 flex items-center justify-between">
            <div>
              <p className="text-[11px] text-plum-400">Good morning, Sofia</p>
              <p className="font-display text-lg text-plum-900 sm:text-xl">Brand overview</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="relative grid size-8 place-items-center rounded-full bg-cream ring-1 ring-plum-100">
                <Bell className="size-3.5 text-plum-500" />
                <span className="absolute top-1.5 right-1.5 size-1.5 rounded-full bg-blush-500" />
              </span>
              <span className="size-8 rounded-full bg-gradient-to-br from-champagne-300 to-blush-400" />
            </div>
          </div>

          {/* Stat cards */}
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="rounded-2xl border border-plum-100 bg-cream/60 p-3 sm:p-4">
                <p className="text-[11px] text-plum-400">{s.label}</p>
                <p className="mt-1 text-base font-semibold text-plum-900 sm:text-lg">{s.value}</p>
                <p className={cn("mt-1 text-[11px] font-medium", s.warn ? "text-amber-600" : "text-emerald-600")}>
                  {s.change}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-3 grid gap-3 lg:grid-cols-5">
            {/* Revenue chart */}
            <div className="rounded-2xl border border-plum-100 p-4 lg:col-span-3">
              <div className="mb-3 flex items-center justify-between">
                <p className="text-sm font-semibold text-plum-900">Revenue</p>
                <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700">
                  <TrendingUp className="size-3" /> 12.4%
                </span>
              </div>
              <svg viewBox="0 0 400 140" className="h-32 w-full sm:h-40" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="preview-area" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-blush-400)" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="var(--color-blush-400)" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {[35, 70, 105].map((y) => (
                  <line key={y} x1="0" x2="400" y1={y} y2={y} stroke="var(--color-plum-100)" strokeDasharray="4 6" />
                ))}
                <path d={areaPath} fill="url(#preview-area)" />
                <path d={linePath} fill="none" stroke="var(--color-blush-500)" strokeWidth="3" strokeLinecap="round" />
                <circle cx="320" cy="36" r="5" fill="white" stroke="var(--color-blush-500)" strokeWidth="3" />
              </svg>
              <div className="mt-2 flex justify-between text-[10px] text-plum-400">
                {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"].map((m) => (
                  <span key={m}>{m}</span>
                ))}
              </div>
            </div>

            {/* Top shades */}
            <div className="rounded-2xl border border-plum-100 p-4 lg:col-span-2">
              <p className="mb-3 text-sm font-semibold text-plum-900">Top shades</p>
              <ul className="space-y-3">
                {topShades.map((shade) => (
                  <li key={shade.name} className="flex items-center gap-3">
                    <span
                      className="size-7 shrink-0 rounded-full ring-2 ring-white shadow-soft"
                      style={{ backgroundColor: shade.color }}
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-medium text-plum-900">{shade.name}</p>
                      <div className="mt-1 h-1.5 rounded-full bg-plum-50">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-blush-300 to-blush-500"
                          style={{ width: `${shade.sales}%` }}
                        />
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Mock analytics for the overview page.
 * Deterministic (seeded), so server and client render the same numbers.
 */

export type Period = "7d" | "30d" | "12m";
export type Scope = "brand" | "store";

export const periods: { value: Period; label: string; long: string }[] = [
  { value: "7d", label: "7D", long: "Last 7 days" },
  { value: "30d", label: "30D", long: "Last 30 days" },
  { value: "12m", label: "12M", long: "Last 12 months" },
];

export type RevenuePoint = { label: string; revenue: number; previous: number };

/** Small seeded PRNG (mulberry32). */
function rng(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Labels ending on Dec 1 2026 (the demo's "today"). Fixed, so nothing reads the clock. */
function labelsFor(period: Period) {
  if (period === "12m") {
    // Dec '25 … Nov '26
    return Array.from({ length: 12 }, (_, i) => {
      const m = (11 + i) % 12;
      return `${MONTHS[m]} ’${i === 0 ? 25 : 26}`;
    });
  }
  const days = period === "7d" ? 7 : 30;
  const end = Date.UTC(2026, 11, 1);
  return Array.from({ length: days }, (_, i) => {
    const d = new Date(end - (days - 1 - i) * 86_400_000);
    return `${MONTHS[d.getUTCMonth()]} ${d.getUTCDate()}`;
  });
}

const SCOPE_FACTOR: Record<Scope, number> = { brand: 1, store: 0.19 };
const BASE_PER_POINT: Record<Period, number> = { "7d": 2_900, "30d": 2_750, "12m": 78_000 };

export function getRevenueSeries(period: Period, scope: Scope): RevenuePoint[] {
  const labels = labelsFor(period);
  const rand = rng((period === "7d" ? 7 : period === "30d" ? 30 : 12) * (scope === "brand" ? 101 : 211));
  const base = BASE_PER_POINT[period] * SCOPE_FACTOR[scope];

  return labels.map((label, i) => {
    const trend = 0.78 + (i / labels.length) * 0.4; // steady growth
    const season = period === "12m" && (i === 0 || i >= 10) ? 1.25 : 1; // holiday bump
    const weekend = period !== "12m" && (i % 7 === 4 || i % 7 === 5) ? 1.18 : 1;
    const revenue = Math.round(base * trend * season * weekend * (0.88 + rand() * 0.24));
    const previous = Math.round(revenue * (0.78 + rand() * 0.14));
    return { label, revenue, previous };
  });
}

export type Stat = {
  key: string;
  label: string;
  value: number;
  format: "currency" | "number" | "percent";
  /** Change vs previous period, as a fraction (0.12 = +12%). */
  delta: number;
  /** Whether a rising value is good (colours the delta). */
  upIsGood: boolean;
  trend: number[];
};

const AVG_ORDER = 54;

export function getStats(period: Period, scope: Scope): Stat[] {
  const series = getRevenueSeries(period, scope);
  const sum = (key: "revenue" | "previous") => series.reduce((total, p) => total + p[key], 0);
  const revenue = sum("revenue");
  const previous = sum("previous");
  const revenueDelta = (revenue - previous) / previous;
  const trend = series.slice(-12).map((p) => p.revenue);

  const orders = Math.round(revenue / AVG_ORDER);
  const prevOrders = Math.round(previous / (AVG_ORDER * 0.97));
  const units = Math.round(orders * 2.3);

  if (scope === "store") {
    return [
      { key: "revenue", label: "Store revenue", value: revenue, format: "currency", delta: revenueDelta, upIsGood: true, trend },
      {
        key: "orders",
        label: "Orders",
        value: orders,
        format: "number",
        delta: (orders - prevOrders) / prevOrders,
        upIsGood: true,
        trend: trend.map((v) => v / AVG_ORDER),
      },
      { key: "units", label: "Units sold", value: units, format: "number", delta: 0.091, upIsGood: true, trend: trend.map((v) => (v / AVG_ORDER) * 2.3) },
      { key: "returns", label: "Return rate", value: 2.4, format: "percent", delta: -0.12, upIsGood: false, trend: [3.1, 3, 2.9, 3, 2.8, 2.7, 2.8, 2.6, 2.6, 2.5, 2.5, 2.4] },
    ];
  }

  const customers = Math.round(orders * 0.62);
  return [
    { key: "revenue", label: "Revenue", value: revenue, format: "currency", delta: revenueDelta, upIsGood: true, trend },
    {
      key: "orders",
      label: "Orders",
      value: orders,
      format: "number",
      delta: (orders - prevOrders) / prevOrders,
      upIsGood: true,
      trend: trend.map((v) => v / AVG_ORDER),
    },
    { key: "aov", label: "Avg. order value", value: revenue / orders, format: "currency", delta: 0.034, upIsGood: true, trend: trend.map((v, i) => 50 + (v % 7) + i * 0.3) },
    { key: "customers", label: "Customers", value: customers, format: "number", delta: 0.057, upIsGood: true, trend: trend.map((v) => (v / AVG_ORDER) * 0.62) },
  ];
}

export type Channel = { name: string; share: number };

export const channels: Channel[] = [
  { name: "Online store", share: 0.46 },
  { name: "Retail partners", share: 0.27 },
  { name: "Marketplaces", share: 0.18 },
  { name: "Pop-up events", share: 0.09 },
];

export type StockStatus = "in-stock" | "low" | "out";

export type TopShade = {
  name: string;
  product: string;
  color: string;
  units: number;
  revenue: number;
  stock: StockStatus;
};

export const topShades: TopShade[] = [
  { name: "Rose Velvet 04", product: "Matte lipstick", color: "#b8475d", units: 1204, revenue: 26_488, stock: "low" },
  { name: "Honey Glow 220", product: "Serum foundation", color: "#d4a373", units: 986, revenue: 37_468, stock: "in-stock" },
  { name: "Plum Noir 12", product: "Satin lipstick", color: "#5e2a4a", units: 812, revenue: 17_864, stock: "in-stock" },
  { name: "Peach Dew", product: "Cream blush", color: "#f2a488", units: 744, revenue: 20_088, stock: "out" },
  { name: "Champagne Pop", product: "Liquid highlighter", color: "#e3c99d", units: 631, revenue: 18_930, stock: "in-stock" },
];

export type OrderStatus = "paid" | "shipped" | "processing" | "refunded";

export type Order = {
  id: string;
  customer: string;
  city: string;
  items: number;
  total: number;
  status: OrderStatus;
  time: string;
};

export const recentOrders: Order[] = [
  { id: "#4821", customer: "Léa Fontaine", city: "Paris", items: 3, total: 128, status: "paid", time: "18 min ago" },
  { id: "#4820", customer: "Maya Chen", city: "Toronto", items: 1, total: 34, status: "processing", time: "42 min ago" },
  { id: "#4819", customer: "Aisha Rahman", city: "Dubai", items: 5, total: 212, status: "shipped", time: "1 h ago" },
  { id: "#4818", customer: "Emily Carter", city: "London", items: 2, total: 76, status: "shipped", time: "3 h ago" },
  { id: "#4817", customer: "Sara Lindqvist", city: "Stockholm", items: 1, total: 42, status: "refunded", time: "5 h ago" },
  { id: "#4816", customer: "Noor Malik", city: "Lahore", items: 4, total: 158, status: "paid", time: "Yesterday" },
];

/** Member view: the store they manage and its monthly goal. */
export const memberStore = { name: "Paris Flagship", goal: 21_000 };

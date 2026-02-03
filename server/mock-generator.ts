import type { AnalyticsEvent, DashboardSnapshot, TimeSeriesPoint, CategoryBreakdown, KpiMetric } from "../src/types/analytics";

const EVENT_TYPES = ["page_view", "click", "purchase", "signup", "error"] as const;
const SOURCES = ["google", "direct", "twitter", "github", "linkedin", "newsletter"];
const PAGES = ["/home", "/pricing", "/docs", "/blog", "/dashboard", "/signup"];

let eventCounter = 0;

function randomBetween(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pickRandom<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function generateEvent(): AnalyticsEvent {
  const type = pickRandom(EVENT_TYPES);
  return {
    id: `evt_${++eventCounter}`,
    type,
    source: pickRandom(SOURCES),
    value: type === "purchase" ? randomBetween(5, 500) : undefined,
    metadata: { page: pickRandom(PAGES) },
    timestamp: new Date().toISOString(),
  };
}

export function generateSnapshot(): DashboardSnapshot {
  const now = new Date();

  // KPI metrics
  const kpis: KpiMetric[] = [
    { label: "Total Events", value: randomBetween(1_800_000, 2_200_000), change: randomBetween(-5, 15) },
    { label: "Active Users", value: randomBetween(100, 150), change: randomBetween(-3, 10) },
    { label: "Revenue", value: randomBetween(8000, 15000), change: randomBetween(-2, 20), unit: "$" },
    { label: "Error Rate", value: parseFloat((Math.random() * 2).toFixed(2)), change: randomBetween(-30, 5), unit: "%" },
  ];

  // Time series: last 24 data points (hours)
  const timeSeries: TimeSeriesPoint[] = Array.from({ length: 24 }, (_, i) => {
    const hour = new Date(now.getTime() - (23 - i) * 3600000);
    const base = randomBetween(60000, 100000);
    return {
      time: hour.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
      value: base,
      trend: base + randomBetween(-5000, 5000),
    };
  });

  // Category breakdown by event type
  const categories: CategoryBreakdown[] = EVENT_TYPES.map((type) => ({
    name: type,
    value: randomBetween(10000, 500000),
  }));

  // Top sources
  const topSources: CategoryBreakdown[] = SOURCES.map((source) => ({
    name: source,
    value: randomBetween(5000, 200000),
  })).sort((a, b) => b.value - a.value);

  // Recent events
  const recentEvents = Array.from({ length: 15 }, () => generateEvent());

  return { kpis, timeSeries, categories, topSources, recentEvents };
}

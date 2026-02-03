export interface AnalyticsEvent {
  id: string;
  type: "page_view" | "click" | "purchase" | "signup" | "error";
  source: string;
  value?: number;
  metadata?: Record<string, string>;
  timestamp: string;
}

export interface KpiMetric {
  label: string;
  value: number;
  change: number; // percentage change from previous period
  unit?: string;
}

export interface TimeSeriesPoint {
  time: string;
  value: number;
  trend?: number;
}

export interface CategoryBreakdown {
  name: string;
  value: number;
}

export interface DashboardSnapshot {
  kpis: KpiMetric[];
  timeSeries: TimeSeriesPoint[];
  categories: CategoryBreakdown[];
  topSources: CategoryBreakdown[];
  recentEvents: AnalyticsEvent[];
}
